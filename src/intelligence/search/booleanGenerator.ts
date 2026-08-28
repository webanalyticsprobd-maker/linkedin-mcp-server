export class BooleanQueryGenerator {
  public static generate(
    titles: string[],
    keywords: string[],
    exclusions: string[] = ["recruiter", "software engineer"]
  ): { peopleSearch: string; companySearch: string; keywordDiscovery: string; googleXray: string } {
    const titlePart = `(${titles.map((t) => `"${t}"`).join(" OR ")})`;
    const kwPart = `(${keywords.map((k) => `"${k}"`).join(" OR ")})`;
    const notPart = exclusions.map((e) => `NOT "${e}"`).join(" ");

    const peopleSearch = `${titlePart} AND ${kwPart} ${notPart}`.trim();
    const companySearch = `("PPC Agency" OR "Paid Search Agency" OR "Lead Generation Agency") AND ${kwPart}`;
    const keywordDiscovery = `("conversion tracking" OR "GA4" OR "GTM" OR "attribution" OR "lead quality") AND ${titlePart}`;
    const googleXray = `site:linkedin.com/in/ ${titlePart} AND ${kwPart} AND "United States" ${notPart}`.trim();

    return {
      peopleSearch,
      companySearch,
      keywordDiscovery,
      googleXray,
    };
  }
}
