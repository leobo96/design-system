import type { ReactNode } from "react";
export type IconId = "external" | "menu" | "close" | "search";
type IconProps = {
    /** Which icon to render: `external`, `menu`, `close`, `search`. */
    id: IconId | (string & {});
};
export declare function Icon({ id }: IconProps): string | number | bigint | boolean | Iterable<ReactNode> | Promise<string | number | bigint | boolean | Iterable<ReactNode> | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | import("react").ReactPortal | null | undefined> | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | null;
export {};
//# sourceMappingURL=Icon.d.ts.map