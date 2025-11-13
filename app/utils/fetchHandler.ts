import type { Locale } from "../types";

export const getAllDocuments = async (locale: Locale) => {
  const response = await fetch(`/api/translations?locale=${locale}`, {
    method: "GET",
    cache: "no-store",
    headers: { "Cache-Control": "no-cache" },
  });

  const data = await response.json();
  return data;
};

export const insertDocument = async ({
  locale,
  translation,
}: {
  locale: Locale;
  translation: {};
}) => {
  console.log(locale, translation);
  const response = await fetch("/api/translations", {
    method: "POST",
    body: JSON.stringify({ locale: locale, data: translation }),
  });

  const data = await response.json();
  return data;
};

export const deleteDocument = async ({
  locale,
  id,
}: {
  locale: Locale;
  id: number;
}) => {
  const response = await fetch("/api/translations", {
    method: "DELETE",
    body: JSON.stringify({ locale: locale, id: id }),
  });

  const data = await response.json();
  return data;
};

export const updateDocument = async ({
  locale,
  id,
  updatedTranslation,
}: {
  locale: Locale;
  id: number;
  updatedTranslation: string;
}) => {
  const response = await fetch("/api/translations", {
    method: "PATCH",
    body: JSON.stringify({
      id: id,
      translation: updatedTranslation,
      locale: locale,
    }),
  });

  const data = await response.json();
  return data;
};
