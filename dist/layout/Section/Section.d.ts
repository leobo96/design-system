import type { ReactNode } from "react";
import { type VariantProps } from "tailwind-variants/lite";
declare const section: import("tailwind-variants/config").TVReturnType<{
    rhythm: {
        default: {
            anchor: string;
            body: string;
        };
        narrow: {
            anchor: string;
            body: string;
        };
        about: {
            anchor: string;
            body: string;
        };
        notes: {
            anchor: string;
            body: string;
        };
        plain: {
            anchor: string;
            rule: string;
            body: string;
        };
        letture: {
            anchor: string;
            body: string;
        };
    };
}, {
    anchor: string;
    rule: string;
    body: string;
}, undefined, undefined, undefined, undefined>;
export type SectionRhythm = VariantProps<typeof section>["rhythm"];
type SectionProps = VariantProps<typeof section> & {
    id: string;
    heading: string;
    /** One line under the heading (`plain` rhythm). */
    intro?: string;
    children: ReactNode | ((heading: ReactNode) => ReactNode);
};
/**
 * Section shell. The heading renders as a block role so the wrapper keeps its
 * own line box (strut) and never takes the role's size by accident.
 */
export declare function Section({ id, heading, rhythm, intro, children, }: SectionProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=Section.d.ts.map