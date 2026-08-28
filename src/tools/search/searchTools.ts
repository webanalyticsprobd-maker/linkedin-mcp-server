import { LinkedInService } from "../../services/linkedinService.js";
import {
  buildLeadSearchSchema,
  generateBooleanSearchSchema,
  importSearchResultsSchema,
  analyzeSearchResultsSchema,
  filterLeadsSchema,
} from "../../schemas/toolSchemas.js";

export function registerSearchTools(server: any, service: LinkedInService) {
  // 1. linkedin_build_lead_search
  server.tool(
    "linkedin_build_lead_search",
    "Translates business objectives into a structured LinkedIn lead search plan and Boolean queries.",
    buildLeadSearchSchema,
    async (args: any) => {
      try {
        const strategy = service.buildLeadSearch(args);
        return { content: [{ type: "text" as const, text: JSON.stringify(strategy, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );

  // 2. linkedin_generate_boolean_search
  server.tool(
    "linkedin_generate_boolean_search",
    "Generates optimized Boolean search strings for LinkedIn People Search, Company Search, and Google X-ray.",
    generateBooleanSearchSchema,
    async ({ titles, keywords, exclusions }: any) => {
      try {
        const queries = service.generateBooleanSearch(titles, keywords, exclusions);
        return { content: [{ type: "text" as const, text: JSON.stringify(queries, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );

  // 3. linkedin_import_search_results
  server.tool(
    "linkedin_import_search_results",
    "Ingests JSON/CSV search result objects or profile URL lists into normalized Lead entities.",
    importSearchResultsSchema,
    async ({ searchId, results }: any) => {
      try {
        const summary = service.importSearchResults(searchId, results);
        return { content: [{ type: "text" as const, text: JSON.stringify(summary, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );

  // 4. linkedin_analyze_search_results
  server.tool(
    "linkedin_analyze_search_results",
    "Categorizes, filters, and performs preliminary ICP scoring on an imported search result batch.",
    analyzeSearchResultsSchema,
    async ({ searchId, icp }: any) => {
      try {
        const analysis = service.analyzeSearchResults(searchId, icp);
        return { content: [{ type: "text" as const, text: JSON.stringify(analysis, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );

  // 5. linkedin_filter_leads
  server.tool(
    "linkedin_filter_leads",
    "Filters lead batches by minimum score, job title, location, business type, or active tracking opportunities.",
    filterLeadsSchema,
    async (args: any) => {
      try {
        const leads = service.searchResultsAdapter.getImportedLeads();
        const filtered = service.searchResultsAdapter.getImportedLeads().filter((l) => {
          if (args.minScore && (l.leadScore?.total || 0) < args.minScore) return false;
          if (args.title && !l.role.toLowerCase().includes(args.title.toLowerCase())) return false;
          if (args.hasTrackingOpportunity && (!l.opportunities || l.opportunities.length === 0)) return false;
          return true;
        });

        return { content: [{ type: "text" as const, text: JSON.stringify({ total: leads.length, filteredCount: filtered.length, leads: filtered }, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );
}
