import { LinkedInOAuthManager } from "../auth/oauthManager.js";
import { LinkedInDataAdapter } from "../adapters/dataAdapter.js";
import { ProfileAnalyzer } from "../analysis/profileAnalyzer.js";
import { PostAnalyzer } from "../analysis/postAnalyzer.js";
import { TopicAnalyzer } from "../analysis/topicAnalyzer.js";
import { SignalDetector } from "../analysis/signalDetector.js";
import { OpportunityDetector } from "../analysis/opportunityDetector.js";
import { TimelineBuilder } from "../analysis/timelineBuilder.js";
import {
  FullProfileResearchReport,
  ICPConfig,
  SignalCategory,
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

  constructor() {
    this.authManager = new LinkedInOAuthManager();
    this.dataAdapter = new LinkedInDataAdapter();
    this.profileAnalyzer = new ProfileAnalyzer();
    this.postAnalyzer = new PostAnalyzer();
    this.topicAnalyzer = new TopicAnalyzer();
    this.signalDetector = new SignalDetector();
    this.opportunityDetector = new OpportunityDetector();
    this.timelineBuilder = new TimelineBuilder();
  }

  /**
   * High-level command: runs full profile research, normalizes data, detects signals, matches ICP, and returns structured intelligence.
   */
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

    const recentDevelopments = signals.map((s) => s.description);
    const painPoints = Array.from(
      new Set(
        signals
          .filter((s) => s.category === "tracking")
          .map((s) => s.description)
      )
    );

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
      recent_developments: recentDevelopments,
      pain_points: painPoints,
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
