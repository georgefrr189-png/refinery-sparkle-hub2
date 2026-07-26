import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as SiteHeader, t as SiteFooter } from "./SiteFooter-COHtPi26.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-Dp_bpNGl.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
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
							children: "Get in touch"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-5xl md:text-7xl leading-tight",
							children: "Let's move your next cargo."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-2xl text-lg text-muted-foreground",
							children: "Send us your ICPO or LOI. We respond to serious enquiries within one business day, with pricing, procedure and indicative delivery windows."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-8 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InfoRow, {
								label: "Office",
								children: [
									"Zekeringstraat 17 A",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"1014 BM",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"The Netherlands"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
								label: "Email",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "mailto:info@volgapetroleum.com",
									className: "hover:text-primary transition",
									children: "info@volgapetroleum.com"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
								label: "Phone",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "tel:+31687266642",
									className: "hover:text-primary transition",
									children: "+31 6 87266642"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
								label: "Website",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://www.volgapetroleum.com",
									className: "hover:text-primary transition",
									children: "www.volgapetroleum.com"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
								label: "Registry",
								children: "KvK · KVK 54830168"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
								label: "Office hours",
								children: "Monday – Friday, 09:00 – 18:00 CET"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "p-8 rounded-2xl bg-card border border-border space-y-5",
						onSubmit: (e) => {
							e.preventDefault();
							alert("Thank you. Our trading desk will reply within one business day.");
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Full name",
									name: "name",
									required: true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Company",
									name: "company",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Business email",
								name: "email",
								type: "email",
								required: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Phone",
								name: "phone",
								type: "tel"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Product & quantity",
								name: "product",
								placeholder: "e.g. 100,000 MT EN590 CIF Rotterdam",
								required: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs uppercase tracking-widest text-muted-foreground",
								children: "Message"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								name: "message",
								rows: 5,
								className: "mt-2 w-full bg-background border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-primary transition",
								placeholder: "Delivery terms, timeline, banking..."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "btn-ember w-full py-3.5 rounded-md font-medium",
								children: "Send enquiry"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function InfoRow({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "text-xs uppercase tracking-widest text-accent",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-2 leading-relaxed",
		children
	})] });
}
function Field({ label, name, type = "text", placeholder, required }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: "text-xs uppercase tracking-widest text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		name,
		type,
		required,
		placeholder,
		className: "mt-2 w-full bg-background border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-primary transition"
	})] });
}
//#endregion
export { ContactPage as component };
