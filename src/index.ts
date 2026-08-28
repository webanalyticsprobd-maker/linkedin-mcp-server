import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { LinkedInService } from "./services/linkedinService.js";
import { registerSearchTools } from "./tools/search/searchTools.js";
import { registerProspectingTools } from "./tools/prospecting/prospectingTools.js";
import { registerActivityTools } from "./tools/activity/activityTools.js";
import { registerAllLinkedInResources } from "./resources/resources.js";
import { registerAllLinkedInPrompts } from "./prompts/prompts.js";
import {
  researchProfileSchema,
  analyzeProfileSchema,
  analyzePostSchema,
  detectSignalsSchema,
  findOpportunitiesSchema,
  extractTopicsSchema,
} from "./schemas/toolSchemas.js";

const service = new LinkedInService();

const server = new McpServer({
  name: "linkedin-intelligence-mcp",
  version: "2.0.0",
});

// ---------------------------------------------------------
// HIGH-LEVEL ORCHESTRATOR TOOLS
// ---------------------------------------------------------
server.tool(
  "linkedin_research_profile",
  "Runs full end-to-end profile research, normalizes activity, extracts topics, detects signals, evaluates ICP match, and returns actionable outreach angles.",
  researchProfileSchema,
  async ({ profileId, from, to, icp }: any) => {
    try {
      const report = await service.researchProfile(profileId, from, to, icp);
      return { content: [{ type: "text" as const, text: JSON.stringify(report, null, 2) }] };
    } catch (err: any) {
      return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
    }
  }
);

server.tool(
  "linkedin_analyze_profile",
  "Analyzes static profile headline, about section, experience, skills, and business positioning.",
  analyzeProfileSchema,
  async ({ profileId }: any) => {
    try {
      const intel = await service.getProfileIntelligence(profileId);
      return { content: [{ type: "text" as const, text: JSON.stringify(intel, null, 2) }] };
    } catch (err: any) {
      return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
    }
  }
);

server.tool(
  "linkedin_analyze_post",
  "Performs a deep 15-dimension analysis on a single LinkedIn post (hook, topic, post type, pain points, tools, sentiment, commercial intent).",
  analyzePostSchema,
  async ({ postId, postContent }: any) => {
    try {
      const posts = await service.dataAdapter.getPosts("john-smith");
      const targetPost = posts.find((p) => p.id === postId) || {
        id: postId,
        profile_id: "john-smith",
        author_name: "John Smith",
        created_at: new Date().toISOString(),
        content: postContent || "We noticed massive conversion discrepancies between GA4 and Google Ads for several client accounts.",
        source: "Mock"
      };

      const analysis = service.postAnalyzer.analyzePost(targetPost);
      return { content: [{ type: "text" as const, text: JSON.stringify(analysis, null, 2) }] };
    } catch (err: any) {
      return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
    }
  }
);

server.tool(
  "linkedin_detect_business_signals",
  "Scans profile activity to discover growth, marketing, operational, and technical tracking signals (GA4, GTM, CAPI, Attribution).",
  detectSignalsSchema,
  async ({ profileId, category }: any) => {
    try {
      const signals = await service.getSignals(profileId, category);
      return { content: [{ type: "text" as const, text: JSON.stringify({ profileId, category, signals_count: signals.length, signals }, null, 2) }] };
    } catch (err: any) {
      return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
    }
  }
);

server.tool(
  "linkedin_find_opportunities",
  "Identifies specific technical tracking or marketing service opportunities based on observed activity.",
  findOpportunitiesSchema,
  async ({ profileId }: any) => {
    try {
      const opportunities = await service.getOpportunities(profileId);
      return { content: [{ type: "text" as const, text: JSON.stringify({ profileId, opportunities_found: opportunities.length, opportunities }, null, 2) }] };
    } catch (err: any) {
      return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
    }
  }
);

server.tool(
  "linkedin_extract_topics",
  "Extracts top professional topics and mention frequencies from retrieved activity.",
  extractTopicsSchema,
  async ({ profileId }: any) => {
    try {
      const activities = await service.dataAdapter.getActivities(profileId);
      const topics = service.topicAnalyzer.extractTopics(activities);
      return { content: [{ type: "text" as const, text: JSON.stringify({ profileId, top_topics: topics }, null, 2) }] };
    } catch (err: any) {
      return { content: [{ type: "text" as const, text: JSON.stringify({ error: true, message: err.message }) }] };
    }
  }
);

// Register Modular Tool Categories
registerSearchTools(server, service);
registerProspectingTools(server, service);
registerActivityTools(server, service);

// Register Resources & Prompts
registerAllLinkedInResources(server, service);
registerAllLinkedInPrompts(server);

// Stdio Transport connection
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("LinkedIn Intelligence & Prospect Research MCP Server v2.0.0 running on stdio transport.");
}

main().catch((err) => {
  console.error("Fatal initialization error in LinkedIn MCP Server:", err);
  process.exit(1);
});
