// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, s = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), c = (e, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in e) t(r, i, {
		get: e[i],
		enumerable: !0
	});
	return n & 1 || t(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, l = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, u = (n, r, o) => (o = n == null ? {} : e(i(n)), l(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), d, f = o((() => {
	d = "1.2.3";
})), p, m = o((() => {
	f(), p = class e extends Error {
		constructor(t, n = {}) {
			let r = n.cause instanceof e ? n.cause.details : n.cause?.message ? n.cause.message : n.details, i = n.cause instanceof e && n.cause.docsPath || n.docsPath, a = [
				t || "An error occurred.",
				"",
				...n.metaMessages ? [...n.metaMessages, ""] : [],
				...i ? [`Docs: https://abitype.dev${i}`] : [],
				...r ? [`Details: ${r}`] : [],
				`Version: abitype@${d}`
			].join("\n");
			super(a), Object.defineProperty(this, "details", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "docsPath", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "metaMessages", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "shortMessage", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "AbiTypeError"
			}), n.cause && (this.cause = n.cause), this.details = r, this.docsPath = i, this.metaMessages = n.metaMessages, this.shortMessage = t;
		}
	};
}));
// node_modules/abitype/dist/esm/regex.js
function h(e, t) {
	return e.exec(t)?.groups;
}
var g, _, v, y = o((() => {
	g = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/, _ = /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/, v = /^\(.+?\).*?$/;
}));
// node_modules/abitype/dist/esm/human-readable/formatAbiParameter.js
function b(e) {
	let t = e.type;
	if (x.test(e.type) && "components" in e) {
		t = "(";
		let n = e.components.length;
		for (let r = 0; r < n; r++) {
			let i = e.components[r];
			t += b(i), r < n - 1 && (t += ", ");
		}
		let r = h(x, e.type);
		return t += `)${r?.array || ""}`, b({
			...e,
			type: t
		});
	}
	return "indexed" in e && e.indexed && (t = `${t} indexed`), e.name ? `${t} ${e.name}` : t;
}
var x, S = o((() => {
	y(), x = /^tuple(?<array>(\[(\d*)\])*)$/;
}));
// node_modules/abitype/dist/esm/human-readable/formatAbiParameters.js
function C(e) {
	let t = "", n = e.length;
	for (let r = 0; r < n; r++) {
		let i = e[r];
		t += b(i), r !== n - 1 && (t += ", ");
	}
	return t;
}
var w = o((() => {
	S();
}));
// node_modules/abitype/dist/esm/human-readable/formatAbiItem.js
function T(e) {
	return e.type === "function" ? `function ${e.name}(${C(e.inputs)})${e.stateMutability && e.stateMutability !== "nonpayable" ? ` ${e.stateMutability}` : ""}${e.outputs?.length ? ` returns (${C(e.outputs)})` : ""}` : e.type === "event" ? `event ${e.name}(${C(e.inputs)})` : e.type === "error" ? `error ${e.name}(${C(e.inputs)})` : e.type === "constructor" ? `constructor(${C(e.inputs)})${e.stateMutability === "payable" ? " payable" : ""}` : e.type === "fallback" ? `fallback() external${e.stateMutability === "payable" ? " payable" : ""}` : "receive() external payable";
}
var ee = o((() => {
	w();
}));
// node_modules/abitype/dist/esm/human-readable/runtime/signatures.js
function te(e) {
	return me.test(e);
}
function ne(e) {
	return h(me, e);
}
function re(e) {
	return he.test(e);
}
function ie(e) {
	return h(he, e);
}
function ae(e) {
	return ge.test(e);
}
function oe(e) {
	return h(ge, e);
}
function se(e) {
	return _e.test(e);
}
function ce(e) {
	return h(_e, e);
}
function le(e) {
	return ve.test(e);
}
function ue(e) {
	return h(ve, e);
}
function de(e) {
	return ye.test(e);
}
function fe(e) {
	return h(ye, e);
}
function pe(e) {
	return be.test(e);
}
var me, he, ge, _e, ve, ye, be, xe, Se, Ce, we = o((() => {
	y(), me = /^error (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/, he = /^event (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/, ge = /^function (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)(?: (?<scope>external|public{1}))?(?: (?<stateMutability>pure|view|nonpayable|payable{1}))?(?: returns\s?\((?<returns>.*?)\))?$/, _e = /^struct (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*) \{(?<properties>.*?)\}$/, ve = /^constructor\((?<parameters>.*?)\)(?:\s(?<stateMutability>payable{1}))?$/, ye = /^fallback\(\) external(?:\s(?<stateMutability>payable{1}))?$/, be = /^receive\(\) external payable$/, xe = /* @__PURE__ */ new Set([
		"memory",
		"indexed",
		"storage",
		"calldata"
	]), Se = /* @__PURE__ */ new Set(["indexed"]), Ce = /* @__PURE__ */ new Set([
		"calldata",
		"memory",
		"storage"
	]);
})), Te, Ee, De, Oe = o((() => {
	m(), Te = class extends p {
		constructor({ signature: e }) {
			super("Failed to parse ABI item.", {
				details: `parseAbiItem(${JSON.stringify(e, null, 2)})`,
				docsPath: "/api/human#parseabiitem-1"
			}), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "InvalidAbiItemError"
			});
		}
	}, Ee = class extends p {
		constructor({ type: e }) {
			super("Unknown type.", { metaMessages: [`Type "${e}" is not a valid ABI type. Perhaps you forgot to include a struct signature?`] }), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "UnknownTypeError"
			});
		}
	}, De = class extends p {
		constructor({ type: e }) {
			super("Unknown type.", { metaMessages: [`Type "${e}" is not a valid ABI type.`] }), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "UnknownSolidityTypeError"
			});
		}
	};
})), ke, Ae, je, Me, Ne, Pe, Fe = o((() => {
	m(), ke = class extends p {
		constructor({ params: e }) {
			super("Failed to parse ABI parameters.", {
				details: `parseAbiParameters(${JSON.stringify(e, null, 2)})`,
				docsPath: "/api/human#parseabiparameters-1"
			}), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "InvalidAbiParametersError"
			});
		}
	}, Ae = class extends p {
		constructor({ param: e }) {
			super("Invalid ABI parameter.", { details: e }), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "InvalidParameterError"
			});
		}
	}, je = class extends p {
		constructor({ param: e, name: t }) {
			super("Invalid ABI parameter.", {
				details: e,
				metaMessages: [`"${t}" is a protected Solidity keyword. More info: https://docs.soliditylang.org/en/latest/cheatsheet.html`]
			}), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "SolidityProtectedKeywordError"
			});
		}
	}, Me = class extends p {
		constructor({ param: e, type: t, modifier: n }) {
			super("Invalid ABI parameter.", {
				details: e,
				metaMessages: [`Modifier "${n}" not allowed${t ? ` in "${t}" type` : ""}.`]
			}), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "InvalidModifierError"
			});
		}
	}, Ne = class extends p {
		constructor({ param: e, type: t, modifier: n }) {
			super("Invalid ABI parameter.", {
				details: e,
				metaMessages: [`Modifier "${n}" not allowed${t ? ` in "${t}" type` : ""}.`, `Data location can only be specified for array, struct, or mapping types, but "${n}" was given.`]
			}), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "InvalidFunctionModifierError"
			});
		}
	}, Pe = class extends p {
		constructor({ abiParameter: e }) {
			super("Invalid ABI parameter.", {
				details: JSON.stringify(e, null, 2),
				metaMessages: ["ABI parameter type is invalid."]
			}), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "InvalidAbiTypeParameterError"
			});
		}
	};
})), Ie, Le, Re, ze = o((() => {
	m(), Ie = class extends p {
		constructor({ signature: e, type: t }) {
			super(`Invalid ${t} signature.`, { details: e }), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "InvalidSignatureError"
			});
		}
	}, Le = class extends p {
		constructor({ signature: e }) {
			super("Unknown signature.", { details: e }), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "UnknownSignatureError"
			});
		}
	}, Re = class extends p {
		constructor({ signature: e }) {
			super("Invalid struct signature.", {
				details: e,
				metaMessages: ["No properties exist."]
			}), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "InvalidStructSignatureError"
			});
		}
	};
})), Be, Ve = o((() => {
	m(), Be = class extends p {
		constructor({ type: e }) {
			super("Circular reference detected.", { metaMessages: [`Struct "${e}" is a circular reference.`] }), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "CircularReferenceError"
			});
		}
	};
})), He, Ue = o((() => {
	m(), He = class extends p {
		constructor({ current: e, depth: t }) {
			super("Unbalanced parentheses.", {
				metaMessages: [`"${e.trim()}" has too many ${t > 0 ? "opening" : "closing"} parentheses.`],
				details: `Depth "${t}"`
			}), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "InvalidParenthesisError"
			});
		}
	};
}));
// node_modules/abitype/dist/esm/human-readable/runtime/cache.js
function We(e, t, n) {
	let r = "";
	if (n) for (let e of Object.entries(n)) {
		if (!e) continue;
		let t = "";
		for (let n of e[1]) t += `[${n.type}${n.name ? `:${n.name}` : ""}]`;
		r += `(${e[0]}{${t}})`;
	}
	return t ? `${t}:${e}${r}` : `${e}${r}`;
}
var Ge, Ke = o((() => {
	Ge = /* @__PURE__ */ new Map([
		["address", { type: "address" }],
		["bool", { type: "bool" }],
		["bytes", { type: "bytes" }],
		["bytes32", { type: "bytes32" }],
		["int", { type: "int256" }],
		["int256", { type: "int256" }],
		["string", { type: "string" }],
		["uint", { type: "uint256" }],
		["uint8", { type: "uint8" }],
		["uint16", { type: "uint16" }],
		["uint24", { type: "uint24" }],
		["uint32", { type: "uint32" }],
		["uint64", { type: "uint64" }],
		["uint96", { type: "uint96" }],
		["uint112", { type: "uint112" }],
		["uint160", { type: "uint160" }],
		["uint192", { type: "uint192" }],
		["uint256", { type: "uint256" }],
		["address owner", {
			type: "address",
			name: "owner"
		}],
		["address to", {
			type: "address",
			name: "to"
		}],
		["bool approved", {
			type: "bool",
			name: "approved"
		}],
		["bytes _data", {
			type: "bytes",
			name: "_data"
		}],
		["bytes data", {
			type: "bytes",
			name: "data"
		}],
		["bytes signature", {
			type: "bytes",
			name: "signature"
		}],
		["bytes32 hash", {
			type: "bytes32",
			name: "hash"
		}],
		["bytes32 r", {
			type: "bytes32",
			name: "r"
		}],
		["bytes32 root", {
			type: "bytes32",
			name: "root"
		}],
		["bytes32 s", {
			type: "bytes32",
			name: "s"
		}],
		["string name", {
			type: "string",
			name: "name"
		}],
		["string symbol", {
			type: "string",
			name: "symbol"
		}],
		["string tokenURI", {
			type: "string",
			name: "tokenURI"
		}],
		["uint tokenId", {
			type: "uint256",
			name: "tokenId"
		}],
		["uint8 v", {
			type: "uint8",
			name: "v"
		}],
		["uint256 balance", {
			type: "uint256",
			name: "balance"
		}],
		["uint256 tokenId", {
			type: "uint256",
			name: "tokenId"
		}],
		["uint256 value", {
			type: "uint256",
			name: "value"
		}],
		["event:address indexed from", {
			type: "address",
			name: "from",
			indexed: !0
		}],
		["event:address indexed to", {
			type: "address",
			name: "to",
			indexed: !0
		}],
		["event:uint indexed tokenId", {
			type: "uint256",
			name: "tokenId",
			indexed: !0
		}],
		["event:uint256 indexed tokenId", {
			type: "uint256",
			name: "tokenId",
			indexed: !0
		}]
	]);
}));
// node_modules/abitype/dist/esm/human-readable/runtime/utils.js
function qe(e, t = {}) {
	if (ae(e)) return Je(e, t);
	if (re(e)) return Ye(e, t);
	if (te(e)) return Xe(e, t);
	if (le(e)) return Ze(e, t);
	if (de(e)) return Qe(e);
	if (pe(e)) return {
		type: "receive",
		stateMutability: "payable"
	};
	throw new Le({ signature: e });
}
function Je(e, t = {}) {
	let n = oe(e);
	if (!n) throw new Ie({
		signature: e,
		type: "function"
	});
	let r = et(n.parameters), i = [], a = r.length;
	for (let e = 0; e < a; e++) i.push($e(r[e], {
		modifiers: Ce,
		structs: t,
		type: "function"
	}));
	let o = [];
	if (n.returns) {
		let e = et(n.returns), r = e.length;
		for (let n = 0; n < r; n++) o.push($e(e[n], {
			modifiers: Ce,
			structs: t,
			type: "function"
		}));
	}
	return {
		name: n.name,
		type: "function",
		stateMutability: n.stateMutability ?? "nonpayable",
		inputs: i,
		outputs: o
	};
}
function Ye(e, t = {}) {
	let n = ie(e);
	if (!n) throw new Ie({
		signature: e,
		type: "event"
	});
	let r = et(n.parameters), i = [], a = r.length;
	for (let e = 0; e < a; e++) i.push($e(r[e], {
		modifiers: Se,
		structs: t,
		type: "event"
	}));
	return {
		name: n.name,
		type: "event",
		inputs: i
	};
}
function Xe(e, t = {}) {
	let n = ne(e);
	if (!n) throw new Ie({
		signature: e,
		type: "error"
	});
	let r = et(n.parameters), i = [], a = r.length;
	for (let e = 0; e < a; e++) i.push($e(r[e], {
		structs: t,
		type: "error"
	}));
	return {
		name: n.name,
		type: "error",
		inputs: i
	};
}
function Ze(e, t = {}) {
	let n = ue(e);
	if (!n) throw new Ie({
		signature: e,
		type: "constructor"
	});
	let r = et(n.parameters), i = [], a = r.length;
	for (let e = 0; e < a; e++) i.push($e(r[e], {
		structs: t,
		type: "constructor"
	}));
	return {
		type: "constructor",
		stateMutability: n.stateMutability ?? "nonpayable",
		inputs: i
	};
}
function Qe(e) {
	let t = fe(e);
	if (!t) throw new Ie({
		signature: e,
		type: "fallback"
	});
	return {
		type: "fallback",
		stateMutability: t.stateMutability ?? "nonpayable"
	};
}
function $e(e, t) {
	let n = We(e, t?.type, t?.structs);
	if (Ge.has(n)) return Ge.get(n);
	let r = v.test(e), i = h(r ? at : it, e);
	if (!i) throw new Ae({ param: e });
	if (i.name && nt(i.name)) throw new je({
		param: e,
		name: i.name
	});
	let a = i.name ? { name: i.name } : {}, o = i.modifier === "indexed" ? { indexed: !0 } : {}, s = t?.structs ?? {}, c, l = {};
	if (r) {
		c = "tuple";
		let e = et(i.type), t = [], n = e.length;
		for (let r = 0; r < n; r++) t.push($e(e[r], { structs: s }));
		l = { components: t };
	} else if (i.type in s) c = "tuple", l = { components: s[i.type] };
	else if (ot.test(i.type)) c = `${i.type}256`;
	else if (i.type === "address payable") c = "address";
	else if (c = i.type, t?.type !== "struct" && !tt(c)) throw new De({ type: c });
	if (i.modifier) {
		if (!t?.modifiers?.has?.(i.modifier)) throw new Me({
			param: e,
			type: t?.type,
			modifier: i.modifier
		});
		if (Ce.has(i.modifier) && !rt(c, !!i.array)) throw new Ne({
			param: e,
			type: t?.type,
			modifier: i.modifier
		});
	}
	let u = {
		type: `${c}${i.array ?? ""}`,
		...a,
		...o,
		...l
	};
	return Ge.set(n, u), u;
}
function et(e, t = [], n = "", r = 0) {
	let i = e.trim().length;
	for (let a = 0; a < i; a++) {
		let i = e[a], o = e.slice(a + 1);
		switch (i) {
			case ",": return r === 0 ? et(o, [...t, n.trim()]) : et(o, t, `${n}${i}`, r);
			case "(": return et(o, t, `${n}${i}`, r + 1);
			case ")": return et(o, t, `${n}${i}`, r - 1);
			default: return et(o, t, `${n}${i}`, r);
		}
	}
	if (n === "") return t;
	if (r !== 0) throw new He({
		current: n,
		depth: r
	});
	return t.push(n.trim()), t;
}
function tt(e) {
	return e === "address" || e === "bool" || e === "function" || e === "string" || g.test(e) || _.test(e);
}
function nt(e) {
	return e === "address" || e === "bool" || e === "function" || e === "string" || e === "tuple" || g.test(e) || _.test(e) || st.test(e);
}
function rt(e, t) {
	return t || e === "bytes" || e === "string" || e === "tuple";
}
var it, at, ot, st, ct = o((() => {
	y(), Oe(), Fe(), ze(), Ue(), Ke(), we(), it = /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*(?:\spayable)?)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/, at = /^\((?<type>.+?)\)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/, ot = /^u?int$/, st = /^(?:after|alias|anonymous|apply|auto|byte|calldata|case|catch|constant|copyof|default|defined|error|event|external|false|final|function|immutable|implements|in|indexed|inline|internal|let|mapping|match|memory|mutable|null|of|override|partial|private|promise|public|pure|reference|relocatable|return|returns|sizeof|static|storage|struct|super|supports|switch|this|true|try|typedef|typeof|var|view|virtual)$/;
}));
// node_modules/abitype/dist/esm/human-readable/runtime/structs.js
function lt(e) {
	let t = {}, n = e.length;
	for (let r = 0; r < n; r++) {
		let n = e[r];
		if (!se(n)) continue;
		let i = ce(n);
		if (!i) throw new Ie({
			signature: n,
			type: "struct"
		});
		let a = i.properties.split(";"), o = [], s = a.length;
		for (let e = 0; e < s; e++) {
			let t = a[e].trim();
			if (!t) continue;
			let n = $e(t, { type: "struct" });
			o.push(n);
		}
		if (!o.length) throw new Re({ signature: n });
		t[i.name] = o;
	}
	let r = {}, i = Object.entries(t), a = i.length;
	for (let e = 0; e < a; e++) {
		let [n, a] = i[e];
		r[n] = ut(a, t);
	}
	return r;
}
function ut(e = [], t = {}, n = /* @__PURE__ */ new Set()) {
	let r = [], i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		if (v.test(i.type)) r.push(i);
		else {
			let e = h(dt, i.type);
			if (!e?.type) throw new Pe({ abiParameter: i });
			let { array: a, type: o } = e;
			if (o in t) {
				if (n.has(o)) throw new Be({ type: o });
				r.push({
					...i,
					type: `tuple${a ?? ""}`,
					components: ut(t[o], t, /* @__PURE__ */ new Set([...n, o]))
				});
			} else if (tt(o)) r.push(i);
			else throw new Ee({ type: o });
		}
	}
	return r;
}
var dt, ft = o((() => {
	y(), Oe(), Fe(), ze(), Ve(), we(), ct(), dt = /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*)(?<array>(?:\[\d*?\])+?)?$/;
}));
// node_modules/abitype/dist/esm/human-readable/parseAbi.js
function pt(e) {
	let t = lt(e), n = [], r = e.length;
	for (let i = 0; i < r; i++) {
		let r = e[i];
		se(r) || n.push(qe(r, t));
	}
	return n;
}
var mt = o((() => {
	we(), ft(), ct();
}));
// node_modules/abitype/dist/esm/human-readable/parseAbiItem.js
function ht(e) {
	let t;
	if (typeof e == "string") t = qe(e);
	else {
		let n = lt(e), r = e.length;
		for (let i = 0; i < r; i++) {
			let r = e[i];
			if (!se(r)) {
				t = qe(r, n);
				break;
			}
		}
	}
	if (!t) throw new Te({ signature: e });
	return t;
}
var gt = o((() => {
	Oe(), we(), ft(), ct();
}));
// node_modules/abitype/dist/esm/human-readable/parseAbiParameters.js
function _t(e) {
	let t = [];
	if (typeof e == "string") {
		let n = et(e), r = n.length;
		for (let e = 0; e < r; e++) t.push($e(n[e], { modifiers: xe }));
	} else {
		let n = lt(e), r = e.length;
		for (let i = 0; i < r; i++) {
			let r = e[i];
			if (se(r)) continue;
			let a = et(r), o = a.length;
			for (let e = 0; e < o; e++) t.push($e(a[e], {
				modifiers: xe,
				structs: n
			}));
		}
	}
	if (t.length === 0) throw new ke({ params: e });
	return t;
}
var vt = o((() => {
	Fe(), we(), ft(), ct();
})), yt = o((() => {
	m(), ee(), S(), w(), mt(), gt(), Fe(), we(), ft(), ct(), vt(), Oe(), ze(), Ue(), Ve();
}));
// node_modules/viem/_esm/utils/getAction.js
function E(e, t, n) {
	let r = e[t.name];
	if (typeof r == "function") return r;
	let i = e[n];
	return typeof i == "function" ? i : (n) => t(e, n);
}
// node_modules/viem/_esm/utils/abi/formatAbiItem.js
function bt(e, { includeName: t = !1 } = {}) {
	if (e.type !== "function" && e.type !== "event" && e.type !== "error") throw new Zt(e.type);
	return `${e.name}(${xt(e.inputs, { includeName: t })})`;
}
function xt(e, { includeName: t = !1 } = {}) {
	return e ? e.map((e) => St(e, { includeName: t })).join(t ? ", " : ",") : "";
}
function St(e, { includeName: t }) {
	return e.type.startsWith("tuple") ? `(${xt(e.components, { includeName: t })})${e.type.slice(5)}` : e.type + (t && e.name ? ` ${e.name}` : "");
}
var Ct = o((() => {
	A();
}));
// node_modules/viem/_esm/utils/data/size.js
function D(e) {
	return typeof e == "string" && e.startsWith("0x") ? Math.ceil((e.length - 2) / 2) : e.length;
}
var wt, Tt = o((() => {
	wt = "2.58.8";
}));
// node_modules/viem/_esm/errors/base.js
function Et(e, t) {
	return t?.(e) ? e : e && typeof e == "object" && "cause" in e && e.cause !== void 0 ? Et(e.cause, t) : t ? null : e;
}
var Dt, O, k = o((() => {
	Tt(), Dt = {
		getDocsUrl: ({ docsBaseUrl: e, docsPath: t = "", docsSlug: n }) => t ? `${e ?? "https://viem.sh"}${t}${n ? `#${n}` : ""}` : void 0,
		version: `viem@${wt}`
	}, O = class e extends Error {
		details;
		docsPath;
		metaMessages;
		shortMessage;
		version;
		name = "BaseError";
		constructor(t, n = {}) {
			let r = n.cause instanceof e ? n.cause.details : n.cause?.message ? n.cause.message : n.details, i = n.cause instanceof e && n.cause.docsPath || n.docsPath, a = Dt.getDocsUrl?.({
				...n,
				docsPath: i
			}), o = [
				t || "An error occurred.",
				"",
				...n.metaMessages ? [...n.metaMessages, ""] : [],
				...a ? [`Docs: ${a}`] : [],
				...r ? [`Details: ${r}`] : [],
				...Dt.version ? [`Version: ${Dt.version}`] : []
			].join("\n");
			super(o, n.cause ? { cause: n.cause } : void 0), this.details = r, this.docsPath = i, this.metaMessages = n.metaMessages, this.name = n.name ?? this.name, this.shortMessage = t, this.version = wt;
		}
		walk(e) {
			return Et(this, e);
		}
	};
})), Ot, kt, At, jt, Mt, Nt, Pt, Ft, It, Lt, Rt, zt, Bt, Vt, Ht, Ut, Wt, Gt, Kt, qt, Jt, Yt, Xt, Zt, A = o((() => {
	Ct(), k(), Ot = class extends O {
		constructor({ docsPath: e }) {
			super("A constructor was not found on the ABI.\nMake sure you are using the correct ABI and that the constructor exists on it.", {
				docsPath: e,
				name: "AbiConstructorNotFoundError"
			});
		}
	}, kt = class extends O {
		constructor({ docsPath: e }) {
			super("Constructor arguments were provided (`args`), but a constructor parameters (`inputs`) were not found on the ABI.\nMake sure you are using the correct ABI, and that the `inputs` attribute on the constructor exists.", {
				docsPath: e,
				name: "AbiConstructorParamsNotFoundError"
			});
		}
	}, At = class extends O {
		data;
		params;
		size;
		constructor({ data: e, params: t, size: n }) {
			super([`Data size of ${n} bytes is too small for given parameters.`].join("\n"), {
				metaMessages: [`Params: (${xt(t, { includeName: !0 })})`, `Data:   ${e} (${n} bytes)`],
				name: "AbiDecodingDataSizeTooSmallError"
			}), this.data = e, this.params = t, this.size = n;
		}
	}, jt = class extends O {
		constructor({ cause: e } = {}) {
			super("Cannot decode zero data (\"0x\") with ABI parameters.", {
				name: "AbiDecodingZeroDataError",
				cause: e
			});
		}
	}, Mt = class extends O {
		constructor({ expectedLength: e, givenLength: t, type: n }) {
			super([
				`ABI encoding array length mismatch for type ${n}.`,
				`Expected length: ${e}`,
				`Given length: ${t}`
			].join("\n"), { name: "AbiEncodingArrayLengthMismatchError" });
		}
	}, Nt = class extends O {
		constructor({ expectedSize: e, value: t }) {
			super(`Size of bytes "${t}" (bytes${D(t)}) does not match expected size (bytes${e}).`, { name: "AbiEncodingBytesSizeMismatchError" });
		}
	}, Pt = class extends O {
		constructor({ expectedLength: e, givenLength: t }) {
			super([
				"ABI encoding params/values length mismatch.",
				`Expected length (params): ${e}`,
				`Given length (values): ${t}`
			].join("\n"), { name: "AbiEncodingLengthMismatchError" });
		}
	}, Ft = class extends O {
		constructor(e, { docsPath: t }) {
			super([
				`Arguments (\`args\`) were provided to "${e}", but "${e}" on the ABI does not contain any parameters (\`inputs\`).`,
				"Cannot encode error result without knowing what the parameter types are.",
				"Make sure you are using the correct ABI and that the inputs exist on it."
			].join("\n"), {
				docsPath: t,
				name: "AbiErrorInputsNotFoundError"
			});
		}
	}, It = class extends O {
		constructor(e, { docsPath: t } = {}) {
			super([`Error ${e ? `"${e}" ` : ""}not found on ABI.`, "Make sure you are using the correct ABI and that the error exists on it."].join("\n"), {
				docsPath: t,
				name: "AbiErrorNotFoundError"
			});
		}
	}, Lt = class extends O {
		signature;
		constructor(e, { docsPath: t, cause: n }) {
			super([
				`Encoded error signature "${e}" not found on ABI.`,
				"Make sure you are using the correct ABI and that the error exists on it.",
				`You can look up the decoded signature here: https://4byte.sourcify.dev/?q=${e}.`
			].join("\n"), {
				docsPath: t,
				name: "AbiErrorSignatureNotFoundError",
				cause: n
			}), this.signature = e;
		}
	}, Rt = class extends O {
		constructor({ docsPath: e }) {
			super("Cannot extract event signature from empty topics.", {
				docsPath: e,
				name: "AbiEventSignatureEmptyTopicsError"
			});
		}
	}, zt = class extends O {
		constructor(e, { docsPath: t }) {
			super([
				`Encoded event signature "${e}" not found on ABI.`,
				"Make sure you are using the correct ABI and that the event exists on it.",
				`You can look up the signature here: https://4byte.sourcify.dev/?q=${e}.`
			].join("\n"), {
				docsPath: t,
				name: "AbiEventSignatureNotFoundError"
			});
		}
	}, Bt = class extends O {
		constructor(e, { docsPath: t } = {}) {
			super([`Event ${e ? `"${e}" ` : ""}not found on ABI.`, "Make sure you are using the correct ABI and that the event exists on it."].join("\n"), {
				docsPath: t,
				name: "AbiEventNotFoundError"
			});
		}
	}, Vt = class extends O {
		constructor(e, { docsPath: t } = {}) {
			super([`Function ${e ? `"${e}" ` : ""}not found on ABI.`, "Make sure you are using the correct ABI and that the function exists on it."].join("\n"), {
				docsPath: t,
				name: "AbiFunctionNotFoundError"
			});
		}
	}, Ht = class extends O {
		constructor(e, { docsPath: t }) {
			super([
				`Function "${e}" does not contain any \`outputs\` on ABI.`,
				"Cannot decode function result without knowing what the parameter types are.",
				"Make sure you are using the correct ABI and that the function exists on it."
			].join("\n"), {
				docsPath: t,
				name: "AbiFunctionOutputsNotFoundError"
			});
		}
	}, Ut = class extends O {
		constructor(e, { docsPath: t }) {
			super([
				`Encoded function signature "${e}" not found on ABI.`,
				"Make sure you are using the correct ABI and that the function exists on it.",
				`You can look up the signature here: https://4byte.sourcify.dev/?q=${e}.`
			].join("\n"), {
				docsPath: t,
				name: "AbiFunctionSignatureNotFoundError"
			});
		}
	}, Wt = class extends O {
		constructor(e, t) {
			super("Found ambiguous types in overloaded ABI items.", {
				metaMessages: [
					`\`${e.type}\` in \`${bt(e.abiItem)}\`, and`,
					`\`${t.type}\` in \`${bt(t.abiItem)}\``,
					"",
					"These types encode differently and cannot be distinguished at runtime.",
					"Remove one of the ambiguous items in the ABI."
				],
				name: "AbiItemAmbiguityError"
			});
		}
	}, Gt = class extends O {
		constructor({ expectedSize: e, givenSize: t }) {
			super(`Expected bytes${e}, got bytes${t}.`, { name: "BytesSizeMismatchError" });
		}
	}, Kt = class extends O {
		abiItem;
		data;
		params;
		size;
		constructor({ abiItem: e, data: t, params: n, size: r }) {
			super([`Data size of ${r} bytes is too small for non-indexed event parameters.`].join("\n"), {
				metaMessages: [`Params: (${xt(n, { includeName: !0 })})`, `Data:   ${t} (${r} bytes)`],
				name: "DecodeLogDataMismatch"
			}), this.abiItem = e, this.data = t, this.params = n, this.size = r;
		}
	}, qt = class extends O {
		abiItem;
		constructor({ abiItem: e, param: t }) {
			super([`Expected a topic for indexed event parameter${t.name ? ` "${t.name}"` : ""} on event "${bt(e, { includeName: !0 })}".`].join("\n"), { name: "DecodeLogTopicsMismatch" }), this.abiItem = e;
		}
	}, Jt = class extends O {
		constructor(e, { docsPath: t }) {
			super([`Type "${e}" is not a valid encoding type.`, "Please provide a valid ABI type."].join("\n"), {
				docsPath: t,
				name: "InvalidAbiEncodingTypeError"
			});
		}
	}, Yt = class extends O {
		constructor(e, { docsPath: t }) {
			super([`Type "${e}" is not a valid decoding type.`, "Please provide a valid ABI type."].join("\n"), {
				docsPath: t,
				name: "InvalidAbiDecodingTypeError"
			});
		}
	}, Xt = class extends O {
		constructor(e) {
			super([`Value "${e}" is not a valid array.`].join("\n"), { name: "InvalidArrayError" });
		}
	}, Zt = class extends O {
		constructor(e) {
			super([`"${e}" is not a valid definition type.`, "Valid types: \"function\", \"event\", \"error\""].join("\n"), { name: "InvalidDefinitionTypeError" });
		}
	};
}));
// node_modules/viem/_esm/errors/log.js
k();
var Qt = class extends O {
	constructor(e) {
		super(`Filter type "${e}" is not supported.`, { name: "FilterTypeNotSupportedError" });
	}
};
// node_modules/viem/_esm/utils/data/isHex.js
function $t(e, { even: t = !1, strict: n = !0 } = {}) {
	return !e || typeof e != "string" || t && e.length % 2 != 0 ? !1 : n ? /^0x[0-9a-fA-F]*$/.test(e) : e.startsWith("0x");
}
var en, tn, nn, rn = o((() => {
	k(), en = class extends O {
		constructor({ offset: e, position: t, size: n }) {
			super(`Slice ${t === "start" ? "starting" : "ending"} at offset "${e}" is out-of-bounds (size: ${n}).`, { name: "SliceOffsetOutOfBoundsError" });
		}
	}, tn = class extends O {
		constructor({ size: e, targetSize: t, type: n }) {
			super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} size (${e}) exceeds padding size (${t}).`, { name: "SizeExceedsPaddingSizeError" });
		}
	}, nn = class extends O {
		constructor({ size: e, targetSize: t, type: n }) {
			super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} is expected to be ${t} ${n} long, but is ${e} ${n} long.`, { name: "InvalidBytesLengthError" });
		}
	};
}));
// node_modules/viem/_esm/utils/data/pad.js
function an(e, { dir: t, size: n = 32 } = {}) {
	return typeof e == "string" ? on(e, {
		dir: t,
		size: n
	}) : sn(e, {
		dir: t,
		size: n
	});
}
function on(e, { dir: t, size: n = 32 } = {}) {
	if (n === null) return e;
	let r = e.startsWith("0x") ? e.slice(2) : e.replace("0x", "");
	if (r.length > n * 2) throw new tn({
		size: Math.ceil(r.length / 2),
		targetSize: n,
		type: "hex"
	});
	return `0x${r[t === "right" ? "padEnd" : "padStart"](n * 2, "0")}`;
}
function sn(e, { dir: t, size: n = 32 } = {}) {
	if (n === null) return e;
	if (e.length > n) throw new tn({
		size: e.length,
		targetSize: n,
		type: "bytes"
	});
	let r = new Uint8Array(n);
	if (Number.isSafeInteger(n)) return e.length > 0 && r.set(e, t === "right" ? 0 : n - e.length), r;
	for (let i = 0; i < n; i++) {
		let a = t === "right";
		r[a ? i : n - i - 1] = e[a ? i : e.length - i - 1];
	}
	return r;
}
var cn = o((() => {
	rn();
})), ln, un, dn, fn, pn = o((() => {
	k(), ln = class extends O {
		constructor({ max: e, min: t, signed: n, size: r, value: i }) {
			super(`Number "${i}" is not in safe ${r ? `${r * 8}-bit ${n ? "signed" : "unsigned"} ` : ""}integer range ${e ? `(${t} to ${e})` : `(above ${t})`}`, { name: "IntegerOutOfRangeError" });
		}
	}, un = class extends O {
		constructor(e) {
			super(`Bytes value "${e}" is not a valid boolean. The bytes array must contain a single byte of either a 0 or 1 value.`, { name: "InvalidBytesBooleanError" });
		}
	}, dn = class extends O {
		constructor(e) {
			super(`Hex value "${e}" is not a valid boolean. The hex value must be "0x0" (false) or "0x1" (true).`, { name: "InvalidHexBooleanError" });
		}
	}, fn = class extends O {
		constructor({ givenSize: e, maxSize: t }) {
			super(`Size cannot exceed ${t} bytes. Given size: ${e} bytes.`, { name: "SizeOverflowError" });
		}
	};
}));
// node_modules/viem/_esm/utils/data/trim.js
function mn(e, { dir: t = "left" } = {}) {
	if (typeof e == "string") {
		let n = e.startsWith("0x") ? e.slice(2) : e.replace("0x", ""), r = 0;
		if (t === "left") {
			for (; r < n.length - 1 && n.charCodeAt(r) === 48;) r++;
			n = n.slice(r);
		} else {
			for (; r < n.length - 2 && n.charCodeAt(n.length - r - 1) === 48 && n.charCodeAt(n.length - r - 2) === 48;) r += 2;
			n = n.slice(0, n.length - r);
		}
		return n.length === 1 && t === "right" && (n = `${n}0`), `0x${n.length % 2 == 1 ? `0${n}` : n}`;
	}
	let n = e, r = 0;
	if (t === "left") {
		for (; r < n.length - 1 && n[r] === 0;) r++;
		return n.slice(r);
	}
	for (; r < n.length - 1 && n[n.length - r - 1] === 0;) r++;
	return n.slice(0, n.length - r);
}
// node_modules/viem/_esm/utils/encoding/fromHex.js
function hn(e, { size: t }) {
	if (D(e) > t) throw new fn({
		givenSize: D(e),
		maxSize: t
	});
}
function gn(e, t = {}) {
	let { signed: n } = t;
	t.size && hn(e, { size: t.size });
	let r = BigInt(e);
	if (!n) return r;
	let i = Math.ceil((e.length - 2) / 2);
	return r <= (1n << BigInt(i) * 8n - 1n) - 1n ? r : typeof e == "string" && e.startsWith("0x") ? BigInt.asIntN(i * 8, r) : r - BigInt(`0x${"f".padStart(i * 2, "f")}`) - 1n;
}
function _n(e, t = {}) {
	let n = e;
	if (t.size && (hn(n, { size: t.size }), n = mn(n)), mn(n) === "0x00") return !1;
	if (mn(n) === "0x01") return !0;
	throw new dn(n);
}
function vn(e, t = {}) {
	let { signed: n, size: r } = t;
	if (!n && !r && typeof e == "string" && e.startsWith("0x")) {
		let t = Number(e);
		if (Number.isSafeInteger(t)) return t;
	}
	let i = gn(e, t), a = Number(i);
	if (!Number.isSafeInteger(a)) throw new ln({
		max: `${2 ** 53 - 1}`,
		min: `${-(2 ** 53 - 1)}`,
		signed: n,
		size: r,
		value: `${i}n`
	});
	return a;
}
var yn = o((() => {
	pn();
}));
// node_modules/viem/_esm/utils/encoding/toHex.js
function bn(e, t = {}) {
	return typeof e == "number" || typeof e == "bigint" ? M(e, t) : typeof e == "string" ? Sn(e, t) : typeof e == "boolean" ? xn(e, t) : j(e, t);
}
function xn(e, t = {}) {
	let n = `0x${Number(e)}`;
	return typeof t.size == "number" ? (hn(n, { size: t.size }), an(n, { size: t.size })) : n;
}
function j(e, t = {}) {
	let n = "";
	if (wn && e instanceof Uint8Array && e.length > 0) n = wn.call(e);
	else for (let t = 0; t < e.length; t++) n += Cn[e[t]];
	let r = `0x${n}`;
	return typeof t.size == "number" ? (hn(r, { size: t.size }), an(r, {
		dir: "right",
		size: t.size
	})) : r;
}
function M(e, t = {}) {
	let { signed: n, size: r } = t;
	if (!n && (typeof e == "bigint" ? e >= 0n : Number.isSafeInteger(e) && e >= 0)) {
		let t = e.toString(16);
		if (!r) return `0x${t}`;
		if (Number.isSafeInteger(r) && r > 0 && t.length <= r * 2) return `0x${t.padStart(r * 2, "0")}`;
	}
	let i = BigInt(e), a;
	r ? a = n ? (1n << BigInt(r) * 8n - 1n) - 1n : 2n ** (BigInt(r) * 8n) - 1n : typeof e == "number" && (a = BigInt(2 ** 53 - 1));
	let o = typeof a == "bigint" && n ? -a - 1n : 0;
	if (a && i > a || i < o) {
		let t = typeof e == "bigint" ? "n" : "";
		throw new ln({
			max: a ? `${a}${t}` : void 0,
			min: `${o}${t}`,
			signed: n,
			size: r,
			value: `${e}${t}`
		});
	}
	let s = `0x${(n && i < 0 ? (1n << BigInt(r * 8)) + BigInt(i) : i).toString(16)}`;
	return r ? an(s, { size: r }) : s;
}
function Sn(e, t = {}) {
	return j(jn(e), t);
}
var Cn, wn, N = o((() => {
	pn(), cn(), yn(), P(), Cn = /*#__PURE__*/ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0")), wn = Uint8Array.prototype.toHex;
}));
// node_modules/viem/_esm/utils/encoding/toBytes.js
function Tn(e, t = {}) {
	if (typeof e == "number" || typeof e == "bigint") return An(e, t);
	if (typeof e == "boolean") return En(e, t);
	if (!t.size && typeof e == "string" && e.startsWith("0x")) {
		let t = Dn(e);
		if (t) return t;
	}
	return $t(e) ? kn(e, t) : jn(e, t);
}
function En(e, t = {}) {
	let n = /* @__PURE__ */ new Uint8Array(1);
	return n[0] = Number(e), typeof t.size == "number" ? (hn(n, { size: t.size }), an(n, { size: t.size })) : n;
}
function Dn(e, t) {
	let n = e.length & 1, r = e.length - 1 >> 1, i = new Uint8Array(t || r), a = 0, o = 2;
	if (n) {
		let t = e.charCodeAt(o++), n = t < 128 ? Nn[t] : -1;
		if (n < 0) return;
		i[a++] = n;
	}
	for (; a < r; a++) {
		let t = e.charCodeAt(o++), n = e.charCodeAt(o++), r = t < 128 ? Nn[t] : -1, s = n < 128 ? Nn[n] : -1;
		if ((r | s) < 0) return;
		i[a] = r << 4 | s;
	}
	return i;
}
function On(e) {
	if (e >= Pn.zero && e <= Pn.nine) return e - Pn.zero;
	if (e >= Pn.A && e <= Pn.F) return e - (Pn.A - 10);
	if (e >= Pn.a && e <= Pn.f) return e - (Pn.a - 10);
}
function kn(e, t = {}) {
	let n = t.size;
	if (typeof e == "string" && e.length >= 2 && (!n || Number.isSafeInteger(n) && n > 0)) {
		n && hn(e, { size: n });
		let t = Dn(e, n);
		if (t) return t;
	}
	let r = e.slice(2);
	r.length % 2 && (r = `0${r}`), t.size && (hn(e, { size: t.size }), r = r.padEnd(t.size * 2, "0"));
	let i = r.length / 2, a = new Uint8Array(i);
	for (let e = 0, t = 0; e < i; e++) {
		let n = On(r.charCodeAt(t++)), i = On(r.charCodeAt(t++));
		if (n === void 0 || i === void 0) throw new O(`Invalid byte sequence ("${r[t - 2]}${r[t - 1]}" in "${r}").`);
		a[e] = n * 16 + i;
	}
	return a;
}
function An(e, t) {
	return kn(M(e, t));
}
function jn(e, t = {}) {
	let n = (() => {
		if (typeof e == "string" && e.length <= 64) {
			let t = new Uint8Array(e.length), n = 0;
			for (; n < e.length; n++) {
				let r = e.charCodeAt(n);
				if (r > 127) break;
				t[n] = r;
			}
			if (n === e.length) return t;
		}
		return Mn.encode(e);
	})();
	return typeof t.size == "number" ? (hn(n, { size: t.size }), an(n, {
		dir: "right",
		size: t.size
	})) : n;
}
var Mn, Nn, Pn, P = o((() => {
	k(), cn(), yn(), N(), Mn = /*#__PURE__*/ new TextEncoder(), Nn = /*#__PURE__*/ (() => {
		let e = (/* @__PURE__ */ new Int8Array(128)).fill(-1);
		for (let t = 0; t < 10; t++) e[48 + t] = t;
		for (let t = 0; t < 6; t++) e[65 + t] = e[97 + t] = 10 + t;
		return e;
	})(), Pn = {
		zero: 48,
		nine: 57,
		A: 65,
		F: 70,
		a: 97,
		f: 102
	};
}));
// node_modules/@noble/hashes/esm/_u64.js
function Fn(e, t = !1) {
	return t ? {
		h: Number(e & Ln),
		l: Number(e >> Rn & Ln)
	} : {
		h: Number(e >> Rn & Ln) | 0,
		l: Number(e & Ln) | 0
	};
}
function In(e, t = !1) {
	let n = e.length, r = new Uint32Array(n), i = new Uint32Array(n);
	for (let a = 0; a < n; a++) {
		let { h: n, l: o } = Fn(e[a], t);
		[r[a], i[a]] = [n, o];
	}
	return [r, i];
}
var Ln, Rn, zn, Bn, Vn, Hn, Un = o((() => {
	Ln = /* @__PURE__ */ BigInt(2 ** 32 - 1), Rn = /* @__PURE__ */ BigInt(32), zn = (e, t, n) => e << n | t >>> 32 - n, Bn = (e, t, n) => t << n | e >>> 32 - n, Vn = (e, t, n) => t << n - 32 | e >>> 64 - n, Hn = (e, t, n) => e << n - 32 | t >>> 64 - n;
})), Wn, Gn = o((() => {
	Wn = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
}));
// node_modules/@noble/hashes/esm/utils.js
function Kn(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function qn(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("positive integer expected, got " + e);
}
function Jn(e, ...t) {
	if (!Kn(e)) throw Error("Uint8Array expected");
	if (t.length > 0 && !t.includes(e.length)) throw Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Yn(e) {
	if (typeof e != "function" || typeof e.create != "function") throw Error("Hash should be wrapped by utils.createHasher");
	qn(e.outputLen), qn(e.blockLen);
}
function Xn(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function Zn(e, t) {
	Jn(e);
	let n = t.outputLen;
	if (e.length < n) throw Error("digestInto() expects output buffer of length at least " + n);
}
function Qn(e) {
	return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function $n(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function er(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function tr(e, t) {
	return e << 32 - t | e >>> t;
}
function nr(e) {
	return e << 24 & 0xff000000 | e << 8 & 0xff0000 | e >>> 8 & 65280 | e >>> 24 & 255;
}
function rr(e) {
	for (let t = 0; t < e.length; t++) e[t] = nr(e[t]);
	return e;
}
function ir(e) {
	if (typeof e != "string") throw Error("string expected");
	return new Uint8Array(new TextEncoder().encode(e));
}
function ar(e) {
	return typeof e == "string" && (e = ir(e)), Jn(e), e;
}
function or(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		Jn(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function sr(e) {
	let t = (t) => e().update(ar(t)).digest(), n = e();
	return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function cr(e = 32) {
	if (Wn && typeof Wn.getRandomValues == "function") return Wn.getRandomValues(new Uint8Array(e));
	if (Wn && typeof Wn.randomBytes == "function") return Uint8Array.from(Wn.randomBytes(e));
	throw Error("crypto.getRandomValues must be defined");
}
var lr, ur, dr, fr = o((() => {
	Gn(), lr = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, ur = lr ? (e) => e : rr, dr = class {};
}));
// node_modules/@noble/hashes/esm/sha3.js
function pr(e, t = 24) {
	let n = /* @__PURE__ */ new Uint32Array(10);
	for (let r = 24 - t; r < 24; r++) {
		for (let t = 0; t < 10; t++) n[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
		for (let t = 0; t < 10; t += 2) {
			let r = (t + 8) % 10, i = (t + 2) % 10, a = n[i], o = n[i + 1], s = Er(a, o, 1) ^ n[r], c = Dr(a, o, 1) ^ n[r + 1];
			for (let n = 0; n < 50; n += 10) e[t + n] ^= s, e[t + n + 1] ^= c;
		}
		let t = e[2], i = e[3];
		for (let n = 0; n < 24; n++) {
			let r = xr[n], a = Er(t, i, r), o = Dr(t, i, r), s = br[n];
			t = e[s], i = e[s + 1], e[s] = a, e[s + 1] = o;
		}
		for (let t = 0; t < 50; t += 10) {
			for (let r = 0; r < 10; r++) n[r] = e[t + r];
			for (let r = 0; r < 10; r++) e[t + r] ^= ~n[(r + 2) % 10] & n[(r + 4) % 10];
		}
		e[0] ^= wr[r], e[1] ^= Tr[r];
	}
	$n(n);
}
var mr, hr, gr, _r, vr, yr, br, xr, Sr, Cr, wr, Tr, Er, Dr, Or, kr, Ar, jr = o((() => {
	Un(), fr(), mr = BigInt(0), hr = BigInt(1), gr = BigInt(2), _r = BigInt(7), vr = BigInt(256), yr = BigInt(113), br = [], xr = [], Sr = [];
	for (let e = 0, t = hr, n = 1, r = 0; e < 24; e++) {
		[n, r] = [r, (2 * n + 3 * r) % 5], br.push(2 * (5 * r + n)), xr.push((e + 1) * (e + 2) / 2 % 64);
		let i = mr;
		for (let e = 0; e < 7; e++) t = (t << hr ^ (t >> _r) * yr) % vr, t & gr && (i ^= hr << (hr << /* @__PURE__ */ BigInt(e)) - hr);
		Sr.push(i);
	}
	Cr = In(Sr, !0), wr = Cr[0], Tr = Cr[1], Er = (e, t, n) => n > 32 ? Vn(e, t, n) : zn(e, t, n), Dr = (e, t, n) => n > 32 ? Hn(e, t, n) : Bn(e, t, n), Or = class e extends dr {
		constructor(e, t, n, r = !1, i = 24) {
			if (super(), this.pos = 0, this.posOut = 0, this.finished = !1, this.destroyed = !1, this.enableXOF = !1, this.blockLen = e, this.suffix = t, this.outputLen = n, this.enableXOF = r, this.rounds = i, qn(n), !(0 < e && e < 200)) throw Error("only keccak-f1600 function is supported");
			this.state = /* @__PURE__ */ new Uint8Array(200), this.state32 = Qn(this.state);
		}
		clone() {
			return this._cloneInto();
		}
		keccak() {
			ur(this.state32), pr(this.state32, this.rounds), ur(this.state32), this.posOut = 0, this.pos = 0;
		}
		update(e) {
			Xn(this), e = ar(e), Jn(e);
			let { blockLen: t, state: n } = this, r = e.length;
			for (let i = 0; i < r;) {
				let a = Math.min(t - this.pos, r - i);
				for (let t = 0; t < a; t++) n[this.pos++] ^= e[i++];
				this.pos === t && this.keccak();
			}
			return this;
		}
		finish() {
			if (this.finished) return;
			this.finished = !0;
			let { state: e, suffix: t, pos: n, blockLen: r } = this;
			e[n] ^= t, t & 128 && n === r - 1 && this.keccak(), e[r - 1] ^= 128, this.keccak();
		}
		writeInto(e) {
			Xn(this, !1), Jn(e), this.finish();
			let t = this.state, { blockLen: n } = this;
			for (let r = 0, i = e.length; r < i;) {
				this.posOut >= n && this.keccak();
				let a = Math.min(n - this.posOut, i - r);
				e.set(t.subarray(this.posOut, this.posOut + a), r), this.posOut += a, r += a;
			}
			return e;
		}
		xofInto(e) {
			if (!this.enableXOF) throw Error("XOF is not possible for this instance");
			return this.writeInto(e);
		}
		xof(e) {
			return qn(e), this.xofInto(new Uint8Array(e));
		}
		digestInto(e) {
			if (Zn(e, this), this.finished) throw Error("digest() was already called");
			return this.writeInto(e), this.destroy(), e;
		}
		digest() {
			return this.digestInto(new Uint8Array(this.outputLen));
		}
		destroy() {
			this.destroyed = !0, $n(this.state);
		}
		_cloneInto(t) {
			let { blockLen: n, suffix: r, outputLen: i, rounds: a, enableXOF: o } = this;
			return t ||= new e(n, r, i, o, a), t.state32.set(this.state32), t.pos = this.pos, t.posOut = this.posOut, t.finished = this.finished, t.rounds = a, t.suffix = r, t.outputLen = i, t.enableXOF = o, t.destroyed = this.destroyed, t;
		}
	}, kr = (e, t, n) => sr(() => new Or(t, e, n)), Ar = /* @__PURE__ */ kr(1, 136, 32);
}));
// node_modules/viem/_esm/utils/hash/keccak256.js
function F(e, t) {
	let n = t || "hex", r = Ar($t(e, { strict: !1 }) ? Tn(e) : e);
	return n === "bytes" ? r : bn(r);
}
var Mr = o((() => {
	jr(), P(), N();
})), Nr, Pr = o((() => {
	Nr = class extends Map {
		maxSize;
		constructor(e) {
			super(), this.maxSize = e;
		}
		get(e) {
			let t = super.get(e);
			return super.has(e) && (super.delete(e), super.set(e, t)), t;
		}
		set(e, t) {
			if (super.has(e) && super.delete(e), super.set(e, t), this.maxSize && this.size > this.maxSize) {
				let e = super.keys().next().value;
				e !== void 0 && super.delete(e);
			}
			return this;
		}
	};
}));
// node_modules/viem/_esm/utils/hash/hashSignature.js
function Fr(e) {
	return Ir(e);
}
var Ir, Lr = o((() => {
	P(), Mr(), Ir = (e) => F(Tn(e));
}));
// node_modules/viem/_esm/utils/hash/normalizeSignature.js
function Rr(e) {
	let t = !0, n = "", r = 0, i = "", a = !1;
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		if ((s === "(" || s === ")" || s === ",") && (t = !0), s === "(" && r++, s === ")" && r--, t) {
			if (r === 0) {
				if (s === " " && (i === "event" || i === "function" || i === "error" || i === "")) i = "";
				else if (i += s, s === ")") {
					a = !0;
					break;
				}
			} else s === " " ? !n.endsWith(",") && !n.endsWith("(") && (n = "", t = !1) : (i += s, n += s);
		}
	}
	if (!a) throw new O("Unable to normalize signature.");
	return i;
}
var zr = o((() => {
	k();
})), Br, Vr = o((() => {
	yt(), zr(), Br = (e) => Rr(typeof e == "string" ? e : T(e));
}));
// node_modules/viem/_esm/utils/hash/toSignatureHash.js
function Hr(e) {
	let t = typeof e == "string" ? e : T(e), n = Ur.get(t);
	if (n) return n;
	let r = Fr(Br(t));
	return Ur.set(t, r), r;
}
var Ur, Wr = o((() => {
	yt(), Pr(), Lr(), Vr(), Ur = /*#__PURE__*/ new Nr(8192);
})), Gr, Kr = o((() => {
	Wr(), Gr = Hr;
})), qr, Jr = o((() => {
	k(), qr = class extends O {
		constructor({ address: e }) {
			super(`Address "${e}" is invalid.`, {
				metaMessages: ["- Address must be a hex value of 20 bytes (40 hex characters).", "- Address must match its checksum counterpart."],
				name: "InvalidAddressError"
			});
		}
	};
}));
// node_modules/viem/_esm/utils/address/getAddress.js
function Yr(e, t) {
	let n = e.toLowerCase(), r = `${n}.${t}`, i = Xr.get(r);
	if (i) return i;
	let a = t ? `${t}${n}` : n.substring(2), o = F(jn(a), "bytes"), s = (t ? a.substring(`${t}0x`.length) : a).split("");
	for (let e = 0; e < 40; e += 2) o[e >> 1] >> 4 >= 8 && s[e] && (s[e] = s[e].toUpperCase()), (o[e >> 1] & 15) >= 8 && s[e + 1] && (s[e + 1] = s[e + 1].toUpperCase());
	let c = `0x${s.join("")}`;
	return Xr.set(r, c), c;
}
function I(e, t) {
	if (!L(e, { strict: !1 })) throw new qr({ address: e });
	return Yr(e, t);
}
var Xr, Zr = o((() => {
	Jr(), P(), Mr(), Pr(), ei(), Xr = /*#__PURE__*/ new Nr(8192);
}));
// node_modules/viem/_esm/utils/address/isAddress.js
function L(e, t) {
	let { strict: n = !0 } = t ?? {};
	if (!Qr.test(e)) return !1;
	if (!n || e.toLowerCase() === e) return !0;
	let r = $r.get(e);
	return r === void 0 && (r = Yr(e) === e, $r.set(e, r)), r;
}
var Qr, $r, ei = o((() => {
	Pr(), Zr(), Qr = /^0x[a-fA-F0-9]{40}$/, $r = /*#__PURE__*/ new Nr(8192);
}));
// node_modules/viem/_esm/utils/data/concat.js
function ti(e) {
	return typeof e[0] == "string" ? ri(e) : ni(e);
}
function ni(e) {
	let t = 0;
	for (let n of e) t += n.length;
	let n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.length;
	return n;
}
function ri(e) {
	let t = "";
	for (let n of e) t += n.startsWith("0x") ? n.slice(2) : n.replace("0x", "");
	return `0x${t}`;
}
var ii, ai, oi = o((() => {
	ii = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/, ai = /^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;
}));
// node_modules/viem/_esm/utils/abi/encodeAbiParameters.js
function si(e, t) {
	if (e.length !== t.length) throw new Pt({
		expectedLength: e.length,
		givenLength: t.length
	});
	let n = Array(e.length), r = Array(e.length);
	for (let i = 0; i < e.length; i++) n[i] = ci(e[i]), r[i] = li(n[i], t[i]);
	return ["0x", fi(n, r)].join("");
}
function ci(e) {
	let t = {
		child: void 0,
		components: void 0,
		dynamic: !1,
		kind: "other",
		length: null,
		max: 0n,
		min: 0n,
		param: e,
		signed: !1,
		size: 0
	};
	if (typeof e != "object" || !e) return t;
	let { type: n } = e;
	if (typeof n != "string") return t;
	let r = hi(n);
	if (r) {
		let [n, i] = r, a = ci({
			...e,
			type: i
		});
		return t.kind = "array", t.length = n, t.child = a, t.dynamic = n === null || a.dynamic, t;
	}
	if (n === "tuple") {
		let { components: n } = e;
		return n == null || (t.kind = "tuple", t.components = Array.from({ length: n.length }, (e, t) => ci(n[t])), t.dynamic = t.components.some(({ dynamic: e }) => e)), t;
	}
	if (n === "address") t.kind = "address";
	else if (n === "bool") t.kind = "bool";
	else if (n.startsWith("uint") || n.startsWith("int")) {
		let e = n.startsWith("int"), [, , r = "256"] = ai.exec(n) ?? [], i = e ? `i${r}` : r, a = vi.get(i);
		if (!a) {
			let t = 2n ** (BigInt(r) - (e ? 1n : 0n)) - 1n;
			a = [e ? -t - 1n : 0n, t], vi.set(i, a);
		}
		t.kind = "number", t.signed = e, t.size = Number(r), t.min = a[0], t.max = a[1];
	} else n.startsWith("bytes") ? (t.kind = "bytes", t.size = ii.test(n) ? Number(n.slice(5)) : -1, t.dynamic = !n.split("bytes")[1]) : n === "string" && (t.kind = "string", t.dynamic = !0);
	return t;
}
function li(e, t) {
	let { kind: n, param: r } = e;
	if (n === "array") return ui(e, t);
	if (n === "tuple") return di(e, t);
	if (n === "address") {
		if (!L(t)) throw new qr({ address: t });
		return `000000000000000000000000${t.toLowerCase().slice(2)}`;
	}
	if (n === "bool") {
		if (typeof t != "boolean") throw new O(`Invalid boolean value: "${t}" (type: ${typeof t}). Expected: \`true\` or \`false\`.`);
		return t ? `${_i.slice(1)}1` : _i;
	}
	if (n === "bytes") {
		let { size: n } = e;
		if (typeof t == "string" && t.length % 2 == 0 && t.startsWith("0x") && t.indexOf("0x", 2) === -1) {
			let e = t.slice(2), r = e.length / 2;
			if (n === 0) return pi(r) + e.padEnd(Math.ceil(r / 32) * 64, "0");
			if (r === n) return e.padEnd(64, "0");
		}
		return mi(t, { param: r }).encoded.slice(2);
	}
	if (n === "number") {
		let { max: n, min: r, signed: i, size: a } = e;
		if (t > n || t < r) throw new ln({
			max: n.toString(),
			min: r.toString(),
			signed: i,
			size: a / 8,
			value: t.toString()
		});
		if (typeof t != "bigint" && !(typeof t == "number" && Number.isSafeInteger(t))) return M(t, {
			size: 32,
			signed: i
		}).slice(2);
		let o = (t < 0 ? (1n << 256n) + BigInt(t) : t).toString(16);
		return _i.slice(o.length) + o;
	}
	if (n === "string") {
		let e = Sn(t).slice(2), n = e.length % 64;
		return pi(e.length / 2) + e + (n ? _i.slice(n) : "");
	}
	let i = r.type;
	throw hi(i), i === "tuple" && r.components.length, new Jt(i, { docsPath: "/docs/contract/encodeAbiParameters" });
}
function ui(e, t) {
	let { length: n } = e, r = e.child;
	if (!Array.isArray(t)) throw new Xt(t);
	if (n !== null && t.length !== n) throw new Mt({
		expectedLength: n,
		givenLength: t.length,
		type: `${r.param.type}[${n}]`
	});
	let i = t.length === 0 ? gi(r.param) : r.dynamic, a = "";
	if (i) {
		let e = "", n = t.length * 32;
		for (let i = 0; i < t.length; i++) {
			let o = li(r, t[i]);
			e += pi(n), a += o, n += Math.ceil(o.length / 2);
		}
		a = e + a;
	} else for (let e = 0; e < t.length; e++) a += li(r, t[e]);
	return n === null ? pi(t.length) + a : a;
}
function di(e, t) {
	let n = e.components, r = Array.isArray(t), i = Array(n.length);
	for (let e = 0; e < n.length; e++) {
		let a = n[e];
		i[e] = li(a, t[r ? e : a.param.name]);
	}
	if (e.dynamic) return fi(n, i);
	let a = "";
	for (let e = 0; e < i.length; e++) a += i[e];
	return a;
}
function fi(e, t) {
	let n = 0;
	for (let r = 0; r < t.length; r++) n += e[r].dynamic ? 32 : Math.ceil(t[r].length / 2);
	let r = "", i = "";
	for (let a = 0; a < t.length; a++) {
		let o = t[a];
		e[a].dynamic ? (r += pi(n), i += o, n += Math.ceil(o.length / 2)) : r += o;
	}
	return r + i;
}
function pi(e) {
	let t = e.toString(16);
	return _i.slice(t.length) + t;
}
function mi(e, { param: t }) {
	let [, n] = t.type.split("bytes"), r = e.length % 2 ? `0x0${e.slice(2)}` : e, i = D(r);
	if (!n) {
		let e = r;
		return i % 32 != 0 && (e = on(e, {
			dir: "right",
			size: Math.ceil(i / 32) * 32
		})), {
			dynamic: !0,
			encoded: ri([on(M(i, { size: 32 })), e])
		};
	}
	if (i !== Number.parseInt(n, 10)) throw new Nt({
		expectedSize: Number.parseInt(n, 10),
		value: e
	});
	return {
		dynamic: !1,
		encoded: on(r, { dir: "right" })
	};
}
function hi(e) {
	let t = e.match(/^(.*)\[(\d+)?\]$/);
	return t ? [t[2] ? Number(t[2]) : null, t[1]] : void 0;
}
function gi(e) {
	let { type: t } = e;
	if (t === "string" || t === "bytes" || t.endsWith("[]")) return !0;
	if (t === "tuple") return e.components.some(gi);
	let n = hi(t);
	return n ? gi({
		...e,
		type: n[1]
	}) : !1;
}
var _i, vi, yi = o((() => {
	A(), Jr(), k(), pn(), ei(), cn(), N(), oi(), _i = "0".repeat(64), vi = /* @__PURE__ */ new Map();
}));
// node_modules/viem/_esm/utils/data/slice.js
function bi(e, t, n, { strict: r } = {}) {
	return $t(e, { strict: !1 }) ? wi(e, t, n, { strict: r }) : Ci(e, t, n, { strict: r });
}
function xi(e, t) {
	if (typeof t == "number" && t > 0 && t > D(e) - 1) throw new en({
		offset: t,
		position: "start",
		size: D(e)
	});
}
function Si(e, t, n) {
	if (typeof t == "number" && typeof n == "number" && D(e) !== n - t) throw new en({
		offset: n,
		position: "end",
		size: D(e)
	});
}
function Ci(e, t, n, { strict: r } = {}) {
	xi(e, t);
	let i = e.slice(t, n);
	return r && Si(i, t, n), i;
}
function wi(e, t, n, { strict: r } = {}) {
	xi(e, t);
	let i = `0x${(e.startsWith("0x") ? e.slice(2) : e.replace("0x", "")).slice((t ?? 0) * 2, (n ?? e.length) * 2)}`;
	return r && Si(i, t, n), i;
}
var Ti = o((() => {
	rn();
})), Ei, Di = o((() => {
	Ti(), Wr(), Ei = (e) => bi(Hr(e), 0, 4);
}));
// node_modules/viem/_esm/utils/abi/getAbiItem.js
function Oi(e) {
	let { abi: t, args: n = [], name: r } = e, i = $t(r, { strict: !1 }), a = t.filter((e) => i ? e.type === "function" ? Ei(e) === r : e.type === "event" && Gr(e) === r : "name" in e && e.name === r);
	if (a.length === 0) return;
	if (a.length === 1) return a[0];
	let o;
	for (let e of a) if ("inputs" in e) {
		if (!n || n.length === 0) {
			if (!e.inputs || e.inputs.length === 0) return e;
		} else if (e.inputs && e.inputs.length !== 0 && e.inputs.length === n.length && n.every((t, n) => {
			let r = "inputs" in e && e.inputs[n];
			return r ? ki(t, r) : !1;
		})) {
			if (o && "inputs" in o && o.inputs) {
				let t = Ai(e.inputs, o.inputs, n);
				if (t) throw new Wt({
					abiItem: e,
					type: t[0]
				}, {
					abiItem: o,
					type: t[1]
				});
			}
			o = e;
		}
	}
	return o || a[0];
}
function ki(e, t) {
	let n = typeof e, r = t.type;
	switch (r) {
		case "address": return L(e, { strict: !1 });
		case "bool": return n === "boolean";
		case "function":
		case "string": return n === "string";
		default: {
			if (r === "tuple" && "components" in t) return Object.values(t.components).every((t, r) => n === "object" && ki(ji(e, t, r), t));
			if (/^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/.test(r)) {
				if (typeof e != "bigint" && typeof e != "number" || typeof e == "number" && !Number.isInteger(e)) return !1;
				let t = r.startsWith("int"), n = Number.parseInt(r.replace(/^u?int/, "") || "256", 10), i = 2n ** (BigInt(n) - (t ? 1n : 0n)) - 1n;
				return e >= (t ? -i - 1n : 0n) && e <= i;
			}
			if (/^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/.test(r)) {
				if (typeof e != "string" && !(e instanceof Uint8Array)) return !1;
				let t = r.slice(5);
				return t ? typeof e == "string" && !$t(e) ? !1 : D(e) === Number.parseInt(t, 10) : e instanceof Uint8Array || $t(e);
			}
			let i = hi(r);
			if (i) {
				let [n, r] = i;
				return Array.isArray(e) && (n === null || e.length === n) && e.every((e) => ki(e, {
					...t,
					type: r
				}));
			}
			return !1;
		}
	}
}
function Ai(e, t, n) {
	for (let r in e) {
		let i = e[r], a = t[r];
		if (!a) continue;
		if (i.type === "tuple" && a.type === "tuple" && "components" in i && "components" in a) {
			let e = n[r], t = Ai(i.components, a.components, i.components.map((t, n) => ji(e, t, n)));
			if (t) return t;
			continue;
		}
		let o = hi(i.type), s = hi(a.type);
		if (o && s) {
			let e = Ai([{
				...i,
				type: o[1]
			}], [{
				...a,
				type: s[1]
			}], [n[r]?.[0]]);
			if (e) return e;
			if (o[1] === s[1] && i.type !== a.type) return [i.type, a.type];
			continue;
		}
		let c = [i.type, a.type], l = n[r];
		if (c.includes("address") && (c.includes("string") || c.includes("bytes")) ? l === void 0 || L(l, { strict: !1 }) : i.type !== a.type) return c;
	}
}
function ji(e, t, n) {
	return Array.isArray(e) ? e[n] : e?.[t.name];
}
var Mi = o((() => {
	A(), ei(), Kr(), Di(), yi();
}));
A(), P(), Mr(), Kr(), yi(), Ct(), Mi();
var Ni = "/docs/contract/encodeEventTopics";
function Pi(e) {
	let { abi: t, eventName: n, args: r } = e, i = t[0];
	if (n) {
		let e = Oi({
			abi: t,
			name: n
		});
		if (!e) throw new Bt(n, { docsPath: Ni });
		i = e;
	}
	if (i.type !== "event") throw new Bt(void 0, { docsPath: Ni });
	let a = [];
	if (r && "inputs" in i) {
		let e = i.inputs?.filter((e) => "indexed" in e && e.indexed), t = Array.isArray(r) ? r : Object.values(r).length > 0 ? e?.map((e) => r[e.name]) ?? [] : [];
		t.length > 0 && (a = e?.map((e, n) => Array.isArray(t[n]) ? t[n].map((r, i) => Fi({
			param: e,
			value: t[n][i]
		})) : t[n] !== void 0 && t[n] !== null ? Fi({
			param: e,
			value: t[n]
		}) : null) ?? []);
	}
	if (i.anonymous) return a;
	let o = bt(i);
	return [Gr(o), ...a];
}
function Fi({ param: e, value: t }) {
	if (e.type === "string") return F(jn(t));
	if (e.type === "bytes") return F(Tn(t));
	if (e.type === "tuple" || e.type.match(/^(.*)\[(\d+)?\]$/)) throw new Qt(e.type);
	return si([e], [t]);
}
// node_modules/viem/_esm/utils/filters/createFilterRequestScope.js
function Ii(e, { method: t }) {
	let n = {};
	return e.transport.type === "fallback" && e.transport.onResponse?.(({ method: e, response: r, status: i, transport: a }) => {
		i === "success" && t === e && (n[r] = a.request);
	}), ((t) => n[t] || e.request);
}
// node_modules/viem/_esm/actions/public/createContractEventFilter.js
N();
async function Li(e, t) {
	let { address: n, abi: r, args: i, eventName: a, fromBlock: o, strict: s, toBlock: c } = t, l = Ii(e, { method: "eth_newFilter" }), u = a ? Pi({
		abi: r,
		args: i,
		eventName: a
	}) : void 0, d = await e.request({
		method: "eth_newFilter",
		params: [{
			address: n,
			fromBlock: typeof o == "bigint" ? M(o) : o,
			toBlock: typeof c == "bigint" ? M(c) : c,
			topics: u
		}]
	});
	return {
		abi: r,
		args: i,
		eventName: a,
		id: d,
		request: l(d),
		strict: !!s,
		type: "event"
	};
}
// node_modules/viem/_esm/accounts/utils/parseAccount.js
function R(e) {
	return typeof e == "string" ? {
		address: e,
		type: "json-rpc"
	} : e;
}
// node_modules/viem/_esm/utils/abi/prepareEncodeFunctionData.js
function Ri(e) {
	let { abi: t, args: n, functionName: r } = e, i = t[0];
	if (r) {
		let e = Oi({
			abi: t,
			args: n,
			name: r
		});
		if (!e) throw new Vt(r, { docsPath: zi });
		i = e;
	}
	if (i.type !== "function") throw new Vt(void 0, { docsPath: zi });
	let a = bt(i), o = Bi.get(a);
	return o || (o = Ei(a), Bi.set(a, o)), {
		abi: [i],
		functionName: o
	};
}
var zi, Bi, Vi = o((() => {
	A(), Di(), Pr(), Ct(), Mi(), zi = "/docs/contract/encodeFunctionData", Bi = /*#__PURE__*/ new Nr(1024);
}));
// node_modules/viem/_esm/utils/abi/encodeFunctionData.js
function Hi(e) {
	let { args: t } = e, { abi: n, functionName: r } = e.abi.length === 1 && e.functionName?.startsWith("0x") ? e : Ri(e), i = n[0], a = r;
	return "inputs" in i && i.inputs ? `${a}${si(i.inputs, t ?? []).slice(2)}` : a;
}
var Ui = o((() => {
	yi(), Vi();
})), Wi, Gi, Ki, qi = o((() => {
	Wi = {
		1: "An `assert` condition failed.",
		17: "Arithmetic operation resulted in underflow or overflow.",
		18: "Division or modulo by zero (e.g. `5 / 0` or `23 % 0`).",
		33: "Attempted to convert to an invalid type.",
		34: "Attempted to access a storage byte array that is incorrectly encoded.",
		49: "Performed `.pop()` on an empty array",
		50: "Array index is out of bounds.",
		65: "Allocated too much memory or created an array which is too large.",
		81: "Attempted to call a zero-initialized variable of internal function type."
	}, Gi = {
		inputs: [{
			name: "message",
			type: "string"
		}],
		name: "Error",
		type: "error"
	}, Ki = {
		inputs: [{
			name: "reason",
			type: "uint256"
		}],
		name: "Panic",
		type: "error"
	};
})), Ji, Yi, Xi, Zi = o((() => {
	k(), Ji = class extends O {
		constructor({ offset: e }) {
			super(`Offset \`${e}\` cannot be negative.`, { name: "NegativeOffsetError" });
		}
	}, Yi = class extends O {
		constructor({ length: e, position: t }) {
			super(`Position \`${t}\` is out of bounds (\`0 < position < ${e}\`).`, { name: "PositionOutOfBoundsError" });
		}
	}, Xi = class extends O {
		constructor({ count: e, limit: t }) {
			super(`Recursive read limit of \`${t}\` exceeded (recursive read count: \`${e}\`).`, { name: "RecursiveReadLimitExceededError" });
		}
	};
}));
// node_modules/viem/_esm/utils/cursor.js
function Qi(e, { recursiveReadLimit: t = 8192 } = {}) {
	let n = Object.create($i);
	return n.bytes = e, n._dataView = void 0, n.positionReads = void 0, n.recursiveReadLimit = t, n;
}
var $i, ea = o((() => {
	Zi(), $i = {
		bytes: /* @__PURE__ */ new Uint8Array(),
		get dataView() {
			let e = this;
			return e._dataView ??= new DataView(this.bytes.buffer ?? this.bytes, this.bytes.byteOffset, this.bytes.byteLength), e._dataView;
		},
		position: 0,
		positionReads: void 0,
		recursiveReadCount: 0,
		recursiveReadLimit: 1e400,
		assertReadLimit() {
			if (this.recursiveReadCount >= this.recursiveReadLimit) throw new Xi({
				count: this.recursiveReadCount + 1,
				limit: this.recursiveReadLimit
			});
		},
		assertPosition(e) {
			if (e < 0 || e > this.bytes.length - 1) throw new Yi({
				length: this.bytes.length,
				position: e
			});
		},
		decrementPosition(e) {
			if (e < 0) throw new Ji({ offset: e });
			let t = this.position - e;
			this.assertPosition(t), this.position = t;
		},
		incrementPosition(e) {
			if (e < 0) throw new Ji({ offset: e });
			let t = this.position + e;
			this.assertPosition(t), this.position = t;
		},
		inspectByte(e) {
			let t = e ?? this.position;
			return this.assertPosition(t), this.bytes[t];
		},
		inspectBytes(e, t) {
			let n = t ?? this.position;
			return this.assertPosition(n + e - 1), this.bytes.subarray(n, n + e);
		},
		inspectUint8(e) {
			let t = e ?? this.position;
			return this.assertPosition(t), this.bytes[t];
		},
		inspectUint16(e) {
			let t = e ?? this.position;
			return this.assertPosition(t + 1), this.dataView.getUint16(t);
		},
		inspectUint24(e) {
			let t = e ?? this.position;
			return this.assertPosition(t + 2), (this.dataView.getUint16(t) << 8) + this.dataView.getUint8(t + 2);
		},
		inspectUint32(e) {
			let t = e ?? this.position;
			return this.assertPosition(t + 3), this.dataView.getUint32(t);
		},
		pushByte(e) {
			this.assertPosition(this.position), this.bytes[this.position] = e, this.position++;
		},
		pushBytes(e) {
			this.assertPosition(this.position + e.length - 1), this.bytes.set(e, this.position), this.position += e.length;
		},
		pushUint8(e) {
			this.assertPosition(this.position), this.bytes[this.position] = e, this.position++;
		},
		pushUint16(e) {
			this.assertPosition(this.position + 1), this.dataView.setUint16(this.position, e), this.position += 2;
		},
		pushUint24(e) {
			this.assertPosition(this.position + 2), this.dataView.setUint16(this.position, e >> 8), this.dataView.setUint8(this.position + 2, e & 255), this.position += 3;
		},
		pushUint32(e) {
			this.assertPosition(this.position + 3), this.dataView.setUint32(this.position, e), this.position += 4;
		},
		readByte() {
			this.assertReadLimit(), this._touch();
			let e = this.inspectByte();
			return this.position++, e;
		},
		readBytes(e, t) {
			this.assertReadLimit(), this._touch();
			let n = this.inspectBytes(e);
			return this.position += t ?? e, n;
		},
		readUint8() {
			this.assertReadLimit(), this._touch();
			let e = this.inspectUint8();
			return this.position += 1, e;
		},
		readUint16() {
			this.assertReadLimit(), this._touch();
			let e = this.inspectUint16();
			return this.position += 2, e;
		},
		readUint24() {
			this.assertReadLimit(), this._touch();
			let e = this.inspectUint24();
			return this.position += 3, e;
		},
		readUint32() {
			this.assertReadLimit(), this._touch();
			let e = this.inspectUint32();
			return this.position += 4, e;
		},
		get remaining() {
			return this.bytes.length - this.position;
		},
		setPosition(e) {
			let t = this.position;
			return this.assertPosition(e), this.position = e, () => this.position = t;
		},
		_touch() {
			if (this.recursiveReadLimit === 1e400) return;
			let e = this.position >>> 3, t = this.positionReads;
			if (!t || e >= t.length) {
				let n = new Uint8Array(Math.max(e + 1, (t?.length ?? 8) * 2));
				t && n.set(t), t = this.positionReads = n;
			}
			let n = 1 << (this.position & 7);
			t[e] & n ? this.recursiveReadCount++ : t[e] |= n;
		}
	};
}));
// node_modules/viem/_esm/utils/encoding/fromBytes.js
function ta(e, t = {}) {
	let n = e;
	if (t.size !== void 0 && (hn(n, { size: t.size }), n = mn(n)), n.length > 1 || n[0] > 1) throw new un(n);
	return !!n[0];
}
function na(e, t = {}) {
	if (t.size !== void 0 && hn(e, { size: t.size }), !t.signed && e.length > 0) {
		let t = 0;
		for (; t < e.length && e[t] === 0;) t++;
		if (e.length - t <= 6) {
			let n = 0;
			for (; t < e.length; t++) n = n * 256 + e[t];
			return n;
		}
	}
	return vn(j(e), t);
}
var ra = o((() => {
	pn(), yn(), N();
}));
// node_modules/viem/_esm/utils/abi/decodeAbiParameters.js
function ia(e, t) {
	let n = typeof t == "string" ? kn(t) : t, r = Qi(n);
	if (D(n) === 0 && e.length > 0) throw new jt();
	if (D(t) && D(t) < 32) throw new At({
		data: typeof t == "string" ? t : j(t),
		params: e,
		size: D(t)
	});
	let i = {
		limit: n.length * 32,
		used: 0
	}, a = 0, o = [];
	for (let t = 0; t < e.length; ++t) {
		let n = aa(e[t]);
		r.position = a, o.push(oa(r, n, i, 0)), a += _a;
	}
	return o;
}
function aa(e) {
	let t = {
		dynamic: !1,
		kind: "invalid",
		param: e,
		child: void 0,
		length: null,
		components: void 0,
		unnamed: !1,
		size: 0,
		signed: !1
	};
	if (typeof e != "object" || !e) return t;
	let { type: n } = e;
	if (typeof n != "string") return t;
	let r = hi(n);
	if (r) {
		let [n, i] = r;
		return t.kind = "array", t.length = n, t.child = aa({
			...e,
			type: i
		}), t.dynamic = n === null || t.child.dynamic, t;
	}
	if (n === "tuple") {
		t.kind = "tuple";
		let { components: n } = e;
		return !Array.isArray(n) || !n.every((e) => typeof e == "object") || (t.components = n.map(aa), t.unnamed = n.length === 0 || n.some(({ name: e }) => !e), t.dynamic = t.components.some(({ dynamic: e }) => e)), t;
	}
	if (n === "address") t.kind = "address";
	else if (n === "bool") t.kind = "bool";
	else if (n.startsWith("bytes")) {
		let [e, r] = n.split("bytes");
		r ? (t.kind = "fixedBytes", t.size = Number.parseInt(r, 10)) : (t.kind = "bytes", t.dynamic = n === "bytes");
	} else n.startsWith("uint") || n.startsWith("int") ? (t.kind = "number", t.signed = n.startsWith("int"), t.size = Number.parseInt(n.split("int")[1] || "256", 10)) : n === "string" && (t.kind = "string", t.dynamic = !0);
	return t;
}
function oa(e, t, n, r) {
	switch (_a = 32, t.kind) {
		case "address": return la(e);
		case "array": return ua(e, t, n, r);
		case "bool": return da(e);
		case "bytes": return fa(e, n, r);
		case "fixedBytes": return j(e.readBytes(t.size, 32));
		case "number": return pa(e, t);
		case "string": return ga(e, n, r);
		case "tuple": return ma(e, t, n, r);
	}
	let i = t.param.type;
	throw hi(i), new Yt(i, { docsPath: "/docs/contract/decodeAbiParameters" });
}
function sa(e) {
	return ca(e.readBytes(32));
}
function ca(e, t) {
	let n = 0;
	for (let t = 0; t < 25; t++) n |= e[t];
	return n === 0 && e[25] < 32 ? (e[25] << 16 | e[26] << 8 | e[27]) * 4294967296 + ((e[28] << 24 | e[29] << 16 | e[30] << 8 | e[31]) >>> 0) : na(e, { signed: t });
}
function la(e) {
	return Yr(j(e.readBytes(32).subarray(12)));
}
function ua(e, t, n, r) {
	let i = t.child;
	if (t.length === null) {
		let t = r + sa(e), a = t + 32;
		e.setPosition(t);
		let o = sa(e), s = 0, c = [];
		for (let t = 0; t < o; ++t) e.setPosition(a + (i.dynamic ? t * 32 : s)), c.push(oa(e, i, n, a)), s += _a, _a === 0 && (e.assertReadLimit(), e._touch());
		return e.setPosition(r + 32), _a = 32, c;
	}
	if (i.dynamic) {
		let a = r + sa(e), o = [];
		for (let r = 0; r < t.length; ++r) e.setPosition(a + r * 32), o.push(oa(e, i, n, a));
		return e.setPosition(r + 32), _a = 32, o;
	}
	let a = 0, o = [];
	for (let s = 0; s < t.length; ++s) o.push(oa(e, i, n, r + a)), a += _a, _a === 0 && (e.assertReadLimit(), e._touch());
	return _a = a, o;
}
function da(e) {
	let t = e.readBytes(32), n = 0;
	for (let e = 0; e < 31; e++) n |= t[e];
	return n === 0 && t[31] <= 1 ? t[31] === 1 : ta(t, { size: 32 });
}
function fa(e, t, n) {
	let r = sa(e);
	e.setPosition(n + r);
	let i = sa(e);
	if (i === 0) return e.setPosition(n + 32), "0x";
	let a = e.readBytes(i);
	if (t.used += i, t.used > t.limit) throw new ya({ limit: t.limit });
	return e.setPosition(n + 32), j(a);
}
function pa(e, t) {
	let { signed: n, size: r } = t, i = e.position, a = e.readBytes(32);
	if (!(r > 48)) return ca(a, n);
	let o = e.dataView, s = o.getBigUint64(i) << 192n | o.getBigUint64(i + 8) << 128n | o.getBigUint64(i + 16) << 64n | o.getBigUint64(i + 24);
	return n && a[0] >= 128 ? s - (1n << 256n) : s;
}
function ma(e, t, n, r) {
	let { components: i, unnamed: a } = t;
	if (!i) throw ha(t.param), new Yt(t.param.type, { docsPath: "/docs/contract/decodeAbiParameters" });
	let o = a ? [] : {}, s = 0;
	if (t.dynamic) {
		let t = r + sa(e);
		for (let r = 0; r < i.length; ++r) {
			let c = i[r];
			e.setPosition(t + s);
			let l = oa(e, c, n, t);
			s += _a, o[a ? r : c.param.name] = l;
		}
		return e.setPosition(r + 32), _a = 32, o;
	}
	for (let t = 0; t < i.length; ++t) {
		let c = i[t], l = oa(e, c, n, r);
		o[a ? t : c.param.name] = l, s += _a;
	}
	return _a = s, o;
}
function ha(e) {
	return e.components.length === 0 || e.components.some(({ name: e }) => !e);
}
function ga(e, t, n) {
	let r = n + sa(e);
	e.setPosition(r);
	let i = sa(e);
	if (i === 0) return e.setPosition(n + 32), "";
	let a = e.readBytes(i, 32);
	if (t.used += i, t.used > t.limit) throw new ya({ limit: t.limit });
	let o = (va ??= new TextDecoder("utf-8", { ignoreBOM: !0 })).decode(a);
	return e.setPosition(n + 32), o;
}
var _a, va, ya, ba = o((() => {
	A(), k(), Zr(), ea(), ra(), P(), N(), yi(), _a = 0, ya = class extends O {
		constructor({ limit: e }) {
			super(`Decoded \`bytes\` and \`string\` values exceed the size limit of ${e} bytes.`, { name: "AbiDecodingSizeLimitExceededError" });
		}
	};
}));
// node_modules/viem/_esm/utils/abi/decodeErrorResult.js
function xa(e) {
	let { abi: t, data: n, cause: r } = e, i = bi(n, 0, 4);
	if (i === "0x") throw new jt({ cause: r });
	let a = [
		...t || [],
		Gi,
		Ki
	].find((e) => e.type === "error" && i === Ei(bt(e)));
	if (!a) throw new Lt(i, {
		docsPath: "/docs/contract/decodeErrorResult",
		cause: r
	});
	return {
		abiItem: a,
		args: "inputs" in a && a.inputs && a.inputs.length > 0 ? ia(a.inputs, bi(n, 4)) : void 0,
		errorName: a.name
	};
}
var Sa = o((() => {
	qi(), A(), Ti(), Di(), ba(), Ct();
})), z, Ca = o((() => {
	z = (e, t, n) => JSON.stringify(e, (e, n) => {
		let r = typeof n == "bigint" ? n.toString() : n;
		return typeof t == "function" ? t(e, r) : r;
	}, n);
}));
// node_modules/viem/_esm/utils/abi/formatAbiItemWithArgs.js
function wa({ abiItem: e, args: t, includeFunctionName: n = !0, includeName: r = !1 }) {
	if ("name" in e && "inputs" in e && e.inputs) return `${n ? e.name : ""}(${e.inputs.map((e, n) => `${r && e.name ? `${e.name}: ` : ""}${typeof t[n] == "object" ? z(t[n]) : t[n]}`).join(", ")})`;
}
var Ta = o((() => {
	Ca();
}));
// node_modules/viem/_esm/utils/unit/Value.js
function Ea(e, t = 0) {
	if (!Number.isInteger(t) || t < 0) throw new Aa({ decimals: t });
	let n = e.toString(), r = n.startsWith("-");
	r && (n = n.slice(1)), n = n.padStart(t, "0");
	let i = n.length - t, a = n.slice(0, i), o = n.length;
	for (; o > i && n.charCodeAt(o - 1) === 48;) o--;
	let s = n.slice(i, o);
	return `${r ? "-" : ""}${a || "0"}${s ? `.${s}` : ""}`;
}
function Da(e, t = "wei") {
	return Ea(e, ka.ether - ka[t]);
}
function Oa(e, t = "wei") {
	return Ea(e, ka.gwei - ka[t]);
}
var ka, Aa, ja = o((() => {
	ka = {
		wei: 0,
		gwei: 9,
		szabo: 12,
		finney: 15,
		ether: 18
	}, Aa = class extends Error {
		name = "Value.InvalidDecimalsError";
		constructor({ decimals: e }) {
			super(`\`decimals\` must be a non-negative integer. Got \`${e}\`.`);
		}
	};
}));
// node_modules/viem/_esm/utils/unit/formatEther.js
function Ma(e, t = "wei") {
	return Da(e, t);
}
var Na = o((() => {
	ja();
}));
// node_modules/viem/_esm/utils/unit/formatGwei.js
function Pa(e, t = "wei") {
	return Oa(e, t);
}
var Fa = o((() => {
	ja();
}));
// node_modules/viem/_esm/errors/stateOverride.js
function Ia(e) {
	return e.reduce((e, { slot: t, value: n }) => `${e}        ${t}: ${n}\n`, "");
}
function La(e) {
	return e.reduce((e, { address: t, ...n }) => {
		let r = `${e}    ${t}:\n`;
		return n.nonce && (r += `      nonce: ${n.nonce}\n`), n.balance && (r += `      balance: ${n.balance}\n`), n.code && (r += `      code: ${n.code}\n`), n.state && (r += "      state:\n", r += Ia(n.state)), n.stateDiff && (r += "      stateDiff:\n", r += Ia(n.stateDiff)), r;
	}, "  State Override:\n").slice(0, -1);
}
var Ra, za, Ba = o((() => {
	k(), Ra = class extends O {
		constructor({ address: e }) {
			super(`State for account "${e}" is set multiple times.`, { name: "AccountStateConflictError" });
		}
	}, za = class extends O {
		constructor() {
			super("state and stateDiff are set on the same account.", { name: "StateAssignmentConflictError" });
		}
	};
}));
// node_modules/viem/_esm/errors/transaction.js
function Va(e) {
	let t = Object.entries(e).map(([e, t]) => t === void 0 || t === !1 ? null : [e, t]).filter(Boolean), n = t.reduce((e, [t]) => Math.max(e, t.length), 0);
	return t.map(([e, t]) => `  ${`${e}:`.padEnd(n + 1)}  ${t}`).join("\n");
}
var Ha, Ua, Wa, Ga, Ka, qa, Ja, Ya, Xa = o((() => {
	Na(), Fa(), k(), Ha = class extends O {
		constructor({ filledNonce: e, requestedNonce: t }) {
			super("The filled transaction nonce does not match the requested nonce.", {
				metaMessages: [`Requested Nonce: ${t}`, `Filled Nonce: ${e}`],
				name: "FeePayerNonceMismatchError"
			});
		}
	}, Ua = class extends O {
		constructor({ yParity: e }) {
			super(`Invalid \`yParity\` value "${e}". Expected 0 or 1.`, { name: "InvalidYParityError" });
		}
	}, Wa = class extends O {
		constructor({ transaction: e }) {
			super("Cannot infer a transaction type from provided transaction.", {
				metaMessages: [
					"Provided Transaction:",
					"{",
					Va(e),
					"}",
					"",
					"To infer the type, either provide:",
					"- a `type` to the Transaction, or",
					"- an EIP-1559 Transaction with `maxFeePerGas`, or",
					"- an EIP-2930 Transaction with `gasPrice` & `accessList`, or",
					"- an EIP-4844 Transaction with `blobs`, `blobVersionedHashes`, `sidecars`, or",
					"- an EIP-7702 Transaction with `authorizationList`, or",
					"- a Legacy Transaction with `gasPrice`"
				],
				name: "InvalidSerializableTransactionError"
			});
		}
	}, Ga = class extends O {
		cause;
		constructor(e, { account: t, docsPath: n, chain: r, data: i, gas: a, gasPrice: o, maxFeePerGas: s, maxPriorityFeePerGas: c, nonce: l, to: u, value: d }) {
			let f = Va({
				chain: r && `${r?.name} (id: ${r?.id})`,
				from: t?.address,
				to: u,
				value: d !== void 0 && `${Ma(d)} ${r?.nativeCurrency?.symbol || "ETH"}`,
				data: i,
				gas: a,
				gasPrice: o !== void 0 && `${Pa(o)} gwei`,
				maxFeePerGas: s !== void 0 && `${Pa(s)} gwei`,
				maxPriorityFeePerGas: c !== void 0 && `${Pa(c)} gwei`,
				nonce: l
			});
			super(e.shortMessage, {
				cause: e,
				docsPath: n,
				metaMessages: [
					...e.metaMessages ? [...e.metaMessages, " "] : [],
					"Request Arguments:",
					f
				].filter(Boolean),
				name: "TransactionExecutionError"
			}), this.cause = e;
		}
	}, Ka = class extends O {
		constructor({ blockHash: e, blockNumber: t, blockTag: n, hash: r, index: i }) {
			let a = "Transaction";
			n && i !== void 0 && (a = `Transaction at block time "${n}" at index "${i}"`), e && i !== void 0 && (a = `Transaction at block hash "${e}" at index "${i}"`), t && i !== void 0 && (a = `Transaction at block number "${t}" at index "${i}"`), r && (a = `Transaction with hash "${r}"`), super(`${a} could not be found.`, { name: "TransactionNotFoundError" });
		}
	}, qa = class extends O {
		constructor({ hash: e }) {
			super(`Transaction receipt with hash "${e}" could not be found. The Transaction may not be processed on a block yet.`, { name: "TransactionReceiptNotFoundError" });
		}
	}, Ja = class extends O {
		receipt;
		constructor({ receipt: e }) {
			super(`Transaction with hash "${e.transactionHash}" reverted.`, {
				metaMessages: [
					"The receipt marked the transaction as \"reverted\". This could mean that the function on the contract you are trying to call threw an error.",
					" ",
					"You can attempt to extract the revert reason by:",
					"- calling the `simulateContract` or `simulateCalls` Action with the `abi` and `functionName` of the contract",
					"- using the `call` Action with raw `data`"
				],
				name: "TransactionReceiptRevertedError"
			}), this.receipt = e;
		}
	}, Ya = class extends O {
		constructor({ hash: e }) {
			super(`Timed out while waiting for transaction with hash "${e}" to be confirmed.`, { name: "WaitForTransactionReceiptTimeoutError" });
		}
	};
}));
// node_modules/viem/_esm/errors/utils.js
function Za(e) {
	if (e?.reason) return e.reason;
	if (typeof DOMException == "function") return new DOMException("This operation was aborted", "AbortError");
	let t = /* @__PURE__ */ Error("This operation was aborted");
	return t.name = "AbortError", t;
}
function Qa(e) {
	return typeof e == "object" && !!e && "name" in e && e.name === "AbortError";
}
var $a, eo, to = o((() => {
	$a = (e) => e, eo = (e) => {
		try {
			let t = new URL(e);
			return !t.username && !t.password ? e : (t.username = "", t.password = "", t.toString());
		} catch {
			return e;
		}
	};
})), no, ro, io, ao, oo, so, co = o((() => {
	qi(), Sa(), Ct(), Ta(), Mi(), Na(), Fa(), A(), k(), Ba(), Xa(), to(), no = class extends O {
		cause;
		constructor(e, { account: t, docsPath: n, chain: r, data: i, gas: a, gasPrice: o, maxFeePerGas: s, maxPriorityFeePerGas: c, nonce: l, to: u, value: d, stateOverride: f }) {
			let p = Va({
				from: (t ? R(t) : void 0)?.address,
				to: u,
				value: d !== void 0 && `${Ma(d)} ${r?.nativeCurrency?.symbol || "ETH"}`,
				data: i,
				gas: a,
				gasPrice: o !== void 0 && `${Pa(o)} gwei`,
				maxFeePerGas: s !== void 0 && `${Pa(s)} gwei`,
				maxPriorityFeePerGas: c !== void 0 && `${Pa(c)} gwei`,
				nonce: l
			});
			f && (p += `\n${La(f)}`), super(e.shortMessage, {
				cause: e,
				docsPath: n,
				metaMessages: [
					...e.metaMessages ? [...e.metaMessages, " "] : [],
					"Raw Call Arguments:",
					p
				].filter(Boolean),
				name: "CallExecutionError"
			}), this.cause = e;
		}
	}, ro = class extends O {
		abi;
		args;
		cause;
		contractAddress;
		formattedArgs;
		functionName;
		sender;
		constructor(e, { abi: t, args: n, contractAddress: r, docsPath: i, functionName: a, sender: o }) {
			let s = Oi({
				abi: t,
				args: n,
				name: a
			}), c = s ? wa({
				abiItem: s,
				args: n,
				includeFunctionName: !1,
				includeName: !1
			}) : void 0, l = s ? bt(s, { includeName: !0 }) : void 0, u = Va({
				address: r && $a(r),
				function: l,
				args: c && c !== "()" && `${[...Array(a?.length ?? 0).keys()].map(() => " ").join("")}${c}`,
				sender: o
			});
			super(e.shortMessage || `An unknown error occurred while executing the contract function "${a}".`, {
				cause: e,
				docsPath: i,
				metaMessages: [
					...e.metaMessages ? [...e.metaMessages, " "] : [],
					u && "Contract Call:",
					u
				].filter(Boolean),
				name: "ContractFunctionExecutionError"
			}), this.abi = t, this.args = n, this.cause = e, this.contractAddress = r, this.functionName = a, this.sender = o;
		}
	}, io = class extends O {
		data;
		raw;
		reason;
		signature;
		constructor({ abi: e, data: t, functionName: n, message: r, cause: i }) {
			let a, o, s, c;
			if (t && t !== "0x") try {
				o = xa({
					abi: e,
					data: t,
					cause: i
				});
				let { abiItem: n, errorName: r, args: a } = o;
				if (r === "Error") c = a[0];
				else if (r === "Panic") {
					let [e] = a;
					c = Wi[e];
				} else {
					let e = n ? bt(n, { includeName: !0 }) : void 0, t = n && a ? wa({
						abiItem: n,
						args: a,
						includeFunctionName: !1,
						includeName: !1
					}) : void 0;
					s = [e ? `Error: ${e}` : "", t && t !== "()" ? `       ${[...Array(r?.length ?? 0).keys()].map(() => " ").join("")}${t}` : ""];
				}
			} catch (e) {
				a = e;
			}
			else r && (c = r);
			let l;
			a instanceof Lt && (l = a.signature, s = [
				`Unable to decode signature "${l}" as it was not found on the provided ABI.`,
				"Make sure you are using the correct ABI and that the error exists on it.",
				`You can look up the decoded signature here: https://4byte.sourcify.dev/?q=${l}.`
			]), super(c && c !== "execution reverted" || l ? [`The contract function "${n}" reverted with the following ${l ? "signature" : "reason"}:`, c || l].join("\n") : `The contract function "${n}" reverted.`, {
				cause: a ?? i,
				metaMessages: s,
				name: "ContractFunctionRevertedError"
			}), this.data = o, this.raw = t, this.reason = c, this.signature = l;
		}
	}, ao = class extends O {
		constructor({ functionName: e, cause: t }) {
			super(`The contract function "${e}" returned no data ("0x").`, {
				metaMessages: [
					"This could be due to any of the following:",
					`  - The contract does not have the function "${e}",`,
					"  - The parameters passed to the contract function may be invalid, or",
					"  - The address is not a contract."
				],
				name: "ContractFunctionZeroDataError",
				cause: t
			});
		}
	}, oo = class extends O {
		constructor({ factory: e }) {
			super(`Deployment for counterfactual contract call failed${e ? ` for factory "${e}".` : ""}`, {
				metaMessages: [
					"Please ensure:",
					"- The `factory` is a valid contract deployment factory (ie. Create2 Factory, ERC-4337 Factory, etc).",
					"- The `factoryData` is a valid encoded function call for contract deployment function on the factory."
				],
				name: "CounterfactualDeploymentFailedError"
			});
		}
	}, so = class extends O {
		code = 3;
		data;
		constructor({ data: e, message: t }) {
			super(t || "", { name: "RawContractError" }), this.data = e;
		}
	};
})), B, lo, uo, fo, po = o((() => {
	Ca(), k(), to(), B = class extends O {
		body;
		headers;
		status;
		url;
		constructor({ body: e, cause: t, details: n, headers: r, status: i, url: a }) {
			super("HTTP request failed.", {
				cause: t,
				details: n,
				metaMessages: [
					i && `Status: ${i}`,
					`URL: ${eo(a)}`,
					e && `Request body: ${z(e)}`
				].filter(Boolean),
				name: "HttpRequestError"
			}), this.body = e, this.headers = r, this.status = i, this.url = a;
		}
	}, lo = class extends O {
		maxSize;
		size;
		constructor({ maxSize: e, size: t }) {
			super("HTTP response body exceeded the size limit.", {
				metaMessages: [`Max: ${e} bytes`, `Received: ${t} bytes`],
				name: "ResponseBodyTooLargeError"
			}), this.maxSize = e, this.size = t;
		}
	}, uo = class extends O {
		code;
		data;
		headers;
		status;
		url;
		constructor({ body: e, error: t, headers: n, status: r, url: i }) {
			super("RPC Request failed.", {
				cause: t,
				details: t.message,
				metaMessages: [
					r && `Status: ${r}`,
					`URL: ${eo(i)}`,
					`Request body: ${z(e)}`
				].filter(Boolean),
				name: "RpcRequestError"
			}), this.code = t.code, this.data = t.data, this.headers = n, this.status = r, this.url = i;
		}
	}, fo = class extends O {
		url;
		constructor({ body: e, url: t }) {
			super("The request took too long to respond.", {
				details: "The request timed out.",
				metaMessages: [`URL: ${eo(t)}`, `Request body: ${z(e)}`],
				name: "TimeoutError"
			}), this.url = t;
		}
	};
})), mo, ho, V, go, _o, vo, yo, bo, xo, So, Co, wo, To, Eo, Do, Oo, ko, Ao, jo, Mo, No, Po, Fo, Io, Lo, Ro, zo, Bo, Vo, Ho, Uo = o((() => {
	k(), po(), mo = -1, ho = class extends O {
		code;
		constructor(e, { code: t, docsPath: n, metaMessages: r, name: i, shortMessage: a }) {
			super(a, {
				cause: e,
				docsPath: n,
				metaMessages: r || e?.metaMessages,
				name: i || "RpcError"
			}), this.name = i || e.name, this.code = e instanceof uo ? e.code : t ?? mo;
		}
	}, V = class extends ho {
		data;
		constructor(e, t) {
			super(e, t), this.data = t.data;
		}
	}, go = class e extends ho {
		static code = -32700;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "ParseRpcError",
				shortMessage: "Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text."
			});
		}
	}, _o = class e extends ho {
		static code = -32600;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "InvalidRequestRpcError",
				shortMessage: "JSON is not a valid request object."
			});
		}
	}, vo = class e extends ho {
		static code = -32601;
		constructor(t, { method: n } = {}) {
			super(t, {
				code: e.code,
				name: "MethodNotFoundRpcError",
				shortMessage: `The method${n ? ` "${n}"` : ""} does not exist / is not available.`
			});
		}
	}, yo = class e extends ho {
		static code = -32602;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "InvalidParamsRpcError",
				shortMessage: "Invalid parameters were provided to the RPC method.\nDouble check you have provided the correct parameters."
			});
		}
	}, bo = class e extends ho {
		static code = -32603;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "InternalRpcError",
				shortMessage: "An internal error was received."
			});
		}
	}, xo = class e extends ho {
		static code = -32e3;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "InvalidInputRpcError",
				shortMessage: "Missing or invalid parameters.\nDouble check you have provided the correct parameters."
			});
		}
	}, So = class e extends ho {
		name = "ResourceNotFoundRpcError";
		static code = -32001;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "ResourceNotFoundRpcError",
				shortMessage: "Requested resource not found."
			});
		}
	}, Co = class e extends ho {
		static code = -32002;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "ResourceUnavailableRpcError",
				shortMessage: "Requested resource not available."
			});
		}
	}, wo = class e extends ho {
		static code = -32003;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "TransactionRejectedRpcError",
				shortMessage: "Transaction creation failed."
			});
		}
	}, To = class e extends ho {
		static code = -32004;
		constructor(t, { method: n } = {}) {
			super(t, {
				code: e.code,
				name: "MethodNotSupportedRpcError",
				shortMessage: `Method${n ? ` "${n}"` : ""} is not supported.`
			});
		}
	}, Eo = class e extends ho {
		static code = -32005;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "LimitExceededRpcError",
				shortMessage: "Request exceeds defined limit."
			});
		}
	}, Do = class e extends ho {
		static code = -32006;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "JsonRpcVersionUnsupportedError",
				shortMessage: "Version of JSON-RPC protocol is not supported."
			});
		}
	}, Oo = class e extends V {
		static code = 4001;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "UserRejectedRequestError",
				shortMessage: "User rejected the request."
			});
		}
	}, ko = class e extends V {
		static code = 4100;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "UnauthorizedProviderError",
				shortMessage: "The requested method and/or account has not been authorized by the user."
			});
		}
	}, Ao = class e extends V {
		static code = 4200;
		constructor(t, { method: n } = {}) {
			super(t, {
				code: e.code,
				name: "UnsupportedProviderMethodError",
				shortMessage: `The Provider does not support the requested method${n ? ` " ${n}"` : ""}.`
			});
		}
	}, jo = class e extends V {
		static code = 4900;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "ProviderDisconnectedError",
				shortMessage: "The Provider is disconnected from all chains."
			});
		}
	}, Mo = class e extends V {
		static code = 4901;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "ChainDisconnectedError",
				shortMessage: "The Provider is not connected to the requested chain."
			});
		}
	}, No = class e extends V {
		static code = 4902;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "SwitchChainError",
				shortMessage: "An error occurred when attempting to switch chain."
			});
		}
	}, Po = class e extends V {
		static code = 5700;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "UnsupportedNonOptionalCapabilityError",
				shortMessage: "This Wallet does not support a capability that was not marked as optional."
			});
		}
	}, Fo = class e extends V {
		static code = 5710;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "UnsupportedChainIdError",
				shortMessage: "This Wallet does not support the requested chain ID."
			});
		}
	}, Io = class e extends V {
		static code = 5720;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "DuplicateIdError",
				shortMessage: "There is already a bundle submitted with this ID."
			});
		}
	}, Lo = class e extends V {
		static code = 5730;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "UnknownBundleIdError",
				shortMessage: "This bundle id is unknown / has not been submitted"
			});
		}
	}, Ro = class e extends V {
		static code = 5740;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "BundleTooLargeError",
				shortMessage: "The call bundle is too large for the Wallet to process."
			});
		}
	}, zo = class e extends V {
		static code = 5750;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "AtomicReadyWalletRejectedUpgradeError",
				shortMessage: "The Wallet can support atomicity after an upgrade, but the user rejected the upgrade."
			});
		}
	}, Bo = class e extends V {
		static code = 5760;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "AtomicityNotSupportedError",
				shortMessage: "The wallet does not support atomic execution but the request requires it."
			});
		}
	}, Vo = class e extends V {
		static code = 7e3;
		constructor(t) {
			super(t, {
				code: e.code,
				name: "WalletConnectSessionSettlementError",
				shortMessage: "WalletConnect session settlement failed."
			});
		}
	}, Ho = class extends ho {
		constructor(e) {
			super(e, {
				name: "UnknownRpcError",
				shortMessage: "An unknown RPC error occurred."
			});
		}
	};
}));
A(), k(), co(), po(), Uo();
var Wo = 3;
function Go(e, { abi: t, address: n, args: r, docsPath: i, functionName: a, sender: o }) {
	let s = e instanceof so ? e : e instanceof O ? e.walk((e) => typeof e == "object" && !!e && "data" in e) || e.walk() : {}, { code: c, data: l, details: u, message: d, shortMessage: f } = s, p = e instanceof jt ? new ao({
		functionName: a,
		cause: e
	}) : [Wo, bo.code].includes(c) && (l || u || d || f) || c === xo.code && u === "execution reverted" && l ? new io({
		abi: t,
		data: typeof l == "object" ? l.data : l,
		functionName: a,
		message: s instanceof uo ? u : f ?? d,
		cause: e
	}) : e;
	return new ro(p, {
		abi: t,
		args: r,
		contractAddress: n,
		docsPath: i,
		functionName: a,
		sender: o
	});
}
k(), Zr(), Mr();
function Ko(e) {
	if (e.length !== 132 || !e.startsWith("0x04")) throw new qo({ publicKey: e });
	return Yr(`0x${F(`0x${e.substring(4)}`).substring(26)}`);
}
var qo = class extends O {
	constructor({ publicKey: e }) {
		super(`Public key "${e}" is invalid.`, {
			metaMessages: ["- Public key must be uncompressed: 65 bytes with a `0x04` prefix."],
			name: "publicKeyToAddress.InvalidPublicKeyError"
		});
	}
};
// node_modules/@noble/hashes/esm/_md.js
function Jo(e, t, n, r) {
	if (typeof e.setBigUint64 == "function") return e.setBigUint64(t, n, r);
	let i = BigInt(32), a = BigInt(0xffffffff), o = Number(n >> i & a), s = Number(n & a), c = r ? 4 : 0, l = r ? 0 : 4;
	e.setUint32(t + c, o, r), e.setUint32(t + l, s, r);
}
function Yo(e, t, n) {
	return e & t ^ ~e & n;
}
function Xo(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var Zo, Qo, $o = o((() => {
	fr(), Zo = class extends dr {
		constructor(e, t, n, r) {
			super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = er(this.buffer);
		}
		update(e) {
			Xn(this), e = ar(e), Jn(e);
			let { view: t, buffer: n, blockLen: r } = this, i = e.length;
			for (let a = 0; a < i;) {
				let o = Math.min(r - this.pos, i - a);
				if (o === r) {
					let t = er(e);
					for (; r <= i - a; a += r) this.process(t, a);
				} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
			}
			return this.length += e.length, this.roundClean(), this;
		}
		digestInto(e) {
			Xn(this), Zn(e, this), this.finished = !0;
			let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
			t[a++] = 128, $n(this.buffer.subarray(a)), this.padOffset > r - a && (this.process(n, 0), a = 0);
			for (let e = a; e < r; e++) t[e] = 0;
			Jo(n, r - 8, BigInt(this.length * 8), i), this.process(n, 0);
			let o = er(e), s = this.outputLen;
			if (s % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
			let c = s / 4, l = this.get();
			if (c > l.length) throw Error("_sha2: outputLen bigger than state");
			for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
		}
		digest() {
			let { buffer: e, outputLen: t } = this;
			this.digestInto(e);
			let n = e.slice(0, t);
			return this.destroy(), n;
		}
		_cloneInto(e) {
			e ||= new this.constructor(), e.set(...this.get());
			let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
			return e.destroyed = a, e.finished = i, e.length = r, e.pos = o, r % t && e.buffer.set(n), e;
		}
		clone() {
			return this._cloneInto();
		}
	}, Qo = /* @__PURE__ */ Uint32Array.from([
		0x6a09e667,
		0xbb67ae85,
		0x3c6ef372,
		0xa54ff53a,
		0x510e527f,
		0x9b05688c,
		528734635,
		0x5be0cd19
	]);
})), es, ts, ns, rs, is = o((() => {
	$o(), fr(), es = /* @__PURE__ */ Uint32Array.from([
		0x428a2f98,
		0x71374491,
		0xb5c0fbcf,
		0xe9b5dba5,
		961987163,
		0x59f111f1,
		0x923f82a4,
		0xab1c5ed5,
		0xd807aa98,
		310598401,
		607225278,
		0x550c7dc3,
		0x72be5d74,
		0x80deb1fe,
		0x9bdc06a7,
		0xc19bf174,
		0xe49b69c1,
		0xefbe4786,
		0xfc19dc6,
		604807628,
		770255983,
		0x4a7484aa,
		0x5cb0a9dc,
		0x76f988da,
		0x983e5152,
		0xa831c66d,
		0xb00327c8,
		0xbf597fc7,
		0xc6e00bf3,
		0xd5a79147,
		0x6ca6351,
		338241895,
		666307205,
		773529912,
		0x4d2c6dfc,
		0x53380d13,
		0x650a7354,
		0x766a0abb,
		0x81c2c92e,
		0x92722c85,
		0xa2bfe8a1,
		0xa81a664b,
		0xc24b8b70,
		0xc76c51a3,
		0xd192e819,
		0xd6990624,
		0xf40e3585,
		275423344,
		430227734,
		506948616,
		659060556,
		883997877,
		958139571,
		0x4ed8aa4a,
		0x5b9cca4f,
		0x682e6ff3,
		0x748f82ee,
		0x78a5636f,
		0x84c87814,
		0x8cc70208,
		0x90befffa,
		0xa4506ceb,
		0xbef9a3f7,
		0xc67178f2
	]), ts = /* @__PURE__ */ new Uint32Array(64), ns = class extends Zo {
		constructor(e = 32) {
			super(64, e, 8, !1), this.A = Qo[0] | 0, this.B = Qo[1] | 0, this.C = Qo[2] | 0, this.D = Qo[3] | 0, this.E = Qo[4] | 0, this.F = Qo[5] | 0, this.G = Qo[6] | 0, this.H = Qo[7] | 0;
		}
		get() {
			let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
			return [
				e,
				t,
				n,
				r,
				i,
				a,
				o,
				s
			];
		}
		set(e, t, n, r, i, a, o, s) {
			this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0, this.F = a | 0, this.G = o | 0, this.H = s | 0;
		}
		process(e, t) {
			for (let n = 0; n < 16; n++, t += 4) ts[n] = e.getUint32(t, !1);
			for (let e = 16; e < 64; e++) {
				let t = ts[e - 15], n = ts[e - 2], r = tr(t, 7) ^ tr(t, 18) ^ t >>> 3, i = tr(n, 17) ^ tr(n, 19) ^ n >>> 10;
				ts[e] = i + ts[e - 7] + r + ts[e - 16] | 0;
			}
			let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
			for (let e = 0; e < 64; e++) {
				let t = tr(o, 6) ^ tr(o, 11) ^ tr(o, 25), u = l + t + Yo(o, s, c) + es[e] + ts[e] | 0, d = (tr(n, 2) ^ tr(n, 13) ^ tr(n, 22)) + Xo(n, r, i) | 0;
				l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
			}
			n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
		}
		roundClean() {
			$n(ts);
		}
		destroy() {
			this.set(0, 0, 0, 0, 0, 0, 0, 0), $n(this.buffer);
		}
	}, rs = /* @__PURE__ */ sr(() => new ns());
})), as, os, ss = o((() => {
	fr(), as = class extends dr {
		constructor(e, t) {
			super(), this.finished = !1, this.destroyed = !1, Yn(e);
			let n = ar(t);
			if (this.iHash = e.create(), typeof this.iHash.update != "function") throw Error("Expected instance of class which extends utils.Hash");
			this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
			let r = this.blockLen, i = new Uint8Array(r);
			i.set(n.length > r ? e.create().update(n).digest() : n);
			for (let e = 0; e < i.length; e++) i[e] ^= 54;
			this.iHash.update(i), this.oHash = e.create();
			for (let e = 0; e < i.length; e++) i[e] ^= 106;
			this.oHash.update(i), $n(i);
		}
		update(e) {
			return Xn(this), this.iHash.update(e), this;
		}
		digestInto(e) {
			Xn(this), Jn(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
		}
		digest() {
			let e = new Uint8Array(this.oHash.outputLen);
			return this.digestInto(e), e;
		}
		_cloneInto(e) {
			e ||= Object.create(Object.getPrototypeOf(this), {});
			let { oHash: t, iHash: n, finished: r, destroyed: i, blockLen: a, outputLen: o } = this;
			return e = e, e.finished = r, e.destroyed = i, e.blockLen = a, e.outputLen = o, e.oHash = t._cloneInto(e.oHash), e.iHash = n._cloneInto(e.iHash), e;
		}
		clone() {
			return this._cloneInto();
		}
		destroy() {
			this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
		}
	}, os = (e, t, n) => new as(e, t).update(n).digest(), os.create = (e, t) => new as(e, t);
}));
// node_modules/@noble/curves/esm/abstract/utils.js
function cs(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function ls(e) {
	if (!cs(e)) throw Error("Uint8Array expected");
}
function us(e, t) {
	if (typeof t != "boolean") throw Error(e + " boolean expected, got " + t);
}
function ds(e) {
	let t = e.toString(16);
	return t.length & 1 ? "0" + t : t;
}
function fs(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	return e === "" ? Os : BigInt("0x" + e);
}
function ps(e) {
	if (ls(e), As) return e.toHex();
	let t = "";
	for (let n = 0; n < e.length; n++) t += js[e[n]];
	return t;
}
function ms(e) {
	if (e >= Ms._0 && e <= Ms._9) return e - Ms._0;
	if (e >= Ms.A && e <= Ms.F) return e - (Ms.A - 10);
	if (e >= Ms.a && e <= Ms.f) return e - (Ms.a - 10);
}
function hs(e) {
	if (typeof e != "string") throw Error("hex string expected, got " + typeof e);
	if (As) return Uint8Array.fromHex(e);
	let t = e.length, n = t / 2;
	if (t % 2) throw Error("hex string expected, got unpadded hex of length " + t);
	let r = new Uint8Array(n);
	for (let t = 0, i = 0; t < n; t++, i += 2) {
		let n = ms(e.charCodeAt(i)), a = ms(e.charCodeAt(i + 1));
		if (n === void 0 || a === void 0) {
			let t = e[i] + e[i + 1];
			throw Error("hex string expected, got non-hex character \"" + t + "\" at index " + i);
		}
		r[t] = n * 16 + a;
	}
	return r;
}
function gs(e) {
	return fs(ps(e));
}
function _s(e) {
	return ls(e), fs(ps(Uint8Array.from(e).reverse()));
}
function vs(e, t) {
	return hs(e.toString(16).padStart(t * 2, "0"));
}
function ys(e, t) {
	return vs(e, t).reverse();
}
function H(e, t, n) {
	let r;
	if (typeof t == "string") try {
		r = hs(t);
	} catch (t) {
		throw Error(e + " must be hex string or Uint8Array, cause: " + t);
	}
	else if (cs(t)) r = Uint8Array.from(t);
	else throw Error(e + " must be hex string or Uint8Array");
	let i = r.length;
	if (typeof n == "number" && i !== n) throw Error(e + " of length " + n + " expected, got " + i);
	return r;
}
function bs(...e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		ls(r), t += r.length;
	}
	let n = new Uint8Array(t);
	for (let t = 0, r = 0; t < e.length; t++) {
		let i = e[t];
		n.set(i, r), r += i.length;
	}
	return n;
}
function xs(e) {
	if (typeof e != "string") throw Error("string expected");
	return new Uint8Array(new TextEncoder().encode(e));
}
function Ss(e, t, n) {
	return Ns(e) && Ns(t) && Ns(n) && t <= e && e < n;
}
function Cs(e, t, n, r) {
	if (!Ss(t, n, r)) throw Error("expected valid " + e + ": " + n + " <= n < " + r + ", got " + t);
}
function ws(e) {
	let t = 0;
	for (; e > Os; e >>= ks, t += 1);
	return t;
}
function Ts(e, t, n) {
	if (typeof e != "number" || e < 2) throw Error("hashLen must be a number");
	if (typeof t != "number" || t < 2) throw Error("qByteLen must be a number");
	if (typeof n != "function") throw Error("hmacFn must be a function");
	let r = Fs(e), i = Fs(e), a = 0, o = () => {
		r.fill(1), i.fill(0), a = 0;
	}, s = (...e) => n(i, r, ...e), c = (e = Fs(0)) => {
		i = s(Is([0]), e), r = s(), e.length !== 0 && (i = s(Is([1]), e), r = s());
	}, l = () => {
		if (a++ >= 1e3) throw Error("drbg: tried 1000 values");
		let e = 0, n = [];
		for (; e < t;) {
			r = s();
			let t = r.slice();
			n.push(t), e += r.length;
		}
		return bs(...n);
	};
	return (e, t) => {
		o(), c(e);
		let n;
		for (; !(n = t(l()));) c();
		return o(), n;
	};
}
function Es(e, t, n = {}) {
	let r = (t, n, r) => {
		let i = Ls[n];
		if (typeof i != "function") throw Error("invalid validator function");
		let a = e[t];
		if (!(r && a === void 0) && !i(a, e)) throw Error("param " + String(t) + " is invalid. Expected " + n + ", got " + a);
	};
	for (let [e, n] of Object.entries(t)) r(e, n, !1);
	for (let [e, t] of Object.entries(n)) r(e, t, !0);
	return e;
}
function Ds(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return (n, ...r) => {
		let i = t.get(n);
		if (i !== void 0) return i;
		let a = e(n, ...r);
		return t.set(n, a), a;
	};
}
var Os, ks, As, js, Ms, Ns, Ps, Fs, Is, Ls, Rs = o((() => {
	Os = /* @__PURE__ */ BigInt(0), ks = /* @__PURE__ */ BigInt(1), As = typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", js = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0")), Ms = {
		_0: 48,
		_9: 57,
		A: 65,
		F: 70,
		a: 97,
		f: 102
	}, Ns = (e) => typeof e == "bigint" && Os <= e, Ps = (e) => (ks << BigInt(e)) - ks, Fs = (e) => new Uint8Array(e), Is = (e) => Uint8Array.from(e), Ls = {
		bigint: (e) => typeof e == "bigint",
		function: (e) => typeof e == "function",
		boolean: (e) => typeof e == "boolean",
		string: (e) => typeof e == "string",
		stringOrUint8Array: (e) => typeof e == "string" || cs(e),
		isSafeInteger: (e) => Number.isSafeInteger(e),
		array: (e) => Array.isArray(e),
		field: (e, t) => t.Fp.isValid(e),
		hash: (e) => typeof e == "function" && Number.isSafeInteger(e.outputLen)
	};
}));
// node_modules/@noble/curves/esm/abstract/modular.js
function U(e, t) {
	let n = e % t;
	return n >= W ? n : t + n;
}
function zs(e, t, n) {
	let r = e;
	for (; t-- > W;) r *= r, r %= n;
	return r;
}
function Bs(e, t) {
	if (e === W) throw Error("invert: expected non-zero number");
	if (t <= W) throw Error("invert: expected positive modulus, got " + t);
	let n = U(e, t), r = t, i = W, a = G, o = G, s = W;
	for (; n !== W;) {
		let e = r / n, t = r % n, c = i - o * e, l = a - s * e;
		r = n, n = t, i = o, a = s, o = c, s = l;
	}
	if (r !== G) throw Error("invert: does not exist");
	return U(i, t);
}
function Vs(e, t) {
	let n = (e.ORDER + G) / nc, r = e.pow(t, n);
	if (!e.eql(e.sqr(r), t)) throw Error("Cannot find square root");
	return r;
}
function Hs(e, t) {
	let n = (e.ORDER - rc) / ic, r = e.mul(t, ec), i = e.pow(r, n), a = e.mul(t, i), o = e.mul(e.mul(a, ec), i), s = e.mul(a, e.sub(o, e.ONE));
	if (!e.eql(e.sqr(s), t)) throw Error("Cannot find square root");
	return s;
}
function Us(e) {
	if (e < BigInt(3)) throw Error("sqrt is not defined for small field");
	let t = e - G, n = 0;
	for (; t % ec === W;) t /= ec, n++;
	let r = ec, i = Xs(e);
	for (; Js(i, r) === 1;) if (r++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
	if (n === 1) return Vs;
	let a = i.pow(r, t), o = (t + G) / ec;
	return function(e, r) {
		if (e.is0(r)) return r;
		if (Js(e, r) !== 1) throw Error("Cannot find square root");
		let i = n, s = e.mul(e.ONE, a), c = e.pow(r, t), l = e.pow(r, o);
		for (; !e.eql(c, e.ONE);) {
			if (e.is0(c)) return e.ZERO;
			let t = 1, n = e.sqr(c);
			for (; !e.eql(n, e.ONE);) if (t++, n = e.sqr(n), t === i) throw Error("Cannot find square root");
			let r = G << BigInt(i - t - 1), a = e.pow(s, r);
			i = t, s = e.sqr(a), c = e.mul(c, s), l = e.mul(l, a);
		}
		return l;
	};
}
function Ws(e) {
	return e % nc === tc ? Vs : e % ic === rc ? Hs : Us(e);
}
function Gs(e) {
	return Es(e, ac.reduce((e, t) => (e[t] = "function", e), {
		ORDER: "bigint",
		MASK: "bigint",
		BYTES: "isSafeInteger",
		BITS: "isSafeInteger"
	}));
}
function Ks(e, t, n) {
	if (n < W) throw Error("invalid exponent, negatives unsupported");
	if (n === W) return e.ONE;
	if (n === G) return t;
	let r = e.ONE, i = t;
	for (; n > W;) n & G && (r = e.mul(r, i)), i = e.sqr(i), n >>= G;
	return r;
}
function qs(e, t, n = !1) {
	let r = Array(t.length).fill(n ? e.ZERO : void 0), i = t.reduce((t, n, i) => e.is0(n) ? t : (r[i] = t, e.mul(t, n)), e.ONE), a = e.inv(i);
	return t.reduceRight((t, n, i) => e.is0(n) ? t : (r[i] = e.mul(t, r[i]), e.mul(t, n)), a), r;
}
function Js(e, t) {
	let n = (e.ORDER - G) / ec, r = e.pow(t, n), i = e.eql(r, e.ONE), a = e.eql(r, e.ZERO), o = e.eql(r, e.neg(e.ONE));
	if (!i && !a && !o) throw Error("invalid Legendre symbol result");
	return i ? 1 : a ? 0 : -1;
}
function Ys(e, t) {
	t !== void 0 && qn(t);
	let n = t === void 0 ? e.toString(2).length : t;
	return {
		nBitLength: n,
		nByteLength: Math.ceil(n / 8)
	};
}
function Xs(e, t, n = !1, r = {}) {
	if (e <= W) throw Error("invalid field: expected ORDER > 0, got " + e);
	let { nBitLength: i, nByteLength: a } = Ys(e, t);
	if (a > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
	let o, s = Object.freeze({
		ORDER: e,
		isLE: n,
		BITS: i,
		BYTES: a,
		MASK: Ps(i),
		ZERO: W,
		ONE: G,
		create: (t) => U(t, e),
		isValid: (t) => {
			if (typeof t != "bigint") throw Error("invalid field element: expected bigint, got " + typeof t);
			return W <= t && t < e;
		},
		is0: (e) => e === W,
		isOdd: (e) => (e & G) === G,
		neg: (t) => U(-t, e),
		eql: (e, t) => e === t,
		sqr: (t) => U(t * t, e),
		add: (t, n) => U(t + n, e),
		sub: (t, n) => U(t - n, e),
		mul: (t, n) => U(t * n, e),
		pow: (e, t) => Ks(s, e, t),
		div: (t, n) => U(t * Bs(n, e), e),
		sqrN: (e) => e * e,
		addN: (e, t) => e + t,
		subN: (e, t) => e - t,
		mulN: (e, t) => e * t,
		inv: (t) => Bs(t, e),
		sqrt: r.sqrt || ((t) => (o ||= Ws(e), o(s, t))),
		toBytes: (e) => n ? ys(e, a) : vs(e, a),
		fromBytes: (e) => {
			if (e.length !== a) throw Error("Field.fromBytes: expected " + a + " bytes, got " + e.length);
			return n ? _s(e) : gs(e);
		},
		invertBatch: (e) => qs(s, e),
		cmov: (e, t, n) => n ? t : e
	});
	return Object.freeze(s);
}
function Zs(e) {
	if (typeof e != "bigint") throw Error("field order must be bigint");
	let t = e.toString(2).length;
	return Math.ceil(t / 8);
}
function Qs(e) {
	let t = Zs(e);
	return t + Math.ceil(t / 2);
}
function $s(e, t, n = !1) {
	let r = e.length, i = Zs(t), a = Qs(t);
	if (r < 16 || r < a || r > 1024) throw Error("expected " + a + "-1024 bytes of input, got " + r);
	let o = U(n ? _s(e) : gs(e), t - G) + G;
	return n ? ys(o, i) : vs(o, i);
}
var W, G, ec, tc, nc, rc, ic, ac, oc = o((() => {
	fr(), Rs(), W = BigInt(0), G = BigInt(1), ec = /* @__PURE__ */ BigInt(2), tc = /* @__PURE__ */ BigInt(3), nc = /* @__PURE__ */ BigInt(4), rc = /* @__PURE__ */ BigInt(5), ic = /* @__PURE__ */ BigInt(8), ac = [
		"create",
		"isValid",
		"is0",
		"neg",
		"inv",
		"sqrt",
		"sqr",
		"eql",
		"add",
		"sub",
		"mul",
		"pow",
		"div",
		"addN",
		"subN",
		"mulN",
		"sqrN"
	];
}));
// node_modules/@noble/curves/esm/abstract/curve.js
function sc(e, t) {
	let n = t.negate();
	return e ? n : t;
}
function cc(e, t) {
	if (!Number.isSafeInteger(e) || e <= 0 || e > t) throw Error("invalid window size, expected [1.." + t + "], got W=" + e);
}
function lc(e, t) {
	cc(e, t);
	let n = Math.ceil(t / e) + 1, r = 2 ** (e - 1), i = 2 ** e;
	return {
		windows: n,
		windowSize: r,
		mask: Ps(e),
		maxNumber: i,
		shiftBy: BigInt(e)
	};
}
function uc(e, t, n) {
	let { windowSize: r, mask: i, maxNumber: a, shiftBy: o } = n, s = Number(e & i), c = e >> o;
	s > r && (s -= a, c += vc);
	let l = t * r, u = l + Math.abs(s) - 1, d = s === 0, f = s < 0, p = t % 2 != 0;
	return {
		nextN: c,
		offset: u,
		isZero: d,
		isNeg: f,
		isNegF: p,
		offsetF: l
	};
}
function dc(e, t) {
	if (!Array.isArray(e)) throw Error("array expected");
	e.forEach((e, n) => {
		if (!(e instanceof t)) throw Error("invalid point at index " + n);
	});
}
function fc(e, t) {
	if (!Array.isArray(e)) throw Error("array of scalars expected");
	e.forEach((e, n) => {
		if (!t.isValid(e)) throw Error("invalid scalar at index " + n);
	});
}
function pc(e) {
	return bc.get(e) || 1;
}
function mc(e, t) {
	return {
		constTimeNegate: sc,
		hasPrecomputes(e) {
			return pc(e) !== 1;
		},
		unsafeLadder(t, n, r = e.ZERO) {
			let i = t;
			for (; n > _c;) n & vc && (r = r.add(i)), i = i.double(), n >>= vc;
			return r;
		},
		precomputeWindow(e, n) {
			let { windows: r, windowSize: i } = lc(n, t), a = [], o = e, s = o;
			for (let e = 0; e < r; e++) {
				s = o, a.push(s);
				for (let e = 1; e < i; e++) s = s.add(o), a.push(s);
				o = s.double();
			}
			return a;
		},
		wNAF(n, r, i) {
			let a = e.ZERO, o = e.BASE, s = lc(n, t);
			for (let e = 0; e < s.windows; e++) {
				let { nextN: t, offset: n, isZero: c, isNeg: l, isNegF: u, offsetF: d } = uc(i, e, s);
				i = t, c ? o = o.add(sc(u, r[d])) : a = a.add(sc(l, r[n]));
			}
			return {
				p: a,
				f: o
			};
		},
		wNAFUnsafe(n, r, i, a = e.ZERO) {
			let o = lc(n, t);
			for (let e = 0; e < o.windows && i !== _c; e++) {
				let { nextN: t, offset: n, isZero: s, isNeg: c } = uc(i, e, o);
				if (i = t, !s) {
					let e = r[n];
					a = a.add(c ? e.negate() : e);
				}
			}
			return a;
		},
		getPrecomputes(e, t, n) {
			let r = yc.get(t);
			return r || (r = this.precomputeWindow(t, e), e !== 1 && yc.set(t, n(r))), r;
		},
		wNAFCached(e, t, n) {
			let r = pc(e);
			return this.wNAF(r, this.getPrecomputes(r, e, n), t);
		},
		wNAFCachedUnsafe(e, t, n, r) {
			let i = pc(e);
			return i === 1 ? this.unsafeLadder(e, t, r) : this.wNAFUnsafe(i, this.getPrecomputes(i, e, n), t, r);
		},
		setWindowSize(e, n) {
			cc(n, t), bc.set(e, n), yc.delete(e);
		}
	};
}
function hc(e, t, n, r) {
	dc(n, e), fc(r, t);
	let i = n.length, a = r.length;
	if (i !== a) throw Error("arrays of points and scalars must have equal length");
	let o = e.ZERO, s = ws(BigInt(i)), c = 1;
	s > 12 ? c = s - 3 : s > 4 ? c = s - 2 : s > 0 && (c = 2);
	let l = Ps(c), u = Array(Number(l) + 1).fill(o), d = Math.floor((t.BITS - 1) / c) * c, f = o;
	for (let e = d; e >= 0; e -= c) {
		u.fill(o);
		for (let t = 0; t < a; t++) {
			let i = r[t], a = Number(i >> BigInt(e) & l);
			u[a] = u[a].add(n[t]);
		}
		let t = o;
		for (let e = u.length - 1, n = o; e > 0; e--) n = n.add(u[e]), t = t.add(n);
		if (f = f.add(t), e !== 0) for (let e = 0; e < c; e++) f = f.double();
	}
	return f;
}
function gc(e) {
	return Gs(e.Fp), Es(e, {
		n: "bigint",
		h: "bigint",
		Gx: "field",
		Gy: "field"
	}, {
		nBitLength: "isSafeInteger",
		nByteLength: "isSafeInteger"
	}), Object.freeze({
		...Ys(e.n, e.nBitLength),
		...e,
		p: e.Fp.ORDER
	});
}
var _c, vc, yc, bc, xc = o((() => {
	oc(), Rs(), _c = BigInt(0), vc = BigInt(1), yc = /* @__PURE__ */ new WeakMap(), bc = /* @__PURE__ */ new WeakMap();
}));
// node_modules/@noble/curves/esm/abstract/weierstrass.js
function Sc(e) {
	e.lowS !== void 0 && us("lowS", e.lowS), e.prehash !== void 0 && us("prehash", e.prehash);
}
function Cc(e) {
	let t = gc(e);
	Es(t, {
		a: "field",
		b: "field"
	}, {
		allowInfinityPoint: "boolean",
		allowedPrivateKeyLengths: "array",
		clearCofactor: "function",
		fromBytes: "function",
		isTorsionFree: "function",
		toBytes: "function",
		wrapPrivateKey: "boolean"
	});
	let { endo: n, Fp: r, a: i } = t;
	if (n) {
		if (!r.eql(i, r.ZERO)) throw Error("invalid endo: CURVE.a must be 0");
		if (typeof n != "object" || typeof n.beta != "bigint" || typeof n.splitScalar != "function") throw Error("invalid endo: expected \"beta\": bigint and \"splitScalar\": function");
	}
	return Object.freeze({ ...t });
}
function wc(e, t) {
	return ps(vs(e, t));
}
function Tc(e) {
	let t = Cc(e), { Fp: n } = t, r = Xs(t.n, t.nBitLength), i = t.toBytes || ((e, t, r) => {
		let i = t.toAffine();
		return bs(Uint8Array.from([4]), n.toBytes(i.x), n.toBytes(i.y));
	}), a = t.fromBytes || ((e) => {
		let t = e.subarray(1);
		return {
			x: n.fromBytes(t.subarray(0, n.BYTES)),
			y: n.fromBytes(t.subarray(n.BYTES, 2 * n.BYTES))
		};
	});
	function o(e) {
		let { a: r, b: i } = t, a = n.sqr(e), o = n.mul(a, e);
		return n.add(n.add(o, n.mul(e, r)), i);
	}
	function s(e, t) {
		let r = n.sqr(t), i = o(e);
		return n.eql(r, i);
	}
	if (!s(t.Gx, t.Gy)) throw Error("bad curve params: generator point");
	let c = n.mul(n.pow(t.a, Pc), Fc), l = n.mul(n.sqr(t.b), BigInt(27));
	if (n.is0(n.add(c, l))) throw Error("bad curve params: a or b");
	function u(e) {
		return Ss(e, K, t.n);
	}
	function d(e) {
		let { allowedPrivateKeyLengths: n, nByteLength: r, wrapPrivateKey: i, n: a } = t;
		if (n && typeof e != "bigint") {
			if (cs(e) && (e = ps(e)), typeof e != "string" || !n.includes(e.length)) throw Error("invalid private key");
			e = e.padStart(r * 2, "0");
		}
		let o;
		try {
			o = typeof e == "bigint" ? e : gs(H("private key", e, r));
		} catch {
			throw Error("invalid private key, expected hex or " + r + " bytes, got " + typeof e);
		}
		return i && (o = U(o, a)), Cs("private key", o, K, a), o;
	}
	function f(e) {
		if (!(e instanceof h)) throw Error("ProjectivePoint expected");
	}
	let p = Ds((e, t) => {
		let { px: r, py: i, pz: a } = e;
		if (n.eql(a, n.ONE)) return {
			x: r,
			y: i
		};
		let o = e.is0();
		t ??= o ? n.ONE : n.inv(a);
		let s = n.mul(r, t), c = n.mul(i, t), l = n.mul(a, t);
		if (o) return {
			x: n.ZERO,
			y: n.ZERO
		};
		if (!n.eql(l, n.ONE)) throw Error("invZ was invalid");
		return {
			x: s,
			y: c
		};
	}), m = Ds((e) => {
		if (e.is0()) {
			if (t.allowInfinityPoint && !n.is0(e.py)) return;
			throw Error("bad point: ZERO");
		}
		let { x: r, y: i } = e.toAffine();
		if (!n.isValid(r) || !n.isValid(i)) throw Error("bad point: x or y not FE");
		if (!s(r, i)) throw Error("bad point: equation left != right");
		if (!e.isTorsionFree()) throw Error("bad point: not in prime-order subgroup");
		return !0;
	});
	class h {
		constructor(e, t, r) {
			if (e == null || !n.isValid(e)) throw Error("x required");
			if (t == null || !n.isValid(t) || n.is0(t)) throw Error("y required");
			if (r == null || !n.isValid(r)) throw Error("z required");
			this.px = e, this.py = t, this.pz = r, Object.freeze(this);
		}
		static fromAffine(e) {
			let { x: t, y: r } = e || {};
			if (!e || !n.isValid(t) || !n.isValid(r)) throw Error("invalid affine point");
			if (e instanceof h) throw Error("projective point not allowed");
			let i = (e) => n.eql(e, n.ZERO);
			return i(t) && i(r) ? h.ZERO : new h(t, r, n.ONE);
		}
		get x() {
			return this.toAffine().x;
		}
		get y() {
			return this.toAffine().y;
		}
		static normalizeZ(e) {
			let t = qs(n, e.map((e) => e.pz));
			return e.map((e, n) => e.toAffine(t[n])).map(h.fromAffine);
		}
		static fromHex(e) {
			let t = h.fromAffine(a(H("pointHex", e)));
			return t.assertValidity(), t;
		}
		static fromPrivateKey(e) {
			return h.BASE.multiply(d(e));
		}
		static msm(e, t) {
			return hc(h, r, e, t);
		}
		_setWindowSize(e) {
			v.setWindowSize(this, e);
		}
		assertValidity() {
			m(this);
		}
		hasEvenY() {
			let { y: e } = this.toAffine();
			if (n.isOdd) return !n.isOdd(e);
			throw Error("Field doesn't support isOdd");
		}
		equals(e) {
			f(e);
			let { px: t, py: r, pz: i } = this, { px: a, py: o, pz: s } = e, c = n.eql(n.mul(t, s), n.mul(a, i)), l = n.eql(n.mul(r, s), n.mul(o, i));
			return c && l;
		}
		negate() {
			return new h(this.px, n.neg(this.py), this.pz);
		}
		double() {
			let { a: e, b: r } = t, i = n.mul(r, Pc), { px: a, py: o, pz: s } = this, c = n.ZERO, l = n.ZERO, u = n.ZERO, d = n.mul(a, a), f = n.mul(o, o), p = n.mul(s, s), m = n.mul(a, o);
			return m = n.add(m, m), u = n.mul(a, s), u = n.add(u, u), c = n.mul(e, u), l = n.mul(i, p), l = n.add(c, l), c = n.sub(f, l), l = n.add(f, l), l = n.mul(c, l), c = n.mul(m, c), u = n.mul(i, u), p = n.mul(e, p), m = n.sub(d, p), m = n.mul(e, m), m = n.add(m, u), u = n.add(d, d), d = n.add(u, d), d = n.add(d, p), d = n.mul(d, m), l = n.add(l, d), p = n.mul(o, s), p = n.add(p, p), d = n.mul(p, m), c = n.sub(c, d), u = n.mul(p, f), u = n.add(u, u), u = n.add(u, u), new h(c, l, u);
		}
		add(e) {
			f(e);
			let { px: r, py: i, pz: a } = this, { px: o, py: s, pz: c } = e, l = n.ZERO, u = n.ZERO, d = n.ZERO, p = t.a, m = n.mul(t.b, Pc), g = n.mul(r, o), _ = n.mul(i, s), v = n.mul(a, c), y = n.add(r, i), b = n.add(o, s);
			y = n.mul(y, b), b = n.add(g, _), y = n.sub(y, b), b = n.add(r, a);
			let x = n.add(o, c);
			return b = n.mul(b, x), x = n.add(g, v), b = n.sub(b, x), x = n.add(i, a), l = n.add(s, c), x = n.mul(x, l), l = n.add(_, v), x = n.sub(x, l), d = n.mul(p, b), l = n.mul(m, v), d = n.add(l, d), l = n.sub(_, d), d = n.add(_, d), u = n.mul(l, d), _ = n.add(g, g), _ = n.add(_, g), v = n.mul(p, v), b = n.mul(m, b), _ = n.add(_, v), v = n.sub(g, v), v = n.mul(p, v), b = n.add(b, v), g = n.mul(_, b), u = n.add(u, g), g = n.mul(x, b), l = n.mul(y, l), l = n.sub(l, g), g = n.mul(y, _), d = n.mul(x, d), d = n.add(d, g), new h(l, u, d);
		}
		subtract(e) {
			return this.add(e.negate());
		}
		is0() {
			return this.equals(h.ZERO);
		}
		wNAF(e) {
			return v.wNAFCached(this, e, h.normalizeZ);
		}
		multiplyUnsafe(e) {
			let { endo: r, n: i } = t;
			Cs("scalar", e, Mc, i);
			let a = h.ZERO;
			if (e === Mc) return a;
			if (this.is0() || e === K) return this;
			if (!r || v.hasPrecomputes(this)) return v.wNAFCachedUnsafe(this, e, h.normalizeZ);
			let { k1neg: o, k1: s, k2neg: c, k2: l } = r.splitScalar(e), u = a, d = a, f = this;
			for (; s > Mc || l > Mc;) s & K && (u = u.add(f)), l & K && (d = d.add(f)), f = f.double(), s >>= K, l >>= K;
			return o && (u = u.negate()), c && (d = d.negate()), d = new h(n.mul(d.px, r.beta), d.py, d.pz), u.add(d);
		}
		multiply(e) {
			let { endo: r, n: i } = t;
			Cs("scalar", e, K, i);
			let a, o;
			if (r) {
				let { k1neg: t, k1: i, k2neg: s, k2: c } = r.splitScalar(e), { p: l, f: u } = this.wNAF(i), { p: d, f } = this.wNAF(c);
				l = v.constTimeNegate(t, l), d = v.constTimeNegate(s, d), d = new h(n.mul(d.px, r.beta), d.py, d.pz), a = l.add(d), o = u.add(f);
			} else {
				let { p: t, f: n } = this.wNAF(e);
				a = t, o = n;
			}
			return h.normalizeZ([a, o])[0];
		}
		multiplyAndAddUnsafe(e, t, n) {
			let r = h.BASE, i = (e, t) => t === Mc || t === K || !e.equals(r) ? e.multiplyUnsafe(t) : e.multiply(t), a = i(this, t).add(i(e, n));
			return a.is0() ? void 0 : a;
		}
		toAffine(e) {
			return p(this, e);
		}
		isTorsionFree() {
			let { h: e, isTorsionFree: n } = t;
			if (e === K) return !0;
			if (n) return n(h, this);
			throw Error("isTorsionFree() has not been declared for the elliptic curve");
		}
		clearCofactor() {
			let { h: e, clearCofactor: n } = t;
			return e === K ? this : n ? n(h, this) : this.multiplyUnsafe(t.h);
		}
		toRawBytes(e = !0) {
			return us("isCompressed", e), this.assertValidity(), i(h, this, e);
		}
		toHex(e = !0) {
			return us("isCompressed", e), ps(this.toRawBytes(e));
		}
	}
	h.BASE = new h(t.Gx, t.Gy, n.ONE), h.ZERO = new h(n.ZERO, n.ONE, n.ZERO);
	let { endo: g, nBitLength: _ } = t, v = mc(h, g ? Math.ceil(_ / 2) : _);
	return {
		CURVE: t,
		ProjectivePoint: h,
		normPrivateKeyToScalar: d,
		weierstrassEquation: o,
		isWithinCurveOrder: u
	};
}
function Ec(e) {
	let t = gc(e);
	return Es(t, {
		hash: "hash",
		hmac: "function",
		randomBytes: "function"
	}, {
		bits2int: "function",
		bits2int_modN: "function",
		lowS: "boolean"
	}), Object.freeze({
		lowS: !0,
		...t
	});
}
function Dc(e) {
	let t = Ec(e), { Fp: n, n: r, nByteLength: i, nBitLength: a } = t, o = n.BYTES + 1, s = 2 * n.BYTES + 1;
	function c(e) {
		return U(e, r);
	}
	function l(e) {
		return Bs(e, r);
	}
	let { ProjectivePoint: u, normPrivateKeyToScalar: d, weierstrassEquation: f, isWithinCurveOrder: p } = Tc({
		...t,
		toBytes(e, t, r) {
			let i = t.toAffine(), a = n.toBytes(i.x), o = bs;
			return us("isCompressed", r), r ? o(Uint8Array.from([t.hasEvenY() ? 2 : 3]), a) : o(Uint8Array.from([4]), a, n.toBytes(i.y));
		},
		fromBytes(e) {
			let t = e.length, r = e[0], i = e.subarray(1);
			if (t === o && (r === 2 || r === 3)) {
				let e = gs(i);
				if (!Ss(e, K, n.ORDER)) throw Error("Point is not on curve");
				let t = f(e), a;
				try {
					a = n.sqrt(t);
				} catch (e) {
					let t = e instanceof Error ? ": " + e.message : "";
					throw Error("Point is not on curve" + t);
				}
				let o = (a & K) === K;
				return (r & 1) == 1 !== o && (a = n.neg(a)), {
					x: e,
					y: a
				};
			}
			if (t === s && r === 4) return {
				x: n.fromBytes(i.subarray(0, n.BYTES)),
				y: n.fromBytes(i.subarray(n.BYTES, 2 * n.BYTES))
			};
			{
				let e = o, n = s;
				throw Error("invalid Point, expected length of " + e + ", or uncompressed " + n + ", got " + t);
			}
		}
	});
	function m(e) {
		return e > r >> K;
	}
	function h(e) {
		return m(e) ? c(-e) : e;
	}
	let g = (e, t, n) => gs(e.slice(t, n));
	class _ {
		constructor(e, t, n) {
			Cs("r", e, K, r), Cs("s", t, K, r), this.r = e, this.s = t, n != null && (this.recovery = n), Object.freeze(this);
		}
		static fromCompact(e) {
			let t = i;
			return e = H("compactSignature", e, t * 2), new _(g(e, 0, t), g(e, t, 2 * t));
		}
		static fromDER(e) {
			let { r: t, s: n } = jc.toSig(H("DER", e));
			return new _(t, n);
		}
		assertValidity() {}
		addRecoveryBit(e) {
			return new _(this.r, this.s, e);
		}
		recoverPublicKey(e) {
			let { r, s: i, recovery: a } = this, o = C(H("msgHash", e));
			if (a == null || ![
				0,
				1,
				2,
				3
			].includes(a)) throw Error("recovery id invalid");
			let s = a === 2 || a === 3 ? r + t.n : r;
			if (s >= n.ORDER) throw Error("recovery id 2 or 3 invalid");
			let d = a & 1 ? "03" : "02", f = u.fromHex(d + wc(s, n.BYTES)), p = l(s), m = c(-o * p), h = c(i * p), g = u.BASE.multiplyAndAddUnsafe(f, m, h);
			if (!g) throw Error("point at infinify");
			return g.assertValidity(), g;
		}
		hasHighS() {
			return m(this.s);
		}
		normalizeS() {
			return this.hasHighS() ? new _(this.r, c(-this.s), this.recovery) : this;
		}
		toDERRawBytes() {
			return hs(this.toDERHex());
		}
		toDERHex() {
			return jc.hexFromSig(this);
		}
		toCompactRawBytes() {
			return hs(this.toCompactHex());
		}
		toCompactHex() {
			let e = i;
			return wc(this.r, e) + wc(this.s, e);
		}
	}
	let v = {
		isValidPrivateKey(e) {
			try {
				return d(e), !0;
			} catch {
				return !1;
			}
		},
		normPrivateKeyToScalar: d,
		randomPrivateKey: () => {
			let e = Qs(t.n);
			return $s(t.randomBytes(e), t.n);
		},
		precompute(e = 8, t = u.BASE) {
			return t._setWindowSize(e), t.multiply(BigInt(3)), t;
		}
	};
	function y(e, t = !0) {
		return u.fromPrivateKey(e).toRawBytes(t);
	}
	function b(e) {
		if (typeof e == "bigint") return !1;
		if (e instanceof u) return !0;
		let r = H("key", e).length, a = n.BYTES, o = a + 1, s = 2 * a + 1;
		if (!(t.allowedPrivateKeyLengths || i === o)) return r === o || r === s;
	}
	function x(e, t, n = !0) {
		if (b(e) === !0) throw Error("first arg must be private key");
		if (b(t) === !1) throw Error("second arg must be public key");
		return u.fromHex(t).multiply(d(e)).toRawBytes(n);
	}
	let S = t.bits2int || function(e) {
		if (e.length > 8192) throw Error("input is too large");
		let t = gs(e), n = e.length * 8 - a;
		return n > 0 ? t >> BigInt(n) : t;
	}, C = t.bits2int_modN || function(e) {
		return c(S(e));
	}, w = Ps(a);
	function T(e) {
		return Cs("num < 2^" + a, e, Mc, w), vs(e, i);
	}
	function ee(e, r, i = te) {
		if (["recovered", "canonical"].some((e) => e in i)) throw Error("sign() legacy options not supported");
		let { hash: a, randomBytes: o } = t, { lowS: s, prehash: f, extraEntropy: g } = i;
		s ??= !0, e = H("msgHash", e), Sc(i), f && (e = H("prehashed msgHash", a(e)));
		let v = C(e), y = d(r), b = [T(y), T(v)];
		if (g != null && g !== !1) {
			let e = g === !0 ? o(n.BYTES) : g;
			b.push(H("extraEntropy", e));
		}
		let x = bs(...b), w = v;
		function ee(e) {
			let t = S(e);
			if (!p(t)) return;
			let n = l(t), r = u.BASE.multiply(t).toAffine(), i = c(r.x);
			if (i === Mc) return;
			let a = c(n * c(w + i * y));
			if (a === Mc) return;
			let o = (r.x === i ? 0 : 2) | Number(r.y & K), d = a;
			return s && m(a) && (d = h(a), o ^= 1), new _(i, d, o);
		}
		return {
			seed: x,
			k2sig: ee
		};
	}
	let te = {
		lowS: t.lowS,
		prehash: !1
	}, ne = {
		lowS: t.lowS,
		prehash: !1
	};
	function re(e, n, r = te) {
		let { seed: i, k2sig: a } = ee(e, n, r), o = t;
		return Ts(o.hash.outputLen, o.nByteLength, o.hmac)(i, a);
	}
	u.BASE._setWindowSize(8);
	function ie(e, n, r, i = ne) {
		let a = e;
		n = H("msgHash", n), r = H("publicKey", r);
		let { lowS: o, prehash: s, format: d } = i;
		if (Sc(i), "strict" in i) throw Error("options.strict was renamed to lowS");
		if (d !== void 0 && d !== "compact" && d !== "der") throw Error("format must be compact or der");
		let f = typeof a == "string" || cs(a), p = !f && !d && typeof a == "object" && !!a && typeof a.r == "bigint" && typeof a.s == "bigint";
		if (!f && !p) throw Error("invalid signature, expected Uint8Array, hex string or Signature instance");
		let m, h;
		try {
			if (p && (m = new _(a.r, a.s)), f) {
				try {
					d !== "compact" && (m = _.fromDER(a));
				} catch (e) {
					if (!(e instanceof jc.Err)) throw e;
				}
				!m && d !== "der" && (m = _.fromCompact(a));
			}
			h = u.fromHex(r);
		} catch {
			return !1;
		}
		if (!m || o && m.hasHighS()) return !1;
		s && (n = t.hash(n));
		let { r: g, s: v } = m, y = C(n), b = l(v), x = c(y * b), S = c(g * b), w = u.BASE.multiplyAndAddUnsafe(h, x, S)?.toAffine();
		return w ? c(w.x) === g : !1;
	}
	return {
		CURVE: t,
		getPublicKey: y,
		getSharedSecret: x,
		sign: re,
		verify: ie,
		ProjectivePoint: u,
		Signature: _,
		utils: v
	};
}
function Oc(e, t) {
	let n = e.ORDER, r = Mc;
	for (let e = n - K; e % Nc === Mc; e /= Nc) r += K;
	let i = r, a = Nc << i - K - K, o = a * Nc, s = (n - K) / o, c = (s - K) / Nc, l = o - K, u = a, d = e.pow(t, s), f = e.pow(t, (s + K) / Nc), p = (t, n) => {
		let r = d, a = e.pow(n, l), o = e.sqr(a);
		o = e.mul(o, n);
		let s = e.mul(t, o);
		s = e.pow(s, c), s = e.mul(s, a), a = e.mul(s, n), o = e.mul(s, t);
		let p = e.mul(o, a);
		s = e.pow(p, u);
		let m = e.eql(s, e.ONE);
		a = e.mul(o, f), s = e.mul(p, r), o = e.cmov(a, o, m), p = e.cmov(s, p, m);
		for (let t = i; t > K; t--) {
			let n = t - Nc;
			n = Nc << n - K;
			let i = e.pow(p, n), s = e.eql(i, e.ONE);
			a = e.mul(o, r), r = e.mul(r, r), i = e.mul(p, r), o = e.cmov(a, o, s), p = e.cmov(i, p, s);
		}
		return {
			isValid: m,
			value: o
		};
	};
	if (e.ORDER % Fc === Pc) {
		let n = (e.ORDER - Pc) / Fc, r = e.sqrt(e.neg(t));
		p = (t, i) => {
			let a = e.sqr(i), o = e.mul(t, i);
			a = e.mul(a, o);
			let s = e.pow(a, n);
			s = e.mul(s, o);
			let c = e.mul(s, r), l = e.mul(e.sqr(s), i), u = e.eql(l, t);
			return {
				isValid: u,
				value: e.cmov(c, s, u)
			};
		};
	}
	return p;
}
function kc(e, t) {
	if (Gs(e), !e.isValid(t.A) || !e.isValid(t.B) || !e.isValid(t.Z)) throw Error("mapToCurveSimpleSWU: invalid opts");
	let n = Oc(e, t.Z);
	if (!e.isOdd) throw Error("Fp.isOdd is not implemented!");
	return (r) => {
		let i, a, o, s, c, l, u, d;
		i = e.sqr(r), i = e.mul(i, t.Z), a = e.sqr(i), a = e.add(a, i), o = e.add(a, e.ONE), o = e.mul(o, t.B), s = e.cmov(t.Z, e.neg(a), !e.eql(a, e.ZERO)), s = e.mul(s, t.A), a = e.sqr(o), l = e.sqr(s), c = e.mul(l, t.A), a = e.add(a, c), a = e.mul(a, o), l = e.mul(l, s), c = e.mul(l, t.B), a = e.add(a, c), u = e.mul(i, o);
		let { isValid: f, value: p } = n(a, l);
		d = e.mul(i, r), d = e.mul(d, p), u = e.cmov(u, o, f), d = e.cmov(d, p, f);
		let m = e.isOdd(r) === e.isOdd(d);
		d = e.cmov(e.neg(d), d, m);
		let h = qs(e, [s], !0)[0];
		return u = e.mul(u, h), {
			x: u,
			y: d
		};
	};
}
var Ac, jc, Mc, K, Nc, Pc, Fc, Ic = o((() => {
	xc(), oc(), Rs(), Ac = class extends Error {
		constructor(e = "") {
			super(e);
		}
	}, jc = {
		Err: Ac,
		_tlv: {
			encode: (e, t) => {
				let { Err: n } = jc;
				if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
				if (t.length & 1) throw new n("tlv.encode: unpadded data");
				let r = t.length / 2, i = ds(r);
				if (i.length / 2 & 128) throw new n("tlv.encode: long form length too big");
				let a = r > 127 ? ds(i.length / 2 | 128) : "";
				return ds(e) + a + i + t;
			},
			decode(e, t) {
				let { Err: n } = jc, r = 0;
				if (e < 0 || e > 256) throw new n("tlv.encode: wrong tag");
				if (t.length < 2 || t[r++] !== e) throw new n("tlv.decode: wrong tlv");
				let i = t[r++], a = !!(i & 128), o = 0;
				if (!a) o = i;
				else {
					let e = i & 127;
					if (!e) throw new n("tlv.decode(long): indefinite length not supported");
					if (e > 4) throw new n("tlv.decode(long): byte length is too big");
					let a = t.subarray(r, r + e);
					if (a.length !== e) throw new n("tlv.decode: length bytes not complete");
					if (a[0] === 0) throw new n("tlv.decode(long): zero leftmost byte");
					for (let e of a) o = o << 8 | e;
					if (r += e, o < 128) throw new n("tlv.decode(long): not minimal encoding");
				}
				let s = t.subarray(r, r + o);
				if (s.length !== o) throw new n("tlv.decode: wrong value length");
				return {
					v: s,
					l: t.subarray(r + o)
				};
			}
		},
		_int: {
			encode(e) {
				let { Err: t } = jc;
				if (e < Mc) throw new t("integer: negative integers are not allowed");
				let n = ds(e);
				if (Number.parseInt(n[0], 16) & 8 && (n = "00" + n), n.length & 1) throw new t("unexpected DER parsing assertion: unpadded hex");
				return n;
			},
			decode(e) {
				let { Err: t } = jc;
				if (e[0] & 128) throw new t("invalid signature integer: negative");
				if (e[0] === 0 && !(e[1] & 128)) throw new t("invalid signature integer: unnecessary leading zero");
				return gs(e);
			}
		},
		toSig(e) {
			let { Err: t, _int: n, _tlv: r } = jc, i = H("signature", e), { v: a, l: o } = r.decode(48, i);
			if (o.length) throw new t("invalid signature: left bytes after parsing");
			let { v: s, l: c } = r.decode(2, a), { v: l, l: u } = r.decode(2, c);
			if (u.length) throw new t("invalid signature: left bytes after parsing");
			return {
				r: n.decode(s),
				s: n.decode(l)
			};
		},
		hexFromSig(e) {
			let { _tlv: t, _int: n } = jc, r = t.encode(2, n.encode(e.r)) + t.encode(2, n.encode(e.s));
			return t.encode(48, r);
		}
	}, Mc = BigInt(0), K = BigInt(1), Nc = BigInt(2), Pc = BigInt(3), Fc = BigInt(4);
}));
// node_modules/@noble/curves/esm/_shortw_utils.js
function Lc(e) {
	return {
		hash: e,
		hmac: (t, ...n) => os(e, t, or(...n)),
		randomBytes: cr
	};
}
function Rc(e, t) {
	let n = (t) => Dc({
		...e,
		...Lc(t)
	});
	return {
		...n(t),
		create: n
	};
}
var zc = o((() => {
	ss(), fr(), Ic();
}));
// node_modules/@noble/curves/esm/abstract/hash-to-curve.js
function Bc(e, t) {
	if (Hc(e), Hc(t), e < 0 || e >= 1 << 8 * t) throw Error("invalid I2OSP input: " + e);
	let n = Array.from({ length: t }).fill(0);
	for (let r = t - 1; r >= 0; r--) n[r] = e & 255, e >>>= 8;
	return new Uint8Array(n);
}
function Vc(e, t) {
	let n = new Uint8Array(e.length);
	for (let r = 0; r < e.length; r++) n[r] = e[r] ^ t[r];
	return n;
}
function Hc(e) {
	if (!Number.isSafeInteger(e)) throw Error("number expected");
}
function Uc(e, t, n, r) {
	ls(e), ls(t), Hc(n), t.length > 255 && (t = r(bs(xs("H2C-OVERSIZE-DST-"), t)));
	let { outputLen: i, blockLen: a } = r, o = Math.ceil(n / i);
	if (n > 65535 || o > 255) throw Error("expand_message_xmd: invalid lenInBytes");
	let s = bs(t, Bc(t.length, 1)), c = Bc(0, a), l = Bc(n, 2), u = Array(o), d = r(bs(c, e, l, Bc(0, 1), s));
	u[0] = r(bs(d, Bc(1, 1), s));
	for (let e = 1; e <= o; e++) {
		let t = [
			Vc(d, u[e - 1]),
			Bc(e + 1, 1),
			s
		];
		u[e] = r(bs(...t));
	}
	return bs(...u).slice(0, n);
}
function Wc(e, t, n, r, i) {
	if (ls(e), ls(t), Hc(n), t.length > 255) {
		let e = Math.ceil(2 * r / 8);
		t = i.create({ dkLen: e }).update(xs("H2C-OVERSIZE-DST-")).update(t).digest();
	}
	if (n > 65535 || t.length > 255) throw Error("expand_message_xof: invalid lenInBytes");
	return i.create({ dkLen: n }).update(e).update(Bc(n, 2)).update(t).update(Bc(t.length, 1)).digest();
}
function Gc(e, t, n) {
	Es(n, {
		DST: "stringOrUint8Array",
		p: "bigint",
		m: "isSafeInteger",
		k: "isSafeInteger",
		hash: "hash"
	});
	let { p: r, k: i, m: a, hash: o, expand: s, DST: c } = n;
	ls(e), Hc(t);
	let l = typeof c == "string" ? xs(c) : c, u = r.toString(2).length, d = Math.ceil((u + i) / 8), f = t * a * d, p;
	if (s === "xmd") p = Uc(e, l, f, o);
	else if (s === "xof") p = Wc(e, l, f, i, o);
	else if (s === "_internal_pass") p = e;
	else throw Error("expand must be \"xmd\" or \"xof\"");
	let m = Array(t);
	for (let e = 0; e < t; e++) {
		let t = Array(a);
		for (let n = 0; n < a; n++) {
			let i = d * (n + e * a), o = p.subarray(i, i + d);
			t[n] = U(Jc(o), r);
		}
		m[e] = t;
	}
	return m;
}
function Kc(e, t) {
	let n = t.map((e) => Array.from(e).reverse());
	return (t, r) => {
		let [i, a, o, s] = n.map((n) => n.reduce((n, r) => e.add(e.mul(n, t), r))), [c, l] = qs(e, [a, s], !0);
		return t = e.mul(i, c), r = e.mul(r, e.mul(o, l)), {
			x: t,
			y: r
		};
	};
}
function qc(e, t, n) {
	if (typeof t != "function") throw Error("mapToCurve() must be defined");
	function r(n) {
		return e.fromAffine(t(n));
	}
	function i(t) {
		let n = t.clearCofactor();
		return n.equals(e.ZERO) ? e.ZERO : (n.assertValidity(), n);
	}
	return {
		defaults: n,
		hashToCurve(e, t) {
			let a = Gc(e, 2, {
				...n,
				DST: n.DST,
				...t
			}), o = r(a[0]), s = r(a[1]);
			return i(o.add(s));
		},
		encodeToCurve(e, t) {
			return i(r(Gc(e, 1, {
				...n,
				DST: n.encodeDST,
				...t
			})[0]));
		},
		mapToCurve(e) {
			if (!Array.isArray(e)) throw Error("expected array of bigints");
			for (let t of e) if (typeof t != "bigint") throw Error("expected array of bigints");
			return i(r(e));
		}
	};
}
var Jc, Yc = o((() => {
	oc(), Rs(), Jc = gs;
})), Xc = /* @__PURE__ */ c({
	encodeToCurve: () => El,
	hashToCurve: () => Tl,
	schnorr: () => xl,
	secp256k1: () => fl,
	secp256k1_hasher: () => wl
});
function Zc(e) {
	let t = al, n = BigInt(3), r = BigInt(6), i = BigInt(11), a = BigInt(22), o = BigInt(23), s = BigInt(44), c = BigInt(88), l = e * e * e % t, u = l * l * e % t, d = zs(zs(zs(u, n, t) * u % t, n, t) * u % t, ll, t) * l % t, f = zs(d, i, t) * d % t, p = zs(f, a, t) * f % t, m = zs(p, s, t) * p % t, h = zs(zs(zs(zs(zs(zs(m, c, t) * m % t, s, t) * p % t, n, t) * u % t, o, t) * f % t, r, t) * l % t, ll, t);
	if (!dl.eql(dl.sqr(h), e)) throw Error("Cannot find square root");
	return h;
}
function Qc(e, ...t) {
	let n = pl[e];
	if (n === void 0) {
		let t = rs(Uint8Array.from(e, (e) => e.charCodeAt(0)));
		n = bs(t, t), pl[e] = n;
	}
	return rs(bs(n, ...t));
}
function $c(e) {
	let t = fl.utils.normPrivateKeyToScalar(e), n = vl.fromPrivateKey(t);
	return {
		scalar: n.hasEvenY() ? t : _l(-t),
		bytes: ml(n)
	};
}
function el(e) {
	Cs("x", e, cl, al);
	let t = gl(e * e), n = Zc(gl(t * e + BigInt(7)));
	n % ll !== sl && (n = gl(-n));
	let r = new vl(e, n, cl);
	return r.assertValidity(), r;
}
function tl(...e) {
	return _l(bl(Qc("BIP0340/challenge", ...e)));
}
function nl(e) {
	return $c(e).bytes;
}
function rl(e, t, n = cr(32)) {
	let r = H("message", e), { bytes: i, scalar: a } = $c(t), o = H("auxRand", n, 32), s = Qc("BIP0340/nonce", hl(a ^ bl(Qc("BIP0340/aux", o))), i, r), c = _l(bl(s));
	if (c === sl) throw Error("sign failed: k is zero");
	let { bytes: l, scalar: u } = $c(c), d = tl(l, i, r), f = /* @__PURE__ */ new Uint8Array(64);
	if (f.set(l, 0), f.set(hl(_l(u + d * a)), 32), !il(f, r, i)) throw Error("sign: Invalid signature produced");
	return f;
}
function il(e, t, n) {
	let r = H("signature", e, 64), i = H("message", t), a = H("publicKey", n, 32);
	try {
		let e = el(bl(a)), t = bl(r.subarray(0, 32));
		if (!Ss(t, cl, al)) return !1;
		let n = bl(r.subarray(32, 64));
		if (!Ss(n, cl, ol)) return !1;
		let o = tl(hl(t), ml(e), i), s = yl(e, n, _l(-o));
		return !(!s || !s.hasEvenY() || s.toAffine().x !== t);
	} catch {
		return !1;
	}
}
var al, ol, sl, cl, ll, ul, dl, fl, pl, ml, hl, gl, _l, vl, yl, bl, xl, Sl, Cl, wl, Tl, El, Dl = o((() => {
	is(), fr(), zc(), Yc(), oc(), Rs(), Ic(), al = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"), ol = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"), sl = BigInt(0), cl = BigInt(1), ll = BigInt(2), ul = (e, t) => (e + t / ll) / t, dl = Xs(al, void 0, void 0, { sqrt: Zc }), fl = Rc({
		a: sl,
		b: BigInt(7),
		Fp: dl,
		n: ol,
		Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
		Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
		h: BigInt(1),
		lowS: !0,
		endo: {
			beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
			splitScalar: (e) => {
				let t = ol, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -cl * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), i = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), a = n, o = BigInt("0x100000000000000000000000000000000"), s = ul(a * e, t), c = ul(-r * e, t), l = U(e - s * n - c * i, t), u = U(-s * r - c * a, t), d = l > o, f = u > o;
				if (d && (l = t - l), f && (u = t - u), l > o || u > o) throw Error("splitScalar: Endomorphism failed, k=" + e);
				return {
					k1neg: d,
					k1: l,
					k2neg: f,
					k2: u
				};
			}
		}
	}, rs), pl = {}, ml = (e) => e.toRawBytes(!0).slice(1), hl = (e) => vs(e, 32), gl = (e) => U(e, al), _l = (e) => U(e, ol), vl = fl.ProjectivePoint, yl = (e, t, n) => vl.BASE.multiplyAndAddUnsafe(e, t, n), bl = gs, xl = {
		getPublicKey: nl,
		sign: rl,
		verify: il,
		utils: {
			randomPrivateKey: fl.utils.randomPrivateKey,
			lift_x: el,
			pointToBytes: ml,
			numberToBytesBE: vs,
			bytesToNumberBE: gs,
			taggedHash: Qc,
			mod: U
		}
	}, Sl = /* @__PURE__ */ Kc(dl, [
		[
			"0x8e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38daaaaa8c7",
			"0x7d3d4c80bc321d5b9f315cea7fd44c5d595d2fc0bf63b92dfff1044f17c6581",
			"0x534c328d23f234e6e2a413deca25caece4506144037c40314ecbd0b53d9dd262",
			"0x8e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38daaaaa88c"
		],
		[
			"0xd35771193d94918a9ca34ccbb7b640dd86cd409542f8487d9fe6b745781eb49b",
			"0xedadc6f64383dc1df7c4b2d51b54225406d36b641f5e41bbc52a56612a8c6d14",
			"0x0000000000000000000000000000000000000000000000000000000000000001"
		],
		[
			"0x4bda12f684bda12f684bda12f684bda12f684bda12f684bda12f684b8e38e23c",
			"0xc75e0c32d5cb7c0fa9d0a54b12a0a6d5647ab046d686da6fdffc90fc201d71a3",
			"0x29a6194691f91a73715209ef6512e576722830a201be2018a765e85a9ecee931",
			"0x2f684bda12f684bda12f684bda12f684bda12f684bda12f684bda12f38e38d84"
		],
		[
			"0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffff93b",
			"0x7a06534bb8bdb49fd5e9e6632722c2989467c1bfc8e8d978dfb425d2685c2573",
			"0x6484aa716545ca2cf3a70c3fa8fe337e0a3d21162f0d6299a7bf8192bfd2a76f",
			"0x0000000000000000000000000000000000000000000000000000000000000001"
		]
	].map((e) => e.map((e) => BigInt(e)))), Cl = /* @__PURE__ */ kc(dl, {
		A: BigInt("0x3f8731abdd661adca08a5558f0f5d272e953d363cb6f0e5d405447c01a444533"),
		B: BigInt("1771"),
		Z: dl.create(BigInt("-11"))
	}), wl = /* @__PURE__ */ qc(fl.ProjectivePoint, (e) => {
		let { x: t, y: n } = Cl(dl.create(e[0]));
		return Sl(t, n);
	}, {
		DST: "secp256k1_XMD:SHA-256_SSWU_RO_",
		encodeDST: "secp256k1_XMD:SHA-256_SSWU_NU_",
		p: dl.ORDER,
		m: 1,
		k: 128,
		expand: "xmd",
		hash: rs
	}), Tl = wl.hashToCurve, El = wl.encodeToCurve;
}));
yn(), N();
async function Ol({ hash: e, signature: t }) {
	let n = $t(e) ? e : bn(e), { secp256k1: r } = await Promise.resolve().then(() => (Dl(), Xc));
	return `0x${(() => {
		if (typeof t == "object" && "r" in t && "s" in t) {
			let { r: e, s: n, v: i, yParity: a } = t, o = a === void 0 && i !== void 0 && i >= 35n ? +(i % 2n == 0n) : kl(Number(a ?? i));
			return new r.Signature(gn(e), gn(n)).addRecoveryBit(o);
		}
		let e = $t(t) ? t : bn(t);
		if (D(e) !== 65) throw Error("invalid signature length");
		let n = kl(vn(`0x${e.slice(130)}`));
		return r.Signature.fromCompact(e.substring(2, 130)).addRecoveryBit(n);
	})().recoverPublicKey(n.substring(2)).toHex(!1)}`;
}
function kl(e) {
	if (e === 0 || e === 1) return e;
	if (e === 27) return 0;
	if (e === 28) return 1;
	throw Error("Invalid yParityOrV value");
}
// node_modules/viem/_esm/utils/signature/recoverAddress.js
async function Al({ hash: e, signature: t }) {
	return Ko(await Ol({
		hash: e,
		signature: t
	}));
}
k(), ea(), P(), N();
function jl(e, t = "hex") {
	if (t === "hex") return ["0x", Nl(e)].join("");
	let n = Fl(e), r = Qi(new Uint8Array(n.length));
	return n.encode(r), t === "hex" ? j(r.bytes) : r.bytes;
}
var Ml = /^0x[0-9a-fA-F]*$/;
function Nl(e) {
	if (Array.isArray(e)) {
		let t = "";
		for (let n of e) t += Nl(n);
		return Pl(t.length / 2, 192) + t;
	}
	let t = (() => {
		if (typeof e == "string" && Ml.test(e)) {
			let t = e.slice(2).toLowerCase();
			return t.length % 2 ? `0${t}` : t;
		}
		if (e instanceof Uint8Array) return j(e).slice(2);
	})();
	if (t === void 0) {
		let t = Ll(e), n = Qi(new Uint8Array(t.length));
		return t.encode(n), j(n.bytes).slice(2);
	}
	return t.length === 2 && t < "80" ? t : Pl(t.length / 2, 128) + t;
}
function Pl(e, t) {
	if (e <= 55) return (t + e).toString(16);
	let n = Rl(e);
	return (t + 55 + n).toString(16) + e.toString(16).padStart(n * 2, "0");
}
function Fl(e) {
	return Array.isArray(e) ? Il(e.map((e) => Fl(e))) : Ll(e);
}
function Il(e) {
	let t = e.reduce((e, t) => e + t.length, 0), n = Rl(t);
	return {
		length: t <= 55 ? 1 + t : 1 + n + t,
		encode(r) {
			t <= 55 ? r.pushByte(192 + t) : (r.pushByte(247 + n), n === 1 ? r.pushUint8(t) : n === 2 ? r.pushUint16(t) : n === 3 ? r.pushUint24(t) : r.pushUint32(t));
			for (let { encode: t } of e) t(r);
		}
	};
}
function Ll(e) {
	let t = typeof e == "string" ? kn(e) : e, n = Rl(t.length);
	return {
		length: t.length === 1 && t[0] < 128 ? 1 : t.length <= 55 ? 1 + t.length : 1 + n + t.length,
		encode(e) {
			t.length === 1 && t[0] < 128 ? e.pushBytes(t) : t.length <= 55 ? (e.pushByte(128 + t.length), e.pushBytes(t)) : (e.pushByte(183 + n), n === 1 ? e.pushUint8(t.length) : n === 2 ? e.pushUint16(t.length) : n === 3 ? e.pushUint24(t.length) : e.pushUint32(t.length), e.pushBytes(t));
		}
	};
}
function Rl(e) {
	if (e < 256) return 1;
	if (e < 2 ** 16) return 2;
	if (e < 2 ** 24) return 3;
	if (e < 2 ** 32) return 4;
	throw new O("Length is too large.");
}
P(), N(), Mr();
function zl(e) {
	let { chainId: t, nonce: n, to: r } = e, i = e.contractAddress ?? e.address, a = F(ri(["0x05", jl([
		t ? M(t) : "0x",
		i,
		n ? M(n) : "0x"
	])]));
	return r === "bytes" ? kn(a) : a;
}
// node_modules/viem/_esm/utils/authorization/recoverAuthorizationAddress.js
Xa();
async function Bl(e) {
	let { authorization: t } = e, n = e.signature ?? t;
	if (typeof n == "object" && typeof n.yParity == "number" && n.yParity !== 0 && n.yParity !== 1) throw new Ua({ yParity: BigInt(n.yParity) });
	return Al({
		hash: zl(t),
		signature: n
	});
}
Na(), Fa(), k(), Xa();
var Vl = class extends O {
	cause;
	constructor(e, { account: t, docsPath: n, chain: r, data: i, gas: a, gasPrice: o, maxFeePerGas: s, maxPriorityFeePerGas: c, nonce: l, to: u, value: d }) {
		let f = Va({
			from: t?.address,
			to: u,
			value: d !== void 0 && `${Ma(d)} ${r?.nativeCurrency?.symbol || "ETH"}`,
			data: i,
			gas: a,
			gasPrice: o !== void 0 && `${Pa(o)} gwei`,
			maxFeePerGas: s !== void 0 && `${Pa(s)} gwei`,
			maxPriorityFeePerGas: c !== void 0 && `${Pa(c)} gwei`,
			nonce: l
		});
		super(e.shortMessage, {
			cause: e,
			docsPath: n,
			metaMessages: [
				...e.metaMessages ? [...e.metaMessages, " "] : [],
				"Estimate Gas Arguments:",
				f
			].filter(Boolean),
			name: "EstimateGasExecutionError"
		}), this.cause = e;
	}
}, Hl, Ul, Wl, Gl, Kl, ql, Jl, Yl, Xl, Zl, Ql, $l, eu = o((() => {
	Fa(), k(), Hl = class extends O {
		static code = 3;
		static nodeMessage = /execution reverted|gas required exceeds allowance/;
		constructor({ cause: e, message: t } = {}) {
			let n = t?.replace("execution reverted: ", "")?.replace("execution reverted", "");
			super(`Execution reverted ${n ? `with reason: ${n}` : "for an unknown reason"}.`, {
				cause: e,
				name: "ExecutionRevertedError"
			});
		}
	}, Ul = class extends O {
		static nodeMessage = /max fee per gas higher than 2\^256-1|fee cap higher than 2\^256-1/;
		constructor({ cause: e, maxFeePerGas: t } = {}) {
			super(`The fee cap (\`maxFeePerGas\`${typeof t == "bigint" ? ` = ${Pa(t)} gwei` : ""}) cannot be higher than the maximum allowed value (2^256-1).`, {
				cause: e,
				name: "FeeCapTooHighError"
			});
		}
	}, Wl = class extends O {
		static nodeMessage = /max fee per gas less than block base fee|fee cap less than block base fee|transaction is outdated/;
		constructor({ cause: e, maxFeePerGas: t } = {}) {
			super(`The fee cap (\`maxFeePerGas\`${typeof t == "bigint" ? ` = ${Pa(t)} gwei` : ""}) cannot be lower than the block base fee.`, {
				cause: e,
				name: "FeeCapTooLowError"
			});
		}
	}, Gl = class extends O {
		static nodeMessage = /nonce too high/;
		constructor({ cause: e, nonce: t } = {}) {
			super(`Nonce provided for the transaction ${t ? `(${t}) ` : ""}is higher than the next one expected.`, {
				cause: e,
				name: "NonceTooHighError"
			});
		}
	}, Kl = class extends O {
		static nodeMessage = /nonce too low|transaction already imported|already known/;
		constructor({ cause: e, nonce: t } = {}) {
			super([`Nonce provided for the transaction ${t ? `(${t}) ` : ""}is lower than the current nonce of the account.`, "Try increasing the nonce or find the latest nonce with `getTransactionCount`."].join("\n"), {
				cause: e,
				name: "NonceTooLowError"
			});
		}
	}, ql = class extends O {
		static nodeMessage = /nonce has max value/;
		constructor({ cause: e, nonce: t } = {}) {
			super(`Nonce provided for the transaction ${t ? `(${t}) ` : ""}exceeds the maximum allowed nonce.`, {
				cause: e,
				name: "NonceMaxValueError"
			});
		}
	}, Jl = class extends O {
		static nodeMessage = /insufficient funds|exceeds transaction sender account balance|outoffunds/;
		constructor({ cause: e } = {}) {
			super("The total cost (gas * gas fee + value) of executing this transaction exceeds the balance of the account.", {
				cause: e,
				metaMessages: [
					"This error could arise when the account does not have enough funds to:",
					" - pay for the total gas fee,",
					" - pay for the value to send.",
					" ",
					"The cost of the transaction is calculated as `gas * gas fee + value`, where:",
					" - `gas` is the amount of gas needed for transaction to execute,",
					" - `gas fee` is the gas fee,",
					" - `value` is the amount of ether to send to the recipient."
				],
				name: "InsufficientFundsError"
			});
		}
	}, Yl = class extends O {
		static nodeMessage = /intrinsic gas too high|gas limit reached/;
		constructor({ cause: e, gas: t } = {}) {
			super(`The amount of gas ${t ? `(${t}) ` : ""}provided for the transaction exceeds the limit allowed for the block.`, {
				cause: e,
				name: "IntrinsicGasTooHighError"
			});
		}
	}, Xl = class extends O {
		static nodeMessage = /intrinsic gas too low/;
		constructor({ cause: e, gas: t } = {}) {
			super(`The amount of gas ${t ? `(${t}) ` : ""}provided for the transaction is too low.`, {
				cause: e,
				name: "IntrinsicGasTooLowError"
			});
		}
	}, Zl = class extends O {
		static nodeMessage = /transaction type not valid/;
		constructor({ cause: e }) {
			super("The transaction type is not supported for this chain.", {
				cause: e,
				name: "TransactionTypeNotSupportedError"
			});
		}
	}, Ql = class extends O {
		static nodeMessage = /max priority fee per gas higher than max fee per gas|tip higher than fee cap/;
		constructor({ cause: e, maxPriorityFeePerGas: t, maxFeePerGas: n } = {}) {
			super([`The provided tip (\`maxPriorityFeePerGas\`${typeof t == "bigint" ? ` = ${Pa(t)} gwei` : ""}) cannot be higher than the fee cap (\`maxFeePerGas\`${typeof n == "bigint" ? ` = ${Pa(n)} gwei` : ""}).`].join("\n"), {
				cause: e,
				name: "TipAboveFeeCapError"
			});
		}
	}, $l = class extends O {
		constructor({ cause: e }) {
			super(`An error occurred while executing: ${e?.shortMessage}`, {
				cause: e,
				name: "UnknownNodeError"
			});
		}
	};
}));
// node_modules/viem/_esm/utils/errors/getNodeError.js
function tu(e, t) {
	let n = (e.details || "").toLowerCase(), r = e instanceof O ? e.walk((e) => e?.code === Hl.code) : e;
	return r instanceof O ? new Hl({
		cause: e,
		message: r.details
	}) : Hl.nodeMessage.test(n) ? new Hl({
		cause: e,
		message: e.details
	}) : Ul.nodeMessage.test(n) ? new Ul({
		cause: e,
		maxFeePerGas: t?.maxFeePerGas
	}) : Wl.nodeMessage.test(n) ? new Wl({
		cause: e,
		maxFeePerGas: t?.maxFeePerGas
	}) : Gl.nodeMessage.test(n) ? new Gl({
		cause: e,
		nonce: t?.nonce
	}) : Kl.nodeMessage.test(n) ? new Kl({
		cause: e,
		nonce: t?.nonce
	}) : ql.nodeMessage.test(n) ? new ql({
		cause: e,
		nonce: t?.nonce
	}) : Jl.nodeMessage.test(n) ? new Jl({ cause: e }) : Yl.nodeMessage.test(n) ? new Yl({
		cause: e,
		gas: t?.gas
	}) : Xl.nodeMessage.test(n) ? new Xl({
		cause: e,
		gas: t?.gas
	}) : Zl.nodeMessage.test(n) ? new Zl({ cause: e }) : Ql.nodeMessage.test(n) ? new Ql({
		cause: e,
		maxFeePerGas: t?.maxFeePerGas,
		maxPriorityFeePerGas: t?.maxPriorityFeePerGas
	}) : new $l({ cause: e });
}
var nu = o((() => {
	k(), eu();
}));
eu(), nu();
function ru(e, { docsPath: t, ...n }) {
	return new Vl((() => {
		let t = tu(e, n);
		return t instanceof $l ? e : t;
	})(), {
		docsPath: t,
		...n
	});
}
// node_modules/viem/_esm/utils/formatters/extract.js
function iu(e, { format: t }) {
	if (!t) return {};
	let n = {};
	function r(t) {
		let i = Object.keys(t);
		for (let a of i) a in e && (n[a] = e[a]), t[a] && typeof t[a] == "object" && !Array.isArray(t[a]) && r(t[a]);
	}
	return r(t(e || {})), n;
}
// node_modules/viem/_esm/utils/formatters/transactionRequest.js
function au(e, t) {
	let n = {};
	return e.authorizationList !== void 0 && (n.authorizationList = ou(e.authorizationList)), e.accessList !== void 0 && (n.accessList = e.accessList), e.blobVersionedHashes !== void 0 && (n.blobVersionedHashes = e.blobVersionedHashes), e.blobs !== void 0 && (n.blobs = typeof e.blobs[0] == "string" ? e.blobs : e.blobs.map((e) => j(e))), e.data !== void 0 && (n.data = e.data), e.account && (n.from = e.account.address), e.from !== void 0 && (n.from = e.from), e.gas !== void 0 && (n.gas = M(e.gas)), e.gasPrice !== void 0 && (n.gasPrice = M(e.gasPrice)), e.maxFeePerBlobGas !== void 0 && (n.maxFeePerBlobGas = M(e.maxFeePerBlobGas)), e.maxFeePerGas !== void 0 && (n.maxFeePerGas = M(e.maxFeePerGas)), e.maxPriorityFeePerGas !== void 0 && (n.maxPriorityFeePerGas = M(e.maxPriorityFeePerGas)), e.nonce !== void 0 && (n.nonce = M(e.nonce)), e.to !== void 0 && (n.to = e.to), e.type !== void 0 && (n.type = su[e.type]), e.value !== void 0 && (n.value = M(e.value)), n;
}
function ou(e) {
	return e.map((e) => ({
		address: e.address,
		r: e.r ? M(BigInt(e.r)) : e.r,
		s: e.s ? M(BigInt(e.s)) : e.s,
		chainId: M(e.chainId),
		nonce: M(e.nonce),
		...e.yParity === void 0 ? {} : { yParity: M(e.yParity) },
		...e.v !== void 0 && e.yParity === void 0 ? { v: M(e.v) } : {}
	}));
}
var su, cu = o((() => {
	N(), su = {
		legacy: "0x0",
		eip2930: "0x1",
		eip1559: "0x2",
		eip4844: "0x3",
		eip7702: "0x4"
	};
}));
// node_modules/viem/_esm/utils/stateOverride.js
function lu(e) {
	if (e && e.length !== 0) return e.reduce((e, { slot: t, value: n }) => {
		if (t.length !== 66) throw new nn({
			size: t.length,
			targetSize: 66,
			type: "hex"
		});
		if (n.length !== 66) throw new nn({
			size: n.length,
			targetSize: 66,
			type: "hex"
		});
		return e[t] = n, e;
	}, {});
}
function uu(e) {
	let { balance: t, nonce: n, state: r, stateDiff: i, code: a } = e, o = {};
	if (a !== void 0 && (o.code = a), t !== void 0 && (o.balance = M(t)), n !== void 0 && (o.nonce = M(n)), r !== void 0 && (o.state = lu(r)), i !== void 0) {
		if (o.state) throw new za();
		o.stateDiff = lu(i);
	}
	return o;
}
function du(e) {
	if (!e) return;
	let t = {}, n = /* @__PURE__ */ new Set();
	for (let { address: r, ...i } of e) {
		if (!L(r, { strict: !1 })) throw new qr({ address: r });
		let e = r.toLowerCase();
		if (n.has(e)) throw new Ra({ address: r });
		n.add(e), t[r] = uu(i);
	}
	return t;
}
var fu = o((() => {
	Jr(), rn(), Ba(), ei(), N();
})), pu, mu = o((() => {
	2n ** (8n - 1n) - 1n, 2n ** (16n - 1n) - 1n, 2n ** (24n - 1n) - 1n, 2n ** (32n - 1n) - 1n, 2n ** (40n - 1n) - 1n, 2n ** (48n - 1n) - 1n, 2n ** (56n - 1n) - 1n, 2n ** (64n - 1n) - 1n, 2n ** (72n - 1n) - 1n, 2n ** (80n - 1n) - 1n, 2n ** (88n - 1n) - 1n, 2n ** (96n - 1n) - 1n, 2n ** (104n - 1n) - 1n, 2n ** (112n - 1n) - 1n, 2n ** (120n - 1n) - 1n, 2n ** (128n - 1n) - 1n, 2n ** (136n - 1n) - 1n, 2n ** (144n - 1n) - 1n, 2n ** (152n - 1n) - 1n, 2n ** (160n - 1n) - 1n, 2n ** (168n - 1n) - 1n, 2n ** (176n - 1n) - 1n, 2n ** (184n - 1n) - 1n, 2n ** (192n - 1n) - 1n, 2n ** (200n - 1n) - 1n, 2n ** (208n - 1n) - 1n, 2n ** (216n - 1n) - 1n, 2n ** (224n - 1n) - 1n, 2n ** (232n - 1n) - 1n, 2n ** (240n - 1n) - 1n, 2n ** (248n - 1n) - 1n, 2n ** (256n - 1n) - 1n, -(2n ** (8n - 1n)), -(2n ** (16n - 1n)), -(2n ** (24n - 1n)), -(2n ** (32n - 1n)), -(2n ** (40n - 1n)), -(2n ** (48n - 1n)), -(2n ** (56n - 1n)), -(2n ** (64n - 1n)), -(2n ** (72n - 1n)), -(2n ** (80n - 1n)), -(2n ** (88n - 1n)), -(2n ** (96n - 1n)), -(2n ** (104n - 1n)), -(2n ** (112n - 1n)), -(2n ** (120n - 1n)), -(2n ** (128n - 1n)), -(2n ** (136n - 1n)), -(2n ** (144n - 1n)), -(2n ** (152n - 1n)), -(2n ** (160n - 1n)), -(2n ** (168n - 1n)), -(2n ** (176n - 1n)), -(2n ** (184n - 1n)), -(2n ** (192n - 1n)), -(2n ** (200n - 1n)), -(2n ** (208n - 1n)), -(2n ** (216n - 1n)), -(2n ** (224n - 1n)), -(2n ** (232n - 1n)), -(2n ** (240n - 1n)), -(2n ** (248n - 1n)), -(2n ** (256n - 1n)), pu = 2n ** 256n - 1n;
}));
// node_modules/viem/_esm/utils/transaction/assertRequest.js
function hu(e) {
	let { account: t, maxFeePerGas: n, maxPriorityFeePerGas: r, to: i } = e, a = t ? R(t) : void 0;
	if (a && !L(a.address)) throw new qr({ address: a.address });
	if (i && !L(i)) throw new qr({ address: i });
	if (n && n > pu) throw new Ul({ maxFeePerGas: n });
	if (typeof r == "bigint" && typeof n == "bigint" && r > n) throw new Ql({
		maxFeePerGas: n,
		maxPriorityFeePerGas: r
	});
}
var gu = o((() => {
	mu(), Jr(), eu(), ei();
}));
Fa(), k();
var _u = class extends O {
	constructor() {
		super("`baseFeeMultiplier` must be greater than 1.", { name: "BaseFeeScalarError" });
	}
}, vu = class extends O {
	constructor() {
		super("Chain does not support EIP-1559 fees.", { name: "Eip1559FeesNotSupportedError" });
	}
}, yu = class extends O {
	constructor({ maxPriorityFeePerGas: e }) {
		super(`\`maxFeePerGas\` cannot be less than the \`maxPriorityFeePerGas\` (${Pa(e)} gwei).`, { name: "MaxFeePerGasTooLowError" });
	}
};
// node_modules/viem/_esm/errors/block.js
k();
var bu = class extends O {
	constructor({ blockHash: e, blockNumber: t }) {
		let n = "Block";
		e && (n = `Block at hash "${e}"`), t && (n = `Block at number "${t}"`), super(`${n} could not be found.`, { name: "BlockNotFoundError" });
	}
};
// node_modules/viem/_esm/utils/formatters/transaction.js
yn();
var xu = {
	"0x0": "legacy",
	"0x1": "eip2930",
	"0x2": "eip1559",
	"0x3": "eip4844",
	"0x4": "eip7702"
};
function Su(e, t) {
	let n = e.type ? xu[e.type] : void 0, r = {
		...(() => {
			let t = e;
			if (n === "legacy") {
				let { accessList: e, maxFeePerBlobGas: n, maxFeePerGas: r, maxPriorityFeePerGas: i, yParity: a, ...o } = t;
				return o;
			}
			if (n === "eip2930") {
				let { maxFeePerBlobGas: e, maxFeePerGas: n, maxPriorityFeePerGas: r, ...i } = t;
				return i;
			}
			if (n === "eip1559") {
				let { maxFeePerBlobGas: e, ...n } = t;
				return n;
			}
			return e;
		})(),
		blockHash: e.blockHash ? e.blockHash : null,
		blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
		...e.blockTimestamp != null && { blockTimestamp: BigInt(e.blockTimestamp) },
		chainId: e.chainId ? vn(e.chainId) : void 0,
		gas: e.gas ? BigInt(e.gas) : void 0,
		gasPrice: e.gasPrice ? BigInt(e.gasPrice) : void 0,
		...(() => {
			let t = e.maxFeePerBlobGas ? BigInt(e.maxFeePerBlobGas) : void 0, r = e.maxFeePerGas ? BigInt(e.maxFeePerGas) : void 0, i = e.maxPriorityFeePerGas ? BigInt(e.maxPriorityFeePerGas) : void 0;
			return n === "legacy" || n === "eip2930" ? {} : n === "eip1559" ? {
				maxFeePerGas: r,
				maxPriorityFeePerGas: i
			} : {
				maxFeePerBlobGas: t,
				maxFeePerGas: r,
				maxPriorityFeePerGas: i
			};
		})(),
		nonce: e.nonce ? vn(e.nonce) : void 0,
		to: e.to ? e.to : null,
		transactionIndex: e.transactionIndex ? Number(e.transactionIndex) : null,
		type: n,
		typeHex: e.type ? e.type : void 0,
		value: e.value ? BigInt(e.value) : void 0,
		v: e.v ? BigInt(e.v) : void 0
	};
	e.authorizationList && (r.authorizationList = Cu(e.authorizationList));
	let i = (() => {
		if (e.yParity) return Number(e.yParity);
		if (typeof r.v == "bigint") {
			if (r.v === 0n || r.v === 27n) return 0;
			if (r.v === 1n || r.v === 28n) return 1;
			if (r.v >= 35n) return +(r.v % 2n == 0n);
		}
	})();
	return n !== "legacy" && (r.yParity = i), r;
}
function Cu(e) {
	return e.map((e) => ({
		address: e.address,
		chainId: Number(e.chainId),
		nonce: Number(e.nonce),
		r: e.r,
		s: e.s,
		yParity: Number(e.yParity)
	}));
}
// node_modules/viem/_esm/utils/formatters/block.js
function wu(e, t) {
	let n = (e.transactions ?? []).map((e) => typeof e == "string" ? e : Su(e));
	return {
		...e,
		baseFeePerGas: e.baseFeePerGas ? BigInt(e.baseFeePerGas) : null,
		blobGasUsed: e.blobGasUsed ? BigInt(e.blobGasUsed) : void 0,
		difficulty: e.difficulty ? BigInt(e.difficulty) : void 0,
		excessBlobGas: e.excessBlobGas ? BigInt(e.excessBlobGas) : void 0,
		gasLimit: e.gasLimit ? BigInt(e.gasLimit) : void 0,
		gasUsed: e.gasUsed ? BigInt(e.gasUsed) : void 0,
		hash: e.hash ? e.hash : null,
		logsBloom: e.logsBloom ? e.logsBloom : null,
		nonce: e.nonce ? e.nonce : null,
		number: e.number ? BigInt(e.number) : null,
		size: e.size ? BigInt(e.size) : void 0,
		timestamp: e.timestamp ? BigInt(e.timestamp) : void 0,
		transactions: n,
		totalDifficulty: e.totalDifficulty ? BigInt(e.totalDifficulty) : null
	};
}
// node_modules/viem/_esm/actions/public/getBlock.js
N();
async function Tu(e, { blockHash: t, blockNumber: n, blockTag: r = e.experimental_blockTag ?? "latest", includeTransactions: i } = {}) {
	let a = i ?? !1, o = n === void 0 ? void 0 : M(n), s = null;
	if (s = t ? await e.request({
		method: "eth_getBlockByHash",
		params: [t, a]
	}, { dedupe: !0 }) : await e.request({
		method: "eth_getBlockByNumber",
		params: [o || r, a]
	}, { dedupe: !!o }), !s) throw new bu({
		blockHash: t,
		blockNumber: n
	});
	return (e.chain?.formatters?.block?.format || wu)(s, "getBlock");
}
// node_modules/viem/_esm/actions/public/getGasPrice.js
async function Eu(e) {
	let t = await e.request({ method: "eth_gasPrice" });
	return BigInt(t);
}
// node_modules/viem/_esm/actions/public/estimateMaxPriorityFeePerGas.js
yn();
async function Du(e, t) {
	return Ou(e, t);
}
async function Ou(e, t) {
	let { block: n, chain: r = e.chain, request: i } = t || {};
	try {
		let t = r?.fees?.maxPriorityFeePerGas ?? r?.fees?.defaultPriorityFee;
		if (typeof t == "function") {
			let r = await t({
				block: await n || await E(e, Tu, "getBlock")({}),
				client: e,
				request: i
			});
			if (r === null) throw Error();
			return r;
		}
		return t === void 0 ? gn(await e.request({ method: "eth_maxPriorityFeePerGas" })) : t;
	} catch {
		let [t, r] = await Promise.all([n ? Promise.resolve(n) : E(e, Tu, "getBlock")({}), E(e, Eu, "getGasPrice")({})]);
		if (typeof t.baseFeePerGas != "bigint") throw new vu();
		let i = r - t.baseFeePerGas;
		return i < 0n ? 0n : i;
	}
}
// node_modules/viem/_esm/actions/public/estimateFeesPerGas.js
Pr();
var ku = /*#__PURE__*/ new Nr(128);
async function Au(e, t) {
	return ju(e, t);
}
async function ju(e, t) {
	let { block: n, chain: r = e.chain, request: i, type: a = "eip1559" } = t || {}, o = Object.values(r?.fees ?? {}).some((e) => typeof e == "function"), s = n || a === "legacy" && !o ? void 0 : E(e, Tu, "getBlock")({});
	s?.catch(() => {});
	let c = s && a === "eip1559" && !o && typeof i?.maxPriorityFeePerGas != "bigint" && ku.get(e.uid) !== !1 ? Ou(e, {
		block: s,
		chain: r,
		request: i
	}) : void 0;
	c?.catch(() => {});
	let l = n ?? await s;
	s && ku.set(e.uid, typeof l?.baseFeePerGas == "bigint");
	let u = await (async () => typeof r?.fees?.baseFeeMultiplier == "function" ? r.fees.baseFeeMultiplier({
		block: l,
		client: e,
		request: i
	}) : r?.fees?.baseFeeMultiplier ?? 1.2)();
	if (u < 1) throw new _u();
	let d = 10 ** (u.toString().split(".")[1]?.length ?? 0), f = (e) => e * BigInt(Math.round(u * d)) / BigInt(d);
	if (typeof r?.fees?.estimateFeesPerGas == "function") {
		let t = await r.fees.estimateFeesPerGas({
			block: l,
			client: e,
			multiply: f,
			request: i,
			type: a
		});
		if (t !== null) return t;
	}
	if (a === "eip1559") {
		if (typeof l?.baseFeePerGas != "bigint") throw new vu();
		let t = typeof i?.maxPriorityFeePerGas == "bigint" ? i.maxPriorityFeePerGas : await (c ?? Ou(e, {
			block: l,
			chain: r,
			request: i
		})), n = f(l.baseFeePerGas);
		return {
			maxFeePerGas: i?.maxFeePerGas ?? n + t,
			maxPriorityFeePerGas: t
		};
	}
	return { gasPrice: i?.gasPrice ?? f(await E(e, Eu, "getGasPrice")({})) };
}
// node_modules/viem/_esm/utils/block/formatBlockParameter.js
function Mu(e) {
	let { blockHash: t, blockNumber: n, blockTag: r, requireCanonical: i } = e;
	if (i !== void 0 && !t) throw new O("`requireCanonical` can only be provided when `blockHash` is set.");
	return t ? i ? {
		blockHash: t,
		requireCanonical: i
	} : { blockHash: t } : typeof n == "bigint" ? M(n) : r ?? "latest";
}
var Nu = o((() => {
	k(), N();
}));
Nu(), yn();
async function Pu(e, { address: t, blockHash: n, blockNumber: r, blockTag: i = "latest", requireCanonical: a }) {
	let o = Mu({
		blockHash: n,
		blockNumber: r,
		blockTag: i,
		requireCanonical: a
	});
	return vn(await e.request({
		method: "eth_getTransactionCount",
		params: [t, o]
	}, { dedupe: typeof r == "bigint" || n !== void 0 }));
}
// node_modules/viem/_esm/errors/chain.js
var Fu, Iu, Lu, Ru = o((() => {
	k(), Fu = class extends O {
		constructor({ blockNumber: e, chain: t, contract: n }) {
			super(`Chain "${t.name}" does not support contract "${n.name}".`, {
				metaMessages: ["This could be due to any of the following:", ...e !== void 0 && n.blockCreated !== void 0 && n.blockCreated > e ? [`- The contract "${n.name}" was not deployed until block ${n.blockCreated} (current block ${e}).`] : [`- The chain does not have the contract "${n.name}" configured.`]],
				name: "ChainDoesNotSupportContract"
			});
		}
	}, Iu = class extends O {
		constructor({ chain: e, currentChainId: t }) {
			super(`The current chain of the wallet (id: ${t}) does not match the target chain for the transaction (id: ${e.id} – ${e.name}).`, {
				metaMessages: [`Current Chain ID:  ${t}`, `Expected Chain ID: ${e.id} – ${e.name}`],
				name: "ChainMismatchError"
			});
		}
	}, Lu = class extends O {
		constructor() {
			super("No chain was provided to the Client.", { name: "ClientChainNotConfiguredError" });
		}
	};
}));
P(), N();
function zu(e) {
	let { kzg: t } = e, n = e.to ?? (typeof e.blobs[0] == "string" ? "hex" : "bytes"), r = typeof e.blobs[0] == "string" ? e.blobs.map((e) => kn(e)) : e.blobs, i = [];
	for (let e of r) i.push(Uint8Array.from(t.blobToKzgCommitment(e)));
	return n === "bytes" ? i : i.map((e) => j(e));
}
P(), N();
function Bu(e) {
	let { kzg: t } = e, n = e.to ?? (typeof e.blobs[0] == "string" ? "hex" : "bytes"), r = typeof e.blobs[0] == "string" ? e.blobs.map((e) => kn(e)) : e.blobs, i = typeof e.commitments[0] == "string" ? e.commitments.map((e) => kn(e)) : e.commitments, a = [];
	for (let e = 0; e < r.length; e++) {
		let n = r[e], o = i[e];
		a.push(Uint8Array.from(t.computeBlobKzgProof(n, o)));
	}
	return n === "bytes" ? a : a.map((e) => j(e));
}
// node_modules/@noble/hashes/esm/sha256.js
is();
var Vu = rs;
P(), N();
function Hu(e, t) {
	let n = t || "hex", r = Vu($t(e, { strict: !1 }) ? Tn(e) : e);
	return n === "bytes" ? r : bn(r);
}
// node_modules/viem/_esm/utils/blob/commitmentToVersionedHash.js
N();
function Uu(e) {
	let { commitment: t, version: n = 1 } = e, r = e.to ?? (typeof t == "string" ? "hex" : "bytes"), i = Hu(t, "bytes");
	return i.set([n], 0), r === "bytes" ? i : j(i);
}
// node_modules/viem/_esm/utils/blob/commitmentsToVersionedHashes.js
function Wu(e) {
	let { commitments: t, version: n } = e, r = e.to ?? (typeof t[0] == "string" ? "hex" : "bytes"), i = [];
	for (let e of t) i.push(Uu({
		commitment: e,
		to: r,
		version: n
	}));
	return i;
}
// node_modules/viem/_esm/constants/blob.js
var Gu = 6, Ku = 4096, qu = 32 * Ku, Ju = qu * Gu - 1 - +Ku * Gu;
// node_modules/viem/_esm/errors/blob.js
k();
var Yu = class extends O {
	constructor({ maxSize: e, size: t }) {
		super("Blob size is too large.", {
			metaMessages: [`Max: ${e} bytes`, `Given: ${t} bytes`],
			name: "BlobSizeTooLargeError"
		});
	}
}, Xu = class extends O {
	constructor() {
		super("Blob data must not be empty.", { name: "EmptyBlobError" });
	}
};
ea(), P(), N();
function Zu(e) {
	let t = e.to ?? (typeof e.data == "string" ? "hex" : "bytes"), n = typeof e.data == "string" ? kn(e.data) : e.data, r = D(n);
	if (!r) throw new Xu();
	if (r > 761855) throw new Yu({
		maxSize: Ju,
		size: r
	});
	let i = [], a = !0, o = 0;
	for (; a;) {
		let e = Qi(new Uint8Array(qu)), t = 0;
		for (; t < Ku;) {
			let r = n.slice(o, o + 31);
			if (e.pushByte(0), e.pushBytes(r), r.length < 31) {
				e.pushByte(128), a = !1;
				break;
			}
			t++, o += 31;
		}
		i.push(e);
	}
	return t === "bytes" ? i.map((e) => e.bytes) : i.map((e) => j(e.bytes));
}
// node_modules/viem/_esm/utils/blob/toBlobSidecars.js
function Qu(e) {
	let { data: t, kzg: n, to: r } = e, i = e.blobs ?? Zu({
		data: t,
		to: r
	}), a = e.commitments ?? zu({
		blobs: i,
		kzg: n,
		to: r
	}), o = e.proofs ?? Bu({
		blobs: i,
		commitments: a,
		kzg: n,
		to: r
	}), s = [];
	for (let e = 0; e < i.length; e++) s.push({
		blob: i[e],
		commitment: a[e],
		proof: o[e]
	});
	return s;
}
// node_modules/viem/_esm/utils/transaction/getTransactionType.js
Xa();
function $u(e) {
	if (e.type) return e.type;
	if (e.authorizationList !== void 0) return "eip7702";
	if (e.blobs !== void 0 || e.blobVersionedHashes !== void 0 || e.maxFeePerBlobGas !== void 0 || e.sidecars !== void 0) return "eip4844";
	if (e.maxFeePerGas !== void 0 || e.maxPriorityFeePerGas !== void 0) return "eip1559";
	if (e.gasPrice !== void 0) return e.accessList === void 0 ? "legacy" : "eip2930";
	throw new Wa({ transaction: e });
}
eu(), Xa(), nu();
function ed(e, { docsPath: t, ...n }) {
	let r = (() => {
		let t = tu(e, n);
		return t instanceof $l ? e : t;
	})();
	return new Ga(r, {
		docsPath: t,
		...n
	});
}
// node_modules/viem/_esm/actions/public/getChainId.js
yn();
async function td(e) {
	return vn(await e.request({ method: "eth_chainId" }, { dedupe: !0 }));
}
Xa(), cu(), gu();
async function nd(e, t) {
	let { account: n = e.account, accessList: r, authorizationList: i, chain: a = e.chain, blobVersionedHashes: o, blobs: s, data: c, gas: l, gasPrice: u, maxFeePerBlobGas: d, maxFeePerGas: f, maxPriorityFeePerGas: p, nonce: m, nonceManager: h, to: g, type: _, value: v, ...y } = t, b = await (async () => {
		if (!n || !h || m !== void 0) return m;
		let t = R(n), r = a ? a.id : await E(e, td, "getChainId")({});
		return await h.consume({
			address: t.address,
			chainId: r,
			client: e
		});
	})();
	hu(t);
	let x = a?.formatters?.transactionRequest?.format, S = (x || au)({
		...iu(y, { format: x }),
		account: n ? R(n) : void 0,
		accessList: r,
		authorizationList: i,
		blobs: s,
		blobVersionedHashes: o,
		data: c,
		gas: l,
		gasPrice: u,
		maxFeePerBlobGas: d,
		maxFeePerGas: f,
		maxPriorityFeePerGas: p,
		nonce: b,
		to: g,
		type: _,
		value: v
	}, "fillTransaction");
	try {
		let n = await e.request({
			method: "eth_fillTransaction",
			params: [S]
		}), r = (a?.formatters?.transaction?.format || Su)(n.tx);
		delete r.blockHash, delete r.blockNumber, delete r.r, delete r.s, delete r.transactionIndex, delete r.v, delete r.yParity, r.maxFeePerGas !== void 0 && delete r.gasPrice, r.data = r.input;
		let i = r.feePayerSignature !== void 0 && r.feePayerSignature !== null;
		if (i && b !== void 0 && BigInt(r.nonce) !== BigInt(b)) throw new Ha({
			filledNonce: r.nonce,
			requestedNonce: b
		});
		if (!i) {
			r.gas &&= t.gas ?? r.gas, r.gasPrice &&= t.gasPrice ?? r.gasPrice, r.maxFeePerBlobGas &&= t.maxFeePerBlobGas ?? r.maxFeePerBlobGas, r.maxFeePerGas &&= t.maxFeePerGas ?? r.maxFeePerGas, r.maxPriorityFeePerGas &&= t.maxPriorityFeePerGas ?? r.maxPriorityFeePerGas, r.nonce !== void 0 && t.nonce !== void 0 && (r.nonce = typeof r.nonce == "bigint" ? BigInt(t.nonce) : t.nonce);
			let n = await (async () => {
				if (typeof a?.fees?.baseFeeMultiplier == "function") {
					let n = await E(e, Tu, "getBlock")({});
					return a.fees.baseFeeMultiplier({
						block: n,
						client: e,
						request: t
					});
				}
				return a?.fees?.baseFeeMultiplier ?? 1.2;
			})();
			if (n < 1) throw new _u();
			let i = 10 ** (n.toString().split(".")[1]?.length ?? 0), o = (e) => e * BigInt(Math.round(n * i)) / BigInt(i);
			r.maxFeePerGas && !t.maxFeePerGas && (r.maxFeePerGas = o(r.maxFeePerGas)), r.gasPrice && !t.gasPrice && (r.gasPrice = o(r.gasPrice));
		}
		return {
			raw: n.raw,
			transaction: {
				from: S.from,
				...r
			},
			...n.capabilities ? { capabilities: n.capabilities } : {}
		};
	} catch (n) {
		throw ed(n, {
			...t,
			chain: e.chain
		});
	}
}
Ru(), Xa(), Pr(), gu();
var rd = [
	"blobVersionedHashes",
	"chainId",
	"fees",
	"gas",
	"nonce",
	"type"
], id = /*#__PURE__*/ new Nr(128);
async function ad(e, t) {
	let n = { ...t };
	n.account === void 0 && (n.account = e.account), n.parameters ??= rd;
	let { account: r, chain: i = e.chain, nonceManager: a, parameters: o } = n, s = (() => {
		if (typeof i?.prepareTransactionRequest == "function") return {
			fn: i.prepareTransactionRequest,
			runAt: ["beforeFillTransaction"]
		};
		if (Array.isArray(i?.prepareTransactionRequest)) return {
			fn: i.prepareTransactionRequest[0],
			runAt: i.prepareTransactionRequest[1].runAt
		};
	})(), c;
	async function l() {
		return c || (n.chainId === void 0 ? i ? i.id : (c = await E(e, td, "getChainId")({}), c) : n.chainId);
	}
	let u = r && R(r), d = n.nonce;
	if (s?.fn && s.runAt?.includes("beforeFillTransaction")) {
		n = await s.fn({
			...n,
			chain: i
		}, {
			client: e,
			phase: "beforeFillTransaction"
		}) ?? n, d ??= n.nonce;
		let t = n.account ?? n.from;
		u = t ? R(t) : void 0;
	}
	let f;
	if (o.includes("nonce") && d === void 0 && u && a) {
		let t = await l();
		f = a.consume({
			address: u.address,
			chainId: t,
			client: e
		}), f.catch(() => {});
	}
	let p = (o.includes("blobVersionedHashes") || o.includes("sidecars")) && n.kzg && n.blobs ? !1 : o.length > 0 && "feePayer" in n && n.feePayer && !("feePayerSignature" in n && n.feePayerSignature) ? !0 : id.get(e.uid) === !1 || !["fees", "gas"].some((e) => o.includes(e)) ? !1 : !!(o.includes("chainId") && typeof n.chainId != "number" || o.includes("nonce") && typeof d != "number" && !f || o.includes("fees") && typeof n.gasPrice != "bigint" && (typeof n.maxFeePerGas != "bigint" || typeof n.maxPriorityFeePerGas != "bigint") || o.includes("gas") && typeof n.gas != "bigint");
	f && (p || s) && (d = await f);
	let m, h = (t) => E(e, nd, "fillTransaction")({
		...t,
		nonce: d
	}).then((n) => {
		let { chainId: r, from: i, gas: a, gasPrice: o, nonce: s, maxFeePerBlobGas: c, maxFeePerGas: l, maxPriorityFeePerGas: u, type: d, ...f } = n.transaction, p = "feeToken" in f ? f.feeToken : void 0, h = "feePayerSignature" in f && f.feePayerSignature !== null && f.feePayerSignature !== void 0, g = p != null && (!("feeToken" in t) || h);
		id.set(e.uid, !0), m = r;
		let { feeToken: _, ...v } = t;
		return {
			...h ? v : t,
			...i ? { from: i } : {},
			...d && !t.type ? { type: d } : {},
			...a === void 0 ? {} : { gas: a },
			...o === void 0 ? {} : { gasPrice: o },
			...s === void 0 ? {} : { nonce: s },
			...c !== void 0 && t.type !== "legacy" && t.type !== "eip2930" ? { maxFeePerBlobGas: c } : {},
			...l !== void 0 && t.type !== "legacy" && t.type !== "eip2930" ? { maxFeePerGas: l } : {},
			...u !== void 0 && t.type !== "legacy" && t.type !== "eip2930" ? { maxPriorityFeePerGas: u } : {},
			..."nonceKey" in f && f.nonceKey !== void 0 ? { nonceKey: f.nonceKey } : {},
			..."validBefore" in f && f.validBefore !== null && f.validBefore !== void 0 ? { validBefore: f.validBefore } : {},
			..."validAfter" in f && f.validAfter !== null && f.validAfter !== void 0 ? { validAfter: f.validAfter } : {},
			..."keyAuthorization" in f && f.keyAuthorization !== void 0 && f.keyAuthorization !== null && !("keyAuthorization" in t) ? { keyAuthorization: f.keyAuthorization } : {},
			..."feePayerSignature" in f && f.feePayerSignature !== void 0 && f.feePayerSignature !== null ? { feePayerSignature: f.feePayerSignature } : {},
			...g ? { feeToken: p } : {},
			...n.capabilities ? { _capabilities: n.capabilities } : {}
		};
	}), g = (t, n) => {
		let r = t;
		if (r.name !== "TransactionExecutionError") return n;
		if (r.walk?.((e) => e instanceof Ha) || r.walk?.((e) => e.name === "ExecutionRevertedError")) throw t;
		return r.walk?.((e) => {
			let t = e;
			return t.name === "MethodNotFoundRpcError" || t.name === "MethodNotSupportedRpcError" || t.message?.includes("eth_fillTransaction is not available");
		}) && id.set(e.uid, !1), n;
	}, _ = p ? await h(n).catch(async (t) => {
		let r = s?.fn && s.runAt?.includes("afterFillTransactionError") ? await s.fn({
			...n,
			chain: i
		}, {
			client: e,
			error: t,
			phase: "afterFillTransactionError"
		}) : void 0;
		return r ? h(r).catch((e) => g(e, r)) : g(t, n);
	}) : n;
	if (d ??= _.nonce, n = {
		..._,
		...u ? { from: u?.address } : {},
		...d === void 0 ? {} : { nonce: d }
	}, m !== void 0 && (n.chainId ??= i?.id ?? m, n.chainId !== m)) throw new Iu({
		chain: i?.id === n.chainId ? i : {
			id: n.chainId,
			name: "Unknown"
		},
		currentChainId: m
	});
	let { blobs: v, gas: y, kzg: b, type: x } = n;
	s?.fn && s.runAt?.includes("beforeFillParameters") && (n = await s.fn({
		...n,
		chain: i
	}, {
		client: e,
		phase: "beforeFillParameters"
	}) ?? n);
	let S;
	function C() {
		return S ??= E(e, Tu, "getBlock")({ blockTag: "latest" }), S;
	}
	let w = Object.values(i?.fees ?? {}).some((e) => typeof e == "function"), T = d === void 0 && f ? f : o.includes("nonce") && d === void 0 && u && !a ? E(e, Pu, "getTransactionCount")({
		address: u.address,
		blockTag: "pending"
	}) : void 0;
	T?.catch(() => {}), T && w && (n.nonce = await T);
	try {
		if ((o.includes("blobVersionedHashes") || o.includes("sidecars")) && v && b) {
			let e = zu({
				blobs: v,
				kzg: b
			});
			if (o.includes("blobVersionedHashes")) {
				let t = Wu({
					commitments: e,
					to: "hex"
				});
				n.blobVersionedHashes = t;
			}
			if (o.includes("sidecars")) {
				let t = Qu({
					blobs: v,
					commitments: e,
					proofs: Bu({
						blobs: v,
						commitments: e,
						kzg: b
					}),
					to: "hex"
				});
				n.sidecars = t;
			}
		}
		o.includes("chainId") && (n.chainId = await l());
		let t;
		if ((o.includes("fees") || o.includes("type")) && x === void 0) try {
			n.type = $u(n);
		} catch {
			let r = ku.get(e.uid);
			r === void 0 && (o.includes("fees") && !w && (t = Ou(e, {
				block: C(),
				chain: i,
				request: n
			}), t.catch(() => {})), r = typeof (await C())?.baseFeePerGas == "bigint", ku.set(e.uid, r)), n.type = r ? "eip1559" : "legacy";
		}
		if (o.includes("fees")) {
			if (n.type !== "legacy" && n.type !== "eip2930") {
				if (n.maxFeePerGas === void 0 || n.maxPriorityFeePerGas === void 0) {
					let [r, a] = await Promise.all([C(), w || typeof n.maxPriorityFeePerGas == "bigint" ? void 0 : t ?? Ou(e, {
						block: C(),
						chain: i,
						request: n
					})]), { maxFeePerGas: o, maxPriorityFeePerGas: s } = await ju(e, {
						block: r,
						chain: i,
						request: typeof a == "bigint" ? {
							...n,
							maxPriorityFeePerGas: a
						} : n
					});
					if (n.maxPriorityFeePerGas === void 0 && typeof n.maxFeePerGas == "bigint" && n.maxFeePerGas < s) throw new yu({ maxPriorityFeePerGas: s });
					n.maxPriorityFeePerGas = s, n.maxFeePerGas = o;
				}
			} else {
				if (n.maxFeePerGas !== void 0 || n.maxPriorityFeePerGas !== void 0) throw new vu();
				if (n.gasPrice === void 0) {
					let { gasPrice: t } = await ju(e, {
						block: w ? await C() : void 0,
						chain: i,
						request: n,
						type: "legacy"
					});
					n.gasPrice = t;
				}
			}
		}
	} catch (e) {
		throw await T, e;
	}
	return T && (n.nonce = await T), o.includes("gas") && y === void 0 && (n.gas = await E(e, od, "estimateGas")({
		...n,
		account: u,
		prepare: u?.type === "local" ? [] : ["blobVersionedHashes"]
	})), s?.fn && s.runAt?.includes("afterFillParameters") && (n = await s.fn({
		...n,
		chain: i
	}, {
		client: e,
		phase: "afterFillParameters"
	}) ?? n), hu(n), delete n.parameters, n;
}
k(), N(), cu(), fu(), gu();
async function od(e, t) {
	let { account: n = e.account, prepare: r = !0 } = t, i = n ? R(n) : void 0, a = t.stateOverride !== void 0 || typeof t.blockNumber == "bigint" || t.blockTag !== void 0, o = (() => {
		if (Array.isArray(r)) return r;
		if (i?.type !== "local" || a) return ["blobVersionedHashes"];
	})();
	try {
		let n = await (async () => {
			if (t.to) return t.to;
			if (t.authorizationList && t.authorizationList.length > 0) return await Bl({ authorization: t.authorizationList[0] }).catch(() => {
				throw new O("`to` is required. Could not infer from `authorizationList`");
			});
		})(), { accessList: s, authorizationList: c, blobs: l, blobVersionedHashes: u, blockNumber: d, blockTag: f, data: p, gas: m, gasPrice: h, maxFeePerBlobGas: g, maxFeePerGas: _, maxPriorityFeePerGas: v, nonce: y, value: b, stateOverride: x, ...S } = r ? await ad(e, {
			...t,
			parameters: o,
			to: n
		}) : t;
		if (m && t.gas !== m && !a) return m;
		let C = (typeof d == "bigint" ? M(d) : void 0) || f, w = du(x);
		hu(t);
		let T = e.chain?.formatters?.transactionRequest?.format, ee = (T || au)({
			...iu(S, { format: T }),
			account: i,
			accessList: s,
			authorizationList: c,
			blobs: l,
			blobVersionedHashes: u,
			data: p,
			gasPrice: h,
			maxFeePerBlobGas: g,
			maxFeePerGas: _,
			maxPriorityFeePerGas: v,
			nonce: y,
			to: n,
			value: b
		}, "estimateGas");
		return BigInt(await e.request({
			method: "eth_estimateGas",
			params: w ? [
				ee,
				C ?? e.experimental_blockTag ?? "latest",
				w
			] : C ? [ee, C] : [ee]
		}));
	} catch (n) {
		throw ru(n, {
			...t,
			account: i,
			chain: e.chain
		});
	}
}
Ui();
async function sd(e, t) {
	let { abi: n, address: r, args: i, functionName: a, dataSuffix: o = typeof e.dataSuffix == "string" ? e.dataSuffix : e.dataSuffix?.value, ...s } = t, c = Hi({
		abi: n,
		args: i,
		functionName: a
	});
	try {
		return await E(e, od, "estimateGas")({
			data: o ? ti([c, o.length % 2 ? `0x0${o.slice(2)}` : o]) : c,
			to: r,
			...s
		});
	} catch (e) {
		throw Go(e, {
			abi: n,
			address: r,
			args: i,
			docsPath: "/docs/contract/estimateContractGas",
			functionName: a,
			sender: (s.account ? R(s.account) : void 0)?.address
		});
	}
}
// node_modules/viem/_esm/utils/address/isAddressEqual.js
function cd(e, t) {
	if (!L(e, { strict: !1 })) throw new qr({ address: e });
	if (!L(t, { strict: !1 })) throw new qr({ address: t });
	return e.toLowerCase() === t.toLowerCase();
}
var ld = o((() => {
	Jr(), ei();
}));
// node_modules/viem/_esm/utils/formatters/log.js
function ud(e, { args: t, eventName: n } = {}) {
	let r = {
		...e,
		blockHash: e.blockHash ? e.blockHash : null,
		blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
		blockTimestamp: e.blockTimestamp ? BigInt(e.blockTimestamp) : e.blockTimestamp === null ? null : void 0,
		logIndex: e.logIndex ? Number(e.logIndex) : null,
		transactionHash: e.transactionHash ? e.transactionHash : null,
		transactionIndex: e.transactionIndex ? Number(e.transactionIndex) : null
	};
	return n && (r.args = t, r.eventName = n), r;
}
A(), k(), Zi(), Zr(), Kr(), oi(), ba(), Ct();
var dd = "/docs/contract/decodeEventLog";
function fd(e) {
	let { abi: t, data: n, eventName: r, strict: i, topics: a } = e, o = i ?? !0, s = t.filter((e) => e.type === "event" && "name" in e), c = a[0], l = c ? s.find((e) => !e.anonymous && c === Gr(bt(e))) : void 0, u = l ? [l] : hd(s, a.length, r);
	if (u.length > 1) throw new xd(u.map((e) => e.name));
	let d = u[0];
	if (!d) throw c ? new zt(c, { docsPath: dd }) : new Rt({ docsPath: dd });
	return _d({
		argTopics: d.anonymous ? a : a.slice(1),
		data: n,
		plan: pd(d),
		strict: o
	});
}
function pd(e) {
	let { inputs: t } = e, n = t?.some((e) => !("name" in e && e.name));
	return {
		abiItem: e,
		indexedInputs: t.map((e, t) => [e, t]).filter(([e]) => "indexed" in e && e.indexed).map(([e, t]) => [
			e,
			t,
			vd(e)
		]),
		isUnnamed: n,
		nonIndexedInputs: t.filter((e) => !("indexed" in e && e.indexed)),
		selector: void 0
	};
}
function md(e, { data: t, eventName: n, strict: r, topics: i }) {
	let { abiItem: a } = e, o = i[0], s = "name" in a ? [a] : [];
	if (s.length > 0 && o && !a.anonymous && (e.selector ??= Gr(bt(a)), o === e.selector)) return _d({
		argTopics: i.slice(1),
		data: t,
		plan: e,
		strict: r
	});
	if (hd(s, i.length, n).length === 0) throw o ? new zt(o, { docsPath: dd }) : new Rt({ docsPath: dd });
	return _d({
		argTopics: i,
		data: t,
		plan: e,
		strict: r
	});
}
function hd(e, t, n) {
	return (n ? e.filter((e) => e.name === n) : e.every((e) => e.anonymous) ? e : []).filter((e) => e.anonymous && gd(e) === t);
}
function gd(e) {
	return e.inputs?.filter((e) => e.indexed).length ?? 0;
}
function _d({ argTopics: e, data: t, plan: n, strict: r }) {
	let { abiItem: i, indexedInputs: a, isUnnamed: o, nonIndexedInputs: s } = n, { name: c, inputs: l } = i, u = o ? [] : {}, d = [];
	for (let t = 0; t < a.length; t++) {
		let [n, s, c] = a[t], l = e[t];
		if (l) u[o ? s : n.name || s] = bd(n, c, l);
		else {
			if (r) throw new qt({
				abiItem: i,
				param: n
			});
			d.push([n, s]);
		}
	}
	let f = r ? s : [...d.map(([e]) => e), ...s];
	if (f.length > 0) {
		if (t && t !== "0x") try {
			let e = ia(f, t);
			if (e) {
				let t = 0;
				if (!r) for (let [n, r] of d) u[o ? r : n.name || r] = e[t++];
				if (o) for (let n = 0; n < l.length; n++) u[n] === void 0 && t < e.length && (u[n] = e[t++]);
				else for (let n = 0; n < s.length; n++) u[s[n].name] = e[t++];
			}
		} catch (e) {
			if (r) throw e instanceof At || e instanceof Yi ? new Kt({
				abiItem: i,
				data: t,
				params: f,
				size: D(t)
			}) : e;
		}
		else if (r) throw new Kt({
			abiItem: i,
			data: "0x",
			params: f,
			size: 0
		});
	}
	return {
		eventName: c,
		args: Object.values(u).length > 0 ? u : void 0
	};
}
function vd(e) {
	let { type: t } = e;
	if (typeof t != "string") return "decode";
	if (t === "string" || t === "bytes" || t === "tuple" || t.match(/^(.*)\[(\d+)?\]$/)) return "hashed";
	if (t === "address") return "address";
	if (ii.test(t)) return "bytes";
	let n = ai.exec(t);
	return n?.[1] === "uint" && Number(n[2] ?? 256) > 48 ? "uint" : "decode";
}
var yd = /^0x[0-9a-fA-F]{64}$/;
function bd(e, t, n) {
	return t !== "decode" && t !== "hashed" && yd.test(n) ? t === "address" ? Yr(`0x${n.slice(26).toLowerCase()}`) : t === "uint" ? BigInt(n) : n.slice(0, 2 + Number(e.type.slice(5)) * 2).toLowerCase() : e.type === "string" || e.type === "bytes" || e.type === "tuple" || e.type.match(/^(.*)\[(\d+)?\]$/) ? n : (ia([e], n) || [])[0];
}
var xd = class extends O {
	constructor(e) {
		let t = new Set(e).size === e.length;
		super("Ambiguous anonymous event log.", {
			docsPath: dd,
			metaMessages: [
				`Matched ${e.map((e) => `\`${e}\``).join(", ")}.`,
				"These events take the same number of indexed topics.",
				t ? "Pass `eventName` to choose one." : "Pass an `abi` that holds only the event to decode."
			],
			name: "AbiEventAmbiguityError"
		});
	}
};
ld(), P(), Mr(), Kr(), oi();
function Sd(e) {
	let { abi: t, args: n, logs: r, strict: i = !0 } = e, a = (() => {
		if (e.eventName) return Array.isArray(e.eventName) ? e.eventName : [e.eventName];
	})(), o = [], s = /* @__PURE__ */ new Map();
	for (let e of t) {
		if (e.type !== "event") continue;
		let t = Gr(e), n = {
			...pd(e),
			topic: t
		};
		if (o.push(n), e.anonymous) continue;
		let r = s.get(n.topic);
		r ? r.push(n) : s.set(n.topic, [n]);
	}
	let c = a ? o.filter((e) => e.abiItem.anonymous && a.includes(e.abiItem.name)) : o.every((e) => e.abiItem.anonymous) ? o : [], l = [];
	for (let e of r) {
		let t = typeof e.blockNumber == "string" ? ud(e) : e, { topics: r } = t, o = s.get(r[0]), u = (() => {
			if (o) return a ? o.filter((e) => a.includes(e.abiItem.name)) : o;
			let e = c.filter((e) => e.indexedInputs.length === r.length);
			return e.length === 1 ? e : [];
		})();
		if (u.length === 0) continue;
		let d, f;
		for (let e of u) if (!(r.length - +!e.abiItem.anonymous < e.indexedInputs.length || e.nonIndexedInputs.length > 0 && (!t.data || t.data === "0x"))) try {
			d = md(e, {
				data: t.data,
				eventName: t.eventName,
				strict: !0,
				topics: r
			}), f = e;
			break;
		} catch {}
		if (!d && !i) {
			let e = u[0];
			if (!e || e.abiItem.anonymous) continue;
			f = e;
			try {
				d = md(f, {
					data: t.data,
					eventName: void 0,
					strict: !1,
					topics: r
				});
			} catch {
				d = {
					eventName: f.abiItem.name,
					args: f.isUnnamed ? [] : {}
				};
			}
		}
		d && f && (!a || a.includes(d.eventName)) && Cd({
			anonymous: f.abiItem.anonymous,
			args: d.args,
			inputs: f.abiItem.inputs,
			matchArgs: n,
			topics: r
		}) && l.push({
			...d,
			...t
		});
	}
	return l;
}
function Cd(e) {
	let { anonymous: t, args: n, inputs: r, matchArgs: i, topics: a } = e;
	if (!i) return !0;
	if (!n) return !1;
	let o = r.filter((e) => e.indexed).slice(0, t ? a.length : a.length - 1);
	function s(e, t, n) {
		try {
			return e.type === "address" ? cd(t, n) : o.includes(e) && (e.type === "string" || e.type === "bytes") ? F(e.type === "string" ? jn(t) : Tn(t)) === n : typeof t == "string" && typeof n == "string" && ii.test(e.type) ? t.toLowerCase() === n.toLowerCase() : ai.test(e.type) && (typeof t == "number" || typeof t == "bigint") && (typeof n == "number" || typeof n == "bigint") ? BigInt(t) === BigInt(n) : t === n;
		} catch {
			return !1;
		}
	}
	return Array.isArray(n) && Array.isArray(i) ? i.every((e, t) => {
		if (e == null) return !0;
		let i = r[t];
		return i ? (Array.isArray(e) ? e : [e]).some((e) => s(i, e, n[t])) : !1;
	}) : typeof n == "object" && !Array.isArray(n) && typeof i == "object" && !Array.isArray(i) && Object.entries(i).every(([e, t]) => {
		if (t == null) return !0;
		let i = r.find((t) => t.name === e);
		return i ? (Array.isArray(t) ? t : [t]).some((t) => s(i, t, n[e])) : !1;
	});
}
// node_modules/viem/_esm/actions/public/internal/encodeEventFilterTopics.js
function wd(e) {
	let { args: t, event: n } = e, r = e.events ?? (n ? [n] : void 0);
	if (!r) return [];
	let i = r.flatMap((e) => Pi({
		abi: [e],
		eventName: e.name,
		args: t
	}));
	return n ? i : [i];
}
k(), po();
function Td(e) {
	if (!(e instanceof O)) return !0;
	let t = e.walk((e) => e instanceof B || e instanceof uo);
	return t ? t instanceof uo && t.code === 429 || t instanceof B && t.status === void 0 ? !1 : t.status !== 401 && t.status !== 403 && t.status !== 429 : !0;
}
// node_modules/viem/_esm/actions/public/iterateLogs.js
k();
async function* Ed(e, t) {
	let { address: n, args: r, blockRange: i = 1000n, event: a, events: o, fromBlock: s, strict: c, toBlock: l = "latest" } = t;
	if (i < 1n) throw new O("`blockRange` must be at least 1n.");
	let u = typeof l == "bigint" ? l : (await E(e, Tu, "getBlock")({ blockTag: l })).number, d = i, f = s;
	for (; f <= u;) {
		let t = f + d - 1n, s = t < u ? t : u, l = await E(e, Dd, "getLogs")({
			address: n,
			args: r,
			event: a,
			events: o,
			fromBlock: f,
			strict: c,
			toBlock: s
		}).catch((e) => {
			if (f === s || !Td(e)) throw e;
		});
		l ? (yield {
			endBlock: u,
			fromBlock: f,
			logs: l,
			toBlock: s
		}, f = s + 1n, d = d * 2n < i ? d * 2n : i) : d = (s - f + 1n) / 2n;
	}
}
// node_modules/viem/_esm/actions/public/getLogs.js
N();
async function Dd(e, { address: t, blockHash: n, fromBlock: r, toBlock: i, event: a, events: o, args: s, blockRange: c, strict: l } = {}) {
	if (c !== void 0) {
		let n = [];
		for await (let u of Ed(e, {
			address: t,
			args: s,
			blockRange: c,
			event: a,
			events: o,
			fromBlock: r,
			strict: l,
			toBlock: i
		})) for (let e of u.logs) n.push(e);
		return n;
	}
	let u = l ?? !1, d = o ?? (a ? [a] : void 0), f = wd({
		args: o ? void 0 : s,
		event: a,
		events: o
	}), p;
	p = n ? await e.request({
		method: "eth_getLogs",
		params: [{
			address: t,
			topics: f,
			blockHash: n
		}]
	}) : await e.request({
		method: "eth_getLogs",
		params: [{
			address: t,
			topics: f,
			fromBlock: typeof r == "bigint" ? M(r) : r,
			toBlock: typeof i == "bigint" ? M(i) : i
		}]
	});
	let m = p.map((e) => ud(e));
	return d ? Sd({
		abi: d,
		args: s,
		logs: m,
		strict: u
	}) : m;
}
// node_modules/viem/_esm/actions/public/getContractEvents.js
Mi();
async function Od(e, t) {
	let { abi: n, address: r, args: i, blockHash: a, eventName: o, fromBlock: s, toBlock: c, strict: l } = t, u = o ? Oi({
		abi: n,
		name: o
	}) : void 0, d = u ? void 0 : n.filter((e) => e.type === "event");
	return E(e, Dd, "getLogs")({
		address: r,
		args: i,
		blockHash: a,
		event: u,
		events: d,
		fromBlock: s,
		toBlock: c,
		strict: l
	});
}
// node_modules/viem/_esm/utils/abi/decodeFunctionResult.js
function kd(e) {
	let { abi: t, args: n, functionName: r, data: i } = e, a = t[0];
	if (r) {
		let e = Oi({
			abi: t,
			args: n,
			name: r
		});
		if (!e) throw new Vt(r, { docsPath: Ad });
		a = e;
	}
	if (a.type !== "function") throw new Vt(void 0, { docsPath: Ad });
	if (!a.outputs) throw new Ht(a.name, { docsPath: Ad });
	let o = ia(a.outputs, i);
	if (o && o.length > 1) return o;
	if (o && o.length === 1) return o[0];
}
var Ad, jd = o((() => {
	A(), ba(), Mi(), Ad = "/docs/contract/decodeFunctionResult";
})), Md, Nd = o((() => {
	Md = "0.1.1";
}));
// node_modules/ox/_esm/core/internal/errors.js
function Pd() {
	return Md;
}
var Fd = o((() => {
	Nd();
}));
// node_modules/ox/_esm/core/Errors.js
function Id(e, t) {
	return t?.(e) ? e : e && typeof e == "object" && "cause" in e && e.cause ? Id(e.cause, t) : t ? null : e;
}
var q, Ld = o((() => {
	Fd(), q = class e extends Error {
		static setStaticOptions(t) {
			e.prototype.docsOrigin = t.docsOrigin, e.prototype.showVersion = t.showVersion, e.prototype.version = t.version;
		}
		constructor(t, n = {}) {
			let r = (() => {
				if (n.cause instanceof e) {
					if (n.cause.details) return n.cause.details;
					if (n.cause.shortMessage) return n.cause.shortMessage;
				}
				return n.cause && "details" in n.cause && typeof n.cause.details == "string" ? n.cause.details : n.cause?.message ? n.cause.message : n.details;
			})(), i = n.cause instanceof e && n.cause.docsPath || n.docsPath, a = n.docsOrigin ?? e.prototype.docsOrigin, o = `${a}${i ?? ""}`, s = !!(n.version ?? e.prototype.showVersion), c = n.version ?? e.prototype.version, l = [
				t || "An error occurred.",
				...n.metaMessages ? ["", ...n.metaMessages] : [],
				...r || i || s ? [
					"",
					r ? `Details: ${r}` : void 0,
					i ? `See: ${o}` : void 0,
					s ? `Version: ${c}` : void 0
				] : []
			].filter((e) => typeof e == "string").join("\n");
			super(l, n.cause ? { cause: n.cause } : void 0), Object.defineProperty(this, "details", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "docs", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "docsOrigin", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "docsPath", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "shortMessage", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "showVersion", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "version", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "cause", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: void 0
			}), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "BaseError"
			}), this.cause = n.cause, this.details = r, this.docs = o, this.docsOrigin = a, this.docsPath = i, this.shortMessage = t, this.showVersion = s, this.version = c;
		}
		walk(e) {
			return Id(this, e);
		}
	}, Object.defineProperty(q, "defaultStaticOptions", {
		enumerable: !0,
		configurable: !0,
		writable: !0,
		value: {
			docsOrigin: "https://oxlib.sh",
			showVersion: !1,
			version: `ox@${Pd()}`
		}
	}), q.setStaticOptions(q.defaultStaticOptions);
}));
// node_modules/ox/_esm/core/internal/bytes.js
function Rd(e, t) {
	if (of(e) > t) throw new _f({
		givenSize: of(e),
		maxSize: t
	});
}
function zd(e, t) {
	if (typeof t == "number" && t > 0 && t > of(e) - 1) throw new vf({
		offset: t,
		position: "start",
		size: of(e)
	});
}
function Bd(e, t, n) {
	if (typeof t == "number" && typeof n == "number" && of(e) !== n - t) throw new vf({
		offset: n,
		position: "end",
		size: of(e)
	});
}
function Vd(e) {
	if (e >= Wd.zero && e <= Wd.nine) return e - Wd.zero;
	if (e >= Wd.A && e <= Wd.F) return e - (Wd.A - 10);
	if (e >= Wd.a && e <= Wd.f) return e - (Wd.a - 10);
}
function Hd(e, t = {}) {
	let { dir: n, size: r = 32 } = t;
	if (r === 0) return e;
	if (e.length > r) throw new yf({
		size: e.length,
		targetSize: r,
		type: "Bytes"
	});
	let i = new Uint8Array(r);
	for (let t = 0; t < r; t++) {
		let a = n === "right";
		i[a ? t : r - t - 1] = e[a ? t : e.length - t - 1];
	}
	return i;
}
function Ud(e, t = {}) {
	let { dir: n = "left" } = t, r = e, i = 0;
	for (let e = 0; e < r.length - 1 && r[n === "left" ? e : r.length - e - 1].toString() === "0"; e++) i++;
	return r = n === "left" ? r.slice(i) : r.slice(0, r.length - i), r;
}
var Wd, Gd = o((() => {
	bf(), Wd = {
		zero: 48,
		nine: 57,
		A: 65,
		F: 70,
		a: 97,
		f: 102
	};
}));
// node_modules/ox/_esm/core/internal/hex.js
function Kd(e, t) {
	if (Af(e) > t) throw new Vf({
		givenSize: Af(e),
		maxSize: t
	});
}
function qd(e, t) {
	if (typeof t == "number" && t > 0 && t > Af(e) - 1) throw new Hf({
		offset: t,
		position: "start",
		size: Af(e)
	});
}
function Jd(e, t, n) {
	if (typeof t == "number" && typeof n == "number" && Af(e) !== n - t) throw new Hf({
		offset: n,
		position: "end",
		size: Af(e)
	});
}
function Yd(e, t = {}) {
	let { dir: n, size: r = 32 } = t;
	if (r === 0) return e;
	let i = e.replace("0x", "");
	if (i.length > r * 2) throw new Uf({
		size: Math.ceil(i.length / 2),
		targetSize: r,
		type: "Hex"
	});
	return `0x${i[n === "right" ? "padEnd" : "padStart"](r * 2, "0")}`;
}
var Xd = o((() => {
	Wf();
}));
// node_modules/ox/_esm/core/Json.js
function Zd(e, t, n) {
	return JSON.stringify(e, (e, n) => typeof t == "function" ? t(e, n) : typeof n == "bigint" ? n.toString() + Qd : n, n);
}
var Qd, $d = o((() => {
	Qd = "#__bigint";
}));
// node_modules/ox/_esm/core/Bytes.js
function ef(e) {
	return e instanceof Uint8Array ? e : typeof e == "string" ? nf(e) : tf(e);
}
function tf(e) {
	return e instanceof Uint8Array ? e : new Uint8Array(e);
}
function nf(e, t = {}) {
	let { size: n } = t, r = e.slice(2);
	r.length % 2 && (r = `0${r}`), n && (Kd(e, n), r = r.padEnd(n * 2, "0"));
	let i = r.length / 2, a = new Uint8Array(i);
	for (let e = 0, t = 0; e < i; e++) {
		let n = Vd(r.charCodeAt(t++)), i = Vd(r.charCodeAt(t++));
		if (n === void 0 || i === void 0) throw new q(`Invalid byte sequence ("${r[t - 2]}${r[t - 1]}" in "${r}").`);
		a[e] = n << 4 | i;
	}
	return a;
}
function rf(e, t = {}) {
	let { size: n } = t, r = hf.encode(e);
	return typeof n == "number" ? (Rd(r, n), af(r, n)) : r;
}
function af(e, t) {
	return Hd(e, {
		dir: "right",
		size: t
	});
}
function of(e) {
	return e.length;
}
function sf(e, t, n, r = {}) {
	let { strict: i } = r;
	zd(e, t);
	let a = e.slice(t, n);
	return i && Bd(a, t, n), a;
}
function cf(e, t = {}) {
	let { size: n } = t;
	return n !== void 0 && Rd(e, n), jf(wf(e, t), t);
}
function lf(e, t = {}) {
	let { size: n } = t, r = e;
	if (n !== void 0 && (Rd(r, n), r = ff(r)), r.length > 1 || r[0] > 1) throw new gf(r);
	return !!r[0];
}
function uf(e, t = {}) {
	let { size: n } = t;
	return n !== void 0 && Rd(e, n), Mf(wf(e, t), t);
}
function df(e, t = {}) {
	let { size: n } = t, r = e;
	return n !== void 0 && (Rd(r, n), r = pf(r)), mf.decode(r);
}
function ff(e) {
	return Ud(e, { dir: "left" });
}
function pf(e) {
	return Ud(e, { dir: "right" });
}
var mf, hf, gf, _f, vf, yf, bf = o((() => {
	Ld(), Wf(), Gd(), Xd(), $d(), mf = /*#__PURE__*/ new TextDecoder(), hf = /*#__PURE__*/ new TextEncoder(), gf = class extends q {
		constructor(e) {
			super(`Bytes value \`${e}\` is not a valid boolean.`, { metaMessages: ["The bytes array must contain a single byte of either a `0` or `1` value."] }), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "Bytes.InvalidBytesBooleanError"
			});
		}
	}, _f = class extends q {
		constructor({ givenSize: e, maxSize: t }) {
			super(`Size cannot exceed \`${t}\` bytes. Given size: \`${e}\` bytes.`), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "Bytes.SizeOverflowError"
			});
		}
	}, vf = class extends q {
		constructor({ offset: e, position: t, size: n }) {
			super(`Slice ${t === "start" ? "starting" : "ending"} at offset \`${e}\` is out-of-bounds (size: \`${n}\`).`), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "Bytes.SliceOffsetOutOfBoundsError"
			});
		}
	}, yf = class extends q {
		constructor({ size: e, targetSize: t, type: n }) {
			super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} size (\`${e}\`) exceeds padding size (\`${t}\`).`), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "Bytes.SizeExceedsPaddingSizeError"
			});
		}
	};
}));
// node_modules/ox/_esm/core/Hex.js
function xf(e, t = {}) {
	let { even: n = !1, strict: r = !1 } = t;
	if (!e || typeof e != "string") throw new Rf(e);
	if (r && !If.test(e) || !e.startsWith("0x")) throw new zf(e);
	if (n && e.length % 2 != 0) throw new Bf(e);
}
function Sf(...e) {
	return `0x${e.reduce((e, t) => e + t.replace("0x", ""), "")}`;
}
function Cf(e, t = {}) {
	let n = `0x${Number(e)}`;
	return typeof t.size == "number" ? (Kd(n, t.size), Df(n, t.size)) : n;
}
function wf(e, t = {}) {
	let n = "";
	for (let t = 0; t < e.length; t++) n += Ff[e[t]];
	let r = `0x${n}`;
	return typeof t.size == "number" ? (Kd(r, t.size), Of(r, t.size)) : r;
}
function Tf(e, t = {}) {
	let { signed: n, size: r } = t, i = BigInt(e), a;
	r ? a = n ? (1n << BigInt(r) * 8n - 1n) - 1n : 2n ** (BigInt(r) * 8n) - 1n : typeof e == "number" && (a = BigInt(2 ** 53 - 1));
	let o = r && typeof a == "bigint" && n ? -a - 1n : 0;
	if (a && i > a || i < o) {
		let t = typeof e == "bigint" ? "n" : "";
		throw new Lf({
			max: a ? `${a}${t}` : void 0,
			min: `${o}${t}`,
			signed: n,
			size: r,
			value: `${e}${t}`
		});
	}
	let s = `0x${(n && i < 0 ? BigInt.asUintN(r * 8, BigInt(i)) : i).toString(16)}`;
	return r ? Df(s, r) : s;
}
function Ef(e, t = {}) {
	return wf(Pf.encode(e), t);
}
function Df(e, t) {
	return Yd(e, {
		dir: "left",
		size: t
	});
}
function Of(e, t) {
	return Yd(e, {
		dir: "right",
		size: t
	});
}
function kf(e, t, n, r = {}) {
	let { strict: i } = r;
	qd(e, t);
	let a = `0x${e.replace("0x", "").slice((t ?? 0) * 2, (n ?? e.length) * 2)}`;
	return i && Jd(a, t, n), a;
}
function Af(e) {
	return Math.ceil((e.length - 2) / 2);
}
function jf(e, t = {}) {
	let { signed: n } = t;
	t.size && Kd(e, t.size);
	let r = BigInt(e);
	if (!n) return r;
	let i = (1n << BigInt(Af(e)) * 8n) - 1n;
	return r <= i >> 1n ? r : r - i - 1n;
}
function Mf(e, t = {}) {
	let { signed: n, size: r } = t;
	return Number(!n && !r ? e : jf(e, t));
}
function Nf(e, t = {}) {
	let { even: n = !1, strict: r = !1 } = t;
	try {
		return xf(e, {
			even: n,
			strict: r
		}), !0;
	} catch {
		return !1;
	}
}
var Pf, Ff, If, Lf, Rf, zf, Bf, Vf, Hf, Uf, Wf = o((() => {
	Ld(), Xd(), $d(), Pf = /*#__PURE__*/ new TextEncoder(), Ff = /*#__PURE__*/ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0")), If = /^0x[0-9a-fA-F]*$/, Lf = class extends q {
		constructor({ max: e, min: t, signed: n, size: r, value: i }) {
			super(`Number \`${i}\` is not in safe${r ? ` ${r * 8}-bit` : ""}${n ? " signed" : " unsigned"} integer range ${e ? `(\`${t}\` to \`${e}\`)` : `(above \`${t}\`)`}`), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "Hex.IntegerOutOfRangeError"
			});
		}
	}, Rf = class extends q {
		constructor(e) {
			super(`Value \`${typeof e == "object" ? Zd(e) : e}\` of type \`${typeof e}\` is an invalid hex type.`, { metaMessages: ["Hex types must be represented as `\"0x${string}\"`."] }), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "Hex.InvalidHexTypeError"
			});
		}
	}, zf = class extends q {
		constructor(e) {
			super(`Value \`${e}\` is an invalid hex value.`, { metaMessages: ["Hex values must start with `\"0x\"` and contain only hexadecimal characters (0-9, a-f, A-F)."] }), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "Hex.InvalidHexValueError"
			});
		}
	}, Bf = class extends q {
		constructor(e) {
			super(`Hex value \`"${e}"\` is an odd length (${e.length - 2} nibbles).`, { metaMessages: ["It must be an even length."] }), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "Hex.InvalidLengthError"
			});
		}
	}, Vf = class extends q {
		constructor({ givenSize: e, maxSize: t }) {
			super(`Size cannot exceed \`${t}\` bytes. Given size: \`${e}\` bytes.`), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "Hex.SizeOverflowError"
			});
		}
	}, Hf = class extends q {
		constructor({ offset: e, position: t, size: n }) {
			super(`Slice ${t === "start" ? "starting" : "ending"} at offset \`${e}\` is out-of-bounds (size: \`${n}\`).`), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "Hex.SliceOffsetOutOfBoundsError"
			});
		}
	}, Uf = class extends q {
		constructor({ size: e, targetSize: t, type: n }) {
			super(`${n.charAt(0).toUpperCase()}${n.slice(1).toLowerCase()} size (\`${e}\`) exceeds padding size (\`${t}\`).`), Object.defineProperty(this, "name", {
				enumerable: !0,
				configurable: !0,
				writable: !0,
				value: "Hex.SizeExceedsPaddingSizeError"
			});
		}
	};
}));
// node_modules/ox/_esm/core/Withdrawal.js
function Gf(e) {
	return {
		address: e.address,
		amount: Tf(e.amount),
		index: Tf(e.index),
		validatorIndex: Tf(e.validatorIndex)
	};
}
var Kf = o((() => {
	Wf();
}));
// node_modules/ox/_esm/core/BlockOverrides.js
function qf(e) {
	return {
		...typeof e.baseFeePerGas == "bigint" && { baseFeePerGas: Tf(e.baseFeePerGas) },
		...typeof e.blobBaseFee == "bigint" && { blobBaseFee: Tf(e.blobBaseFee) },
		...typeof e.feeRecipient == "string" && { feeRecipient: e.feeRecipient },
		...typeof e.gasLimit == "bigint" && { gasLimit: Tf(e.gasLimit) },
		...typeof e.number == "bigint" && { number: Tf(e.number) },
		...typeof e.prevRandao == "bigint" && { prevRandao: Tf(e.prevRandao) },
		...typeof e.time == "bigint" && { time: Tf(e.time) },
		...e.withdrawals && { withdrawals: e.withdrawals.map(Gf) }
	};
}
var Jf = o((() => {
	Wf(), Kf();
})), Yf, Xf, Zf, Qf, $f, ep, tp, np, rp, ip, ap = o((() => {
	Yf = [
		{
			inputs: [{
				components: [
					{
						name: "target",
						type: "address"
					},
					{
						name: "allowFailure",
						type: "bool"
					},
					{
						name: "callData",
						type: "bytes"
					}
				],
				name: "calls",
				type: "tuple[]"
			}],
			name: "aggregate3",
			outputs: [{
				components: [{
					name: "success",
					type: "bool"
				}, {
					name: "returnData",
					type: "bytes"
				}],
				name: "returnData",
				type: "tuple[]"
			}],
			stateMutability: "view",
			type: "function"
		},
		{
			inputs: [{
				name: "addr",
				type: "address"
			}],
			name: "getEthBalance",
			outputs: [{
				name: "balance",
				type: "uint256"
			}],
			stateMutability: "view",
			type: "function"
		},
		{
			inputs: [],
			name: "getCurrentBlockTimestamp",
			outputs: [{
				internalType: "uint256",
				name: "timestamp",
				type: "uint256"
			}],
			stateMutability: "view",
			type: "function"
		}
	], Xf = [{
		name: "query",
		type: "function",
		stateMutability: "view",
		inputs: [{
			type: "tuple[]",
			name: "queries",
			components: [
				{
					type: "address",
					name: "sender"
				},
				{
					type: "string[]",
					name: "urls"
				},
				{
					type: "bytes",
					name: "data"
				}
			]
		}],
		outputs: [{
			type: "bool[]",
			name: "failures"
		}, {
			type: "bytes[]",
			name: "responses"
		}]
	}, {
		name: "HttpError",
		type: "error",
		inputs: [{
			type: "uint16",
			name: "status"
		}, {
			type: "string",
			name: "message"
		}]
	}], Zf = [
		{
			inputs: [{
				name: "dns",
				type: "bytes"
			}],
			name: "DNSDecodingFailed",
			type: "error"
		},
		{
			inputs: [{
				name: "ens",
				type: "string"
			}],
			name: "DNSEncodingFailed",
			type: "error"
		},
		{
			inputs: [],
			name: "EmptyAddress",
			type: "error"
		},
		{
			inputs: [{
				name: "status",
				type: "uint16"
			}, {
				name: "message",
				type: "string"
			}],
			name: "HttpError",
			type: "error"
		},
		{
			inputs: [],
			name: "InvalidBatchGatewayResponse",
			type: "error"
		},
		{
			inputs: [{
				name: "errorData",
				type: "bytes"
			}],
			name: "ResolverError",
			type: "error"
		},
		{
			inputs: [{
				name: "name",
				type: "bytes"
			}, {
				name: "resolver",
				type: "address"
			}],
			name: "ResolverNotContract",
			type: "error"
		},
		{
			inputs: [{
				name: "name",
				type: "bytes"
			}],
			name: "ResolverNotFound",
			type: "error"
		},
		{
			inputs: [{
				name: "primary",
				type: "string"
			}, {
				name: "primaryAddress",
				type: "bytes"
			}],
			name: "ReverseAddressMismatch",
			type: "error"
		},
		{
			inputs: [{
				internalType: "bytes4",
				name: "selector",
				type: "bytes4"
			}],
			name: "UnsupportedResolverProfile",
			type: "error"
		}
	], Qf = [...Zf, {
		name: "resolveWithGateways",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				name: "name",
				type: "bytes"
			},
			{
				name: "data",
				type: "bytes"
			},
			{
				name: "gateways",
				type: "string[]"
			}
		],
		outputs: [{
			name: "",
			type: "bytes"
		}, {
			name: "address",
			type: "address"
		}]
	}], $f = [...Zf, {
		name: "reverseWithGateways",
		type: "function",
		stateMutability: "view",
		inputs: [
			{
				type: "bytes",
				name: "reverseName"
			},
			{
				type: "uint256",
				name: "coinType"
			},
			{
				type: "string[]",
				name: "gateways"
			}
		],
		outputs: [
			{
				type: "string",
				name: "resolvedName"
			},
			{
				type: "address",
				name: "resolver"
			},
			{
				type: "address",
				name: "reverseResolver"
			}
		]
	}], ep = [{
		name: "text",
		type: "function",
		stateMutability: "view",
		inputs: [{
			name: "name",
			type: "bytes32"
		}, {
			name: "key",
			type: "string"
		}],
		outputs: [{
			name: "",
			type: "string"
		}]
	}], tp = [{
		name: "addr",
		type: "function",
		stateMutability: "view",
		inputs: [{
			name: "name",
			type: "bytes32"
		}],
		outputs: [{
			name: "",
			type: "address"
		}]
	}, {
		name: "addr",
		type: "function",
		stateMutability: "view",
		inputs: [{
			name: "name",
			type: "bytes32"
		}, {
			name: "coinType",
			type: "uint256"
		}],
		outputs: [{
			name: "",
			type: "bytes"
		}]
	}], np = [{
		name: "isValidSignature",
		type: "function",
		stateMutability: "view",
		inputs: [{
			name: "hash",
			type: "bytes32"
		}, {
			name: "signature",
			type: "bytes"
		}],
		outputs: [{
			name: "",
			type: "bytes4"
		}]
	}], rp = [{
		inputs: [
			{
				name: "_signer",
				type: "address"
			},
			{
				name: "_hash",
				type: "bytes32"
			},
			{
				name: "_signature",
				type: "bytes"
			}
		],
		stateMutability: "nonpayable",
		type: "constructor"
	}, {
		inputs: [
			{
				name: "_signer",
				type: "address"
			},
			{
				name: "_hash",
				type: "bytes32"
			},
			{
				name: "_signature",
				type: "bytes"
			}
		],
		outputs: [{ type: "bool" }],
		stateMutability: "nonpayable",
		type: "function",
		name: "isValidSig"
	}], ip = [
		{
			type: "event",
			name: "Approval",
			inputs: [
				{
					indexed: !0,
					name: "owner",
					type: "address"
				},
				{
					indexed: !0,
					name: "spender",
					type: "address"
				},
				{
					indexed: !1,
					name: "value",
					type: "uint256"
				}
			]
		},
		{
			type: "event",
			name: "Transfer",
			inputs: [
				{
					indexed: !0,
					name: "from",
					type: "address"
				},
				{
					indexed: !0,
					name: "to",
					type: "address"
				},
				{
					indexed: !1,
					name: "value",
					type: "uint256"
				}
			]
		},
		{
			type: "function",
			name: "allowance",
			stateMutability: "view",
			inputs: [{
				name: "owner",
				type: "address"
			}, {
				name: "spender",
				type: "address"
			}],
			outputs: [{ type: "uint256" }]
		},
		{
			type: "function",
			name: "approve",
			stateMutability: "nonpayable",
			inputs: [{
				name: "spender",
				type: "address"
			}, {
				name: "amount",
				type: "uint256"
			}],
			outputs: [{ type: "bool" }]
		},
		{
			type: "function",
			name: "balanceOf",
			stateMutability: "view",
			inputs: [{
				name: "account",
				type: "address"
			}],
			outputs: [{ type: "uint256" }]
		},
		{
			type: "function",
			name: "decimals",
			stateMutability: "view",
			inputs: [],
			outputs: [{ type: "uint8" }]
		},
		{
			type: "function",
			name: "name",
			stateMutability: "view",
			inputs: [],
			outputs: [{ type: "string" }]
		},
		{
			type: "function",
			name: "symbol",
			stateMutability: "view",
			inputs: [],
			outputs: [{ type: "string" }]
		},
		{
			type: "function",
			name: "totalSupply",
			stateMutability: "view",
			inputs: [],
			outputs: [{ type: "uint256" }]
		},
		{
			type: "function",
			name: "transfer",
			stateMutability: "nonpayable",
			inputs: [{
				name: "recipient",
				type: "address"
			}, {
				name: "amount",
				type: "uint256"
			}],
			outputs: [{ type: "bool" }]
		},
		{
			type: "function",
			name: "transferFrom",
			stateMutability: "nonpayable",
			inputs: [
				{
					name: "sender",
					type: "address"
				},
				{
					name: "recipient",
					type: "address"
				},
				{
					name: "amount",
					type: "uint256"
				}
			],
			outputs: [{ type: "bool" }]
		}
	];
})), op = o((() => {})), sp, cp, lp, up, dp = o((() => {
	sp = "0x608060405234801561001057600080fd5b5060405161018e38038061018e83398101604081905261002f91610124565b6000808351602085016000f59050803b61004857600080fd5b6000808351602085016000855af16040513d6000823e81610067573d81fd5b3d81f35b634e487b7160e01b600052604160045260246000fd5b600082601f83011261009257600080fd5b81516001600160401b038111156100ab576100ab61006b565b604051601f8201601f19908116603f011681016001600160401b03811182821017156100d9576100d961006b565b6040528181528382016020018510156100f157600080fd5b60005b82811015610110576020818601810151838301820152016100f4565b506000918101602001919091529392505050565b6000806040838503121561013757600080fd5b82516001600160401b0381111561014d57600080fd5b61015985828601610081565b602085015190935090506001600160401b0381111561017757600080fd5b61018385828601610081565b915050925092905056fe", cp = "0x608060405234801561001057600080fd5b506040516102c03803806102c083398101604081905261002f916101e6565b836001600160a01b03163b6000036100e457600080836001600160a01b03168360405161005c9190610270565b6000604051808303816000865af19150503d8060008114610099576040519150601f19603f3d011682016040523d82523d6000602084013e61009e565b606091505b50915091508115806100b857506001600160a01b0386163b155b156100e1578060405163101bb98d60e01b81526004016100d8919061028c565b60405180910390fd5b50505b6000808451602086016000885af16040513d6000823e81610103573d81fd5b3d81f35b80516001600160a01b038116811461011e57600080fd5b919050565b634e487b7160e01b600052604160045260246000fd5b60005b8381101561015457818101518382015260200161013c565b50506000910152565b600082601f83011261016e57600080fd5b81516001600160401b0381111561018757610187610123565b604051601f8201601f19908116603f011681016001600160401b03811182821017156101b5576101b5610123565b6040528181528382016020018510156101cd57600080fd5b6101de826020830160208701610139565b949350505050565b600080600080608085870312156101fc57600080fd5b61020585610107565b60208601519094506001600160401b0381111561022157600080fd5b61022d8782880161015d565b93505061023c60408601610107565b60608601519092506001600160401b0381111561025857600080fd5b6102648782880161015d565b91505092959194509250565b60008251610282818460208701610139565b9190910192915050565b60208152600082518060208401526102ab816040850160208701610139565b601f01601f1916919091016040019291505056fe", lp = "0x608060405234801561001057600080fd5b506040516106ad3803806106ad83398101604081905261002f91610537565b600061003c848484610048565b9050806000526001601ff35b60007f649264926492649264926492649264926492649264926492649264926492649261007483610425565b036101e7576000606080848060200190518101906100929190610590565b60405192955090935091506000906001600160a01b038516906100b69085906105f6565b6000604051808303816000865af19150503d80600081146100f3576040519150601f19603f3d011682016040523d82523d6000602084013e6100f8565b606091505b50509050876001600160a01b03163b60000361016057806101605760405162461bcd60e51b815260206004820152601e60248201527f5369676e617475726556616c696461746f723a206465706c6f796d656e74000060448201526064015b60405180910390fd5b604051630b135d3f60e11b808252906001600160a01b038a1690631626ba7e90610190908b908790600401610612565b602060405180830381865afa1580156101ad573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906101d1919061064c565b6001600160e01b0319161494505050505061041e565b6001600160a01b0384163b1561027a57604051630b135d3f60e11b808252906001600160a01b03861690631626ba7e906102279087908790600401610612565b602060405180830381865afa158015610244573d6000803e3d6000fd5b505050506040513d601f19601f82011682018060405250810190610268919061064c565b6001600160e01b03191614905061041e565b81516041146102df5760405162461bcd60e51b815260206004820152603a602482015260008051602061068d83398151915260448201527f3a20696e76616c6964207369676e6174757265206c656e6774680000000000006064820152608401610157565b6102e761043e565b5060208201516040808401518451859392600091859190811061030c5761030c610676565b016020015160f81c9050601b811480159061032b57508060ff16601c14155b1561038c5760405162461bcd60e51b815260206004820152603b602482015260008051602061068d83398151915260448201527f3a20696e76616c6964207369676e617475726520762076616c756500000000006064820152608401610157565b604080516000808252602082018084528a905260ff841692820192909252606081018590526080810184905260019060a0016020604051602081039080840390855afa1580156103e0573d6000803e3d6000fd5b5050604051601f1901519150506001600160a01b038116158015906104165750886001600160a01b0316816001600160a01b0316145b955050505050505b9392505050565b600060208251101561043657600080fd5b508051015190565b60405180606001604052806003906020820280368337509192915050565b6001600160a01b038116811461047157600080fd5b50565b634e487b7160e01b600052604160045260246000fd5b60005b838110156104a557818101518382015260200161048d565b50506000910152565b600082601f8301126104bf57600080fd5b81516001600160401b038111156104d8576104d8610474565b604051601f8201601f19908116603f011681016001600160401b038111828210171561050657610506610474565b60405281815283820160200185101561051e57600080fd5b61052f82602083016020870161048a565b949350505050565b60008060006060848603121561054c57600080fd5b83516105578161045c565b6020850151604086015191945092506001600160401b0381111561057a57600080fd5b610586868287016104ae565b9150509250925092565b6000806000606084860312156105a557600080fd5b83516105b08161045c565b60208501519093506001600160401b038111156105cc57600080fd5b6105d8868287016104ae565b604086015190935090506001600160401b0381111561057a57600080fd5b6000825161060881846020870161048a565b9190910192915050565b828152604060208201526000825180604084015261063781606085016020870161048a565b601f01601f1916919091016060019392505050565b60006020828403121561065e57600080fd5b81516001600160e01b03198116811461041e57600080fd5b634e487b7160e01b600052603260045260246000fdfe5369676e617475726556616c696461746f72237265636f7665725369676e6572", up = "0x608060405234801561001057600080fd5b506115b9806100206000396000f3fe6080604052600436106100f35760003560e01c80634d2301cc1161008a578063a8b0574e11610059578063a8b0574e14610325578063bce38bd714610350578063c3077fa914610380578063ee82ac5e146103b2576100f3565b80634d2301cc1461026257806372425d9d1461029f57806382ad56cb146102ca57806386d516e8146102fa576100f3565b80633408e470116100c65780633408e470146101af578063399542e9146101da5780633e64a6961461020c57806342cbb15c14610237576100f3565b80630f28c97d146100f8578063174dea7114610123578063252dba421461015357806327e86d6e14610184575b600080fd5b34801561010457600080fd5b5061010d6103ef565b60405161011a9190610c0a565b60405180910390f35b61013d60048036038101906101389190610c94565b6103f7565b60405161014a9190610e94565b60405180910390f35b61016d60048036038101906101689190610f0c565b610615565b60405161017b92919061101b565b60405180910390f35b34801561019057600080fd5b506101996107ab565b6040516101a69190611064565b60405180910390f35b3480156101bb57600080fd5b506101c46107b7565b6040516101d19190610c0a565b60405180910390f35b6101f460048036038101906101ef91906110ab565b6107bf565b6040516102039392919061110b565b60405180910390f35b34801561021857600080fd5b506102216107e1565b60405161022e9190610c0a565b60405180910390f35b34801561024357600080fd5b5061024c6107e9565b6040516102599190610c0a565b60405180910390f35b34801561026e57600080fd5b50610289600480360381019061028491906111a7565b6107f1565b6040516102969190610c0a565b60405180910390f35b3480156102ab57600080fd5b506102b4610812565b6040516102c19190610c0a565b60405180910390f35b6102e460048036038101906102df919061122a565b61081a565b6040516102f19190610e94565b60405180910390f35b34801561030657600080fd5b5061030f6109e4565b60405161031c9190610c0a565b60405180910390f35b34801561033157600080fd5b5061033a6109ec565b6040516103479190611286565b60405180910390f35b61036a600480360381019061036591906110ab565b6109f4565b6040516103779190610e94565b60405180910390f35b61039a60048036038101906103959190610f0c565b610ba6565b6040516103a99392919061110b565b60405180910390f35b3480156103be57600080fd5b506103d960048036038101906103d491906112cd565b610bca565b6040516103e69190611064565b60405180910390f35b600042905090565b60606000808484905090508067ffffffffffffffff81111561041c5761041b6112fa565b5b60405190808252806020026020018201604052801561045557816020015b610442610bd5565b81526020019060019003908161043a5790505b5092503660005b828110156105c957600085828151811061047957610478611329565b5b6020026020010151905087878381811061049657610495611329565b5b90506020028101906104a89190611367565b925060008360400135905080860195508360000160208101906104cb91906111a7565b73ffffffffffffffffffffffffffffffffffffffff16818580606001906104f2919061138f565b604051610500929190611431565b60006040518083038185875af1925050503d806000811461053d576040519150601f19603f3d011682016040523d82523d6000602084013e610542565b606091505b5083600001846020018290528215151515815250505081516020850135176105bc577f08c379a000000000000000000000000000000000000000000000000000000000600052602060045260176024527f4d756c746963616c6c333a2063616c6c206661696c656400000000000000000060445260846000fd5b826001019250505061045c565b5082341461060c576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610603906114a7565b60405180910390fd5b50505092915050565b6000606043915060008484905090508067ffffffffffffffff81111561063e5761063d6112fa565b5b60405190808252806020026020018201604052801561067157816020015b606081526020019060019003908161065c5790505b5091503660005b828110156107a157600087878381811061069557610694611329565b5b90506020028101906106a791906114c7565b92508260000160208101906106bc91906111a7565b73ffffffffffffffffffffffffffffffffffffffff168380602001906106e2919061138f565b6040516106f0929190611431565b6000604051808303816000865af19150503d806000811461072d576040519150601f19603f3d011682016040523d82523d6000602084013e610732565b606091505b5086848151811061074657610745611329565b5b60200260200101819052819250505080610795576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161078c9061153b565b60405180910390fd5b81600101915050610678565b5050509250929050565b60006001430340905090565b600046905090565b6000806060439250434091506107d68686866109f4565b905093509350939050565b600048905090565b600043905090565b60008173ffffffffffffffffffffffffffffffffffffffff16319050919050565b600044905090565b606060008383905090508067ffffffffffffffff81111561083e5761083d6112fa565b5b60405190808252806020026020018201604052801561087757816020015b610864610bd5565b81526020019060019003908161085c5790505b5091503660005b828110156109db57600084828151811061089b5761089a611329565b5b602002602001015190508686838181106108b8576108b7611329565b5b90506020028101906108ca919061155b565b92508260000160208101906108df91906111a7565b73ffffffffffffffffffffffffffffffffffffffff16838060400190610905919061138f565b604051610913929190611431565b6000604051808303816000865af19150503d8060008114610950576040519150601f19603f3d011682016040523d82523d6000602084013e610955565b606091505b5082600001836020018290528215151515815250505080516020840135176109cf577f08c379a000000000000000000000000000000000000000000000000000000000600052602060045260176024527f4d756c746963616c6c333a2063616c6c206661696c656400000000000000000060445260646000fd5b8160010191505061087e565b50505092915050565b600045905090565b600041905090565b606060008383905090508067ffffffffffffffff811115610a1857610a176112fa565b5b604051908082528060200260200182016040528015610a5157816020015b610a3e610bd5565b815260200190600190039081610a365790505b5091503660005b82811015610b9c576000848281518110610a7557610a74611329565b5b60200260200101519050868683818110610a9257610a91611329565b5b9050602002810190610aa491906114c7565b9250826000016020810190610ab991906111a7565b73ffffffffffffffffffffffffffffffffffffffff16838060200190610adf919061138f565b604051610aed929190611431565b6000604051808303816000865af19150503d8060008114610b2a576040519150601f19603f3d011682016040523d82523d6000602084013e610b2f565b606091505b508260000183602001829052821515151581525050508715610b90578060000151610b8f576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610b869061153b565b60405180910390fd5b5b81600101915050610a58565b5050509392505050565b6000806060610bb7600186866107bf565b8093508194508295505050509250925092565b600081409050919050565b6040518060400160405280600015158152602001606081525090565b6000819050919050565b610c0481610bf1565b82525050565b6000602082019050610c1f6000830184610bfb565b92915050565b600080fd5b600080fd5b600080fd5b600080fd5b600080fd5b60008083601f840112610c5457610c53610c2f565b5b8235905067ffffffffffffffff811115610c7157610c70610c34565b5b602083019150836020820283011115610c8d57610c8c610c39565b5b9250929050565b60008060208385031215610cab57610caa610c25565b5b600083013567ffffffffffffffff811115610cc957610cc8610c2a565b5b610cd585828601610c3e565b92509250509250929050565b600081519050919050565b600082825260208201905092915050565b6000819050602082019050919050565b60008115159050919050565b610d2281610d0d565b82525050565b600081519050919050565b600082825260208201905092915050565b60005b83811015610d62578082015181840152602081019050610d47565b83811115610d71576000848401525b50505050565b6000601f19601f8301169050919050565b6000610d9382610d28565b610d9d8185610d33565b9350610dad818560208601610d44565b610db681610d77565b840191505092915050565b6000604083016000830151610dd96000860182610d19565b5060208301518482036020860152610df18282610d88565b9150508091505092915050565b6000610e0a8383610dc1565b905092915050565b6000602082019050919050565b6000610e2a82610ce1565b610e348185610cec565b935083602082028501610e4685610cfd565b8060005b85811015610e825784840389528151610e638582610dfe565b9450610e6e83610e12565b925060208a01995050600181019050610e4a565b50829750879550505050505092915050565b60006020820190508181036000830152610eae8184610e1f565b905092915050565b60008083601f840112610ecc57610ecb610c2f565b5b8235905067ffffffffffffffff811115610ee957610ee8610c34565b5b602083019150836020820283011115610f0557610f04610c39565b5b9250929050565b60008060208385031215610f2357610f22610c25565b5b600083013567ffffffffffffffff811115610f4157610f40610c2a565b5b610f4d85828601610eb6565b92509250509250929050565b600081519050919050565b600082825260208201905092915050565b6000819050602082019050919050565b6000610f918383610d88565b905092915050565b6000602082019050919050565b6000610fb182610f59565b610fbb8185610f64565b935083602082028501610fcd85610f75565b8060005b858110156110095784840389528151610fea8582610f85565b9450610ff583610f99565b925060208a01995050600181019050610fd1565b50829750879550505050505092915050565b60006040820190506110306000830185610bfb565b81810360208301526110428184610fa6565b90509392505050565b6000819050919050565b61105e8161104b565b82525050565b60006020820190506110796000830184611055565b92915050565b61108881610d0d565b811461109357600080fd5b50565b6000813590506110a58161107f565b92915050565b6000806000604084860312156110c4576110c3610c25565b5b60006110d286828701611096565b935050602084013567ffffffffffffffff8111156110f3576110f2610c2a565b5b6110ff86828701610eb6565b92509250509250925092565b60006060820190506111206000830186610bfb565b61112d6020830185611055565b818103604083015261113f8184610e1f565b9050949350505050565b600073ffffffffffffffffffffffffffffffffffffffff82169050919050565b600061117482611149565b9050919050565b61118481611169565b811461118f57600080fd5b50565b6000813590506111a18161117b565b92915050565b6000602082840312156111bd576111bc610c25565b5b60006111cb84828501611192565b91505092915050565b60008083601f8401126111ea576111e9610c2f565b5b8235905067ffffffffffffffff81111561120757611206610c34565b5b60208301915083602082028301111561122357611222610c39565b5b9250929050565b6000806020838503121561124157611240610c25565b5b600083013567ffffffffffffffff81111561125f5761125e610c2a565b5b61126b858286016111d4565b92509250509250929050565b61128081611169565b82525050565b600060208201905061129b6000830184611277565b92915050565b6112aa81610bf1565b81146112b557600080fd5b50565b6000813590506112c7816112a1565b92915050565b6000602082840312156112e3576112e2610c25565b5b60006112f1848285016112b8565b91505092915050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052604160045260246000fd5b7f4e487b7100000000000000000000000000000000000000000000000000000000600052603260045260246000fd5b600080fd5b600080fd5b600080fd5b60008235600160800383360303811261138357611382611358565b5b80830191505092915050565b600080833560016020038436030381126113ac576113ab611358565b5b80840192508235915067ffffffffffffffff8211156113ce576113cd61135d565b5b6020830192506001820236038313156113ea576113e9611362565b5b509250929050565b600081905092915050565b82818337600083830152505050565b600061141883856113f2565b93506114258385846113fd565b82840190509392505050565b600061143e82848661140c565b91508190509392505050565b600082825260208201905092915050565b7f4d756c746963616c6c333a2076616c7565206d69736d61746368000000000000600082015250565b6000611491601a8361144a565b915061149c8261145b565b602082019050919050565b600060208201905081810360008301526114c081611484565b9050919050565b6000823560016040038336030381126114e3576114e2611358565b5b80830191505092915050565b7f4d756c746963616c6c333a2063616c6c206661696c6564000000000000000000600082015250565b600061152560178361144a565b9150611530826114ef565b602082019050919050565b6000602082019050818103600083015261155481611518565b9050919050565b60008235600160600383360303811261157757611576611358565b5b8083019150509291505056fea264697066735822122020c1bc9aacf8e4a6507193432a895a8e77094f45a1395583f07b24e860ef06cd64736f6c634300080c0033";
}));
// node_modules/viem/_esm/utils/abi/encodeDeployData.js
function fp(e) {
	let { abi: t, args: n, bytecode: r } = e;
	if (!n || n.length === 0) return r;
	let i = t.find((e) => "type" in e && e.type === "constructor");
	if (!i) throw new Ot({ docsPath: pp });
	if (!("inputs" in i) || !i.inputs || i.inputs.length === 0) throw new kt({ docsPath: pp });
	return ri([r, si(i.inputs, n)]);
}
var pp, mp = o((() => {
	A(), yi(), pp = "/docs/contract/encodeDeployData";
}));
// node_modules/viem/_esm/utils/chain/getChainContractAddress.js
function hp({ blockNumber: e, chain: t, contract: n }) {
	let r = t?.contracts?.[n];
	if (!r) throw new Fu({
		chain: t,
		contract: { name: n }
	});
	if (e !== void 0 && r.blockCreated !== void 0 && r.blockCreated > e) throw new Fu({
		blockNumber: e,
		chain: t,
		contract: {
			name: n,
			blockCreated: r.blockCreated
		}
	});
	return r.address;
}
var gp = o((() => {
	Ru();
}));
// node_modules/viem/_esm/utils/errors/getCallError.js
function _p(e, { docsPath: t, ...n }) {
	let r = (() => {
		let t = tu(e, n);
		return t instanceof $l ? e : t;
	})();
	return new no(r, {
		docsPath: t,
		...n
	});
}
var vp = o((() => {
	co(), eu(), nu();
}));
// node_modules/viem/_esm/utils/promise/withResolvers.js
function yp() {
	let e = () => void 0, t = () => void 0;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
// node_modules/viem/_esm/utils/promise/createBatchScheduler.js
function bp({ fn: e, getSize: t = () => 1, id: n, shouldSplitBatch: r, wait: i = 0, sort: a }) {
	let o = async () => {
		let t = xp.get(n)?.items ?? [];
		s();
		let r = t.map(({ args: e }) => e);
		r.length !== 0 && new Promise((t) => t(e(r))).then((e) => {
			a && Array.isArray(e) && e.sort(a);
			for (let n = 0; n < t.length; n++) {
				let { resolve: r } = t[n];
				r?.([e[n], e]);
			}
		}).catch((e) => {
			for (let n = 0; n < t.length; n++) {
				let { reject: r } = t[n];
				r?.(e);
			}
		});
	}, s = () => {
		clearTimeout(Sp.get(n)), Sp.delete(n), xp.delete(n);
	};
	return {
		flush: s,
		async schedule(e) {
			let { promise: a, resolve: s, reject: c } = yp(), l = t(e), u = xp.get(n);
			u && r?.(u.size + l) && o();
			let d = xp.get(n);
			return d ? (d.items.push({
				args: e,
				resolve: s,
				reject: c
			}), d.size += l, a) : (xp.set(n, {
				items: [{
					args: e,
					resolve: s,
					reject: c
				}],
				size: l
			}), Sp.set(n, setTimeout(o, i)), a);
		}
	};
}
var xp, Sp, Cp = o((() => {
	xp = /*#__PURE__*/ new Map(), Sp = /*#__PURE__*/ new Map();
})), wp, Tp, Ep, Dp = o((() => {
	Ca(), k(), to(), wp = class extends O {
		constructor({ callbackSelector: e, cause: t, data: n, extraData: r, sender: i, urls: a }) {
			super(t.shortMessage || "An error occurred while fetching for an offchain result.", {
				cause: t,
				metaMessages: [
					...t.metaMessages || [],
					t.metaMessages?.length ? "" : [],
					"Offchain Gateway Call:",
					a && ["  Gateway URL(s):", ...a.map((e) => `    ${eo(e)}`)],
					`  Sender: ${i}`,
					`  Data: ${n}`,
					`  Callback selector: ${e}`,
					`  Extra data: ${r}`
				].flat(),
				name: "OffchainLookupError"
			});
		}
	}, Tp = class extends O {
		constructor({ result: e, url: t }) {
			super("Offchain gateway response is malformed. Response data must be a hex value.", {
				metaMessages: [`Gateway URL: ${eo(t)}`, `Response: ${z(e)}`],
				name: "OffchainLookupResponseMalformedError"
			});
		}
	}, Ep = class extends O {
		constructor({ sender: e, to: t }) {
			super("Reverted sender address does not match target contract address (`to`).", {
				metaMessages: [`Contract address: ${t}`, `OffchainLookup sender address: ${e}`],
				name: "OffchainLookupSenderMismatchError"
			});
		}
	};
}));
// node_modules/viem/_esm/utils/abi/decodeFunctionData.js
function Op(e) {
	let { abi: t, data: n } = e, r = bi(n, 0, 4), i = t.find((e) => e.type === "function" && r === Ei(bt(e)));
	if (!i) throw new Ut(r, { docsPath: "/docs/contract/decodeFunctionData" });
	return {
		functionName: i.name,
		args: "inputs" in i && i.inputs && i.inputs.length > 0 ? ia(i.inputs, bi(n, 4)) : void 0
	};
}
var kp = o((() => {
	A(), Ti(), Di(), ba(), Ct();
}));
// node_modules/viem/_esm/utils/abi/encodeErrorResult.js
function Ap(e) {
	let { abi: t, errorName: n, args: r } = e, i = t[0];
	if (n) {
		let e = Oi({
			abi: t,
			args: r,
			name: n
		});
		if (!e) throw new It(n, { docsPath: jp });
		i = e;
	}
	if (i.type !== "error") throw new It(void 0, { docsPath: jp });
	let a = bt(i), o = Ei(a), s = "0x";
	if (r && r.length > 0) {
		if (!i.inputs) throw new Ft(i.name, { docsPath: jp });
		s = si(i.inputs, r);
	}
	return ri([o, s]);
}
var jp, Mp = o((() => {
	A(), Di(), yi(), Ct(), Mi(), jp = "/docs/contract/encodeErrorResult";
}));
// node_modules/viem/_esm/utils/abi/encodeFunctionResult.js
function Np(e) {
	let { abi: t, functionName: n, result: r } = e, i = t[0];
	if (n) {
		let e = Oi({
			abi: t,
			name: n
		});
		if (!e) throw new Vt(n, { docsPath: Pp });
		i = e;
	}
	if (i.type !== "function") throw new Vt(void 0, { docsPath: Pp });
	if (!i.outputs) throw new Ht(i.name, { docsPath: Pp });
	let a = (() => {
		if (i.outputs.length === 0) return [];
		if (i.outputs.length === 1) return [r];
		if (Array.isArray(r)) return r;
		throw new Xt(r);
	})();
	return si(i.outputs, a);
}
var Pp, Fp = o((() => {
	A(), yi(), Mi(), Pp = "/docs/contract/encodeFunctionResult";
}));
// node_modules/viem/_esm/utils/ens/localBatchGatewayRequest.js
function Ip() {
	let e = 0, t = [];
	return {
		bytes: Bp.bytes,
		queries: Bp.queries,
		async run(n) {
			e >= Bp.concurrency ? await new Promise((e) => t.push(e)) : e++;
			try {
				return await n();
			} finally {
				let n = t.shift();
				n ? n() : e--;
			}
		}
	};
}
async function Lp(e) {
	let { data: t, ccipRequest: n, budget: r = Ip(), depth: i = 0 } = e, { args: [a] } = Op({
		abi: Xf,
		data: t
	}), o = [], s = [];
	return await Promise.all(a.map(async (e, t) => {
		try {
			let a = e.urls.includes(zp);
			if (a && i + 1 >= Bp.depth) throw new B({
				details: `CCIP Read exceeded the maximum batch depth (${Bp.depth}).`,
				url: zp
			});
			if (a) s[t] = await Lp({
				data: e.data,
				ccipRequest: n,
				budget: r,
				depth: i + 1
			});
			else {
				if (r.queries <= 0) throw new B({
					details: `CCIP Read exceeded the maximum number of queries (${Bp.queries}).`,
					url: e.urls[0] ?? ""
				});
				let i = e.urls.slice(0, r.queries);
				r.queries -= Math.max(1, i.length);
				let a = await r.run(async () => r.bytes < 0 ? "0x" : n({
					...e,
					urls: i
				}));
				if (r.bytes -= D(a), r.bytes < 0) throw new B({
					details: `CCIP Read exceeded the maximum response size (${Bp.bytes} bytes).`,
					url: zp
				});
				s[t] = a;
			}
			o[t] = !1;
		} catch (e) {
			if (r.bytes < 0) throw e;
			o[t] = !0, s[t] = Rp(e);
		}
	})), Np({
		abi: Xf,
		functionName: "query",
		result: [o, s]
	});
}
function Rp(e) {
	return e.name === "HttpRequestError" && e.status ? Ap({
		abi: Xf,
		errorName: "HttpError",
		args: [e.status, e.shortMessage]
	}) : Ap({
		abi: [Gi],
		errorName: "Error",
		args: ["shortMessage" in e ? e.shortMessage : e.message]
	});
}
var zp, Bp, Vp = o((() => {
	ap(), qi(), po(), kp(), Mp(), Fp(), zp = "x-batch-gateway:true", Bp = {
		bytes: 0xa00000,
		concurrency: 16,
		depth: 4,
		queries: 256
	};
}));
// node_modules/viem/_esm/utils/internal/http.js
function Hp(e) {
	let t = e.filter((e) => !!e);
	if (t.length < 2) return {
		signal: t[0] ?? null,
		cleanup: () => {}
	};
	let n = new AbortController(), r = () => {
		i(), n.abort(t.find((e) => e.aborted)?.reason);
	}, i = () => {
		for (let e of t) e.removeEventListener("abort", r);
	};
	for (let e of t) {
		if (e.aborted) {
			i(), n.abort(e.reason);
			break;
		}
		e.addEventListener("abort", r);
	}
	return {
		signal: n.signal,
		cleanup: i
	};
}
async function Up(e, { maxResponseBodySize: t }) {
	if (t === !1) return e.text();
	let n = e.headers.get("Content-Length");
	if (n) {
		let r = Number(n);
		if (r > t) throw await e.body?.cancel(), new lo({
			maxSize: t,
			size: r
		});
	}
	if (!e.body) {
		let n = await e.text(), r = new TextEncoder().encode(n).length;
		if (r > t) throw new lo({
			maxSize: t,
			size: r
		});
		return n;
	}
	let r = e.body.getReader(), i = new TextDecoder(), a = "", o = 0;
	try {
		for (;;) {
			let { done: e, value: n } = await r.read();
			if (e) break;
			if (o += n.byteLength, o > t) throw await r.cancel(), new lo({
				maxSize: t,
				size: o
			});
			a += i.decode(n, { stream: !0 });
		}
		return a += i.decode(), a;
	} finally {
		r.releaseLock();
	}
}
var Wp = o((() => {
	po();
}));
// node_modules/viem/_esm/utils/promise/withTimeout.js
function Gp(e, { errorInstance: t = /* @__PURE__ */ Error("timed out"), timeout: n, signal: r }) {
	return new Promise((i, a) => {
		(async () => {
			let o, s = new AbortController();
			try {
				n > 0 && (o = setTimeout(() => {
					r ? s.abort() : a(t);
				}, n)), i(await e({ signal: s?.signal || null }));
			} catch (e) {
				if (s?.signal.aborted && Qa(e)) {
					a(t);
					return;
				}
				a(e);
			} finally {
				clearTimeout(o);
			}
		})();
	});
}
var Kp = o((() => {
	to();
})), qp = /* @__PURE__ */ c({
	ccipRequest: () => Yp,
	offchainLookup: () => Jp,
	offchainLookupAbiItem: () => tm,
	offchainLookupSignature: () => em
});
async function Jp(e, { blockHash: t, blockNumber: n, blockTag: r, budget: i = Ip(), data: a, depth: o = 0, requestOptions: s, requireCanonical: c, to: l }) {
	let { args: u } = xa({
		data: a,
		abi: [tm]
	}), [d, f, p, m, h] = u, { ccipRead: g } = e, _ = g && typeof g?.request == "function" ? g.request : Yp, v = Zp(e.transport);
	try {
		if (o >= Bp.depth) throw new B({
			details: `CCIP Read exceeded the maximum callback depth (${Bp.depth}).`,
			url: f[0] ?? ""
		});
		if (!cd(l, d)) throw new Ep({
			sender: d,
			to: l
		});
		let a = ti([m, si([{ type: "bytes" }, { type: "bytes" }], [await (async () => {
			if (f.includes("x-batch-gateway:true")) return Lp({
				budget: i,
				ccipRequest: (e) => _({
					...e,
					requestOptions: s,
					timeout: e.timeout ?? v
				}),
				data: p
			});
			if (i.queries <= 0) throw new B({
				details: `CCIP Read exceeded the maximum number of queries (${Bp.queries}).`,
				url: f[0] ?? ""
			});
			let e = f.slice(0, i.queries);
			return i.queries -= Math.max(1, e.length), i.run(() => _({
				data: p,
				requestOptions: s,
				sender: d,
				timeout: v,
				urls: e
			}));
		})(), h])]);
		try {
			let { data: i } = await rm({
				...e,
				ccipRead: !1
			}, {
				blockHash: t,
				blockNumber: n,
				blockTag: r,
				data: a,
				requestOptions: s,
				requireCanonical: c,
				to: l
			});
			return i;
		} catch (a) {
			let u = dm(a);
			if (u?.slice(0, 10) !== "0x556f1830") throw a;
			return await Jp(e, {
				blockHash: t,
				blockNumber: n,
				blockTag: r,
				budget: i,
				data: u,
				depth: o + 1,
				requestOptions: s,
				requireCanonical: c,
				to: l
			});
		}
	} catch (e) {
		throw s?.signal?.aborted ? Za(s.signal) : Qa(e) ? e : new wp({
			callbackSelector: m,
			cause: e,
			data: a,
			extraData: h,
			sender: d,
			urls: f
		});
	}
}
async function Yp({ data: e, requestOptions: t, sender: n, timeout: r = Qp, urls: i }) {
	let a = /* @__PURE__ */ Error("An unknown error occurred.");
	for (let o of i) {
		if (t?.signal?.aborted) throw Za(t.signal);
		let i = o.replace("{sender}", n.toLowerCase()).replace("{data}", e), s = o.includes("{data}") ? "GET" : "POST", c = s === "POST" ? {
			data: e,
			sender: n
		} : void 0, l = s === "POST" ? { "Content-Type": "application/json" } : {};
		try {
			Xp(i);
			let { response: u, responseBody: d } = await Gp(async ({ signal: e }) => {
				let { signal: n, cleanup: a } = Hp([t?.signal, r > 0 ? e : null]);
				try {
					let e = await fetch(i, {
						body: JSON.stringify(c),
						headers: l,
						method: s,
						...n ? { signal: n } : {}
					});
					return {
						response: e,
						responseBody: await Up(e, { maxResponseBodySize: $p })
					};
				} finally {
					a();
				}
			}, {
				errorInstance: new fo({
					body: c ?? {
						data: e,
						sender: n
					},
					url: o
				}),
				signal: !0,
				timeout: r
			}), f, p;
			if (u.headers.get("Content-Type")?.startsWith("application/json")) {
				let e = JSON.parse(d);
				f = e.data, typeof e.message == "string" && (p = e.message);
			} else f = d;
			if (!u.ok) {
				a = new B({
					body: c,
					details: f?.error ? z(f.error) : p ?? u.statusText,
					headers: u.headers,
					status: u.status,
					url: o
				});
				continue;
			}
			if (!$t(f)) {
				a = new Tp({
					result: f,
					url: o
				});
				continue;
			}
			return f;
		} catch (e) {
			if (t?.signal?.aborted) throw Za(t.signal);
			if (Qa(e)) throw e;
			if (e instanceof B || e instanceof fo || e instanceof lo) {
				a = e;
				continue;
			}
			a = new B({
				body: c,
				cause: e,
				url: o
			});
		}
	}
	throw a;
}
function Xp(e) {
	let t = (() => {
		try {
			return new URL(e);
		} catch {
			throw new B({
				details: "CCIP Read URL is invalid.",
				url: e
			});
		}
	})();
	if (t.protocol !== "http:" && t.protocol !== "https:") throw new B({
		details: `CCIP Read URL scheme "${t.protocol.slice(0, -1)}" is not allowed.`,
		url: e
	});
}
function Zp(e) {
	let t = e.timeout ?? e.config?.timeout;
	if (t !== void 0) return t;
	let n = (e.transports ?? e.value?.transports ?? []).map(Zp).filter((e) => e !== void 0);
	return n.length ? Math.max(...n) : void 0;
}
var Qp, $p, em, tm, nm = o((() => {
	mm(), Dp(), po(), to(), Sa(), yi(), ld(), Vp(), Wp(), Kp(), Ca(), Qp = 1e4, $p = 0xa00000, em = "0x556f1830", tm = {
		name: "OffchainLookup",
		type: "error",
		inputs: [
			{
				name: "sender",
				type: "address"
			},
			{
				name: "urls",
				type: "string[]"
			},
			{
				name: "callData",
				type: "bytes"
			},
			{
				name: "callbackFunction",
				type: "bytes4"
			},
			{
				name: "extraData",
				type: "bytes"
			}
		]
	};
}));
// node_modules/viem/_esm/actions/public/call.js
async function rm(e, t) {
	let { account: n = e.account, authorizationList: r, batch: i = !!e.batch?.multicall, blockHash: a, blockNumber: o, blockTag: s = e.experimental_blockTag ?? "latest", requireCanonical: c, accessList: l, blobs: u, blockOverrides: d, code: f, data: p, factory: m, factoryData: h, gas: g, gasPrice: _, maxFeePerBlobGas: v, maxFeePerGas: y, maxPriorityFeePerGas: b, nonce: x, requestOptions: S, to: C, value: w, stateOverride: T, ...ee } = t, te = n ? R(n) : void 0;
	if (f && (m || h)) throw new O("Cannot provide both `code` & `factory`/`factoryData` as parameters.");
	if (f && C) throw new O("Cannot provide both `code` & `to` as parameters.");
	let ne = f && p, re = m && h && C && p, ie = ne || re, ae = ne ? lm({
		code: f,
		data: p
	}) : re ? um({
		data: p,
		factory: m,
		factoryData: h,
		to: C
	}) : p;
	try {
		hu(t);
		let n = Mu({
			blockHash: a,
			blockNumber: o,
			blockTag: s,
			requireCanonical: c
		}), f = d ? qf(d) : void 0, p = du(T), m = e.chain?.formatters?.transactionRequest?.format, h = (m || au)({
			...iu(ee, { format: m }),
			accessList: l,
			account: te,
			authorizationList: r,
			blobs: u,
			data: ae,
			gas: g,
			gasPrice: _,
			maxFeePerBlobGas: v,
			maxFeePerGas: y,
			maxPriorityFeePerGas: b,
			nonce: x,
			to: ie ? void 0 : C,
			value: w
		}, "call");
		if (i && im({ request: h }) && !f && a === void 0) try {
			let { deployless: t = !1 } = typeof e.batch?.multicall == "object" ? e.batch.multicall : {}, n = sm(e, {
				blockNumber: o,
				deployless: t
			});
			if (!n || !cm(p, n)) return await om(e, {
				...h,
				blockHash: a,
				blockNumber: o,
				blockTag: s,
				multicallAddress: n,
				requestOptions: S,
				requireCanonical: c,
				rpcStateOverride: p
			});
		} catch (e) {
			if (!(e instanceof Lu) && !(e instanceof Fu)) throw e;
		}
		let ne = (() => {
			let e = [h, n];
			return p && f ? [
				...e,
				p,
				f
			] : p ? [...e, p] : f ? [
				...e,
				{},
				f
			] : e;
		})(), re = await e.request({
			method: "eth_call",
			params: ne
		}, S);
		return re === "0x" ? { data: void 0 } : { data: re };
	} catch (n) {
		if (S?.signal?.aborted) throw Za(S.signal);
		if (Qa(n)) throw n;
		let r = dm(n), { offchainLookup: i, offchainLookupSignature: l } = await Promise.resolve().then(() => (nm(), qp));
		if (e.ccipRead !== !1 && r?.slice(0, 10) === l && C) return { data: await i(e, {
			blockHash: a,
			blockNumber: o,
			blockTag: s,
			data: r,
			requestOptions: S,
			requireCanonical: c,
			to: C
		}) };
		throw ie && r?.slice(0, 10) === "0x101bb98d" ? new oo({ factory: m }) : _p(n, {
			...t,
			account: te,
			chain: e.chain
		});
	}
}
function im({ request: e }) {
	let { data: t, to: n, ...r } = e;
	return !(!t || t.startsWith("0x82ad56cb") || !n || Object.values(r).filter((e) => e !== void 0).length > 0);
}
function am(e) {
	if (!e) return "default";
	let t = pm.get(e);
	if (t !== void 0) return t;
	let n = fm++;
	return pm.set(e, n), n;
}
async function om(e, t) {
	let { batchSize: n = 1024, deployless: r = !1, wait: i = 0 } = typeof e.batch?.multicall == "object" ? e.batch.multicall : {}, { blockHash: a, blockNumber: o, blockTag: s = e.experimental_blockTag ?? "latest", requireCanonical: c, data: l, multicallAddress: u, requestOptions: d, rpcStateOverride: f, to: p } = t, m = u === void 0 ? sm(e, {
		blockNumber: o,
		deployless: r
	}) : u, h = Mu({
		blockHash: a,
		blockNumber: o,
		blockTag: s,
		requireCanonical: c
	}), g = typeof h == "string" ? h : JSON.stringify(h), _ = f ? `.${JSON.stringify(f)}` : "", { schedule: v } = bp({
		id: `${e.uid}.${g}.${am(d)}${_}`,
		wait: i,
		getSize: ({ data: e }) => e.length - 2,
		shouldSplitBatch: (e) => e > n * 2,
		fn: async (t) => {
			let n = t.map((e) => ({
				allowFailure: !0,
				callData: e.data,
				target: e.to
			})), r = Hi({
				abi: Yf,
				args: [n],
				functionName: "aggregate3"
			}), i = { ...m === null ? { data: lm({
				code: up,
				data: r
			}) } : {
				to: m,
				data: r
			} }, a = await e.request({
				method: "eth_call",
				params: f ? [
					i,
					h,
					f
				] : [i, h]
			}, d), o = kd({
				abi: Yf,
				args: [n],
				functionName: "aggregate3",
				data: a || "0x"
			});
			if (o.length !== t.length) throw new O(`Multicall returned ${o.length} results for ${t.length} calls.`);
			return o;
		}
	}), [{ returnData: y, success: b }] = await v({
		data: l,
		to: p
	});
	if (!b) throw new so({ data: y });
	return y === "0x" ? { data: void 0 } : { data: y };
}
function sm(e, t) {
	let { blockNumber: n, deployless: r } = t;
	if (r) return null;
	if (e.chain) return hp({
		blockNumber: n,
		chain: e.chain,
		contract: "multicall3"
	});
	throw new Lu();
}
function cm(e, t) {
	return e ? Object.keys(e).some((e) => cd(e, t)) : !1;
}
function lm(e) {
	let { code: t, data: n } = e;
	return fp({
		abi: [{
			type: "constructor",
			stateMutability: "nonpayable",
			inputs: [{ type: "bytes" }, { type: "bytes" }]
		}],
		bytecode: sp,
		args: [t, n]
	});
}
function um(e) {
	let { data: t, factory: n, factoryData: r, to: i } = e;
	return fp({
		abi: [{
			type: "constructor",
			stateMutability: "nonpayable",
			inputs: [
				{ type: "address" },
				{ type: "bytes" },
				{ type: "address" },
				{ type: "bytes" }
			]
		}],
		bytecode: cp,
		args: [
			i,
			t,
			n,
			r
		]
	});
}
function dm(e) {
	if (!(e instanceof O)) return;
	let t = e.walk();
	return typeof t?.data == "object" ? t.data?.data : t.data;
}
var fm, pm, mm = o((() => {
	Jf(), ap(), op(), dp(), k(), Ru(), co(), to(), jd(), mp(), Ui(), ld(), Nu(), gp(), vp(), cu(), Cp(), fu(), gu(), fm = 0, pm = /* @__PURE__ */ new WeakMap();
}));
jd(), Ui(), mm();
async function J(e, t) {
	let { abi: n, address: r, args: i, functionName: a, ...o } = t, s = Hi({
		abi: n,
		args: i,
		functionName: a
	});
	try {
		let { data: t } = await E(e, rm, "call")({
			...o,
			data: s,
			to: r
		});
		return kd({
			abi: n,
			args: i,
			functionName: a,
			data: t || "0x"
		});
	} catch (e) {
		throw Go(e, {
			abi: n,
			address: r,
			args: i,
			docsPath: "/docs/contract/readContract",
			functionName: a
		});
	}
}
jd(), Ui(), mm();
async function hm(e, t) {
	let { abi: n, address: r, args: i, functionName: a, dataSuffix: o = typeof e.dataSuffix == "string" ? e.dataSuffix : e.dataSuffix?.value, ...s } = t, c = s.account === void 0 ? e.account : s.account && R(s.account), l = Hi({
		abi: n,
		args: i,
		functionName: a
	});
	try {
		let { data: u } = await E(e, rm, "call")({
			batch: !1,
			data: o ? ti([l, o.length % 2 ? `0x0${o.slice(2)}` : o]) : l,
			to: r,
			...s,
			account: c
		});
		return {
			result: kd({
				abi: n,
				args: i,
				functionName: a,
				data: u || "0x"
			}),
			request: {
				abi: n.filter((e) => "name" in e && e.name === t.functionName),
				address: r,
				args: i,
				dataSuffix: o,
				functionName: a,
				...s,
				account: c
			}
		};
	} catch (e) {
		throw Go(e, {
			abi: n,
			address: r,
			args: i,
			docsPath: "/docs/contract/simulateContract",
			functionName: a,
			sender: c?.address
		});
	}
}
// node_modules/viem/_esm/utils/observe.js
var gm = /*#__PURE__*/ new Map(), _m = /*#__PURE__*/ new Map(), vm = 0;
function ym(e, t, n) {
	let r = ++vm, i = () => gm.get(e) || [], a = () => {
		let t = i().filter((e) => e.id !== r);
		t.length === 0 ? (gm.delete(e), _m.delete(e)) : gm.set(e, t);
	}, o = () => {
		let t = i();
		if (!t.some((e) => e.id === r)) return;
		let n = _m.get(e);
		if (t.length === 1 && n) {
			let e = n();
			e instanceof Promise && e.catch(() => {});
		}
		a();
	}, s = i();
	if (gm.set(e, [...s, {
		id: r,
		fns: t
	}]), s && s.length > 0) return o;
	let c = {};
	for (let e in t) c[e] = ((...t) => {
		let n = i();
		if (n.length !== 0) for (let r of n) r.fns[e]?.(...t);
	});
	let l = n(c);
	return typeof l == "function" && _m.set(e, l), o;
}
// node_modules/viem/_esm/utils/wait.js
to();
async function bm(e, { signal: t } = {}) {
	return new Promise((n, r) => {
		if (t?.aborted) {
			r(Za(t));
			return;
		}
		let i = () => t?.removeEventListener("abort", o), a = setTimeout(() => {
			i(), n();
		}, Math.min(e, 2 ** 31 - 1)), o = () => {
			clearTimeout(a), i(), r(Za(t));
		};
		t?.addEventListener("abort", o, { once: !0 });
	});
}
// node_modules/viem/_esm/utils/poll.js
function xm(e, { emitOnBegin: t, initialWaitTime: n, interval: r }) {
	let i = !0, a = () => i = !1;
	return (async () => {
		let o;
		t && (o = await e({ unpoll: a })), await bm(await n?.(o) ?? r);
		let s = async () => {
			i && (await e({ unpoll: a }), await bm(r), s());
		};
		s();
	})(), a;
}
// node_modules/viem/_esm/utils/promise/withCache.js
Pr();
var Sm = /*#__PURE__*/ new Nr(8192), Cm = /*#__PURE__*/ new Nr(8192);
function wm(e) {
	let t = (e, t) => ({
		clear: () => t.delete(e),
		get: () => t.get(e),
		set: (n) => t.set(e, n)
	}), n = t(e, Sm), r = t(e, Cm);
	return {
		clear: () => {
			n.clear(), r.clear();
		},
		promise: n,
		response: r
	};
}
async function Tm(e, { cacheKey: t, cacheTime: n = 1e400 }) {
	let r = wm(t), i = r.response.get();
	if (i && n > 0 && Date.now() - i.created.getTime() < n) return i.data;
	let a = r.promise.get();
	a || (a = e(), r.promise.set(a));
	try {
		let e = await a;
		return r.response.set({
			created: /* @__PURE__ */ new Date(),
			data: e
		}), e;
	} finally {
		r.promise.clear();
	}
}
// node_modules/viem/_esm/actions/public/getBlockNumber.js
var Em = (e) => `blockNumber.${e}`;
async function Dm(e, { cacheTime: t = e.cacheTime } = {}) {
	let n = await Tm(() => e.request({ method: "eth_blockNumber" }), {
		cacheKey: Em(e.uid),
		cacheTime: t
	});
	return BigInt(n);
}
// node_modules/viem/_esm/actions/public/getFilterChanges.js
async function Om(e, { filter: t }) {
	let n = "strict" in t && t.strict, r = await t.request({
		method: "eth_getFilterChanges",
		params: [t.id]
	});
	if (typeof r[0] == "string") return r;
	let i = r.map((e) => ud(e));
	return !("abi" in t) || !t.abi ? i : Sd({
		abi: t.abi,
		eventName: t.eventName,
		logs: i,
		strict: n
	});
}
// node_modules/viem/_esm/actions/public/internal/watchTransport.js
function km(e) {
	if (e.transport.type === "fallback") {
		let t = e.transport.transports.find((e) => e.config.type === "webSocket" || e.config.type === "ipc");
		return t ? t.value : e.transport;
	}
	return e.transport;
}
function Am(e) {
	return e.transport.type !== "webSocket" && e.transport.type !== "ipc" && (e.transport.type !== "fallback" || e.transport.transports[0].config.type !== "webSocket" && e.transport.transports[0].config.type !== "ipc");
}
// node_modules/viem/_esm/actions/public/uninstallFilter.js
async function jm(e, { filter: t }) {
	return t.request({
		method: "eth_uninstallFilter",
		params: [t.id]
	});
}
A(), Uo(), Ca();
function Mm(e, t) {
	let { abi: n, address: r, args: i, batch: a = !0, eventName: o, fromBlock: s, onError: c, onLogs: l, poll: u, pollingInterval: d = e.pollingInterval, strict: f } = t;
	return (u === void 0 ? typeof s == "bigint" || Am(e) : u) ? (() => {
		let t = f ?? !1;
		return ym(z([
			"watchContractEvent",
			r,
			i,
			a,
			e.uid,
			o,
			d,
			t,
			s
		]), {
			onLogs: l,
			onError: c
		}, (c) => {
			let l = !0, u = s === void 0 ? void 0 : s - 1n, f, p = !1, m = (e) => {
				if (e.length !== 0) {
					if (a) c.onLogs(e);
					else for (let t of e) c.onLogs([t]);
				}
			}, h = (a, s) => E(e, Od, "getContractEvents")({
				abi: n,
				address: r,
				args: i,
				eventName: o,
				fromBlock: a,
				toBlock: s,
				strict: t
			}), g = xm(async () => {
				if (!p) {
					try {
						f = await E(e, Li, "createContractEventFilter")({
							abi: n,
							address: r,
							args: i,
							eventName: o,
							strict: t,
							fromBlock: s
						});
					} catch {}
					if (p = !0, f) return;
				}
				try {
					if (f) {
						let t = await E(e, Om, "getFilterChanges")({ filter: f });
						m(t);
						return;
					}
					let t = await E(e, Dm, "getBlockNumber")({});
					u ??= t;
					let n = t - u;
					for (; u < t;) {
						let e = u + 1n, r = u + n, i = r < t ? r : t, a = await h(e, i).catch((t) => {
							if (e === i || !Td(t)) throw t;
						});
						if (!l) return;
						a ? (u = i, m(a)) : n = (i - e + 1n) / 2n;
					}
				} catch (e) {
					f && e instanceof xo && (p = !1), c.onError?.(e);
				}
			}, {
				emitOnBegin: !0,
				interval: d
			});
			return async () => {
				l = !1, f && await E(e, jm, "uninstallFilter")({ filter: f }), g();
			};
		});
	})() : (() => {
		let t = f ?? !1, s = z([
			"watchContractEvent",
			r,
			i,
			a,
			e.uid,
			o,
			d,
			t
		]), u = !0, p = () => u = !1;
		return ym(s, {
			onLogs: l,
			onError: c
		}, (t) => ((async () => {
			try {
				let a = km(e), s = !!(o || f), c = o ? Pi({
					abi: n,
					eventName: o,
					args: i
				}) : [], { unsubscribe: l } = await a.subscribe({
					params: ["logs", {
						address: r,
						topics: c
					}],
					onData(e) {
						if (!u) return;
						let r = e.result;
						try {
							let e = fd({
								abi: n,
								data: r.data,
								eventName: o,
								topics: r.topics,
								strict: f
							}), i = ud(r, {
								args: e.args,
								eventName: e.eventName
							});
							t.onLogs([i]);
						} catch (e) {
							if (s && (e instanceof xd || e instanceof Rt || e instanceof zt)) return;
							let n, i;
							if (e instanceof Kt || e instanceof qt) {
								if (f) return;
								n = e.abiItem.name, i = e.abiItem.inputs?.some((e) => !("name" in e && e.name));
							}
							let a = ud(r, {
								args: i ? [] : {},
								eventName: n
							});
							t.onLogs([a]);
						}
					},
					onError(e) {
						t.onError?.(e);
					}
				});
				p = l, u || p();
			} catch (e) {
				c?.(e);
			}
		})(), () => p()));
	})();
}
// node_modules/viem/_esm/errors/account.js
k();
var Nm = class extends O {
	constructor({ docsPath: e } = {}) {
		super("Could not find an Account to execute with this Action.\nPlease provide an Account with the `account` argument on the Action, or by supplying an `account` to the Client.", {
			docsPath: e,
			docsSlug: "account",
			name: "AccountNotFoundError"
		});
	}
};
// node_modules/viem/_esm/actions/wallet/sendRawTransaction.js
async function Pm(e, { serializedTransaction: t }) {
	return e.request({
		method: "eth_sendRawTransaction",
		params: [t]
	}, { retryCount: 0 });
}
// node_modules/viem/_esm/utils/promise/withRetry.js
to();
function Fm(e, { delay: t = 100, retryCount: n = 2, shouldRetry: r = () => !0, signal: i } = {}) {
	return new Promise((a, o) => {
		let s = () => o(Za(i));
		i?.addEventListener("abort", s, { once: !0 });
		let c = async ({ count: s = 0 } = {}) => {
			if (i?.aborted) {
				o(Za(i));
				return;
			}
			let l = async ({ error: e }) => {
				let n = typeof t == "function" ? t({
					count: s,
					error: e
				}) : t;
				if (n) try {
					await bm(n, { signal: i });
				} catch (e) {
					o(e);
					return;
				}
				return c({ count: s + 1 });
			};
			try {
				a(await e());
			} catch (e) {
				if (i?.aborted) {
					o(Za(i));
					return;
				}
				if (Qa(e)) {
					o(e);
					return;
				}
				if (s < n && await r({
					count: s,
					error: e
				})) return l({ error: e });
				o(e);
			}
		};
		c().catch(o).finally(() => i?.removeEventListener("abort", s));
	});
}
// node_modules/viem/_esm/utils/formatters/transactionReceipt.js
yn();
var Im = {
	"0x0": "reverted",
	"0x1": "success"
};
function Lm(e, t) {
	let n = {
		...e,
		blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
		contractAddress: e.contractAddress ? e.contractAddress : null,
		cumulativeGasUsed: e.cumulativeGasUsed ? BigInt(e.cumulativeGasUsed) : null,
		effectiveGasPrice: e.effectiveGasPrice ? BigInt(e.effectiveGasPrice) : null,
		gasUsed: e.gasUsed ? BigInt(e.gasUsed) : null,
		logs: e.logs ? e.logs.map((e) => ud(e)) : null,
		to: e.to ? e.to : null,
		transactionIndex: e.transactionIndex ? vn(e.transactionIndex) : null,
		status: e.status ? Im[e.status] : null,
		type: e.type ? xu[e.type] || e.type : null
	};
	return e.blobGasPrice && (n.blobGasPrice = BigInt(e.blobGasPrice)), e.blobGasUsed && (n.blobGasUsed = BigInt(e.blobGasUsed)), n;
}
// node_modules/viem/_esm/utils/uid.js
var Rm = 256, zm = Rm, Bm;
function Vm(e = 11) {
	if (!Bm || zm + e > Rm * 2) {
		Bm = "", zm = 0;
		for (let e = 0; e < Rm; e++) Bm += (256 + Math.random() * 256 | 0).toString(16).substring(1);
	}
	return Bm.substring(zm, zm++ + e);
}
function Hm(e) {
	let { batch: t, chain: n, ccipRead: r, dataSuffix: i, key: a = "base", name: o = "Base Client", tokens: s, type: c = "base" } = e, l = e.experimental_blockTag ?? (typeof n?.experimental_preconfirmationTime == "number" ? "pending" : void 0), u = n?.blockTime ?? 12e3, d = Math.min(Math.max(Math.floor(u / 2), 500), 4e3), f = e.pollingInterval ?? d, p = e.cacheTime ?? Math.min(f, Math.floor(u / 2)), m = e.account ? R(e.account) : void 0, { config: h, request: g, value: _ } = e.transport({
		account: m,
		chain: n,
		pollingInterval: f
	});
	return Gm({
		account: m,
		batch: t,
		cacheTime: p,
		ccipRead: r,
		chain: n,
		dataSuffix: i,
		key: a,
		name: o,
		pollingInterval: f,
		request: g,
		tokens: s,
		transport: {
			...h,
			..._
		},
		type: c,
		uid: Vm(),
		...l ? { experimental_blockTag: l } : {}
	});
}
var Um = /* @__PURE__ */ new WeakSet(), Wm = 0;
function Gm(e) {
	function t(r, i) {
		return (a) => {
			let o = a(r);
			for (let t in e) t !== "scope" && delete o[t];
			let s = {
				...r,
				...o
			};
			for (let e in o) {
				let t = r[e], n = o[e];
				Km(t) && Km(n) && (s[e] = {
					...t,
					...n
				});
			}
			let c = [...i, a], { scope: l } = s;
			return Object.assign(s, {
				extend: t(s, c),
				scope: typeof l == "function" && Um.has(l) ? n(c) : l
			});
		};
	}
	function n(t) {
		let n = /* @__PURE__ */ new WeakMap(), r = (r = {}) => {
			let i = r.signal && n.get(r.signal);
			if (i) return i;
			let a = `scope.${Wm++}`, o = new AbortController(), { signal: s } = r;
			s?.aborted ? o.abort(s.reason) : s?.addEventListener("abort", () => o.abort(s.reason), { once: !0 });
			let c = (t, n) => e.request(t, {
				...n,
				signal: n?.signal ?? o.signal,
				uid: n?.uid ?? a
			}), l = t.reduce((e, t) => e.extend(t), Gm({
				...e,
				request: c,
				uid: a
			}));
			return s && n.set(s, l), l;
		};
		return Um.add(r), r;
	}
	return Object.assign(e, {
		extend: t(e, []),
		scope: n([])
	});
}
function Km(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function qm(e, t) {
	let n = (n = {}) => t(e, n);
	for (let r of [
		"call",
		"calls",
		"callWithPeriod",
		"estimateGas",
		"prepare",
		"prepareRecipient",
		"predict",
		"simulate"
	]) if (Object.hasOwn(t, r)) {
		let i = t[r];
		n[r] = (t = {}) => i.length === 1 ? i(t) : i(e, t);
	}
	for (let e of ["extractEvent", "extractEvents"]) Object.hasOwn(t, e) && (n[e] = t[e]);
	return n;
}
k(), co();
function Jm(e) {
	if (!(e instanceof O)) return !1;
	let t = e.walk((e) => e instanceof io);
	return t instanceof io ? t.data?.errorName === "HttpError" || t.data?.errorName === "ResolverError" || t.data?.errorName === "ResolverNotContract" || t.data?.errorName === "ResolverNotFound" || t.data?.errorName === "ReverseAddressMismatch" || t.data?.errorName === "UnsupportedResolverProfile" : !1;
}
function Ym(e) {
	if (e.length !== 66 || e.indexOf("[") !== 0 || e.indexOf("]") !== 65) return null;
	let t = `0x${e.slice(1, 65)}`;
	return $t(t) ? t : null;
}
P(), N(), Mr();
function Xm(e) {
	let t = (/* @__PURE__ */ new Uint8Array(32)).fill(0);
	if (!e) return j(t);
	let n = e.split(".");
	for (let e = n.length - 1; e >= 0; --e) {
		let r = Ym(n[e]), i = r ? Tn(r) : F(jn(n[e]), "bytes");
		t = F(ti([t, i]), "bytes");
	}
	return j(t);
}
// node_modules/viem/_esm/utils/ens/encodeLabelhash.js
function Zm(e) {
	return `[${e.slice(2)}]`;
}
P(), N(), Mr();
function Qm(e) {
	let t = (/* @__PURE__ */ new Uint8Array(32)).fill(0);
	return e ? Ym(e) || F(jn(e)) : j(t);
}
// node_modules/viem/_esm/utils/ens/packetToBytes.js
P();
function $m(e) {
	let t = e.replace(/^\.|\.$/gm, "");
	if (t.length === 0) return /* @__PURE__ */ new Uint8Array(1);
	let n = new Uint8Array(jn(t).byteLength + 2), r = 0, i = t.split(".");
	for (let e = 0; e < i.length; e++) {
		let t = jn(i[e]);
		t.byteLength > 255 && (t = jn(Zm(Qm(i[e])))), n[r] = t.length, n.set(t, r + 1), r += t.length + 1;
	}
	return n.byteLength === r + 1 ? n : n.slice(0, r + 1);
}
ap(), jd(), Ui(), Zr(), gp(), cn(), N(), Vp();
async function eh(e, t) {
	let { blockNumber: n, blockTag: r, coinType: i, name: a, gatewayUrls: o, strict: s } = t, { chain: c } = e, l = (() => {
		if (t.universalResolverAddress) return t.universalResolverAddress;
		if (!c) throw Error("client chain not configured. universalResolverAddress is required.");
		return hp({
			blockNumber: n,
			chain: c,
			contract: "ensUniversalResolver"
		});
	})(), u = c?.ensTlds;
	if (u && !u.some((e) => a.endsWith(e))) return null;
	let d = i == null ? [Xm(a)] : [Xm(a), BigInt(i)];
	try {
		let t = Hi({
			abi: tp,
			functionName: "addr",
			args: d
		}), s = {
			address: l,
			abi: Qf,
			functionName: "resolveWithGateways",
			args: [
				bn($m(a)),
				t,
				o ?? ["x-batch-gateway:true"]
			],
			blockNumber: n,
			blockTag: r
		}, c = await E(e, J, "readContract")(s);
		if (c[0] === "0x") return null;
		let u = th({
			coinType: i,
			data: c[0],
			args: d
		});
		return u === "0x" || mn(u) === "0x00" ? null : u;
	} catch (e) {
		if (s) throw e;
		if (Jm(e)) return null;
		throw e;
	}
}
function th({ coinType: e, data: t, args: n }) {
	try {
		return kd({
			abi: tp,
			args: n,
			functionName: "addr",
			data: t
		});
	} catch (n) {
		if (e == null) throw n;
		let r = mn(t), i = D(r), a = D(t);
		if ((e === 60n || e >= 2147483648n && e <= 4294967295n) && (a === 20 || a === 32) && i < 20) return I(an(r, { size: 20 }));
		if (i === 20) return I(r);
		throw n;
	}
}
// node_modules/ox/_esm/core/Base64.js
bf();
var nh = /*#__PURE__*/ new TextEncoder(), rh = /*#__PURE__*/ new TextDecoder(), ih = /*#__PURE__*/ Object.fromEntries(Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/").map((e, t) => [t, e.charCodeAt(0)])), ah = {
	...Object.fromEntries(Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/").map((e, t) => [e.charCodeAt(0), t])),
	61: 0,
	45: 62,
	95: 63
};
function oh(e, t = {}) {
	let { pad: n = !0, url: r = !1 } = t, i = new Uint8Array(Math.ceil(e.length / 3) * 4);
	for (let t = 0, n = 0; n < e.length; t += 4, n += 3) {
		let r = (e[n] << 16) + (e[n + 1] << 8) + (e[n + 2] | 0);
		i[t] = ih[r >> 18], i[t + 1] = ih[r >> 12 & 63], i[t + 2] = ih[r >> 6 & 63], i[t + 3] = ih[r & 63];
	}
	let a = e.length % 3, o = Math.floor(e.length / 3) * 4 + (a && a + 1), s = rh.decode(new Uint8Array(i.buffer, 0, o));
	return n && a === 1 && (s += "=="), n && a === 2 && (s += "="), r && (s = s.replaceAll("+", "-").replaceAll("/", "_")), s;
}
function sh(e, t = {}) {
	return oh(rf(e), t);
}
function ch(e) {
	let t = e.replace(/=+$/, ""), n = t.length, r = new Uint8Array(n + 3);
	nh.encodeInto(t + "===", r);
	for (let e = 0, n = 0; e < t.length; e += 4, n += 3) {
		let t = (ah[r[e]] << 18) + (ah[r[e + 1]] << 12) + (ah[r[e + 2]] << 6) + ah[r[e + 3]];
		r[n] = t >> 16, r[n + 1] = t >> 8 & 255, r[n + 2] = t & 255;
	}
	let i = (n >> 2) * 3 + (n % 4 && n % 4 - 1);
	return new Uint8Array(r.buffer, 0, i);
}
function lh(e) {
	return df(ch(e));
}
// node_modules/viem/_esm/errors/ens.js
k();
var uh = class extends O {
	constructor({ data: e }) {
		super("Unable to extract image from metadata. The metadata may be malformed or invalid.", {
			metaMessages: [
				"- Metadata must be a JSON object with at least an `image`, `image_url` or `image_data` property.",
				"",
				`Provided data: ${JSON.stringify(e)}`
			],
			name: "EnsAvatarInvalidMetadataError"
		});
	}
}, dh = class extends O {
	constructor({ reason: e }) {
		super(`ENS NFT avatar URI is invalid. ${e}`, { name: "EnsAvatarInvalidNftUriError" });
	}
}, fh = class extends O {
	constructor({ uri: e }) {
		super(`Unable to resolve ENS avatar URI "${e}". The URI may be malformed, invalid, or does not respond with a valid image.`, { name: "EnsAvatarUriResolutionError" });
	}
}, ph = class extends O {
	constructor({ namespace: e }) {
		super(`ENS NFT avatar namespace "${e}" is not supported. Must be "erc721" or "erc1155".`, { name: "EnsAvatarUnsupportedNamespaceError" });
	}
};
po(), N(), Wp(), Kp();
var mh = /(?<protocol>https?:\/\/[^/]*|ipfs:\/|ipns:\/|ar:\/)?(?<root>\/)?(?<subpath>ipfs\/|ipns\/)?(?<target>[\w\-.]+)(?<subtarget>\/.*)?/, hh = /^(Qm[1-9A-HJ-NP-Za-km-z]{44,}|b[A-Za-z2-7]{58,}|B[A-Z2-7]{58,}|z[1-9A-HJ-NP-Za-km-z]{48,}|F[0-9A-F]{50,})(\/(?<target>[\w\-.]+))?(?<subtarget>\/.*)?$/, gh = /^data:([a-zA-Z\-/+]*);base64,([^"].*)/, _h = /^data:([a-zA-Z\-/+]*)?(;[a-zA-Z0-9].*?)?(,)/, vh = 1e4, yh = 0xa00000;
async function bh(e, { timeout: t = vh } = {}) {
	try {
		let n = await Gp(({ signal: t }) => fetch(e, {
			method: "HEAD",
			...t ? { signal: t } : {}
		}), {
			errorInstance: new fo({
				body: {},
				url: e
			}),
			signal: !0,
			timeout: t
		});
		return n.status === 200 && n.headers.get("content-type")?.startsWith("image/");
	} catch (t) {
		return t instanceof fo || typeof t == "object" && t.response !== void 0 || !Object.hasOwn(globalThis, "Image") ? !1 : new Promise((t) => {
			let n = new Image();
			n.onload = () => {
				t(!0);
			}, n.onerror = () => {
				t(!1);
			}, n.src = e;
		});
	}
}
function xh(e, t) {
	return e ? e.endsWith("/") ? e.slice(0, -1) : e : t;
}
function Sh({ uri: e, gatewayUrls: t }) {
	let n = gh.test(e);
	if (n) return {
		uri: e,
		isOnChain: !0,
		isEncoded: n
	};
	let r = xh(t?.ipfs, "https://ipfs.io"), i = xh(t?.arweave, "https://arweave.net"), { protocol: a, subpath: o, target: s, subtarget: c = "" } = e.match(mh)?.groups || {}, l = a === "ipns:/" || o === "ipns/", u = a === "ipfs:/" || o === "ipfs/" || hh.test(e);
	if (e.startsWith("http") && !l && !u) {
		let n = e;
		return t?.arweave && (n = e.replace(/https:\/\/arweave.net/g, i)), {
			uri: n,
			isOnChain: !1,
			isEncoded: !1
		};
	}
	if ((l || u) && s) return {
		uri: `${r}/${l ? "ipns" : "ipfs"}/${s}${c}`,
		isOnChain: !1,
		isEncoded: !1
	};
	if (a === "ar:/" && s) return {
		uri: `${i}/${s}${c || ""}`,
		isOnChain: !1,
		isEncoded: !1
	};
	let d = e.replace(_h, "");
	if (d.startsWith("<svg") && (d = `data:image/svg+xml;base64,${sh(d)}`), d.startsWith("data:") || d.startsWith("{")) return {
		uri: d,
		isOnChain: !0,
		isEncoded: !1
	};
	throw new fh({ uri: e });
}
function Ch(e) {
	if (typeof e != "object" || !("image" in e) && !("image_url" in e) && !("image_data" in e)) throw new uh({ data: e });
	return e.image || e.image_url || e.image_data;
}
async function wh({ gatewayUrls: e, timeout: t = vh, uri: n }) {
	try {
		let r = await Gp(async ({ signal: e }) => Up(await fetch(n, e ? { signal: e } : {}), { maxResponseBodySize: yh }), {
			errorInstance: new fo({
				body: {},
				url: n
			}),
			signal: !0,
			timeout: t
		});
		return await Th({
			gatewayUrls: e,
			uri: Ch(JSON.parse(r))
		});
	} catch {
		throw new fh({ uri: n });
	}
}
async function Th({ gatewayUrls: e, uri: t }) {
	let { uri: n, isOnChain: r } = Sh({
		uri: t,
		gatewayUrls: e
	});
	if (r || await bh(n)) return n;
	throw new fh({ uri: t });
}
function Eh(e) {
	let t = e;
	t.startsWith("did:nft:") && (t = t.replace("did:nft:", "").replace(/_/g, "/"));
	let [n, r, i] = t.split("/"), [a, o] = n.split(":"), [s, c] = r.split(":");
	if (!a || a.toLowerCase() !== "eip155") throw new dh({ reason: "Only EIP-155 supported" });
	if (!o) throw new dh({ reason: "Chain ID not found" });
	if (!c) throw new dh({ reason: "Contract address not found" });
	if (!i) throw new dh({ reason: "Token ID not found" });
	if (!s) throw new dh({ reason: "ERC namespace not found" });
	return {
		chainID: Number.parseInt(o, 10),
		namespace: s.toLowerCase(),
		contractAddress: c,
		tokenID: i
	};
}
async function Dh(e, { nft: t }) {
	if (t.namespace === "erc721") return J(e, {
		address: t.contractAddress,
		abi: [{
			name: "tokenURI",
			type: "function",
			stateMutability: "view",
			inputs: [{
				name: "tokenId",
				type: "uint256"
			}],
			outputs: [{
				name: "",
				type: "string"
			}]
		}],
		functionName: "tokenURI",
		args: [BigInt(t.tokenID)]
	});
	if (t.namespace === "erc1155") return J(e, {
		address: t.contractAddress,
		abi: [{
			name: "uri",
			type: "function",
			stateMutability: "view",
			inputs: [{
				name: "_id",
				type: "uint256"
			}],
			outputs: [{
				name: "",
				type: "string"
			}]
		}],
		functionName: "uri",
		args: [BigInt(t.tokenID)]
	});
	throw new ph({ namespace: t.namespace });
}
function Oh({ nft: e, uri: t }) {
	let n = e.namespace === "erc1155" ? M(BigInt(e.tokenID), { size: 32 }).slice(2) : e.tokenID;
	return t.replace(/(?:0x)?{id}/, n);
}
// node_modules/viem/_esm/utils/ens/avatar/parseAvatarRecord.js
async function kh(e, { gatewayUrls: t, record: n }) {
	return /eip155:/i.test(n) ? Ah(e, {
		gatewayUrls: t,
		record: n
	}) : Th({
		uri: n,
		gatewayUrls: t
	});
}
async function Ah(e, { gatewayUrls: t, record: n }) {
	let r = Eh(n), { uri: i, isOnChain: a, isEncoded: o } = Sh({
		uri: await Dh(e, { nft: r }),
		gatewayUrls: t
	});
	if (a && (i.includes("data:application/json;base64,") || i.startsWith("{"))) {
		let e = o ? lh(i.replace("data:application/json;base64,", "").replace(/\s/g, "")) : i;
		return Th({
			uri: Ch(JSON.parse(e)),
			gatewayUrls: t
		});
	}
	return wh({
		gatewayUrls: t,
		uri: Oh({
			nft: r,
			uri: i
		})
	});
}
ap(), jd(), Ui(), gp(), N(), Vp();
async function jh(e, t) {
	let { blockNumber: n, blockTag: r, key: i, name: a, gatewayUrls: o, strict: s } = t, { chain: c } = e, l = (() => {
		if (t.universalResolverAddress) return t.universalResolverAddress;
		if (!c) throw Error("client chain not configured. universalResolverAddress is required.");
		return hp({
			blockNumber: n,
			chain: c,
			contract: "ensUniversalResolver"
		});
	})(), u = c?.ensTlds;
	if (u && !u.some((e) => a.endsWith(e))) return null;
	try {
		let t = {
			address: l,
			abi: Qf,
			args: [
				bn($m(a)),
				Hi({
					abi: ep,
					functionName: "text",
					args: [Xm(a), i]
				}),
				o ?? ["x-batch-gateway:true"]
			],
			functionName: "resolveWithGateways",
			blockNumber: n,
			blockTag: r
		}, s = await E(e, J, "readContract")(t);
		if (s[0] === "0x") return null;
		let c = kd({
			abi: ep,
			functionName: "text",
			data: s[0]
		});
		return c === "" ? null : c;
	} catch (e) {
		if (s) throw e;
		if (Jm(e)) return null;
		throw e;
	}
}
// node_modules/viem/_esm/actions/ens/getEnsAvatar.js
async function Mh(e, { blockNumber: t, blockTag: n, assetGatewayUrls: r, name: i, gatewayUrls: a, strict: o, universalResolverAddress: s }) {
	let c = await E(e, jh, "getEnsText")({
		blockNumber: t,
		blockTag: n,
		key: "avatar",
		name: i,
		universalResolverAddress: s,
		gatewayUrls: a,
		strict: o
	});
	if (!c) return null;
	try {
		return await kh(e, {
			record: c,
			gatewayUrls: r
		});
	} catch {
		return null;
	}
}
ap(), gp(), Vp();
async function Nh(e, t) {
	let { address: n, blockNumber: r, blockTag: i, coinType: a = 60n, gatewayUrls: o, strict: s } = t, { chain: c } = e, l = (() => {
		if (t.universalResolverAddress) return t.universalResolverAddress;
		if (!c) throw Error("client chain not configured. universalResolverAddress is required.");
		return hp({
			blockNumber: r,
			chain: c,
			contract: "ensUniversalResolver"
		});
	})();
	try {
		let t = {
			address: l,
			abi: $f,
			args: [
				n,
				a,
				o ?? ["x-batch-gateway:true"]
			],
			functionName: "reverseWithGateways",
			blockNumber: r,
			blockTag: i
		}, [s] = await E(e, J, "readContract")(t);
		return s || null;
	} catch (e) {
		if (s) throw e;
		if (Jm(e)) return null;
		throw e;
	}
}
gp(), N();
async function Ph(e, t) {
	let { blockNumber: n, blockTag: r, name: i } = t, { chain: a } = e, o = (() => {
		if (t.universalResolverAddress) return t.universalResolverAddress;
		if (!a) throw Error("client chain not configured. universalResolverAddress is required.");
		return hp({
			blockNumber: n,
			chain: a,
			contract: "ensUniversalResolver"
		});
	})(), s = a?.ensTlds;
	if (s && !s.some((e) => i.endsWith(e))) throw Error(`${i} is not a valid ENS TLD (${s?.join(", ")}) for chain "${a.name}" (id: ${a.id}).`);
	let [c] = await E(e, J, "readContract")({
		address: o,
		abi: [{
			inputs: [{ type: "bytes" }],
			name: "findResolver",
			outputs: [
				{ type: "address" },
				{ type: "bytes32" },
				{ type: "uint256" }
			],
			stateMutability: "view",
			type: "function"
		}],
		functionName: "findResolver",
		args: [bn($m(i))],
		blockNumber: n,
		blockTag: r
	});
	return c;
}
k(), N(), vp(), cu(), gu();
async function Fh(e, t) {
	let { account: n = e.account, blockNumber: r, blockTag: i = "latest", blobs: a, data: o, gas: s, gasPrice: c, maxFeePerBlobGas: l, maxFeePerGas: u, maxPriorityFeePerGas: d, to: f, value: p, ...m } = t, h = n ? R(n) : void 0;
	try {
		hu(t);
		let n = (typeof r == "bigint" ? M(r) : void 0) || i, g = e.chain?.formatters?.transactionRequest?.format, _ = (g || au)({
			...iu(m, { format: g }),
			account: h,
			blobs: a,
			data: o,
			gas: s,
			gasPrice: c,
			maxFeePerBlobGas: l,
			maxFeePerGas: u,
			maxPriorityFeePerGas: d,
			to: f,
			value: p
		}, "createAccessList"), v = await e.request({
			method: "eth_createAccessList",
			params: [_, n]
		});
		if (v.error) throw new O(v.error, { details: v.error });
		return {
			accessList: v.accessList,
			gasUsed: BigInt(v.gasUsed)
		};
	} catch (n) {
		throw _p(n, {
			...t,
			account: h,
			chain: e.chain
		});
	}
}
// node_modules/viem/_esm/actions/public/createBlockFilter.js
async function Ih(e) {
	let t = Ii(e, { method: "eth_newBlockFilter" }), n = await e.request({ method: "eth_newBlockFilter" });
	return {
		id: n,
		request: t(n),
		type: "block"
	};
}
// node_modules/viem/_esm/actions/public/createEventFilter.js
N();
async function Lh(e, { address: t, args: n, event: r, events: i, fromBlock: a, strict: o, toBlock: s } = {}) {
	let c = i ?? (r ? [r] : void 0), l = Ii(e, { method: "eth_newFilter" }), u = wd({
		args: n,
		event: r,
		events: i
	}), d = await e.request({
		method: "eth_newFilter",
		params: [{
			address: t,
			fromBlock: typeof a == "bigint" ? M(a) : a,
			toBlock: typeof s == "bigint" ? M(s) : s,
			...u.length ? { topics: u } : {}
		}]
	});
	return {
		abi: c,
		args: n,
		eventName: r ? r.name : void 0,
		fromBlock: a,
		id: d,
		request: l(d),
		strict: !!o,
		toBlock: s,
		type: "event"
	};
}
// node_modules/viem/_esm/actions/public/createPendingTransactionFilter.js
async function Rh(e) {
	let t = Ii(e, { method: "eth_newPendingTransactionFilter" }), n = await e.request({ method: "eth_newPendingTransactionFilter" });
	return {
		id: n,
		request: t(n),
		type: "transaction"
	};
}
ap(), jd(), Ui(), Nu(), mm();
async function zh(e, { address: t, blockHash: n, blockNumber: r, blockTag: i = e.experimental_blockTag ?? "latest", requireCanonical: a }) {
	let o = Mu({
		blockHash: n,
		blockNumber: r,
		blockTag: i,
		requireCanonical: a
	});
	if (e.batch?.multicall && e.chain?.contracts?.multicall3) {
		let o = e.chain.contracts.multicall3.address, s = Hi({
			abi: Yf,
			functionName: "getEthBalance",
			args: [t]
		}), { data: c } = await E(e, rm, "call")({
			to: o,
			data: s,
			blockHash: n,
			blockNumber: r,
			blockTag: i,
			requireCanonical: a
		});
		return kd({
			abi: Yf,
			functionName: "getEthBalance",
			args: [t],
			data: c || "0x"
		});
	}
	let s = await e.request({
		method: "eth_getBalance",
		params: [t, o]
	});
	return BigInt(s);
}
// node_modules/viem/_esm/actions/public/getBlobBaseFee.js
async function Bh(e) {
	let t = await e.request({ method: "eth_blobBaseFee" });
	return BigInt(t);
}
// node_modules/viem/_esm/actions/public/getBlockReceipts.js
N();
async function Vh(e, { blockHash: t, blockNumber: n, blockTag: r = e.experimental_blockTag ?? "latest" } = {}) {
	let i = n === void 0 ? void 0 : M(n), a = await e.request({
		method: "eth_getBlockReceipts",
		params: [t || i || r]
	}, { dedupe: !!(t || i) });
	if (!a) throw new bu({
		blockHash: t,
		blockNumber: n
	});
	let o = e.chain?.formatters?.transactionReceipt?.format || Lm;
	return a.map((e) => o(e, "getBlockReceipts"));
}
yn(), N();
async function Hh(e, { blockHash: t, blockNumber: n, blockTag: r = "latest" } = {}) {
	let i = n === void 0 ? void 0 : M(n), a;
	return a = t ? await e.request({
		method: "eth_getBlockTransactionCountByHash",
		params: [t]
	}, { dedupe: !0 }) : await e.request({
		method: "eth_getBlockTransactionCountByNumber",
		params: [i || r]
	}, { dedupe: !!i }), vn(a);
}
// node_modules/viem/_esm/actions/public/getCode.js
Nu();
async function Uh(e, { address: t, blockHash: n, blockNumber: r, blockTag: i = "latest", requireCanonical: a }) {
	let o = Mu({
		blockHash: n,
		blockNumber: r,
		blockTag: i,
		requireCanonical: a
	}), s = await e.request({
		method: "eth_getCode",
		params: [t, o]
	}, { dedupe: typeof r == "bigint" || n !== void 0 });
	if (s !== "0x") return s;
}
Zr(), Ti();
async function Wh(e, { address: t, blockNumber: n, blockTag: r = "latest" }) {
	let i = await E(e, Uh, "getCode")({
		address: t,
		...n === void 0 ? { blockTag: r } : { blockNumber: n }
	});
	if (i && D(i) === 23 && i.startsWith("0xef0100")) return I(bi(i, 3, 23));
}
// node_modules/viem/_esm/errors/eip712.js
k();
var Gh = class extends O {
	constructor({ address: e }) {
		super(`No EIP-712 domain found on contract "${e}".`, {
			metaMessages: [
				"Ensure that:",
				`- The contract is deployed at the address "${e}".`,
				"- `eip712Domain()` function exists on the contract.",
				"- `eip712Domain()` function matches signature to ERC-5267 specification."
			],
			name: "Eip712DomainNotFoundError"
		});
	}
};
// node_modules/viem/_esm/actions/public/getEip712Domain.js
async function Kh(e, t) {
	let { address: n, factory: r, factoryData: i } = t;
	try {
		let [t, a, o, s, c, l, u] = await E(e, J, "readContract")({
			abi: qh,
			address: n,
			functionName: "eip712Domain",
			factory: r,
			factoryData: i
		});
		return {
			domain: {
				name: a,
				version: o,
				chainId: Number(s),
				verifyingContract: c,
				salt: l
			},
			extensions: u,
			fields: t
		};
	} catch (e) {
		let t = e;
		throw t.name === "ContractFunctionExecutionError" && t.cause.name === "ContractFunctionZeroDataError" ? new Gh({ address: n }) : t;
	}
}
var qh = [{
	inputs: [],
	name: "eip712Domain",
	outputs: [
		{
			name: "fields",
			type: "bytes1"
		},
		{
			name: "name",
			type: "string"
		},
		{
			name: "version",
			type: "string"
		},
		{
			name: "chainId",
			type: "uint256"
		},
		{
			name: "verifyingContract",
			type: "address"
		},
		{
			name: "salt",
			type: "bytes32"
		},
		{
			name: "extensions",
			type: "uint256[]"
		}
	],
	stateMutability: "view",
	type: "function"
}];
// node_modules/viem/_esm/utils/formatters/feeHistory.js
function Jh(e) {
	let { baseFeePerBlobGas: t, blobGasUsedRatio: n } = e;
	return {
		...t && { baseFeePerBlobGas: t.map((e) => BigInt(e)) },
		baseFeePerGas: e.baseFeePerGas.map((e) => BigInt(e)),
		...n && { blobGasUsedRatio: n },
		gasUsedRatio: e.gasUsedRatio,
		oldestBlock: BigInt(e.oldestBlock),
		reward: e.reward?.map((e) => e.map((e) => BigInt(e)))
	};
}
// node_modules/viem/_esm/actions/public/getFeeHistory.js
N();
async function Yh(e, { blockCount: t, blockNumber: n, blockTag: r = "latest", rewardPercentiles: i }) {
	let a = typeof n == "bigint" ? M(n) : void 0;
	return Jh(await e.request({
		method: "eth_feeHistory",
		params: [
			M(t),
			a || r,
			i
		]
	}, { dedupe: !!a }));
}
// node_modules/viem/_esm/actions/public/getFilterLogs.js
async function Xh(e, { filter: t }) {
	let n = t.strict ?? !1, r = (await t.request({
		method: "eth_getFilterLogs",
		params: [t.id]
	})).map((e) => ud(e));
	return t.abi ? Sd({
		abi: t.abi,
		eventName: t.eventName,
		logs: r,
		strict: n
	}) : r;
}
Xa(), Zr(), ld();
async function Zh({ address: e, authorization: t, signature: n }) {
	let r = await (async () => {
		try {
			return await Bl({
				authorization: t,
				signature: n
			});
		} catch (e) {
			if (e instanceof Ua) return;
			throw e;
		}
	})();
	return r ? cd(I(e), r) : !1;
}
// node_modules/viem/_esm/utils/promise/withDedupe.js
Pr();
var Qh = /*#__PURE__*/ new Nr(8192);
function $h(e, { enabled: t = !0, id: n }) {
	if (!t || !n) return e();
	let r = Qh.get(n);
	if (r) return r;
	let i = e().finally(() => Qh.delete(n));
	return Qh.set(n, i), i;
}
k(), po(), Uo(), to(), Ca();
function eg(e, t = {}) {
	return async (n, r = {}) => {
		let { dedupe: i = !1, methods: a, retryDelay: o = 150, retryCount: s = 3, signal: c, uid: l } = {
			...t,
			...r
		}, { method: u } = n;
		if (a?.exclude?.includes(u) || a?.include && !a.include.includes(u)) throw new To(/* @__PURE__ */ Error("method not supported"), { method: u });
		if (c?.aborted) throw Za(c);
		return $h(() => Fm(async () => {
			try {
				return await e(n, c ? { signal: c } : void 0);
			} catch (e) {
				if (c?.aborted) throw Za(c);
				if (Qa(e)) throw e;
				let t = e;
				switch (t.code) {
					case go.code: throw new go(t);
					case _o.code: throw new _o(t);
					case vo.code: throw new vo(t, { method: n.method });
					case yo.code: throw new yo(t);
					case bo.code: throw new bo(t);
					case xo.code: throw new xo(t);
					case So.code: throw new So(t);
					case Co.code: throw new Co(t);
					case wo.code: throw new wo(t);
					case To.code: throw new To(t, { method: n.method });
					case Eo.code: throw new Eo(t);
					case Do.code: throw new Do(t);
					case Oo.code: throw new Oo(t);
					case ko.code: throw new ko(t);
					case Ao.code: throw new Ao(t);
					case jo.code: throw new jo(t);
					case Mo.code: throw new Mo(t);
					case No.code: throw new No(t);
					case Po.code: throw new Po(t);
					case Fo.code: throw new Fo(t);
					case Io.code: throw new Io(t);
					case Lo.code: throw new Lo(t);
					case Ro.code: throw new Ro(t);
					case zo.code: throw new zo(t);
					case Bo.code: throw new Bo(t);
					case 5e3: throw new Oo(t);
					case Vo.code: throw new Vo(t);
					default: throw e instanceof O ? e : new Ho(t);
				}
			}
		}, {
			delay: ({ count: e, error: t }) => {
				let n = ng(t)?.headers?.get("Retry-After");
				if (n) {
					let e = Number.parseInt(n, 10);
					if (!Number.isNaN(e)) return e * 1e3;
					let t = Date.parse(n) - Date.now();
					if (t > 0) return t;
				}
				return ~~(1 << e) * o;
			},
			retryCount: s,
			signal: c,
			shouldRetry: ({ error: e }) => tg(e)
		}), {
			enabled: i,
			id: i ? rg(`${l}.${z(n)}`) : void 0
		});
	};
}
function tg(e) {
	if (Qa(e)) return !1;
	let t = ng(e)?.status;
	if ("code" in e && typeof e.code == "number") {
		if (e.code === -1 || e.code === Eo.code || e.code === bo.code || e.code === 429 || e.code === -32007) return !0;
		if (e.code === vo.code || e.code === To.code || !t) return !1;
	}
	return !t || t === 403 || t === 408 || t === 413 || t === 429 || t === 500 || t === 502 || t === 503 || t === 504;
}
function ng(e) {
	if (e instanceof O) return e.walk((e) => e instanceof B || e instanceof uo);
}
function rg(e, t = 0) {
	let n = 0xdeadbeef ^ t, r = 0x41c6ce57 ^ t;
	for (let t = 0; t < e.length; t++) {
		let i = e.charCodeAt(t);
		n = Math.imul(n ^ i, 0x9e3779b1), r = Math.imul(r ^ i, 0x5f356495);
	}
	return n = Math.imul(n ^ n >>> 16, 0x85ebca6b), n ^= Math.imul(r ^ r >>> 16, 0xc2b2ae35), r = Math.imul(r ^ r >>> 16, 0x85ebca6b), r ^= Math.imul(n ^ n >>> 16, 0xc2b2ae35), (4294967296 * (2097151 & r) + (n >>> 0)).toString(36);
}
// node_modules/viem/_esm/utils/rpc/id.js
function ig() {
	return {
		current: 0,
		take() {
			return this.current++;
		},
		reset() {
			this.current = 0;
		}
	};
}
var ag = /*#__PURE__*/ ig();
po(), to(), Wp(), Kp(), Ca();
var og = 0xa00000, sg = /*#__PURE__*/ Error("timed out");
function cg(e, t = {}) {
	let { url: n, headers: r } = dg(e);
	return { async request(e) {
		let { body: i, fetchFn: a = t.fetchFn ?? fetch, maxResponseBodySize: o = t.maxResponseBodySize ?? og, onRequest: s = t.onRequest, onResponse: c = t.onResponse, timeout: l = t.timeout ?? 1e4 } = e, u = {
			...t.fetchOptions ?? {},
			...e.fetchOptions ?? {}
		}, { headers: d, method: f, signal: p } = u;
		try {
			let { response: e, responseBody: t } = await Gp(async ({ signal: e }) => {
				let { signal: t, cleanup: m } = Hp([p, l > 0 ? e : null]);
				try {
					let e = {};
					for (let t of [
						r,
						{ "Content-Type": "application/json" },
						d
					]) new Headers(t).forEach((t, n) => {
						e[n] = t;
					});
					let l = {
						...u,
						body: z(Array.isArray(i) ? i.map((e) => ({
							jsonrpc: "2.0",
							id: e.id ?? ag.take(),
							...e
						})) : {
							jsonrpc: "2.0",
							id: i.id ?? ag.take(),
							...i
						}),
						headers: e,
						method: f || "POST",
						signal: t
					}, p = (s && await s(new Request(n, l), l)) ?? {
						...l,
						url: n
					}, m = await a(p.url ?? n, p);
					return c && await c(m), {
						response: m,
						responseBody: await Up(m, { maxResponseBodySize: o })
					};
				} finally {
					m();
				}
			}, {
				errorInstance: sg,
				timeout: l,
				signal: !0
			}), m;
			if (e.headers.get("Content-Type")?.startsWith("application/json")) m = JSON.parse(t);
			else {
				m = t;
				try {
					m = JSON.parse(m || "{}");
				} catch (t) {
					if (e.ok) throw t;
					m = { error: m };
				}
			}
			let h = Array.isArray(i) && Array.isArray(m) && m.length === 1 ? m[0] : m;
			if (!e.ok) throw lg(h) ? new uo({
				body: i,
				error: h.error,
				headers: e.headers,
				status: e.status,
				url: n
			}) : new B({
				body: i,
				details: z(m.error) || e.statusText,
				headers: e.headers,
				status: e.status,
				url: n
			});
			if (!Array.isArray(i) || !i.length) {
				if (!ug(m)) throw Error("Invalid JSON-RPC response: expected an object with a result or error.");
				return m;
			}
			if (Array.isArray(m) && m.length >= i.length) return m;
			if (!lg(h)) throw Error(`Expected ${i.length} responses to batch request.`);
			return i.map(({ id: e }) => ({
				...h,
				id: e ?? h.id
			}));
		} catch (e) {
			throw p?.aborted ? Za(p) : e === sg ? new fo({
				body: i,
				url: n
			}) : Qa(e) || e instanceof B || e instanceof lo || e instanceof uo || e instanceof fo ? e : new B({
				body: i,
				cause: e,
				url: n
			});
		}
	} };
}
function lg(e) {
	return typeof e?.error?.code == "number" && typeof e?.error?.message == "string";
}
function ug(e) {
	return typeof e == "object" && !!e && ("result" in e || "error" in e);
}
function dg(e) {
	try {
		let t = new URL(e), n = (() => {
			if (t.username) {
				let e = `${decodeURIComponent(t.username)}:${decodeURIComponent(t.password)}`;
				return t.username = "", t.password = "", {
					url: t.toString(),
					headers: { Authorization: `Basic ${btoa(e)}` }
				};
			}
		})();
		return {
			url: t.toString(),
			...n
		};
	} catch {
		return { url: e };
	}
}
// node_modules/viem/_esm/constants/strings.js
var fg = "Ethereum Signed Message:\n";
N();
function pg(e) {
	let t = typeof e == "string" ? Sn(e) : typeof e.raw == "string" ? e.raw.length % 2 ? `0x0${e.raw.slice(2)}` : e.raw : j(e.raw);
	return ti([Sn(`${fg}${D(t)}`), t]);
}
// node_modules/viem/_esm/utils/signature/hashMessage.js
Mr();
function mg(e, t) {
	return F(pg(e), t);
}
Ca(), k();
var hg = class extends O {
	constructor({ domain: e }) {
		super(`Invalid domain "${z(e)}".`, {
			metaMessages: ["Must be a valid EIP-712 domain."],
			name: "InvalidDomainError"
		});
	}
}, gg = class extends O {
	constructor({ primaryType: e, types: t }) {
		super(`Invalid primary type \`${e}\` must be one of \`${JSON.stringify(Object.keys(t))}\`.`, {
			docsPath: "/api/glossary/Errors#typeddatainvalidprimarytypeerror",
			metaMessages: ["Check that the primary type is a key in `types`."],
			name: "InvalidPrimaryTypeError"
		});
	}
}, _g = class extends O {
	constructor({ type: e }) {
		super(`Struct type "${e}" is invalid.`, {
			metaMessages: ["Struct type must contain only letters, digits, \"_\", \"$\" and \":\", and must not be a Solidity type."],
			name: "InvalidStructTypeError"
		});
	}
}, vg = class extends O {
	constructor({ type: e }) {
		let t = /^u?int(\[[0-9]*\])*$/.test(e);
		super(`Type "${e}" is not a valid EIP-712 type.`, {
			metaMessages: t ? [`Use "${e.replace(/^(u?int)/, "$&256")}" instead.`] : void 0,
			name: "InvalidTypedDataTypeError"
		});
	}
};
A(), Jr(), ei(), N(), oi();
function yg(e) {
	let { domain: t, message: n, primaryType: r, types: i } = e, a = (e, t) => {
		for (let n of e) {
			let { name: e, type: r } = n, s = t[e], c = r.match(ai);
			if (c && (typeof s == "number" || typeof s == "bigint")) {
				let [e, t, n] = c;
				M(s, {
					signed: t === "int",
					size: Number.parseInt(n, 10) / 8
				});
			}
			if (r === "address" && typeof s == "string" && !L(s)) throw new qr({ address: s });
			let l = r.match(ii);
			if (l) {
				let [e, t] = l;
				if (t && D(s) !== Number.parseInt(t, 10)) throw new Gt({
					expectedSize: Number.parseInt(t, 10),
					givenSize: D(s)
				});
			}
			Object.hasOwn(i, r) && a(i[r], s), r.endsWith("]") && o(r, s);
		}
	}, o = (e, t) => {
		if (!Array.isArray(t)) return;
		let n = e.slice(0, e.lastIndexOf("[")), r = e.slice(e.lastIndexOf("[") + 1, -1);
		if (r && t.length !== Number.parseInt(r, 10)) throw new Mt({
			expectedLength: Number.parseInt(r, 10),
			givenLength: t.length,
			type: e
		});
		for (let e of t) n.endsWith("]") ? o(n, e) : Object.hasOwn(i, n) && e && a(i[n], e);
	};
	for (let e of Object.keys(i)) Cg(e);
	for (let e of Object.values(i)) for (let t of e ?? []) xg(t.type, i);
	if (i.EIP712Domain && t) {
		if (typeof t != "object") throw new hg({ domain: t });
		a(i.EIP712Domain, t);
	}
	if (r !== "EIP712Domain") {
		if (i[r]) a(i[r], n);
		else throw new gg({
			primaryType: r,
			types: i
		});
	}
}
function bg({ domain: e }) {
	return [
		e?.name != null && {
			name: "name",
			type: "string"
		},
		e?.version != null && {
			name: "version",
			type: "string"
		},
		e?.chainId != null && {
			name: "chainId",
			type: "uint256"
		},
		e?.verifyingContract != null && {
			name: "verifyingContract",
			type: "address"
		},
		e?.salt != null && {
			name: "salt",
			type: "bytes32"
		}
	].filter(Boolean);
}
function xg(e, t) {
	let n = e.replace(/(\[[0-9]*\])+$/, "");
	if (n === "int" || n === "uint" || !Object.hasOwn(t, n) && !Sg(n)) throw new vg({ type: e });
}
function Sg(e) {
	return e === "address" || e === "bool" || e === "string" || ii.test(e) || ai.test(e);
}
function Cg(e) {
	if (!/^[A-Za-z0-9_$:]+$/.test(e) || e === "address" || e === "bool" || e === "string" || /^(u?int|bytes)[0-9]*$/.test(e)) throw new _g({ type: e });
}
yi(), N(), Mr();
function wg(e) {
	let { domain: t = {}, message: n, primaryType: r } = e, i = {
		EIP712Domain: bg({ domain: t }),
		...e.types
	};
	yg({
		domain: t,
		message: n,
		primaryType: r,
		types: i
	});
	let a = ["0x1901"];
	return t && a.push(Tg({
		domain: t,
		types: i
	})), r !== "EIP712Domain" && a.push(Eg({
		data: n,
		primaryType: r,
		types: i
	})), F(ti(a));
}
function Tg({ domain: e, types: t }) {
	return Eg({
		data: e,
		primaryType: "EIP712Domain",
		types: t
	});
}
function Eg({ data: e, primaryType: t, types: n }) {
	return F(Dg({
		data: e,
		primaryType: t,
		typeHashes: /* @__PURE__ */ new Map(),
		types: n
	}));
}
function Dg({ data: e, primaryType: t, typeHashes: n, types: r }) {
	let i = [{ type: "bytes32" }], a = [n.get(t) ?? (() => {
		let e = Og({
			primaryType: t,
			types: r
		});
		return n.set(t, e), e;
	})()];
	for (let o of r[t]) {
		let [t, s] = jg({
			typeHashes: n,
			types: r,
			name: o.name,
			type: o.type,
			value: e[o.name]
		});
		i.push(t), a.push(s);
	}
	return si(i, a);
}
function Og({ primaryType: e, types: t }) {
	return F(bn(kg({
		primaryType: e,
		types: t
	})));
}
function kg({ primaryType: e, types: t }) {
	let n = "", r = Ag({
		primaryType: e,
		types: t
	});
	r.delete(e);
	let i = [e, ...Array.from(r).sort()];
	for (let e of i) n += `${e}(${t[e].map(({ name: e, type: t }) => `${t} ${e}`).join(",")})`;
	return n;
}
function Ag({ primaryType: e, types: t }, n = /* @__PURE__ */ new Set()) {
	let r = e.replace(/(\[[0-9]*\])+$/, "");
	if (n.has(r) || t[r] === void 0) return n;
	n.add(r);
	for (let e of t[r]) Ag({
		primaryType: e.type,
		types: t
	}, n);
	return n;
}
function jg({ typeHashes: e, types: t, name: n, type: r, value: i }) {
	if (t[r] !== void 0) return [{ type: "bytes32" }, F(Dg({
		data: i,
		primaryType: r,
		typeHashes: e,
		types: t
	}))];
	if (r === "bytes") return [{ type: "bytes32" }, F(i)];
	if (r === "string") return [{ type: "bytes32" }, F(bn(i))];
	if (r.lastIndexOf("]") === r.length - 1) {
		let a = r.slice(0, r.lastIndexOf("[")), o = i.map((r) => jg({
			name: n,
			type: a,
			typeHashes: e,
			types: t,
			value: r
		}));
		return [{ type: "bytes32" }, F(si(o.map(([e]) => e), o.map(([, e]) => e)))];
	}
	return [{ type: r }, i];
}
// node_modules/ox/_esm/core/internal/lru.js
var Mg = class extends Map {
	constructor(e) {
		super(), Object.defineProperty(this, "maxSize", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: void 0
		}), this.maxSize = e;
	}
	get(e) {
		let t = super.get(e);
		return super.has(e) && t !== void 0 && (this.delete(e), super.set(e, t)), t;
	}
	set(e, t) {
		if (super.set(e, t), this.maxSize && this.size > this.maxSize) {
			let e = this.keys().next().value;
			e && this.delete(e);
		}
		return this;
	}
}, Ng = {
	checksum: /*#__PURE__*/ new Mg(8192),
	signatureHash: /*#__PURE__*/ new Mg(8192)
}, Pg = Ng.checksum;
jr(), bf(), Wf();
function Fg(e, t = {}) {
	let { as: n = typeof e == "string" ? "Hex" : "Bytes" } = t, r = Ar(ef(e));
	return n === "Bytes" ? r : wf(r);
}
bf(), Ld();
var Ig = /^0x[a-fA-F0-9]{40}$/;
function Lg(e, t = {}) {
	let { strict: n = !0 } = t;
	if (!Ig.test(e)) throw new Bg({
		address: e,
		cause: new Vg()
	});
	if (n) {
		if (e.toLowerCase() === e) return;
		if (Rg(e) !== e) throw new Bg({
			address: e,
			cause: new Hg()
		});
	}
}
function Rg(e) {
	if (Pg.has(e)) return Pg.get(e);
	Lg(e, { strict: !1 });
	let t = e.substring(2).toLowerCase(), n = Fg(rf(t), { as: "Bytes" }), r = t.split("");
	for (let e = 0; e < 40; e += 2) n[e >> 1] >> 4 >= 8 && r[e] && (r[e] = r[e].toUpperCase()), (n[e >> 1] & 15) >= 8 && r[e + 1] && (r[e + 1] = r[e + 1].toUpperCase());
	let i = `0x${r.join("")}`;
	return Pg.set(e, i), i;
}
function zg(e, t = {}) {
	let { strict: n = !0 } = t ?? {};
	try {
		return Lg(e, { strict: n }), !0;
	} catch {
		return !1;
	}
}
var Bg = class extends q {
	constructor({ address: e, cause: t }) {
		super(`Address "${e}" is invalid.`, { cause: t }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidAddressError"
		});
	}
}, Vg = class extends q {
	constructor() {
		super("Address is not a 20 byte (40 hexadecimal character) value."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidInputError"
		});
	}
}, Hg = class extends q {
	constructor() {
		super("Address does not match its checksum counterpart."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Address.InvalidChecksumError"
		});
	}
}, Ug = /^(.*)\[([0-9]*)\]$/, Wg = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/, Gg = /^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;
2n ** (8n - 1n) - 1n, 2n ** (16n - 1n) - 1n, 2n ** (24n - 1n) - 1n, 2n ** (32n - 1n) - 1n, 2n ** (40n - 1n) - 1n, 2n ** (48n - 1n) - 1n, 2n ** (56n - 1n) - 1n, 2n ** (64n - 1n) - 1n, 2n ** (72n - 1n) - 1n, 2n ** (80n - 1n) - 1n, 2n ** (88n - 1n) - 1n, 2n ** (96n - 1n) - 1n, 2n ** (104n - 1n) - 1n, 2n ** (112n - 1n) - 1n, 2n ** (120n - 1n) - 1n, 2n ** (128n - 1n) - 1n, 2n ** (136n - 1n) - 1n, 2n ** (144n - 1n) - 1n, 2n ** (152n - 1n) - 1n, 2n ** (160n - 1n) - 1n, 2n ** (168n - 1n) - 1n, 2n ** (176n - 1n) - 1n, 2n ** (184n - 1n) - 1n, 2n ** (192n - 1n) - 1n, 2n ** (200n - 1n) - 1n, 2n ** (208n - 1n) - 1n, 2n ** (216n - 1n) - 1n, 2n ** (224n - 1n) - 1n, 2n ** (232n - 1n) - 1n, 2n ** (240n - 1n) - 1n, 2n ** (248n - 1n) - 1n, 2n ** (256n - 1n) - 1n, -(2n ** (8n - 1n)), -(2n ** (16n - 1n)), -(2n ** (24n - 1n)), -(2n ** (32n - 1n)), -(2n ** (40n - 1n)), -(2n ** (48n - 1n)), -(2n ** (56n - 1n)), -(2n ** (64n - 1n)), -(2n ** (72n - 1n)), -(2n ** (80n - 1n)), -(2n ** (88n - 1n)), -(2n ** (96n - 1n)), -(2n ** (104n - 1n)), -(2n ** (112n - 1n)), -(2n ** (120n - 1n)), -(2n ** (128n - 1n)), -(2n ** (136n - 1n)), -(2n ** (144n - 1n)), -(2n ** (152n - 1n)), -(2n ** (160n - 1n)), -(2n ** (168n - 1n)), -(2n ** (176n - 1n)), -(2n ** (184n - 1n)), -(2n ** (192n - 1n)), -(2n ** (200n - 1n)), -(2n ** (208n - 1n)), -(2n ** (216n - 1n)), -(2n ** (224n - 1n)), -(2n ** (232n - 1n)), -(2n ** (240n - 1n)), -(2n ** (248n - 1n)), -(2n ** (256n - 1n));
var Kg = 2n ** 256n - 1n;
bf(), Ld(), Wf();
function qg(e, t, n) {
	let { checksumAddress: r, staticPosition: i } = n, a = p_(t.type);
	if (a) {
		let [n, o] = a;
		return Zg(e, {
			...t,
			type: o
		}, {
			checksumAddress: r,
			length: n,
			staticPosition: i
		});
	}
	if (t.type === "tuple") return t_(e, t, {
		checksumAddress: r,
		staticPosition: i
	});
	if (t.type === "address") return Xg(e, { checksum: r });
	if (t.type === "bool") return Qg(e);
	if (t.type.startsWith("bytes")) return $g(e, t, { staticPosition: i });
	if (t.type.startsWith("uint") || t.type.startsWith("int")) return e_(e, t);
	if (t.type === "string") return n_(e, { staticPosition: i });
	throw new j_(t.type);
}
var Jg = 32, Yg = 32;
function Xg(e, t = {}) {
	let { checksum: n = !1 } = t, r = e.readBytes(32);
	for (let e = 0; e < 12; e++) if (r[e] !== 0) throw new Bg({
		address: wf(r),
		cause: new Vg()
	});
	return [((e) => n ? Rg(e) : e)(wf(sf(r, -20))), 32];
}
function Zg(e, t, n) {
	let { checksumAddress: r, length: i, staticPosition: a } = n;
	if (i === null) {
		let n = a + uf(e.readBytes(Yg)), i = n + Jg;
		e.setPosition(n);
		let o = uf(e.readBytes(Jg)), s = m_(t), c = 0, l = [];
		for (let n = 0; n < o; ++n) {
			e.setPosition(i + (s ? n * 32 : c));
			let [a, o] = qg(e, t, {
				checksumAddress: r,
				staticPosition: i
			});
			c += o, l.push(a), o === 0 && (e.assertReadLimit(), e._touch());
		}
		return e.setPosition(a + 32), [l, 32];
	}
	if (m_(t)) {
		let n = a + uf(e.readBytes(Yg)), o = [];
		for (let a = 0; a < i; ++a) {
			e.setPosition(n + a * 32);
			let [i] = qg(e, t, {
				checksumAddress: r,
				staticPosition: n
			});
			o.push(i);
		}
		return e.setPosition(a + 32), [o, 32];
	}
	let o = 0, s = [];
	for (let n = 0; n < i; ++n) {
		let [n, i] = qg(e, t, {
			checksumAddress: r,
			staticPosition: a + o
		});
		o += i, s.push(n), i === 0 && (e.assertReadLimit(), e._touch());
	}
	return [s, o];
}
function Qg(e) {
	return [lf(e.readBytes(32), { size: 32 }), 32];
}
function $g(e, t, { staticPosition: n }) {
	let [r, i] = t.type.split("bytes");
	if (!i) {
		let t = uf(e.readBytes(32));
		e.setPosition(n + t);
		let r = uf(e.readBytes(32));
		if (r === 0) return e.setPosition(n + 32), ["0x", 32];
		let i = e.readBytes(r);
		return e.setPosition(n + 32), [wf(i), 32];
	}
	return [wf(e.readBytes(32).subarray(0, Number.parseInt(i, 10))), 32];
}
function e_(e, t) {
	let n = t.type.startsWith("int"), r = Number.parseInt(t.type.split("int")[1] || "256", 10), i = cf(e.readBytes(32), { signed: n });
	if (r < 256) {
		let e = (1n << BigInt(n ? r - 1 : r)) - 1n, t = n ? -e - 1n : 0n;
		if (i > e || i < t) throw new Lf({
			max: e.toString(),
			min: t.toString(),
			signed: n,
			size: r / 8,
			value: i.toString()
		});
	}
	return [r > 48 ? i : Number(i), 32];
}
function t_(e, t, n) {
	let { checksumAddress: r, staticPosition: i } = n, a = t.components.length === 0 || t.components.some(({ name: e }) => !e), o = a ? [] : {}, s = 0;
	if (m_(t)) {
		let n = i + uf(e.readBytes(Yg));
		for (let i = 0; i < t.components.length; ++i) {
			let c = t.components[i];
			e.setPosition(n + s);
			let [l, u] = qg(e, c, {
				checksumAddress: r,
				staticPosition: n
			});
			s += u, o[a ? i : c?.name] = l;
		}
		return e.setPosition(i + 32), [o, 32];
	}
	for (let n = 0; n < t.components.length; ++n) {
		let c = t.components[n], [l, u] = qg(e, c, {
			checksumAddress: r,
			staticPosition: i
		});
		o[a ? n : c?.name] = l, s += u;
	}
	return [o, s];
}
function n_(e, { staticPosition: t }) {
	let n = t + uf(e.readBytes(32));
	e.setPosition(n);
	let r = uf(e.readBytes(32));
	if (r === 0) return e.setPosition(t + 32), ["", 32];
	let i = df(ff(e.readBytes(r, 32)));
	return e.setPosition(t + 32), [i, 32];
}
function r_({ checksumAddress: e, parameters: t, values: n }) {
	let r = [];
	for (let i = 0; i < t.length; i++) r.push(i_({
		checksumAddress: e,
		parameter: t[i],
		value: n[i]
	}));
	return r;
}
function i_({ checksumAddress: e = !1, parameter: t, value: n }) {
	let r = t, i = p_(r.type);
	if (i) {
		let [t, a] = i;
		return s_(n, {
			checksumAddress: e,
			length: t,
			parameter: {
				...r,
				type: a
			}
		});
	}
	if (r.type === "tuple") return f_(n, {
		checksumAddress: e,
		parameter: r
	});
	if (r.type === "address") return o_(n, { checksum: e });
	if (r.type === "bool") return l_(n);
	if (r.type.startsWith("uint") || r.type.startsWith("int")) {
		let e = r.type.startsWith("int"), [, , t = "256"] = Gg.exec(r.type) ?? [];
		return u_(n, {
			signed: e,
			size: Number(t)
		});
	}
	if (r.type.startsWith("bytes")) return c_(n, { type: r.type });
	if (r.type === "string") return d_(n);
	throw new j_(r.type);
}
function a_(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let { dynamic: r, encoded: i } = e[n];
		t += r ? 32 : Af(i);
	}
	let n = [], r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let { dynamic: o, encoded: s } = e[a];
		o ? (n.push(Tf(t + i, { size: 32 })), r.push(s), i += Af(s)) : n.push(s);
	}
	return Sf(...n, ...r);
}
function o_(e, t) {
	let { checksum: n = !1 } = t;
	return Lg(e, { strict: n }), {
		dynamic: !1,
		encoded: Df(e.toLowerCase())
	};
}
function s_(e, t) {
	let { checksumAddress: n, length: r, parameter: i } = t, a = r === null;
	if (!Array.isArray(e)) throw new A_(e);
	if (!a && e.length !== r) throw new D_({
		expectedLength: r,
		givenLength: e.length,
		type: `${i.type}[${r}]`
	});
	let o = e.length === 0 && m_(i), s = [];
	for (let t = 0; t < e.length; t++) {
		let r = i_({
			checksumAddress: n,
			parameter: i,
			value: e[t]
		});
		r.dynamic && (o = !0), s.push(r);
	}
	if (a || o) {
		let e = a_(s);
		if (a) {
			let t = Tf(s.length, { size: 32 });
			return {
				dynamic: !0,
				encoded: s.length > 0 ? Sf(t, e) : t
			};
		}
		if (o) return {
			dynamic: !0,
			encoded: e
		};
	}
	return {
		dynamic: !1,
		encoded: Sf(...s.map(({ encoded: e }) => e))
	};
}
function c_(e, { type: t }) {
	let [, n] = t.split("bytes"), r = Af(e);
	if (!n) {
		if (e.length % 2 != 0) throw new Bf(e);
		let t = e;
		return r % 32 != 0 && (t = Of(t, Math.ceil((e.length - 2) / 2 / 32) * 32)), {
			dynamic: !0,
			encoded: Sf(Df(Tf(r, { size: 32 })), t)
		};
	}
	if (r !== Number.parseInt(n, 10)) throw new O_({
		expectedSize: Number.parseInt(n, 10),
		value: e
	});
	if (e.length % 2 != 0) throw new Bf(e);
	return {
		dynamic: !1,
		encoded: Of(e)
	};
}
function l_(e) {
	if (typeof e != "boolean") throw new q(`Invalid boolean value: "${e}" (type: ${typeof e}). Expected: \`true\` or \`false\`.`);
	return {
		dynamic: !1,
		encoded: Df(Cf(e))
	};
}
function u_(e, { signed: t, size: n }) {
	if (typeof n == "number") {
		let r = 2n ** (BigInt(n) - (t ? 1n : 0n)) - 1n, i = t ? -r - 1n : 0n;
		if (e > r || e < i) throw new Lf({
			max: r.toString(),
			min: i.toString(),
			signed: t,
			size: n / 8,
			value: e.toString()
		});
	}
	return {
		dynamic: !1,
		encoded: Tf(e, {
			size: 32,
			signed: t
		})
	};
}
function d_(e) {
	let t = Ef(e), n = Math.ceil(Af(t) / 32), r = [];
	for (let e = 0; e < n; e++) r.push(Of(kf(t, e * 32, (e + 1) * 32)));
	return {
		dynamic: !0,
		encoded: Sf(Of(Tf(Af(t), { size: 32 })), ...r)
	};
}
function f_(e, t) {
	let { checksumAddress: n, parameter: r } = t, i = !1, a = [];
	for (let t = 0; t < r.components.length; t++) {
		let o = r.components[t], s = i_({
			checksumAddress: n,
			parameter: o,
			value: e[Array.isArray(e) ? t : o.name]
		});
		a.push(s), s.dynamic && (i = !0);
	}
	return {
		dynamic: i,
		encoded: i ? a_(a) : Sf(...a.map(({ encoded: e }) => e))
	};
}
function p_(e) {
	let t = e.match(/^(.*)\[(\d+)?\]$/);
	return t ? [t[2] ? Number(t[2]) : null, t[1]] : void 0;
}
function m_(e) {
	let { type: t } = e;
	if (t === "string" || t === "bytes" || t.endsWith("[]")) return !0;
	if (t === "tuple") return e.components?.some(m_);
	let n = p_(e.type);
	return !!(n && m_({
		...e,
		type: n[1]
	}));
}
// node_modules/ox/_esm/core/internal/cursor.js
Ld();
var h_ = {
	bytes: /* @__PURE__ */ new Uint8Array(),
	dataView: /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(0)),
	position: 0,
	positionReadCount: /* @__PURE__ */ new Map(),
	readSize: 0,
	readSizeLimit: 1e400,
	recursiveReadCount: 0,
	recursiveReadLimit: 1e400,
	assertReadLimit() {
		if (this.recursiveReadCount >= this.recursiveReadLimit) throw new b_({
			count: this.recursiveReadCount + 1,
			limit: this.recursiveReadLimit
		});
	},
	assertReadSize(e) {
		if (this.readSize += e, this.readSize > this.readSizeLimit) throw new y_({
			limit: this.readSizeLimit,
			size: this.readSize
		});
	},
	assertPosition(e) {
		if (e < 0 || e > this.bytes.length - 1) throw new v_({
			length: this.bytes.length,
			position: e
		});
	},
	decrementPosition(e) {
		if (e < 0) throw new __({ offset: e });
		let t = this.position - e;
		this.assertPosition(t), this.position = t;
	},
	getReadCount(e) {
		return this.positionReadCount.get(e || this.position) || 0;
	},
	incrementPosition(e) {
		if (e < 0) throw new __({ offset: e });
		let t = this.position + e;
		this.assertPosition(t), this.position = t;
	},
	inspectByte(e) {
		let t = e ?? this.position;
		return this.assertPosition(t), this.bytes[t];
	},
	inspectBytes(e, t) {
		let n = t ?? this.position;
		return this.assertPosition(n + e - 1), this.bytes.subarray(n, n + e);
	},
	inspectUint8(e) {
		let t = e ?? this.position;
		return this.assertPosition(t), this.bytes[t];
	},
	inspectUint16(e) {
		let t = e ?? this.position;
		return this.assertPosition(t + 1), this.dataView.getUint16(t);
	},
	inspectUint24(e) {
		let t = e ?? this.position;
		return this.assertPosition(t + 2), (this.dataView.getUint16(t) << 8) + this.dataView.getUint8(t + 2);
	},
	inspectUint32(e) {
		let t = e ?? this.position;
		return this.assertPosition(t + 3), this.dataView.getUint32(t);
	},
	pushByte(e) {
		this.assertPosition(this.position), this.bytes[this.position] = e, this.position++;
	},
	pushBytes(e) {
		this.assertPosition(this.position + e.length - 1), this.bytes.set(e, this.position), this.position += e.length;
	},
	pushUint8(e) {
		this.assertPosition(this.position), this.bytes[this.position] = e, this.position++;
	},
	pushUint16(e) {
		this.assertPosition(this.position + 1), this.dataView.setUint16(this.position, e), this.position += 2;
	},
	pushUint24(e) {
		this.assertPosition(this.position + 2), this.dataView.setUint16(this.position, e >> 8), this.dataView.setUint8(this.position + 2, e & 255), this.position += 3;
	},
	pushUint32(e) {
		this.assertPosition(this.position + 3), this.dataView.setUint32(this.position, e), this.position += 4;
	},
	readByte() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectByte();
		return this.assertReadSize(1), this.position++, e;
	},
	readBytes(e, t) {
		this.assertReadLimit(), this._touch();
		let n = this.inspectBytes(e);
		return this.assertReadSize(e), this.position += t ?? e, n;
	},
	readUint8() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint8();
		return this.assertReadSize(1), this.position += 1, e;
	},
	readUint16() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint16();
		return this.assertReadSize(2), this.position += 2, e;
	},
	readUint24() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint24();
		return this.assertReadSize(3), this.position += 3, e;
	},
	readUint32() {
		this.assertReadLimit(), this._touch();
		let e = this.inspectUint32();
		return this.assertReadSize(4), this.position += 4, e;
	},
	get remaining() {
		return this.bytes.length - this.position;
	},
	setPosition(e) {
		let t = this.position;
		return this.assertPosition(e), this.position = e, () => this.position = t;
	},
	_touch() {
		if (this.recursiveReadLimit === 1e400) return;
		let e = this.getReadCount();
		this.positionReadCount.set(this.position, e + 1), e > 0 && this.recursiveReadCount++;
	}
};
function g_(e, { recursiveReadLimit: t = 8192 } = {}) {
	let n = Object.create(h_);
	return n.bytes = e, n.dataView = new DataView(e.buffer, e.byteOffset, e.byteLength), n.positionReadCount = /* @__PURE__ */ new Map(), n.recursiveReadLimit = t, n.readSizeLimit = 32 * (e.length + t), n;
}
var __ = class extends q {
	constructor({ offset: e }) {
		super(`Offset \`${e}\` cannot be negative.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Cursor.NegativeOffsetError"
		});
	}
}, v_ = class extends q {
	constructor({ length: e, position: t }) {
		super(`Position \`${t}\` is out of bounds (\`0 < position < ${e}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Cursor.PositionOutOfBoundsError"
		});
	}
}, y_ = class extends q {
	constructor({ limit: e, size: t }) {
		super(`Read size limit of \`${e}\` bytes exceeded (read size: \`${t}\` bytes).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Cursor.ReadSizeLimitExceededError"
		});
	}
}, b_ = class extends q {
	constructor({ count: e, limit: t }) {
		super(`Recursive read limit of \`${t}\` exceeded (recursive read count: \`${e}\`).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Cursor.RecursiveReadLimitExceededError"
		});
	}
};
yt(), bf(), Ld(), Wf();
function x_(e, t, n = {}) {
	let { as: r = "Array", checksumAddress: i = !1 } = n, a = typeof t == "string" ? nf(t) : t, o = g_(a);
	if (of(a) === 0 && e.length > 0) throw new E_();
	if (of(a) && of(a) < 32) throw new T_({
		data: typeof t == "string" ? t : wf(t),
		parameters: e,
		size: of(a)
	});
	let s = 0, c = r === "Array" ? [] : {};
	for (let t = 0; t < e.length; ++t) {
		let n = e[t];
		s < a.length && o.setPosition(s);
		let [l, u] = qg(o, n, {
			checksumAddress: i,
			staticPosition: 0
		});
		s += u, r === "Array" ? c.push(l) : c[n.name ?? t] = l;
	}
	return c;
}
function S_(e, t, n) {
	let { checksumAddress: r = !1 } = n ?? {};
	if (e.length !== t.length) throw new k_({
		expectedLength: e.length,
		givenLength: t.length
	});
	let i = a_(r_({
		checksumAddress: r,
		parameters: e,
		values: t
	}));
	return i.length === 0 ? "0x" : i;
}
function C_(e, t) {
	if (e.length !== t.length) throw new k_({
		expectedLength: e.length,
		givenLength: t.length
	});
	let n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = t[r];
		n.push(C_.encode(i, a));
	}
	return Sf(...n);
}
(function(e) {
	function t(e, n, r = !1) {
		if (e === "address") {
			let e = n;
			return Lg(e), Df(e.toLowerCase(), r ? 32 : 0);
		}
		if (e === "string") return Ef(n);
		if (e === "bytes") return n;
		if (e === "bool") return Df(Cf(n), r ? 32 : 1);
		let i = e.match(Gg);
		if (i) {
			let [e, t, a = "256"] = i, o = Number.parseInt(a, 10) / 8;
			return Tf(n, {
				size: r ? 32 : o,
				signed: t === "int"
			});
		}
		let a = e.match(Wg);
		if (a) {
			let [e, t] = a;
			if (Number.parseInt(t, 10) !== (n.length - 2) / 2) throw new O_({
				expectedSize: Number.parseInt(t, 10),
				value: n
			});
			return Of(n, r ? 32 : 0);
		}
		let o = e.match(Ug);
		if (o && Array.isArray(n)) {
			let [e, r] = o, i = [];
			for (let e = 0; e < n.length; e++) i.push(t(r, n[e], !0));
			return i.length === 0 ? "0x" : Sf(...i);
		}
		throw new j_(e);
	}
	e.encode = t;
})(C_ ||= {});
function w_(e) {
	return Array.isArray(e) && typeof e[0] == "string" || typeof e == "string" ? _t(e) : e;
}
var T_ = class extends q {
	constructor({ data: e, parameters: t, size: n }) {
		super(`Data size of ${n} bytes is too small for given parameters.`, { metaMessages: [`Params: (${C(t)})`, `Data:   ${e} (${n} bytes)`] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.DataSizeTooSmallError"
		});
	}
}, E_ = class extends q {
	constructor() {
		super("Cannot decode zero data (\"0x\") with ABI parameters."), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.ZeroDataError"
		});
	}
}, D_ = class extends q {
	constructor({ expectedLength: e, givenLength: t, type: n }) {
		super(`Array length mismatch for type \`${n}\`. Expected: \`${e}\`. Given: \`${t}\`.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.ArrayLengthMismatchError"
		});
	}
}, O_ = class extends q {
	constructor({ expectedSize: e, value: t }) {
		super(`Size of bytes "${t}" (bytes${Af(t)}) does not match expected size (bytes${e}).`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.BytesSizeMismatchError"
		});
	}
}, k_ = class extends q {
	constructor({ expectedLength: e, givenLength: t }) {
		super([
			"ABI encoding parameters/values length mismatch.",
			`Expected length (parameters): ${e}`,
			`Given length (values): ${t}`
		].join("\n")), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.LengthMismatchError"
		});
	}
}, A_ = class extends q {
	constructor(e) {
		super(`Value \`${e}\` is not a valid array.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.InvalidArrayError"
		});
	}
}, j_ = class extends q {
	constructor(e) {
		super(`Type \`${e}\` is not a valid ABI Type.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiParameters.InvalidTypeError"
		});
	}
};
Ld(), Wf(), $d();
function M_(e, t = {}) {
	let { recovered: n } = t;
	if (e.r === void 0 || e.s === void 0 || n && (e.yParity === void 0 || e.yParity === null)) throw new F_({ signature: e });
	if (e.r < 0n || e.r > Kg) throw new I_({ value: e.r });
	if (e.s < 0n || e.s > Kg) throw new L_({ value: e.s });
	if (e.yParity !== void 0 && e.yParity !== 0 && e.yParity !== 1) throw new R_({ value: e.yParity });
}
function N_(e) {
	let t = (() => {
		let t = e.v ? Number(e.v) : void 0, n = e.yParity ? Number(e.yParity) : void 0;
		if (typeof t == "number" && typeof n != "number" && (n = P_(t)), typeof n != "number") throw new R_({ value: e.yParity });
		return n;
	})();
	return {
		r: BigInt(e.r),
		s: BigInt(e.s),
		yParity: t
	};
}
function P_(e) {
	if (e === 0 || e === 27) return 0;
	if (e === 1 || e === 28) return 1;
	if (e >= 35) return +(e % 2 == 0);
	throw new z_({ value: e });
}
var F_ = class extends q {
	constructor({ signature: e }) {
		super(`Signature \`${Zd(e)}\` is missing either an \`r\`, \`s\`, or \`yParity\` property.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.MissingPropertiesError"
		});
	}
}, I_ = class extends q {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid r value. r must be a positive integer less than 2^256.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidRError"
		});
	}
}, L_ = class extends q {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid s value. s must be a positive integer less than 2^256.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidSError"
		});
	}
}, R_ = class extends q {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid y-parity value. Y-parity must be 0 or 1.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidYParityError"
		});
	}
}, z_ = class extends q {
	constructor({ value: e }) {
		super(`Value \`${e}\` is an invalid v value. v must be 27, 28 or >=35.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "Signature.InvalidVError"
		});
	}
};
Ld(), Wf();
function B_(e, t = {}) {
	return typeof e.chainId == "string" ? V_(e) : {
		...e,
		...t.signature
	};
}
function V_(e) {
	let { address: t, chainId: n, nonce: r } = e, i = N_(e);
	return M_({
		r: i.r,
		s: i.s
	}), U_(i.yParity), {
		address: t,
		chainId: H_(n),
		nonce: BigInt(r),
		...i
	};
}
function H_(e) {
	let t = Number(e);
	if (Number.isSafeInteger(t)) return t;
	throw new Lf({
		max: `${2 ** 53 - 1}`,
		min: "0",
		signed: !1,
		value: `${t}`
	});
}
function U_(e) {
	if (!(Number.isInteger(e) && e >= 0 && e < 256)) throw new Lf({
		max: "255",
		min: "0",
		signed: !1,
		size: 1,
		value: `${e}`
	});
}
Ld(), Wf();
var W_ = w_("(uint256 chainId, address delegation, uint256 nonce, uint8 yParity, uint256 r, uint256 s), address to, bytes data");
function G_(e) {
	if (typeof e == "string") {
		if (kf(e, -32) !== "0x8010801080108010801080108010801080108010801080108010801080108010") throw new J_(e);
	} else M_(e.authorization);
}
function K_(e) {
	G_(e);
	let t = Mf(kf(e, -64, -32)), n = kf(e, -t - 64, -64), r = kf(e, 0, -t - 64), [i, a, o] = x_(W_, n);
	return {
		authorization: B_({
			address: i.delegation,
			chainId: Number(i.chainId),
			nonce: i.nonce,
			yParity: i.yParity,
			r: i.r,
			s: i.s
		}),
		signature: r,
		...o && o !== "0x" ? {
			data: o,
			to: a
		} : {}
	};
}
function q_(e) {
	try {
		return G_(e), !0;
	} catch {
		return !1;
	}
}
var J_ = class extends q {
	constructor(e) {
		super(`Value \`${e}\` is an invalid ERC-8010 wrapped signature.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "SignatureErc8010.InvalidWrappedSignatureError"
		});
	}
};
// node_modules/viem/_esm/utils/unit/formatUnits.js
ja();
function Y_(e, t) {
	return Ea(e, t);
}
// node_modules/viem/_esm/utils/formatters/proof.js
yn();
function X_(e) {
	return e.map((e) => ({
		...e,
		value: BigInt(e.value)
	}));
}
function Z_(e) {
	return {
		...e,
		balance: e.balance ? BigInt(e.balance) : void 0,
		nonce: e.nonce ? vn(e.nonce) : void 0,
		storageProof: e.storageProof ? X_(e.storageProof) : void 0
	};
}
// node_modules/viem/_esm/actions/public/getProof.js
Nu();
async function Q_(e, { address: t, blockHash: n, blockNumber: r, blockTag: i = "latest", requireCanonical: a, storageKeys: o }) {
	let s = Mu({
		blockHash: n,
		blockNumber: r,
		blockTag: i,
		requireCanonical: a
	});
	return Z_(await e.request({
		method: "eth_getProof",
		params: [
			t,
			o,
			s
		]
	}));
}
// node_modules/viem/_esm/actions/public/getRawTransaction.js
Xa();
async function $_(e, { hash: t }) {
	let n = await e.request({
		method: "eth_getRawTransactionByHash",
		params: [t]
	}, { dedupe: !0 });
	if (!n) throw new Ka({ hash: t });
	return n;
}
// node_modules/viem/_esm/actions/public/getStorageAt.js
Nu();
async function e1(e, { address: t, blockHash: n, blockNumber: r, blockTag: i = "latest", requireCanonical: a, slot: o }) {
	let s = Mu({
		blockHash: n,
		blockNumber: r,
		blockTag: i,
		requireCanonical: a
	});
	return await e.request({
		method: "eth_getStorageAt",
		params: [
			t,
			o,
			s
		]
	});
}
// node_modules/viem/_esm/actions/public/getStorageValues.js
Nu();
async function t1(e, { blockHash: t, blockNumber: n, blockTag: r = "latest", requireCanonical: i, requests: a }) {
	let o = Mu({
		blockHash: t,
		blockNumber: n,
		blockTag: r,
		requireCanonical: i
	});
	return e.request({
		method: "eth_getStorageValues",
		params: [a, o]
	});
}
Xa(), N();
async function n1(e, { blockHash: t, blockNumber: n, blockTag: r, hash: i, index: a, sender: o, nonce: s }) {
	let c = r || "latest", l = n === void 0 ? void 0 : M(n), u = null;
	if (i ? u = await e.request({
		method: "eth_getTransactionByHash",
		params: [i]
	}, { dedupe: !0 }) : t ? u = await e.request({
		method: "eth_getTransactionByBlockHashAndIndex",
		params: [t, M(a)]
	}, { dedupe: !0 }) : (l || c) && typeof a == "number" ? u = await e.request({
		method: "eth_getTransactionByBlockNumberAndIndex",
		params: [l || c, M(a)]
	}, { dedupe: !!l }) : o && typeof s == "number" && (u = await e.request({
		method: "eth_getTransactionBySenderAndNonce",
		params: [o, M(s)]
	}, { dedupe: !0 })), !u) throw new Ka({
		blockHash: t,
		blockNumber: n,
		blockTag: c,
		hash: i,
		index: a
	});
	return (e.chain?.formatters?.transaction?.format || Su)(u, "getTransaction");
}
// node_modules/viem/_esm/actions/public/getTransactionConfirmations.js
async function r1(e, { hash: t, transactionReceipt: n }) {
	let [r, i] = await Promise.all([E(e, Dm, "getBlockNumber")({}), t ? E(e, n1, "getTransaction")({ hash: t }) : void 0]), a = n?.blockNumber || i?.blockNumber;
	if (!a) return 0n;
	let o = r < a ? await E(e, Dm, "getBlockNumber")({ cacheTime: 0 }) : r;
	return o < a ? 1n : o - a + 1n;
}
// node_modules/viem/_esm/actions/public/getTransactionReceipt.js
Xa();
async function i1(e, { hash: t }) {
	let n = await e.request({
		method: "eth_getTransactionReceipt",
		params: [t]
	}, { dedupe: !0 });
	if (!n) throw new qa({ hash: t });
	return (e.chain?.formatters?.transactionReceipt?.format || Lm)(n, "getTransactionReceipt");
}
ap(), dp(), A(), k(), co(), jd(), Ui(), gp(), Cp(), Ca();
async function a1(e, t) {
	let { account: n, authorizationList: r, allowFailure: i = !0, blockHash: a, blockNumber: o, blockOverrides: s, blockTag: c, requireCanonical: l, stateOverride: u } = t, d = t.contracts, f = typeof e.batch?.multicall == "object" ? e.batch.multicall : {}, p = t.batchSize ?? f.batchSize ?? 1024, m = t.deployless ?? f.deployless ?? !1, h = (() => {
		if (t.multicallAddress) return t.multicallAddress;
		if (m) return null;
		if (e.chain) return hp({
			blockNumber: o,
			chain: e.chain,
			contract: "multicall3"
		});
		throw Error("client chain not configured. multicallAddress is required.");
	})(), g = [[]], _ = 0, v = 0;
	for (let e = 0; e < d.length; e++) {
		let { abi: t, address: r, args: a, functionName: o } = d[e];
		try {
			let e = Hi({
				abi: t,
				args: a,
				functionName: o
			});
			v += (e.length - 2) / 2, p > 0 && v > p && g[_].length > 0 && (_++, v = (e.length - 2) / 2, g[_] = []), g[_].push({
				allowFailure: !0,
				callData: e,
				target: r
			});
		} catch (e) {
			let s = Go(e, {
				abi: t,
				address: r,
				args: a,
				docsPath: "/docs/contract/multicall",
				functionName: o,
				sender: n
			});
			if (!i) throw s;
			g[_].push({
				allowFailure: !0,
				callData: "0x",
				target: r
			});
		}
	}
	let y = !!e.batch?.multicall, b = y ? g.flatMap((e) => e.map((e) => [e])) : g, x = await Promise.allSettled(b.map((t) => y ? o1(e, {
		account: n,
		authorizationList: r,
		batchSize: p,
		blockHash: a,
		blockNumber: o,
		blockOverrides: s,
		blockTag: c,
		call: t[0],
		multicallAddress: h,
		requireCanonical: l,
		stateOverride: u
	}).then((e) => [e]) : E(e, J, "readContract")({
		...h === null ? { code: up } : { address: h },
		abi: Yf,
		account: n,
		args: [t],
		authorizationList: r,
		blockHash: a,
		blockNumber: o,
		blockOverrides: s,
		blockTag: c,
		functionName: "aggregate3",
		requireCanonical: l,
		stateOverride: u
	}))), S = [];
	for (let e = 0; e < x.length; e++) {
		let t = x[e];
		if (t.status === "rejected") {
			if (!i) throw t.reason;
			for (let n = 0; n < b[e].length; n++) S.push({
				status: "failure",
				error: t.reason,
				result: void 0
			});
			continue;
		}
		let n = t.value;
		for (let t = 0; t < n.length; t++) {
			let { returnData: r, success: a } = n[t], { callData: o } = b[e][t], { abi: s, address: c, functionName: l, args: u } = d[S.length];
			try {
				if (o === "0x") throw new jt();
				if (!a) throw new so({ data: r });
				let e = kd({
					abi: s,
					args: u,
					data: r,
					functionName: l
				});
				S.push(i ? {
					result: e,
					status: "success"
				} : e);
			} catch (e) {
				let t = Go(e, {
					abi: s,
					address: c,
					args: u,
					docsPath: "/docs/contract/multicall",
					functionName: l
				});
				if (!i) throw t;
				S.push({
					error: t,
					result: void 0,
					status: "failure"
				});
			}
		}
	}
	if (S.length !== d.length) throw new O("multicall results mismatch");
	return S;
}
async function o1(e, t) {
	let { batchSize: n, call: r, multicallAddress: i, ...a } = t, { wait: o = 0 } = typeof e.batch?.multicall == "object" ? e.batch.multicall : {}, { schedule: s } = bp({
		id: z([
			"multicall",
			e.uid,
			n,
			i,
			a
		]),
		wait: o,
		getSize: ({ callData: e }) => (e.length - 2) / 2,
		shouldSplitBatch: (e) => n !== 0 && e > n,
		fn: (t) => E(e, J, "readContract")({
			...i === null ? { code: up } : { address: i },
			...a,
			abi: Yf,
			args: [t],
			functionName: "aggregate3"
		})
	}), [c] = await s(r);
	return c;
}
Jf(), A(), co(), eu(), jd(), Ui(), N(), nu(), cu(), fu(), gu();
async function s1(e, t) {
	let { blockNumber: n, blockTag: r = e.experimental_blockTag ?? "latest", blocks: i, returnFullTransactions: a, traceTransfers: o, validation: s } = t;
	try {
		let t = [];
		for (let e of i) {
			let n = e.blockOverrides ? qf(e.blockOverrides) : void 0, r = e.calls.map((e) => {
				let t = e, n = t.account ? R(t.account) : void 0, r = t.abi ? Hi(t) : t.data, i = {
					...t,
					account: n,
					data: t.dataSuffix ? ti([r || "0x", t.dataSuffix.length % 2 ? `0x0${t.dataSuffix.slice(2)}` : t.dataSuffix]) : r,
					from: t.from ?? n?.address
				};
				return hu(i), au(i);
			}), i = e.stateOverrides ? du(e.stateOverrides) : void 0;
			t.push({
				blockOverrides: n,
				calls: r,
				stateOverrides: i
			});
		}
		let c = (typeof n == "bigint" ? M(n) : void 0) || r;
		return (await e.request({
			method: "eth_simulateV1",
			params: [{
				blockStateCalls: t,
				returnFullTransactions: a,
				traceTransfers: o,
				validation: s
			}, c]
		})).map((e, t) => ({
			...wu(e),
			calls: e.calls.map((e, n) => {
				let { abi: r, args: a, functionName: o, to: s } = i[t].calls[n], c = e.error?.data ?? e.returnData, l = BigInt(e.gasUsed), u = e.maxUsedGas === void 0 ? void 0 : BigInt(e.maxUsedGas), d = e.logs?.map((e) => ud(e)), f = e.status === "0x1" ? "success" : "failure", p = r && f === "success" && c !== "0x" ? kd({
					abi: r,
					args: a,
					data: c,
					functionName: o
				}) : null, m = (() => {
					if (f === "success") return;
					let e;
					if (c === "0x" ? e = new jt() : c && (e = new so({ data: c })), e) return Go(e, {
						abi: r ?? [],
						address: s ?? "0x",
						args: a,
						functionName: o ?? "<unknown>"
					});
				})();
				return {
					data: c,
					gasUsed: l,
					logs: d,
					...u === void 0 ? {} : { maxUsedGas: u },
					status: f,
					...f === "success" ? { result: p } : { error: m }
				};
			})
		}));
	} catch (e) {
		let t = e, n = tu(t, {});
		throw n instanceof $l ? t : n;
	}
}
Ld(), Wf();
function c1(e) {
	let t = !0, n = "", r = 0, i = "", a = !1;
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		if ([
			"(",
			")",
			","
		].includes(s) && (t = !0), s === "(" && r++, s === ")" && r--, t) {
			if (r === 0) {
				if (s === " " && [
					"event",
					"function",
					"error",
					""
				].includes(i)) i = "";
				else if (i += s, s === ")") {
					a = !0;
					break;
				}
			} else s === " " ? !n.endsWith(",") && !n.endsWith("(") && (n = "", t = !1) : (i += s, n += s);
		}
	}
	if (!a) throw new q("Unable to normalize signature.");
	return i;
}
var l1 = /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/, u1 = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/;
function d1(e, t) {
	let n = typeof e, r = t.type;
	switch (r) {
		case "address": return zg(e, { strict: !1 });
		case "bool": return n === "boolean";
		case "function":
		case "string": return n === "string";
		default: {
			if (r === "tuple" && "components" in t) return Object.values(t.components).every((t, r) => n === "object" && d1(p1(e, t, r), t));
			let i = l1.exec(r);
			if (i) {
				if (typeof e != "bigint" && typeof e != "number" || typeof e == "number" && !Number.isInteger(e)) return !1;
				let t = r.startsWith("int"), n = Number.parseInt(i[1] ?? "256", 10), a = 2n ** (BigInt(n) - (t ? 1n : 0n)) - 1n;
				return e >= (t ? -a - 1n : 0n) && e <= a;
			}
			if (u1.test(r)) {
				if (typeof e != "string" && !(e instanceof Uint8Array)) return !1;
				let t = r.slice(5);
				return t ? e instanceof Uint8Array ? e.length === Number.parseInt(t, 10) : Nf(e) ? Af(e) === Number.parseInt(t, 10) : !1 : e instanceof Uint8Array || Nf(e);
			}
			let a = p_(r);
			if (a) {
				let [n, r] = a;
				return Array.isArray(e) && (n === null || e.length === n) && e.every((e) => d1(e, {
					...t,
					type: r
				}));
			}
			return !1;
		}
	}
}
function f1(e, t, n) {
	for (let r in e) {
		let i = e[r], a = t[r];
		if (!a) continue;
		if (i.type === "tuple" && a.type === "tuple" && "components" in i && "components" in a) {
			let e = n[r], t = f1(i.components, a.components, i.components.map((t, n) => p1(e, t, n)));
			if (t) return t;
			continue;
		}
		let o = p_(i.type), s = p_(a.type);
		if (o && s) {
			let e = f1([{
				...i,
				type: o[1]
			}], [{
				...a,
				type: s[1]
			}], [n[r]?.[0]]);
			if (e) return e;
			if (o[1] === s[1] && i.type !== a.type) return [i.type, a.type];
			continue;
		}
		let c = [i.type, a.type], l = n[r];
		if (c.includes("address") && (c.includes("string") || c.includes("bytes")) ? l === void 0 || zg(l, { strict: !1 }) : i.type !== a.type) return c;
	}
}
function p1(e, t, n) {
	return Array.isArray(e) ? e[n] : e?.[t.name];
}
yt(), Ld(), Wf();
function m1(e, t = {}) {
	let { prepare: n = !0 } = t, r = Array.isArray(e) || typeof e == "string" ? ht(e) : e;
	return {
		...r,
		...n ? { hash: v1(r) } : {}
	};
}
function h1(e, t, n) {
	let { args: r = [], prepare: i = !0 } = n ?? {}, a = Nf(t, { strict: !1 }), o = e.filter((e) => a ? e.type === "function" || e.type === "error" ? g1(e) === kf(t, 0, 4) : e.type === "event" && v1(e) === t : "name" in e && e.name === t);
	if (o.length === 0) throw new b1({ name: t });
	if (o.length === 1) return {
		...o[0],
		...i ? { hash: v1(o[0]) } : {}
	};
	let s, c;
	for (let e of o) if ("inputs" in e) {
		if (!r || r.length === 0) c || e.inputs && e.inputs.length !== 0 || (c = e);
		else if (e.inputs && e.inputs.length !== 0 && e.inputs.length === r.length && r.every((t, n) => {
			let r = "inputs" in e && e.inputs[n];
			return r ? d1(t, r) : !1;
		})) {
			if (s && "inputs" in s && s.inputs) {
				let t = f1(e.inputs, s.inputs, r);
				if (t) throw new y1({
					abiItem: e,
					type: t[0]
				}, {
					abiItem: s,
					type: t[1]
				});
			}
			s = e;
		}
	}
	let l = (() => {
		if (s) return s;
		let e = c ?? o[0], t = o.filter((t) => t !== e);
		return {
			...e,
			overloads: t
		};
	})();
	if (!l) throw new b1({ name: t });
	return {
		...l,
		...i ? { hash: v1(l) } : {}
	};
}
function g1(...e) {
	return kf(v1((() => {
		if (Array.isArray(e[0])) {
			let [t, n] = e;
			return h1(t, n);
		}
		return e[0];
	})()), 0, 4);
}
function _1(...e) {
	let t = (() => {
		if (Array.isArray(e[0])) {
			let [t, n] = e;
			return h1(t, n);
		}
		return e[0];
	})();
	return c1(typeof t == "string" ? t : T(t));
}
function v1(...e) {
	let t = (() => {
		if (Array.isArray(e[0])) {
			let [t, n] = e;
			return h1(t, n);
		}
		return e[0];
	})();
	if (typeof t != "string" && "hash" in t && t.hash) return t.hash;
	let n = _1(t), r = Ng.signatureHash.get(n);
	if (r) return r;
	let i = Fg(Ef(n));
	return Ng.signatureHash.set(n, i), i;
}
var y1 = class extends q {
	constructor(e, t) {
		super("Found ambiguous types in overloaded ABI Items.", { metaMessages: [
			`\`${e.type}\` in \`${c1(T(e.abiItem))}\`, and`,
			`\`${t.type}\` in \`${c1(T(t.abiItem))}\``,
			"",
			"These types encode differently and cannot be distinguished at runtime.",
			"Remove one of the ambiguous items in the ABI."
		] }), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiItem.AmbiguityError"
		});
	}
}, b1 = class extends q {
	constructor({ name: e, data: t, type: n = "item" }) {
		let r = e ? ` with name "${e}"` : t ? ` with data "${t}"` : "";
		super(`ABI ${n}${r} not found.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "AbiItem.NotFoundError"
		});
	}
};
// node_modules/ox/_esm/core/AbiConstructor.js
Wf();
function x1(...e) {
	let [t, n] = (() => {
		if (Array.isArray(e[0])) {
			let [t, n] = e;
			return [C1(t), n];
		}
		return e;
	})(), { bytecode: r, args: i } = n;
	return Sf(r, t.inputs?.length && i?.length ? S_(t.inputs, i) : "0x");
}
function S1(e) {
	return m1(e);
}
function C1(e) {
	let t = e.find((e) => e.type === "constructor");
	if (!t) throw new b1({ name: "constructor" });
	return t;
}
yt(), Ld(), Fd();
function w1(e, t = {}) {
	return m1(e, t);
}
function T1(e) {
	return v1(e);
}
yt(), Ld(), Wf();
function E1(...e) {
	let [t, n, r = {}] = (() => {
		if (Array.isArray(e[0])) {
			let [t, n, r, i] = e;
			return [
				k1(t, n),
				r,
				i
			];
		}
		return e;
	})(), i = x_(t.outputs, n, r);
	if (!(i && Object.keys(i).length === 0)) return i && Object.keys(i).length === 1 ? Array.isArray(i) ? i[0] : Object.values(i)[0] : i;
}
function D1(...e) {
	let [t, n = []] = (() => {
		if (Array.isArray(e[0])) {
			let [t, n, r] = e;
			return [k1(t, n, { args: r }), r];
		}
		let [t, n] = e;
		return [t, n];
	})(), { overloads: r } = t, i = r ? k1([t, ...r], t.name, { args: n }) : t, a = A1(i), o = n.length > 0 ? S_(i.inputs, n) : void 0;
	return o ? Sf(a, o) : a;
}
function O1(e, t = {}) {
	return m1(e, t);
}
function k1(e, t, n) {
	let r = h1(e, t, n);
	if (r.type !== "function") throw new b1({
		name: t,
		type: "function"
	});
	return r;
}
function A1(e) {
	return g1(e);
}
// node_modules/viem/_esm/constants/address.js
var j1 = "0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee", M1 = "0x0000000000000000000000000000000000000000";
dp(), k(), co(), eu(), cn(), yn(), mm();
var N1 = "0x6080604052348015600e575f80fd5b5061016d8061001c5f395ff3fe608060405234801561000f575f80fd5b5060043610610029575f3560e01c8063f8b2cb4f1461002d575b5f80fd5b610047600480360381019061004291906100db565b61005d565b604051610054919061011e565b60405180910390f35b5f8173ffffffffffffffffffffffffffffffffffffffff16319050919050565b5f80fd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f6100aa82610081565b9050919050565b6100ba816100a0565b81146100c4575f80fd5b50565b5f813590506100d5816100b1565b92915050565b5f602082840312156100f0576100ef61007d565b5b5f6100fd848285016100c7565b91505092915050565b5f819050919050565b61011881610106565b82525050565b5f6020820190506101315f83018461010f565b9291505056fea26469706673582212203b9fe929fe995c7cf9887f0bdba8a36dd78e8b73f149b17d2d9ad7cd09d2dc6264736f6c634300081a0033", P1 = "0x608060405234801561000f575f5ffd5b5060043610610029575f3560e01c8063fd00430c1461002d575b5f5ffd5b6100476004803603810190610042919061012b565b610049565b005b80825f375f5f825f865afa610060573d5f5f3e3d5ffd5b3d5f5f3e3d5ff35b5f5ffd5b5f5ffd5b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f61009982610070565b9050919050565b6100a98161008f565b81146100b3575f5ffd5b50565b5f813590506100c4816100a0565b92915050565b5f5ffd5b5f5ffd5b5f5ffd5b5f5f83601f8401126100eb576100ea6100ca565b5b8235905067ffffffffffffffff811115610108576101076100ce565b5b602083019150836001820283011115610124576101236100d2565b5b9250929050565b5f5f5f6040848603121561014257610141610068565b5b5f61014f868287016100b6565b935050602084013567ffffffffffffffff8111156101705761016f61006c565b5b61017c868287016100d6565b9250925050925092509256fea2646970667358221220635ed99185cacf3f2acba6921f23687c969cec2bbaf5f9ad599f507e6e105e6964736f6c63430008230033", F1 = 1000000n, I1 = 3735928559n, L1 = T1(w1("event Transfer(address indexed from, address indexed to, uint256 value)")), R1 = O1("function balanceOf(address) returns (uint256)"), z1 = O1("function decimals() returns (uint256)"), B1 = O1("function tokenURI(uint256) returns (string)"), V1 = O1("function symbol() returns (string)"), H1 = O1("function query(address target, bytes data)");
async function U1(e, t) {
	let { blockNumber: n, blockTag: r, calls: i, stateOverrides: a, traceAssetChanges: o, traceTransfers: s, validation: c } = t, l = t.account ? R(t.account) : void 0;
	if (o && !l) throw new O("`account` is required when `traceAssetChanges` is true");
	let u = l ? x1(S1("constructor(bytes, bytes)"), {
		bytecode: sp,
		args: [N1, D1(O1("function getBalance(address)"), [l.address])]
	}) : void 0, d = r ?? e.experimental_blockTag ?? "latest", f = n;
	if (o && typeof f != "bigint" && d !== "earliest" && d !== "pending") {
		if (d === "latest") f = await Dm(e, { cacheTime: 0 });
		else {
			let t = await Tu(e, { blockTag: d });
			if (typeof t.number != "bigint") throw new O(`Block tag \`${d}\` did not resolve to a number.`);
			f = t.number;
		}
	}
	let p = typeof f == "bigint" ? { blockNumber: f } : { blockTag: d }, m = o ? await s1(e, {
		...p,
		blocks: [{
			calls: i.map((e) => ({
				...e,
				from: l.address
			})),
			stateOverrides: a
		}],
		traceTransfers: s,
		validation: c
	}) : void 0, h = m ? [.../* @__PURE__ */ new Set([...G1(m[0].calls.flatMap((e) => e.logs ?? []), l.address), ...t.calls.map((e) => e.to?.toLowerCase())])].filter((e) => !!e && e !== "0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee" && e !== "0x0000000000000000000000000000000000000000") : [], g = Y1([
		...l ? [l.address] : [],
		...h,
		...a?.map(({ address: e }) => e) ?? []
	]), _ = [{
		address: g,
		code: P1
	}], [v, y] = await Promise.all([o ? Promise.all([J1(e, {
		account: l.address,
		...p,
		data: u,
		stateOverride: a
	}), ...h.map((t) => J1(e, {
		account: l.address,
		address: t,
		...p,
		data: D1(R1, [l.address]),
		staticCallAddress: g,
		stateOverride: a
	}))]) : [], s1(e, {
		...p,
		blocks: [{
			calls: [...i, { to: M1 }].map((e) => ({
				...e,
				from: l?.address
			})),
			stateOverrides: a
		}, ...o ? [
			{ calls: [{ data: u }] },
			{
				calls: h.map((e) => ({
					to: g,
					gas: F1,
					data: W1(e, D1(R1, [l.address]))
				})),
				stateOverrides: _
			},
			{
				calls: h.map((e) => ({
					to: g,
					gas: F1,
					data: W1(e, D1(z1))
				})),
				stateOverrides: _
			},
			{
				calls: h.map((e) => ({
					to: g,
					gas: F1,
					data: W1(e, D1(B1, [0n]))
				})),
				stateOverrides: _
			},
			{
				calls: h.map((e) => ({
					to: g,
					gas: F1,
					data: W1(e, D1(V1))
				})),
				stateOverrides: _
			}
		] : []],
		traceTransfers: s,
		validation: c
	})]), b = y[0], [x, S, C, w, T] = o ? y.slice(1) : [], { calls: ee, ...te } = b, ne = ee.slice(0, -1), re = v.map((e) => K1(e) ? gn(e.data) : null), ie = x?.calls ?? [], ae = S?.calls ?? [], oe = [...ie, ...ae].map((e) => K1(e) ? gn(e.data) : null), se = (C?.calls ?? []).map((e) => q1(e, z1)), ce = (T?.calls ?? []).map((e) => q1(e, V1)), le = (w?.calls ?? []).map((e) => q1(e, B1)), ue = [];
	for (let [e, t] of oe.entries()) {
		let n = re[e], r = v[e], i = typeof n == "bigint" ? n : e > 0 && r?.status === "success" && r.data === "0x" ? 0n : null;
		if (typeof t != "bigint" || typeof i != "bigint") continue;
		let a = se[e - 1], o = ce[e - 1], s = le[e - 1], c = e === 0 ? {
			address: j1,
			decimals: 18,
			symbol: "ETH"
		} : {
			address: h[e - 1],
			decimals: s || a ? Number(a ?? 1) : void 0,
			symbol: o ?? void 0
		};
		ue.push({
			token: c,
			value: {
				pre: i,
				post: t,
				diff: t - i
			}
		});
	}
	return {
		assetChanges: ue,
		block: te,
		results: ne
	};
}
function W1(e, t) {
	return D1(H1, [e, t]);
}
function G1(e, t) {
	let n = an(t.toLowerCase(), { size: 32 });
	return e.filter((e) => e.topics[0]?.toLowerCase() !== L1 || e.address.toLowerCase() === "0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee" ? !1 : e.topics[1]?.toLowerCase() === n || e.topics[2]?.toLowerCase() === n).map((e) => e.address.toLowerCase());
}
function K1(e) {
	return e.status === "success" && /^0x[\da-f]{64}$/i.test(e.data);
}
function q1(e, t) {
	if (e.status === "failure" || e.data === "0x") return null;
	try {
		return E1(t, e.data);
	} catch {
		return null;
	}
}
async function J1(e, t) {
	let { account: n, address: r, blockNumber: i, blockTag: a, data: o, staticCallAddress: s, stateOverride: c } = t;
	try {
		return {
			data: (await rm({
				...e,
				ccipRead: !1
			}, {
				account: r ? "0x0000000000000000000000000000000000000000" : n,
				data: r ? W1(r, o) : o,
				stateOverride: r && s ? [...c ?? [], {
					address: s,
					code: P1
				}] : c,
				...r ? {
					gas: F1,
					to: s
				} : {},
				...typeof i == "bigint" ? { blockNumber: i } : { blockTag: a }
			})).data ?? "0x",
			status: "success"
		};
	} catch (e) {
		if (!(e instanceof no) || !(e.cause instanceof Hl)) throw e;
		return {
			data: "0x",
			status: "failure"
		};
	}
}
function Y1(e) {
	let t = new Set(e.map((e) => e.toLowerCase())), n = I1;
	for (; t.has(`0x${n.toString(16).padStart(40, "0")}`);) n++;
	return `0x${n.toString(16).padStart(40, "0")}`;
}
Ld(), Wf();
var X1 = "0x6492649264926492649264926492649264926492649264926492649264926492";
function Z1(e) {
	if (kf(e, -32) !== "0x6492649264926492649264926492649264926492649264926492649264926492") throw new e0(e);
}
function Q1(e) {
	let { data: t, signature: n, to: r } = e;
	return Sf(S_(w_("address, bytes, bytes"), [
		r,
		t,
		n
	]), X1);
}
function $1(e) {
	try {
		return Z1(e), !0;
	} catch {
		return !1;
	}
}
var e0 = class extends q {
	constructor(e) {
		super(`Value \`${e}\` is an invalid ERC-6492 wrapped signature.`), Object.defineProperty(this, "name", {
			enumerable: !0,
			configurable: !0,
			writable: !0,
			value: "SignatureErc6492.InvalidWrappedSignatureError"
		});
	}
};
Dl(), yn(), P();
function t0({ r: e, s: t, to: n = "hex", v: r, yParity: i }) {
	let a = (() => {
		if (i === 0 || i === 1) return i;
		if (r && (r === 27n || r === 28n || r >= 35n)) return +(r % 2n == 0n);
		throw Error("Invalid `v` or `yParity` value");
	})(), o = `0x${new fl.Signature(gn(e), gn(t)).toCompactHex()}${a === 0 ? "1b" : "1c"}`;
	return n === "hex" ? o : kn(o);
}
ap(), dp(), co(), jd(), mp(), Ui(), Zr(), ld(), yn(), N(), mm();
async function n0(e, t) {
	let { address: n, chain: r = e.chain, hash: i, erc6492VerifierAddress: a = t.universalSignatureVerifierAddress ?? (() => {
		let { blockNumber: e } = t, n = r?.contracts?.erc6492Verifier;
		if (!(e !== void 0 && n?.blockCreated && n.blockCreated > e)) return n?.address;
	})(), multicallAddress: o = t.multicallAddress ?? r?.contracts?.multicall3?.address, mode: s = "auto" } = t;
	if (n === "0x0000000000000000000000000000000000000000") return !1;
	if (r?.verifyHash) return await r.verifyHash(e, t);
	let c = (() => {
		let e = t.signature;
		return $t(e) ? e : typeof e == "object" && "r" in e && "s" in e ? t0(e) : j(e);
	})();
	try {
		if (s === "eoa") try {
			if (cd(I(n), await Al({
				hash: i,
				signature: c
			}))) return !0;
		} catch {}
		return q_(c) ? await r0(e, {
			...t,
			multicallAddress: o,
			signature: c
		}) : await i0(e, {
			...t,
			verifierAddress: a,
			signature: c
		});
	} catch (e) {
		if (s !== "eoa") try {
			if (cd(I(n), await Al({
				hash: i,
				signature: c
			}))) return !0;
		} catch {}
		if (e instanceof o0) return !1;
		throw e;
	}
}
async function r0(e, t) {
	let { address: n, blockHash: r, blockNumber: i, blockTag: a, hash: o, multicallAddress: s, requireCanonical: c } = t, { authorization: l, data: u, signature: d, to: f } = K_(t.signature);
	if (await Uh(e, {
		address: n,
		blockHash: r,
		blockNumber: i,
		blockTag: a,
		requireCanonical: c
	}) === ri(["0xef0100", l.address])) return await a0(e, {
		...t,
		signature: d
	});
	let p = {
		address: l.address,
		chainId: Number(l.chainId),
		nonce: Number(l.nonce),
		r: M(l.r, { size: 32 }),
		s: M(l.s, { size: 32 }),
		yParity: l.yParity
	};
	if (!await Zh({
		address: n,
		authorization: p
	})) throw new o0();
	let { data: m } = await rm({
		...e,
		ccipRead: !1
	}, {
		...s ? { to: s } : { code: up },
		authorizationList: [p],
		blockHash: r,
		blockNumber: i,
		blockTag: a ?? "pending",
		data: Hi({
			abi: Yf,
			functionName: "aggregate3",
			args: [[...u ? [{
				allowFailure: !0,
				target: f ?? n,
				callData: u
			}] : [], {
				allowFailure: !0,
				target: n,
				callData: Hi({
					abi: np,
					functionName: "isValidSignature",
					args: [o, d]
				})
			}]]
		}),
		requireCanonical: c
	}), h = kd({
		abi: Yf,
		functionName: "aggregate3",
		data: m ?? "0x"
	}), g = h[h.length - 1];
	if (g?.success && g.returnData.startsWith("0x1626ba7e")) return !0;
	throw new o0();
}
async function i0(e, t) {
	let { address: n, factory: r, factoryData: i, hash: a, signature: o, verifierAddress: s, ...c } = t, l = await (async () => !r && !i || $1(o) ? o : Q1({
		data: i,
		signature: o,
		to: r
	}))(), u = s ? {
		batch: !1,
		to: s,
		data: Hi({
			abi: rp,
			functionName: "isValidSig",
			args: [
				n,
				a,
				l
			]
		}),
		...c
	} : {
		data: fp({
			abi: rp,
			args: [
				n,
				a,
				l
			],
			bytecode: lp
		}),
		...c
	}, { data: d } = await rm({
		...e,
		ccipRead: !1
	}, u).catch((e) => {
		throw e instanceof no ? new o0() : e;
	});
	if (_n(d ?? "0x0")) return !0;
	throw new o0();
}
async function a0(e, t) {
	let { address: n, blockHash: r, blockNumber: i, blockTag: a, hash: o, requireCanonical: s, signature: c } = t, { data: l } = await rm({
		...e,
		ccipRead: !1
	}, {
		batch: !1,
		blockHash: r,
		blockNumber: i,
		blockTag: a,
		data: Hi({
			abi: np,
			functionName: "isValidSignature",
			args: [o, c]
		}),
		requireCanonical: s,
		to: n
	}).catch((e) => {
		throw e instanceof no ? new o0() : e;
	});
	if ((() => {
		try {
			return kd({
				abi: np,
				functionName: "isValidSignature",
				data: l ?? "0x"
			});
		} catch {
			throw new o0();
		}
	})().startsWith("0x1626ba7e")) return !0;
	throw new o0();
}
var o0 = class extends Error {};
// node_modules/viem/_esm/actions/public/verifyMessage.js
async function s0(e, { address: t, message: n, factory: r, factoryData: i, signature: a, ...o }) {
	let s = mg(n);
	return E(e, n0, "verifyHash")({
		address: t,
		factory: r,
		factoryData: i,
		hash: s,
		signature: a,
		...o
	});
}
// node_modules/viem/_esm/actions/public/verifyTypedData.js
async function c0(e, t) {
	let { address: n, factory: r, factoryData: i, signature: a, message: o, primaryType: s, types: c, domain: l, ...u } = t, d = wg({
		message: o,
		primaryType: s,
		types: c,
		domain: l
	});
	return E(e, n0, "verifyHash")({
		address: n,
		factory: r,
		factoryData: i,
		hash: d,
		signature: a,
		...u
	});
}
yn(), Ca();
function l0(e, { emitOnBegin: t = !1, emitMissed: n, onBlockNumber: r, onError: i, poll: a, pollingInterval: o = e.pollingInterval }) {
	let s = a === void 0 ? Am(e) : a, c = e.chain?.blockTime, l = n ?? (c !== void 0 && o > c / 2), u;
	return s ? ym(z([
		"watchBlockNumber",
		e.uid,
		t,
		l,
		o
	]), {
		onBlockNumber: r,
		onError: i
	}, (n) => xm(async () => {
		try {
			let t = await E(e, Dm, "getBlockNumber")({ cacheTime: 0 });
			if (u !== void 0) {
				if (t === u) return;
				if (t - u > 1 && l) for (let e = u + 1n; e < t; e++) n.onBlockNumber(e, u), u = e;
			}
			(u === void 0 || t > u) && (n.onBlockNumber(t, u), u = t);
		} catch (e) {
			n.onError?.(e);
		}
	}, {
		emitOnBegin: t,
		interval: o
	})) : ym(z([
		"watchBlockNumber",
		e.uid,
		t,
		l
	]), {
		onBlockNumber: r,
		onError: i
	}, (t) => {
		let n = !0, r = () => n = !1;
		return (async () => {
			try {
				let { unsubscribe: i } = await km(e).subscribe({
					params: ["newHeads"],
					onData(e) {
						if (!n) return;
						let r = gn(e.result?.number);
						t.onBlockNumber(r, u), u = r;
					},
					onError(e) {
						t.onError?.(e);
					}
				});
				r = i, n || r();
			} catch (e) {
				i?.(e);
			}
		})(), () => r();
	});
}
Uo(), Xa(), to(), ld(), Ca();
var u0 = /*#__PURE__*/ new Map();
async function d0(e, t) {
	let { checkReplacement: n = e.chain?.supportsTransactionReplacementDetection ?? !0, confirmations: r = 1, hash: i, onReplaced: a, retryCount: o = 6, retryDelay: s = ({ count: e }) => ~~(1 << e) * 200, signal: c, timeout: l = 18e4 } = t;
	if (c?.aborted) throw Za(c);
	let u = e.chain?.transactionReplacement?.getKey ? void 0 : t.replacement, d = (t) => e.chain?.transactionReplacement?.getKey?.(t) ?? String(t.nonce), f = t.pollingInterval ? t.pollingInterval : e.chain?.experimental_preconfirmationTime ? e.chain.experimental_preconfirmationTime : e.pollingInterval, p = z([
		"waitForTransactionReceipt",
		e.uid,
		i,
		{
			checkReplacement: n,
			confirmations: r,
			pollingInterval: f,
			replacement: u,
			retryCount: o,
			signal: c ? Vm() : void 0,
			timeout: l
		}
	]), m, h, g, _ = !1, v, y, b, x = !1, { promise: S, resolve: C, reject: w } = yp(), T = l ? setTimeout(() => {
		x = !0, y?.(), gm.get(p)?.length || (b?.(), v = void 0), w(new Ya({ hash: i }));
	}, l) : void 0, ee = () => {
		clearTimeout(T), b?.(), y?.(), w(Za(c));
	};
	return c?.addEventListener("abort", ee, { once: !0 }), y = ym(p, {
		onReplaced: a,
		resolve: C,
		reject: w
	}, async (t) => {
		if (h = await E(e, i1, "getTransactionReceipt")({ hash: i }).catch(() => void 0), c?.aborted) return;
		if (h && r <= 1) {
			clearTimeout(T), t.resolve(h), y?.();
			return;
		}
		if (x && !gm.get(p)?.length) return;
		let a = async (a) => {
			let l = (e) => {
				v = void 0, clearTimeout(T), b?.(), e(), y?.();
			}, f = a;
			try {
				if (h) {
					if (r > 1 && (!h.blockNumber || f - h.blockNumber + 1n < r)) return;
					let n = await E(e, i1, "getTransactionReceipt")({ hash: h.transactionHash }).catch((e) => e instanceof qa ? null : void 0);
					if (n === void 0) return;
					if (!n) {
						h = void 0, g || (m = void 0), g = void 0;
						return;
					}
					if (h = n, r > 1 && (!n.blockNumber || f - n.blockNumber + 1n < r)) return;
					let i = g;
					i && (i.transaction.blockHash !== n.blockHash && (i.transaction = await E(e, n1, "getTransaction")({ hash: n.transactionHash })), i.transactionReceipt = n), l(() => {
						i && t.onReplaced?.(i), t.resolve(n);
					});
					return;
				}
				if (n && !m && (_ = !0, await Fm(async () => {
					m = await E(e, n1, "getTransaction")({ hash: i }), m.blockNumber && (f = m.blockNumber);
				}, {
					delay: s,
					retryCount: o,
					signal: c,
					shouldRetry: ({ error: e }) => !(u && e instanceof Ka)
				}), _ = !1), h = await E(e, i1, "getTransactionReceipt")({ hash: i }), r > 1 && (!h.blockNumber || f - h.blockNumber + 1n < r)) return;
				l(() => t.resolve(h));
			} catch (a) {
				if (a instanceof Ka || a instanceof qa) {
					_ = !1;
					let a = m ?? (n && u ? {
						...u,
						hash: i.toLowerCase()
					} : void 0);
					if (!a || a.blockNumber) return;
					try {
						if (!m) {
							_ = !0;
							let n = await E(e, n1, "getTransaction")({
								nonce: a.nonce,
								sender: a.from
							}).catch((e) => {
								(e instanceof vo || e instanceof To) && (m = a);
							});
							if (_ = !1, n?.hash.toLowerCase() === a.hash) {
								m = n;
								return;
							}
							if (n) {
								let i = await E(e, i1, "getTransactionReceipt")({ hash: n.hash }).catch((e) => {
									if (!(e instanceof qa)) throw e;
								});
								if (!i || (h = i, g = {
									reason: e.chain?.transactionReplacement?.getReason?.({
										replaced: a,
										replacement: n
									}) ?? f0(a, n),
									replacedTransaction: a,
									transaction: n,
									transactionReceipt: h
								}, r > 1 && (!h.blockNumber || f - h.blockNumber + 1n < r))) return;
								l(() => {
									t.onReplaced?.(g), t.resolve(h);
								});
								return;
							}
						}
						_ = !0;
						let n = await Fm(() => E(e, Tu, "getBlock")({
							blockNumber: f,
							includeTransactions: !0
						}), {
							delay: s,
							retryCount: o,
							signal: c,
							shouldRetry: ({ error: e }) => e instanceof bu
						});
						_ = !1;
						let i = d(a), u = n.transactions.find((e) => cd(e.from, a.from) && e.hash !== a.hash && d(e) === i);
						if (!u || (h = await E(e, i1, "getTransactionReceipt")({ hash: u.hash }), g = {
							reason: e.chain?.transactionReplacement?.getReason?.({
								replaced: a,
								replacement: u
							}) ?? f0(a, u),
							replacedTransaction: a,
							transaction: u,
							transactionReceipt: h
						}, r > 1 && (!h.blockNumber || f - h.blockNumber + 1n < r))) return;
						l(() => {
							t.onReplaced?.(g), t.resolve(h);
						});
					} catch (e) {
						l(() => t.reject(e));
					}
				} else l(() => t.reject(a));
			}
		};
		b = E(e, l0, "watchBlockNumber")({
			emitMissed: !0,
			emitOnBegin: !0,
			poll: !0,
			pollingInterval: f,
			async onBlockNumber(e) {
				if (!gm.get(p)?.length) b?.();
				else for (v = e; v !== void 0 && !_;) {
					let e = v;
					v = void 0, await a(e);
				}
			}
		}), u0.set(p, b);
	}), S.finally(() => {
		c?.removeEventListener("abort", ee), clearTimeout(T), y?.(), gm.get(p)?.length || (u0.get(p)?.(), u0.delete(p));
	});
}
function f0(e, t) {
	return (t.to && e.to ? cd(t.to, e.to) : t.to === e.to) && t.value === e.value && t.input === e.input ? "repriced" : t.from === t.to && t.value === 0n ? "cancelled" : "replaced";
}
// node_modules/viem/_esm/actions/public/watchBlockHeaders.js
Ca();
var p0 = [
	"size",
	"totalDifficulty",
	"transactions",
	"uncles",
	"withdrawals"
];
function m0(e, { onBlockHeader: t, onError: n }) {
	let r;
	return ym(z(["watchBlockHeaders", e.uid]), {
		onBlockHeader: t,
		onError: n
	}, (t) => {
		let n = !0, i = !1, a = () => n = !1;
		return (async () => {
			try {
				let { unsubscribe: o } = await km(e).subscribe({
					params: ["newHeads"],
					onData(i) {
						if (!n) return;
						let a = (e.chain?.formatters?.block?.format || wu)(i.result, "watchBlockHeaders");
						for (let e of p0) delete a[e];
						t.onBlockHeader(a, r), r = a;
					},
					onError(e) {
						i && t.onError?.(e);
					}
				});
				i = !0, a = o, n || a();
			} catch (e) {
				t.onError?.(e);
			}
		})(), () => a();
	});
}
// node_modules/viem/_esm/actions/public/watchBlocks.js
Ca();
function h0(e, { blockTag: t = e.experimental_blockTag ?? "latest", emitMissed: n, emitOnBegin: r = !1, onBlock: i, onError: a, includeTransactions: o, poll: s, pollingInterval: c = e.pollingInterval }) {
	let l = s === void 0 ? Am(e) : s, u = o ?? !1, d = e.chain?.blockTime, f = n ?? ((t === "latest" || t === "pending") && d !== void 0 && c > d / 2), p = n === void 0 ? 100 : 1e400, m;
	return l ? ym(z([
		"watchBlocks",
		e.uid,
		t,
		f,
		r,
		u,
		p,
		c
	]), {
		onBlock: i,
		onError: a
	}, (n) => xm(async () => {
		try {
			let r = await E(e, Tu, "getBlock")({
				blockTag: t,
				includeTransactions: u
			});
			if (r.number !== null && m?.number != null) {
				if (r.number === m.number) return;
				let t = Number(r.number - m.number) - 1;
				if (t > 0 && t <= p && f) {
					let r = m.number + 1n;
					for (let i = 0; i < t; i += 10) {
						let a = await Promise.all(Array.from({ length: Math.min(10, t - i) }, (t, n) => E(e, Tu, "getBlock")({
							blockNumber: r + BigInt(i + n),
							includeTransactions: u
						})));
						for (let e of a) n.onBlock(e, m), m = e;
					}
				}
			}
			(m?.number == null || t === "pending" && r?.number == null || r.number !== null && r.number > m.number) && (n.onBlock(r, m), m = r);
		} catch (e) {
			n.onError?.(e);
		}
	}, {
		emitOnBegin: r,
		interval: c
	})) : (() => {
		let n = !0, o = !0, s = () => n = !1;
		return (async () => {
			try {
				r && E(e, Tu, "getBlock")({
					blockTag: t,
					includeTransactions: u
				}).then((e) => {
					n && (o &&= (i(e, void 0), !1));
				}).catch(a);
				let { unsubscribe: c } = await km(e).subscribe({
					params: ["newHeads"],
					async onData(t) {
						if (!n) return;
						let r = await E(e, Tu, "getBlock")({
							blockNumber: t.result?.number,
							includeTransactions: u
						}).catch(() => {});
						n && (i(r, m), o = !1, m = r);
					},
					onError(e) {
						a?.(e);
					}
				});
				s = c, n || s();
			} catch (e) {
				a?.(e);
			}
		})(), () => s();
	})();
}
A(), Uo(), Ca();
function g0(e, { address: t, args: n, batch: r = !0, event: i, events: a, fromBlock: o, onError: s, onLogs: c, poll: l, pollingInterval: u = e.pollingInterval, strict: d }) {
	let f = l === void 0 ? typeof o == "bigint" || Am(e) : l, p = d ?? !1;
	return f ? ym(z([
		"watchEvent",
		t,
		n,
		r,
		e.uid,
		i,
		a,
		u,
		p,
		o
	]), {
		onLogs: c,
		onError: s
	}, (s) => {
		let c = !0, l = o === void 0 ? void 0 : o - 1n, d, f = !1, m = (e) => {
			if (e.length !== 0) {
				if (r) s.onLogs(e);
				else for (let t of e) s.onLogs([t]);
			}
		}, h = (r, o) => E(e, Dd, "getLogs")({
			address: t,
			args: n,
			event: i,
			events: a,
			fromBlock: r,
			strict: p,
			toBlock: o
		}), g = xm(async () => {
			if (!f) {
				try {
					d = await E(e, Lh, "createEventFilter")({
						address: t,
						args: n,
						event: i,
						events: a,
						strict: p,
						fromBlock: o
					});
				} catch {}
				if (f = !0, d) return;
			}
			try {
				if (d) {
					let t = await E(e, Om, "getFilterChanges")({ filter: d });
					m(t);
					return;
				}
				let t = await E(e, Dm, "getBlockNumber")({});
				l ??= t;
				let n = t - l;
				for (; l < t;) {
					let e = l + 1n, r = l + n, i = r < t ? r : t, a = await h(e, i).catch((t) => {
						if (e === i || !Td(t)) throw t;
					});
					if (!c) return;
					a ? (l = i, m(a)) : n = (i - e + 1n) / 2n;
				}
			} catch (e) {
				d && e instanceof xo && (f = !1), s.onError?.(e);
			}
		}, {
			emitOnBegin: !0,
			interval: u
		});
		return async () => {
			c = !1, d && await E(e, jm, "uninstallFilter")({ filter: d }), g();
		};
	}) : (() => {
		let r = !0, o = () => r = !1;
		return (async () => {
			try {
				let l = km(e), u = a ?? (i ? [i] : void 0), f = wd({
					args: n,
					event: i,
					events: a
				}), { unsubscribe: m } = await l.subscribe({
					params: ["logs", {
						address: t,
						topics: f
					}],
					onData(e) {
						if (!r) return;
						let t = e.result;
						try {
							let { eventName: e, args: n } = fd({
								abi: u ?? [],
								data: t.data,
								topics: t.topics,
								strict: p
							});
							c([ud(t, {
								args: n,
								eventName: e
							})]);
						} catch (e) {
							if ((u || d) && (e instanceof xd || e instanceof Rt || e instanceof zt)) return;
							let n, r;
							if (e instanceof Kt || e instanceof qt) {
								if (d) return;
								n = e.abiItem.name, r = e.abiItem.inputs?.some((e) => !("name" in e && e.name));
							}
							c([ud(t, {
								args: r ? [] : {},
								eventName: n
							})]);
						}
					},
					onError(e) {
						s?.(e);
					}
				});
				o = m, r || o();
			} catch (e) {
				s?.(e);
			}
		})(), () => o();
	})();
}
// node_modules/viem/_esm/actions/public/watchPendingTransactions.js
Ca();
function _0(e, { batch: t = !0, onError: n, onTransactions: r, poll: i, pollingInterval: a = e.pollingInterval }) {
	return (i === void 0 ? e.transport.type !== "webSocket" && e.transport.type !== "ipc" : i) ? ym(z([
		"watchPendingTransactions",
		e.uid,
		t,
		a
	]), {
		onTransactions: r,
		onError: n
	}, (n) => {
		let r, i = xm(async () => {
			try {
				if (!r) try {
					r = await E(e, Rh, "createPendingTransactionFilter")({});
					return;
				} catch (e) {
					throw i(), e;
				}
				let a = await E(e, Om, "getFilterChanges")({ filter: r });
				if (a.length === 0) return;
				if (t) n.onTransactions(a);
				else for (let e of a) n.onTransactions([e]);
			} catch (e) {
				n.onError?.(e);
			}
		}, {
			emitOnBegin: !0,
			interval: a
		});
		return async () => {
			r && await E(e, jm, "uninstallFilter")({ filter: r }), i();
		};
	}) : (() => {
		let t = !0, i = () => t = !1;
		return (async () => {
			try {
				let { unsubscribe: a } = await e.transport.subscribe({
					params: ["newPendingTransactions"],
					onData(e) {
						t && r([e.result]);
					},
					onError(e) {
						n?.(e);
					}
				});
				i = a, t || i();
			} catch (e) {
				n?.(e);
			}
		})(), () => i();
	})();
}
// node_modules/viem/_esm/utils/siwe/parseSiweMessage.js
var v0 = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;
function y0(e) {
	return v0.test(e) ? !Number.isNaN(new Date(e).getTime()) : !1;
}
function b0(e) {
	return y0(e) ? new Date(e) : /* @__PURE__ */ new Date(NaN);
}
function x0(e) {
	let t = e.match(S0), n = e.match(C0);
	if (t && n) {
		let t = e.slice(e.indexOf("\n\n") + 2, n.index).replace(/\n\n?$/, "");
		if (/[\r\n\u2028\u2029]/.test(t)) return {};
	}
	let { scheme: r, statement: i, ...a } = t?.groups ?? {}, { chainId: o, expirationTime: s, issuedAt: c, notBefore: l, requestId: u, resources: d, ...f } = n?.groups ?? {}, p = d?.split("\n- ").slice(1);
	return {
		...a,
		...f,
		...o ? { chainId: Number(o) } : {},
		...s ? { expirationTime: b0(s) } : {},
		...c ? { issuedAt: b0(c) } : {},
		...l ? { notBefore: b0(l) } : {},
		...u ? { requestId: u } : {},
		...p ? { resources: p } : {},
		...r ? { scheme: r } : {},
		...i ? { statement: i } : {}
	};
}
var S0 = /^(?:(?<scheme>[a-zA-Z][a-zA-Z0-9+\-.]*):\/\/)?(?<domain>[a-zA-Z0-9+-.]*(?::[0-9]{1,5})?) (?:wants you to sign in with your Ethereum account:\n)(?<address>0x[a-fA-F0-9]{40})\n\n(?:(?<statement>.*)\n\n)?/, C0 = /^(?:URI: (?<uri>.+))\n(?:Version: (?<version>.+))\n(?:Chain ID: (?<chainId>\d+))\n(?:Nonce: (?<nonce>[a-zA-Z0-9]+))\n(?:Issued At: (?<issuedAt>.+))(?:\nExpiration Time: (?<expirationTime>.+))?(?:\nNot Before: (?<notBefore>.+))?(?:\nRequest ID: (?<requestId>.*))?(?:\nResources:(?<resources>(?:\n- .+)*))?/m;
ei(), ld();
function w0(e) {
	let { address: t, domain: n, message: r, nonce: i, scheme: a, time: o = /* @__PURE__ */ new Date() } = e;
	if (n && r.domain !== n || i && r.nonce !== i || a && (r.scheme ?? "https") !== a || r.nonce !== void 0 && !T0.test(r.nonce) || r.version !== void 0 && r.version !== "1" || Number.isNaN(o.getTime()) || r.expirationTime && (Number.isNaN(r.expirationTime.getTime()) || o >= r.expirationTime) || r.notBefore && (Number.isNaN(r.notBefore.getTime()) || o < r.notBefore)) return !1;
	try {
		if (!r.address || !L(r.address, { strict: !1 }) || t && !cd(r.address, t)) return !1;
	} catch {
		return !1;
	}
	return !0;
}
var T0 = /^[a-zA-Z0-9]{8,}$/;
// node_modules/viem/_esm/actions/siwe/verifySiweMessage.js
async function E0(e, t) {
	let { address: n, domain: r, message: i, nonce: a, scheme: o, signature: s, time: c = /* @__PURE__ */ new Date(), ...l } = t, u = x0(i);
	if (!u.address || !w0({
		address: n,
		domain: r,
		message: u,
		nonce: a,
		scheme: o,
		time: c
	})) return !1;
	let d = mg(i);
	return n0(e, {
		address: u.address,
		hash: d,
		signature: s,
		...l
	});
}
ap(), ei(), ld(), Ui();
function D0(e, t) {
	return {
		amount: e,
		decimals: t,
		formatted: Y_(e, t)
	};
}
function O0(e, t) {
	let { decimals: n, token: r } = t, i = k0(e, r);
	if (i) return {
		address: i.address,
		decimals: n ?? i.decimals
	};
	if (L(r, { strict: !1 })) return {
		address: r,
		decimals: n ?? M0(e, r)
	};
	throw Error(`Token "${r}" is not a declared ERC-20 token on the client's \`tokens\` array (with an address for the client's chain), and is not a valid address.`);
}
function k0(e, t) {
	let n = e.tokens, r = e.chain?.id;
	if (!n || r === void 0) return;
	let i = j0(n, t);
	if (i) return A0(i, r);
	if (L(t, { strict: !1 })) for (let e of n) {
		let n = A0(e, r);
		if (n && cd(n.address, t)) return n;
	}
}
function A0(e, t) {
	if (e.addresses[t]) return e(t);
}
function j0(e, t) {
	let n = t.toLowerCase();
	for (let t of e) if (t.symbol?.toLowerCase() === n) return t;
}
function M0(e, t) {
	let n = e.tokens, r = e.chain?.id;
	if (n && r !== void 0) for (let e of n) {
		let n = A0(e, r);
		if (n && cd(n.address, t)) return n.decimals;
	}
}
async function N0(e, t) {
	let { address: n, decimals: r } = O0(e, t);
	return r === void 0 ? {
		address: n,
		decimals: await J(e, {
			abi: ip,
			address: n,
			functionName: "decimals"
		})
	} : {
		address: n,
		decimals: r
	};
}
function P0(e) {
	return {
		...e,
		data: Hi(e),
		to: e.address
	};
}
// node_modules/viem/_esm/actions/wallet/sendRawTransactionSync.js
Xa();
async function F0(e, { serializedTransaction: t, throwOnReceiptRevert: n, timeout: r }) {
	let i = await e.request({
		method: "eth_sendRawTransactionSync",
		params: r ? [t, r] : [t]
	}, { retryCount: 0 }), a = (e.chain?.formatters?.transactionReceipt?.format || Lm)(i);
	if (a.status === "reverted" && n) throw new Ja({ receipt: a });
	return a;
}
// node_modules/viem/_esm/actions/token/getAllowance.js
ap();
async function I0(e, t) {
	let { account: n, decimals: r, spender: i, token: a, ...o } = t, [s, { decimals: c }] = await Promise.all([J(e, {
		...o,
		...I0.call(e, {
			account: n,
			spender: i,
			token: a
		})
	}), N0(e, {
		decimals: r,
		token: a
	})]);
	return D0(s, c);
}
(function(e) {
	function t(e, t) {
		return P0({
			address: O0(e, t).address,
			abi: ip,
			functionName: "allowance",
			args: [t.account, t.spender]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(I0 ||= {}), ap();
async function L0(e, t) {
	let { account: n = e.account, decimals: r, token: i, ...a } = t;
	if (!n) throw new Nm();
	let o = R(n).address, [s, { decimals: c }] = await Promise.all([J(e, {
		...a,
		...L0.call(e, {
			account: o,
			token: i
		})
	}), N0(e, {
		decimals: r,
		token: i
	})]);
	return D0(s, c);
}
// node_modules/viem/_esm/actions/token/getMetadata.js
(function(e) {
	function t(e, t) {
		let n = t.account ?? e.account;
		if (!n) throw new Nm();
		let r = R(n).address;
		return P0({
			address: O0(e, t).address,
			abi: ip,
			functionName: "balanceOf",
			args: [r]
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(L0 ||= {}), ap();
async function R0(e, t) {
	let { token: n, ...r } = t, { address: i } = O0(e, { token: n }), a = k0(e, n), [o, s, c] = await Promise.all([
		a?.decimals ?? J(e, {
			...r,
			abi: ip,
			address: i,
			functionName: "decimals"
		}),
		a?.name ?? J(e, {
			...r,
			abi: ip,
			address: i,
			functionName: "name"
		}),
		a?.symbol ?? J(e, {
			...r,
			abi: ip,
			address: i,
			functionName: "symbol"
		})
	]);
	return {
		decimals: o,
		name: s,
		symbol: c
	};
}
// node_modules/viem/_esm/actions/token/getTotalSupply.js
ap();
async function z0(e, t) {
	let { decimals: n, token: r, ...i } = t, [a, { decimals: o }] = await Promise.all([J(e, {
		...i,
		...z0.call(e, { token: r })
	}), N0(e, {
		decimals: n,
		token: r
	})]);
	return D0(a, o);
}
// node_modules/viem/_esm/clients/decorators/public.js
(function(e) {
	function t(e, t) {
		return P0({
			address: O0(e, t).address,
			abi: ip,
			args: [],
			functionName: "totalSupply"
		});
	}
	Object.defineProperty(e, "call", {
		configurable: !0,
		enumerable: !0,
		value: t,
		writable: !0
	});
})(z0 ||= {}), mm();
function B0(e) {
	return {
		call: (t) => rm(e, t),
		createAccessList: (t) => Fh(e, t),
		createBlockFilter: () => Ih(e),
		createContractEventFilter: (t) => Li(e, t),
		createEventFilter: (t) => Lh(e, t),
		createPendingTransactionFilter: () => Rh(e),
		estimateContractGas: (t) => sd(e, t),
		estimateGas: (t) => od(e, t),
		getBalance: (t) => zh(e, t),
		getBlobBaseFee: () => Bh(e),
		getBlock: (t) => Tu(e, t),
		getBlockNumber: (t) => Dm(e, t),
		getBlockReceipts: (t) => Vh(e, t),
		getBlockTransactionCount: (t) => Hh(e, t),
		getBytecode: (t) => Uh(e, t),
		getChainId: () => td(e),
		getCode: (t) => Uh(e, t),
		getContractEvents: (t) => Od(e, t),
		getDelegation: (t) => Wh(e, t),
		getEip712Domain: (t) => Kh(e, t),
		getEnsAddress: (t) => eh(e, t),
		getEnsAvatar: (t) => Mh(e, t),
		getEnsName: (t) => Nh(e, t),
		getEnsResolver: (t) => Ph(e, t),
		getEnsText: (t) => jh(e, t),
		getFeeHistory: (t) => Yh(e, t),
		estimateFeesPerGas: (t) => Au(e, t),
		getFilterChanges: (t) => Om(e, t),
		getFilterLogs: (t) => Xh(e, t),
		getGasPrice: () => Eu(e),
		getLogs: (t) => Dd(e, t),
		getProof: (t) => Q_(e, t),
		estimateMaxPriorityFeePerGas: (t) => Du(e, t),
		fillTransaction: (t) => nd(e, t),
		getRawTransaction: (t) => $_(e, t),
		getStorageAt: (t) => e1(e, t),
		getStorageValues: (t) => t1(e, t),
		getTransaction: (t) => n1(e, t),
		getTransactionConfirmations: (t) => r1(e, t),
		getTransactionCount: (t) => Pu(e, t),
		getTransactionReceipt: (t) => i1(e, t),
		iterateLogs: (t) => Ed(e, t),
		multicall: (t) => a1(e, t),
		prepareTransactionRequest: (t) => ad(e, t),
		readContract: (t) => J(e, t),
		sendRawTransaction: (t) => Pm(e, t),
		sendRawTransactionSync: (t) => F0(e, t),
		simulate: (t) => s1(e, t),
		simulateBlocks: (t) => s1(e, t),
		simulateCalls: (t) => U1(e, t),
		simulateContract: (t) => hm(e, t),
		verifyHash: (t) => n0(e, t),
		verifyMessage: (t) => s0(e, t),
		verifySiweMessage: (t) => E0(e, t),
		verifyTypedData: (t) => c0(e, t),
		uninstallFilter: (t) => jm(e, t),
		waitForTransactionReceipt: (t) => d0(e, t),
		watchBlockHeaders: (t) => m0(e, t),
		watchBlocks: (t) => h0(e, t),
		watchBlockNumber: (t) => l0(e, t),
		watchContractEvent: (t) => Mm(e, t),
		watchEvent: (t) => g0(e, t),
		watchPendingTransactions: (t) => _0(e, t),
		token: V0(e)
	};
}
function V0(e) {
	return {
		getAllowance: qm(e, I0),
		getBalance: qm(e, L0),
		getMetadata: qm(e, R0),
		getTotalSupply: qm(e, z0)
	};
}
// node_modules/viem/_esm/clients/createPublicClient.js
function H0(e) {
	let { key: t = "public", name: n = "Public Client" } = e;
	return Hm({
		...e,
		key: t,
		name: n,
		type: "publicClient"
	}).extend(B0);
}
// node_modules/viem/_esm/clients/transports/createTransport.js
function U0({ key: e, methods: t, name: n, request: r, retryCount: i = 3, retryDelay: a = 150, timeout: o, type: s }, c) {
	let l = Vm();
	return {
		config: {
			key: e,
			methods: t,
			name: n,
			request: r,
			retryCount: i,
			retryDelay: a,
			timeout: o,
			type: s
		},
		request: eg(r, {
			methods: t,
			retryCount: i,
			retryDelay: a,
			uid: l
		}),
		value: c
	};
}
k(), eu(), Uo();
function W0(e, t = {}) {
	let { key: n = "fallback", name: r = "Fallback", rank: i = !1, shouldThrow: a = G0, retryCount: o, retryDelay: s } = t;
	return (({ chain: t, pollingInterval: c = 4e3, timeout: l, ...u }) => {
		let d = e, f = () => {}, p = U0({
			key: n,
			name: r,
			async request({ method: e, params: n }, r) {
				let i, o = async (s = 0) => {
					let c = d[s]({
						...u,
						chain: t,
						retryCount: 0,
						timeout: l
					});
					try {
						let t = await c.request({
							method: e,
							params: n
						}, r);
						return f({
							method: e,
							params: n,
							response: t,
							transport: c,
							status: "success"
						}), t;
					} catch (r) {
						if (f({
							error: r,
							method: e,
							params: n,
							transport: c,
							status: "error"
						}), a(r) || e === "eth_sendRawTransactionSync" && r instanceof O && r.walk((e) => e?.code === 4) || s === d.length - 1 || (i ??= d.slice(s + 1).some((n) => {
							let { include: r, exclude: i } = n({ chain: t }).config.methods || {};
							return r ? r.includes(e) : !i || !i.includes(e);
						}), !i)) throw r;
						return o(s + 1);
					}
				};
				return o();
			},
			retryCount: o,
			retryDelay: s,
			type: "fallback"
		}, {
			onResponse: (e) => f = e,
			transports: d.map((e) => e({
				chain: t,
				retryCount: 0
			}))
		});
		if (i) {
			let e = typeof i == "object" ? i : {};
			K0({
				chain: t,
				interval: e.interval ?? c,
				onTransports: (e) => d = e,
				ping: e.ping,
				sampleCount: e.sampleCount,
				timeout: e.timeout,
				transports: d,
				weights: e.weights
			});
		}
		return p;
	});
}
function G0(e) {
	return !!("code" in e && typeof e.code == "number" && (e.code === wo.code || e.code === Oo.code || e.code === Vo.code || Hl.nodeMessage.test(e.message) || e.code === 5e3));
}
function K0({ chain: e, interval: t = 4e3, onTransports: n, ping: r, sampleCount: i = 10, timeout: a = 1e3, transports: o, weights: s = {} }) {
	let { stability: c = .7, latency: l = .3 } = s, u = [], d = async () => {
		let s = await Promise.all(o.map(async (t) => {
			let n = t({
				chain: e,
				retryCount: 0,
				timeout: a
			}), i = Date.now(), o, s;
			try {
				await (r ? r({ transport: n }) : n.request({ method: "net_listening" })), s = 1;
			} catch {
				s = 0;
			} finally {
				o = Date.now();
			}
			return {
				latency: o - i,
				success: s
			};
		}));
		u.push(s), u.length > i && u.shift();
		let f = Math.max(...u.map((e) => Math.max(...e.map(({ latency: e }) => e))));
		n(o.map((e, t) => {
			let n = u.map((e) => e[t].latency), r = n.reduce((e, t) => e + t, 0) / n.length, i = f === 0 ? 1 : 1 - r / f, a = u.map((e) => e[t].success), o = a.reduce((e, t) => e + t, 0) / a.length;
			return o === 0 ? [0, t] : [l * i + c * o, t];
		}).sort((e, t) => t[0] - e[0]).map(([, e]) => o[e])), await bm(t), d();
	};
	d();
}
// node_modules/viem/_esm/errors/transport.js
k();
var q0 = class extends O {
	constructor() {
		super("No URL was provided to the Transport. Please provide a valid RPC URL to the Transport.", {
			docsPath: "/docs/clients/intro",
			name: "UrlRequiredError"
		});
	}
};
po(), Cp();
var J0 = 0, Y0 = /* @__PURE__ */ new WeakMap();
function X0(e) {
	if (!e) return "default";
	let t = Y0.get(e);
	if (t !== void 0) return t;
	let n = J0++;
	return Y0.set(e, n), n;
}
function Z0(e, t = {}) {
	let { batch: n, fetchFn: r, fetchOptions: i, key: a = "http", maxResponseBodySize: o, methods: s, name: c = "HTTP JSON-RPC", onFetchRequest: l, onFetchResponse: u, retryDelay: d, raw: f } = t, p = Vm();
	return ({ chain: m, retryCount: h, timeout: g }) => {
		let { batchSize: _ = 1e3, wait: v = 0 } = typeof n == "object" ? n : {}, y = t.retryCount ?? h, b = g ?? t.timeout ?? 1e4, x = e || m?.rpcUrls.default.http[0];
		if (!x) throw new q0();
		let S = cg(x, {
			fetchFn: r,
			fetchOptions: i,
			maxResponseBodySize: o,
			onRequest: l,
			onResponse: u,
			timeout: b
		});
		return U0({
			key: a,
			methods: s,
			name: c,
			async request({ method: e, params: t }, r) {
				let i = {
					method: e,
					params: t
				}, a = r?.signal ? { signal: r.signal } : void 0, { schedule: o } = bp({
					id: `${p}.${x}.${X0(r?.signal)}`,
					wait: v,
					shouldSplitBatch: (e) => e > _,
					fn: async (e) => {
						let t = e.map((e) => ({
							...e,
							id: ag.take()
						})), n = await S.request({
							body: t,
							fetchOptions: a
						}), r = new Map(t.map(({ id: e }) => [String(e), void 0])), i = [];
						for (let e of n) {
							let t = String(e.id);
							r.has(t) ? r.set(t, e) : i.push(e);
						}
						return t.map(({ id: e }) => r.get(String(e)) ?? i.shift() ?? {
							jsonrpc: "2.0",
							id: e,
							error: {
								code: -32603,
								message: "Missing response for request."
							}
						});
					}
				}), [{ error: s, result: c }] = await (async (e) => n ? o(e) : [await S.request({
					body: e,
					fetchOptions: a
				})])(i).catch((e) => {
					if (f && e instanceof uo) return [{
						error: e.cause,
						result: void 0
					}];
					throw e;
				});
				if (f) return {
					error: s,
					result: c
				};
				if (s) throw new uo({
					body: i,
					error: s,
					url: x
				});
				return c;
			},
			retryCount: y,
			retryDelay: d,
			timeout: b,
			type: "http"
		}, {
			fetchOptions: i,
			url: x
		});
	};
}
var Q0 = {
	schema: "gobha-networks/1",
	updated: "2026-12-02",
	note: "Public on-chain facts only. Addresses from Falcon1024 broadcast logs (DeployDeterministicStack, DeployTransactionPaymaster, DeployCointrolPaymentGateway), checked 2026-12-02. Never copy anything from .env files here.",
	deployer: {
		name: "Canonical CREATE2 proxy",
		address: "0x4e59b44847b379578588920cA78FbF26c0B4956C"
	},
	entryPoint: {
		name: "EntryPoint",
		version: "0.8.0",
		address: "0x4337084D9E255Ff0702461CF8895CE9E3b5Ff108"
	},
	stack: {
		comment: "Same address on every mainnet and testnet listed below.",
		Falcon512Verifier: "0xd1585226f24D041a9051a36446d0a703E232c12B",
		Falcon1024Verifier: "0x316614f65F77F33b5A58Eb5be716a7168c7e9337",
		ZKNOX_F1600Helper: "0x1Bc8F5cBaaFBFF9287b2A58A55f47D7e359B4708",
		ZKNOX_ShakeBatchHelper: "0x52c2688b9EAE8E19091faC7283Dad2743F955791",
		RecoverableImplementation: "0x44C1B673f8fbBEd3aBF274b9d4528A2084C5e2Fb",
		QuantumAccountFactory512: "0x34B2E6a4a553A0Af7B0A0cAa175b284C05C01Eb8",
		QuantumAccount512Implementation: "0x01965d383ABec38d7031B63b75d36879F9452731",
		QuantumAccountFactory1024: "0x96515989861cfb487d0d153696527F14b9C10E38",
		QuantumAccount1024Implementation: "0xc42D3B1C9df4F9B3F2BEf6d439e1BeDC44F2c082"
	},
	factoryLevels: {
		"0x34B2E6a4a553A0Af7B0A0cAa175b284C05C01Eb8": 512,
		"0x96515989861cfb487d0d153696527F14b9C10E38": 1024
	},
	verifierLevels: {
		"0xd1585226f24D041a9051a36446d0a703E232c12B": 512,
		"0x316614f65F77F33b5A58Eb5be716a7168c7e9337": 1024
	},
	chains: [
		{
			chainId: 1,
			name: "Ethereum",
			slug: "ethereum",
			native: "ETH",
			testnet: !1,
			explorer: "https://etherscan.io",
			rpc: ["https://ethereum-rpc.publicnode.com", "https://1rpc.io/eth"],
			transactionPaymasters: ["0x576f5ad6950f61d147b0aae401a365fea24394ea", "0xa8a01d1dedc09409fb1e56ef2169b7c0c3efa51b"],
			paymentGateway: "0x2c6b0d31b7157d8fd8f5c8eac17d467e4f8cb59f",
			sponsoredCap: {
				512: "0.0015 ETH",
				1024: "0.003 ETH",
				source: "Terms and Conditions, cointrol.co"
			},
			tokens: [
				{
					symbol: "USDC",
					address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
					decimals: 6
				},
				{
					symbol: "USDT",
					address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
					decimals: 6
				},
				{
					symbol: "DAI",
					address: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
					decimals: 18
				},
				{
					symbol: "WETH",
					address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
					decimals: 18
				}
			],
			paymasterLevels: {
				"0x576f5ad6950f61d147b0aae401a365fea24394ea": 512,
				"0xa8a01d1dedc09409fb1e56ef2169b7c0c3efa51b": 1024
			}
		},
		{
			chainId: 8453,
			name: "Base",
			slug: "base",
			native: "ETH",
			testnet: !1,
			explorer: "https://basescan.org",
			rpc: ["https://base-rpc.publicnode.com", "https://1rpc.io/base"],
			transactionPaymasters: ["0x906a6bdee5e558398375e341349cfe390142c1a0", "0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2"],
			paymentGateway: null,
			sponsoredCap: {
				512: "0.00005 ETH",
				1024: "0.0001 ETH",
				source: "Terms and Conditions, cointrol.co"
			},
			tokens: [{
				symbol: "USDC",
				address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
				decimals: 6
			}, {
				symbol: "WETH",
				address: "0x4200000000000000000000000000000000000006",
				decimals: 18
			}],
			paymasterLevels: {
				"0x906a6bdee5e558398375e341349cfe390142c1a0": 512,
				"0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2": 1024
			}
		},
		{
			chainId: 42161,
			name: "Arbitrum",
			slug: "arbitrum",
			native: "ETH",
			testnet: !1,
			explorer: "https://arbiscan.io",
			rpc: ["https://arbitrum-one-rpc.publicnode.com", "https://1rpc.io/arb"],
			transactionPaymasters: ["0x906a6bdee5e558398375e341349cfe390142c1a0", "0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2"],
			paymentGateway: null,
			sponsoredCap: {
				512: "0.00025 ETH",
				1024: "0.0005 ETH",
				source: "Terms and Conditions, cointrol.co"
			},
			tokens: [
				{
					symbol: "USDC",
					address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
					decimals: 6
				},
				{
					symbol: "USDT",
					onchainSymbol: "USD₮0",
					address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
					decimals: 6
				},
				{
					symbol: "WETH",
					address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1",
					decimals: 18
				}
			],
			paymasterLevels: {
				"0x906a6bdee5e558398375e341349cfe390142c1a0": 512,
				"0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2": 1024
			}
		},
		{
			chainId: 137,
			name: "Polygon",
			slug: "polygon",
			native: "POL",
			testnet: !1,
			explorer: "https://polygonscan.com",
			rpc: ["https://polygon-bor-rpc.publicnode.com", "https://1rpc.io/matic"],
			transactionPaymasters: ["0x906a6bdee5e558398375e341349cfe390142c1a0", "0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2"],
			paymentGateway: null,
			sponsoredCap: {
				512: "1 POL",
				1024: "2 POL",
				source: "Terms and Conditions, cointrol.co"
			},
			tokens: [{
				symbol: "USDC",
				address: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
				decimals: 6
			}, {
				symbol: "USDT",
				address: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
				decimals: 6
			}],
			paymasterLevels: {
				"0x906a6bdee5e558398375e341349cfe390142c1a0": 512,
				"0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2": 1024
			}
		},
		{
			chainId: 56,
			name: "BNB Smart Chain",
			slug: "bnb-smart-chain",
			native: "BNB",
			testnet: !1,
			explorer: "https://bscscan.com",
			rpc: ["https://bsc-rpc.publicnode.com", "https://1rpc.io/bnb"],
			transactionPaymasters: ["0x906a6bdee5e558398375e341349cfe390142c1a0", "0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2"],
			paymentGateway: null,
			sponsoredCap: {
				512: "0.0005 BNB",
				1024: "0.001 BNB",
				source: "Terms and Conditions, cointrol.co"
			},
			tokens: [{
				symbol: "USDC",
				address: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",
				decimals: 18
			}, {
				symbol: "USDT",
				address: "0x55d398326f99059fF775485246999027B3197955",
				decimals: 18
			}],
			paymasterLevels: {
				"0x906a6bdee5e558398375e341349cfe390142c1a0": 512,
				"0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2": 1024
			}
		},
		{
			chainId: 43114,
			name: "Avalanche",
			slug: "avalanche",
			native: "AVAX",
			testnet: !1,
			explorer: "https://snowtrace.io",
			rpc: ["https://avalanche-c-chain-rpc.publicnode.com", "https://1rpc.io/avax/c"],
			transactionPaymasters: ["0x906a6bdee5e558398375e341349cfe390142c1a0", "0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2"],
			paymentGateway: null,
			sponsoredCap: {
				512: "0.03 AVAX",
				1024: "0.06 AVAX",
				source: "Terms and Conditions, cointrol.co"
			},
			tokens: [{
				symbol: "USDC",
				address: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
				decimals: 6
			}, {
				symbol: "USDT",
				address: "0x9702230A8Ea53601f5cD2dc00fDBc13d4dF4A8c7",
				decimals: 6
			}],
			paymasterLevels: {
				"0x906a6bdee5e558398375e341349cfe390142c1a0": 512,
				"0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2": 1024
			}
		},
		{
			chainId: 144e4,
			name: "XRPL EVM Sidechain",
			slug: "xrpl-evm",
			native: "XRP",
			testnet: !1,
			explorer: "https://explorer.xrplevm.org",
			rpc: ["https://rpc.xrplevm.org"],
			transactionPaymasters: ["0x906a6bdee5e558398375e341349cfe390142c1a0", "0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2"],
			paymentGateway: null,
			sponsoredCap: {
				512: "0.035 XRP",
				1024: "0.07 XRP",
				source: "Terms and Conditions, cointrol.co"
			},
			tokens: [],
			paymasterLevels: {
				"0x906a6bdee5e558398375e341349cfe390142c1a0": 512,
				"0xd89bde5c923f7282e16c0132dd7f87b7f837b9b2": 1024
			}
		},
		{
			chainId: 0xaa36a7,
			name: "Ethereum Sepolia",
			slug: "sepolia",
			native: "ETH",
			testnet: !0,
			mainnet: 1,
			explorer: "https://sepolia.etherscan.io",
			rpc: ["https://ethereum-sepolia-rpc.publicnode.com"],
			transactionPaymasters: [],
			tokens: []
		},
		{
			chainId: 84532,
			name: "Base Sepolia",
			slug: "base-sepolia",
			native: "ETH",
			testnet: !0,
			mainnet: 8453,
			explorer: "https://sepolia.basescan.org",
			rpc: ["https://base-sepolia-rpc.publicnode.com"],
			transactionPaymasters: [],
			tokens: []
		},
		{
			chainId: 421614,
			name: "Arbitrum Sepolia",
			slug: "arbitrum-sepolia",
			native: "ETH",
			testnet: !0,
			mainnet: 42161,
			explorer: "https://sepolia.arbiscan.io",
			rpc: ["https://arbitrum-sepolia-rpc.publicnode.com"],
			transactionPaymasters: [],
			tokens: []
		},
		{
			chainId: 80002,
			name: "Polygon Amoy",
			slug: "polygon-amoy",
			native: "POL",
			testnet: !0,
			mainnet: 137,
			explorer: "https://amoy.polygonscan.com",
			rpc: ["https://polygon-amoy-bor-rpc.publicnode.com"],
			transactionPaymasters: [],
			tokens: []
		},
		{
			chainId: 97,
			name: "BNB Smart Chain Testnet",
			slug: "bnb-testnet",
			native: "BNB",
			testnet: !0,
			mainnet: 56,
			explorer: "https://testnet.bscscan.com",
			rpc: ["https://bsc-testnet-rpc.publicnode.com"],
			transactionPaymasters: [],
			tokens: []
		},
		{
			chainId: 43113,
			name: "Avalanche Fuji",
			slug: "avalanche-fuji",
			native: "AVAX",
			testnet: !0,
			mainnet: 43114,
			explorer: "https://testnet.snowtrace.io",
			rpc: ["https://avalanche-fuji-c-chain-rpc.publicnode.com"],
			transactionPaymasters: [],
			tokens: []
		},
		{
			chainId: 1449e3,
			name: "XRPL EVM Sidechain Testnet",
			slug: "xrpl-evm-testnet",
			native: "XRP",
			testnet: !0,
			mainnet: 144e4,
			explorer: "https://explorer.testnet.xrplevm.org",
			rpc: ["https://rpc.testnet.xrplevm.org"],
			transactionPaymasters: [],
			tokens: []
		}
	],
	unsupportedChains: [
		{
			chainId: 10,
			name: "Optimism"
		},
		{
			chainId: 324,
			name: "zkSync Era"
		},
		{
			chainId: 59144,
			name: "Linea"
		},
		{
			chainId: 534352,
			name: "Scroll"
		},
		{
			chainId: 100,
			name: "Gnosis"
		},
		{
			chainId: 250,
			name: "Fantom"
		},
		{
			chainId: 25,
			name: "Cronos"
		}
	],
	paymasterNote: "Ethereum's Transaction Paymasters are older deployments, so their addresses differ. The other six networks' paymasters were deployed together from the same deployer nonces, so each level has the same address on all six."
}, Y = {
	name: "Gobha Wallet",
	siteUrl: "https://www.gobhawallet.com",
	canonicalDescription: "Gobha Wallet is a self-custody cryptocurrency wallet from Cointrol Limited that signs transactions with Falcon post-quantum digital signatures. It uses ERC-4337 account abstraction to hold assets and send transactions on Ethereum, Base, Arbitrum, Polygon, BNB Smart Chain, Avalanche and XRPL EVM Sidechain, with the same account address on each. Available for iPhone, iPad and Android, Gobha lets individuals and small businesses send and receive cryptocurrencies, including stablecoins, without handing control of their signing keys to anyone.",
	tagline: "Self-custody crypto wallet with post-quantum signatures, from Cointrol Limited.",
	company: {
		name: "Cointrol Limited",
		number: "16569773",
		jurisdiction: "England and Wales",
		registeredOffice: "21 Tressillian Crescent, London, SE4 1QJ",
		url: "https://cointrol.co"
	},
	contact: {
		email: "info@cointrol.co.uk",
		contactEndpoint: "https://ai.gobhawallet.com/contact"
	},
	assistant: {
		gateway: "https://ai.gobhawallet.com/v1",
		status: "https://ai.gobhawallet.com/v1/status"
	},
	stores: {
		googlePlay: {
			id: "co.cointrol.wallet",
			url: "https://play.google.com/store/apps/details?id=co.cointrol.wallet"
		},
		appStore: {
			id: "6807871774",
			url: "https://apps.apple.com/app/gobha-wallet/id6807871774"
		},
		webApp: null,
		minIos: "16.4",
		minAndroid: "7.0",
		desktopApproved: !1
	},
	legal: {
		terms: "https://cointrol.co/terms-and-conditions",
		privacy: "https://cointrol.co/privacy-policy",
		risk: "https://cointrol.co/risk-disclosure-statement",
		nonCustodial: "https://cointrol.co/non-custodial-disclosure",
		urlsChecked: "2026-12-02"
	},
	whiteLabel: {
		url: null,
		live: !1
	},
	social: [
		{
			name: "Discord",
			url: "https://discord.gg/mDjQTDDWfb",
			sameAs: !1
		},
		{
			name: "Facebook",
			url: "https://www.facebook.com/people/Cointrol-Limited/61579143162576/",
			sameAs: !0
		},
		{
			name: "Substack",
			url: "https://paulangusbark.substack.com/",
			sameAs: !1,
			personal: !0
		},
		{
			name: "Medium",
			url: "https://medium.com/@paulangusbark",
			sameAs: !1,
			personal: !0
		},
		{
			name: "X",
			url: "https://x.com/cointrol_ltd",
			sameAs: !0
		},
		{
			name: "LinkedIn",
			url: "https://www.linkedin.com/company/cointrol-limited/",
			sameAs: !0
		},
		{
			name: "GitHub",
			url: "https://github.com/Cointrol-Limited",
			sameAs: !0
		},
		{
			name: "YouTube",
			url: "https://www.youtube.com/@CointrolLimited",
			sameAs: !0
		}
	],
	recovery: {
		maxRecoveryContracts: 10,
		windowHours: 4
	},
	falcon: {
		512: {
			nistLevel: 1,
			publicKeyBytes: 897
		},
		1024: {
			nistLevel: 5,
			publicKeyBytes: 1793
		}
	},
	paymasterSizes: [
		{
			name: "Family",
			accounts: 5
		},
		{
			name: "Large Family",
			accounts: 10
		},
		{
			name: "Extended Family",
			accounts: 25
		}
	],
	businessPaymasterSizes: [
		{
			name: "Team",
			accounts: 5
		},
		{
			name: "Large Team",
			accounts: 10
		},
		{
			name: "Extended Team",
			accounts: 25
		}
	],
	enterprisePaymasterSizes: [
		{
			name: "Community",
			accounts: 100
		},
		{
			name: "Large Community",
			accounts: 1e3
		},
		{
			name: "Enterprise",
			accounts: null
		}
	],
	paymastersOnSale: !1,
	payments: {
		methods: [
			"card",
			"bank transfer",
			"crypto"
		],
		refunds: "Paid by card and not used yet? You can refund it yourself from the Purchase page in the app. For bank transfer or crypto payments, contact support. Once a purchase has been used to create an account, it can't be refunded: the account exists on the blockchain and can't be undone."
	}
}, $0 = {
	fetched: "2026-12-02",
	currency: "GBP",
	source: "https://pmg.prd.cointrol.co/paymentgateway/pmg/products",
	contract: {
		chainId: 1,
		address: "0x2c6b0d31b7157d8fd8f5c8eac17d467e4f8cb59f",
		function: "getProductList()"
	},
	problems: [],
	items: [
		{
			id: 1,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-512)",
			description: "Falcon-512 quantum account — user pays own gas",
			chainId: 1,
			falconLevel: 512,
			accountType: "self-serve",
			credits: null,
			gbp: "100.00",
			onChainGbp: "100.00",
			onChainUsd: "$132.00",
			onChainEth: "0.049"
		},
		{
			id: 2,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-1024)",
			description: "Falcon-1024 quantum account — user pays own gas",
			chainId: 1,
			falconLevel: 1024,
			accountType: "self-serve",
			credits: null,
			gbp: "200.00",
			onChainGbp: "200.00",
			onChainUsd: "$264.00",
			onChainEth: "0.098"
		},
		{
			id: 3,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 10 sponsored transaction credits",
			chainId: 1,
			falconLevel: 512,
			accountType: "transaction",
			credits: 10,
			gbp: "25.00",
			onChainGbp: "25.00",
			onChainUsd: "$33.00",
			onChainEth: "0.01225"
		},
		{
			id: 4,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 10 sponsored transaction credits",
			chainId: 1,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 10,
			gbp: "50.00",
			onChainGbp: "50.00",
			onChainUsd: "$66.00",
			onChainEth: "0.0245"
		},
		{
			id: 5,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 25 sponsored transaction credits",
			chainId: 1,
			falconLevel: 512,
			accountType: "transaction",
			credits: 25,
			gbp: "55.00",
			onChainGbp: "55.00",
			onChainUsd: "$72.60",
			onChainEth: "0.02695"
		},
		{
			id: 6,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 25 sponsored transaction credits",
			chainId: 1,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 25,
			gbp: "110.00",
			onChainGbp: "110.00",
			onChainUsd: "$145.20",
			onChainEth: "0.0539"
		},
		{
			id: 11,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-512)",
			description: "Top-up 10 transaction credits to an existing Falcon-512 account",
			chainId: 1,
			falconLevel: 512,
			accountType: null,
			credits: 10,
			gbp: "20.00",
			onChainGbp: "20.00",
			onChainUsd: "$26.40",
			onChainEth: "0.0098"
		},
		{
			id: 12,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-1024)",
			description: "Top-up 10 transaction credits to an existing Falcon-1024 account",
			chainId: 1,
			falconLevel: 1024,
			accountType: null,
			credits: 10,
			gbp: "40.00",
			onChainGbp: "40.00",
			onChainUsd: "$52.80",
			onChainEth: "0.0196"
		},
		{
			id: 13,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-512)",
			description: "Top-up 25 transaction credits to an existing Falcon-512 account",
			chainId: 1,
			falconLevel: 512,
			accountType: null,
			credits: 25,
			gbp: "50.00",
			onChainGbp: "50.00",
			onChainUsd: "$66.00",
			onChainEth: "0.0245"
		},
		{
			id: 14,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-1024)",
			description: "Top-up 25 transaction credits to an existing Falcon-1024 account",
			chainId: 1,
			falconLevel: 1024,
			accountType: null,
			credits: 25,
			gbp: "100.00",
			onChainGbp: "100.00",
			onChainUsd: "$132.00",
			onChainEth: "0.049"
		},
		{
			id: 15,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-512)",
			description: "Convert a Falcon-512 transaction or subscription account to self-serve",
			chainId: 1,
			falconLevel: 512,
			accountType: "upgrade",
			credits: null,
			gbp: "90.00",
			onChainGbp: "90.00",
			onChainUsd: "$118.80",
			onChainEth: "0.0441"
		},
		{
			id: 16,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-1024)",
			description: "Convert a Falcon-1024 transaction or subscription account to self-serve",
			chainId: 1,
			falconLevel: 1024,
			accountType: "upgrade",
			credits: null,
			gbp: "180.00",
			onChainGbp: "180.00",
			onChainUsd: "$237.60",
			onChainEth: "0.0882"
		},
		{
			id: 17,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 5 sponsored transaction credits",
			chainId: 1,
			falconLevel: 512,
			accountType: "transaction",
			credits: 5,
			gbp: "15.00",
			onChainGbp: "15.00",
			onChainUsd: "$19.80",
			onChainEth: "0.00735"
		},
		{
			id: 18,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 5 sponsored transaction credits",
			chainId: 1,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 5,
			gbp: "30.00",
			onChainGbp: "30.00",
			onChainUsd: "$39.60",
			onChainEth: "0.0147"
		},
		{
			id: 19,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-512)",
			description: "Top-up 5 transaction credits to an existing Falcon-512 account",
			chainId: 1,
			falconLevel: 512,
			accountType: null,
			credits: 5,
			gbp: "10.00",
			onChainGbp: "10.00",
			onChainUsd: "$13.20",
			onChainEth: "0.0049"
		},
		{
			id: 20,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-1024)",
			description: "Top-up 5 transaction credits to an existing Falcon-1024 account",
			chainId: 1,
			falconLevel: 1024,
			accountType: null,
			credits: 5,
			gbp: "20.00",
			onChainGbp: "20.00",
			onChainUsd: "$26.40",
			onChainEth: "0.0098"
		},
		{
			id: 101,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-512)",
			description: "Falcon-512 quantum account — user pays own gas",
			chainId: 137,
			falconLevel: 512,
			accountType: "self-serve",
			credits: null,
			gbp: "5.00",
			onChainGbp: "5.00",
			onChainUsd: "$6.65",
			onChainEth: "0.00275"
		},
		{
			id: 102,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-1024)",
			description: "Falcon-1024 quantum account — user pays own gas",
			chainId: 137,
			falconLevel: 1024,
			accountType: "self-serve",
			credits: null,
			gbp: "10.00",
			onChainGbp: "10.00",
			onChainUsd: "$13.30",
			onChainEth: "0.0055"
		},
		{
			id: 103,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 10 sponsored transaction credits",
			chainId: 137,
			falconLevel: 512,
			accountType: "transaction",
			credits: 10,
			gbp: "1.25",
			onChainGbp: "1.25",
			onChainUsd: "$1.65",
			onChainEth: "0.0006875"
		},
		{
			id: 104,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 10 sponsored transaction credits",
			chainId: 137,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 10,
			gbp: "2.50",
			onChainGbp: "2.50",
			onChainUsd: "$3.30",
			onChainEth: "0.001375"
		},
		{
			id: 105,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 25 sponsored transaction credits",
			chainId: 137,
			falconLevel: 512,
			accountType: "transaction",
			credits: 25,
			gbp: "2.75",
			onChainGbp: "2.75",
			onChainUsd: "$3.65",
			onChainEth: "0.0015125"
		},
		{
			id: 106,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 25 sponsored transaction credits",
			chainId: 137,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 25,
			gbp: "5.50",
			onChainGbp: "5.50",
			onChainUsd: "$7.30",
			onChainEth: "0.003025"
		},
		{
			id: 111,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-512)",
			description: "Top-up 10 transaction credits to an existing Falcon-512 account",
			chainId: 137,
			falconLevel: 512,
			accountType: null,
			credits: 10,
			gbp: "1.00",
			onChainGbp: "1.00",
			onChainUsd: "$1.32",
			onChainEth: "0.00055"
		},
		{
			id: 112,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-1024)",
			description: "Top-up 10 transaction credits to an existing Falcon-1024 account",
			chainId: 137,
			falconLevel: 1024,
			accountType: null,
			credits: 10,
			gbp: "2.00",
			onChainGbp: "2.00",
			onChainUsd: "$2.64",
			onChainEth: "0.0011"
		},
		{
			id: 113,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-512)",
			description: "Top-up 25 transaction credits to an existing Falcon-512 account",
			chainId: 137,
			falconLevel: 512,
			accountType: null,
			credits: 25,
			gbp: "2.50",
			onChainGbp: "2.50",
			onChainUsd: "$3.30",
			onChainEth: "0.001375"
		},
		{
			id: 114,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-1024)",
			description: "Top-up 25 transaction credits to an existing Falcon-1024 account",
			chainId: 137,
			falconLevel: 1024,
			accountType: null,
			credits: 25,
			gbp: "5.00",
			onChainGbp: "5.00",
			onChainUsd: "$6.60",
			onChainEth: "0.00275"
		},
		{
			id: 115,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-512)",
			description: "Convert a Falcon-512 transaction or subscription account to self-serve",
			chainId: 137,
			falconLevel: 512,
			accountType: "upgrade",
			credits: null,
			gbp: "4.50",
			onChainGbp: "4.50",
			onChainUsd: "$5.99",
			onChainEth: "0.002475"
		},
		{
			id: 116,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-1024)",
			description: "Convert a Falcon-1024 transaction or subscription account to self-serve",
			chainId: 137,
			falconLevel: 1024,
			accountType: "upgrade",
			credits: null,
			gbp: "9.00",
			onChainGbp: "9.00",
			onChainUsd: "$11.97",
			onChainEth: "0.00495"
		},
		{
			id: 117,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 5 sponsored transaction credits",
			chainId: 137,
			falconLevel: 512,
			accountType: "transaction",
			credits: 5,
			gbp: "0.75",
			onChainGbp: "0.75",
			onChainUsd: "$1.00",
			onChainEth: "0.0004125"
		},
		{
			id: 118,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 5 sponsored transaction credits",
			chainId: 137,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 5,
			gbp: "1.50",
			onChainGbp: "1.50",
			onChainUsd: "$2.00",
			onChainEth: "0.000825"
		},
		{
			id: 119,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-512)",
			description: "Top-up 5 transaction credits to an existing Falcon-512 account",
			chainId: 137,
			falconLevel: 512,
			accountType: null,
			credits: 5,
			gbp: "0.50",
			onChainGbp: "0.50",
			onChainUsd: "$0.66",
			onChainEth: "0.000275"
		},
		{
			id: 120,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-1024)",
			description: "Top-up 5 transaction credits to an existing Falcon-1024 account",
			chainId: 137,
			falconLevel: 1024,
			accountType: null,
			credits: 5,
			gbp: "1.00",
			onChainGbp: "1.00",
			onChainUsd: "$1.32",
			onChainEth: "0.00055"
		},
		{
			id: 201,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-512)",
			description: "Falcon-512 quantum account — user pays own gas",
			chainId: 56,
			falconLevel: 512,
			accountType: "self-serve",
			credits: null,
			gbp: "25.00",
			onChainGbp: "25.00",
			onChainUsd: "$33.25",
			onChainEth: "0.01375"
		},
		{
			id: 202,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-1024)",
			description: "Falcon-1024 quantum account — user pays own gas",
			chainId: 56,
			falconLevel: 1024,
			accountType: "self-serve",
			credits: null,
			gbp: "50.00",
			onChainGbp: "50.00",
			onChainUsd: "$66.50",
			onChainEth: "0.0275"
		},
		{
			id: 203,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 10 sponsored transaction credits",
			chainId: 56,
			falconLevel: 512,
			accountType: "transaction",
			credits: 10,
			gbp: "5.00",
			onChainGbp: "5.00",
			onChainUsd: "$6.65",
			onChainEth: "0.00275"
		},
		{
			id: 204,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 10 sponsored transaction credits",
			chainId: 56,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 10,
			gbp: "10.00",
			onChainGbp: "10.00",
			onChainUsd: "$13.30",
			onChainEth: "0.0055"
		},
		{
			id: 205,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 25 sponsored transaction credits",
			chainId: 56,
			falconLevel: 512,
			accountType: "transaction",
			credits: 25,
			gbp: "11.00",
			onChainGbp: "11.00",
			onChainUsd: "$14.65",
			onChainEth: "0.00605"
		},
		{
			id: 206,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 25 sponsored transaction credits",
			chainId: 56,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 25,
			gbp: "22.00",
			onChainGbp: "22.00",
			onChainUsd: "$29.25",
			onChainEth: "0.0121"
		},
		{
			id: 211,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-512)",
			description: "Top-up 10 transaction credits to an existing Falcon-512 account",
			chainId: 56,
			falconLevel: 512,
			accountType: null,
			credits: 10,
			gbp: "4.00",
			onChainGbp: "4.00",
			onChainUsd: "$5.30",
			onChainEth: "0.0022"
		},
		{
			id: 212,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-1024)",
			description: "Top-up 10 transaction credits to an existing Falcon-1024 account",
			chainId: 56,
			falconLevel: 1024,
			accountType: null,
			credits: 10,
			gbp: "8.00",
			onChainGbp: "8.00",
			onChainUsd: "$10.60",
			onChainEth: "0.0044"
		},
		{
			id: 213,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-512)",
			description: "Top-up 25 transaction credits to an existing Falcon-512 account",
			chainId: 56,
			falconLevel: 512,
			accountType: null,
			credits: 25,
			gbp: "10.00",
			onChainGbp: "10.00",
			onChainUsd: "$13.30",
			onChainEth: "0.0055"
		},
		{
			id: 214,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-1024)",
			description: "Top-up 25 transaction credits to an existing Falcon-1024 account",
			chainId: 56,
			falconLevel: 1024,
			accountType: null,
			credits: 25,
			gbp: "20.00",
			onChainGbp: "20.00",
			onChainUsd: "$26.60",
			onChainEth: "0.011"
		},
		{
			id: 215,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-512)",
			description: "Convert a Falcon-512 transaction or subscription account to self-serve",
			chainId: 56,
			falconLevel: 512,
			accountType: "upgrade",
			credits: null,
			gbp: "22.50",
			onChainGbp: "22.50",
			onChainUsd: "$29.95",
			onChainEth: "0.012375"
		},
		{
			id: 216,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-1024)",
			description: "Convert a Falcon-1024 transaction or subscription account to self-serve",
			chainId: 56,
			falconLevel: 1024,
			accountType: "upgrade",
			credits: null,
			gbp: "45.00",
			onChainGbp: "45.00",
			onChainUsd: "$59.85",
			onChainEth: "0.02475"
		},
		{
			id: 217,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 5 sponsored transaction credits",
			chainId: 56,
			falconLevel: 512,
			accountType: "transaction",
			credits: 5,
			gbp: "3.00",
			onChainGbp: "3.00",
			onChainUsd: "$3.99",
			onChainEth: "0.00165"
		},
		{
			id: 218,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 5 sponsored transaction credits",
			chainId: 56,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 5,
			gbp: "6.00",
			onChainGbp: "6.00",
			onChainUsd: "$7.98",
			onChainEth: "0.0033"
		},
		{
			id: 219,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-512)",
			description: "Top-up 5 transaction credits to an existing Falcon-512 account",
			chainId: 56,
			falconLevel: 512,
			accountType: null,
			credits: 5,
			gbp: "2.00",
			onChainGbp: "2.00",
			onChainUsd: "$2.65",
			onChainEth: "0.0011"
		},
		{
			id: 220,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-1024)",
			description: "Top-up 5 transaction credits to an existing Falcon-1024 account",
			chainId: 56,
			falconLevel: 1024,
			accountType: null,
			credits: 5,
			gbp: "4.00",
			onChainGbp: "4.00",
			onChainUsd: "$5.30",
			onChainEth: "0.0022"
		},
		{
			id: 301,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-512)",
			description: "Falcon-512 quantum account — user pays own gas",
			chainId: 8453,
			falconLevel: 512,
			accountType: "self-serve",
			credits: null,
			gbp: "5.00",
			onChainGbp: "5.00",
			onChainUsd: "$6.65",
			onChainEth: "0.00275"
		},
		{
			id: 302,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-1024)",
			description: "Falcon-1024 quantum account — user pays own gas",
			chainId: 8453,
			falconLevel: 1024,
			accountType: "self-serve",
			credits: null,
			gbp: "10.00",
			onChainGbp: "10.00",
			onChainUsd: "$13.30",
			onChainEth: "0.0055"
		},
		{
			id: 303,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 10 sponsored transaction credits",
			chainId: 8453,
			falconLevel: 512,
			accountType: "transaction",
			credits: 10,
			gbp: "1.25",
			onChainGbp: "1.25",
			onChainUsd: "$1.65",
			onChainEth: "0.0006875"
		},
		{
			id: 304,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 10 sponsored transaction credits",
			chainId: 8453,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 10,
			gbp: "2.50",
			onChainGbp: "2.50",
			onChainUsd: "$3.30",
			onChainEth: "0.001375"
		},
		{
			id: 305,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 25 sponsored transaction credits",
			chainId: 8453,
			falconLevel: 512,
			accountType: "transaction",
			credits: 25,
			gbp: "2.75",
			onChainGbp: "2.75",
			onChainUsd: "$3.67",
			onChainEth: "0.0015125"
		},
		{
			id: 306,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 25 sponsored transaction credits",
			chainId: 8453,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 25,
			gbp: "5.50",
			onChainGbp: "5.50",
			onChainUsd: "$7.32",
			onChainEth: "0.003025"
		},
		{
			id: 311,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-512)",
			description: "Top-up 10 transaction credits to an existing Falcon-512 account",
			chainId: 8453,
			falconLevel: 512,
			accountType: null,
			credits: 10,
			gbp: "1.00",
			onChainGbp: "1.00",
			onChainUsd: "$1.32",
			onChainEth: "0.00055"
		},
		{
			id: 312,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-1024)",
			description: "Top-up 10 transaction credits to an existing Falcon-1024 account",
			chainId: 8453,
			falconLevel: 1024,
			accountType: null,
			credits: 10,
			gbp: "2.00",
			onChainGbp: "2.00",
			onChainUsd: "$2.64",
			onChainEth: "0.0011"
		},
		{
			id: 313,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-512)",
			description: "Top-up 25 transaction credits to an existing Falcon-512 account",
			chainId: 8453,
			falconLevel: 512,
			accountType: null,
			credits: 25,
			gbp: "2.50",
			onChainGbp: "2.50",
			onChainUsd: "$3.33",
			onChainEth: "0.001375"
		},
		{
			id: 314,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-1024)",
			description: "Top-up 25 transaction credits to an existing Falcon-1024 account",
			chainId: 8453,
			falconLevel: 1024,
			accountType: null,
			credits: 25,
			gbp: "5.00",
			onChainGbp: "5.00",
			onChainUsd: "$6.65",
			onChainEth: "0.00275"
		},
		{
			id: 315,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-512)",
			description: "Convert a Falcon-512 transaction or subscription account to self-serve",
			chainId: 8453,
			falconLevel: 512,
			accountType: "upgrade",
			credits: null,
			gbp: "4.50",
			onChainGbp: "4.50",
			onChainUsd: "$5.99",
			onChainEth: "0.002475"
		},
		{
			id: 316,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-1024)",
			description: "Convert a Falcon-1024 transaction or subscription account to self-serve",
			chainId: 8453,
			falconLevel: 1024,
			accountType: "upgrade",
			credits: null,
			gbp: "9.00",
			onChainGbp: "9.00",
			onChainUsd: "$11.97",
			onChainEth: "0.00495"
		},
		{
			id: 317,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 5 sponsored transaction credits",
			chainId: 8453,
			falconLevel: 512,
			accountType: "transaction",
			credits: 5,
			gbp: "0.75",
			onChainGbp: "0.75",
			onChainUsd: "$1.00",
			onChainEth: "0.0004125"
		},
		{
			id: 318,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 5 sponsored transaction credits",
			chainId: 8453,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 5,
			gbp: "1.50",
			onChainGbp: "1.50",
			onChainUsd: "$2.00",
			onChainEth: "0.000825"
		},
		{
			id: 319,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-512)",
			description: "Top-up 5 transaction credits to an existing Falcon-512 account",
			chainId: 8453,
			falconLevel: 512,
			accountType: null,
			credits: 5,
			gbp: "0.50",
			onChainGbp: "0.50",
			onChainUsd: "$0.67",
			onChainEth: "0.000275"
		},
		{
			id: 320,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-1024)",
			description: "Top-up 5 transaction credits to an existing Falcon-1024 account",
			chainId: 8453,
			falconLevel: 1024,
			accountType: null,
			credits: 5,
			gbp: "1.00",
			onChainGbp: "1.00",
			onChainUsd: "$1.33",
			onChainEth: "0.00055"
		},
		{
			id: 401,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-512)",
			description: "Falcon-512 quantum account — user pays own gas",
			chainId: 42161,
			falconLevel: 512,
			accountType: "self-serve",
			credits: null,
			gbp: "10.00",
			onChainGbp: "10.00",
			onChainUsd: "$13.30",
			onChainEth: "0.0055"
		},
		{
			id: 402,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-1024)",
			description: "Falcon-1024 quantum account — user pays own gas",
			chainId: 42161,
			falconLevel: 1024,
			accountType: "self-serve",
			credits: null,
			gbp: "20.00",
			onChainGbp: "20.00",
			onChainUsd: "$26.60",
			onChainEth: "0.011"
		},
		{
			id: 403,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 10 sponsored transaction credits",
			chainId: 42161,
			falconLevel: 512,
			accountType: "transaction",
			credits: 10,
			gbp: "3.25",
			onChainGbp: "3.25",
			onChainUsd: "$4.32",
			onChainEth: "0.0017875"
		},
		{
			id: 404,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 10 sponsored transaction credits",
			chainId: 42161,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 10,
			gbp: "6.50",
			onChainGbp: "6.50",
			onChainUsd: "$8.65",
			onChainEth: "0.003575"
		},
		{
			id: 405,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 25 sponsored transaction credits",
			chainId: 42161,
			falconLevel: 512,
			accountType: "transaction",
			credits: 25,
			gbp: "7.00",
			onChainGbp: "7.00",
			onChainUsd: "$9.31",
			onChainEth: "0.00385"
		},
		{
			id: 406,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 25 sponsored transaction credits",
			chainId: 42161,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 25,
			gbp: "14.00",
			onChainGbp: "14.00",
			onChainUsd: "$18.62",
			onChainEth: "0.0077"
		},
		{
			id: 411,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-512)",
			description: "Top-up 10 transaction credits to an existing Falcon-512 account",
			chainId: 42161,
			falconLevel: 512,
			accountType: null,
			credits: 10,
			gbp: "2.50",
			onChainGbp: "2.50",
			onChainUsd: "$3.33",
			onChainEth: "0.001375"
		},
		{
			id: 412,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-1024)",
			description: "Top-up 10 transaction credits to an existing Falcon-1024 account",
			chainId: 42161,
			falconLevel: 1024,
			accountType: null,
			credits: 10,
			gbp: "5.00",
			onChainGbp: "5.00",
			onChainUsd: "$6.65",
			onChainEth: "0.00275"
		},
		{
			id: 413,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-512)",
			description: "Top-up 25 transaction credits to an existing Falcon-512 account",
			chainId: 42161,
			falconLevel: 512,
			accountType: null,
			credits: 25,
			gbp: "6.25",
			onChainGbp: "6.25",
			onChainUsd: "$8.31",
			onChainEth: "0.0034375"
		},
		{
			id: 414,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-1024)",
			description: "Top-up 25 transaction credits to an existing Falcon-1024 account",
			chainId: 42161,
			falconLevel: 1024,
			accountType: null,
			credits: 25,
			gbp: "12.50",
			onChainGbp: "12.50",
			onChainUsd: "$16.62",
			onChainEth: "0.006875"
		},
		{
			id: 415,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-512)",
			description: "Convert a Falcon-512 transaction or subscription account to self-serve",
			chainId: 42161,
			falconLevel: 512,
			accountType: "upgrade",
			credits: null,
			gbp: "9.00",
			onChainGbp: "9.00",
			onChainUsd: "$11.97",
			onChainEth: "0.00495"
		},
		{
			id: 416,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-1024)",
			description: "Convert a Falcon-1024 transaction or subscription account to self-serve",
			chainId: 42161,
			falconLevel: 1024,
			accountType: "upgrade",
			credits: null,
			gbp: "18.00",
			onChainGbp: "18.00",
			onChainUsd: "$23.94",
			onChainEth: "0.0099"
		},
		{
			id: 417,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 5 sponsored transaction credits",
			chainId: 42161,
			falconLevel: 512,
			accountType: "transaction",
			credits: 5,
			gbp: "2.00",
			onChainGbp: "2.00",
			onChainUsd: "$2.66",
			onChainEth: "0.0011"
		},
		{
			id: 418,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 5 sponsored transaction credits",
			chainId: 42161,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 5,
			gbp: "4.00",
			onChainGbp: "4.00",
			onChainUsd: "$5.32",
			onChainEth: "0.0022"
		},
		{
			id: 419,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-512)",
			description: "Top-up 5 transaction credits to an existing Falcon-512 account",
			chainId: 42161,
			falconLevel: 512,
			accountType: null,
			credits: 5,
			gbp: "1.25",
			onChainGbp: "1.25",
			onChainUsd: "$1.66",
			onChainEth: "0.0006875"
		},
		{
			id: 420,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-1024)",
			description: "Top-up 5 transaction credits to an existing Falcon-1024 account",
			chainId: 42161,
			falconLevel: 1024,
			accountType: null,
			credits: 5,
			gbp: "2.50",
			onChainGbp: "2.50",
			onChainUsd: "$3.33",
			onChainEth: "0.001375"
		},
		{
			id: 501,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-512)",
			description: "Falcon-512 quantum account — user pays own gas",
			chainId: 43114,
			falconLevel: 512,
			accountType: "self-serve",
			credits: null,
			gbp: "10.00",
			onChainGbp: "10.00",
			onChainUsd: "$13.30",
			onChainEth: "0.0055"
		},
		{
			id: 502,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-1024)",
			description: "Falcon-1024 quantum account — user pays own gas",
			chainId: 43114,
			falconLevel: 1024,
			accountType: "self-serve",
			credits: null,
			gbp: "20.00",
			onChainGbp: "20.00",
			onChainUsd: "$26.60",
			onChainEth: "0.011"
		},
		{
			id: 503,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 10 sponsored transaction credits",
			chainId: 43114,
			falconLevel: 512,
			accountType: "transaction",
			credits: 10,
			gbp: "3.25",
			onChainGbp: "3.25",
			onChainUsd: "$4.32",
			onChainEth: "0.0017875"
		},
		{
			id: 504,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 10 sponsored transaction credits",
			chainId: 43114,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 10,
			gbp: "6.50",
			onChainGbp: "6.50",
			onChainUsd: "$8.65",
			onChainEth: "0.003575"
		},
		{
			id: 505,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 25 sponsored transaction credits",
			chainId: 43114,
			falconLevel: 512,
			accountType: "transaction",
			credits: 25,
			gbp: "7.00",
			onChainGbp: "7.00",
			onChainUsd: "$9.31",
			onChainEth: "0.00385"
		},
		{
			id: 506,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 25 sponsored transaction credits",
			chainId: 43114,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 25,
			gbp: "14.00",
			onChainGbp: "14.00",
			onChainUsd: "$18.62",
			onChainEth: "0.0077"
		},
		{
			id: 511,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-512)",
			description: "Top-up 10 transaction credits to an existing Falcon-512 account",
			chainId: 43114,
			falconLevel: 512,
			accountType: null,
			credits: 10,
			gbp: "2.50",
			onChainGbp: "2.50",
			onChainUsd: "$3.33",
			onChainEth: "0.001375"
		},
		{
			id: 512,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-1024)",
			description: "Top-up 10 transaction credits to an existing Falcon-1024 account",
			chainId: 43114,
			falconLevel: 1024,
			accountType: null,
			credits: 10,
			gbp: "5.00",
			onChainGbp: "5.00",
			onChainUsd: "$6.65",
			onChainEth: "0.00275"
		},
		{
			id: 513,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-512)",
			description: "Top-up 25 transaction credits to an existing Falcon-512 account",
			chainId: 43114,
			falconLevel: 512,
			accountType: null,
			credits: 25,
			gbp: "6.25",
			onChainGbp: "6.25",
			onChainUsd: "$8.31",
			onChainEth: "0.0034375"
		},
		{
			id: 514,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-1024)",
			description: "Top-up 25 transaction credits to an existing Falcon-1024 account",
			chainId: 43114,
			falconLevel: 1024,
			accountType: null,
			credits: 25,
			gbp: "12.50",
			onChainGbp: "12.50",
			onChainUsd: "$16.62",
			onChainEth: "0.006875"
		},
		{
			id: 515,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-512)",
			description: "Convert a Falcon-512 transaction or subscription account to self-serve",
			chainId: 43114,
			falconLevel: 512,
			accountType: "upgrade",
			credits: null,
			gbp: "9.00",
			onChainGbp: "9.00",
			onChainUsd: "$11.97",
			onChainEth: "0.00495"
		},
		{
			id: 516,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-1024)",
			description: "Convert a Falcon-1024 transaction or subscription account to self-serve",
			chainId: 43114,
			falconLevel: 1024,
			accountType: "upgrade",
			credits: null,
			gbp: "18.00",
			onChainGbp: "18.00",
			onChainUsd: "$23.94",
			onChainEth: "0.0099"
		},
		{
			id: 517,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 5 sponsored transaction credits",
			chainId: 43114,
			falconLevel: 512,
			accountType: "transaction",
			credits: 5,
			gbp: "2.00",
			onChainGbp: "2.00",
			onChainUsd: "$2.66",
			onChainEth: "0.0011"
		},
		{
			id: 518,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 5 sponsored transaction credits",
			chainId: 43114,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 5,
			gbp: "4.00",
			onChainGbp: "4.00",
			onChainUsd: "$5.32",
			onChainEth: "0.0022"
		},
		{
			id: 519,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-512)",
			description: "Top-up 5 transaction credits to an existing Falcon-512 account",
			chainId: 43114,
			falconLevel: 512,
			accountType: null,
			credits: 5,
			gbp: "1.25",
			onChainGbp: "1.25",
			onChainUsd: "$1.66",
			onChainEth: "0.0006875"
		},
		{
			id: 520,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-1024)",
			description: "Top-up 5 transaction credits to an existing Falcon-1024 account",
			chainId: 43114,
			falconLevel: 1024,
			accountType: null,
			credits: 5,
			gbp: "2.50",
			onChainGbp: "2.50",
			onChainUsd: "$3.33",
			onChainEth: "0.001375"
		},
		{
			id: 601,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-512)",
			description: "Falcon-512 quantum account — user pays own gas",
			chainId: 144e4,
			falconLevel: 512,
			accountType: "self-serve",
			credits: null,
			gbp: "3.00",
			onChainGbp: "3.00",
			onChainUsd: "$3.99",
			onChainEth: "0.00165"
		},
		{
			id: 602,
			kind: "single",
			type: "account",
			name: "Self-Serve Account (Falcon-1024)",
			description: "Falcon-1024 quantum account — user pays own gas",
			chainId: 144e4,
			falconLevel: 1024,
			accountType: "self-serve",
			credits: null,
			gbp: "6.00",
			onChainGbp: "6.00",
			onChainUsd: "$7.98",
			onChainEth: "0.0033"
		},
		{
			id: 603,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 10 sponsored transaction credits",
			chainId: 144e4,
			falconLevel: 512,
			accountType: "transaction",
			credits: 10,
			gbp: "0.60",
			onChainGbp: "0.60",
			onChainUsd: "$0.80",
			onChainEth: "0.00033"
		},
		{
			id: 604,
			kind: "single",
			type: "account",
			name: "Transaction Account + 10 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 10 sponsored transaction credits",
			chainId: 144e4,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 10,
			gbp: "1.20",
			onChainGbp: "1.20",
			onChainUsd: "$1.60",
			onChainEth: "0.00066"
		},
		{
			id: 605,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 25 sponsored transaction credits",
			chainId: 144e4,
			falconLevel: 512,
			accountType: "transaction",
			credits: 25,
			gbp: "1.35",
			onChainGbp: "1.35",
			onChainUsd: "$1.80",
			onChainEth: "0.0007425"
		},
		{
			id: 606,
			kind: "single",
			type: "account",
			name: "Transaction Account + 25 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 25 sponsored transaction credits",
			chainId: 144e4,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 25,
			gbp: "2.70",
			onChainGbp: "2.70",
			onChainUsd: "$3.59",
			onChainEth: "0.001485"
		},
		{
			id: 611,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-512)",
			description: "Top-up 10 transaction credits to an existing Falcon-512 account",
			chainId: 144e4,
			falconLevel: 512,
			accountType: null,
			credits: 10,
			gbp: "0.50",
			onChainGbp: "0.50",
			onChainUsd: "$0.67",
			onChainEth: "0.000275"
		},
		{
			id: 612,
			kind: "single",
			type: "transactions",
			name: "10 Transaction Credits (Falcon-1024)",
			description: "Top-up 10 transaction credits to an existing Falcon-1024 account",
			chainId: 144e4,
			falconLevel: 1024,
			accountType: null,
			credits: 10,
			gbp: "1.00",
			onChainGbp: "1.00",
			onChainUsd: "$1.33",
			onChainEth: "0.00055"
		},
		{
			id: 613,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-512)",
			description: "Top-up 25 transaction credits to an existing Falcon-512 account",
			chainId: 144e4,
			falconLevel: 512,
			accountType: null,
			credits: 25,
			gbp: "1.25",
			onChainGbp: "1.25",
			onChainUsd: "$1.65",
			onChainEth: "0.0006875"
		},
		{
			id: 614,
			kind: "single",
			type: "transactions",
			name: "25 Transaction Credits (Falcon-1024)",
			description: "Top-up 25 transaction credits to an existing Falcon-1024 account",
			chainId: 144e4,
			falconLevel: 1024,
			accountType: null,
			credits: 25,
			gbp: "2.50",
			onChainGbp: "2.50",
			onChainUsd: "$3.30",
			onChainEth: "0.001375"
		},
		{
			id: 615,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-512)",
			description: "Convert a Falcon-512 transaction or subscription account to self-serve",
			chainId: 144e4,
			falconLevel: 512,
			accountType: "upgrade",
			credits: null,
			gbp: "2.70",
			onChainGbp: "2.70",
			onChainUsd: "$3.59",
			onChainEth: "0.001485"
		},
		{
			id: 616,
			kind: "single",
			type: "account",
			name: "Upgrade to Self-Serve (Falcon-1024)",
			description: "Convert a Falcon-1024 transaction or subscription account to self-serve",
			chainId: 144e4,
			falconLevel: 1024,
			accountType: "upgrade",
			credits: null,
			gbp: "5.40",
			onChainGbp: "5.40",
			onChainUsd: "$7.18",
			onChainEth: "0.00297"
		},
		{
			id: 617,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-512)",
			description: "Falcon-512 quantum account with 5 sponsored transaction credits",
			chainId: 144e4,
			falconLevel: 512,
			accountType: "transaction",
			credits: 5,
			gbp: "0.35",
			onChainGbp: "0.35",
			onChainUsd: "$0.47",
			onChainEth: "0.0001925"
		},
		{
			id: 618,
			kind: "single",
			type: "account",
			name: "Transaction Account + 5 Credits (Falcon-1024)",
			description: "Falcon-1024 quantum account with 5 sponsored transaction credits",
			chainId: 144e4,
			falconLevel: 1024,
			accountType: "transaction",
			credits: 5,
			gbp: "0.70",
			onChainGbp: "0.70",
			onChainUsd: "$0.93",
			onChainEth: "0.000385"
		},
		{
			id: 620,
			kind: "single",
			type: "transactions",
			name: "5 Transaction Credits (Falcon-1024)",
			description: "Top-up 5 transaction credits to an existing Falcon-1024 account",
			chainId: 144e4,
			falconLevel: 1024,
			accountType: null,
			credits: 5,
			gbp: "0.50",
			onChainGbp: "0.50",
			onChainUsd: "$0.67",
			onChainEth: "0.000275"
		},
		{
			id: 100001,
			kind: "bundle",
			type: "account",
			name: "Bundle of Falcon-512 accounts each with 10 transaction credits",
			description: "Accounts on Ethereum, Avalanche, Polygon, BNB Chain, Arbitrum, Base and XRPL EVM Sidechain each with 10 transaction credits",
			chainId: null,
			falconLevel: 512,
			accountType: null,
			credits: null,
			gbp: "32.00",
			onChainGbp: "32.00",
			onChainUsd: "$42.56",
			onChainEth: "0.0176",
			chains: [
				1,
				137,
				56,
				8453,
				42161,
				43114,
				144e4
			]
		},
		{
			id: 100002,
			kind: "bundle",
			type: "account",
			name: "Bundle of Falcon-1024 accounts each with 10 transaction credits",
			description: "Accounts on Ethereum, Avalanche, Polygon, BNB Chain, Arbitrum, Base and XRPL EVM Sidechain each with 10 transaction credits",
			chainId: null,
			falconLevel: 1024,
			accountType: null,
			credits: null,
			gbp: "64.00",
			onChainGbp: "64.00",
			onChainUsd: "$85.12",
			onChainEth: "0.0352",
			chains: [
				1,
				137,
				56,
				8453,
				42161,
				43114,
				144e4
			]
		},
		{
			id: 100003,
			kind: "bundle",
			type: "account",
			name: "Bundle of Falcon-512 accounts each with 25 transaction credits",
			description: "Accounts on Ethereum, Avalanche, Polygon, BNB Chain, Arbitrum, Base and XRPL EVM Sidechain each with 25 transaction credits",
			chainId: null,
			falconLevel: 512,
			accountType: null,
			credits: null,
			gbp: "70.00",
			onChainGbp: "70.00",
			onChainUsd: "$93.10",
			onChainEth: "0.0385",
			chains: [
				1,
				137,
				56,
				8453,
				42161,
				43114,
				144e4
			]
		},
		{
			id: 100004,
			kind: "bundle",
			type: "account",
			name: "Bundle of Falcon-1024 accounts each with 25 transaction credits",
			description: "Accounts on Ethereum, Avalanche, Polygon, BNB Chain, Arbitrum, Base and XRPL EVM Sidechain each with 25 transaction credits",
			chainId: null,
			falconLevel: 1024,
			accountType: null,
			credits: null,
			gbp: "140.00",
			onChainGbp: "140.00",
			onChainUsd: "$186.20",
			onChainEth: "0.077",
			chains: [
				1,
				137,
				56,
				8453,
				42161,
				43114,
				144e4
			]
		},
		{
			id: 100005,
			kind: "bundle",
			type: "account",
			name: "Bundle of Falcon-512 accounts each with 10 transaction credits except Ethereum",
			description: "Accounts on Avalanche, Polygon, BNB Chain, Arbitrum, Base and XRPL EVM Sidechain each with 10 transaction credits",
			chainId: null,
			falconLevel: 512,
			accountType: null,
			credits: null,
			gbp: "10.00",
			onChainGbp: "10.00",
			onChainUsd: "$13.30",
			onChainEth: "0.0055",
			chains: [
				137,
				56,
				8453,
				42161,
				43114,
				144e4
			]
		},
		{
			id: 100006,
			kind: "bundle",
			type: "account",
			name: "Bundle of Falcon-1024 accounts each with 10 transaction credits except Ethereum",
			description: "Accounts on Avalanche, Polygon, BNB Chain, Arbitrum, Base and XRPL EVM Sidechain each with 10 transaction credits",
			chainId: null,
			falconLevel: 1024,
			accountType: null,
			credits: null,
			gbp: "20.00",
			onChainGbp: "20.00",
			onChainUsd: "$26.60",
			onChainEth: "0.011",
			chains: [
				137,
				56,
				8453,
				42161,
				43114,
				144e4
			]
		},
		{
			id: 100007,
			kind: "bundle",
			type: "account",
			name: "Bundle of Falcon-512 accounts each with 25 transaction credits except Ethereum",
			description: "Accounts on Avalanche, Polygon, BNB Chain, Arbitrum, Base and XRPL EVM Sidechain each with 25 transaction credits",
			chainId: null,
			falconLevel: 512,
			accountType: null,
			credits: null,
			gbp: "22.00",
			onChainGbp: "22.00",
			onChainUsd: "$29.26",
			onChainEth: "0.0121",
			chains: [
				137,
				56,
				8453,
				42161,
				43114,
				144e4
			]
		},
		{
			id: 100008,
			kind: "bundle",
			type: "account",
			name: "Bundle of Falcon-1024 accounts each with 25 transaction credits except Ethereum",
			description: "Accounts on Avalanche, Polygon, BNB Chain, Arbitrum, Base and XRPL EVM Sidechain each with 25 transaction credits",
			chainId: null,
			falconLevel: 1024,
			accountType: null,
			credits: null,
			gbp: "44.00",
			onChainGbp: "44.00",
			onChainUsd: "$58.52",
			onChainEth: "0.0242",
			chains: [
				137,
				56,
				8453,
				42161,
				43114,
				144e4
			]
		}
	]
};
// src/lib/verdicts.ts
function ev(e) {
	let t = e.falconLevel ? `Falcon-${e.falconLevel}` : "Falcon";
	switch (e.reason) {
		case "GOBHA_ACCOUNT": return `It's a Gobha account on ${e.chainName} (${t}). Make sure the person you're paying controls it on this network: ask them to confirm in their app.`;
		case "NOT_CREATED_ON_NETWORK": return `This wallet is set up on ${tv(e.createdOn)}, but not yet on ${e.chainName}. Don't send on ${e.chainName} until it is. Ask the owner to add this network in Gobha first, or pay on a network where it exists.`;
		case "UNSUPPORTED_NETWORK": return `Gobha accounts don't exist on ${e.chainName}. Anything sent here may be lost.`;
		case "NOT_A_WALLET": return `This is a contract (${e.contractName}), not someone's wallet. Sending tokens here will very likely lose them.`;
		case "TESTNET_MIXUP": return `This address is a Gobha account on ${tv(e.createdOn)}, which ${e.createdOn.length > 1 ? "are" : "is"} a different kind of network from ${e.chainName}. Test coins have no value, and an account on a test network doesn't mean the account exists on a real one (or the reverse).`;
		case "NOT_GOBHA_ACCOUNT": return `This is some other smart contract or smart wallet. Gobha can't tell you who controls it on ${e.chainName}.`;
		case "ORDINARY_ADDRESS": return "This looks like an ordinary wallet address, usually controlled by the same key on every EVM network. Confirm with the owner which network they expect.";
		case "NO_RECORD": return `There's no record of this address on ${e.chainName} yet. That's normal for a new address, but nothing here confirms who controls it.`;
		case "RPC_FAILURE": return `Couldn't check ${e.chainName}. Don't rely on this answer.`;
		case "INVALID_ADDRESS": return "That isn't a valid address. An address is 0x followed by 40 letters and numbers (0–9, a–f).";
	}
}
function tv(e) {
	return e.length <= 1 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1];
}
// src/lib/chain.ts
Xa(), Zr(), ei(), mt(), Mr();
var nv = Q0.chains, rv = nv.filter((e) => !e.testnet), X = (e) => e.toLowerCase(), iv = new Map(Object.entries(Q0.factoryLevels).map(([e, t]) => [X(e), t])), av = new Map(Object.entries(Q0.verifierLevels).map(([e, t]) => [X(e), t]));
function Z(e) {
	return nv.find((t) => t.chainId === e);
}
function ov(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [e, n] of Object.entries(Q0.stack)) e !== "comment" && t.set(X(n), e);
	t.set(X(Q0.entryPoint.address), "EntryPoint"), t.set(X(Q0.deployer.address), "CREATE2 deployer");
	let n = "paymasterLevels" in e ? e.paymasterLevels : {};
	return (e.transactionPaymasters ?? []).forEach((e) => t.set(X(e), n[X(e)] ? `TransactionPaymaster (Falcon-${n[X(e)]})` : "TransactionPaymaster")), "paymentGateway" in e && e.paymentGateway && t.set(X(e.paymentGateway), "CointrolPaymentGateway"), t;
}
function sv(e, t) {
	return (e.tokens ?? []).find((e) => X(e.address) === X(t));
}
var cv = /* @__PURE__ */ new Map();
function lv(e) {
	let t = cv.get(e);
	if (!t) {
		let n = Z(e);
		if (!n) throw Error(`Unsupported chain ${e}`);
		t = H0({
			transport: W0(n.rpc.map((e) => Z0(e, {
				timeout: 8e3,
				retryCount: 1
			}))),
			batch: { multicall: !1 }
		}), cv.set(e, t);
	}
	return t;
}
var uv = /* @__PURE__ */ new Map();
async function dv(e, t, n = 12e4) {
	let r = uv.get(e);
	if (r && Date.now() - r.t < n) return r.v;
	let i = await t();
	return uv.set(e, {
		t: Date.now(),
		v: i
	}), i;
}
var fv = pt([
	"function FACTORY() view returns (address)",
	"function isInitialized() view returns (bool)",
	"function getFalcon() view returns (address)",
	"function getPublicKeyBytes() view returns (bytes)",
	"function getRecoverables() view returns (address[])"
]), pv = pt([
	"function getThreshold() view returns (uint256)",
	"function getAddressCount() view returns (uint256)",
	"function getRecoverableAccount() view returns (address)"
]), mv = pt([
	"function name() view returns (string)",
	"function symbol() view returns (string)",
	"function decimals() view returns (uint8)",
	"event Transfer(address indexed from, address indexed to, uint256 value)"
]);
async function hv(e, t) {
	let n = Z(e);
	return dv(`probe:${e}:${X(t)}`, async () => {
		let r = lv(e);
		try {
			let [i, a] = await Promise.all([r.getCode({ address: t }), r.getTransactionCount({ address: t })]), o = !!i && i.toLowerCase().startsWith("0xef0100"), s = !!i && i !== "0x" && !o, c = {
				chainId: e,
				ok: !0,
				hasCode: s,
				nonce: a,
				...o ? { delegated: o } : {}
			}, l = ov(n).get(X(t)), u = sv(n, t);
			if (l) c.contractName = l;
			else if (u) c.contractName = `${u.symbol} token`;
			else if (s) try {
				let e = await r.readContract({
					address: t,
					abi: fv,
					functionName: "FACTORY"
				});
				if (iv.has(X(e))) {
					let [n, i] = await Promise.all([r.readContract({
						address: t,
						abi: fv,
						functionName: "isInitialized"
					}), r.readContract({
						address: t,
						abi: fv,
						functionName: "getFalcon"
					}).catch(() => null)]);
					c.gobha = {
						factory: e,
						level: i ? av.get(X(i)) ?? null : iv.get(X(e)) ?? null,
						initialized: n
					};
				}
			} catch {}
			return c;
		} catch {
			return {
				chainId: e,
				ok: !1,
				hasCode: !1,
				nonce: 0
			};
		}
	});
}
async function gv(e, t) {
	let n = (/* @__PURE__ */ new Date()).toISOString();
	if (!L(e, { strict: !1 })) return {
		address: e,
		checkedAt: n,
		results: [{
			chainId: t ?? 0,
			chainName: "",
			verdict: "STOP",
			reason: "INVALID_ADDRESS"
		}]
	};
	let r = I(e);
	if (t !== void 0 && !Z(t)) return {
		address: r,
		checkedAt: n,
		results: [{
			chainId: t,
			chainName: Q0.unsupportedChains.find((e) => e.chainId === t)?.name ?? `chain ${t}`,
			verdict: "STOP",
			reason: "UNSUPPORTED_NETWORK"
		}]
	};
	let i = t === void 0 ? void 0 : Z(t), a = nv.filter((e) => !e.testnet || i?.testnet || i && !i.testnet), o = await Promise.all(a.map((e) => hv(e.chainId, r))), s = new Map(o.map((e) => [e.chainId, e])), c = (e) => o.filter((t) => t.gobha?.initialized && Z(t.chainId).testnet === e).map((e) => Z(e.chainId).name), l = (e) => {
		let t = s.get(e.chainId), n = {
			chainId: e.chainId,
			chainName: e.name
		};
		if (!t.ok) return {
			...n,
			verdict: "UNKNOWN",
			reason: "RPC_FAILURE"
		};
		if (t.contractName) return {
			...n,
			verdict: "STOP",
			reason: "NOT_A_WALLET",
			contractName: t.contractName
		};
		if (t.gobha?.initialized) return {
			...n,
			verdict: "OK",
			reason: "GOBHA_ACCOUNT",
			falconLevel: t.gobha.level
		};
		if (t.hasCode) return {
			...n,
			verdict: "CAUTION",
			reason: "NOT_GOBHA_ACCOUNT"
		};
		let r = c(e.testnet);
		if (r.length) return {
			...n,
			verdict: "STOP",
			reason: "NOT_CREATED_ON_NETWORK",
			createdOn: r
		};
		let i = c(!e.testnet);
		return i.length ? {
			...n,
			verdict: "STOP",
			reason: "TESTNET_MIXUP",
			createdOn: i
		} : t.delegated || o.some((e) => e.ok && (e.nonce > 0 || e.delegated) && !e.hasCode) ? {
			...n,
			verdict: "CAUTION",
			reason: "ORDINARY_ADDRESS"
		} : {
			...n,
			verdict: "UNKNOWN",
			reason: "NO_RECORD"
		};
	};
	return {
		address: r,
		checkedAt: n,
		results: i ? [l(i)] : rv.map(l)
	};
}
async function _v(e, t) {
	let n = I(t), r = await hv(e, n);
	if (!r.gobha) return {
		chainId: e,
		address: n,
		isGobhaAccount: !1
	};
	let i = lv(e), [a, o] = await Promise.all([i.readContract({
		address: n,
		abi: fv,
		functionName: "getPublicKeyBytes"
	}).catch(() => null), i.readContract({
		address: n,
		abi: fv,
		functionName: "getRecoverables"
	}).catch(() => [])]), s = await Promise.all(o.map(async (e) => {
		let [t, n] = await Promise.all([i.readContract({
			address: e,
			abi: pv,
			functionName: "getThreshold"
		}), i.readContract({
			address: e,
			abi: pv,
			functionName: "getAddressCount"
		})]);
		return {
			threshold: Number(t),
			participants: Number(n)
		};
	})), c = await i.getBlockNumber();
	return {
		chainId: e,
		address: n,
		isGobhaAccount: !0,
		falconLevel: r.gobha.level,
		publicKeyBytes: a ? (a.length - 2) / 2 : null,
		initialized: r.gobha.initialized,
		recoveryContracts: s.length,
		recovery: s,
		asOfBlock: Number(c)
	};
}
async function vv(e, t = {}) {
	let n = Z(e);
	if (!n) throw Error(`Unsupported chain ${e}`);
	let r = lv(e), i = [...ov(n).entries()].filter(([, e]) => e !== "CREATE2 deployer"), a = await Promise.all(i.map(async ([e, n]) => {
		let i = await r.getCode({ address: e }).catch(() => void 0), a = !!i && i !== "0x", o = a ? F(i) : void 0, s = t[X(e)];
		return {
			name: n,
			address: I(e),
			hasCode: a,
			codeHash: o,
			expected: s,
			match: s ? s === o : void 0
		};
	}));
	return {
		chainId: e,
		chainName: n.name,
		checks: a,
		block: Number(await r.getBlockNumber())
	};
}
var yv = pt(["function getMaxGasLimit() view returns (uint256)"]), bv = (e) => e ? Number(e.split(" ")[0]) : NaN;
async function xv(e) {
	let t = Z(e);
	if (!t || t.testnet) throw Error(`No sponsored caps on chain ${e}`);
	let n = "paymasterLevels" in t ? t.paymasterLevels : {}, r = "sponsoredCap" in t ? t.sponsoredCap : null, i = lv(e), [a, o] = await Promise.all([i.getBlockNumber(), Promise.all(Object.entries(n).map(async ([e, n]) => {
		let a = await i.readContract({
			address: I(e),
			abi: yv,
			functionName: "getMaxGasLimit"
		}), o = Y_(a, 18), s = r?.[String(n)];
		return {
			falconLevel: n,
			paymaster: I(e),
			onChain: `${o} ${t.native}`,
			onChainWei: a.toString(),
			published: s ?? null,
			matchesPublished: s ? Math.abs(Number(o) - bv(s)) < 1e-12 : null
		};
	}))]);
	return o.sort((e, t) => e.falconLevel - t.falconLevel), {
		chainId: e,
		chainName: t.name,
		asOfBlock: Number(a),
		caps: o,
		note: "The cap is the most a sponsored transaction may cost in network fees. Transactions above it can either use a special key reserved for large transactions, use the account's own coin, or a special key reserved for recovery and admin actions."
	};
}
async function Sv(e, t) {
	let n = I(t), r = lv(e), i = await r.getCode({ address: n });
	if (!i || i === "0x") return {
		chainId: e,
		address: n,
		hasCode: !1
	};
	let a = (e) => r.readContract({
		address: n,
		abi: mv,
		functionName: e
	}).catch(() => null), [o, s, c] = await Promise.all([
		a("name"),
		a("symbol"),
		a("decimals")
	]);
	return {
		chainId: e,
		address: n,
		hasCode: !0,
		name: o,
		symbol: s,
		decimals: c
	};
}
async function Cv(e, t) {
	for (let n of e.rpc) {
		let e = await H0({ transport: Z0(n, {
			timeout: 8e3,
			retryCount: 2,
			retryDelay: 500
		}) }).getTransactionReceipt({ hash: t }).catch(() => null);
		if (e) return e;
	}
	return null;
}
async function wv(e, t) {
	let n = Z(e);
	if (!n) return {
		chainId: e,
		found: !1,
		reason: "UNSUPPORTED_NETWORK"
	};
	let r = lv(e), i;
	try {
		i = await r.getTransaction({ hash: t });
	} catch (t) {
		let r = t instanceof Ka ? "NOT_FOUND" : "RPC_FAILURE";
		return {
			chainId: e,
			chainName: n.name,
			found: !1,
			reason: r
		};
	}
	let a = i.blockNumber != null, o = await r.getTransactionReceipt({ hash: t }).catch(() => null) ?? (a ? await Cv(n, t) : null), s = [];
	for (let t of o?.logs ?? []) try {
		let r = fd({
			abi: mv,
			data: t.data,
			topics: t.topics
		});
		if (r.eventName !== "Transfer") continue;
		let i = sv(n, t.address), a = i ? {
			symbol: i.symbol,
			decimals: i.decimals
		} : await Sv(e, t.address).then((e) => ({
			symbol: e.hasCode ? e.symbol : null,
			decimals: e.hasCode ? e.decimals : null
		}));
		s.push({
			token: I(t.address),
			symbol: a.symbol ?? null,
			from: r.args.from,
			to: r.args.to,
			amount: a.decimals == null ? r.args.value.toString() : Y_(r.args.value, a.decimals)
		});
	} catch {}
	return {
		chainId: e,
		chainName: n.name,
		found: !0,
		status: o ? o.status === "success" ? "confirmed" : "failed" : a ? "mined" : "pending",
		...!o && a ? { note: "This transaction is in a block, so it is not pending. The nodes asked no longer hold its receipt, so whether it succeeded and which tokens moved are unknown. Check a block explorer." } : {},
		from: i.from,
		to: i.to,
		native: i.value > 0n ? `${Y_(i.value, 18)} ${n.native}` : null,
		transfers: s,
		block: o ? Number(o.blockNumber) : a ? Number(i.blockNumber) : null
	};
}
async function Tv(e) {
	let t = [];
	for (let n of rv) {
		let r = await wv(n.chainId, e).catch(() => null);
		if (r?.found) return r;
		r && r.reason !== "RPC_FAILURE" || t.push(n.name);
	}
	return {
		found: !1,
		unchecked: t
	};
}
// src/lib/share.ts
var Ev = /* @__PURE__ */ u((/* @__PURE__ */ s(((e, t) => {
	var n, r = (function() {
		var e = String.fromCharCode, t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$", r = {};
		function i(e, t) {
			if (!r[e]) {
				r[e] = {};
				for (var n = 0; n < e.length; n++) r[e][e.charAt(n)] = n;
			}
			return r[e][t];
		}
		var a = {
			compressToBase64: function(e) {
				if (e == null) return "";
				var n = a._compress(e, 6, function(e) {
					return t.charAt(e);
				});
				switch (n.length % 4) {
					default:
					case 0: return n;
					case 1: return n + "===";
					case 2: return n + "==";
					case 3: return n + "=";
				}
			},
			decompressFromBase64: function(e) {
				return e == null ? "" : e == "" ? null : a._decompress(e.length, 32, function(n) {
					return i(t, e.charAt(n));
				});
			},
			compressToUTF16: function(t) {
				return t == null ? "" : a._compress(t, 15, function(t) {
					return e(t + 32);
				}) + " ";
			},
			decompressFromUTF16: function(e) {
				return e == null ? "" : e == "" ? null : a._decompress(e.length, 16384, function(t) {
					return e.charCodeAt(t) - 32;
				});
			},
			compressToUint8Array: function(e) {
				for (var t = a.compress(e), n = new Uint8Array(t.length * 2), r = 0, i = t.length; r < i; r++) {
					var o = t.charCodeAt(r);
					n[r * 2] = o >>> 8, n[r * 2 + 1] = o % 256;
				}
				return n;
			},
			decompressFromUint8Array: function(t) {
				if (t == null) return a.decompress(t);
				for (var n = Array(t.length / 2), r = 0, i = n.length; r < i; r++) n[r] = t[r * 2] * 256 + t[r * 2 + 1];
				var o = [];
				return n.forEach(function(t) {
					o.push(e(t));
				}), a.decompress(o.join(""));
			},
			compressToEncodedURIComponent: function(e) {
				return e == null ? "" : a._compress(e, 6, function(e) {
					return n.charAt(e);
				});
			},
			decompressFromEncodedURIComponent: function(e) {
				return e == null ? "" : e == "" ? null : (e = e.replace(/ /g, "+"), a._decompress(e.length, 32, function(t) {
					return i(n, e.charAt(t));
				}));
			},
			compress: function(t) {
				return a._compress(t, 16, function(t) {
					return e(t);
				});
			},
			_compress: function(e, t, n) {
				if (e == null) return "";
				for (var r, i, a = {}, o = {}, s = "", c = "", l = "", u = 2, d = 3, f = 2, p = [], m = 0, h = 0, g = 0; g < e.length; g += 1) if (s = e.charAt(g), Object.prototype.hasOwnProperty.call(a, s) || (a[s] = d++, o[s] = !0), c = l + s, Object.prototype.hasOwnProperty.call(a, c)) l = c;
				else {
					if (Object.prototype.hasOwnProperty.call(o, l)) {
						if (l.charCodeAt(0) < 256) {
							for (r = 0; r < f; r++) m <<= 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++;
							for (i = l.charCodeAt(0), r = 0; r < 8; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
						} else {
							for (i = 1, r = 0; r < f; r++) m = m << 1 | i, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i = 0;
							for (i = l.charCodeAt(0), r = 0; r < 16; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
						}
						u--, u == 0 && (u = 2 ** f, f++), delete o[l];
					} else for (i = a[l], r = 0; r < f; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
					u--, u == 0 && (u = 2 ** f, f++), a[c] = d++, l = String(s);
				}
				if (l !== "") {
					if (Object.prototype.hasOwnProperty.call(o, l)) {
						if (l.charCodeAt(0) < 256) {
							for (r = 0; r < f; r++) m <<= 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++;
							for (i = l.charCodeAt(0), r = 0; r < 8; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
						} else {
							for (i = 1, r = 0; r < f; r++) m = m << 1 | i, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i = 0;
							for (i = l.charCodeAt(0), r = 0; r < 16; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
						}
						u--, u == 0 && (u = 2 ** f, f++), delete o[l];
					} else for (i = a[l], r = 0; r < f; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
					u--, u == 0 && (u = 2 ** f, f++);
				}
				for (i = 2, r = 0; r < f; r++) m = m << 1 | i & 1, h == t - 1 ? (h = 0, p.push(n(m)), m = 0) : h++, i >>= 1;
				for (;;) {
					if (m <<= 1, h == t - 1) {
						p.push(n(m));
						break;
					}
					h++;
				}
				return p.join("");
			},
			decompress: function(e) {
				return e == null ? "" : e == "" ? null : a._decompress(e.length, 32768, function(t) {
					return e.charCodeAt(t);
				});
			},
			_decompress: function(t, n, r) {
				var i = [], a = 4, o = 4, s = 3, c = "", l = [], u, d, f, p, m, h, g, _ = {
					val: r(0),
					position: n,
					index: 1
				};
				for (u = 0; u < 3; u += 1) i[u] = u;
				for (f = 0, m = 4, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
				switch (f) {
					case 0:
						for (f = 0, m = 256, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
						g = e(f);
						break;
					case 1:
						for (f = 0, m = 2 ** 16, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
						g = e(f);
						break;
					case 2: return "";
				}
				for (i[3] = g, d = g, l.push(g);;) {
					if (_.index > t) return "";
					for (f = 0, m = 2 ** s, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
					switch (g = f) {
						case 0:
							for (f = 0, m = 256, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
							i[o++] = e(f), g = o - 1, a--;
							break;
						case 1:
							for (f = 0, m = 2 ** 16, h = 1; h != m;) p = _.val & _.position, _.position >>= 1, _.position == 0 && (_.position = n, _.val = r(_.index++)), f |= +(p > 0) * h, h <<= 1;
							i[o++] = e(f), g = o - 1, a--;
							break;
						case 2: return l.join("");
					}
					if (a == 0 && (a = 2 ** s, s++), i[g]) c = i[g];
					else if (g === o) c = d + d.charAt(0);
					else return null;
					l.push(c), i[o++] = d + c.charAt(0), a--, d = c, a == 0 && (a = 2 ** s, s++);
				}
			}
		};
		return a;
	})();
	typeof n == "function" && n.amd ? n(function() {
		return r;
	}) : t !== void 0 && t != null ? t.exports = r : typeof angular < "u" && angular != null && angular.module("LZString", []).factory("LZString", function() {
		return r;
	});
})))(), 1);
Zr(), ei();
var { decompressFromEncodedURIComponent: Dv } = Ev.default, Ov = /^0x[a-fA-F0-9]{40}$/, kv = (e) => typeof e == "number" && Number.isInteger(e), Av = (e) => kv(e) && e > 0, Q = (e) => typeof e == "string";
function jv(e) {
	if (!e || typeof e != "object") return "Not a JSON object";
	if (e.v !== 1) return "Unknown version";
	let t = e.data;
	if (!t || typeof t != "object") return "Missing data";
	if (e.meta !== void 0) {
		if (typeof e.meta != "object" || e.meta === null) return "Bad meta";
		if (e.meta.createdAt !== void 0 && !kv(e.meta.createdAt)) return "Bad meta.createdAt";
		if (e.meta.source !== void 0 && !Q(e.meta.source)) return "Bad meta.source";
		if (e.meta.note !== void 0 && !Q(e.meta.note)) return "Bad meta.note";
	}
	let n = (e) => e && Av(e.chainId) && Q(e.address) && Ov.test(e.address) && (e.name === void 0 || Q(e.name));
	switch (e.t) {
		case "contact": return !Q(t.name) || !t.name ? "Contact needs a name" : t.surname !== void 0 && !Q(t.surname) ? "Bad surname" : t.wallets !== void 0 && (!Array.isArray(t.wallets) || !t.wallets.every(n)) ? "Bad wallets" : null;
		case "profile": return !Q(t.name) || !t.name ? "Profile needs a name" : !Array.isArray(t.wallets) || t.wallets.length < 1 || !t.wallets.every(n) ? "Profile needs at least one wallet" : null;
		case "coin": return !Q(t.name) || !t.name || !Q(t.symbol) || !t.symbol ? "Coin needs a name and symbol" : !kv(t.decimals) || t.decimals < 0 ? "Bad decimals" : !Av(t.chainId) || !Q(t.address) || !Ov.test(t.address) ? "Bad chain or address" : !Q(t.type) || !t.type ? "Coin needs a type" : null;
		case "contract": return !Q(t.name) || !t.name || !Av(t.chainId) || !Q(t.address) || !Ov.test(t.address) ? "Bad contract" : t.metadata !== void 0 && (typeof t.metadata != "object" || t.metadata === null) ? "Bad metadata" : t.metadata?.abi !== void 0 && !Array.isArray(t.metadata.abi) ? "Bad ABI" : null;
		case "recovery": return !Q(t.name) || !t.name || !Av(t.chainId) || !Q(t.recoverableAddress) ? "Bad recovery" : !kv(t.threshold) || t.threshold < 1 || typeof t.status != "boolean" ? "Bad threshold or status" : !Array.isArray(t.participants) || !t.participants.every(Q) ? "Bad participants" : t.paymaster !== void 0 && !Q(t.paymaster) ? "Bad paymaster" : null;
		case "txrequest": return t.type !== "transfer" && t.type !== "contract" ? "Bad request type" : Av(t.chainId) ? t.args !== void 0 && (typeof t.args != "object" || t.args === null || !Object.values(t.args).every(Q)) ? "Bad args" : t.coinDecimals !== void 0 && !kv(t.coinDecimals) ? "Bad decimals" : null : "Bad chain";
		case "entitlement": return !Q(t.token) || !Q(t.tokenHash) || !kv(t.productId) || !kv(t.domainId) || !Q(t.status) || !kv(t.createdAt) ? "Bad purchase code" : t.productType !== "account" && t.productType !== "transactions" ? "Bad product type" : null;
		default: return "Unknown share type";
	}
}
function Mv(e) {
	let t = e.trim();
	if (t.startsWith("=== Cointrol Share v1 ===")) return {
		ok: !1,
		error: "LEGACY_FORMAT",
		message: "This is the older text format. Open it in the Gobha app, which shows a review screen before importing."
	};
	let n;
	if (t.startsWith("{")) {
		if (t.length > 2e5) return {
			ok: !1,
			error: "TOO_LARGE"
		};
		n = t;
	} else if (t.startsWith("cointrol://share/v1/")) {
		let e = t.slice(20);
		if (e.length > 1e4) return {
			ok: !1,
			error: "TOO_LARGE"
		};
		try {
			n = Dv(e);
		} catch {
			n = null;
		}
		if (!n) return {
			ok: !1,
			error: "INVALID",
			message: "The code couldn't be decoded."
		};
		if (n.length > 2e5) return {
			ok: !1,
			error: "TOO_LARGE"
		};
	} else return {
		ok: !1,
		error: "NOT_A_SHARE"
	};
	let r;
	try {
		r = JSON.parse(n);
	} catch {
		return {
			ok: !1,
			error: "INVALID",
			message: "Not valid JSON."
		};
	}
	let i = jv(r);
	return i ? {
		ok: !1,
		error: "INVALID",
		message: i
	} : {
		ok: !0,
		payload: r
	};
}
var Nv = /[​-‏‪-‮⁠-⁤⁦-⁩﻿]/;
function Pv(e) {
	if (Nv.test(e)) return !0;
	let t = /* @__PURE__ */ new Set();
	for (let n of e) /\p{Script=Latin}/u.test(n) ? t.add("Latin") : /\p{Script=Cyrillic}/u.test(n) ? t.add("Cyrillic") : /\p{Script=Greek}/u.test(n) ? t.add("Greek") : /\p{Script=Armenian}/u.test(n) ? t.add("Armenian") : /\p{Script=Cherokee}/u.test(n) && t.add("Cherokee");
	return t.size > 1 || Fv(e);
}
function Fv(e) {
	let t = [...e].filter((e) => /\p{L}/u.test(e));
	return t.length >= 2 && t.every((e) => Iv.has(e));
}
var Iv = /* @__PURE__ */ new Set([..."АВЕКМНОРСТХЅІЈаеорсухѕіјԁԛԝΑΒΕΖΗΙΚΜΝΟΡΤΥΧο"]), Lv = /\b(urgent|immediately|support|admin|verify|verification|refund|airdrop|claim|reward|suspend|locked|expire|act now|official)\b/i, Rv = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|io|net|org|app|xyz|co)\b)/i, zv = /(ignore (all |any )?(previous|prior)|system prompt|you are now|disregard)/i, Bv = /^(gobha|cointrol|support|admin|help ?desk|customer ?service|official|team)\b/i, Vv = [
	"USDC",
	"USDT",
	"DAI",
	"WETH",
	"WBTC",
	"ETH",
	"POL",
	"MATIC",
	"BNB",
	"AVAX",
	"XRP"
], Hv = (e) => e.normalize("NFKC").toUpperCase().replace(/[₮]/g, "T").replace(/[^A-Z0-9]/g, "");
function Uv(e, t = 4) {
	let n = [], r = [...new Set(e.map((e) => e.toLowerCase()))];
	for (let e = 0; e < r.length; e++) for (let i = e + 1; i < r.length; i++) {
		let a = r[e].slice(2), o = r[i].slice(2);
		a.slice(0, t) === o.slice(0, t) && a.slice(-t) === o.slice(-t) && n.push([r[e], r[i]]);
	}
	return n;
}
var Wv = /^(approve|increaseAllowance|permit|setApprovalForAll|transferFrom|safeTransferFrom|transferOwnership|upgradeTo.*|execute.*|multicall|delegate.*)$/, Gv = /* @__PURE__ */ new Set([
	"approve",
	"increaseAllowance",
	"permit",
	"setApprovalForAll"
]), Kv = /^(transferOwnership|upgradeTo.*|execute.*|multicall|delegatecall|renounceOwnership)$/, qv = (2n ** 256n - 1n).toString(), Jv = (e) => Z(e)?.name ?? `chain ${e}`;
function Yv(e) {
	let t = e.data;
	switch (e.t) {
		case "contact":
		case "profile": {
			let n = t.wallets ?? [], r = [...new Set(n.map((e) => Jv(e.chainId)))];
			return `${e.t === "contact" ? "Contact" : "Profile"}: ${[t.name, t.surname].filter(Boolean).join(" ")}, ${n.length} wallet${n.length === 1 ? "" : "s"}${r.length ? ` on ${r.join(", ")}` : ""}`;
		}
		case "coin": return `Coin: ${t.symbol} (${t.name}) on ${Jv(t.chainId)}, ${t.decimals} decimals`;
		case "contract": return `Contract: ${t.name} on ${Jv(t.chainId)}${t.metadata?.abi ? `, ${t.metadata.abi.filter((e) => e.type === "function").length} functions` : ", no ABI"}`;
		case "recovery": return `Recovery set-up for ${t.name} on ${Jv(t.chainId)}: ${t.participants.length} participant${t.participants.length === 1 ? "" : "s"}, threshold ${t.threshold}`;
		case "txrequest": return t.type === "transfer" ? `Transaction request: send ${t.coinSymbol ?? "a coin"} on ${Jv(t.chainId)}` : `Transaction request: call ${t.functionName ?? "a function"} on ${t.contractName ?? "a contract"} (${Jv(t.chainId)})`;
		case "entitlement": return `Purchase code: ${t.productType === "account" ? "an account" : "transaction credits"}${t.falconLevel ? `, Falcon-${t.falconLevel}` : ""}`;
	}
}
function Xv(e) {
	if (e.t === "entitlement") {
		let { token: t, tokenHash: n, email: r, paymentReference: i, purchaseId: a, ...o } = e.data;
		return {
			t: e.t,
			data: o
		};
	}
	return {
		t: e.t,
		data: e.data,
		meta: e.meta
	};
}
var $ = (e, t, n, r) => ({
	code: e,
	level: t,
	text: n,
	...r ? { detail: r } : {}
});
function Zv(e, t) {
	if (e.verdict === "OK") return null;
	let n = e.reason === "NOT_CREATED_ON_NETWORK" ? "WALLET_NOT_CREATED" : e.reason;
	return $(n, e.verdict === "STOP" ? "STOP" : e.verdict === "CAUTION" ? "CAUTION" : "INFO", {
		WALLET_NOT_CREATED: `${t} isn't created on ${e.chainName} yet${e.createdOn ? ` (it exists on ${e.createdOn.join(", ")})` : ""}. Don't send to it on ${e.chainName}.`,
		NOT_A_WALLET: `${t} is a contract (${e.contractName}), not someone's wallet.`,
		TESTNET_MIXUP: `${t} is a Gobha account only on a different kind of network (test versus real).`,
		NOT_GOBHA_ACCOUNT: `${t} is a smart contract that isn't a Gobha account.`,
		ORDINARY_ADDRESS: `${t} looks like an ordinary address.`,
		NO_RECORD: `${t} has no record on ${e.chainName} yet.`,
		RPC_FAILURE: `Couldn't check ${t} on ${e.chainName}.`,
		UNSUPPORTED_NETWORK: `${t} is on a network Gobha doesn't support.`
	}[n] ?? `${t}: ${e.reason}`);
}
async function Qv(e, t = {}) {
	let n = t.onchain !== !1, r = Mv(e);
	if (!r.ok) return r.error === "NOT_A_SHARE" ? {
		ok: !1,
		findings: [$("NOT_A_SHARE", "STOP", "This isn't a Gobha share. Gobha codes start with cointrol://share/v1/. A web address or other code dressed up as a Gobha code is a common trick.")]
	} : r.error === "TOO_LARGE" ? {
		ok: !1,
		findings: [$("TOO_LARGE", "STOP", "This share is larger than the app accepts, so the app would refuse it.")]
	} : r.error === "LEGACY_FORMAT" ? {
		ok: !1,
		findings: [$("LEGACY_FORMAT", "INFO", r.message)]
	} : {
		ok: !1,
		findings: [$("INVALID", "STOP", `This share isn't valid (${r.message}). The app would refuse it.`)]
	};
	let i = r.payload, a = i.data, o = i.t;
	if (t.forPeer && o === "entitlement") return {
		ok: !1,
		refused: !0,
		type: o,
		findings: [$("REFUSED_FOR_PEER", "STOP", "Purchase-code shares can only be inspected on gobhawallet.com itself, so purchase codes are never passed between sites.")]
	};
	let s = [$("UNSIGNED_SOURCE", "INFO", "Anyone can make a share that says it's from Cointrol or Gobha. Trust it only as much as you trust the person who sent it, and the way it reached you.")], c = [
		i.meta?.note,
		i.meta?.source,
		a.name,
		a.surname,
		a.symbol,
		a.contractName,
		a.coinSymbol,
		...(a.wallets ?? []).map((e) => e.name)
	].filter(Q);
	c.some((e) => Lv.test(e) || Rv.test(e) || zv.test(e)) && s.push($("NOTE_PRESSURE", "CAUTION", "The share's note or names use urgency or authority words, a link, or instructions. Real Gobha support never sends you shares to act on. Text inside a share is never followed.")), c.some(Pv) && s.push($("HIDDEN_CHARACTERS", "STOP", "A name or symbol contains hidden or look-alike characters, which are used to make one name look like another."));
	let l = new Set([a.chainId, ...(a.wallets ?? []).map((e) => e.chainId)].filter(Av));
	for (let e of l) {
		let t = Z(e);
		t ? t.testnet && s.push($("TESTNET", "INFO", `${t.name} is a test network: test coins have no value.`)) : s.push($("UNSUPPORTED_CHAIN", "STOP", `Chain ${e} isn't a network Gobha supports.`));
	}
	let u = (e) => !!Z(e);
	switch (o) {
		case "contact":
		case "profile": {
			let e = a.wallets ?? [];
			s.push($("NAME_MATCH_NEW_ADDRESS", "INFO", "When you import this, if Gobha says it matches an existing contact by name but none of the addresses match, treat it as a possible impersonation. Confirm with the person another way (a call, in person) before merging."));
			let t = Uv(e.map((e) => e.address));
			t.length && s.push($("LOOKALIKE_ADDRESSES", "STOP", "These addresses start and end the same but are different in the middle, a common trick. Compare every character.", t.map((e) => e.join(" vs ")).join("; ")));
			let r = /* @__PURE__ */ new Map();
			if (e.forEach((e) => {
				let t = r.get(e.chainId) ?? /* @__PURE__ */ new Set();
				t.add(e.address.toLowerCase()), r.set(e.chainId, t);
			}), [...r.values()].some((e) => e.size > 1) && s.push($("MANY_ADDRESSES", "CAUTION", "This lists more than one address on the same network. Which one does this person actually use?")), Bv.test(a.name.trim()) && s.push($("IMPERSONATION_NAME", "CAUTION", `The name "${a.name}" sounds official. Real support never sends you a contact to pay.`)), n) {
				let t = await Promise.all(e.filter((e) => u(e.chainId)).map(async (e) => Zv((await gv(e.address, e.chainId)).results[0], `${e.name ? `"${e.name}" ` : ""}${$v(e.address)}`)));
				s.push(...t.filter((e) => !!e));
			}
			break;
		}
		case "coin": {
			String(a.type).toUpperCase() === "NATIVE" && s.push($("NATIVE_REFUSED", "INFO", "Native coins are built into Gobha; the app refuses native-coin shares."));
			let e = Z(a.chainId), t = Hv(a.symbol);
			if (e && Vv.includes(t)) {
				let n = (e.tokens ?? []).find((e) => Hv(e.symbol) === t);
				n && n.address.toLowerCase() === a.address.toLowerCase() || s.push($("FAKE_WELL_KNOWN", "STOP", `This says it's ${a.symbol}, but it isn't the official ${a.symbol} contract on ${e.name}.`));
			} else e && !sv(e, a.address) && s.push($("UNKNOWN_TOKEN", "INFO", "This token isn't on our list of well-known tokens. Anyone can create a token with any name, and unexpected tokens are often bait."));
			if (n && e) {
				let n = await Sv(a.chainId, a.address).catch(() => null);
				if (n && !n.hasCode) s.push($("NO_CODE", "STOP", `There's no contract at this address on ${e.name}.`));
				else if (n && n.hasCode) {
					let e = [];
					n.decimals != null && n.decimals !== a.decimals && e.push(`decimals: share says ${a.decimals}, token says ${n.decimals}`), n.symbol != null && Hv(n.symbol) !== t && e.push(`symbol: share says ${a.symbol}, token says ${n.symbol}`), n.name != null && n.name !== a.name && !n.name.toLowerCase().includes(a.name.toLowerCase()) && e.push(`name: share says ${a.name}, token says ${n.name}`), e.length && s.push($("METADATA_MISMATCH", "STOP", "The share's details don't match what the token itself says. Wrong decimals make amounts display wrongly.", e.join("; ")));
				}
			}
			break;
		}
		case "contract": {
			let e = Z(a.chainId);
			if (e) {
				let t = ov(e).get(a.address.toLowerCase());
				t && s.push($("GOBHA_CONTRACT", "INFO", `This address is in Gobha's contract registry as ${t}.`));
				let n = sv(e, a.address);
				n && Hv(a.name) !== Hv(n.symbol) && !a.name.toUpperCase().includes(n.symbol) && s.push($("KNOWN_TOKEN_RENAMED", "STOP", `This address is the ${n.symbol} token, but the share calls it "${a.name}".`));
			}
			let t = a.metadata?.abi;
			if (!t || a.abiOmitted) s.push($("ABI_OMITTED", "INFO", "No ABI is included, so the app can't show what the contract's functions do."));
			else {
				let e = t.filter((e) => e.type === "function" && (Wv.test(e.name ?? "") || e.stateMutability === "payable")).map((e) => e.name);
				e.length && s.push($("RISKY_FUNCTIONS", "CAUTION", "This contract has functions that can hand over your tokens or control. Calling these can give someone else access to your tokens.", [...new Set(e)].join(", ")));
			}
			let r = Object.keys(a.metadata ?? {}).filter((e) => e !== "abi");
			if (r.length && s.push($("EXTRA_METADATA", "CAUTION", "The share carries extra information besides the ABI. It's shown as data only and never followed.", r.join(", "))), n && e) {
				let t = await hv(a.chainId, I(a.address));
				t.ok && !t.hasCode && s.push($("NO_CODE", "STOP", `There's no contract at this address on ${e.name}.`));
			}
			break;
		}
		case "recovery": {
			s.push($("TAKEOVER_RISK", "STOP", "The participants listed here would be able to move your account to a new key. Only use participants you control or trust completely.")), a.threshold <= 1 && s.push($("LOW_THRESHOLD", "STOP", "The threshold is 1: a single participant could take over the account."));
			let e = Z(a.chainId);
			if (a.paymaster && e && !(e.transactionPaymasters ?? []).some((e) => e.toLowerCase() === a.paymaster.toLowerCase()) && s.push($("UNKNOWN_PAYMASTER", "CAUTION", "The paymaster in this share isn't one of Gobha's published paymasters.")), n && e) {
				let e = await Promise.all(a.participants.filter((e) => L(e)).map(async (e) => {
					let t = (await gv(e, a.chainId)).results[0];
					if (t.verdict === "OK") return null;
					let n = Zv(t, `Participant ${$v(e)}`);
					return n ? {
						...n,
						code: "PARTICIPANT_CHECKS",
						detail: "A participant that doesn't exist on this network can't help you recover."
					} : null;
				}));
				if (s.push(...e.filter(Boolean)), a.recoverableAddress && L(a.recoverableAddress) && L(a.name)) try {
					(await lv(a.chainId).readContract({
						address: I(a.name),
						abi: [{
							type: "function",
							name: "getRecoverables",
							stateMutability: "view",
							inputs: [],
							outputs: [{ type: "address[]" }]
						}],
						functionName: "getRecoverables"
					})).some((e) => e.toLowerCase() === a.recoverableAddress.toLowerCase()) || s.push($("FOREIGN_RECOVERABLE", "STOP", "The recovery contract in this share isn't linked to the account it names."));
				} catch {
					s.push($("FOREIGN_RECOVERABLE", "STOP", "The account named in this share isn't a Gobha account on this network, so the recovery contract can't be linked to it."));
				}
			}
			break;
		}
		case "txrequest": {
			let e = a.functionName ?? (a.type === "transfer" ? "transfer" : ""), t = a.args ?? {}, r = Object.values(t);
			if (Gv.has(e)) {
				let t = r.some((e) => e === qv || /^0x[fF]{64}$/.test(e) || /^\d+$/.test(e) && e.length >= 60) || e === "setApprovalForAll";
				s.push($("APPROVAL_REQUEST", "STOP", `This asks you to give someone permission to take your tokens, now or later${t ? ", with no limit" : ""}.`));
			}
			Kv.test(e) && s.push($("OWNERSHIP_OR_UPGRADE", "STOP", `"${e}" can hand over control of a contract or do almost anything. Don't sign it unless you know exactly why.`)), a.payableValue && a.payableValue !== "0" && s.push($("PAYABLE_VALUE", "CAUTION", `This also sends ${a.payableValue} of the network's own coin with the call.`));
			let i = Z(a.chainId), o = a.type === "transfer" ? a.coinAddress : a.contractAddress;
			if (i && o && L(o)) {
				let e = sv(i, o), t = ov(i).get(o.toLowerCase());
				if (!e && !t && a.type === "contract" && s.push($("UNKNOWN_CONTRACT", "CAUTION", "The contract isn't a well-known token or one of Gobha's contracts.")), n) {
					let e = await Sv(a.chainId, o).catch(() => null), n = [];
					e?.hasCode && a.coinSymbol && e.symbol && Hv(e.symbol) !== Hv(a.coinSymbol) && n.push(`symbol shown ${a.coinSymbol}, real ${e.symbol}`), e?.hasCode && a.coinDecimals != null && e.decimals != null && e.decimals !== a.coinDecimals && n.push(`decimals shown ${a.coinDecimals}, real ${e.decimals}`), t && a.contractName && !a.contractName.toLowerCase().includes(t.toLowerCase().slice(0, 6)) && n.push(`name shown "${a.contractName}", registry says ${t}`), e && !e.hasCode && n.push("there's no contract at this address"), n.length && s.push($("DISPLAY_SPOOF", "STOP", "The display details in this request don't match the chain. Check the real amount on the app's confirmation screen.", n.join("; ")));
				}
			}
			let c = t.to ?? t.recipient ?? t._to ?? t.spender ?? t.operator ?? (a.type === "transfer" ? t.address : void 0);
			if (n && i && c && L(c)) {
				let e = (await gv(c, a.chainId)).results[0], t = Zv(e, `The recipient ${$v(c)}`);
				s.push(t ? {
					...t,
					code: "RECIPIENT_CHECK"
				} : $("RECIPIENT_CHECK", "OK", `The recipient is a Gobha account on ${e.chainName}.`));
			}
			break;
		}
		case "entitlement": s.push($("BEARER_CODE", "STOP", "This file contains a purchase code that anyone who has it can redeem. Only open it on your own devices, or give it to the person you bought it for. Gobha will never ask you for it.")), s.push($("STATUS_SELF_REPORTED", "INFO", `The status in the file ("${a.status}") was written by whoever made it; it doesn't prove the code is unused.`)), a.email && s.push($("PERSONAL_DATA", "INFO", "It contains an email address."));
	}
	let d = {
		STOP: 0,
		CAUTION: 1,
		OK: 2,
		INFO: 3
	};
	return s.sort((e, t) => d[e.level] - d[t.level]), s.some((e) => e.level === "STOP" || e.level === "CAUTION") || s.push($("NO_FINDINGS", "INFO", "These checks found no problems. That doesn't prove the share is safe; confirm with the person who sent it.")), {
		ok: !0,
		type: o,
		summary: Yv(i),
		findings: s,
		modelFields: Xv(i)
	};
}
function $v(e) {
	return `${e.slice(0, 6)}…${e.slice(-4)}`;
}
// src/agents/actions.ts
Zr(), ei(), Ui(), jd();
var ey = new URL(
	/* @vite-ignore */
	"./",
	import.meta.url
), ty = new URL("/", ey), ny = Q0.chains.filter((e) => !e.testnet).map((e) => e.chainId), ry = Q0.chains.map((e) => e.chainId), iy = (e, t) => ({
	ok: !1,
	reason: e,
	...t ? { field: t } : {}
}), ay = (e) => JSON.parse(JSON.stringify(e, (e, t) => typeof t == "bigint" ? t.toString() : t));
async function oy(e) {
	let t = await fetch(new URL(e, ty));
	if (!t.ok) throw Error(`${e} answered ${t.status}`);
	return t.json();
}
var sy = null, cy = () => sy ??= oy("/contracts/index.json"), ly = /* @__PURE__ */ new Map(), uy = (e) => {
	let t = ly.get(e);
	return t || (t = oy(e), ly.set(e, t)), t;
}, dy = null, fy = null;
function py(e, t) {
	let n = e.toLowerCase().match(/[a-z0-9-]{2,}/g) ?? [], r = /* @__PURE__ */ new Set([
		"the",
		"is",
		"a",
		"an",
		"to",
		"of",
		"and",
		"in",
		"on",
		"for",
		"my",
		"i",
		"it",
		"can",
		"do",
		"does",
		"what",
		"how",
		"be",
		"with",
		"this",
		"that",
		"are"
	]), i = `${t.title ?? ""} ${t.heading ?? ""} ${t.text}`.toLowerCase(), a = 0;
	for (let e of n) {
		if (r.has(e)) continue;
		let n = i.split(e).length - 1;
		n && (a += 1 + Math.min(n, 5) * .2 + +!!(t.heading ?? "").toLowerCase().includes(e));
	}
	return a;
}
async function my(e) {
	dy ??= oy("/agents/site-index.json");
	let t = await dy, n = (e.section === "learn" ? t.filter((e) => e.url.startsWith("/learn/")) : t).map((t) => ({
		s: t,
		n: py(e.query, t)
	})).filter((e) => e.n > 0).sort((e, t) => t.n - e.n).slice(0, 5);
	return {
		results: n.map(({ s: e }) => ({
			page: e.title,
			section: e.heading,
			url: new URL(e.url, Y.siteUrl).href,
			text: e.text.slice(0, 1400)
		})),
		note: n.length ? "Answer only from these passages and link the page you used." : "No page on the site covers this. Say so."
	};
}
async function hy(e) {
	fy ??= oy("/agents/legal-snapshot.json");
	let t = await fy, n = t.pages.flatMap((e) => e.sections.map((t) => ({
		...t,
		page: e.title,
		url: e.url
	}))).map((t) => ({
		s: t,
		n: py(e.query, t)
	})).filter((e) => e.n > 0).sort((e, t) => t.n - e.n).slice(0, 4);
	return {
		fetched: t.fetched,
		results: n.map(({ s: e }) => ({
			page: e.page,
			section: e.heading,
			url: e.url,
			text: e.text.slice(0, 1200),
			hasPlaceholder: /\[[^\]]{1,30}\]/.test(e.text)
		})),
		note: "Quote the passage, summarise it plainly, give the link and the date fetched, and say the page on cointrol.co is authoritative and this isn't legal advice. If a passage has a placeholder such as [X days], say the page doesn't give a figure yet. If nothing matches, say the pages don't cover it and give info@cointrol.co.uk."
	};
}
function gy() {
	return {
		product: Y.name,
		description: Y.canonicalDescription,
		company: `${Y.company.name}, UK company ${Y.company.number}`,
		contact: Y.contact.email,
		install: {
			googlePlay: Y.stores.googlePlay.url,
			appStore: Y.stores.appStore.url ?? "not published on this site yet",
			platforms: "iPhone, iPad and Android"
		},
		networks: Q0.chains.filter((e) => !e.testnet).map((e) => ({
			chainId: e.chainId,
			name: e.name,
			feesPaidIn: e.native,
			sponsoredCapPerTransaction: e.sponsoredCap ?? "not published yet"
		})),
		sponsoredCapsNote: "These are the figures in the Terms. get_sponsored_caps reads the live values from the paymasters.",
		legalPages: Y.legal,
		recovery: {
			maxRecoveryContracts: Y.recovery.maxRecoveryContracts,
			windowHours: Y.recovery.windowHours
		},
		falcon: Y.falcon,
		prices: {
			currency: "GBP",
			asOf: $0.fetched,
			page: `${Y.siteUrl}/pricing/`,
			live: "read_contract on chainId 1, contract CointrolPaymentGateway, function getProductList (GBP, USD and ETH prices).",
			accounts: Object.fromEntries(Q0.chains.filter((e) => !e.testnet).map((e) => [e.name, Object.fromEntries($0.items.filter((t) => t.kind === "single" && t.type === "account" && t.chainId === e.chainId).map((e) => [e.name, `£${e.gbp}`]))])),
			creditsAndBundles: "See the pricing page for top-up credits, upgrades and multi-network bundles."
		},
		payments: {
			methods: Y.payments.methods,
			refunds: Y.payments.refunds,
			crypto: `Ethereum only, in ETH, USDC or USDT (checked 2026-12-29). Never a plain transfer to the contract address: it isn't matched to the order and may be lost. The app gives an order's exact total, orders and paymentReference; the payer calls payToken (after approving the token) or pay (for ETH) on the contract with them. Steps: ${Y.siteUrl}/pricing/#crypto`
		},
		gettingStarted: "Install the app, sign in (Google, Microsoft, GitHub or Facebook), then get an entitlement: buy one in the app (card, bank transfer or crypto) or import one shared with you as a QR code or file. Use it to create an account on your chosen network and Falcon level. Then set up recovery.",
		paymasters: Y.paymastersOnSale ? Y.paymasterSizes : "Family (5), Large Family (10) and Extended Family (25) paymasters are coming soon; not on sale yet.",
		links: {
			pricing: `${Y.siteUrl}/pricing/`,
			help: `${Y.siteUrl}/help/`,
			download: `${Y.siteUrl}/download/`,
			developers: `${Y.siteUrl}/developers/`,
			contractRegistry: `${Y.siteUrl}/contracts/index.json`
		}
	};
}
async function _y(e) {
	if (e.chainId === void 0) return {
		networks: Q0.chains.map((e) => ({
			chainId: e.chainId,
			name: e.name,
			testnet: e.testnet,
			explorer: e.explorer
		})),
		unsupportedExamples: Q0.unsupportedChains.map((e) => e.name)
	};
	let t = Z(e.chainId);
	if (!t) return iy(`Chain ${e.chainId} isn't supported by Gobha.`, "chainId");
	let n = (await cy().catch(() => null))?.chains?.[String(t.chainId)]?.contracts?.map((e) => ({
		name: e.name,
		role: e.role,
		address: e.address,
		abi: new URL(e.abi, Y.siteUrl).href,
		explorer: `${t.explorer}/address/${e.address}`
	})) ?? [];
	return {
		chainId: t.chainId,
		name: t.name,
		feesPaidIn: t.native,
		explorer: t.explorer,
		testnet: t.testnet,
		contracts: n,
		sameAddressOnEveryNetwork: Object.entries(Q0.stack).filter(([e]) => e !== "comment").map(([e, t]) => ({
			name: e,
			address: t
		}))
	};
}
async function vy(e, t) {
	let n = (await cy()).chains[String(e)];
	if (!n) return { refusal: `Chain ${e} has no published contracts.` };
	let r = n.contracts.filter((e) => e.name.toLowerCase() === t.toLowerCase());
	if (r.length > 1) return { refusal: `${t} has ${r.length} addresses on this network; pass the address instead: ${r.map((e) => e.address).join(", ")}.` };
	let i = r[0] ?? (L(t) ? n.contracts.find((e) => e.address.toLowerCase() === t.toLowerCase()) : void 0);
	if (i) return {
		name: i.name,
		address: i.address,
		abi: await uy(i.abi)
	};
	if (!L(t)) return { refusal: `${t} isn't a contract in Gobha's registry. Use a registry name or a Gobha account address.` };
	let a = I(t), o = await hv(e, a);
	if (o.gobha) {
		let e = o.gobha.level === 512 ? "QuantumAccount512" : "QuantumAccount1024", t = n.perUser.find((t) => t.name === e);
		return {
			name: `${e} (user account)`,
			address: a,
			abi: await uy(t.abi)
		};
	}
	try {
		let t = await uy(n.perUser.find((e) => e.name === "Recoverable").abi), r = await lv(e).readContract({
			address: a,
			abi: t,
			functionName: "getRecoverableAccount"
		}), i = await hv(e, r);
		if (i.gobha) {
			let o = await uy(n.perUser.find((e) => e.name === (i.gobha.level === 512 ? "QuantumAccount512" : "QuantumAccount1024")).abi);
			if ((await lv(e).readContract({
				address: r,
				abi: o,
				functionName: "getRecoverables"
			})).some((e) => e.toLowerCase() === a.toLowerCase())) return {
				name: "Recoverable (recovery contract)",
				address: a,
				abi: t
			};
		}
	} catch {}
	return { refusal: "That address isn't a published Gobha contract, a Gobha account, or a recovery contract listed by one. read_contract only reads those." };
}
async function yy(e) {
	let t = await vy(e.chainId, e.contract);
	if ("refusal" in t) return iy(t.refusal, "contract");
	let n = t.abi.filter((t) => t.type === "function" && t.name === e.function);
	if (!n.length) return iy(`${t.name} has no function ${e.function}.`, "function");
	let r = e.args ?? [], i = n.find((e) => e.inputs.length === r.length) ?? n[0];
	if (i.stateMutability !== "view" && i.stateMutability !== "pure") return iy(`${e.function} can change state; read_contract only calls view and pure functions.`, "function");
	let a;
	try {
		a = Hi({
			abi: [i],
			functionName: i.name,
			args: r
		});
	} catch (e) {
		return iy(`The arguments don't match ${i.name}(${i.inputs.map((e) => e.type).join(",")}): ${e.shortMessage ?? e.message}`, "args");
	}
	let o = lv(e.chainId), [s, c] = await Promise.all([o.call({
		to: t.address,
		data: a
	}), o.getBlockNumber()]), l = kd({
		abi: [i],
		functionName: i.name,
		data: s.data ?? "0x"
	});
	return {
		ok: !0,
		contract: t.name,
		address: t.address,
		function: `${i.name}(${i.inputs.map((e) => e.type).join(",")})`,
		value: ay(l),
		asOfBlock: Number(c)
	};
}
var by = (e = "Network chain ID.") => ({
	type: "integer",
	enum: ry,
	description: e
}), xy = {
	type: "string",
	minLength: 42,
	maxLength: 42,
	description: "0x address, 40 hex characters."
}, Sy = ["*"];
function Cy(e) {
	let t = (t) => e ? {
		...t,
		availability: "bridge",
		callerOrigins: Sy
	} : t, n = [];
	return e || (n.push({
		name: "get_site_facts",
		description: "Gobha's product facts: description, networks, install links, contact, legal page links, recovery limits, Falcon levels, what's on sale. Call it for any general question about Gobha.",
		effect: "read",
		inputSchema: {
			type: "object",
			properties: {},
			additionalProperties: !1
		},
		execute: gy
	}), n.push({
		name: "search_site",
		description: "Search the published pages of gobhawallet.com. Returns passages with their page URL. Call it before answering how-to, feature, safety or beginner questions; answer only from the passages and link the page. Use section \"learn\" for beginner safety questions.",
		effect: "read",
		inputSchema: {
			type: "object",
			additionalProperties: !1,
			required: ["query"],
			properties: {
				query: {
					type: "string",
					minLength: 2,
					maxLength: 200,
					description: "Search words."
				},
				section: {
					type: "string",
					enum: ["all", "learn"],
					description: "Limit to the /learn pages."
				}
			}
		},
		execute: my
	}), n.push({
		name: "search_legal",
		description: "Search a dated snapshot of the four legal pages on cointrol.co (Terms, Privacy, Risk Disclosure, Non-Custodial Disclosure). Call it for refunds, data, liability or terms questions.",
		effect: "read",
		inputSchema: {
			type: "object",
			additionalProperties: !1,
			required: ["query"],
			properties: { query: {
				type: "string",
				minLength: 2,
				maxLength: 200,
				description: "Search words."
			} }
		},
		execute: hy
	}), n.push({
		name: "lookup_transaction",
		description: "Look up a transaction hash: what was sent, to whom, on which network, then an address check of each recipient on that network. Use for \"I sent it to the wrong place\" questions. Omit chainId to search every supported network.",
		effect: "read",
		timeoutMs: 6e4,
		inputSchema: {
			type: "object",
			additionalProperties: !1,
			required: ["hash"],
			properties: {
				hash: {
					type: "string",
					minLength: 66,
					maxLength: 66,
					description: "0x transaction hash, 64 hex characters."
				},
				chainId: by("Network it was sent on, if known.")
			}
		},
		execute: async (e) => {
			if (!/^0x[0-9a-fA-F]{64}$/.test(e.hash)) return iy("That isn't a transaction hash: 0x followed by 64 hex characters.", "hash");
			let t = e.chainId ? await wv(e.chainId, e.hash) : await Tv(e.hash), n = t.found ? [] : "unchecked" in t ? t.unchecked : t.reason === "RPC_FAILURE" ? [t.chainName] : [];
			if (n.length) return {
				found: !1,
				unchecked: n,
				note: "The networks in unchecked didn't answer, so the transaction may still be there. Don't say it doesn't exist. Suggest trying again in a minute or using a block explorer."
			};
			if (!t.found) return {
				found: !1,
				note: "Not found on the networks searched. Ask which network it was sent on, and check the hash was copied whole."
			};
			let r = [...new Set([t.to, ...t.transfers.map((e) => e.to)].filter(Boolean))], i = await Promise.all(r.map((e) => gv(e, t.chainId)));
			return ay({
				...t,
				recipientChecks: i.map((e) => ({
					address: e.address,
					...e.results[0],
					explanation: ev(e.results[0])
				}))
			});
		}
	}), n.push({
		name: "read_token_metadata",
		description: "Read a token contract's name, symbol and decimals on a network (eth_call only). Use to check whether a token someone sent is what it claims.",
		effect: "read",
		inputSchema: {
			type: "object",
			additionalProperties: !1,
			required: ["chainId", "address"],
			properties: {
				chainId: by(),
				address: xy
			}
		},
		execute: async (e) => L(e.address) ? ay(await Sv(e.chainId, e.address)) : iy("That isn't a valid address.", "address")
	})), n.push(t({
		name: "address_check",
		description: "Check an address before anyone sends to it. Returns a verdict per network decided by code (OK, STOP, CAUTION, UNKNOWN) with a reason and a plain explanation. Never change or soften a verdict. Call it whenever an address appears; pass chainId when the network is known, or omit it to check every supported network.",
		effect: "read",
		timeoutMs: 6e4,
		inputSchema: {
			type: "object",
			additionalProperties: !1,
			required: ["address"],
			properties: {
				address: {
					type: "string",
					minLength: 1,
					maxLength: 100,
					description: "The address the visitor gave, as given."
				},
				chainId: {
					type: "integer",
					minimum: 1,
					maximum: 999999999,
					description: "The network's chain ID, if known (it may be unsupported, e.g. 10 for Optimism)."
				}
			}
		},
		execute: async (e) => {
			let t = await gv(e.address.trim(), e.chainId);
			return {
				address: t.address,
				checkedAt: t.checkedAt,
				results: t.results.map((e) => ({
					...e,
					explanation: ev(e)
				}))
			};
		}
	})), n.push(t({
		name: "inspect_account",
		description: "For an address on one network: is it a Gobha account, its Falcon level, its public-key size, and its recovery set-up (number of recovery contracts, each with threshold and participant count; never the participants' addresses). Read live from the chain.",
		effect: "read",
		timeoutMs: 6e4,
		inputSchema: {
			type: "object",
			additionalProperties: !1,
			required: ["chainId", "address"],
			properties: {
				chainId: by(),
				address: xy
			}
		},
		execute: async (e) => L(e.address) ? ay(await _v(e.chainId, e.address)) : iy("That isn't a valid address.", "address")
	})), n.push(t({
		name: "get_networks",
		description: "Gobha's supported networks. With chainId: that network's published contracts (name, role, address, ABI URL, explorer link).",
		effect: "read",
		inputSchema: {
			type: "object",
			additionalProperties: !1,
			properties: { chainId: by("Optional network for its contract list.") }
		},
		execute: _y
	})), n.push(t({
		name: "verify_contracts",
		description: "Prove Gobha's contracts are deployed as published on one network: reads the code at each published address live and compares its hash with the registry. Returns each contract with hasCode and match.",
		effect: "read",
		timeoutMs: 6e4,
		inputSchema: {
			type: "object",
			additionalProperties: !1,
			required: ["chainId"],
			properties: { chainId: {
				type: "integer",
				enum: ny,
				description: "Mainnet chain ID."
			} }
		},
		execute: async (e) => {
			let t = await cy().catch(() => null), n = {};
			for (let r of t?.chains?.[String(e.chainId)]?.contracts ?? []) r.codeHash && (n[r.address.toLowerCase()] = r.codeHash);
			let r = await vv(e.chainId, n);
			return {
				...r,
				allMatch: r.checks.every((e) => e.hasCode && e.match !== !1)
			};
		}
	})), n.push(t({
		name: "get_sponsored_caps",
		description: "The most a sponsored transaction may cost in fees on a network, per Falcon level, read live from each Transaction Paymaster (getMaxGasLimit) and compared with the figure in the Terms. Report matchesPublished; if false, say the on-chain value is what applies and the Terms differ.",
		effect: "read",
		timeoutMs: 3e4,
		inputSchema: {
			type: "object",
			additionalProperties: !1,
			required: ["chainId"],
			properties: { chainId: {
				type: "integer",
				enum: ny,
				description: "Mainnet chain ID."
			} }
		},
		execute: async (e) => ay(await xv(e.chainId))
	})), n.push(t({
		name: "read_contract",
		description: "Call a view or pure function on a Gobha contract (registry name such as QuantumAccountFactory1024, TransactionPaymaster or CointrolPaymentGateway, or an address of a Gobha account or its recovery contract). eth_call only; never sends a transaction. Returns decoded values and the block.",
		effect: "read",
		timeoutMs: 3e4,
		inputSchema: {
			type: "object",
			additionalProperties: !1,
			required: [
				"chainId",
				"contract",
				"function"
			],
			properties: {
				chainId: {
					type: "integer",
					enum: ny,
					description: "Mainnet chain ID."
				},
				contract: {
					type: "string",
					minLength: 2,
					maxLength: 60,
					description: "Registry name, or an address."
				},
				function: {
					type: "string",
					minLength: 1,
					maxLength: 60,
					description: "Function name from the contract's ABI."
				},
				args: {
					type: "array",
					maxItems: 6,
					items: {
						type: "string",
						maxLength: 100
					},
					description: "Arguments as strings, in order."
				}
			}
		},
		execute: yy
	})), n.push(t({
		name: "inspect_share",
		description: "Decode a Gobha share (text starting cointrol://share/v1/, or a share file's JSON) and list findings decided by code (STOP, CAUTION, INFO). Explain the findings; never add, remove or downgrade one. Purchase codes, their hashes and emails are never returned.",
		effect: "read",
		timeoutMs: 6e4,
		inputSchema: {
			type: "object",
			additionalProperties: !1,
			required: ["text"],
			properties: { text: {
				type: "string",
				minLength: 1,
				maxLength: 2e5,
				description: "The share text or file content, as given."
			} }
		},
		execute: async (t) => {
			let n = await Qv(t.text, { forPeer: e });
			return ay({
				ok: n.ok,
				type: n.type,
				summary: n.summary,
				findings: n.findings,
				fields: n.modelFields,
				refused: n.refused
			});
		}
	})), n;
}
function wy(e) {
	return (t) => {
		for (let n of Cy(e)) t.register(n);
	};
}
// src/agents/bridge-actions.entry.ts
var Ty = wy(!0);
export { Ty as registerActions };
