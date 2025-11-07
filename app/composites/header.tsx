import { useLocale } from "../contexts/locale";
import type { Locale } from "../contexts/locale";

export const Header = () => {
  const { locale, setLocale } = useLocale();

  return (
    <header className="bg-primary p-4 text-white">
      <div className="container flex flex-row justify-between items-center ">
        <h1 className="text-xl font-semibold"> Translation Manager </h1>
        <select
          className="bg-white px-4 py-2 rounded text-black"
          onChange={(e) => setLocale(e.target.value as Locale)}
        >
          <option defaultValue value="en">
            English
          </option>
          <option value="de"> German </option>
          <option value="fr"> French </option>
        </select>
      </div>
    </header>
  );
};
