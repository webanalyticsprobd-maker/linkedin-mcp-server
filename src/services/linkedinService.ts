import { LinkedInOAuthManager } from "../auth/oauthManager.js";
import { LinkedInDataAdapter } from "../adapters/dataAdapter.js";
import { ProfileAnalyzer } from "../analysis/profileAnalyzer.js";
import { PostAnalyzer } from "../analysis/postAnalyzer.js";
import { TopicAnalyzer } from "../analysis/topicAnalyzer.js";
import { SignalDetector } from "../analysis/signalDetector.js";
import { OpportunityDetector } from "../analysis/opportunityDetector.js";
import { TimelineBuilder } from "../analysis/timelineBuilder.js";
import { SearchStrategyBuilder } from "../intelligence/search/searchBuilder.js";
import { BooleanQueryGenerator } from "../intelligence/search/booleanGenerator.js";
import { SearchResultsSourceAdapter } from "../sources/search-results.source.js";
import { LeadScorer } from "../intelligence/lead-scoring/leadScorer.js";
import { ICPMatcher } from "../intelligence/icp/icpMatcher.js";
import { LeadRanker } from "../intelligence/prospecting/leadRanker.js";
import { ComparisonEngine } from "../intelligence/comparison/comparisonEngine.js";
import {
  FullProfileResearchReport,
  ICPConfig,
  SignalCategory,
  Lead,
  LeadShortlist,
  SearchStrategyResult,
} from "../models/types.js";

export class LinkedInService {
  public authManager: LinkedInOAuthManager;
  public dataAdapter: LinkedInDataAdapter;
  public profileAnalyzer: ProfileAnalyzer;
  public postAnalyzer: PostAnalyzer;
  public topicAnalyzer: TopicAnalyzer;
  public signalDetector: SignalDetector;
  public opportunityDetector: OpportunityDetector;
  public timelineBuilder: TimelineBuilder;
  public searchResultsAdapter: SearchResultsSourceAdapter;

  constructor() {
    this.authManager = new LinkedInOAuthManager();
    this.dataAdapter = new LinkedInDataAdapter();
    this.profileAnalyzer = new ProfileAnalyzer();
    this.postAnalyzer = new PostAnalyzer();
    this.topicAnalyzer = new TopicAnalyzer();
    this.signalDetector = new SignalDetector();
    this.opportunityDetector = new OpportunityDetector();
    this.timelineBuilder = new TimelineBuilder();
    this.searchResultsAdapter = new SearchResultsSourceAdapter();
  }

  public buildLeadSearch(input: { objective: string; locations?: string[]; companySizes?: string[]; decisionMakers?: string[]; keywords?: string[] }): SearchStrategyResult {
    return SearchStrategyBuilder.buildStrategy(input);
  }

  public generateBooleanSearch(titles: string[], keywords: string[], exclusions?: string[]) {
    return BooleanQueryGenerator.generate(titles, keywords, exclusions);
  }

  public importSearchResults(searchId: string, rawResults: any[]) {
    return this.searchResultsAdapter.importResults(rawResults, {
      searchName: searchId,
      discoveredAt: new Date().toISOString(),
    });
  }

  public analyzeSearchResults(searchId?: string, icpConfig?: ICPConfig) {
    const leads = this.searchResultsAdapter.getImportedLeads();
    const scored = leads.map((l) => {
      l.leadScore = LeadScorer.score(l, icpConfig);
      l.icpMatch = ICPMatcher.match(l, icpConfig);
      return l;
    });

    const highPriority = scored.filter((l) => l.leadScore?.classification === "Hot Prospect");
    const mediumPriority = scored.filter((l) => l.leadScore?.classification === "Strong Prospect");
    const lowPriority = scored.filter((l) => l.leadScore?.classification === "Possible Prospect" || l.leadScore?.classification === "Low Priority");

    return {
      total: scored.length,
      qualified: highPriority.length + mediumPriority.length,
      highPriority: highPriority.length,
      mediumPriority: mediumPriority.length,
      lowPriority: lowPriority.length,
      leads: scored,
    };
  }

  public matchICP(leadOrId: string | Lead, customICP?: ICPConfig) {
    let lead: Lead;
    if (typeof leadOrId === "string") {
      lead = this.searchResultsAdapter.getImportedLeads().find((l) => l.id === leadOrId) || {
        id: leadOrId,
        profile: { id: leadOrId, profileUrl: "", fullName: "John Smith", headline: { value: "Founder at XYZ Agency", availability: "available" as const }, about: { value: "", availability: "available" as const }, current_role: { title: "Founder", company: "XYZ Agency" }, specialties: ["Google Ads", "PPC"], skills: ["GA4"], retrieved_at: "" },
        role: "Founder",
        source: "Mock",
        observedSignals: [],
        opportunities: [],
        researchStatus: "new",
      };
    } else {
      lead = leadOrId;
    }
    return ICPMatcher.match(lead, customICP);
  }

