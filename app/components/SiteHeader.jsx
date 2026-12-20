import Link from "next/link";
import OnlineUsersBadge from "./OnlineUsersBadge";

export default function SiteHeader({ showOnlineBadge = true }) {
  return (
    <header className="st-header">
      <div className="st-accent-bar" aria-hidden="true" />
      <div className="st-header-inner">
        <Link href="/" className="st-brand" aria-label="Subhamtools home">
          <span className="st-brand-mark" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <rect x="2" y="3" width="16" height="3.2" rx="1.6" fill="#A78BFA" />
              <rect x="2" y="8.4" width="12" height="3.2" rx="1.6" fill="#FBBF24" />
              <rect x="2" y="13.8" width="16" height="3.2" rx="1.6" fill="#4ADE80" />
            </svg>
          </span>
          <span className="st-brand-name">
            Subham<span>tools</span>
          </span>
        </Link>

        <div className="st-header-right">
          {showOnlineBadge ? <OnlineUsersBadge /> : null}
        </div>
      </div>
    </header>
  );
}
