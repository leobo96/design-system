import { type VariantProps } from "tailwind-variants/lite";
declare const milanTime: import("tailwind-variants/config").TVReturnType<{
    place: {
        rail: string;
        footer: string;
    };
}, undefined, undefined, undefined, undefined, undefined>;
/**
 * Live Europe/Rome clock (rail foot, footer colophon). Starts only after
 * hydration — no-JS fallback is "--:--", never a stale time.
 */
export declare function MilanTime({ place, city }: Required<VariantProps<typeof milanTime>> & {
    city?: string;
}): import("react").JSX.Element;
export {};
//# sourceMappingURL=MilanTime.d.ts.map