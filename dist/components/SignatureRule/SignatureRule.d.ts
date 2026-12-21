import { type VariantProps } from "tailwind-variants/lite";
declare const rule: import("tailwind-variants/config").TVReturnType<{
    intro: {
        true: {
            line: string;
        };
    };
}, {
    box: string;
    line: string;
}, undefined, undefined, undefined, undefined>;
/**
 * Animated magenta rule — draws in once; caller places it. No-JS reduced-motion
 * users see it drawn immediately.
 */
export declare function SignatureRule(props: VariantProps<typeof rule>): import("react").JSX.Element;
export {};
//# sourceMappingURL=SignatureRule.d.ts.map