import { useLocale } from "../contexts/locale";
import type { Locale } from "../contexts/locale";

export const Header = ({ config }) => {
  const { locale, setLocale } = useLocale();

  return (
    <header className="bg-primary p-4 text-white">
      <div className="container flex flex-row justify-between items-center ">
        <h1 className="text-xl font-semibold"> Translation Manager </h1>
        <select
          className="bg-white px-4 py-2 rounded text-black"
          onChange={(e) => setLocale(e.target.value as Locale)}
        >
          {config.supportedLocales.map(({ label, value }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
};
