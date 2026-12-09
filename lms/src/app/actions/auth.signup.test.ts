import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  retrieve: vi.fn(),
  createUser: vi.fn(),
  updateUserById: vi.fn(),
  listUsers: vi.fn(),
  signInWithPassword: vi.fn(),
  signUp: vi.fn(),
  grantEntitlement: vi.fn(),
  upsertStudentProfile: vi.fn(),
}));

class RedirectError extends Error {
  constructor(public url: string) {
    super(`NEXT_REDIRECT ${url}`);
  }
}

vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new RedirectError(url);
  },
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("stripe", () => ({
  default: class {
    checkout = { sessions: { retrieve: mocks.retrieve } };
  },
}));
vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({
    auth: { signInWithPassword: mocks.signInWithPassword, signUp: mocks.signUp },
  }),
}));
vi.mock("@/lib/supabase/admin", () => ({
  createAdminClient: () => ({
    auth: {
      admin: {
        createUser: mocks.createUser,
        updateUserById: mocks.updateUserById,
        listUsers: mocks.listUsers,
      },
    },
    // Profil existant (cas "compte déjà créé") : lecture puis mise à jour.
    from: () => ({
      select: () => ({
        eq: () => ({ maybeSingle: async () => ({ data: { id: "user-1" }, error: null }) }),
      }),
      update: () => ({ eq: async () => ({ error: null }) }),
    }),
  }),
}));
vi.mock("@/lib/auth-access", () => ({
  grantEntitlement: mocks.grantEntitlement,
  hasActiveSubscription: vi.fn(),
  linkExistingSubscriptionToUser: vi.fn(),
  upsertStudentProfile: mocks.upsertStudentProfile,
}));
vi.mock("@/lib/email/resend", () => ({ sendPasswordResetEmail: vi.fn() }));

process.env.STRIPE_SECRET_KEY = "sk_test";

const { signup } = await import("./auth");

const PAID_SIGNUP = {
  email: "Client@Example.com",
  password: "MotDePasse!2026",
  first_name: "Océane",
  last_name: "Test",
  session_id: "cs_test_123",
};

async function runSignup(values: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(values)) fd.set(k, v);
  try {
    await signup(fd);
  } catch (err) {
    if (err instanceof RedirectError) return decodeURIComponent(err.url);
    throw err;
  }
  throw new Error("signup aurait dû rediriger");
}

describe("signup après paiement", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.retrieve.mockResolvedValue({
      id: "cs_test_123",
      payment_status: "paid",
      customer_details: { email: "client@example.com" },
      metadata: {
        formation_id: "immobilier",
        product_ids: JSON.stringify(["murs-fonds-commerce", "financement", "terrain"]),
      },
    });
    mocks.createUser.mockResolvedValue({ data: { user: { id: "user-1" } }, error: null });
    mocks.updateUserById.mockResolvedValue({ error: null });
    mocks.signInWithPassword.mockResolvedValue({ error: null });
  });

  it("connecte directement le client et l'envoie vers sa formation", async () => {
    const url = await runSignup(PAID_SIGNUP);

    expect(mocks.signInWithPassword).toHaveBeenCalledWith({
      email: "client@example.com",
      password: "MotDePasse!2026",
    });
    expect(url).toBe("/formation");
    expect(mocks.grantEntitlement).toHaveBeenCalledTimes(3);
  });

  it("retombe sur la page de connexion si la connexion automatique échoue", async () => {
    mocks.signInWithPassword.mockResolvedValue({ error: { message: "boom" } });

    const url = await runSignup(PAID_SIGNUP);

    expect(url).toMatch(/^\/login\?/);
    expect(url).toContain("Compte créé");
  });

  it("ne connecte pas automatiquement sur un compte qui existait déjà", async () => {
    mocks.createUser.mockResolvedValue({
      data: { user: null },
      error: { message: "A user with this email address has already been registered" },
    });
    mocks.listUsers.mockResolvedValue({
      data: { users: [{ id: "user-1", email: "client@example.com" }] },
      error: null,
    });

    const url = await runSignup(PAID_SIGNUP);

    expect(mocks.signInWithPassword).not.toHaveBeenCalled();
    expect(url).toContain("Un compte existe déjà");
  });
});
