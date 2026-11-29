"use client";
import {createClient} from "@/lib/supabase/client";
import {useRouter} from "next/navigation";
export function LogoutButton(){const router=useRouter();async function logout(){const supabase=createClient();await supabase.auth.signOut();router.replace("/login");router.refresh();}return <button onClick={logout} style={{background:"transparent",border:"1px solid #dce5dc",borderRadius:5,padding:"8px 12px",fontSize:11,cursor:"pointer",color:"#31533b"}}>Sign out</button>;}
