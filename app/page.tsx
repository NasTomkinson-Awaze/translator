"use client";
import { useEffect, useState, useMemo } from "react";
import { getAllDocuments } from "./utils/fetchHandler.ts";

import { Grid } from "./components/grid";
import { Translation } from "./components/translation";
import { useLocale } from "./contexts/locale";
import { NewTranslationForm } from "./composites/newTranslationForm";
import { Input } from "./components/input";
import { isWithinPage } from "./utils/helpers";

interface Translation {
  _id: string;
  key: string;
  defaultTranslation: string;
  currentTranslation: string;
}

interface TranslationInterface {
  success: boolean;
  translations: Translation[];
}

export default function Home() {
  const pageLimit = 20;
  const { locale } = useLocale();

  const [translations, setTranslations] = useState<TranslationInterface | null>(
    null
  );
  const [refresh, setRefresh] = useState<number>(1);
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    fetchTranslations();
  }, [locale, refresh]);

  const translationList = useMemo(() => {
    return translations?.translations ?? [];
  }, [translations, refresh]);

  const fetchTranslations = async () => {
    const fetchedTranslations = await getAllDocuments(locale);
    setTranslations((prev) => fetchedTranslations);
  };

  const refreshTranslations = () => {
    setRefresh((prev) => prev + 1);
  };

  return (
    <div className="container">
      <main className="flex flex-col items-center justify-between">
        <div className="flex flex-row justify-between items-end w-full bg-neutral-50 rounded-lg p-2 my-4 border border-neutral-100 hidden">
          <div className="flex flex-col justify-start items-start flex-grow max-w-1/2">
            <Input
              type="text"
              placeholder="Search Translations..."
              disabled={false}
              name="search"
              icon="mdi:magnify"
              className="bg-white border-neutral-200"
            />
          </div>
        </div>

        <Grid
          columns="1fr 1fr 2fr 0.5fr"
          headings={[
            "Key",
            "Default Translation",
            "Current Translation",
            "Actions",
          ]}
        >
          {translationList &&
            translationList.map((translation, index) => {
              if (isWithinPage(page, pageLimit, index)) {
                return (
                  <Translation
                    key={translation._id}
                    _id={translation._id}
                    translationKey={translation.key}
                    defaultTranslation={translation.defaultTranslation}
                    currentTranslation={translation.currentTranslation}
                    refreshTranslations={refreshTranslations}
                  />
                );
              }
              return <></>;
            })}
        </Grid>

        <div
          id="pagination"
          className="flex flex-row justify-center items-center gap-4 hidden"
        >
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="button"
          >
            Prev
          </button>
          <span className="text-sm">
            Page {page} of{" "}
            {translations
              ? Math.ceil(translations.translations.length / pageLimit)
              : 1}
          </span>
          <button
            disabled={
              translations
                ? page ===
                  Math.ceil(translations.translations.length / pageLimit)
                : true
            }
            onClick={() => setPage(page + 1)}
            className="button"
          >
            Next
          </button>
        </div>

        <NewTranslationForm refreshTranslations={refreshTranslations} />
      </main>
    </div>
  );
}
