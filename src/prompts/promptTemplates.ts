export function registerLinkedInPrompts(server: any) {
  // 1. Profile Analysis Prompt
  server.prompt(
    "profile-analysis",
    "Analyzes a target LinkedIn profile for business positioning and ICP match.",
    {
      profile_id: { description: "Target profile ID or URL", required: true },
    },
    ({ profile_id }: any) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Please run a complete static profile analysis for LinkedIn profile '${profile_id}' using the linkedin_analyze_profile tool and evaluate their business positioning.`,
          },
        },
      ],
    })
  );

  // 2. Prospect Analysis Prompt
  server.prompt(
    "prospect-analysis",
    "Evaluates whether a target LinkedIn profile fits your target Ideal Customer Profile (ICP).",
    {
      profile_id: { description: "Target profile ID", required: true },
    },
    ({ profile_id }: any) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Evaluate if LinkedIn profile '${profile_id}' is a good prospect match for PPC, Google Ads, and conversion tracking services using linkedin_analyze_prospect.`,
          },
        },
      ],
    })
  );

  // 3. Find Tracking Opportunities Prompt
  server.prompt(
    "find-tracking-opportunities",
    "Discovers actionable GA4, GTM, Meta CAPI, and attribution opportunities from recent activity.",
    {
      profile_id: { description: "Target profile ID", required: true },
    },
    ({ profile_id }: any) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Scan the recent activity for LinkedIn profile '${profile_id}' using linkedin_find_opportunities and identify any tracking or conversion measurement problems we can solve for them.`,
          },
        },
      ],
    })
  );
}
