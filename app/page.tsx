"use client";
import { useEffect, useState } from "react";
import { getAllDocuments } from "./utils/fetchHandler.ts";

import { Grid } from "./components/grid";
import { TranslationRow } from "./components/translation";
import { useLocale } from "./contexts/locale";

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
  const [translations, setTranslations] = useState<TranslationInterface>();
  const { locale } = useLocale();

  useEffect(() => {
    const fetchTranslations = async () => {
      const fetchedTranslations = await getAllDocuments(locale);
      setTranslations(fetchedTranslations);
    };
    fetchTranslations();
  }, [locale]);

  return (
    <div className="container">
      <main className="flex flex-col items-center justify-between py-24">
        <Grid
          columns="1fr 1fr 2fr 1fr"
          headings={[
            "Key",
            "Default Translation",
            "Current Translation",
            "Actions",
          ]}
        >
          {translations &&
            translations.translations.map((translation) => (
              <TranslationRow
                key={translation._id}
                _id={translation._id}
                translationKey={translation.key}
                defaultTranslation={translation.defaultTranslation}
                currentTranslation={translation.currentTranslation}
              />
            ))}
        </Grid>
      </main>
    </div>
  );
}
