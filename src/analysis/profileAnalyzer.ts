import { LinkedInProfile, ProfileIntelligence, ICPConfig, ProspectFitResult } from "../models/types.js";

export class ProfileAnalyzer {
  public analyzeProfile(profile: LinkedInProfile): ProfileIntelligence {
    const headline = (profile.headline.value || "").toLowerCase();
    const about = (profile.about.value || "").toLowerCase();

    let businessType = "Digital Agency";
    if (headline.includes("ppc") || headline.includes("google ads") || about.includes("ppc")) {
      businessType = "PPC & Lead-Gen Agency";
    } else if (headline.includes("ecommerce") || about.includes("e-commerce")) {
      businessType = "E-Commerce Agency";
    } else if (headline.includes("saas") || about.includes("software")) {
      businessType = "B2B SaaS";
    }

    const potentialMatch =
      businessType.includes("PPC") ||
      profile.specialties.some((s) => ["Google Ads", "PPC", "Lead Generation"].includes(s));

    return {
      name: profile.fullName,
      headline: profile.headline.value || "",
      current_role: profile.current_role,
      industry: profile.industry?.value || "Marketing & Advertising",
      specialties: profile.specialties,
      profile_summary: `This appears to be a ${businessType} led by ${profile.fullName}. Their services focus on paid search, lead generation, and performance marketing.`,
      business_type: businessType,
      potential_icp_match: potentialMatch,
    };
  }

  public analyzeProspect(profile: LinkedInProfile, icp?: ICPConfig): ProspectFitResult {
    const intel = this.analyzeProfile(profile);
    const reasons: string[] = [];
    const relevantSignals: string[] = [];
    let score = 0.5;

    const defaultTargetTypes = icp?.businessTypes || ["PPC Agency", "Lead Generation Agency", "PPC & Lead-Gen Agency"];
    const defaultServices = icp?.services || ["Google Ads", "Meta Ads", "PPC"];

    if (defaultTargetTypes.some((bt: string) => intel.business_type.toLowerCase().includes(bt.toLowerCase()))) {
      score += 0.25;
      reasons.push(`Business type matches target '${intel.business_type}'.`);
    }

    const matchingServices = intel.specialties.filter((s) =>
      defaultServices.some((ds: string) => ds.toLowerCase() === s.toLowerCase())
    );
    if (matchingServices.length > 0) {
      score += 0.15;
      reasons.push(`Offers core target services: ${matchingServices.join(", ")}.`);
    }

    if (profile.current_role.title.toLowerCase().includes("founder") || profile.current_role.title.toLowerCase().includes("director")) {
      score += 0.1;
      reasons.push("Decision maker role (Founder/Director).");
    }

    if (profile.skills.some((s) => ["Google Analytics 4", "GTM"].includes(s))) {
      relevantSignals.push("Uses GA4 and GTM for client performance measurement.");
    }

    const finalScore = Math.min(1.0, score);
    let fit: "strong" | "moderate" | "weak" = "weak";
    if (finalScore >= 0.8) fit = "strong";
    else if (finalScore >= 0.6) fit = "moderate";

    return {
      fit,
      confidence: Number(finalScore.toFixed(2)),
      reasons,
      relevant_signals: relevantSignals,
    };
  }
}
