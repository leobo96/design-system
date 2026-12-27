// What the wiki shell hands to a docs page: from 1024px the brand and the
// controls live in the page's left rail, not in a header.
import { createContext, useContext, type ReactNode } from "react";

export type WikiChrome = { brand: ReactNode; controls: ReactNode };

export const WikiChromeContext = createContext<WikiChrome | null>(null);

export const useWikiChrome = () => useContext(WikiChromeContext);
