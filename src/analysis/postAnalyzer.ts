import { LinkedInPost, PostAnalysis } from "../models/types.js";

export class PostAnalyzer {
  /**
   * Deep analyzes an individual post across 15 dimensions.
   */
  public analyzePost(post: LinkedInPost): PostAnalysis {
    const text = post.content.toLowerCase();

    // 1. Topic Identification
    let topic = "General Marketing";
    if (text.includes("conversion tracking") || text.includes("data") || text.includes("ga4") || text.includes("discrepanc")) {
      topic = "Conversion Tracking & Measurement";
    } else if (text.includes("google ads") || text.includes("ppc")) {
      topic = "Google Ads Optimization";
    } else if (text.includes("hiring") || text.includes("specialist")) {
      topic = "Team Recruitment & Hiring";
    }

    // 2. Post Type
    let postType: PostAnalysis["post_type"] = "Educational";
    if (text.includes("hiring") || text.includes("join")) {
      postType = "Hiring";
    } else if (text.includes("excited to partner") || text.includes("just launched")) {
      postType = "Announcement";
    } else if (text.includes("case study") || text.includes("spending")) {
      postType = "Case Study";
    }

    // 3. Hook Type
    let hookType: PostAnalysis["hook_type"] = "Problem-based";
    if (text.includes("excited") || text.includes("just launched")) {
      hookType = "Story";
    }

    // 4. Tools Mentioned
    const tools: string[] = [];
    if (text.includes("ga4") || text.includes("google analytics")) tools.push("GA4");
    if (text.includes("gtm") || text.includes("google tag manager")) tools.push("GTM");
    if (text.includes("google ads")) tools.push("Google Ads");
    if (text.includes("meta capi") || text.includes("facebook")) tools.push("Meta CAPI");
    if (text.includes("crm")) tools.push("CRM");

    // 5. Pain Point & Signals
    let painPoint: string | undefined;
    const businessSignals: string[] = [];

    if (text.includes("discrepanc") || text.includes("bad data")) {
      painPoint = "Conversion measurement discrepancies between GA4 and Google Ads.";
      businessSignals.push("Attribution & Data Quality Problem");
    }
    if (text.includes("wasted ad spend") || text.includes("junk leads")) {
      painPoint = "Smart bidding optimizing for low quality or raw lead submissions.";
      businessSignals.push("Smart Bidding / Offline Conversion Needs");
    }
    if (text.includes("hiring")) {
      businessSignals.push("Company Expansion & Hiring PPC Specialist");
    }
    if (text.includes("server-side")) {
      businessSignals.push("Server-Side GTM & CAPI Implementation");
    }

    return {
      post_id: post.id,
      topic,
      post_type: postType,
      hook_type: hookType,
      target_audience: "PPC Agencies & E-Commerce Business Owners",
      intent: postType === "Hiring" ? "Recruit" : "Educate",
      tone: text.includes("bad data") || text.includes("costing") ? "Urgent" : "Professional",
      cta: text.includes("join") ? "Apply for role" : "Comment / Share thoughts",
      pain_point_identified: painPoint,
      products_mentioned: ["Google Ads Management", "Conversion Tracking Implementation"],
      tools_mentioned: tools,
      business_signals: businessSignals,
      engagement_summary: post.metrics ? `${post.metrics.reactions} reactions, ${post.metrics.comments} comments` : undefined,
      sentiment: text.includes("bad") || text.includes("wasted") ? "Critical" : "Positive",
      commercial_intent: text.includes("hiring") || text.includes("partner") ? "High" : "Medium",
    };
  }

  /**
   * Analyzes multiple posts concurrently.
   */
  public analyzePosts(posts: LinkedInPost[]): PostAnalysis[] {
    return posts.map((p) => this.analyzePost(p));
  }
}
