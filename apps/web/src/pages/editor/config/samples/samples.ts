import enAlgorithm from "@locales/en/samples/algorithm.mmd?raw";
import enBranching from "@locales/en/samples/branching.mmd?raw";
import enLinear from "@locales/en/samples/linear.mmd?raw";
import ukAlgorithm from "@locales/uk/samples/algorithm.mmd?raw";
import ukBranching from "@locales/uk/samples/branching.mmd?raw";
import ukLinear from "@locales/uk/samples/linear.mmd?raw";

import type { Language } from "@shared/i18n";

import { DEV_SAMPLES, type DevSampleId } from "./dev-samples";

export type SampleId = "algorithm" | "branching" | "linear" | DevSampleId;

export interface Sample {
  readonly id: SampleId;
  readonly sources: Readonly<Record<Language, string>>;
}

const BASIC_SAMPLES: readonly Sample[] = [
  { id: "algorithm", sources: { en: enAlgorithm, uk: ukAlgorithm } },
  { id: "branching", sources: { en: enBranching, uk: ukBranching } },
  { id: "linear", sources: { en: enLinear, uk: ukLinear } },
];

export const SAMPLES: readonly Sample[] = [...BASIC_SAMPLES, ...DEV_SAMPLES];
