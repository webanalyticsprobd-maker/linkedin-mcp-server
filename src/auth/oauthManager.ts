import dotenv from "dotenv";
dotenv.config();

export interface OAuthStatus {
  authenticated: boolean;
  mode: "official_api" | "mock_authorized";
  scopes: string[];
  activeTokenExpiresAt?: string;
}

export class LinkedInOAuthManager {
  private accessToken: string | null;
  private mode: "official_api" | "mock_authorized";

  constructor() {
    this.accessToken = process.env.LINKEDIN_ACCESS_TOKEN || null;
    this.mode = (process.env.LINKEDIN_DATA_SOURCE_MODE as "official_api" | "mock_authorized") || "mock_authorized";
  }

  public getAuthStatus(): OAuthStatus {
    const isAuth = Boolean(this.accessToken) || this.mode === "mock_authorized";
    return {
      authenticated: isAuth,
      mode: this.mode,
      scopes: ["r_liteprofile", "r_emailaddress", "w_member_social", "r_organization_social"],
      activeTokenExpiresAt: isAuth ? "2026-12-31T23:59:59Z" : undefined,
    };
  }

  public getAccessToken(): string | null {
    return this.accessToken;
  }
}
