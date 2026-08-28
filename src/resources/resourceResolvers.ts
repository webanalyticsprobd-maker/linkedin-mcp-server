import { LinkedInService } from "../services/linkedinService.js";

export function registerLinkedInResources(server: any, service: LinkedInService) {
  // 1. Profile Resource
  server.resource(
    "linkedin-profile",
    "linkedin://profiles/{id}",
    async (uri: any) => {
      const profileId = uri.pathname.split("/").pop() || "john-smith";
      const profile = await service.dataAdapter.getProfile(profileId);
      return {
        contents: [
          {
            uri: uri.href,
            text: JSON.stringify(profile, null, 2),
            mimeType: "application/json",
          },
        ],
      };
    }
  );

  // 2. Activity Resource
  server.resource(
    "linkedin-activity",
    "linkedin://profiles/{id}/activity",
    async (uri: any) => {
      const profileId = uri.pathname.split("/")[2] || "john-smith";
      const activities = await service.dataAdapter.getActivities(profileId);
      return {
        contents: [
          {
            uri: uri.href,
            text: JSON.stringify(activities, null, 2),
            mimeType: "application/json",
          },
        ],
      };
    }
  );

  // 3. Analysis Resource
  server.resource(
    "linkedin-analysis",
    "linkedin://profiles/{id}/analysis",
    async (uri: any) => {
      const profileId = uri.pathname.split("/")[2] || "john-smith";
      const report = await service.researchProfile(profileId);
      return {
        contents: [
          {
            uri: uri.href,
            text: JSON.stringify(report, null, 2),
            mimeType: "application/json",
          },
        ],
      };
    }
  );

  // 4. Signals Resource
  server.resource(
    "linkedin-signals",
    "linkedin://profiles/{id}/signals",
    async (uri: any) => {
      const profileId = uri.pathname.split("/")[2] || "john-smith";
      const signals = await service.getSignals(profileId);
      return {
        contents: [
          {
            uri: uri.href,
            text: JSON.stringify(signals, null, 2),
            mimeType: "application/json",
          },
        ],
      };
    }
  );
}
