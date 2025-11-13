import { useState } from "react";
import { Icon } from "../icon";
import { useToast } from "../../contexts/toast";
import { useLocale } from "../../contexts/locale";
import { Input } from "../input";
import { deleteDocument, updateDocument } from "../../utils/fetchHandler";

export const Translation = ({
  _id,
  translationKey,
  defaultTranslation,
  currentTranslation,
  refreshTranslations,
}) => {
  const { handleToast } = useToast();
  const { locale } = useLocale();
  const [editable, setEditable] = useState<boolean>(false);
  const [newTranslation, setNewTranslation] =
    useState<string>(defaultTranslation);

  const handleSaveTranslation = async () => {
    setEditable(false);
    const response = await updateDocument({
      locale: locale,
      id: _id,
      updatedTranslation: newTranslation,
    });

    if (response) {
      handleToast(`Set "${translationKey}" as "${newTranslation}"`);
      refreshTranslations();
    }
  };

  const handleDeleteTranslation = async () => {
    const response = await deleteDocument({ locale: locale, id: _id });

    if (response) {
      handleToast(`Deleted translation "${translationKey}"`);
      refreshTranslations();
    }
  };

  return (
    <>
      {displayKey(translationKey)}
      <span> {defaultTranslation} </span>
      <Input
        type="text"
        disabled={!editable}
        defaultValue={currentTranslation}
        onChange={(e) => setNewTranslation(e.target.value)}
        icon="material-symbols:edit-square-outline-rounded"
        className={`${editable ? " border-blue-500" : ""}`}
      />

      <div className="flex flex-row justify-start items-center gap-4">
        {!editable && (
          <button
            className="relative cursor-pointer group"
            onClick={() => setEditable(true)}
            disabled={editable}
          >
            <Icon name="material-symbols:edit-square-outline-rounded" />
            <span className="z-40 absolute top-1/2 left-[125%] transform -translate-y-1/2 bg-black/80 text-white rounded whitespace-nowrap py-1 px-2 hidden group-hover:flex justify-center pointer-events-none">
              Edit translation
            </span>
          </button>
        )}

        {editable && (
          <button
            className="relative cursor-pointer group"
            onClick={() => setEditable(false)}
            disabled={!editable}
          >
            <Icon name="ic:outline-cancel" />
            <span className="z-40 absolute top-1/2 left-[125%] transform -translate-y-1/2 bg-black/80 text-white rounded whitespace-nowrap py-1 px-2 hidden group-hover:flex justify-center pointer-events-none">
              Cancel editing
            </span>
          </button>
        )}

        <button
          className="relative cursor-pointer group"
          onClick={() => handleSaveTranslation()}
          disabled={!editable}
        >
          <Icon name="ic:baseline-save-alt" />
          <span className="z-40 absolute top-1/2 left-[125%] transform -translate-y-1/2 bg-black/80 text-white rounded whitespace-nowrap py-1 px-2 hidden group-hover:flex justify-center pointer-events-none">
            Save translation
          </span>
        </button>

        <button
          className="relative cursor-pointer group"
          onClick={() => handleDeleteTranslation()}
        >
          <Icon name="material-symbols:delete-outline-rounded" />
          <span className="z-40 absolute top-1/2 left-[125%] transform -translate-y-1/2 bg-black/80 text-white rounded whitespace-nowrap py-1 px-2 hidden group-hover:flex justify-center pointer-events-none">
            Delete
          </span>
        </button>
      </div>
    </>
  );
};

const displayKey = (key: string) => {
  const { handleToast } = useToast();

  function copyKeyToClipboard() {
    navigator.clipboard.writeText(key);
    handleToast(`Copied "${key}" to clipboard`);
  }

  return (
    <div className="group flex flex-row justify-start items-center gap-2">
      <span className="font-medium text-black">{key}</span>
      <button
        onClick={copyKeyToClipboard}
        className="hover:underline opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto cursor-pointer"
      >
        <Icon
          name="material-symbols:content-copy-outline-rounded"
          className="w-4 h-4"
        />
      </button>
    </div>
  );
};
