export declare const MOTION_DURATION: {
    readonly hover: 0.15;
    readonly ledger: 0.18;
    readonly rail: 0.28;
    readonly reveal: 0.45;
    readonly entrance: 0.5;
    readonly rule: 0.5;
};
export declare const MOTION_EASE: {
    readonly out: readonly [0.23, 1, 0.32, 1];
};
export declare const HERO_STAGGER_CHILDREN = 0.04;
export declare const heroContainer: {
    hidden: {};
    visible: {
        transition: {
            staggerChildren: number;
        };
    };
};
export declare const heroChild: {
    hidden: {
        opacity: number;
        y: number;
    };
    visible: {
        opacity: number;
        y: number;
        transition: {
            duration: 0.5;
            ease: readonly [0.23, 1, 0.32, 1];
        };
    };
};
export declare const revealRow: {
    hidden: {
        opacity: number;
        y: number;
    };
    visible: {
        opacity: number;
        y: number;
        transition: {
            duration: 0.45;
            ease: readonly [0.23, 1, 0.32, 1];
        };
    };
};
export declare function motionReduced(): boolean;
export declare function useReveal<T extends HTMLElement = HTMLElement>(): {
    ref: import("react").RefObject<T | null>;
    visible: boolean;
};
//# sourceMappingURL=motion.d.ts.map