import { ILinkedInDataSource, DataSourceCapabilities } from "./source.interface.js";
import { Lead, SearchContext } from "../models/types.js";
import { LeadDeduplicator } from "../utils/deduplication.js";

export class SearchResultsSourceAdapter implements ILinkedInDataSource {
  public name = "SearchResultsSourceAdapter";
  private importedLeads: Map<string, Lead> = new Map();

  public async capabilities(): Promise<DataSourceCapabilities> {
    return {
      profileLookup: true,
      postLookup: false,
      recentActivity: false,
      peopleSearch: true,
      companySearch: true,
      analytics: false,
    };
  }

  public importResults(rawItems: any[], searchContext?: SearchContext): { imported: number; duplicates: number; invalid: number; normalized: Lead[] } {
    let invalid = 0;
    const leadsToProcess: Lead[] = [];

    for (let i = 0; i < rawItems.length; i++) {
      const item = rawItems[i];
      if (!item || (typeof item !== "object" && typeof item !== "string")) {
        invalid++;
        continue;
      }

      const name = item.name || item.fullName || (typeof item === "string" ? item : `Prospect ${i + 1}`);
      const id = item.id || item.profileId || name.toLowerCase().replace(/[^a-z0-9]/g, "-");
      const title = item.title || item.role || item.headline || "Founder / Agency Owner";
      const companyName = item.company || item.companyName || "PPC & Performance Agency";

      const lead: Lead = {
        id,
        profile: {
          id,
          profileUrl: item.url || `https://www.linkedin.com/in/${id}/`,
          fullName: name,
          headline: { value: title, availability: "available" },
          about: { value: item.about || item.description || "Agency lead generation and paid search.", availability: "available" },
          location: { value: item.location || "United States", availability: "available" },
          industry: { value: item.industry || "Marketing & Advertising", availability: "available" },
          current_role: { title, company: companyName },
          specialties: item.specialties || ["Google Ads", "PPC", "Lead Generation"],
          skills: item.skills || ["Google Ads", "GA4", "GTM"],
          retrieved_at: new Date().toISOString(),
        },
        company: {
          id: companyName.toLowerCase().replace(/[^a-z0-9]/g, "-"),
          name: companyName,
          industry: "Digital Marketing",
          specialties: ["Google Ads", "PPC"],
          services: ["Paid Search", "Lead Generation"],
          source: "SearchImport",
        },
        role: title,
        source: "SearchImport",
        searchContext,
        observedSignals: [],
        opportunities: [],
        researchStatus: "new",
      };

      leadsToProcess.push(lead);
    }

    const dedup = LeadDeduplicator.deduplicateLeads(leadsToProcess);
    dedup.unique.forEach((l) => this.importedLeads.set(l.id, l));

    return {
      imported: rawItems.length,
      duplicates: dedup.duplicatesCount,
      invalid,
      normalized: dedup.unique,
    };
  }

  public getImportedLeads(): Lead[] {
    return Array.from(this.importedLeads.values());
  }
}
