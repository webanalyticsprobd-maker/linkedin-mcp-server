import { LinkedInService } from "../services/linkedinService.js";
import { DEFAULT_LEAD_SCORING_WEIGHTS, TRACKING_SIGNAL_KEYWORDS, DEFAULT_TARGET_ICP } from "../config/constants.js";

export function registerAllLinkedInResources(server: any, service: LinkedInService) {
  // 1. linkedin://profile/{id}
  server.resource("res-profile", "linkedin://profile/{id}", async (uri: any) => {
    const id = uri.pathname.split("/")[2] || "john-smith";
    const profile = await service.dataAdapter.getProfile(id);
    return { contents: [{ uri: uri.href, text: JSON.stringify(profile, null, 2), mimeType: "application/json" }] };
  });

  // 2. linkedin://profile/{id}/analysis
  server.resource("res-profile-analysis", "linkedin://profile/{id}/analysis", async (uri: any) => {
    const id = uri.pathname.split("/")[2] || "john-smith";
    const report = await service.researchProfile(id);
    return { contents: [{ uri: uri.href, text: JSON.stringify(report, null, 2), mimeType: "application/json" }] };
  });

  // 3. linkedin://profile/{id}/activity
  server.resource("res-activity", "linkedin://profile/{id}/activity", async (uri: any) => {
    const id = uri.pathname.split("/")[2] || "john-smith";
    const act = await service.dataAdapter.getActivities(id);
    return { contents: [{ uri: uri.href, text: JSON.stringify(act, null, 2), mimeType: "application/json" }] };
  });

  // 4. linkedin://profile/{id}/timeline
  server.resource("res-timeline", "linkedin://profile/{id}/timeline", async (uri: any) => {
    const id = uri.pathname.split("/")[2] || "john-smith";
    const act = await service.dataAdapter.getActivities(id);
    const timeline = service.timelineBuilder.buildTimeline(act);
    return { contents: [{ uri: uri.href, text: JSON.stringify(timeline, null, 2), mimeType: "application/json" }] };
  });

  // 5. linkedin://profile/{id}/signals
  server.resource("res-signals", "linkedin://profile/{id}/signals", async (uri: any) => {
    const id = uri.pathname.split("/")[2] || "john-smith";
    const signals = await service.getSignals(id);
    return { contents: [{ uri: uri.href, text: JSON.stringify(signals, null, 2), mimeType: "application/json" }] };
  });

  // 6. linkedin://profile/{id}/opportunities
  server.resource("res-opportunities", "linkedin://profile/{id}/opportunities", async (uri: any) => {
    const id = uri.pathname.split("/")[2] || "john-smith";
    const opps = await service.getOpportunities(id);
    return { contents: [{ uri: uri.href, text: JSON.stringify(opps, null, 2), mimeType: "application/json" }] };
  });

  // 7. linkedin://post/{id}
  server.resource("res-post", "linkedin://post/{id}", async (uri: any) => {
    const id = uri.pathname.split("/")[2] || "act-1";
    const posts = await service.dataAdapter.getPosts("john-smith");
    const post = posts.find((p) => p.id === id) || posts[0];
    return { contents: [{ uri: uri.href, text: JSON.stringify(post, null, 2), mimeType: "application/json" }] };
  });

  // 8. linkedin://company/{id}
  server.resource("res-company", "linkedin://company/{id}", async (uri: any) => {
    const id = uri.pathname.split("/")[2] || "xyz-agency";
    return {
      contents: [{
        uri: uri.href,
        text: JSON.stringify({ id, name: "XYZ Agency", industry: "Digital Marketing", specialties: ["Google Ads", "PPC", "Lead Gen"] }, null, 2),
        mimeType: "application/json"
      }]
    };
  });

  // 9. linkedin://lead/{id}
  server.resource("res-lead", "linkedin://lead/{id}", async (uri: any) => {
    const id = uri.pathname.split("/")[2] || "john-smith";
    const leads = service.searchResultsAdapter.getImportedLeads();
    const lead = leads.find((l) => l.id === id) || leads[0];
    return { contents: [{ uri: uri.href, text: JSON.stringify(lead, null, 2), mimeType: "application/json" }] };
  });

  // 10. linkedin://lead/{id}/score
  server.resource("res-lead-score", "linkedin://lead/{id}/score", async (uri: any) => {
    const id = uri.pathname.split("/")[2] || "john-smith";
    const score = service.scoreLead(id);
    return { contents: [{ uri: uri.href, text: JSON.stringify(score, null, 2), mimeType: "application/json" }] };
  });

  // 11. linkedin://shortlist/{id}
  server.resource("res-shortlist", "linkedin://shortlist/{id}", async (uri: any) => {
    const shortlist = service.createShortlist("Top Prospects Shortlist", 20);
    return { contents: [{ uri: uri.href, text: JSON.stringify(shortlist, null, 2), mimeType: "application/json" }] };
  });

  // 12. linkedin://icp/{id}
  server.resource("res-icp", "linkedin://icp/{id}", async (uri: any) => {
    return { contents: [{ uri: uri.href, text: JSON.stringify(DEFAULT_TARGET_ICP, null, 2), mimeType: "application/json" }] };
  });

  // 13. linkedin://config/lead-scoring
  server.resource("res-scoring-config", "linkedin://config/lead-scoring", async (uri: any) => {
    return { contents: [{ uri: uri.href, text: JSON.stringify(DEFAULT_LEAD_SCORING_WEIGHTS, null, 2), mimeType: "application/json" }] };
  });

  // 14. linkedin://config/tracking-signals
  server.resource("res-signals-config", "linkedin://config/tracking-signals", async (uri: any) => {
    return { contents: [{ uri: uri.href, text: JSON.stringify({ keywords: TRACKING_SIGNAL_KEYWORDS }, null, 2), mimeType: "application/json" }] };
  });
}
