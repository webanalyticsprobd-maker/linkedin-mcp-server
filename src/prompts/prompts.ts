export function registerAllLinkedInPrompts(server: any) {
  server.prompt("profile-analysis", "Analyzes professional positioning and ICP match.", { profileId: { description: "Profile ID or URL", required: true } }, ({ profileId }: any) => ({
    messages: [{ role: "user", content: { type: "text", text: `Analyze profile '${profileId}' using linkedin_analyze_profile.` } }]
  }));

  server.prompt("prospect-analysis", "Evaluates lead score and outreach angles.", { profileId: { description: "Profile ID", required: true } }, ({ profileId }: any) => ({
    messages: [{ role: "user", content: { type: "text", text: `Evaluate prospect '${profileId}' using linkedin_analyze_prospect and linkedin_score_lead.` } }]
  }));

  server.prompt("recent-activity-analysis", "Analyzes recent date-range activity.", { profileId: { description: "Profile ID", required: true } }, ({ profileId }: any) => ({
    messages: [{ role: "user", content: { type: "text", text: `Analyze recent activity for '${profileId}' using linkedin_analyze_recent_activity.` } }]
  }));

  server.prompt("post-analysis", "Runs 15-dimension post deep dive.", { postId: { description: "Post ID", required: true } }, ({ postId }: any) => ({
    messages: [{ role: "user", content: { type: "text", text: `Run 15-dimension post analysis for post '${postId}' using linkedin_analyze_post.` } }]
  }));

  server.prompt("find-tracking-opportunities", "Discovers GA4, GTM, CAPI, and attribution opportunities.", { profileId: { description: "Profile ID", required: true } }, ({ profileId }: any) => ({
    messages: [{ role: "user", content: { type: "text", text: `Find conversion tracking opportunities for '${profileId}' using linkedin_detect_tracking_opportunities.` } }]
  }));

  server.prompt("generate-lead-search", "Generates Boolean search strings.", { objective: { description: "Search objective", required: true } }, ({ objective }: any) => ({
    messages: [{ role: "user", content: { type: "text", text: `Generate Boolean queries for '${objective}' using linkedin_build_lead_search.` } }]
  }));

  server.prompt("research-ppc-agency", "Specialized research workflow for PPC agency decision-makers.", { profileId: { description: "Profile ID", required: true } }, ({ profileId }: any) => ({
    messages: [{ role: "user", content: { type: "text", text: `Run specialized PPC agency research for '${profileId}' using linkedin_research_profile.` } }]
  }));
}
