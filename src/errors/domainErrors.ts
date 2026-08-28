export enum ErrorCode {
  AUTH_REQUIRED = "AUTH_REQUIRED",
  PERMISSION_MISSING = "PERMISSION_MISSING",
  API_ACCESS_NOT_APPROVED = "API_ACCESS_NOT_APPROVED",
  FEATURE_NOT_SUPPORTED = "FEATURE_NOT_SUPPORTED",
  INVALID_PROFILE_URL = "INVALID_PROFILE_URL",
  INVALID_POST_URL = "INVALID_POST_URL",
  RATE_LIMITED = "RATE_LIMITED",
  SOURCE_UNAVAILABLE = "SOURCE_UNAVAILABLE",
  INVALID_INPUT = "INVALID_INPUT",
  DATA_NOT_AVAILABLE = "DATA_NOT_AVAILABLE",
  TOKEN_EXPIRED = "TOKEN_EXPIRED",
  LINKEDIN_API_ERROR = "LINKEDIN_API_ERROR",
  STORAGE_ERROR = "STORAGE_ERROR",
  ANALYSIS_ERROR = "ANALYSIS_ERROR",
}

export class LinkedInMCPError extends Error {
  public code: ErrorCode;
  public details?: any;

  constructor(code: ErrorCode, message: string, details?: any) {
    super(message);
    this.name = "LinkedInMCPError";
    this.code = code;
    this.details = details;
  }
}
