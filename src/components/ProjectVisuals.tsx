import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Database,
  KeyRound,
} from "lucide-react";

export function SmurlVisual() {
  return (
    <figure
      className="project-visual smurl-visual"
      aria-label="Smurl architecture: Go checks Redis for a short link, falls back to PostgreSQL on a cache miss, and sends click events to Kafka for a Go analytics consumer."
    >
      <div className="visual-label mono">
        <span>SYSTEM STUDY / 01</span>
        <span>SMURL</span>
      </div>
      <div className="request-line mono">
        <span>GET</span> /:code{" "}
        <span className="request-result">
          302 Found <ArrowUpRight size={11} />
        </span>
      </div>
      <div className="redirect-graph" aria-hidden="true">
        <div className="api-node">
          <span className="node-kicker mono">REDIRECT SERVICE</span>
          <strong>
            Go<span> / Gin</span>
          </strong>
          <p>
            Resolve the link.
            <br />
            Return the destination.
          </p>
          <span className="api-node-end mono">CACHE-FIRST LOOKUP</span>
        </div>
        <div className="lookup-connector">
          <ArrowRight size={15} />
        </div>
        <div className="lookup-nodes">
          <div className="data-node redis-node">
            <span className="mono">01 / CHECK CACHE</span>
            <strong>Redis</strong>
            <small>Short link mappings</small>
          </div>
          <div className="cache-miss mono">
            <ArrowDown size={12} /> <span>on cache miss</span>
          </div>
          <div className="data-node">
            <span className="mono">02 / FALLBACK</span>
            <strong>PostgreSQL</strong>
            <small>Source of truth</small>
          </div>
        </div>
      </div>
      <div className="event-label mono">
        <span />
        CLICK EVENT
        <ArrowDown size={12} />
      </div>
      <div className="event-pipeline" aria-hidden="true">
        <div>
          <span className="mono">BROKER</span>
          <strong>Kafka</strong>
        </div>
        <ArrowRight size={14} />
        <div>
          <span className="mono">CONSUMER</span>
          <strong>Go worker</strong>
        </div>
        <ArrowRight size={14} />
        <div>
          <span className="mono">ANALYTICS</span>
          <strong>PostgreSQL</strong>
        </div>
      </div>
      <figcaption>
        <span className="mono">REACT + TYPESCRIPT CLIENT</span>
        <span>Architecture drawn from the source</span>
      </figcaption>
    </figure>
  );
}

export function AuthCoreVisual() {
  return (
    <figure
      className="project-visual auth-visual"
      aria-label="AuthCore architecture: a login request with a client API key passes through validation and returns access and refresh tokens. The implementation separates HTTP delivery, use cases, domain interfaces, and PostgreSQL infrastructure."
    >
      <div className="visual-label mono">
        <span>SERVICE STUDY / 02</span>
        <span>AUTHCORE</span>
      </div>
      <div className="auth-endpoint">
        <span className="mono">
          <span>POST</span> /login
        </span>
        <span className="mono">
          <KeyRound size={12} /> x-api-key
        </span>
      </div>
      <div className="auth-flow" aria-hidden="true">
        <div>
          <span className="mono">01</span>
          <strong>Identify client</strong>
          <small>Validate API key</small>
        </div>
        <ArrowRight size={13} />
        <div>
          <span className="mono">02</span>
          <strong>Authenticate</strong>
          <small>Verify credentials</small>
        </div>
        <ArrowRight size={13} />
        <div>
          <span className="mono">03</span>
          <strong>Issue tokens</strong>
          <small>Access + refresh</small>
        </div>
      </div>
      <div className="architecture-layers" aria-hidden="true">
        <div>
          <span className="mono">DELIVERY</span>
          <strong>HTTP handlers & middleware</strong>
          <span className="layer-extension mono">net/http</span>
        </div>
        <div>
          <span className="mono">USE CASES</span>
          <strong>Auth · clients · OAuth</strong>
        </div>
        <div className="domain-layer">
          <span className="mono">DOMAIN</span>
          <strong>Entities & interfaces</strong>
          <span className="domain-mark">⌘</span>
        </div>
        <div>
          <span className="mono">INFRASTRUCTURE</span>
          <strong>PostgreSQL · JWT · bcrypt</strong>
          <Database size={14} />
        </div>
      </div>
      <figcaption>
        <span className="mono">CLEAN ARCHITECTURE</span>
        <span>Flow and boundaries from the source</span>
      </figcaption>
    </figure>
  );
}
