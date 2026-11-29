"use client";

import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { getFirebaseAuth } from "@/lib/firebase/client";

export function LogoutButton() {
  const router = useRouter();
  async function logout() {
    try { await signOut(getFirebaseAuth()); } finally {
      await fetch("/api/auth/logout", { method: "POST" });
      router.replace("/login");
      router.refresh();
    }
  }
  return <button onClick={logout} style={{background:"transparent",border:"1px solid #dce5dc",borderRadius:5,padding:"8px 12px",fontSize:11,cursor:"pointer",color:"#31533b"}}>Sign out</button>;
}
