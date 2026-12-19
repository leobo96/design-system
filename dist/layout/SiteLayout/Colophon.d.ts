export type ColophonProps = {
    signature: {
        mark: string;
        note: string;
    };
    aboutLinks: readonly {
        label: string;
        href: string;
    }[];
    footerColophon: string;
};
export declare function Colophon({ signature, aboutLinks, footerColophon, }: ColophonProps): import("react").JSX.Element;
//# sourceMappingURL=Colophon.d.ts.map