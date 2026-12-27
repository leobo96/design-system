import type { ReactNode } from "react";
import { type VariantProps } from "tailwind-variants/lite";
declare const card: import("tailwind-variants/config").TVReturnType<{
    variant: {
        flat: string;
    };
}, undefined, "border border-border-subtle rounded-2 bg-surface-card p-20 flex flex-col gap-12", undefined, undefined, undefined>;
type HeadingElement = "h2" | "h3" | "h4";
export type CardLink = {
    label: string;
    href: string;
    external: boolean;
};
export type CardProps = VariantProps<typeof card> & {
    titleAs?: HeadingElement;
    titleStyle?: "mono" | "large" | "italic";
    icon?: ReactNode;
    title?: string;
    meta?: string;
    iconPlacement?: "beside";
    href?: string;
    external?: boolean;
    line?: string;
    links?: CardLink[];
};
export declare function Card({ variant, titleAs, titleStyle, icon, title, meta, iconPlacement: placement, href, external, line, links, }: CardProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=Card.d.ts.map