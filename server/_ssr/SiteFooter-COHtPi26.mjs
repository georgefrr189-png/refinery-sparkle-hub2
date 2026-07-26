import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SiteFooter-COHtPi26.js
var import_jsx_runtime = require_jsx_runtime();
function VPLogo({ className = "", size = 40 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 100 100",
		width: size,
		height: size,
		className,
		role: "img",
		"aria-label": "Volga Petroleum B.V.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M50 6\n           C 74 6, 94 26, 94 50\n           C 94 74, 74 94, 50 94\n           C 34 94, 20 84, 14 70\n           C 26 82, 46 84, 60 74\n           C 74 64, 78 46, 68 32\n           C 60 20, 44 16, 30 22\n           C 40 12, 44 6, 50 6 Z",
			fill: "#1e56d6"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M32 60\n           C 42 70, 60 68, 68 56\n           C 74 46, 72 34, 62 28\n           C 74 30, 82 42, 78 56\n           C 74 70, 58 78, 44 74\n           C 38 72, 34 66, 32 60 Z",
			fill: "#ffffff",
			opacity: "0.35"
		})]
	});
}
function SiteHeader() {
	const linkClass = "text-muted-foreground hover:text-foreground transition data-[status=active]:text-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-6 h-16 flex items-center justify-between",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VPLogo, { size: 42 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-xl tracking-wide",
							children: "VOLGA PETROLEUM"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[10px] uppercase tracking-[0.3em] text-accent",
							children: "B.V."
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden md:flex items-center gap-8 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: linkClass,
							activeOptions: { exact: true },
							children: "Home"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products",
							className: linkClass,
							children: "Products"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/capabilities",
							className: linkClass,
							children: "Capabilities"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/process",
							className: linkClass,
							children: "Process"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: linkClass,
							children: "About"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					className: "btn-ember inline-flex items-center px-4 py-2 rounded-md text-sm font-medium",
					children: "Request a quote"
				})
			]
		})
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-sm text-muted-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VPLogo, { size: 32 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-lg",
								children: "Volga Petroleum B.V."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-xs max-w-sm leading-relaxed",
							children: "Netherlands-based petroleum trading house. Fuels, crude derivatives and petrochemicals — delivered worldwide since 2012."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 text-xs",
							children: [
								"© ",
								(/* @__PURE__ */ new Date()).getFullYear(),
								" Volga Petroleum B.V. · KVK 54830168"
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs uppercase tracking-widest text-foreground mb-3",
					children: "Explore"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-2 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products",
							className: "hover:text-primary",
							children: "Products"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/capabilities",
							className: "hover:text-primary",
							children: "Capabilities"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/process",
							className: "hover:text-primary",
							children: "Process"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: "hover:text-primary",
							children: "About"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "hover:text-primary",
							children: "Contact"
						}) })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs uppercase tracking-widest text-foreground mb-3",
					children: "Contact"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-2 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Zekeringstraat 17 A" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "1014 BM, The Netherlands" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "mailto:info@volgapetroleum.com",
							className: "hover:text-primary",
							children: "info@volgapetroleum.com"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "tel:+31687266642",
							className: "hover:text-primary",
							children: "+31 6 87266642"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://www.volgapetroleum.com",
							className: "hover:text-primary",
							children: "www.volgapetroleum.com"
						}) })
					]
				})] })
			]
		})
	});
}
//#endregion
export { SiteHeader as n, SiteFooter as t };
