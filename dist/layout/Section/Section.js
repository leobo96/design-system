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
                body: "py-section-y",
            },
            about: {
                anchor: "scroll-mt-16 max-phone:scroll-mt-40",
                body: "py-section-y",
            },
            notes: {
                anchor: "scroll-mt-24 max-phone:scroll-mt-40",
                body: "py-section-y",
            },
            // No rule: the space separates. Takes an `intro`.
            plain: {
                anchor: "scroll-mt-16 max-phone:scroll-mt-40",
                rule: "border-t-0",
                body: "pt-section-y",
            },
            letture: {
                anchor: "scroll-mt-24 max-phone:scroll-mt-40",
                body: "pt-section-y pb-64",
            },
        },
    },
    defaultVariants: { rhythm: "default" },
});
/**
 * Section shell. The heading renders as a block role so the wrapper keeps its
 * own line box (strut) and never takes the role's size by accident.
 */
export function Section({ id, heading, rhythm, intro, children, }) {
    const { anchor, rule, body } = section({ rhythm });
    const headingNode = (_jsxs("div", { className: rhythm === "plain" ? "mb-32 section-heading" : "mb-56 section-heading max-phone:mb-32", children: [_jsx(Typography, { as: "h2", preset: "sectionHeading", id: `${id}-heading`, children: _jsx(Typography, { preset: "sectionHeading", as: "span", children: heading }) }), intro ? (_jsx("div", { className: "mt-16", children: _jsx(Typography, { preset: "body", tone: "secondary", children: intro }) })) : null] }));
    return (_jsx("section", { id: id, className: anchor(), "aria-labelledby": `${id}-heading`, children: _jsx("div", { className: rule(), children: _jsx("div", { className: body(), children: typeof children === "function" ? (children(headingNode)) : (_jsxs(_Fragment, { children: [headingNode, children] })) }) }) }));
}
//# sourceMappingURL=Section.js.map