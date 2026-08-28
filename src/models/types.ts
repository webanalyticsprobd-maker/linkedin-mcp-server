export interface LinkedInRole {
  title: string;
  company: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface LinkedInProfile {
  id: string;
  name: string;
  headline: string;
  location?: string;
  industry?: string;
  about?: string;
  current_role: LinkedInRole;
  previous_roles?: LinkedInRole[];
  specialties: string[];
  skills: string[];
  company_size?: string;
  follower_count?: number;
  connection_count?: number;
}

export interface LinkedInPostMetrics {
  impressions?: number;
  reactions: number;
  comments: number;
  reposts: number;
  clicks?: number;
  video_views?: number;
  engagement_rate?: number;
}

export interface LinkedInPost {
  id: string;
  profile_id: string;
  author_name: string;
  created_at: string;
  content: string;
  url?: string;
  media_type?: "text" | "image" | "video" | "document" | "article";
  metrics?: LinkedInPostMetrics;
}

export interface ActivityItem {
  id: string;
  profile_id: string;
  activity_type: "post" | "comment" | "reaction" | "repost" | "article";
  created_at: string;
  content: string;
  target_url?: string;
  post_id?: string;
}

export interface PostAnalysis {
  post_id: string;
  topic: string;
  post_type: "Educational" | "Promotional" | "Opinion" | "Case Study" | "Hiring" | "Announcement" | "Story";
  hook_type: "Problem-based" | "Curiosity" | "Statistic" | "Story" | "Contrarian" | "Question";
  target_audience: string;
  intent: "Educate" | "Generate Leads" | "Build Authority" | "Recruit" | "Sell";
  tone: "Professional" | "Casual" | "Urgent" | "Analytical" | "Inspirational";
  cta: string;
  pain_point_identified?: string;
  products_mentioned: string[];
  tools_mentioned: string[];
  business_signals: string[];
  engagement_summary?: string;
  sentiment: "Positive" | "Neutral" | "Critical";
  commercial_intent: "Low" | "Medium" | "High";
}

export type SignalCategory = "growth" | "marketing" | "tracking";

export interface BusinessSignal {
  category: SignalCategory;
  signal_type: string; // e.g., "GA4 mentioned", "Hiring PPC", "Attribution problem", "New landing page"
  description: string;
  detected_at: string;
  source_content: string;
  confidence: number; // 0 to 1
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

export interface ICPConfig {
  business_type: string[];
  services: string[];
  preferred_size?: string;
  tracking_need?: boolean;
}

export interface ProspectFitResult {
  fit: "strong" | "moderate" | "weak";
  confidence: number; // 0 to 1
  reasons: string[];
  relevant_signals: string[];
}

export interface TrackingOpportunity {
  id: string;
  title: string;
  category: "GA4" | "GTM" | "Meta CAPI" | "Google Ads Offline Conversions" | "Attribution" | "Consent Mode" | "Call Tracking";
  evidence: string;
  potential_problem: string;
  potential_service: string;
  date_detected: string;
}

export interface ActivityTimelineItem {
  date: string;
  type: string;
  summary: string;
  details?: string;
}

export interface ContentStrategyAnalysis {
  content_pillars: string[];
  dominant_format: string;
  posting_frequency: string;
  common_cta: string;
  common_audience: string;
  top_content_theme: string;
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
