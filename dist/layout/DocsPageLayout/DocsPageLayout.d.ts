import { type ReactNode } from 'react';
import { type Crumb } from '../../components/Breadcrumb/Breadcrumb';
import { type Heading } from '../../components/OnThisPage/OnThisPage';
import { type NavGroup, type NavItem } from './docsSidebar';
export type Lang = 'en' | 'it';
export type DocsPageLayoutProps = {
    lang: Lang;
    t: (lang: Lang) => Record<string, string>;
    basePath: () => string;
    prevNext: (groups: NavGroup[], href: string) => {
        prev: NavItem | null;
        next: NavItem | null;
    };
    sidebar: {
        groups: NavGroup[];
    };
    href: string;
    crumbs: Crumb[];
    type: string;
    guide?: boolean;
    where: Array<[string, string]>;
    title: string;
    mono?: boolean;
    updated?: string | null;
    edit?: string;
    editBase?: string;
    tracked?: boolean;
    headings: Heading[];
    children: ReactNode;
};
export declare function DocsPageLayout({ lang, t, basePath, prevNext, sidebar, href, crumbs, type, guide, where, title, mono, updated, edit, editBase, tracked, headings, children, }: DocsPageLayoutProps): import("react").JSX.Element;
//# sourceMappingURL=DocsPageLayout.d.ts.map