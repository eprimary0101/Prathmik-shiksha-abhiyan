"use client";
import {useState} from "react";
import {inMemoryPersistence,setPersistence,signInWithEmailAndPassword,signOut} from "firebase/auth";
import {getFirebaseAuth} from "@/lib/firebase/client";
import {useRouter} from "next/navigation";
export function LoginForm(){
 const [error,setError]=useState("");const [loading,setLoading]=useState(false);const router=useRouter();
 async function handleSubmit(formData:FormData){
  setError("");setLoading(true);
  try{
   const auth=getFirebaseAuth();await setPersistence(auth,inMemoryPersistence);
   const credential=await signInWithEmailAndPassword(auth,String(formData.get("email")||"").trim(),String(formData.get("password")||""));
   const idToken=await credential.user.getIdToken(true);
   const response=await fetch("/api/auth/session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken})});
   const result=await response.json() as {error?:string};
   if(!response.ok)throw new Error(result.error||"Unable to create a secure staff session.");
   await signOut(auth);
   router.replace("/admin");router.refresh();
  }catch(e){try{await signOut(getFirebaseAuth());}catch{}setError(e instanceof Error?e.message:"Sign-in failed. Please try again.");}
  finally{setLoading(false);}
 }
 return <form action={handleSubmit}>{error&&<div className="error" role="alert">{error}</div>}<div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="username" required placeholder="Your staff email"/></div><div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required placeholder="Your password"/></div><button className="btn" style={{width:"100%",marginTop:8}} type="submit" disabled={loading}>{loading?"Signing in...":"Sign in securely →"}</button></form>;
}