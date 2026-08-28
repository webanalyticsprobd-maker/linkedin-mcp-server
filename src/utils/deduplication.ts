import { Lead } from "../models/types.js";

export interface DeduplicationResult<T> {
  unique: T[];
  duplicatesCount: number;
  duplicateIds: string[];
}

export class LeadDeduplicator {
  public static deduplicateLeads(leads: Lead[]): DeduplicationResult<Lead> {
    const seenIds = new Set<string>();
    const seenCombos = new Set<string>();
    const unique: Lead[] = [];
    const duplicateIds: string[] = [];

    for (const lead of leads) {
      const id = lead.profile.id;
      const combo = `${(lead.profile.fullName || "").toLowerCase()}_${(lead.profile.current_role?.company || "").toLowerCase()}`;

      if (seenIds.has(id) || (combo.length > 5 && seenCombos.has(combo))) {
        duplicateIds.push(id);
      } else {
        seenIds.add(id);
        if (combo.length > 5) seenCombos.add(combo);
        unique.push(lead);
      }
    }

    return {
      unique,
      duplicatesCount: duplicateIds.length,
      duplicateIds,
    };
  }
}
