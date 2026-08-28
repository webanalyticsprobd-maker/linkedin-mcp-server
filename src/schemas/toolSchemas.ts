import { z } from "zod";

export const ICPConfigSchema = z.object({
  id: z.string().optional(),
  name: z.string().optional(),
  businessTypes: z.array(z.string()).describe("List of target business types (e.g. ['PPC Agency', 'Lead Generation Agency'])"),
  decisionMakerTitles: z.array(z.string()).describe("List of decision maker titles (e.g. ['Founder', 'CEO', 'Owner'])"),
  services: z.array(z.string()).describe("List of target services (e.g. ['Google Ads', 'Meta Ads'])"),
  companySizes: z.array(z.string()).optional().describe("Company employee counts (e.g. ['2-10', '11-50'])"),
  desiredSignals: z.array(z.string()).optional().describe("Desired signal keywords"),
});

export const buildLeadSearchSchema = {
  objective: z.string().describe("Goal of the lead search (e.g. 'Find PPC agency founders in the USA who need conversion tracking')"),
  locations: z.array(z.string()).optional().describe("Target locations (e.g. ['United States'])"),
  companySizes: z.array(z.string()).optional().describe("Target company sizes (e.g. ['2-10', '11-50'])"),
  decisionMakers: z.array(z.string()).optional().describe("Target titles (e.g. ['Founder', 'Owner', 'CEO'])"),
  keywords: z.array(z.string()).optional().describe("Target specialization keywords (e.g. ['Google Ads', 'PPC', 'Lead Generation'])"),
};

export const generateBooleanSearchSchema = {
  titles: z.array(z.string()).describe("Decision maker job titles"),
  keywords: z.array(z.string()).describe("Target service/niche keywords"),
  exclusions: z.array(z.string()).optional().describe("Exclusion keywords (e.g. ['recruiter', 'software engineer'])"),
};

export const importSearchResultsSchema = {
  searchId: z.string().describe("Identifier for this search import batch"),
  results: z.array(z.any()).describe("Array of raw search result objects, CSV items, or URLs"),
};

export const analyzeSearchResultsSchema = {
  searchId: z.string().describe("Search import batch ID to analyze"),
  icp: ICPConfigSchema.optional().describe("Custom ICP rules for scoring"),
};

export const filterLeadsSchema = {
  minScore: z.number().optional().describe("Minimum lead score threshold (0-100)"),
  title: z.string().optional().describe("Filter by job title substring"),
  location: z.string().optional().describe("Filter by location"),
  businessType: z.string().optional().describe("Filter by business type"),
  hasTrackingOpportunity: z.boolean().optional().describe("Filter leads with active tracking opportunities"),
};

export const getProfileSchema = {
  profileId: z.string().describe("LinkedIn profile ID or URL"),
};

export const analyzeProfileSchema = {
  profileId: z.string().describe("LinkedIn profile ID or URL"),
};

export const compareProfilesSchema = {
  profileIds: z.array(z.string()).describe("List of profile IDs to compare side-by-side"),
};

export const getPostSchema = {
  postId: z.string().describe("LinkedIn post ID"),
};

export const analyzePostSchema = {
  postId: z.string().describe("LinkedIn post ID"),
  postContent: z.string().optional().describe("Direct post text content if available"),
};

export const analyzePostsSchema = {
  profileId: z.string().describe("Profile ID whose recent posts to analyze"),
  maxPosts: z.number().optional().default(10),
};

export const analyzeContentStrategySchema = {
  profileId: z.string().describe("Profile ID to analyze content pillars and posting patterns"),
};

export const getRecentActivitySchema = {
  profileId: z.string().describe("Profile ID"),
  from: z.string().optional().describe("Start date YYYY-MM-DD"),
  to: z.string().optional().describe("End date YYYY-MM-DD"),
};

export const analyzeRecentActivitySchema = {
  profileId: z.string().describe("Profile ID"),
  from: z.string().optional(),
  to: z.string().optional(),
  objective: z.string().optional().default("prospect_research"),
};

export const buildActivityTimelineSchema = {
  profileId: z.string().describe("Profile ID"),
  from: z.string().optional(),
  to: z.string().optional(),
};

export const compareActivityPeriodsSchema = {
  profileId: z.string().describe("Profile ID"),
  period1From: z.string().describe("Period 1 start date YYYY-MM-DD"),
  period1To: z.string().describe("Period 1 end date YYYY-MM-DD"),
  period2From: z.string().describe("Period 2 start date YYYY-MM-DD"),
  period2To: z.string().describe("Period 2 end date YYYY-MM-DD"),
};

export const matchIcpSchema = {
  leadId: z.string().describe("Lead ID or Profile ID"),
  icp: ICPConfigSchema.optional().describe("Custom ICP configuration"),
};

export const scoreLeadSchema = {
  leadId: z.string().describe("Lead ID or Profile ID"),
  icp: ICPConfigSchema.optional(),
};

export const rankLeadsSchema = {
  sortBy: z.enum(["score", "opportunity", "intent", "icp"]).optional().default("score"),
  limit: z.number().optional().default(20),
};

export const analyzeProspectSchema = {
  profileId: z.string().describe("Target profile ID or URL"),
  icp: ICPConfigSchema.optional(),
  objective: z.string().optional().default("conversion_tracking_prospecting"),
};

export const createLeadShortlistSchema = {
  name: z.string().optional().default("Top Prospects Shortlist"),
  limit: z.number().optional().default(20),
  icp: ICPConfigSchema.optional(),
};

export const detectSignalsSchema = {
  profileId: z.string().describe("Profile ID"),
  category: z.enum(["all", "growth", "marketing", "tracking", "operational"]).optional().default("all"),
};

export const detectBuyingSignalsSchema = {
  profileId: z.string().describe("Profile ID"),
};

export const detectTrackingOpportunitiesSchema = {
  profileId: z.string().describe("Profile ID"),
};

export const findOpportunitiesSchema = {
  profileId: z.string().describe("Profile ID"),
  category: z.string().optional().default("all"),
};

export const extractTopicsSchema = {
  profileId: z.string().describe("Profile ID to extract topics from"),
};

export const researchProfileSchema = {
  profileId: z.string().describe("Target LinkedIn profile ID or URL"),
  from: z.string().optional().describe("Start date YYYY-MM-DD"),
  to: z.string().optional().describe("End date YYYY-MM-DD"),
  objective: z.string().optional().default("prospect_research"),
  icp: ICPConfigSchema.optional(),
};

export const leadResearchWorkflowSchema = {
  objective: z.string().describe("Business goal (e.g. 'Find PPC agency founders needing GA4 conversion tracking')"),
  rawSearchResults: z.array(z.any()).optional().describe("Permitted search results payload to process"),
  icp: ICPConfigSchema.optional(),
};

export const generateActivityReportSchema = {
  profileId: z.string().describe("Profile ID"),
  from: z.string().optional(),
  to: z.string().optional(),
};

export const searchRetrievedActivitySchema = {
  profileId: z.string().describe("Profile ID"),
  query: z.string().describe("Search term within retrieved activity (e.g. 'GA4', 'attribution', 'hiring')"),
};
