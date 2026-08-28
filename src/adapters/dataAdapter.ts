import { LinkedInProfile, LinkedInPost, ActivityItem } from "../models/types.js";

export class LinkedInDataAdapter {
  public async getProfile(profileId: string): Promise<LinkedInProfile> {
    return {
      id: profileId,
      profileUrl: `https://www.linkedin.com/in/${profileId}/`,
      fullName: "John Smith",
      headline: { value: "Founder at XYZ PPC Agency | Google Ads & Conversion Tracking Specialist", availability: "available" },
      about: { value: "Founder of XYZ Agency. We help B2B lead generation companies and e-commerce stores scale paid search with precision conversion tracking and offline conversion imports.", availability: "available" },
      location: { value: "San Francisco, CA", availability: "available" },
      industry: { value: "Digital Marketing & Advertising", availability: "available" },
      current_role: {
        title: "Founder & Managing Director",
        company: "XYZ Agency",
        startDate: "2021-01",
        description: "Leading a team of 15 PPC specialists managing $2M+ monthly ad spend."
      },
      previous_roles: [
        {
          title: "Senior Paid Search Strategist",
          company: "Growth Media Inc",
          startDate: "2018-03",
          endDate: "2020-12"
        }
      ],
      specialties: ["Google Ads", "Lead Generation", "PPC", "Conversion Tracking", "Paid Social"],
      skills: ["Google Ads", "Google Analytics 4", "GTM", "PPC Campaign Management", "B2B Marketing"],
      company_size: { value: "11-50 employees", availability: "available" },
      follower_count: { value: 8500, availability: "available" },
      connection_count: { value: 5000, availability: "available" },
      retrieved_at: new Date().toISOString()
    };
  }

  public async getActivities(profileId: string, from?: string, to?: string): Promise<ActivityItem[]> {
    const allActivities: ActivityItem[] = [
      {
        id: "act-1",
        profile_id: profileId,
        activity_type: "post",
        created_at: "2026-07-03T10:00:00Z",
        content: "We just published a step-by-step breakdown on how scaling PPC campaigns without accurate conversion tracking leads to wasted ad spend. Quality leads matter more than volume.",
        source: "MockData"
      },
      {
        id: "act-2",
        profile_id: profileId,
        activity_type: "post",
        created_at: "2026-07-12T14:30:00Z",
        content: "Excited to partner with a new e-commerce client! We are setting up Google Ads and restructuring their search campaigns.",
        source: "MockData"
      },
      {
        id: "act-3",
        profile_id: profileId,
        activity_type: "comment",
        created_at: "2026-07-21T09:15:00Z",
        content: "CRM integration is crucial. If your CRM doesn't feed offline conversions back into Google Ads, Smart Bidding will optimize for junk leads.",
        source: "MockData"
      },
      {
        id: "act-4",
        profile_id: profileId,
        activity_type: "post",
        created_at: "2026-08-02T16:00:00Z",
        content: "Lately we've been noticing massive conversion discrepancies between GA4 and Google Ads for several client accounts. Bad data is costing agencies thousands.",
        source: "MockData"
      },
      {
        id: "act-5",
        profile_id: profileId,
        activity_type: "post",
        created_at: "2026-08-16T11:00:00Z",
        content: "We are hiring a Senior PPC & Conversion Tracking Specialist to join XYZ Agency! Must know Google Ads, GTM, Meta CAPI, and server-side tracking.",
        source: "MockData"
      },
      {
        id: "act-6",
        profile_id: profileId,
        activity_type: "post",
        created_at: "2026-08-24T15:45:00Z",
        content: "Just launched a new landing page funnel for our lead generation campaigns. Testing server-side GTM and Meta CAPI integration.",
        source: "MockData"
      }
    ];

    if (!from && !to) return allActivities;

    return allActivities.filter((a) => {
      const date = a.created_at.substring(0, 10);
      if (from && date < from) return false;
      if (to && date > to) return false;
      return true;
    });
  }

  public async getPosts(profileId: string): Promise<LinkedInPost[]> {
    const activities = await this.getActivities(profileId);
    return activities
      .filter((a) => a.activity_type === "post")
      .map((a) => ({
        id: a.id,
        profile_id: a.profile_id,
        author_name: "John Smith",
        created_at: a.created_at,
        content: a.content,
        metrics: {
          impressions: { value: 4500, availability: "available" },
          reactions: { value: 124, availability: "available" },
          comments: { value: 32, availability: "available" },
          reposts: { value: 8, availability: "available" },
          engagement_rate: 0.036
        },
        source: "MockData"
      }));
  }
}
