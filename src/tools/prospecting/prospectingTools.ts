import { LinkedInService } from "../../services/linkedinService.js";
import {
  matchIcpSchema,
  scoreLeadSchema,
  rankLeadsSchema,
  analyzeProspectSchema,
  createLeadShortlistSchema,
} from "../../schemas/toolSchemas.js";

export function registerProspectingTools(server: any, service: LinkedInService) {
  // 1. linkedin_match_icp
  server.tool(
    "linkedin_match_icp",
    "Evaluates lead fit against custom Ideal Customer Profile rules with confidence scoring.",
    matchIcpSchema,
    async ({ leadId, icp }: any) => {
      try {
        const result = service.matchICP(leadId, icp);
        return { content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );

  // 2. linkedin_score_lead
  server.tool(
    "linkedin_score_lead",
    "Scores a lead using the 100-point Lead Scoring Engine (ICP Fit, Service Relevance, Authority, Signals).",
    scoreLeadSchema,
    async ({ leadId, icp }: any) => {
      try {
        const score = service.scoreLead(leadId, icp);
        return { content: [{ type: "text" as const, text: JSON.stringify(score, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );

  // 3. linkedin_rank_leads
  server.tool(
    "linkedin_rank_leads",
    "Ranks and sorts imported lead batches by overall lead score, tracking opportunities, or intent.",
    rankLeadsSchema,
    async ({ sortBy, limit }: any) => {
      try {
        const ranked = service.rankLeads(sortBy, limit);
        return { content: [{ type: "text" as const, text: JSON.stringify({ count: ranked.length, leads: ranked }, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );

  // 4. linkedin_analyze_prospect
  server.tool(
    "linkedin_analyze_prospect",
    "High-level prospect analyzer orchestrating profile, company, signals, ICP matching, and lead scoring.",
    analyzeProspectSchema,
    async ({ profileId, icp }: any) => {
      try {
        const fit = await service.getProspectFit(profileId, icp);
        return { content: [{ type: "text" as const, text: JSON.stringify(fit, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );

  // 5. linkedin_create_lead_shortlist
  server.tool(
    "linkedin_create_lead_shortlist",
    "Generates a curated shortlist of top prospects (e.g. Top 20 PPC agency founders).",
    createLeadShortlistSchema,
    async ({ name, limit, icp }: any) => {
      try {
        const shortlist = service.createShortlist(name, limit, icp);
        return { content: [{ type: "text" as const, text: JSON.stringify(shortlist, null, 2) }] };
      } catch (err: any) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
      }
    }
  );
}
