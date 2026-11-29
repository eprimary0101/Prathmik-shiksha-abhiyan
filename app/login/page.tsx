import Link from "next/link";
import Image from "next/image";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return <main className="auth-shell"><section className="auth-card">
    <Link className="brand" href="/"><Image src="/ngo-logo.svg" alt="Prathmik Shiksha Abhiyan logo" width={44} height={44} className="ngo-logo"/><span><span className="brand-name">प्राथमिक शिक्षा अभियान</span><span className="brand-sub">PRATHMIK SHIKSHA ABHIYAN</span></span></Link>
    <h1>Welcome back</h1>
    <p>Sign in to the secure NGO management dashboard.</p>
    <LoginForm />
    <p className="form-note">Access is limited to authorised staff. Ask your administrator if you need an account. <Link href="/">Return to website</Link>.</p>
  </section></main>;
}
