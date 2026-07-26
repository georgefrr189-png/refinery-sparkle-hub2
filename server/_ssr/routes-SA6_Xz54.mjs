import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as SiteHeader, t as SiteFooter } from "./SiteFooter-COHtPi26.mjs";
import { t as storage_default } from "./storage-BiEd8Vyc.mjs";
import { n as tanker_default, t as pipes_default } from "./tanker-CnduyeKz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-SA6_Xz54.js
var import_jsx_runtime = require_jsx_runtime();
var hero_refinery_default = "/assets/hero-refinery-DvPki1p9.jpg";
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stats, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Products, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Capabilities, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Process, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Why, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "relative min-h-screen flex items-center pt-16 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: hero_refinery_default,
				alt: "Volga Petroleum refinery at sunset",
				width: 1920,
				height: 1080,
				className: "absolute inset-0 w-full h-full object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-hero-overlay" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				style: { background: "linear-gradient(to top, var(--background) 5%, transparent 40%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-12 gap-8 items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-accent mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-8 h-px bg-accent" }), " Netherlands · Since 2012"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95]",
							children: ["Fuelling global commerce with ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-ember italic",
								children: "refined precision."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-8 max-w-xl text-lg text-muted-foreground",
							children: "Volga Petroleum B.V. is a Netherlands-based trading house sourcing, refining and delivering fuels, crude derivatives and petrochemicals to industrial buyers worldwide."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex flex-wrap gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contact",
								className: "btn-ember inline-flex items-center px-7 py-3.5 rounded-md font-medium",
								children: "Request a quote"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#products",
								className: "inline-flex items-center px-7 py-3.5 rounded-md font-medium border border-border hover:bg-card transition",
								children: "Our product slate →"
							})]
						})
					]
				})
			})
		]
	});
}
function Stats() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-y border-border bg-card/40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8",
			children: [
				{
					k: "13+",
					v: "Years trading from the Netherlands"
				},
				{
					k: "40+",
					v: "Countries served"
				},
				{
					k: "24/7",
					v: "Logistics coordination"
				}
			].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display text-4xl md:text-5xl text-gradient-ember",
				children: i.k
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 text-sm text-muted-foreground",
				children: i.v
			})] }, i.k))
		})
	});
}
function Products() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "products",
		className: "py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs uppercase tracking-[0.25em] text-accent mb-4",
						children: "Product slate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl md:text-6xl",
						children: "A refined portfolio, ready for lifting."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-muted-foreground",
						children: "Every barrel we move is backed by SGS/Saybolt inspection, transparent origin documentation, and contract terms drafted in line with ICC Incoterms 2020."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden",
				children: [
					{
						name: "Crude Oil",
						desc: "Urals, Brent-linked and REBCO cargoes sourced through vetted producers."
					},
					{
						name: "Diesel EN590 10ppm",
						desc: "Ultra-low-sulphur diesel meeting European specification, ready for immediate lifting."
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
					}
				].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#contact",
							className: "mt-6 inline-block text-sm text-primary group-hover:translate-x-1 transition",
							children: "Request specs →"
						})
					]
				}, p.name))
			})]
		})
	});
}
function Capabilities() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "capabilities",
		className: "py-28 bg-card/30 border-y border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: pipes_default,
					alt: "Refinery pipes",
					width: 1400,
					height: 1e3,
					loading: "lazy",
					className: "rounded-xl shadow-[var(--shadow-elegant)]"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: tanker_default,
					alt: "Oil tanker",
					width: 1600,
					height: 1e3,
					loading: "lazy",
					className: "hidden md:block absolute -bottom-12 -right-8 w-2/3 rounded-xl border-8 border-background"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs uppercase tracking-[0.25em] text-accent mb-4",
					children: "Capabilities"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl md:text-5xl",
					children: "From wellhead to waterline — one accountable partner."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-muted-foreground",
					children: "Volga Petroleum operates as an authorised agent for the sale of fuels, ores, metals and chemicals, and provides support activities for petroleum and natural gas extraction."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-10 space-y-5",
					children: [
						["Sourcing", "Direct producer relationships across the CIS, Middle East and West Africa."],
						["Refining coordination", "Toll-refining and blending arrangements at ARA and Mediterranean hubs."],
						["Logistics", "Chartered tonnage, pipeline nominations, rail and inland barge."],
						["Trade finance", "SBLC, DLC and escrow-based structures with tier-1 European banks."]
					].map(([t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-3 w-10 h-px bg-accent flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-medium",
							children: t
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm text-muted-foreground",
							children: d
						})] })]
					}, t))
				})
			] })]
		})
	});
}
function Process() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "process",
		className: "py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl mb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs uppercase tracking-[0.25em] text-accent mb-4",
					children: "How we work"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl md:text-6xl",
					children: "Four steps from enquiry to loaded cargo."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
				children: [
					{
						n: "01",
						t: "Enquiry",
						d: "Share product, quantity, destination and target Incoterm."
					},
					{
						n: "02",
						t: "Soft offer",
						d: "We revert within 48h with indicative pricing and procedure."
					},
					{
						n: "03",
						t: "Contract",
						d: "SPA drafted, signed and lodged with escrow / banking instruments."
					},
					{
						n: "04",
						t: "Delivery",
						d: "Independent inspection, loading, and title transfer at destination."
					}
				].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-8 rounded-xl border border-border bg-card/50 hover:border-primary/60 transition",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-5xl text-gradient-ember",
							children: s.n
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 font-medium text-lg",
							children: s.t
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 text-sm text-muted-foreground",
							children: s.d
						})
					]
				}, s.n))
			})]
		})
	});
}
function Why() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "why",
		className: "py-28 relative overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: storage_default,
				alt: "Petroleum storage tanks",
				width: 1400,
				height: 1e3,
				loading: "lazy",
				className: "absolute inset-0 w-full h-full object-cover opacity-15"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				style: { background: "linear-gradient(180deg, var(--background), transparent, var(--background))" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative max-w-5xl mx-auto px-6 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs uppercase tracking-[0.25em] text-accent mb-6",
						children: "Established 2012 · Netherlands"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-4xl md:text-6xl leading-tight",
						children: ["A Dutch trading house built on ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							className: "text-gradient-ember",
							children: "discipline, discretion and delivery."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-8 max-w-2xl mx-auto text-muted-foreground",
						children: "Incorporated on 6 March 2012 and registered under KVK 54830168, Volga Petroleum B.V. has spent more than a decade earning the trust of refiners, distributors and industrial end-users across three continents. Our board combines seasoned European trading experience with strong producer relationships in origin markets."
					})
				]
			})
		]
	});
}
function Contact() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "py-28 border-t border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs uppercase tracking-[0.25em] text-accent mb-4",
					children: "Get in touch"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl md:text-6xl",
					children: "Let's move your next cargo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-muted-foreground max-w-md",
					children: "Send us your ICPO or LOI. We respond to serious enquiries within one business day, with pricing, procedure and indicative delivery windows."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 space-y-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-muted-foreground text-xs uppercase tracking-widest",
							children: "Office"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1",
							children: "Zekeringstraat 17 A, 1014 BM, The Netherlands"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-muted-foreground text-xs uppercase tracking-widest",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "mailto:info@volgapetroleum.com",
								className: "hover:text-primary transition",
								children: "info@volgapetroleum.com"
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-muted-foreground text-xs uppercase tracking-widest",
							children: "Phone"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "tel:+31687266642",
								className: "hover:text-primary transition",
								children: "+31 6 87266642"
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-muted-foreground text-xs uppercase tracking-widest",
							children: "Website"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://www.volgapetroleum.com",
								target: "_blank",
								rel: "noreferrer",
								className: "hover:text-primary transition",
								children: "www.volgapetroleum.com"
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-muted-foreground text-xs uppercase tracking-widest",
							children: "Registry"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1",
							children: "KvK · KVK 54830168"
						})] })
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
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
						rows: 4,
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
	});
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
export { Index as component };
