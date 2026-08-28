import { SearchStrategyResult } from "../../models/types.js";
import { BooleanQueryGenerator } from "./booleanGenerator.js";

export class SearchStrategyBuilder {
  public static buildStrategy(input: {
    objective: string;
    locations?: string[];
    companySizes?: string[];
    decisionMakers?: string[];
    keywords?: string[];
  }): SearchStrategyResult {
    const titles = input.decisionMakers && input.decisionMakers.length > 0
      ? input.decisionMakers
      : ["Founder", "Owner", "CEO", "Managing Director", "Head of PPC"];

    const keywords = input.keywords && input.keywords.length > 0
      ? input.keywords
      : ["Google Ads", "PPC", "Paid Search", "Lead Generation"];

    const booleanQueries = BooleanQueryGenerator.generate(titles, keywords, ["recruiter", "software engineer"]);

    return {
      objective: input.objective,
      searchStrategy: `Targeting decision-makers (${titles.join(", ")}) in ${input.locations?.join(", ") || "target regions"} across PPC/Lead-Gen agencies matching keywords: ${keywords.join(", ")}.`,
      peopleKeywords: titles,
      companyKeywords: ["PPC Agency", "Lead Generation Agency", "Performance Marketing Agency"],
      booleanQueries,
      recommendedFilters: {
        locations: input.locations || ["United States"],
        companySizes: input.companySizes || ["2-10", "11-50"],
        industries: ["Marketing & Advertising", "Digital Media"],
      },
      exclusionKeywords: ["recruiter", "software engineer", "intern"],
      researchPlan: [
        "1. Execute Boolean query on LinkedIn search or Google X-ray.",
        "2. Export/paste search results into linkedin_import_search_results.",
        "3. Run linkedin_analyze_search_results to filter out non-agency titles.",
        "4. Run linkedin_score_lead to prioritize top decision makers.",
        "5. Execute linkedin_research_profile on top shortlisted prospects."
      ],
    };
  }
}
