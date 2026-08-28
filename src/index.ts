import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { LinkedInService } from "./services/linkedinService.js";
import { registerLinkedInResources } from "./resources/resourceResolvers.js";
import { registerLinkedInPrompts } from "./prompts/promptTemplates.js";
import {
  researchProfileSchema,
  analyzeProfileSchema,
  analyzePostSchema,
  analyzeActivitySchema,
  extractTopicsSchema,
  detectSignalsSchema,
  analyzeProspectSchema,
  findOpportunitiesSchema,
  buildTimelineSchema,
  analyzeContentStrategySchema,
} from "./models/schemas.js";

const service = new LinkedInService();

const server = new McpServer({
  name: "linkedin-intelligence-mcp-server",
  version: "1.0.0",
});

// ---------------------------------------------------------
// 1. ORCHESTRATOR TOOL: linkedin_research_profile
// ---------------------------------------------------------
server.tool(
  "linkedin_research_profile",
  "Runs full end-to-end profile research, activity normalization, topic extraction, business signal detection, ICP matching, and tracking opportunity discovery.",
  researchProfileSchema,
  async ({ profile_id, from, to, icp }) => {
    try {
      const report = await service.researchProfile(profile_id, from, to, icp as any);
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(report, null, 2),
          },
        ],
      };
    } catch (err: any) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ error: true, message: err.message }),
          },
        ],
      };
    }
  }
);

// ---------------------------------------------------------
// 2. TOOL: linkedin_analyze_profile
// ---------------------------------------------------------
server.tool(
  "linkedin_analyze_profile",
  "Analyzes static profile headline, about section, experience, skills, and business positioning.",
  analyzeProfileSchema,
  async ({ profile_id }) => {
    try {
      const intel = await service.getProfileIntelligence(profile_id);
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(intel, null, 2),
          },
        ],
      };
    } catch (err: any) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ error: true, message: err.message }),
          },
        ],
      };
    }
  }
);

// ---------------------------------------------------------
// 3. TOOL: linkedin_analyze_post (Deep 15-Dimension Post Analyzer)
// ---------------------------------------------------------
server.tool(
  "linkedin_analyze_post",
  "Performs a deep 15-dimension analysis on a single LinkedIn post (hook, topic, post type, pain points, tools, sentiment, commercial intent).",
  analyzePostSchema,
  async ({ post_id, post_content }) => {
    try {
      const posts = await service.dataAdapter.getPosts("john-smith");
      const targetPost = posts.find((p) => p.id === post_id) || {
        id: post_id,
        profile_id: "john-smith",
        author_name: "John Smith",
        created_at: new Date().toISOString(),
        content: post_content || "We noticed massive conversion discrepancies between GA4 and Google Ads for several client accounts.",
      };

      const analysis = service.postAnalyzer.analyzePost(targetPost);
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(analysis, null, 2),
          },
        ],
      };
    } catch (err: any) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ error: true, message: err.message }),
          },
        ],
      };
    }
  }
);

// ---------------------------------------------------------
// 4. TOOL: linkedin_detect_business_signals
// ---------------------------------------------------------
server.tool(
  "linkedin_detect_business_signals",
  "Scans profile activity to discover growth, marketing, and technical tracking signals (GA4, GTM, CAPI, Attribution).",
  detectSignalsSchema,
  async ({ profile_id, category }) => {
    try {
      const signals = await service.getSignals(profile_id, category as any);
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ profile_id, category, signals_count: signals.length, signals }, null, 2),
          },
        ],
      };
    } catch (err: any) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ error: true, message: err.message }),
          },
        ],
      };
    }
  }
);

// ---------------------------------------------------------
// 5. TOOL: linkedin_analyze_prospect
// ---------------------------------------------------------
server.tool(
  "linkedin_analyze_prospect",
  "Evaluates whether a target LinkedIn profile fits a specified Ideal Customer Profile (ICP) rule set.",
  analyzeProspectSchema,
  async ({ profile_id, icp }) => {
    try {
      const result = await service.getProspectFit(profile_id, icp as any);
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (err: any) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ error: true, message: err.message }),
          },
        ],
      };
    }
  }
);

// ---------------------------------------------------------
// 6. TOOL: linkedin_find_opportunities
// ---------------------------------------------------------
server.tool(
  "linkedin_find_opportunities",
  "Identifies specific technical tracking or marketing service opportunities based on observed activity.",
  findOpportunitiesSchema,
  async ({ profile_id }) => {
    try {
      const opportunities = await service.getOpportunities(profile_id);
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ profile_id, opportunities_found: opportunities.length, opportunities }, null, 2),
          },
        ],
      };
    } catch (err: any) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ error: true, message: err.message }),
          },
        ],
      };
    }
  }
);

// ---------------------------------------------------------
// 7. TOOL: linkedin_extract_topics
// ---------------------------------------------------------
server.tool(
  "linkedin_extract_topics",
  "Extracts top professional topics and mention frequencies from retrieved activity.",
  extractTopicsSchema,
  async ({ profile_id }) => {
    try {
      const activities = await service.dataAdapter.getActivities(profile_id);
      const topics = service.topicAnalyzer.extractTopics(activities);
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ profile_id, top_topics: topics }, null, 2),
          },
        ],
      };
    } catch (err: any) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ error: true, message: err.message }),
          },
        ],
      };
    }
  }
);

// ---------------------------------------------------------
// 8. TOOL: linkedin_build_activity_timeline
// ---------------------------------------------------------
server.tool(
  "linkedin_build_activity_timeline",
  "Generates a chronological timeline summary of a profile's recent professional activities.",
  buildTimelineSchema,
  async ({ profile_id, from, to }) => {
    try {
      const activities = await service.dataAdapter.getActivities(profile_id, from, to);
      const timeline = service.timelineBuilder.buildTimeline(activities);
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ profile_id, timeline_items: timeline.length, timeline }, null, 2),
          },
        ],
      };
    } catch (err: any) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ error: true, message: err.message }),
          },
        ],
      };
    }
  }
);

// ---------------------------------------------------------
// 9. TOOL: linkedin_auth_status
// ---------------------------------------------------------
server.tool(
  "linkedin_auth_status",
  "Checks the current OAuth connection status and active API permissions.",
  {},
  async () => {
    const status = service.authManager.getAuthStatus();
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(status, null, 2),
        },
      ],
    };
  }
);

// Register Resources & Prompts
registerLinkedInResources(server, service);
registerLinkedInPrompts(server);

// Connect via Stdio Server Transport
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("LinkedIn Intelligence & Research MCP Server running on stdio transport.");
}

main().catch((err) => {
  console.error("Fatal initialization error in LinkedIn MCP Server:", err);
  process.exit(1);
});
