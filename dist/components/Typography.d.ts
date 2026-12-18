import type { ComponentPropsWithRef, ElementType } from "react";
import { type VariantProps } from "tailwind-variants/lite";
declare const typography: import("tailwind-variants/config").TVReturnType<{
    role: {
        sectionHeading: string;
        body: string;
        intro: string;
        teaser: string;
        entryTitle: string;
        entryTitleCompact: string;
        noteTitle: string;
        groupLabel: string;
        metaLabel: string;
        caption: string;
        controlLabel: string;
        colophon: string;
    };
}, undefined, undefined, undefined, undefined, undefined>;
export type Role = NonNullable<VariantProps<typeof typography>["role"]>;
/** The role's classes, for an element that also needs its own box. */
export declare const typeRole: (role: Role) => string;
export type TypographyProps<T extends ElementType> = {
    preset: Role;
    /** The element to render: a semantic tag (p, h1-h6, span, a, li, nav...). */
    as?: T;
} & Omit<ComponentPropsWithRef<T>, "as" | "className" | "preset">;
/**
 * Every textual element without a box of its own renders here: the role carries
 * font, size, leading, tracking, case, decoration and text colour. It takes no
 * className and no layout: wrap it in an element that carries the layout.
 */
export declare function Typography<T extends ElementType = "p">({ preset, as, ...props }: TypographyProps<T>): import("react").JSX.Element;
export {};
//# sourceMappingURL=Typography.d.ts.map