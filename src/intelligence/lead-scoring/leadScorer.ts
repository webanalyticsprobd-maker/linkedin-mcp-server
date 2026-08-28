import { Lead, LeadScoreResult, LeadScoreBreakdown, LeadClassification, ICPConfig } from "../../models/types.js";
import { DEFAULT_LEAD_SCORING_WEIGHTS, DEFAULT_TARGET_ICP } from "../../config/constants.js";

export class LeadScorer {
  public static score(lead: Lead, icpConfig?: ICPConfig): LeadScoreResult {
    const icp = icpConfig || DEFAULT_TARGET_ICP;
    const weights = DEFAULT_LEAD_SCORING_WEIGHTS;

    const reasons: string[] = [];
    let icpFit = 0;
    let serviceRelevance = 0;
    let decisionMakerAuthority = 0;
    let recentActivity = 0;
    let buyingSignals = 0;
    let serviceOpportunity = 0;

    // 1. Decision Maker Authority (Max 15)
    const title = (lead.role || lead.profile.headline.value || "").toLowerCase();
    if (icp.decisionMakerTitles.some((dm) => title.includes(dm.toLowerCase()))) {
      decisionMakerAuthority = weights.decisionMakerAuthority;
      reasons.push(`Decision maker title matches '${lead.role}'.`);
    } else {
      decisionMakerAuthority = 5;
    }

    // 2. ICP Business Type Fit (Max 30)
    const companyName = (lead.company?.name || "").toLowerCase();
    const about = (lead.profile.about.value || "").toLowerCase();
    if (icp.businessTypes.some((bt) => companyName.includes(bt.toLowerCase()) || about.includes(bt.toLowerCase()) || title.includes(bt.toLowerCase()))) {
      icpFit = weights.icpFit;
      reasons.push("Business type matches target agency profile.");
    } else {
      icpFit = 18;
    }

    // 3. Service Relevance (Max 20)
    const specialties = lead.profile.specialties || [];
    const matchedServices = specialties.filter((s) => icp.services.some((srv) => srv.toLowerCase() === s.toLowerCase()));
    if (matchedServices.length > 0) {
      serviceRelevance = Math.min(weights.serviceRelevance, matchedServices.length * 10);
      reasons.push(`Offers core target services: ${matchedServices.join(", ")}.`);
    } else {
      serviceRelevance = 10;
    }

    // 4. Recent Activity (Max 10)
    if (lead.observedSignals && lead.observedSignals.length > 0) {
      recentActivity = weights.recentActivity;
      reasons.push("Observed recent professional activity on LinkedIn.");
    } else {
      recentActivity = 5;
    }

    // 5. Buying / Business Signals (Max 15)
    const trackingSignals = (lead.observedSignals || []).filter((s) => s.category === "tracking" || s.category === "growth");
    if (trackingSignals.length > 0) {
      buyingSignals = Math.min(weights.buyingSignals, trackingSignals.length * 8);
      reasons.push(`Detected ${trackingSignals.length} business/tracking signals.`);
    }

    // 6. Service Opportunity (Max 10)
    if (lead.opportunities && lead.opportunities.length > 0) {
      serviceOpportunity = weights.serviceOpportunity;
      reasons.push(`Identified ${lead.opportunities.length} conversion tracking opportunities.`);
    }

    const total = Math.min(100, icpFit + serviceRelevance + decisionMakerAuthority + recentActivity + buyingSignals + serviceOpportunity);

    let classification: LeadClassification = "Low Priority";
    if (total >= 85) classification = "Hot Prospect";
    else if (total >= 70) classification = "Strong Prospect";
    else if (total >= 50) classification = "Possible Prospect";

    const breakdown: LeadScoreBreakdown = {
      icpFit,
      serviceRelevance,
      decisionMakerAuthority,
      recentActivity,
      buyingSignals,
      serviceOpportunity,
    };

    return {
      total,
      classification,
      breakdown,
      reasons,
      confidence: Number((total / 100).toFixed(2)),
    };
  }
}
