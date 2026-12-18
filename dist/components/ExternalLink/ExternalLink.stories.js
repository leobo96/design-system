import { ExternalLink } from './ExternalLink';
const meta = {
    title: 'ExternalLink',
    component: ExternalLink,
    tags: ['autodocs'],
};
export default meta;
export const Default = {
    args: {
        children: 'Visit leobo96.github.io',
        href: 'https://leobo96.github.io',
    },
};
export const WithRel = {
    args: {
        children: 'GitHub Profile',
        href: 'https://github.com/leobo96',
        rel: 'noopener noreferrer',
    },
};
//# sourceMappingURL=ExternalLink.stories.js.map