  public scoreLead(leadOrId: string | Lead, icpConfig?: ICPConfig) {
    let lead: Lead;
    if (typeof leadOrId === "string") {
      lead = this.searchResultsAdapter.getImportedLeads().find((l) => l.id === leadOrId) || {
        id: leadOrId,
        profile: { id: leadOrId, profileUrl: "", fullName: "John Smith", headline: { value: "Founder at XYZ Agency", availability: "available" as const }, about: { value: "", availability: "available" as const }, current_role: { title: "Founder", company: "XYZ Agency" }, specialties: ["Google Ads", "PPC"], skills: ["GA4"], retrieved_at: "" },
        role: "Founder",
        source: "Mock",
        observedSignals: [],
        opportunities: [],
        researchStatus: "new",
      };
    } else {
      lead = leadOrId;
    }
    return LeadScorer.score(lead, icpConfig);
  }

  public rankLeads(sortBy: "score" | "opportunity" | "intent" | "icp" = "score", limit: number = 20, icpConfig?: ICPConfig) {
    const leads = this.searchResultsAdapter.getImportedLeads();
    return LeadRanker.rankLeads(leads, sortBy, icpConfig, limit);
  }

  public createShortlist(name: string = "Top Prospects Shortlist", limit: number = 20, icpConfig?: ICPConfig): LeadShortlist {
    const leads = this.searchResultsAdapter.getImportedLeads();
    return LeadRanker.createShortlist(leads, name, limit, icpConfig);
  }

  public compareProfiles(profileIds: string[]) {
    const leads = this.searchResultsAdapter.getImportedLeads().filter((l) => profileIds.includes(l.id));
    return ComparisonEngine.compareProfiles(leads);
  }

  public async comparePeriods(profileId: string, p1From: string, p1To: string, p2From: string, p2To: string) {
    const actP1 = await this.dataAdapter.getActivities(profileId, p1From, p1To);
    const actP2 = await this.dataAdapter.getActivities(profileId, p2From, p2To);
    return ComparisonEngine.comparePeriods(actP1, actP2, `Period 1 (${p1From} - ${p1To})`, `Period 2 (${p2From} - ${p2To})`);
  }

  public async researchProfile(
    profileId: string,
    from?: string,
    to?: string,
    icp?: ICPConfig
  ): Promise<FullProfileResearchReport> {
    const rawProfile = await this.dataAdapter.getProfile(profileId);
    const activities = await this.dataAdapter.getActivities(profileId, from, to);

    const profileOverview = this.profileAnalyzer.analyzeProfile(rawProfile);
    const mainTopics = this.topicAnalyzer.extractTopics(activities);
    const signals = this.signalDetector.detectSignals(activities, "all");
    const opportunities = this.opportunityDetector.findOpportunities(activities);
    const prospectFit = this.profileAnalyzer.analyzeProspect(rawProfile, icp);
    const timeline = this.timelineBuilder.buildTimeline(activities);

    const postsCount = activities.filter((a) => a.activity_type === "post").length;
    const commentsCount = activities.filter((a) => a.activity_type === "comment").length;

    return {
      profile_overview: profileOverview,
      recent_activity_summary: {
        total_items: activities.length,
        posts_count: postsCount,
        comments_count: commentsCount,
        date_range: {
          from: from || "2026-07-01",
          to: to || "2026-08-31",
        },
      },
      main_topics: mainTopics,
      recent_developments: signals.map((s) => s.description),
      pain_points: Array.from(new Set(signals.filter((s) => s.category === "tracking").map((s) => s.description))),
      tracking_opportunities: opportunities,
      prospect_fit: prospectFit,
      best_conversation_angle: "Their recent discussion around conversion discrepancies and CRM lead quality attribution.",
      timeline,
    };
  }

  public async getProfileIntelligence(profileId: string) {
    const raw = await this.dataAdapter.getProfile(profileId);
    return this.profileAnalyzer.analyzeProfile(raw);
  }

  public async getProspectFit(profileId: string, icp?: ICPConfig) {
    const raw = await this.dataAdapter.getProfile(profileId);
    return this.profileAnalyzer.analyzeProspect(raw, icp);
  }

  public async getSignals(profileId: string, category: "all" | SignalCategory = "all") {
    const activities = await this.dataAdapter.getActivities(profileId);
    return this.signalDetector.detectSignals(activities, category);
  }

  public async getOpportunities(profileId: string) {
    const activities = await this.dataAdapter.getActivities(profileId);
    return this.opportunityDetector.findOpportunities(activities);
  }
}
