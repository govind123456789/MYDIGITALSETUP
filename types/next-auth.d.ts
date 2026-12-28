import { DefaultSession } from "next-auth";

// Extends NextAuth's default types so TypeScript knows about the
// custom "role" field we attach to the session/JWT in the auth config.
declare module "next-auth" {
  interface Session {
    user: {
      role?: "customer" | "admin";
    } & DefaultSession["user"];
  }

  interface User {
    role?: "customer" | "admin";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: "customer" | "admin";
  }
}
