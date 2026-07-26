import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteHeader, t as SiteFooter } from "./SiteFooter-COHtPi26.mjs";
import { t as storage_default } from "./storage-BiEd8Vyc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/products-BMcKVwb1.js
var import_jsx_runtime = require_jsx_runtime();
var products = [
	{
		name: "Crude Oil",
		desc: "Urals, Brent-linked and REBCO cargoes sourced through vetted producers."
	},
	{
		name: "Diesel EN590 10ppm",
		desc: "Ultra-low-sulphur automotive diesel meeting European specification."
	},
	{
		name: "Jet Fuel A1",
		desc: "Colonial-grade jet fuel with full quality inspection and airport-ready logistics."
	},
	{
		name: "Gasoline 95 RON",
		desc: "Unleaded motor spirit for retail and wholesale networks across Europe and Africa."
	},
	{
		name: "Fuel Oil (Mazut M100)",
		desc: "Heavy residual fuel oil for power plants and marine bunkering operations."
	},
	{
		name: "LPG & Petrochemicals",
		desc: "Propane, butane and mixed feedstocks under long-term offtake agreements."
	},
	{
		name: "Bitumen 60/70",
		desc: "Paving-grade bitumen for road construction, packed in bulk or drums."
	},
	{
		name: "Base Oil SN500",
		desc: "Solvent-neutral base oils for lubricant blenders and industrial formulators."
	},
	{
		name: "Urea 46% (Prilled)",
		desc: "Agricultural-grade nitrogen fertiliser from tier-1 CIS and Gulf producers."
	}
];
function ProductsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				eyebrow: "Product slate",
				title: "A refined portfolio, ready for lifting.",
				subtitle: "Every barrel we move is backed by SGS / Saybolt inspection, transparent origin documentation, and ICC Incoterms 2020 contract terms."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-7xl mx-auto px-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden",
						children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "group bg-card p-8 hover:bg-secondary transition duration-500",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl",
									children: p.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-sm text-muted-foreground leading-relaxed",
									children: p.desc
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/contact",
									className: "mt-6 inline-block text-sm text-primary group-hover:translate-x-1 transition",
									children: "Request specs →"
								})
							]
						}, p.name))
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "py-24 relative overflow-hidden border-t border-border",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: storage_default,
					alt: "Storage tanks",
					className: "absolute inset-0 w-full h-full object-cover opacity-15"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-w-4xl mx-auto px-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-4xl md:text-5xl",
							children: "Need a spec sheet or an indicative price?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-muted-foreground",
							children: "Our trading desk responds within one business day."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "btn-ember mt-8 inline-flex px-8 py-3.5 rounded-md font-medium",
							children: "Send an enquiry"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function PageHero({ eyebrow, title, subtitle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "pt-32 pb-16 border-b border-border bg-card/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-6xl mx-auto px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs uppercase tracking-[0.25em] text-accent mb-4",
					children: eyebrow
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-5xl md:text-7xl leading-tight",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-2xl text-lg text-muted-foreground",
					children: subtitle
				})
			]
		})
	});
}
//#endregion
export { ProductsPage as component };
