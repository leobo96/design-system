// What the wiki shell hands to a docs page: from 1024px the brand and the
// controls live in the page's left rail, not in a header.
import { createContext, useContext } from "react";
export const WikiChromeContext = createContext(null);
export const useWikiChrome = () => useContext(WikiChromeContext);
//# sourceMappingURL=chrome.js.map