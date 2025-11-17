# Translation manager

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)

## Scope

This project is to facilitate the easy modification and creation of translation keys for all Awaze brands and locales.

## Basic Architecture

Front-end built using NextJS and TypeScript. Renders the translation dashboard as the initial Page found in `/app/page.tsx`

### Contexts

- **locale** - This contains the current locale of the translation set and a function to update the locale you're viewing.

USAGE

```
import type { Locale } from "../contexts/locale";

const func = () => {
   const { locale, setLocale } = useLocale();
   locale -> "EN" | "DE" | "FR" | "DA"
   setLocale("EN" | "DE" | "FR" | "DA")
}
```

- **toast** - This updates users on effects thier actions have had within the application. Every action a user takes should result in a new toast being shown.
  Toast components will automatically disappear after 3000ms

USAGE

```
import { useToast } from "../contexts/toast";

const func = () => {
  const { handleToast } = useToast();
  handleToast("Toast message");
}
```

### API

Currently there is no API infrastructure to handle external calls (I.e from the MFE's).
There is an internal API which handles requests from user interaction with the translation dashboard.
All API actions are locale specific and no action will effect any other locale translations.

GET - Will receive all translations.

PATCH (id, locale, newTranslation) => Upadates a specific translation.

POST (locale, data) => Adds a new translation.

DELETE (id, locale) => Deletes a translation.
