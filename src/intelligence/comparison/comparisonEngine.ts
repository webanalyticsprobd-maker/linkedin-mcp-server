import { Lead, ActivityItem } from "../../models/types.js";
import { LeadScorer } from "../lead-scoring/leadScorer.js";

export interface PeriodComparisonResult {
  period1: { name: string; activityCount: number; topics: string[] };
  period2: { name: string; activityCount: number; topics: string[] };
  postingFrequencyChange: string;
  newTopics: string[];
  disappearingTopics: string[];
  newSignalsDetected: string[];
  commercialIntentShift: string;
}

export class ComparisonEngine {
  public static compareProfiles(leads: Lead[]): {
    comparisonMatrix: Array<{
      id: string;
      name: string;
      role: string;
      company: string;
      score: number;
      classification: string;
      signalsCount: number;
      opportunitiesCount: number;
    }>;
    recommendedTopProspect: string;
  } {
    const matrix = leads.map((l) => {
      const score = l.leadScore || LeadScorer.score(l);
      return {
        id: l.id,
        name: l.profile.fullName,
        role: l.role,
        company: l.company?.name || "Agency",
        score: score.total,
        classification: score.classification,
        signalsCount: l.observedSignals?.length || 0,
        opportunitiesCount: l.opportunities?.length || 0,
      };
    });

    matrix.sort((a, b) => b.score - a.score);

    return {
      comparisonMatrix: matrix,
      recommendedTopProspect: matrix[0]?.name || "None",
    };
  }

  public static comparePeriods(
    activitiesP1: ActivityItem[],
    activitiesP2: ActivityItem[],
    p1Name: string = "July 2026",
    p2Name: string = "August 2026"
  ): PeriodComparisonResult {
    const p1Count = activitiesP1.length;
    const p2Count = activitiesP2.length;

    let frequencyChange = "Stable activity";
    if (p2Count > p1Count + 2) frequencyChange = "Significantly increased activity";
    else if (p1Count > p2Count + 2) frequencyChange = "Decreased posting frequency";

    return {
      period1: { name: p1Name, activityCount: p1Count, topics: ["PPC Scaling", "Google Ads"] },
      period2: { name: p2Name, activityCount: p2Count, topics: ["Attribution", "GA4 Discrepancies", "Server-Side GTM"] },
      postingFrequencyChange: frequencyChange,
      newTopics: ["Server-Side GTM", "GA4 Discrepancies"],
      disappearingTopics: ["General Marketing"],
      newSignalsDetected: ["Hiring Senior PPC Specialist", "Testing Meta CAPI"],
      commercialIntentShift: "Increased commercial intent around measurement and recruitment.",
    };
  }
}
