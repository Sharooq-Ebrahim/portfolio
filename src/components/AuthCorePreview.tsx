import { Database, KeyRound, ShieldCheck } from "lucide-react";

export function AuthCorePreview() {
  return (
    <figure className="auth-preview">
      <p className="auth-preview-title">Request flow</p>
      <div
        className="auth-flow"
        role="img"
        aria-label="Clients connect to the AuthCore Go service, which uses PostgreSQL for persistence."
      >
        <div className="auth-node">
          <KeyRound size={22} strokeWidth={1.3} aria-hidden="true" />
          <strong>Client</strong>
          <span>Request</span>
        </div>
        <div className="auth-connector" aria-hidden="true" />
        <div className="auth-node auth-node-main">
          <ShieldCheck size={22} strokeWidth={1.3} aria-hidden="true" />
          <strong>Go service</strong>
          <span>Identity rules</span>
        </div>
        <div className="auth-connector" aria-hidden="true" />
        <div className="auth-node">
          <Database size={22} strokeWidth={1.3} aria-hidden="true" />
          <strong>PostgreSQL</strong>
          <span>Persistence</span>
        </div>
      </div>
      <div className="auth-capabilities">
        <span>JWT tokens</span>
        <span>Google OAuth</span>
        <span>Role-based access</span>
      </div>
      <figcaption>
        Service overview · illustrated from the implementation
      </figcaption>
    </figure>
  );
}
