export interface LinkedInRole {
  title: string;
  company: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface ValueWithAvailability<T> {
  value: T | null;
  availability: "available" | "restricted" | "unavailable";
  source?: string;
  confidence?: number;
}

export interface LinkedInProfile {
  id: string;
  profileUrl: string;
  vanityName?: string;
  firstName?: string;
  lastName?: string;
  fullName: string;
  headline: ValueWithAvailability<string>;
  about: ValueWithAvailability<string>;
  location?: ValueWithAvailability<string>;
  industry?: ValueWithAvailability<string>;
  current_role: LinkedInRole;
  previous_roles?: LinkedInRole[];
  specialties: string[];
  skills: string[];
  company_size?: ValueWithAvailability<string>;
  follower_count?: ValueWithAvailability<number>;
  connection_count?: ValueWithAvailability<number>;
  retrieved_at: string;
}

export interface Company {
  id: string;
  name: string;
  linkedinUrl?: string;
  website?: string;
  industry?: string;
  description?: string;
  employeeRange?: string;
  headquarters?: string;
  specialties: string[];
  services: string[];
  companyType?: string;
  source: string;
}

export interface CompanyIntelligence {
  likelyBusinessModel: string;
  primaryServices: string[];
  targetMarket: string[];
  marketingChannels: string[];
  technologiesMentioned: string[];
  opportunitySignals: string[];
}

export interface LinkedInPostMetrics {
  impressions: ValueWithAvailability<number>;
  reactions: ValueWithAvailability<number>;
  comments: ValueWithAvailability<number>;
  reposts: ValueWithAvailability<number>;
  clicks?: ValueWithAvailability<number>;
  videoViews?: ValueWithAvailability<number>;
  engagement_rate?: number;
}

export interface LinkedInPost {
  id: string;
  url?: string;
  profile_id: string;
  author_name: string;
  created_at: string;
  content: string;
  postType?: "Educational" | "Promotional" | "Opinion" | "Case Study" | "Hiring" | "Announcement" | "Story";
  mediaType?: "text" | "image" | "video" | "document" | "article";
  hashtags?: string[];
  mentions?: string[];
  links?: string[];
  metrics?: LinkedInPostMetrics;
  source: string;
}

export interface ActivityItem {
  id: string;
  profile_id: string;
  activity_type: "post" | "comment" | "reaction" | "repost" | "article" | "announcement" | "unknown";
  created_at: string;
  content: string;
  target_url?: string;
  post_id?: string;
  source: string;
}

export interface PostAnalysis {
  post_id: string;
  topic: string;
  post_type: string;
  hook_type: string;
  target_audience: string;
  intent: string;
  tone: string;
  cta: string;
  pain_point_identified?: string;
  products_mentioned: string[];
  tools_mentioned: string[];
  business_signals: string[];
  engagement_summary?: string;
  sentiment: "Positive" | "Neutral" | "Critical";
  commercial_intent: "Low" | "Medium" | "High";
}

export type SignalCategory = "growth" | "marketing" | "tracking" | "operational";

export interface BusinessSignal {
  id: string;
  category: SignalCategory;
  signal_type: string;
  description: string;
  detected_at: string;
  source_content: string;
  confidence: number;
}

export interface ICPConfig {
  id: string;
  name: string;
  businessTypes: string[];
  decisionMakerTitles: string[];
  services: string[];
  companySizes?: string[];
  desiredSignals?: string[];
}

export interface LeadScoreBreakdown {
  icpFit: number;
  serviceRelevance: number;
  decisionMakerAuthority: number;
  recentActivity: number;
  buyingSignals: number;
  serviceOpportunity: number;
}

export type LeadClassification = "Hot Prospect" | "Strong Prospect" | "Possible Prospect" | "Low Priority";

export interface LeadScoreResult {
  total: number;
  classification: LeadClassification;
  breakdown: LeadScoreBreakdown;
  reasons: string[];
  confidence: number;
}

export interface ICPMatchResult {
  match: "strong" | "moderate" | "weak";
  score: number;
  fit: "strong" | "moderate" | "weak";
  matchedCriteria: string[];
  missingCriteria: string[];
  conflictingCriteria: string[];
  confidence: number;
}

export interface TrackingOpportunity {
  id: string;
  title: string;
  category: "GA4" | "GTM" | "Meta CAPI" | "Google Ads Offline Conversions" | "Attribution" | "Consent Mode" | "Call Tracking";
  priority: "high" | "medium" | "low";
  evidence: string[];
  problemHypothesis: string;
  recommendedService: string;
  verificationNeeded: string[];
  date_detected: string;
  confidence: number;
}

export interface SearchContext {
  searchName: string;
  searchQuery?: string;
  targetRole?: string;
  targetLocation?: string;
  targetIndustry?: string;
  targetCompanySize?: string;
  keywords?: string[];
  discoveredAt: string;
}

export interface Lead {
  id: string;
  profile: LinkedInProfile;
  company?: Company;
  role: string;
  source: string;
  searchContext?: SearchContext;
  observedSignals: BusinessSignal[];
  icpMatch?: ICPMatchResult;
  leadScore?: LeadScoreResult;
  opportunities: TrackingOpportunity[];
  researchStatus: "new" | "analyzed" | "qualified" | "disqualified" | "shortlisted";
}

export interface SearchStrategyResult {
  objective: string;
  searchStrategy: string;
  peopleKeywords: string[];
  companyKeywords: string[];
  booleanQueries: {
    peopleSearch: string;
    companySearch: string;
    keywordDiscovery: string;
    googleXray: string;
  };
  recommendedFilters: Record<string, any>;
  exclusionKeywords: string[];
  researchPlan: string[];
}

export interface ProfileIntelligence {
  name: string;
  headline: string;
  current_role: LinkedInRole;
  industry: string;
  specialties: string[];
  profile_summary: string;
  business_type: string;
  potential_icp_match: boolean;
}

export interface ActivityTimelineItem {
  date: string;
  type: string;
  summary: string;
  details?: string;
}

export interface ProspectFitResult {
  fit: "strong" | "moderate" | "weak";
  confidence: number;
  reasons: string[];
  relevant_signals: string[];
}

export interface FullProfileResearchReport {
  profile_overview: ProfileIntelligence;
  recent_activity_summary: {
    total_items: number;
    posts_count: number;
    comments_count: number;
    date_range: { from: string; to: string };
  };
  main_topics: Array<{ topic: string; mentions: number }>;
  recent_developments: string[];
  pain_points: string[];
  tracking_opportunities: TrackingOpportunity[];
  prospect_fit: ProspectFitResult;
  best_conversation_angle: string;
  timeline: ActivityTimelineItem[];
}

export interface LeadShortlist {
  id: string;
  name: string;
  totalLeads: number;
  selectedCount: number;
  leads: Array<{
    rank: number;
    name: string;
    role: string;
    company: string;
    score: number;
    classification: LeadClassification;
    topReasons: string[];
    bestOpportunity?: string;
    importantSignal?: string;
    confidence: number;
  }>;
}
