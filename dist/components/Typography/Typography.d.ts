import { type VariantProps } from "tailwind-variants/lite";
import type { ComponentPropsWithRef, ElementType } from "react";
declare const typography: import("tailwind-variants/config").TVReturnType<{
    fontVariant: {
        serif: string;
        mono: string;
        inherit: string;
    };
    italic: {
        true: string;
    };
    uppercase: {
        true: string;
    };
    role: {
        tiny: string;
        small: string;
        regular: string;
        body: string;
        jobTitle: string;
        sectionHeading: string;
        name: string;
    };
    tone: {
        primary: string;
        secondary: string;
        inherit: string;
        onDark: string;
    };
}, undefined, undefined, undefined, undefined, undefined>;
export type Role = NonNullable<VariantProps<typeof typography>["role"]>;
export type TypographyProps<T extends ElementType = "p"> = {
    preset: Role;
    /** Font family: serif (default), mono, or inherit. */
    fontVariant?: "serif" | "mono" | "inherit";
    /** Render text in italics. Orthogonal to role and fontVariant. */
    italic?: boolean;
    /** Render text in uppercase. Orthogonal to role and fontVariant. */
    uppercase?: boolean;
    /** Text colour: primary (default), secondary, or inherit from the wrapper (links, chips). */
    tone?: "primary" | "secondary" | "inherit";
    /** Render on a dark surface in light theme: overrides `tone` with `text-text-on-dark`. */
    light?: boolean;
    /** The element to render: a semantic tag (p, h1-h6, span, a, li, nav...). */
    as?: T;
} & Omit<ComponentPropsWithRef<T>, "as" | "className" | "preset">;
/**
 * Every textual element without a box of its own renders here: the role carries
 * size and line-height. Font-family comes from fontVariant; style from italic/
 * uppercase; colour from the role's text-* utility. It takes no className and
 * no layout: wrap it in an element that carries the layout.
 */
export declare function Typography<T extends ElementType = "p">({ preset, fontVariant, italic, uppercase, light, tone, as, ...props }: TypographyProps<T>): import("react").JSX.Element;
export {};
//# sourceMappingURL=Typography.d.ts.map