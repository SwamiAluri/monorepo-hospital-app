import React from "react";
import { ssoRedirectUrl } from "../../lib/backend";

export const SSOProvidersFlow: React.FC = () => {
  const providers = ["google", "github", "microsoft"];

  function handleSSO(provider: string) {
    const url = ssoRedirectUrl(provider);
    // navigate to simulated SSO page on the auth server
    window.location.href = url;
  }

  return (
    <div style={{ padding: 20 }}>
      <h3>Sign in with</h3>
      <div>
        {providers.map((p) => (
          <button key={p} onClick={() => handleSSO(p)} style={{ marginRight: 8 }}>
            {p}
          </button>
        ))}
      </div>
    </div>
  );
};
