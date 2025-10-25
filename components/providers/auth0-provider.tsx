"use client";

import { Auth0Provider as Auth0ProviderComponent } from "@auth0/auth0-react";
import type React from "react";

export default function Auth0Provider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Auth0ProviderComponent
      domain={process.env.NEXT_PUBLIC_AUTH0_DOMAIN || ""}
      clientId={process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID || ""}
      authorizationParams={{
        redirect_uri:
          typeof window !== "undefined" ? window.location.origin : "",
      }}
    >
      {children}
    </Auth0ProviderComponent>
  );
}
