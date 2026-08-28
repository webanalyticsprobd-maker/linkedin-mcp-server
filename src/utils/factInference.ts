export interface Evidence {
  id: string;
  sourceType: "profile" | "post" | "activity" | "company" | "search_result";
  sourceId: string;
  observedAt: string;
  textSnippet: string;
  supports: string;
  confidence: number; // 0.00 - 1.00
}

export interface FactInferenceBundle<T> {
  facts: Record<string, any>;
  inferences: Record<string, any>;
  hypotheses: Record<string, any>;
  unknowns: string[];
  evidence: Evidence[];
  confidence: number;
}

export class FactInferenceBuilder {
  public static createBundle<T>(
    facts: Record<string, any>,
    inferences: Record<string, any>,
    hypotheses: Record<string, any>,
    unknowns: string[],
    evidence: Evidence[],
    confidence: number
  ): FactInferenceBundle<T> {
    return {
      facts,
      inferences,
      hypotheses,
      unknowns,
      evidence,
      confidence: Number(Math.min(1.0, Math.max(0.0, confidence)).toFixed(2)),
    };
  }
}
