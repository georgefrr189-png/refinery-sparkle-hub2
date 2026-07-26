import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteHeader, t as SiteFooter } from "./SiteFooter-COHtPi26.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/process-B9nID4rt.js
var import_jsx_runtime = require_jsx_runtime();
var steps = [
	{
		n: "01",
		t: "Enquiry & ICPO",
		d: "Buyer submits an ICPO stating product, quantity, destination, target Incoterm and preferred payment instrument. NCNDA / IMFPA where applicable."
	},
	{
		n: "02",
		t: "Soft corporate offer",
		d: "We revert within 48 hours with an SCO covering pricing basis, procedure, delivery windows and full technical specification."
	},
	{
		n: "03",
		t: "Contract & instruments",
		d: "Sale-and-purchase agreement signed on both sides, POP documents released, and payment instrument (SBLC / DLC / escrow) lodged with tier-1 banks."
	},
	{
		n: "04",
		t: "Loading & delivery",
		d: "Independent inspection (SGS / Saybolt), Q&Q report issued, loading commenced, and title transferred against payment at destination."
	}
];
function ProcessPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "pt-32 pb-16 border-b border-border bg-card/30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs uppercase tracking-[0.25em] text-accent mb-4",
							children: "How we work"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-5xl md:text-7xl leading-tight",
							children: "Four steps from enquiry to loaded cargo."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-2xl text-lg text-muted-foreground",
							children: "A disciplined trading procedure that removes ambiguity for buyers, refiners and end-users alike — from first enquiry through Q&Q inspection and title transfer."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-5xl mx-auto px-6 space-y-10",
					children: steps.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-[auto_1fr] gap-8 md:gap-14 p-8 rounded-2xl border border-border bg-card/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-6xl md:text-7xl text-gradient-ember",
							children: s.n
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl",
							children: s.t
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-muted-foreground",
							children: s.d
						})] })]
					}, s.n))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-20 border-t border-border bg-card/30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-4xl mx-auto px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl mb-8",
						children: "Standard commercial terms"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "grid sm:grid-cols-2 gap-6 text-sm",
						children: [
							["Incoterms", "ICC Incoterms 2020 — FOB, CIF, CFR, DAP"],
							["Inspection", "SGS / Saybolt / Intertek at load and discharge"],
							["Payment", "SBLC MT760, DLC MT700, or escrow"],
							["Documentation", "Full POP after contract signature and PB posting"],
							["Governing law", "English law, arbitration in London or Paris (ICC)"],
							["Compliance", "Full KYC, sanctions and origin verification"]
						].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs uppercase tracking-widest text-accent",
							children: k
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-muted-foreground",
							children: v
						})] }, k))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-24 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl",
						children: "Start with an ICPO or LOI."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: "btn-ember mt-8 inline-flex px-8 py-3.5 rounded-md font-medium",
						children: "Contact us"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { ProcessPage as component };
