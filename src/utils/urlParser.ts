import { LinkedInMCPError, ErrorCode } from "../errors/domainErrors.js";

export interface ParsedLinkedInUrl {
  type: "profile" | "company" | "post" | "unknown";
  id: string;
  canonicalUrl: string;
}

export class LinkedInUrlParser {
  public static parse(urlOrId: string): ParsedLinkedInUrl {
    if (!urlOrId || typeof urlOrId !== "string") {
      throw new LinkedInMCPError(ErrorCode.INVALID_INPUT, "Input URL or ID must be a non-empty string.");
    }

    const trimmed = urlOrId.trim();

    // If plain ID without URL format
    if (!trimmed.includes("linkedin.com") && !trimmed.includes("/")) {
      return {
        type: "profile",
        id: trimmed,
        canonicalUrl: `https://www.linkedin.com/in/${trimmed}/`,
      };
    }

    try {
      let fullUrl = trimmed;
      if (!fullUrl.startsWith("http://") && !fullUrl.startsWith("https://")) {
        fullUrl = `https://${fullUrl}`;
      }

      const parsed = new URL(fullUrl);
      const pathname = parsed.pathname.replace(/\/$/, "");

      if (pathname.includes("/in/")) {
        const parts = pathname.split("/in/");
        const id = parts[1].split("/")[0];
        return {
          type: "profile",
          id,
          canonicalUrl: `https://www.linkedin.com/in/${id}/`,
        };
      }

      if (pathname.includes("/company/")) {
        const parts = pathname.split("/company/");
        const id = parts[1].split("/")[0];
        return {
          type: "company",
          id,
          canonicalUrl: `https://www.linkedin.com/company/${id}/`,
        };
      }

      if (pathname.includes("/posts/") || pathname.includes("/feed/update/")) {
        const parts = pathname.split("/");
        const id = parts[parts.length - 1];
        return {
          type: "post",
          id,
          canonicalUrl: `https://www.linkedin.com/posts/${id}/`,
        };
      }

      return {
        type: "unknown",
        id: trimmed,
        canonicalUrl: trimmed,
      };
    } catch {
      throw new LinkedInMCPError(ErrorCode.INVALID_PROFILE_URL, `Failed to parse LinkedIn URL format: ${urlOrId}`);
    }
  }
}
