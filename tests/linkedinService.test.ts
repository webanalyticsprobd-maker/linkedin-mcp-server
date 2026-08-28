import { describe, it, expect, beforeEach } from "vitest";
import { LinkedInService } from "../src/services/linkedinService.js";
import { LinkedInUrlParser } from "../src/utils/urlParser.js";

describe("Enterprise LinkedIn Intelligence MCP Server Suite v2.0", () => {
  let service: LinkedInService;

  beforeEach(() => {
    service = new LinkedInService();
  });

  it("1. Should normalize LinkedIn profile URLs correctly", () => {
    const parsed = LinkedInUrlParser.parse("https://www.linkedin.com/in/john-smith-ppc/?ref=test");
    expect(parsed.type).toBe("profile");
    expect(parsed.id).toBe("john-smith-ppc");
    expect(parsed.canonicalUrl).toBe("https://www.linkedin.com/in/john-smith-ppc/");
  });

  it("2. Should build lead search strategy and Boolean queries", () => {
    const strategy = service.buildLeadSearch({
      objective: "Find PPC agency founders in the US who need conversion tracking",
      locations: ["United States"],
      decisionMakers: ["Founder", "Owner", "CEO"],
      keywords: ["Google Ads", "PPC", "Lead Generation"],
    });

    expect(strategy.booleanQueries.peopleSearch).toContain("Founder");
    expect(strategy.booleanQueries.googleXray).toContain("site:linkedin.com/in/");
    expect(strategy.researchPlan.length).toBeGreaterThan(0);
  });

  it("3. Should import search results and deduplicate leads", () => {
    const raw = [
      { id: "p1", fullName: "Alice Founder", title: "Founder at PPC Growth Agency", company: "PPC Growth Agency" },
      { id: "p2", fullName: "Bob CEO", title: "CEO at LeadGen Performance", company: "LeadGen Performance" },
      { id: "p1", fullName: "Alice Founder", title: "Founder at PPC Growth Agency", company: "PPC Growth Agency" }, // Duplicate
    ];

    const imported = service.importSearchResults("batch-1", raw);
    expect(imported.imported).toBe(3);
    expect(imported.duplicates).toBe(1);
    expect(imported.normalized.length).toBe(2);
  });

  it("4. Should score leads using 100-point Lead Scoring Engine", () => {
    const lead = {
      id: "p1",
      profile: {
        id: "p1",
        profileUrl: "https://www.linkedin.com/in/p1/",
        fullName: "Alice Founder",
        headline: { value: "Founder at PPC Agency", availability: "available" as const },
        about: { value: "We manage Google Ads for B2B companies.", availability: "available" as const },
        current_role: { title: "Founder", company: "PPC Agency" },
        specialties: ["Google Ads", "PPC", "Lead Generation"],
        skills: ["GA4", "GTM"],
        retrieved_at: new Date().toISOString(),
      },
      role: "Founder",
      source: "SearchImport",
      observedSignals: [{ id: "s1", category: "tracking" as const, signal_type: "GA4 Discrepancy", description: "GA4 issue", detected_at: "2026-08-01", source_content: "text", confidence: 0.9 }],
      opportunities: [{ id: "o1", title: "GA4 Audit", category: "GA4" as const, priority: "high" as const, evidence: ["post"], problemHypothesis: "prob", recommendedService: "serv", verificationNeeded: [], date_detected: "2026-08-01", confidence: 0.9 }],
      researchStatus: "new" as const,
    };

    const score = service.scoreLead(lead);
    expect(score.total).toBeGreaterThanOrEqual(80);
    expect(score.classification).toBe("Strong Prospect");
    expect(score.breakdown.decisionMakerAuthority).toBe(15);
  });

  it("5. Should create lead shortlist", () => {
    service.importSearchResults("batch-2", [
      { id: "p1", fullName: "Alice Founder", title: "Founder at PPC Agency", company: "PPC Agency" },
      { id: "p2", fullName: "Bob Partner", title: "Partner at Ads Agency", company: "Ads Agency" },
    ]);

    const shortlist = service.createShortlist("Top 20 PPC Agencies", 10);
    expect(shortlist.selectedCount).toBe(2);
    expect(shortlist.leads[0].rank).toBe(1);
    expect(shortlist.leads[0].score).toBeGreaterThan(0);
  });

  it("6. Should run deep 15-dimension post analysis", async () => {
    const posts = await service.dataAdapter.getPosts("john-smith");
    const analysis = service.postAnalyzer.analyzePost(posts[0]);

    expect(analysis.topic).toBeDefined();
    expect(analysis.post_type).toBeDefined();
    expect(analysis.sentiment).toBeDefined();
  });

  it("7. Should perform period comparison", async () => {
    const comparison = await service.comparePeriods("john-smith", "2026-07-01", "2026-07-31", "2026-08-01", "2026-08-31");
    expect(comparison.period1.activityCount).toBeGreaterThan(0);
    expect(comparison.period2.activityCount).toBeGreaterThan(0);
    expect(comparison.newTopics.length).toBeGreaterThan(0);
  });

  it("8. Should run full profile research orchestrator report", async () => {
    const report = await service.researchProfile("john-smith", "2026-07-01", "2026-08-31");
    expect(report.profile_overview.name).toBe("John Smith");
    expect(report.recent_activity_summary.total_items).toBe(6);
    expect(report.tracking_opportunities.length).toBeGreaterThan(0);
    expect(report.prospect_fit.fit).toBe("strong");
  });
});
