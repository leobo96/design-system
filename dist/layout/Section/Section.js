import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
import { Typography } from "../../components/Typography/Typography.js";
const section = tv({
    slots: {
        anchor: "",
        rule: "border-0 border-t border-solid border-border-subtle",
        body: "",
    },
    variants: {
        rhythm: {
            default: {
                anchor: "scroll-mt-8 max-phone:scroll-mt-40",
                body: "py-section-y print:py-32",
            },
            narrow: {
                anchor: "scroll-mt-16 max-phone:scroll-mt-48",
                body: "py-64 max-phone:py-48",
            },
            about: {
                anchor: "scroll-mt-16 max-phone:scroll-mt-40",
                body: "py-64 max-phone:py-48",
            },
            notes: {
                anchor: "scroll-mt-24 max-phone:scroll-mt-40",
                body: "py-56 max-phone:py-44",
            },
            letture: {
                anchor: "scroll-mt-24 max-phone:scroll-mt-40",
                body: "pt-56 pb-28 max-phone:pt-44",
            },
        },
    },
    defaultVariants: { rhythm: "default" },
});
/**
 * Section shell. The heading renders as a block role so the wrapper keeps its
 * own line box (strut) and never takes the role's size by accident.
 */
export function Section({ id, heading, rhythm, children, }) {
    const { anchor, rule, body } = section({ rhythm });
    const headingNode = (_jsx("div", { className: "mb-28 section-heading", children: _jsx(Typography, { as: "h2", preset: "sectionHeadingBlock", id: `${id}-heading`, children: _jsx(Typography, { preset: "sectionHeading", as: "span", children: heading }) }) }));
    return (_jsx("section", { id: id, className: anchor(), "aria-labelledby": `${id}-heading`, children: _jsx("div", { className: rule(), children: _jsx("div", { className: body(), children: typeof children === "function" ? (children(headingNode)) : (_jsxs(_Fragment, { children: [headingNode, children] })) }) }) }));
}
//# sourceMappingURL=Section.js.map