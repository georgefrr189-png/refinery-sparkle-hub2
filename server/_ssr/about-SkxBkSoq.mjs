import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteHeader, t as SiteFooter } from "./SiteFooter-COHtPi26.mjs";
import { t as storage_default } from "./storage-BiEd8Vyc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-SkxBkSoq.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "pt-32 pb-16 border-b border-border relative overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: storage_default,
					alt: "",
					className: "absolute inset-0 w-full h-full object-cover opacity-10"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-w-6xl mx-auto px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs uppercase tracking-[0.25em] text-accent mb-4",
						children: "Established 2012 · Netherlands"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display text-5xl md:text-7xl leading-tight",
						children: ["A Dutch trading house built on ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							className: "text-gradient-ember",
							children: "discipline, discretion and delivery."
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-4xl mx-auto px-6 space-y-6 text-lg text-muted-foreground leading-relaxed",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Incorporated on 6 March 2012 and registered under KVK 54830168, Volga Petroleum B.V. has spent more than a decade earning the trust of refiners, distributors and industrial end-users across three continents." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "From our office on Zekeringstraat, we operate as an authorised agent in the sale of fuels, crude derivatives and petrochemicals — combining seasoned European trading experience with strong producer relationships in origin markets." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Every transaction is executed under a transparent procedure, backed by independent inspection and structured through tier-1 European banks. That's what \"Dutch trading house\" means to us: quiet, careful, and on time." })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-20 border-t border-border bg-card/30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl mb-10",
						children: "Legal entity"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "grid md:grid-cols-2 gap-x-12 gap-y-6 text-sm",
						children: [
							["Registered name", "Volga Petroleum B.V."],
							["KVK", "54830168"],
							["Visiting address", "Zekeringstraat 17 A, 1014 BM"]
						].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-b border-border pb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs uppercase tracking-widest text-accent",
								children: k
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1",
								children: v
							})]
						}, k))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-20 border-t border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl mb-10",
						children: "Board of directors"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 gap-6",
						children: [{
							name: "Johan Frederik Cramwinckel",
							title: "Directeur B"
						}, {
							name: "Xianguang Song",
							title: "Directeur A"
						}].map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-8 rounded-2xl border border-border bg-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs uppercase tracking-widest text-accent",
								children: b.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 font-display text-2xl",
								children: b.name
							})]
						}, b.name))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-24 text-center border-t border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-4xl",
							children: "Work with us."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-muted-foreground",
							children: "Refiners, distributors and industrial end-users — we're glad to hear from you."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "btn-ember mt-8 inline-flex px-8 py-3.5 rounded-md font-medium",
							children: "Contact us"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { AboutPage as component };
