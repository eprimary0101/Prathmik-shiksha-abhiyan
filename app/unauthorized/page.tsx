import Link from "next/link";
export default function UnauthorizedPage(){return <main className="auth-shell"><section className="auth-card"><h1>Access not authorised</h1><p>Your account does not have an active staff role for this dashboard. Contact the organisation administrator.</p><Link className="btn" href="/">Return to website</Link></section></main>;}
