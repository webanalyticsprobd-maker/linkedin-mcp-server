import { Lead, ICPConfig, ICPMatchResult } from "../../models/types.js";
import { DEFAULT_TARGET_ICP } from "../../config/constants.js";

export class ICPMatcher {
  public static match(lead: Lead, customICP?: ICPConfig): ICPMatchResult {
    const icp = customICP || DEFAULT_TARGET_ICP;
    const matchedCriteria: string[] = [];
    const missingCriteria: string[] = [];
    const conflictingCriteria: string[] = [];
    let score = 50;

    const title = (lead.role || lead.profile.headline.value || "").toLowerCase();
    if (icp.decisionMakerTitles.some((dm) => title.includes(dm.toLowerCase()))) {
      matchedCriteria.push(`Decision maker role: ${lead.role}`);
      score += 20;
    } else {
      missingCriteria.push("Not an explicit C-level or Founder title");
    }

    const company = (lead.company?.name || "").toLowerCase();
    const about = (lead.profile.about.value || "").toLowerCase();
    if (icp.businessTypes.some((bt) => company.includes(bt.toLowerCase()) || about.includes(bt.toLowerCase()))) {
      matchedCriteria.push("Matches agency business model");
      score += 15;
    }

    const specialties = lead.profile.specialties || [];
    const matched = specialties.filter((s) => icp.services.some((srv) => srv.toLowerCase() === s.toLowerCase()));
    if (matched.length > 0) {
      matchedCriteria.push(`Target services offered: ${matched.join(", ")}`);
      score += 15;
    }

    const finalScore = Math.min(100, score);
    let match: "strong" | "moderate" | "weak" = "weak";
    if (finalScore >= 80) match = "strong";
    else if (finalScore >= 65) match = "moderate";

    return {
      match,
      fit: match,
      score: finalScore,
      matchedCriteria,
      missingCriteria,
      conflictingCriteria,
      confidence: Number((finalScore / 100).toFixed(2)),
    };
  }
}
