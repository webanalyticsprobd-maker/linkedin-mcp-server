import { LinkedInProfile, LinkedInPost, ActivityItem, Company } from "../models/types.js";

export interface DataSourceCapabilities {
  profileLookup: boolean;
  postLookup: boolean;
  recentActivity: boolean;
  peopleSearch: boolean;
  companySearch: boolean;
  analytics: boolean;
}

export interface ILinkedInDataSource {
  name: string;
  capabilities(): Promise<DataSourceCapabilities>;
  getProfile?(profileId: string): Promise<LinkedInProfile | null>;
  getPost?(postId: string): Promise<LinkedInPost | null>;
  getActivity?(profileId: string, from?: string, to?: string): Promise<ActivityItem[]>;
  getCompany?(companyId: string): Promise<Company | null>;
  searchPeople?(query: any): Promise<any[]>;
  searchCompanies?(query: any): Promise<any[]>;
}
