import { Lead, LeadShortlist, ICPConfig } from "../../models/types.js";
import { LeadScorer } from "../lead-scoring/leadScorer.js";

export class LeadRanker {
  public static rankLeads(
    leads: Lead[],
    sortBy: "score" | "opportunity" | "intent" | "icp" = "score",
    icpConfig?: ICPConfig,
    limit: number = 20
  ): Lead[] {
    const scoredLeads = leads.map((l) => {
      if (!l.leadScore) {
        l.leadScore = LeadScorer.score(l, icpConfig);
      }
      return l;
    });

    scoredLeads.sort((a, b) => {
      if (sortBy === "opportunity") {
        return (b.opportunities.length || 0) - (a.opportunities.length || 0);
      }
      return (b.leadScore?.total || 0) - (a.leadScore?.total || 0);
    });

    return scoredLeads.slice(0, limit);
  }

  public static filterLeads(
    leads: Lead[],
    filter: {
      minScore?: number;
      title?: string;
      location?: string;
      businessType?: string;
      hasTrackingOpportunity?: boolean;
    }
  ): Lead[] {
    return leads.filter((l) => {
      const score = l.leadScore?.total || LeadScorer.score(l).total;
      if (filter.minScore !== undefined && score < filter.minScore) return false;

      if (filter.title) {
        const role = (l.role || l.profile.headline.value || "").toLowerCase();
        if (!role.includes(filter.title.toLowerCase())) return false;
      }

      if (filter.hasTrackingOpportunity && (!l.opportunities || l.opportunities.length === 0)) {
        return false;
      }

      return true;
    });
  }

  public static createShortlist(
    leads: Lead[],
    name: string = "Top Prospects Shortlist",
    limit: number = 20,
    icpConfig?: ICPConfig
  ): LeadShortlist {
    const ranked = this.rankLeads(leads, "score", icpConfig, limit);

    return {
      id: `shortlist-${Date.now()}`,
      name,
      totalLeads: leads.length,
      selectedCount: ranked.length,
      leads: ranked.map((l, index) => {
        const scoreRes = l.leadScore || LeadScorer.score(l, icpConfig);
        return {
          rank: index + 1,
          name: l.profile.fullName,
          role: l.role,
          company: l.company?.name || "Digital Marketing Agency",
          score: scoreRes.total,
          classification: scoreRes.classification,
          topReasons: scoreRes.reasons,
          bestOpportunity: l.opportunities[0]?.title || "GA4 & Google Ads Conversion Audit",
          importantSignal: l.observedSignals[0]?.description || "Recent discussion on conversion measurement",
          confidence: scoreRes.confidence,
        };
      }),
    };
  }
}
