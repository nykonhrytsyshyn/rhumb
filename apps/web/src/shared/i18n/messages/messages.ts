import enCommon from "@locales/en/common.json";
import enDocs from "@locales/en/docs.json";
import enEditor from "@locales/en/editor.json";
import enErrors from "@locales/en/errors.json";
import enSite from "@locales/en/site.json";
import ukCommon from "@locales/uk/common.json";
import ukDocs from "@locales/uk/docs.json";
import ukEditor from "@locales/uk/editor.json";
import ukErrors from "@locales/uk/errors.json";
import ukSite from "@locales/uk/site.json";

import type { Language } from "../constants";

export interface Messages {
  readonly common: typeof enCommon;
  readonly editor: typeof enEditor;
  readonly docs: typeof enDocs;
  readonly errors: typeof enErrors;
  readonly site: typeof enSite;
}

type Flatten<T, Prefix extends string = ""> = T extends string
  ? Prefix
  : {
      [Key in keyof T & string]: Flatten<
        T[Key],
        Prefix extends "" ? Key : `${Prefix}.${Key}`
      >;
    }[keyof T & string];

export type TranslationKey = Flatten<Messages>;

const en: Messages = {
  common: enCommon,
  editor: enEditor,
  docs: enDocs,
  errors: enErrors,
  site: enSite,
};
const uk: Messages = {
  common: ukCommon,
  editor: ukEditor,
  docs: ukDocs,
  errors: ukErrors,
  site: ukSite,
};

export const LOCALES_BY_LANGUAGE: Readonly<Record<Language, Messages>> = {
  en,
  uk,
};
