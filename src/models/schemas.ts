import { z } from "zod";

export const ICPConfigSchema = z.object({
  business_type: z.array(z.string()).describe("List of target business types (e.g. ['PPC Agency', 'Lead Generation Agency'])"),
  services: z.array(z.string()).describe("List of target services (e.g. ['Google Ads', 'Meta Ads'])"),
  preferred_size: z.string().optional().describe("Target company size (e.g. '2-50 employees')"),
  tracking_need: z.boolean().optional().describe("Whether tracking or measurement need is required"),
});

export const researchProfileSchema = {
  profile_id: z.string().describe("LinkedIn profile identifier or profile URL reference"),
  from: z.string().optional().describe("Start date for activity filter in YYYY-MM-DD format"),
  to: z.string().optional().describe("End date for activity filter in YYYY-MM-DD format"),
  objective: z.enum(["prospect_research", "competitor_analysis", "content_audit"]).optional().default("prospect_research"),
  icp: ICPConfigSchema.optional().describe("Custom Ideal Customer Profile criteria"),
};

export const analyzeProfileSchema = {
  profile_id: z.string().describe("LinkedIn profile ID or URL"),
};

export const analyzePostSchema = {
  post_id: z.string().describe("Unique LinkedIn post ID"),
  post_content: z.string().optional().describe("Post text content if providing directly"),
};

export const analyzeActivitySchema = {
  profile_id: z.string().describe("LinkedIn profile ID"),
  from: z.string().optional().describe("Start date (YYYY-MM-DD)"),
  to: z.string().optional().describe("End date (YYYY-MM-DD)"),
};

export const extractTopicsSchema = {
  profile_id: z.string().describe("LinkedIn profile ID"),
};

export const detectSignalsSchema = {
  profile_id: z.string().describe("LinkedIn profile ID"),
  category: z.enum(["all", "growth", "marketing", "tracking"]).optional().default("all"),
};

export const analyzeProspectSchema = {
  profile_id: z.string().describe("LinkedIn profile ID"),
  icp: ICPConfigSchema.describe("Target ICP rules"),
};

export const findOpportunitiesSchema = {
  profile_id: z.string().describe("LinkedIn profile ID"),
  opportunity_type: z.enum(["all", "ga4", "gtm", "meta_capi", "attribution", "offline_conversions"]).optional().default("all"),
};

export const buildTimelineSchema = {
  profile_id: z.string().describe("LinkedIn profile ID"),
  from: z.string().optional(),
  to: z.string().optional(),
};

export const analyzeContentStrategySchema = {
  profile_id: z.string().describe("LinkedIn profile ID"),
};
