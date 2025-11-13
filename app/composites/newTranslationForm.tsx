import { Input } from "../components/input";
import { newTranslation } from "../actions/newTranslation";
import { useLocale } from "../contexts/locale";
import { useToast } from "../contexts/toast";
import { Grid } from "../components/grid";
import { useActionState, useEffect } from "react";

export const NewTranslationForm = ({ refreshTranslations }) => {
  const [state, formAction] = useActionState(newTranslation, null);
  const { locale } = useLocale();
  const { handleToast } = useToast();

  useEffect(() => {
    refreshTranslations();
    handleToast("Translation added successfully!");
  }, [state]);

  return (
    <form
      className="w-full bg-neutral-50 rounded-lg p-4 my-8 border border-neutral-100 shadow-lg"
      action={formAction}
    >
      <div>
        <p className="text-sm text-neutral-500">
          Ensure you're in the correct locale before adding a new translation.
          You are currently viewing
          <span className="bg-white p-1 rounded border border-neutral-200 ml-[0.5ch]">
            {locale}
          </span>
        </p>
      </div>
      <input type="hidden" name="locale" value={locale} />
      <Grid
        columns="1fr 1fr 2fr 0.5fr"
        headings={[
          "Key",
          "Default Translation",
          "Current Translation",
          "Actions",
        ]}
      >
        <div>
          <Input
            type="text"
            placeholder="Key"
            name="key"
            icon="material-symbols:edit-square-outline-rounded"
            className="bg-white border-neutral-200"
          />
        </div>
        <div>
          <Input
            type="text"
            placeholder="No bedrooms"
            name="defaultTranslation"
            icon="material-symbols:edit-square-outline-rounded"
            className="bg-white border-neutral-200"
          />
        </div>
        <div>
          <Input
            type="text"
            placeholder="Studio Apt"
            name="currentTranslation"
            icon="material-symbols:edit-square-outline-rounded"
            className="bg-white border-neutral-200"
          />
        </div>
        <div>
          <button className="button"> Save </button>
        </div>
      </Grid>
      <div>
        <p className="text-sm text-neutral-500 italic">
          *Key and Default Translations can not be changed once added.
        </p>
      </div>
    </form>
  );
};
