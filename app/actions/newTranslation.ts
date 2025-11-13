import { insertDocument } from "../utils/fetchHandler";

export const newTranslation = async (state, formData) => {
  const locale = formData.get("locale");
  const key = formData.get("key");
  const defaultTranslation = formData.get("defaultTranslation");
  const currentTranslation = formData.get("currentTranslation");

  const newTranslationObject = {
    locale,
    key,
    defaultTranslation,
    currentTranslation,
  };

  const result = await insertDocument({
    locale: locale,
    translation: newTranslationObject,
  });

  const data = await result;

  return data;
};
