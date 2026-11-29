"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase/client";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setError("");
    setLoading(true);
    try {
      const email = String(formData.get("email") || "").trim();
      const password = String(formData.get("password") || "");
      const credential = await signInWithEmailAndPassword(getFirebaseAuth(), email, password);
      const idToken = await credential.user.getIdToken(true);
      const response = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken })
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        await getFirebaseAuth().signOut();
        throw new Error(result.error || "Unable to create a secure staff session.");
      }
      router.replace("/admin");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return <form action={handleSubmit}>
    {error && <div className="error" role="alert">{error}</div>}
    <div className="field">
      <label htmlFor="email">Email address</label>
      <input id="email" name="email" type="email" autoComplete="username" required placeholder="Your staff email" />
    </div>
    <div className="field">
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required placeholder="Your password" />
    </div>
    <button className="btn" style={{ width: "100%", marginTop: 8 }} type="submit" disabled={loading}>
      {loading ? "Signing in..." : "Sign in securely →"}
    </button>
  </form>;
}
