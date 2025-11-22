"use strict";
( () => {
    var RT = Object.create;
    var zs = Object.defineProperty;
    var wT = Object.getOwnPropertyDescriptor;
    var qT = Object.getOwnPropertyNames;
    var zT = Object.getPrototypeOf
      , jT = Object.prototype.hasOwnProperty;
    var i = (e, t) => zs(e, "name", {
        value: t,
        configurable: !0
    });
    var b = (e, t) => () => (t || e((t = {
        exports: {}
    }).exports, t),
    t.exports);
    var UT = (e, t, n, a) => {
        if (t && typeof t == "object" || typeof t == "function")
            for (let r of qT(t))
                !jT.call(e, r) && r !== n && zs(e, r, {
                    get: () => t[r],
                    enumerable: !(a = wT(t, r)) || a.enumerable
                });
        return e
    }
    ;
    var M = (e, t, n) => (n = e != null ? RT(zT(e)) : {},
    UT(t || !e || !e.__esModule ? zs(n, "default", {
        value: e,
        enumerable: !0
    }) : n, e));
    var Bl = b(js => {
        "use strict";
        Object.defineProperty(js, "__esModule", {
            value: !0
        });
        js.doOnce = HT;
        var Zh = new WeakSet;
        function HT(e, t) {
            Zh.has(e) || (t(),
            Zh.add(e))
        }
        i(HT, "doOnce")
    }
    );
    var Ar = b(Qi => {
        "use strict";
        Object.defineProperty(Qi, "__esModule", {
            value: !0
        });
        Qi.logDeprecationWarning = Ih;
        Qi.giveDeprecationWarning = BT;
        Qi.deprecatedAlias = PT;
        var kh = Bl();
        function Ih(e) {
            (0,
            kh.doOnce)(e.marker, () => {
                let {oldName: t, newName: n} = e;
                console.warn(n !== void 0 ? `'${t}' is deprecated, use '${n}' instead` : `'${t}' is deprecated`)
            }
            )
        }
        i(Ih, "logDeprecationWarning");
        function BT(e, t) {
            return Ih({
                marker: e,
                oldName: e.name,
                newName: t?.name
            }),
            e
        }
        i(BT, "giveDeprecationWarning");
        function PT(e, t, n=t.name) {
            let a = {}
              , r = i( () => void console.warn(`'${e}' is deprecated, use '${n}' instead`), "logWarning")
              , u = {};
            function l(o) {
                u[o] = (...c) => (u[o] = void 0,
                (0,
                kh.doOnce)(a, r),
                Reflect[o](...c))
            }
            return i(l, "addTrap"),
            l("get"),
            l("set"),
            l("apply"),
            l("construct"),
            new Proxy(t,u)
        }
        i(PT, "deprecatedAlias")
    }
    );
    var Ct = b(at => {
        "use strict";
        Object.defineProperty(at, "__esModule", {
            value: !0
        });
        at.__unsafeAssert = at.ensures = at.requires = at.swear = at.assert = void 0;
        at.AssertionFunction = Pl;
        function KT(e) {
            return typeof e == "function" && e.prototype instanceof Error
        }
        i(KT, "isUnaryErrorConstructor");
        function Jh(e) {
            return typeof e == "function" ? e() : e
        }
        i(Jh, "unlazy");
        function Pl(e, t) {
            return i(function(a, r, u) {
                if (!a) {
                    let l, o;
                    throw KT(r) ? (l = r,
                    o = Jh(u) ?? t) : (l = e,
                    o = Jh(r) ?? t),
                    new l(o)
                }
            }, "__assert")
        }
        i(Pl, "AssertionFunction");
        at.assert = Pl(Error, "Assertion failed.");
        at.swear = at.assert;
        at.requires = Pl(Error, "Pre-condition was not met.");
        at.ensures = Pl(Error, "Post-condition was not met.");
        var LT = i( () => {}
        , "__unsafeAssert");
        at.__unsafeAssert = LT
    }
    );
    var ki = b(Ua => {
        "use strict";
        Object.defineProperty(Ua, "__esModule", {
            value: !0
        });
        Ua.guard = Ua.Exception = void 0;
        Ua.mildPanic = VT;
        var GT = Ct()
          , Zi = class extends Error {
            static{i(this, "Exception")
            }__isException = !0
        }
        ;
        Ua.Exception = Zi;
        Ua.guard = (0,
        GT.AssertionFunction)(Zi, "Guard failed.");
        function VT(e) {
            throw new Zi(e)
        }
        i(VT, "mildPanic")
    }
    );
    var Wt = b(U => {
        "use strict";
        Object.defineProperty(U, "__esModule", {
            value: !0
        });
        U.freeze = U.assign = U.entries = U.fromEntries = U.freezeObject = U.assignObject = U.ownStringProperties = U.ownSymbolKeys = U.ownStringKeys = U.ownKeys = U.hasOwnProperty = U.hasProperty = U.getOwnPropertyDescriptor = U.deleteProperty = U.defineProperties = U.defineProperty = U.setPrototypeOf = U.getPrototypeOf = U.createObject = U.create = void 0;
        var Ii = Ar()
          , {defineProperty: YT, defineProperties: XT, hasOwn: QT, create: Fh, freeze: $h, assign: Wh, getPrototypeOf: ZT, setPrototypeOf: kT, getOwnPropertyDescriptor: IT, getOwnPropertyNames: JT, getOwnPropertySymbols: FT, entries: ey, fromEntries: $T} = Object;
        U.defineProperty = YT;
        U.defineProperties = XT;
        U.hasOwnProperty = QT;
        U.createObject = Fh;
        U.freezeObject = $h;
        U.assignObject = Wh;
        U.getPrototypeOf = ZT;
        U.setPrototypeOf = kT;
        U.getOwnPropertyDescriptor = IT;
        U.ownStringKeys = JT;
        U.ownSymbolKeys = FT;
        U.ownStringProperties = ey;
        var {ownKeys: WT, has: eA, deleteProperty: tA} = Reflect;
        U.ownKeys = WT;
        U.hasProperty = eA;
        U.deleteProperty = tA;
        var nA = (0,
        Ii.deprecatedAlias)("create", Fh, "createObject");
        U.create = nA;
        var aA = (0,
        Ii.deprecatedAlias)("freeze", $h, "freezeObject");
        U.freeze = aA;
        var rA = (0,
        Ii.deprecatedAlias)("assign", Wh, "assignObject");
        U.assign = rA;
        var iA = (0,
        Ii.deprecatedAlias)("entries", ey, "ownStringProperties");
        U.entries = iA;
        var uA = (0,
        Ii.deprecatedAlias)("fromEntries", $T, "Object.fromEntries");
        U.fromEntries = uA
    }
    );
    var Mr = b(Us => {
        "use strict";
        Object.defineProperty(Us, "__esModule", {
            value: !0
        });
        Us.HasInstance_inject = cA;
        var ty = Wt()
          , lA = "hasInstance"
          , oA = Symbol.hasInstance;
        function cA(e, t) {
            let n = {
                configurable: !0,
                value: t
            };
            return (0,
            ty.defineProperty)(e, lA, n),
            (0,
            ty.defineProperty)(e, oA, n),
            e
        }
        i(cA, "HasInstance_inject")
    }
    );
    var Qt = b(F => {
        "use strict";
        Object.defineProperty(F, "__esModule", {
            value: !0
        });
        F.isErrorNumber = F.isNaN = F.isFinite = F.isInteger = void 0;
        F.isUndefined = pA;
        F.isNull = hA;
        F.isBoolean = yA;
        F.isSymbol = gA;
        F.isString = vA;
        F.isNatural = bA;
        F.isNonZeroNatural = SA;
        F.isNumber = _A;
        F.isObject = ny;
        F.isArray = OA;
        F.isFunction = EA;
        F.isError = ay;
        F.isOk = TA;
        F.isUnknown = AA;
        F.isAny = MA;
        var {isSafeInteger: sA, isFinite: fA, isNaN: dA} = Number
          , {isArray: mA} = Array;
        function pA(e) {
            return e === void 0
        }
        i(pA, "isUndefined");
        function hA(e) {
            return e === null
        }
        i(hA, "isNull");
        function yA(e) {
            return typeof e == "boolean"
        }
        i(yA, "isBoolean");
        function gA(e) {
            return typeof e == "symbol"
        }
        i(gA, "isSymbol");
        function vA(e) {
            return typeof e == "string"
        }
        i(vA, "isString");
        F.isInteger = sA;
        function bA(e) {
            return (0,
            F.isInteger)(e) && e >= 0
        }
        i(bA, "isNatural");
        function SA(e) {
            return (0,
            F.isInteger)(e) && e >= 1
        }
        i(SA, "isNonZeroNatural");
        F.isFinite = fA;
        F.isNaN = dA;
        F.isErrorNumber = F.isNaN;
        function _A(e) {
            return typeof e == "number" && !(0,
            F.isNaN)(e)
        }
        i(_A, "isNumber");
        function ny(e) {
            return typeof e == "object" && e !== null
        }
        i(ny, "isObject");
        function OA(e) {
            return mA(e)
        }
        i(OA, "isArray");
        function EA(e) {
            return typeof e == "function"
        }
        i(EA, "isFunction");
        function ay(e) {
            return ny(e) && e instanceof Error
        }
        i(ay, "isError");
        function TA(e) {
            return !ay(e)
        }
        i(TA, "isOk");
        function AA(e) {
            return !0
        }
        i(AA, "isUnknown");
        function MA(e) {
            return !0
        }
        i(MA, "isAny")
    }
    );
    var iy = b(ry => {
        "use strict";
        Object.defineProperty(ry, "__esModule", {
            value: !0
        })
    }
    );
    var Bs = b(Hs => {
        "use strict";
        Object.defineProperty(Hs, "__esModule", {
            value: !0
        });
        Hs.SameValueZero = xA;
        var {isNaN: uy} = Number;
        function xA(e, t) {
            return e === t || uy(e) && uy(t)
        }
        i(xA, "SameValueZero")
    }
    );
    var oy = b(kn => {
        "use strict";
        Object.defineProperty(kn, "__esModule", {
            value: !0
        });
        kn.TimeoutError = void 0;
        kn.runTask = DA;
        kn.queueTask = CA;
        kn.sleep = ly;
        kn.timeout = NA;
        function DA(e) {
            return e()
        }
        i(DA, "runTask");
        function CA(e, t=0) {
            setTimeout(e, t)
        }
        i(CA, "queueTask");
        function ly(e) {
            return new Promise(t => setTimeout(t, e))
        }
        i(ly, "sleep");
        var Kl = class extends Error {
            static{i(this, "TimeoutError")
            }
        }
        ;
        kn.TimeoutError = Kl;
        async function NA(e) {
            throw await ly(e),
            new Kl
        }
        i(NA, "timeout")
    }
    );
    var cy = b(Ps => {
        "use strict";
        Object.defineProperty(Ps, "__esModule", {
            value: !0
        });
        Ps.implies = RA;
        function RA(e, t) {
            return !e || t
        }
        i(RA, "implies")
    }
    );
    var fy = b(Ks => {
        "use strict";
        Object.defineProperty(Ks, "__esModule", {
            value: !0
        });
        Ks.Date_toHHmm = wA;
        function sy(e) {
            return e.toString().padStart(2, "0")
        }
        i(sy, "clockDigit");
        function wA(e) {
            return `${sy(e.getHours())}:${sy(e.getMinutes())}`
        }
        i(wA, "Date_toHHmm")
    }
    );
    var dy = b(Ll => {
        "use strict";
        Object.defineProperty(Ll, "__esModule", {
            value: !0
        });
        Ll.defer = void 0;
        Ll.defer = Promise.withResolvers.bind(Promise)
    }
    );
    var en = b(Ye => {
        "use strict";
        Object.defineProperty(Ye, "__esModule", {
            value: !0
        });
        Ye.alwaysUndefined = Ye.alwaysFalse = Ye.alwaysTrue = Ye.constant = Ye.identity = void 0;
        Ye.pass = jA;
        var qA = i(e => e, "identity");
        Ye.identity = qA;
        var zA = i(e => t => e, "constant");
        Ye.constant = zA;
        Ye.alwaysTrue = (0,
        Ye.constant)(!0);
        Ye.alwaysFalse = (0,
        Ye.constant)(!1);
        Ye.alwaysUndefined = (0,
        Ye.constant)(void 0);
        function jA(...e) {}
        i(jA, "pass")
    }
    );
    var Gs = b(Ls => {
        "use strict";
        Object.defineProperty(Ls, "__esModule", {
            value: !0
        });
        Ls.nameof = HA;
        var UA = Ct();
        function HA(e) {
            let t = Object.keys(e);
            return (0,
            UA.requires)(t.length === 1, "'object' must have exactly 1 own enumerable property."),
            t[0]
        }
        i(HA, "nameof")
    }
    );
    var Vl = b(tn => {
        "use strict";
        Object.defineProperty(tn, "__esModule", {
            value: !0
        });
        tn.Function_setHasInstance = void 0;
        tn.negate = KA;
        tn.ylppa = LA;
        tn.createFactory = GA;
        tn.Function_includeProperties = VA;
        tn.Function_setName = my;
        tn.Function_setNameOf = YA;
        var Gl = Wt()
          , BA = Gs()
          , PA = Mr();
        function KA(e) {
            return t => !e(t)
        }
        i(KA, "negate");
        function LA(...e) {
            return t => t(...e)
        }
        i(LA, "ylppa");
        function GA(e) {
            return (...t) => new e(...t)
        }
        i(GA, "createFactory");
        function VA(e, t) {
            let n = (0,
            Gl.getPrototypeOf)(e);
            return (0,
            Gl.setPrototypeOf)(t, n),
            (0,
            Gl.setPrototypeOf)(e, t),
            e
        }
        i(VA, "Function_includeProperties");
        function my(e, t) {
            (0,
            Gl.defineProperty)(e, "name", {
                configurable: !0,
                enumerable: !1,
                writable: !1,
                value: t
            })
        }
        i(my, "Function_setName");
        function YA(e) {
            let t = (0,
            BA.nameof)(e)
              , n = e[t];
            n && my(n, t)
        }
        i(YA, "Function_setNameOf");
        tn.Function_setHasInstance = PA.HasInstance_inject
    }
    );
    var Ys = b(Vs => {
        "use strict";
        Object.defineProperty(Vs, "__esModule", {
            value: !0
        });
        Vs.Newtype = XA;
        var g6 = Symbol("Newtype");
        function XA(e, t) {
            return e
        }
        i(XA, "Newtype")
    }
    );
    var Yl = b(Qs => {
        "use strict";
        Object.defineProperty(Qs, "__esModule", {
            value: !0
        });
        Qs.NewtypeChecker = IA;
        var QA = Mr()
          , Xs = en()
          , ZA = Vl()
          , kA = Ys()
          , py = Ct();
        function IA(e, t) {
            let {constrain: n, normalize: a=Xs.identity, isValid: r=Xs.alwaysTrue, refine: u=r} = t;
            a !== Xs.identity && console.warn("'normalize' parameter of 'NewtypeChecker' is deprecated");
            let l = i(c => ((0,
            py.swear)(n(c), () => `'${String(c)}' can never be an instance of ${e}.`),
            c = a(c),
            (0,
            py.swear)(u(c), () => `'${String(c)}' is not a valid instance of ${e}.`),
            (0,
            kA.Newtype)(c, e)), "factory")
              , o = i(c => n(c) && u(a(c)), "checker");
            return (0,
            QA.HasInstance_inject)(l, o),
            (0,
            ZA.Function_setName)(l, e),
            l
        }
        i(IA, "NewtypeChecker")
    }
    );
    var hy = b(Ha => {
        "use strict";
        Object.defineProperty(Ha, "__esModule", {
            value: !0
        });
        Ha.isHref = Ha.Href = void 0;
        var JA = Yl()
          , FA = Qt();
        Ha.Href = (0,
        JA.NewtypeChecker)("Href", {
            constrain: FA.isString,
            refine: i(e => URL.canParse(e), "refine")
        });
        Ha.isHref = Ha.Href.hasInstance
    }
    );
    var yy = b(Zs => {
        "use strict";
        Object.defineProperty(Zs, "__esModule", {
            value: !0
        });
        Zs.InstanceOwner_hasInstance = $A;
        function $A(e, t) {
            return t instanceof e
        }
        i($A, "InstanceOwner_hasInstance")
    }
    );
    var ks = b(Xl => {
        "use strict";
        Object.defineProperty(Xl, "__esModule", {
            value: !0
        });
        Xl.combine = WA;
        Xl.primary = e2;
        function gy(e) {
            return typeof e == "object" && e !== null && Symbol.iterator in e
        }
        i(gy, "isIterableObject");
        function WA(e) {
            return e == null ? [] : gy(e) ? [...e] : [e]
        }
        i(WA, "combine");
        function e2(e) {
            if (e != null)
                if (gy(e)) {
                    let[t] = e;
                    return t
                } else
                    return e
        }
        i(e2, "primary")
    }
    );
    var Ji = b(Is => {
        "use strict";
        Object.defineProperty(Is, "__esModule", {
            value: !0
        });
        Is.typeof_withNull = t2;
        function t2(e) {
            return e === null ? "null" : typeof e
        }
        i(t2, "typeof_withNull")
    }
    );
    var Ql = b(Js => {
        "use strict";
        Object.defineProperty(Js, "__esModule", {
            value: !0
        });
        Js.getDescriptiveName = c2;
        var n2 = Ji()
          , a2 = Qt()
          , vy = "constructor"
          , r2 = {}.constructor.name;
        function i2(e) {
            if (typeof e == "function" && e.name)
                return e.name
        }
        i(i2, "tryGetFunctionName");
        var u2 = ["name", "title", "key", "id", Symbol.toStringTag];
        function l2(e) {
            let t;
            for (let n of u2)
                if (n in e && (t = e[n]) && typeof t == "string")
                    return t
        }
        i(l2, "tryNameLikeProperties");
        function o2(e) {
            let t;
            if (vy in e && (t = e[vy]) && typeof t == "function")
                return t.name ? t.name !== r2 ? t.name : void 0 : "(anonymous constructor)"
        }
        i(o2, "tryGetConstructorName");
        function c2(e) {
            let t;
            return (0,
            a2.isObject)(e) && (t = i2(e) || l2(e) || o2(e)) ? t : (0,
            n2.typeof_withNull)(e)
        }
        i(c2, "getDescriptiveName")
    }
    );
    var by = b(Fs => {
        "use strict";
        Object.defineProperty(Fs, "__esModule", {
            value: !0
        });
        Fs.UnionMatcher = f2;
        var s2 = Ql();
        function f2(e) {
            return (t, ...n) => {
                let a = t.kind
                  , r = e[a];
                if (typeof r != "function") {
                    let u = (0,
                    s2.getDescriptiveName)(e);
                    throw new Error(`${u} is missing case for '${a}'.`)
                }
                return r.call(e, t, ...n)
            }
        }
        i(f2, "UnionMatcher")
    }
    );
    var $s = b(In => {
        "use strict";
        Object.defineProperty(In, "__esModule", {
            value: !0
        });
        In.flip = In.snd = In.fst = void 0;
        var d2 = i(e => e[0], "fst");
        In.fst = d2;
        var m2 = i(e => e[1], "snd");
        In.snd = m2;
        var p2 = i(e => [e[1], e[0]], "flip");
        In.flip = p2
    }
    );
    var Oy = b(Zl => {
        "use strict";
        Object.defineProperty(Zl, "__esModule", {
            value: !0
        });
        Zl.Uri = void 0;
        var Sy = Symbol("move")
          , h2 = class _y {
            static{i(this, "UriImpl")
            }#e;
            constructor(t, n) {
                t === Sy && n instanceof URL ? this.#e = n : this.#e = new URL(t.toString(),n?.toString())
            }
            static canParse(t, n) {
                return URL.canParse(t.toString(), n?.toString())
            }
            static parse(t, n) {
                return this.canParse(t, n) ? new this(t,n) : null
            }
            get href() {
                return this.#e.href
            }
            get hash() {
                return this.#e.hash
            }
            get host() {
                return this.#e.host
            }
            get hostname() {
                return this.#e.hostname
            }
            get password() {
                return this.#e.password
            }
            get pathname() {
                return this.#e.pathname
            }
            get port() {
                return this.#e.port
            }
            get protocol() {
                return this.#e.protocol
            }
            get search() {
                return this.#e.search
            }
            get username() {
                return this.#e.username
            }
            get origin() {
                return this.#e.origin
            }
            toJSON() {
                return this.#e.toJSON()
            }
            toString() {
                return this.#e.toString()
            }
            toUrl() {
                return new URL(this.#e)
            }
            with(t) {
                let n = this.toUrl();
                for (let a in t)
                    n[a] = t[a];
                return new _y(Sy,n)
            }
            equals(t) {
                return this.href === t.href
            }
        }
        ;
        Zl.Uri = h2
    }
    );
    var Ty = b(Ey => {
        "use strict";
        Object.defineProperty(Ey, "__esModule", {
            value: !0
        })
    }
    );
    var Ws = b(Fi => {
        "use strict";
        Object.defineProperty(Fi, "__esModule", {
            value: !0
        });
        Fi.equals = void 0;
        Fi.equalsAny = My;
        var xr = Qt();
        function Ay(e) {
            return (0,
            xr.isObject)(e) && "equals"in e && (0,
            xr.isFunction)(e.equals) && e.equals.length === 1
        }
        i(Ay, "isEquatableObject");
        function y2(e, t) {
            return Ay(e) && Ay(t) && e.equals === t.equals ? !!e.equals(t) : e === t
        }
        i(y2, "equalsObject");
        function My(e, t) {
            return e === t || (0,
            xr.isErrorNumber)(e) && (0,
            xr.isErrorNumber)(t) || (0,
            xr.isObject)(e) && (0,
            xr.isObject)(t) && y2(e, t)
        }
        i(My, "equalsAny");
        Fi.equals = My
    }
    );
    var Cy = b(ae => {
        "use strict";
        Object.defineProperty(ae, "__esModule", {
            value: !0
        });
        ae.check = void 0;
        var xy = Ql()
          , Dy = Bs()
          , g2 = Ws()
          , v2 = i(function(t, n) {
            if (!(0,
            Dy.SameValueZero)(t, n))
                throw new Error(`Expected '${n}', actual: '${t}'`)
        }, "checkBuiltinEquals");
        ae.check = v2;
        ae.check.same = i(function(t, n) {
            if (!(0,
            Dy.SameValueZero)(t, n))
                throw new Error(`Expected ${t} to be the same as '${n}'.`)
        }, "checkBuiltinEquals");
        ae.check.areIdentical = ae.check.same;
        ae.check.equals = i(function(t, n) {
            if (!(0,
            g2.equalsAny)(t, n))
                throw new Error(`Expected ${n}, actual: ${t}`)
        }, "checkExtensibleEquals");
        ae.check.areEqual = ae.check.equals;
        ae.check.instanceOf = i(function(t, n) {
            if (!(t instanceof n)) {
                let a = (0,
                xy.getDescriptiveName)(n)
                  , r = (0,
                xy.getDescriptiveName)(t);
                throw new Error(`Expected instance of ${a}, actual: ${r}.`)
            }
        }, "checkInstanceOf");
        ae.check.is = ae.check.instanceOf;
        ae.check.isInstanceOf = ae.check.instanceOf;
        ae.check.ok = i(function(t) {
            if (!t)
                throw new Error(`Expected '${t}' to be truthy.`)
        }, "checkIsTrue");
        ae.check.isTrue = ae.check.ok;
        ae.check.notOk = i(function(t) {
            if (t)
                throw new Error(`Expected '${t}' to be falsy.`)
        }, "checkIsFalse");
        ae.check.isFalse = ae.check.notOk;
        ae.check.isDefined = i(function(t) {
            if (t === void 0)
                throw new Error("Expected value to be defined.")
        }, "checkIsDefined");
        ae.check.isUndefined = i(function(t) {
            if (t !== void 0)
                throw new Error(`Expected '${t}' to be undefined.`)
        }, "checkIsUndefined");
        ae.check.matches = i(function(t, n) {
            if (n.global)
                throw new Error("Pattern must be non-global.");
            if (n.sticky)
                throw new Error("Pattern must be non-sticky.");
            if (!n.test(t))
                throw new Error(`Expected '${t}' to match ${n}.`)
        }, "matchesRegExp");
        ae.check.throws = i(function(t) {
            try {
                t()
            } catch {
                return
            }
            throw new Error("Expected function to throw.")
        }, "checkThrows");
        ae.check.throwsInstanceOf = i(function(t, n) {
            try {
                n()
            } catch (a) {
                ae.check.instanceOf(a, t);
                return
            }
            throw new Error("Expected function to throw.")
        }, "checkThrowsInstanceOf")
    }
    );
    var kl = b(ef => {
        "use strict";
        Object.defineProperty(ef, "__esModule", {
            value: !0
        });
        ef.getConstructorName = b2;
        function b2(e) {
            switch (typeof e) {
            case "undefined":
                return "undefined";
            case "function":
            case "object":
                return e?.constructor?.name ?? "null";
            default:
                return typeof e
            }
        }
        i(b2, "getConstructorName")
    }
    );
    var wy = b(Ba => {
        "use strict";
        Object.defineProperty(Ba, "__esModule", {
            value: !0
        });
        Ba.printError = void 0;
        Ba.throwableToError = E2;
        Ba.formatThrowable = Ny;
        Ba.printThrowable = Ry;
        var S2 = kl()
          , _2 = Ar()
          , O2 = ki();
        function E2(e) {
            if (e instanceof Error)
                return e;
            {
                let n = `expected Error, received ${(0,
                S2.getConstructorName)(e)} (${e})`;
                return new TypeError(n,{
                    cause: e
                })
            }
        }
        i(E2, "throwableToError");
        function Ny(e) {
            return e instanceof O2.Exception && e.message || e instanceof Error && e.stack || String(e)
        }
        i(Ny, "formatThrowable");
        function Ry(e) {
            console.error(Ny(e))
        }
        i(Ry, "printThrowable");
        Ba.printError = (0,
        _2.deprecatedAlias)("printError", Ry)
    }
    );
    var Zt = b(Pa => {
        "use strict";
        Object.defineProperty(Pa, "__esModule", {
            value: !0
        });
        Pa.neverPanic = void 0;
        Pa.abstract = qy;
        Pa.panic = A2;
        Pa.unreachable = zy;
        var T2 = Bl();
        function qy() {
            throw (0,
            T2.doOnce)(qy, () => {
                console.warn("'abstract' is deprecated, use '__NOT_IMPLENTED' instead")
            }
            ),
            new Error("This method is abstract.")
        }
        i(qy, "abstract");
        function A2(e) {
            throw new Error(e)
        }
        i(A2, "panic");
        function zy(e) {
            throw new Error(`reached 'unreachable' branch for case '${e}'`)
        }
        i(zy, "unreachable");
        Pa.neverPanic = zy
    }
    );
    var Hy = b(Uy => {
        "use strict";
        Object.defineProperty(Uy, "__esModule", {
            value: !0
        });
        function M2(...e) {
            throw new Error("This is not (yet) implemented.")
        }
        i(M2, "notImplemented");
        var jy = "__NOT_IMPLEMENTED";
        Object.hasOwn(globalThis, jy) || Object.defineProperty(globalThis, jy, {
            value: M2
        })
    }
    );
    var By = b(tf => {
        "use strict";
        Object.defineProperty(tf, "__esModule", {
            value: !0
        });
        tf.isRunAsNodeCjs = x2;
        function x2() {
            return "process"in globalThis
        }
        i(x2, "isRunAsNodeCjs")
    }
    );
    var Jn = b(w => {
        "use strict";
        Object.defineProperty(w, "__esModule", {
            value: !0
        });
        w.τ = w.π = w.tau = w.pi = w.e = w.PI = w.E = w.exp = w.lb = w.ln = w.log2 = w.log10 = w.log = w.imul = w.fround = w.atan2 = w.tan = w.cos = w.sin = w.round = w.trunc = w.ceil = w.floor = w.sqrt = w.pow = w.max = w.min = w.abs = w.sign = w.random = void 0;
        w.exp10 = eM;
        w.exp2 = tM;
        var {random: D2, sign: C2, abs: N2, min: R2, max: w2, pow: q2, sqrt: z2, floor: j2, ceil: U2, trunc: H2, round: B2, sin: P2, cos: K2, tan: L2, atan2: G2, fround: V2, imul: Y2, log: Py, log10: X2, log2: Ky, exp: Q2, E: Ly, PI: Il} = Math;
        w.random = D2;
        w.sign = C2;
        w.abs = N2;
        w.min = R2;
        w.max = w2;
        w.pow = q2;
        w.sqrt = z2;
        w.floor = j2;
        w.ceil = U2;
        w.trunc = H2;
        w.round = B2;
        w.sin = P2;
        w.cos = K2;
        w.tan = L2;
        w.atan2 = G2;
        w.fround = V2;
        w.imul = Y2;
        w.log = Py;
        w.log10 = X2;
        w.log2 = Ky;
        w.exp = Q2;
        w.E = Ly;
        w.PI = Il;
        var Gy = 2 * Il
          , Z2 = Ly;
        w.e = Z2;
        var k2 = Il;
        w.pi = k2;
        var I2 = Gy;
        w.tau = I2;
        var J2 = Il;
        w.π = J2;
        var F2 = Gy;
        w.τ = F2;
        var $2 = Py;
        w.ln = $2;
        var W2 = Ky;
        w.lb = W2;
        function eM(e) {
            return 10 ** e
        }
        i(eM, "exp10");
        function tM(e) {
            return 2 ** e
        }
        i(tM, "exp2")
    }
    );
    var nf = b(Jl => {
        "use strict";
        Object.defineProperty(Jl, "__esModule", {
            value: !0
        });
        Jl.stringifyJson = rM;
        Jl.parseJson = iM;
        var {stringify: nM, parse: aM} = JSON;
        function rM(e, t, n) {
            return nM(e, t, n)
        }
        i(rM, "stringifyJson");
        function iM(e, t) {
            return aM(e, t)
        }
        i(iM, "parseJson")
    }
    );
    var rf = b(af => {
        "use strict";
        Object.defineProperty(af, "__esModule", {
            value: !0
        });
        af.RegExpNewtype = sM;
        var uM = Mr()
          , lM = Vl()
          , oM = Qt()
          , cM = Ct();
        function sM(e, t) {
            let n = i(r => (0,
            oM.isString)(r) && t.test(r), "hasInstance")
              , a = i(r => ((0,
            cM.swear)(n(r), () => `'${r}' does not match the pattern for ${e}.`),
            r), "checker");
            return (0,
            uM.HasInstance_inject)(a, n),
            (0,
            lM.Function_setName)(a, e),
            a.pattern = t,
            a
        }
        i(sM, "RegExpNewtype")
    }
    );
    var Qy = b(Dr => {
        "use strict";
        Object.defineProperty(Dr, "__esModule", {
            value: !0
        });
        Dr.markSerializable = $i;
        Dr.serializable = _M;
        Dr.serialize = TM;
        Dr.deserialize = MM;
        var uf = Wt()
          , Xy = nf()
          , Ka = Qt()
          , fM = rf()
          , dM = Ct()
          , $l = ki()
          , mM = Zt()
          , La = Symbol("serializable")
          , Vy = "prototype"
          , pM = "name"
          , Yy = "constructor"
          , Wl = "<is>"
          , eo = "<value>"
          , hM = (0,
        fM.RegExpNewtype)("QualifiedName", /^[A-Za-z0-9\$\_\.:]+$/);
        function of(e) {
            return (0,
            Ka.isFunction)(e) && Vy in e && (0,
            Ka.isObject)(e[Vy]) && La in e && (0,
            Ka.isObject)(e[La])
        }
        i(of, "isSerializableConstructor");
        function yM(e) {
            (0,
            uf.defineProperty)(e.constructor, La, {
                configurable: !0,
                enumerable: !1,
                writable: !0,
                value: e
            })
        }
        i(yM, "markSerializableConstructor");
        function gM(e) {
            return (0,
            Ka.isObject)(e) && Yy in e && of(e[Yy])
        }
        i(gM, "isSerializableObject");
        function vM(e) {
            return (0,
            Ka.isObject)(e) && Wl in e && (0,
            Ka.isString)(e[Wl]) && eo in e && (0,
            Ka.isObject)(e[eo])
        }
        i(vM, "isStoredInstance");
        var bM = i( (e, t) => ({
            ...e
        }), "defaultReplace")
          , SM = i( (e, {constructor: t}) => ((0,
        $l.guard)(typeof e == "object", "expected saved object"),
        (0,
        uf.assignObject)((0,
        uf.createObject)(t.prototype), e)), "defaultRevive");
        function $i(e, t={}) {
            let {id: n, dependencies: [...a]=[], replace: r=bM, revive: u=SM} = t
              , l = hM(n ?? e[pM])
              , o = a.filter(of);
            (0,
            dM.swear)(o.length === a.length, () => "all dependencies must be serializable"),
            yM({
                id: l,
                constructor: e,
                dependencies: o,
                replace: r,
                revive: u
            })
        }
        i($i, "markSerializable");
        function _M(e) {
            let t = e === void 0 ? [] : e instanceof Array ? e : e.dependencies ?? [];
            return (n, a) => ($i(n, {
                dependencies: t
            }),
            n)
        }
        i(_M, "serializable");
        $i(Map, {
            replace: i(e => [...e], "replace"),
            revive: i(e => new Map(e), "revive")
        });
        $i(Set, {
            replace: i(e => [...e], "replace"),
            revive: i(e => new Set(e), "revive")
        });
        $i(Date, {
            replace: i(e => e.valueOf(), "replace"),
            revive: i(e => new Date(e), "revive")
        });
        var lf = class {
            static{i(this, "SerializableRegistry")
            }store = new Map;
            register(t) {
                let n = t[La].id
                  , a = this.store.get(n);
                a !== void 0 ? a === t || (0,
                mM.panic)(`id '${n}' is already in use`) : this.store.set(n, t)
            }
            get(t) {
                return this.store.get(t)
            }
        }
        ;
        function OM(e) {
            let t = new lf
              , n = new WeakSet;
            return i(function a(r) {
                if (!n.has(r)) {
                    n.add(r),
                    t.register(r);
                    for (let u of r[La].dependencies)
                        a(u)
                }
            }, "recurse")(e),
            t
        }
        i(OM, "createSerializableRegistry");
        var Fl, EM = i( (e, t) => {
            if (gM(t)) {
                let n = t.constructor[La];
                return {
                    [Wl]: n.id,
                    [eo]: (0,
                    n.replace)(t, n)
                }
            } else
                return t
        }
        , "globalReplacer");
        function TM(e, t) {
            return (0,
            Xy.stringifyJson)(e, EM, t)
        }
        i(TM, "serialize");
        var AM = i( (e, t) => {
            if (vM(t)) {
                let n = t[Wl]
                  , a = Fl?.get(n);
                (0,
                $l.guard)(a, () => `cannot revive unregistered type '${n}'`);
                let r = a[La]
                  , u = t[eo];
                return (0,
                r.revive)(u, r)
            } else
                return t
        }
        , "globalRevive");
        function MM(e, t) {
            let n = Fl;
            try {
                (0,
                $l.guard)(of(e), () => `root constructor '${e}' must be serializable`),
                Fl = OM(e);
                let a = (0,
                Xy.parseJson)(t, AM);
                return (0,
                $l.guard)(a instanceof e, () => `root object was not an instance of ${e.name}`),
                a
            } finally {
                Fl = n
            }
        }
        i(MM, "deserialize")
    }
    );
    var ky = b(Zy => {
        "use strict";
        Object.defineProperty(Zy, "__esModule", {
            value: !0
        })
    }
    );
    var Jy = b(Iy => {
        "use strict";
        Object.defineProperty(Iy, "__esModule", {
            value: !0
        })
    }
    );
    var $y = b(Fy => {
        "use strict";
        Object.defineProperty(Fy, "__esModule", {
            value: !0
        })
    }
    );
    var Wy = b(Cr => {
        "use strict";
        Object.defineProperty(Cr, "__esModule", {
            value: !0
        });
        Cr.Any = Cr.Null = void 0;
        var cf = class extends null {
            static{i(this, "Null")
            }
        }
        ;
        Cr.Null = cf;
        var sf = class {
            static{i(this, "Any")
            }
        }
        ;
        Cr.Any = sf
    }
    );
    var e0 = b(ff => {
        "use strict";
        Object.defineProperty(ff, "__esModule", {
            value: !0
        });
        ff.isNonSymbol = xM;
        function xM(e) {
            return typeof e != "symbol"
        }
        i(xM, "isNonSymbol")
    }
    );
    var n0 = b(Ga => {
        "use strict";
        Object.defineProperty(Ga, "__esModule", {
            value: !0
        });
        Ga.satisfiesStrictly = Ga.satisfiesWeakly = void 0;
        Ga.createChecker = t0;
        var DM = Ct()
          , CM = en()
          , NM = i( () => CM.identity, "satisfiesWeakly");
        Ga.satisfiesWeakly = NM;
        function t0(e, t=DM.requires) {
            let n = i(r => (t(e(r)),
            r), "checker");
            return Object.defineProperty(n, Symbol.hasInstance, {
                value: i(r => e(r), "instanceOf")
            }),
            n
        }
        i(t0, "createChecker");
        Ga.satisfiesStrictly = t0
    }
    );
    var a0 = b(to => {
        "use strict";
        Object.defineProperty(to, "__esModule", {
            value: !0
        });
        to.isTruthy = RM;
        to.isFalsy = wM;
        function RM(e) {
            return !!e
        }
        i(RM, "isTruthy");
        function wM(e) {
            return !e
        }
        i(wM, "isFalsy")
    }
    );
    var i0 = b(r0 => {
        "use strict";
        Object.defineProperty(r0, "__esModule", {
            value: !0
        })
    }
    );
    var no = b(df => {
        "use strict";
        Object.defineProperty(df, "__esModule", {
            value: !0
        });
        df.collect = zM;
        var {from: qM} = Array;
        function zM(e) {
            return function(...t) {
                return qM(e.call(this, ...t))
            }
        }
        i(zM, "collect")
    }
    );
    var l0 = b(Wi => {
        "use strict";
        Object.defineProperty(Wi, "__esModule", {
            value: !0
        });
        Wi.isNonEmpty = u0;
        Wi.NonEmpty = jM;
        Wi.NonEmpty_last = UM;
        function u0(e) {
            return e.length > 0
        }
        i(u0, "isNonEmpty");
        function jM(e) {
            if (!u0(e))
                throw new Error("array was empty");
            return e
        }
        i(jM, "NonEmpty");
        function UM(e) {
            return e.at(-1)
        }
        i(UM, "NonEmpty_last")
    }
    );
    var c0 = b(Nr => {
        "use strict";
        Object.defineProperty(Nr, "__esModule", {
            value: !0
        });
        Nr.Record_toFunction = PM;
        Nr.Record_toDeterminer = KM;
        Nr.PartialRecord_toTotalFunction = o0;
        Nr.PartialRecord_toPartialFunction = LM;
        var HM = en()
          , BM = Zt();
        function PM(e) {
            return t => e[t]
        }
        i(PM, "Record_toFunction");
        function KM(e) {
            let t = new Map;
            for (let[n,a] of Object.entries(e))
                for (let r of a)
                    t.has(r) && (0,
                    BM.panic)(`Duplicate detected: '${r}'.`),
                    t.set(r, n);
            return n => t.get(n)
        }
        i(KM, "Record_toDeterminer");
        function o0(e, t) {
            return n => n in e ? e[n] : t(n)
        }
        i(o0, "PartialRecord_toTotalFunction");
        function LM(e) {
            return o0(e, HM.alwaysUndefined)
        }
        i(LM, "PartialRecord_toPartialFunction")
    }
    );
    var mf = b(nn => {
        "use strict";
        Object.defineProperty(nn, "__esModule", {
            value: !0
        });
        nn.Ordering_Greater = nn.Ordering_Equal = nn.Ordering_Less = void 0;
        nn.Ordering = Rr;
        var GM = Qt()
          , VM = Jn();
        function Rr(e) {
            return (0,
            VM.sign)((0,
            GM.isErrorNumber)(e) ? 0 : e)
        }
        i(Rr, "Ordering");
        (function(e) {
            e.Less = e(-1),
            e.Equal = e(0),
            e.Greater = e(1);
            function t(n) {
                return e(-n)
            }
            i(t, "invert"),
            e.invert = t
        }
        )(Rr || (nn.Ordering = Rr = {}));
        nn.Ordering_Less = Rr.Less;
        nn.Ordering_Equal = Rr.Equal;
        nn.Ordering_Greater = Rr.Greater
    }
    );
    var eu = b(Fn => {
        "use strict";
        Object.defineProperty(Fn, "__esModule", {
            value: !0
        });
        Fn.compare = void 0;
        Fn.ComparableObject_hasInstance = y0;
        Fn.compareAny = b0;
        Fn.compareIterable = ax;
        var pf = Ji()
          , s0 = Qt()
          , YM = kl()
          , hf = mf()
          , XM = Zt()
          , {Less: p0, Equal: yf, Greater: h0} = hf.Ordering;
        function y0(e) {
            return (0,
            s0.isObject)(e) && "compare"in e && (0,
            s0.isFunction)(e.compare) && e.compare.length === 1
        }
        i(y0, "ComparableObject_hasInstance");
        function ao(e, t) {
            switch (!0) {
            case e > t:
                return h0;
            case e < t:
                return p0;
            default:
                return yf
            }
        }
        i(ao, "nativeCompare");
        function QM(e, t) {
            return (0,
            hf.Ordering)(e - t)
        }
        i(QM, "numberCompare");
        function g0(e, t) {
            return yf
        }
        i(g0, "constantEqual");
        var ZM = g0
          , kM = g0
          , IM = ao
          , v0 = QM
          , JM = ao
          , gf = ao;
        function FM(e, t) {
            return ao(e.description, t.description)
        }
        i(FM, "compareSymbol");
        function $M(e, t) {
            return gf(e.name, t.name)
        }
        i($M, "compareFunction");
        var f0 = y0;
        YM.getConstructorName;
        function d0(e) {
            return e.constructor?.name ?? "null"
        }
        i(d0, "constructorName");
        function WM(e, t) {
            if (f0(e) && f0(t) && e.compare === t.compare) {
                let n = e.compare(t);
                if (typeof n == "number" && isFinite(n))
                    return n;
                throw new TypeError(`compare() should return a finite number, not '${n}'.`)
            } else
                return gf(d0(e), d0(t))
        }
        i(WM, "compareObject");
        var Sn = 0
          , m0 = {
            undefined: Sn++,
            null: Sn++,
            boolean: Sn++,
            number: Sn++,
            bigint: Sn++,
            symbol: Sn++,
            string: Sn++,
            function: Sn++,
            object: Sn++
        };
        function ex(e, t) {
            return v0(m0[e], m0[t])
        }
        i(ex, "compareTypeof");
        var tx = {
            undefined: ZM,
            null: kM,
            boolean: IM,
            number: v0,
            bigint: JM,
            symbol: FM,
            string: gf,
            function: $M,
            object: WM
        };
        function nx(e, t) {
            return tx[(0,
            pf.typeof_withNull)(e)](e, t)
        }
        i(nx, "comparePerType");
        function b0(e, t) {
            return (0,
            hf.Ordering)(ex((0,
            pf.typeof_withNull)(e), (0,
            pf.typeof_withNull)(t)) || nx(e, t))
        }
        i(b0, "compareAny");
        Fn.compare = b0;
        function ax(e, t) {
            let n = e[Symbol.iterator](), a = t[Symbol.iterator](), r, u, l;
            for (; ; )
                if (r = n.next(),
                u = a.next(),
                !r.done && !u.done) {
                    if (l = (0,
                    Fn.compare)(r.value, u.value))
                        return l;
                    continue
                } else {
                    if (r.done && u.done)
                        return yf;
                    if (r.done)
                        return p0;
                    if (u.done)
                        return h0;
                    (0,
                    XM.panic)()
                }
        }
        i(ax, "compareIterable")
    }
    );
    var bf = b(Ee => {
        "use strict";
        Object.defineProperty(Ee, "__esModule", {
            value: !0
        });
        Ee.Array_normalize = Ee.Array_IndexNotFound = void 0;
        Ee.Array_firstIndex = ux;
        Ee.Array_lastIndex = lx;
        Ee.Array_firstElement = ox;
        Ee.Array_lastElement = cx;
        Ee.Array_randomElement = sx;
        Ee.Array_swap = _0;
        Ee.Array_shuffleInPlace = O0;
        Ee.Array_shuffle = fx;
        Ee.Array_isEmpty = dx;
        Ee.Array_isNotEmpty = mx;
        Ee.Array_includesAny = px;
        Ee.Array_sortBy = vf;
        Ee.Array_sortOn = hx;
        Ee.Array_sorted = yx;
        var S0 = eu()
          , rx = Ar()
          , ro = Jn()
          , ix = ks();
        function ux(e) {
            return e.length > 0 ? 0 : void 0
        }
        i(ux, "Array_firstIndex");
        function lx(e) {
            return e.length > 0 ? e.length - 1 : void 0
        }
        i(lx, "Array_lastIndex");
        function ox(e) {
            return e[0]
        }
        i(ox, "Array_firstElement");
        function cx(e) {
            return e[e.length - 1]
        }
        i(cx, "Array_lastElement");
        function sx(e) {
            let t = (0,
            ro.trunc)((0,
            ro.random)() * e.length);
            return e[t]
        }
        i(sx, "Array_randomElement");
        Ee.Array_IndexNotFound = -1;
        Ee.Array_normalize = (0,
        rx.deprecatedAlias)("Array_normalize", ix.combine);
        function _0(e, t, n) {
            let a = e.length;
            if (0 <= t && t < a && 0 <= n && n < a && t !== n) {
                let r = e[t];
                e[t] = e[n],
                e[n] = r
            }
        }
        i(_0, "Array_swap");
        function O0(e) {
            let t = e.length, n;
            for (; t !== 0; )
                n = (0,
                ro.trunc)((0,
                ro.random)() * t),
                t -= 1,
                _0(e, t, n)
        }
        i(O0, "Array_shuffleInPlace");
        function fx(e) {
            let t = e.slice();
            return O0(t),
            t
        }
        i(fx, "Array_shuffle");
        function dx(e) {
            return e.length === 0
        }
        i(dx, "Array_isEmpty");
        function mx(e) {
            return e.length !== 0
        }
        i(mx, "Array_isNotEmpty");
        function px(e, t) {
            return e.includes(t)
        }
        i(px, "Array_includesAny");
        function vf(e, t) {
            return e.sort(t),
            e
        }
        i(vf, "Array_sortBy");
        function hx(e, t, n=S0.compareAny) {
            return vf(e, (a, r) => n(t(a), t(r))),
            e
        }
        i(hx, "Array_sortOn");
        function yx(e) {
            return vf(e, S0.compareAny)
        }
        i(yx, "Array_sorted")
    }
    );
    var io = b(Nt => {
        "use strict";
        Object.defineProperty(Nt, "__esModule", {
            value: !0
        });
        Nt.Dictionary_from = Nt.Dictionary_toMap = Nt.Dictionary_hasInstance = Nt.Dictionary_create = void 0;
        Nt.Dictionary = Va;
        var Sf = Wt();
        function Va() {
            let e = Object.create(null)
              , t = !0
              , n = "meanwhile";
            return (0,
            Sf.defineProperty)(e, n, {
                configurable: t,
                value: "elsewhere"
            }),
            (0,
            Sf.deleteProperty)(e, n),
            e
        }
        i(Va, "Dictionary");
        (function(e) {
            function t(r) {
                return typeof r == "object" && r !== null && Object.getPrototypeOf(r) === null
            }
            i(t, "hasInstance"),
            e.hasInstance = t,
            (0,
            Sf.defineProperty)(e, Symbol.hasInstance, e.hasInstance);
            function n(r) {
                let u = e();
                for (let[l,o] of r)
                    u[l] = o;
                return u
            }
            i(n, "from"),
            e.from = n;
            function a(r) {
                let u = new Map;
                for (let l in r) {
                    let o = r[l];
                    u.set(l, o)
                }
                return u
            }
            i(a, "toMap"),
            e.toMap = a
        }
        )(Va || (Nt.Dictionary = Va = {}));
        Nt.Dictionary_create = Va;
        Nt.Dictionary_hasInstance = Va.hasInstance;
        Nt.Dictionary_toMap = Va.toMap;
        Nt.Dictionary_from = Va.from
    }
    );
    var Ef = b(Ya => {
        "use strict";
        Object.defineProperty(Ya, "__esModule", {
            value: !0
        });
        Ya.from = Ya.Sequence = void 0;
        var wr = eu()
          , E0 = $s()
          , gx = bf()
          , vx = io()
          , _f = en()
          , Of = (function*() {}
        )()
          , bx = class ce {
            static{i(this, "SequenceImpl")
            }source;
            constructor(t=Of) {
                this.source = t
            }
            [Symbol.iterator]() {
                return this.source[Symbol.iterator]()
            }
            static empty() {
                return new ce(Of)
            }
            static default = new ce(Of);
            static singleton(t) {
                return ce.from([t])
            }
            static from(t) {
                return new ce(t)
            }
            static of(...t) {
                return ce.from(t)
            }
            static range(t, n) {
                let a, r;
                return n === void 0 ? (a = 0,
                r = t) : (a = t,
                r = n),
                new ce((function*() {
                    for (let u = a; u < r; u++)
                        yield u
                }
                )())
            }
            append(t) {
                let n = this;
                return new ce((function*() {
                    yield*n,
                    yield t
                }
                )())
            }
            concat(t) {
                let n = this;
                return new ce((function*() {
                    yield*n,
                    yield*t
                }
                )())
            }
            zip(t) {
                let n = this;
                return new ce((function*() {
                    let a = n[Symbol.iterator](), r = t[Symbol.iterator](), u, l;
                    for (; !(u = a.next()).done && !(l = r.next()).done; )
                        yield[u.value, l.value]
                }
                )())
            }
            select(t) {
                let n = this;
                return new ce((function*() {
                    for (let a of n)
                        yield t(a)
                }
                )())
            }
            selectMany(t) {
                let n = this;
                return new ce((function*() {
                    for (let a of n)
                        yield*t(a)
                }
                )())
            }
            where(t) {
                let n = this;
                return new ce((function*() {
                    for (let a of n)
                        t(a) && (yield a)
                }
                )())
            }
            selectWhere(t) {
                let n = this;
                return new ce((function*() {
                    for (let a of n) {
                        let r = t(a);
                        r && (yield r)
                    }
                }
                )())
            }
            distinct() {
                let t = this;
                return new ce((function*() {
                    let n = new Set;
                    for (let a of t)
                        n.has(a) || (yield a,
                        n.add(a))
                }
                )())
            }
            reverse() {
                let t = this;
                return new ce((function*() {
                    yield*t.toArray().reverse()
                }
                )())
            }
            groupBy(t) {
                let n = this;
                return new ce((function() {
                    let a, r = new Map;
                    for (let u of n) {
                        let l = t(u);
                        (a = r.get(l)) || r.set(l, a = []),
                        a.push(u)
                    }
                    return r
                }
                )())
            }
            associate(t, n) {
                let a = this;
                return new ce((function*() {
                    for (let r of a)
                        yield[t(r), n(r)]
                }
                )())
            }
            associateBy(t) {
                return this.associate(t, _f.identity)
            }
            associateWith(t) {
                return this.associate(_f.identity, t)
            }
            orderBy(t) {
                let n = this;
                return new ce((function*() {
                    yield*n.toArray().sort(t)
                }
                )())
            }
            orderOn(t, n=wr.compare) {
                return this.orderBy( (a, r) => n(t(a), t(r)))
            }
            ordered() {
                return this.orderBy(wr.compareAny)
            }
            take(t) {
                let n = this;
                return new ce((function*() {
                    let a = 0;
                    for (let r of n)
                        if (a++ < t)
                            yield r;
                        else
                            break
                }
                )())
            }
            skip(t) {
                let n = this;
                return new ce((function*() {
                    let a = 0;
                    for (let r of n)
                        a++ < t || (yield r)
                }
                )())
            }
            takeWhile(t) {
                let n = this;
                return new ce((function*() {
                    for (let a of n)
                        if (t(a))
                            yield a;
                        else
                            break
                }
                )())
            }
            skipWhile(t) {
                let n = this
                  , a = !0;
                return new ce((function*() {
                    for (let r of n)
                        a && (t(r) || (a = !1)),
                        a || (yield r)
                }
                )())
            }
            shuffle() {
                let t = this;
                return new ce((function*() {
                    yield*(0,
                    gx.Array_shuffle)(t.toArray())
                }
                )())
            }
            toArray() {
                return Array.from(this)
            }
            to(t) {
                return new t(this)
            }
            toSet() {
                return this.to(Set)
            }
            toMap(t=E0.fst, n=E0.snd) {
                return this.associate(t, n).to(Map)
            }
            toMapBy(t) {
                return this.associateBy(t).to(Map)
            }
            toMapWith(t) {
                return this.associateWith(t).to(Map)
            }
            toDictionary(t, n) {
                let a = (0,
                vx.Dictionary)();
                for (let r of this)
                    a[t(r)] = n(r);
                return a
            }
            toDictionaryBy(t) {
                return this.toDictionary(t, _f.identity)
            }
            toString(t=", ") {
                return Array.from(this).join(t)
            }
            count() {
                if (this.source instanceof Array)
                    return this.source.length;
                if (this.source instanceof Map || this.source instanceof Set)
                    return this.source.size;
                {
                    let t = 0;
                    for (let n of this)
                        t++;
                    return t
                }
            }
            min(t, n=wr.compareAny) {
                let a, r = !0;
                for (let u of this) {
                    let l = t(u);
                    r ? (a = l,
                    r = !1) : n(l, a) < 0 && (a = l)
                }
                return a
            }
            max(t, n=wr.compareAny) {
                let a, r = !0;
                for (let u of this) {
                    let l = t(u);
                    r ? (a = l,
                    r = !1) : n(l, a) > 0 && (a = l)
                }
                return a
            }
            minimize(t, n=wr.compareAny) {
                let a, r, u = !0;
                for (let l of this) {
                    let o = t(l);
                    u ? (a = l,
                    r = o,
                    u = !1) : n(o, r) < 0 && (a = l,
                    r = o)
                }
                return a
            }
            maximize(t, n=wr.compareAny) {
                let a, r, u = !0;
                for (let l of this) {
                    let o = t(l);
                    u ? (a = l,
                    r = o,
                    u = !1) : n(o, r) > 0 && (a = l,
                    r = o)
                }
                return a
            }
            first() {
                let t;
                if (!(t = this[Symbol.iterator]().next()).done)
                    return t.value
            }
            last() {
                let t, n = this[Symbol.iterator](), a;
                for (; !(t = n.next()).done; )
                    a = t.value;
                return a
            }
            aggregate(t, n) {
                let a = t;
                for (let r of this)
                    a = n(a, r);
                return a
            }
        }
        ;
        Ya.Sequence = bx;
        Ya.from = Ya.Sequence.from
    }
    );
    var T0 = b(uo => {
        "use strict";
        Object.defineProperty(uo, "__esModule", {
            value: !0
        });
        uo.debounce = Sx;
        uo.sharedCooldown = _x;
        function Sx(e, t) {
            let n;
            return ( (...a) => {
                n !== void 0 && (n = void clearTimeout(n)),
                n = setTimeout( () => t(...a), e)
            }
            )
        }
        i(Sx, "debounce");
        function _x(e, t) {
            let n;
            return ( (...a) => {
                n === void 0 && (t(...a),
                n = setTimeout( () => {
                    n = void 0
                }
                , e))
            }
            )
        }
        i(_x, "sharedCooldown")
    }
    );
    var Tf = b(Rt => {
        "use strict";
        Object.defineProperty(Rt, "__esModule", {
            value: !0
        });
        Rt.Object_values = Rt.Object_entries = void 0;
        Rt.Object_create = Ex;
        Rt.Object_explicitKeys = Tx;
        Rt.Object_defineLazyProperty = Ax;
        Rt.Object_defineWriteOnceProperty = Mx;
        Rt.definePropertiesOnPrototype = xx;
        Rt.defineLazyProperty = Dx;
        var lo = Wt()
          , Ox = Zt();
        function Ex(e, t={}) {
            return Object.assign(Object.create(e), t)
        }
        i(Ex, "Object_create");
        function Tx(e) {
            return Object.keys(e)
        }
        i(Tx, "Object_explicitKeys");
        function Ax(e, t, n) {
            Object.defineProperty(e.prototype, t, {
                get() {
                    let a = n.call(this, t);
                    return Object.defineProperty(this, t, {
                        value: a
                    }),
                    a
                },
                configurable: !0
            })
        }
        i(Ax, "Object_defineLazyProperty");
        function Mx(e, t, n) {
            let a = n?.accessBeforeInit ?? !1;
            Object.defineProperty(e.prototype, t, {
                get() {
                    if (!a)
                        (0,
                        Ox.panic)(`Access before initialization of '${e.name}.${String(t)}'.`);
                    else
                        return
                },
                set(r) {
                    Object.defineProperty(this, t, {
                        value: r,
                        enumerable: !0
                    })
                },
                configurable: !0
            })
        }
        i(Mx, "Object_defineWriteOnceProperty");
        Rt.Object_entries = Object.entries;
        Rt.Object_values = Object.values;
        function xx(e, t) {
            for (let n of (0,
            lo.ownKeys)(t))
                (0,
                lo.defineProperty)(e, n, {
                    configurable: !0,
                    enumerable: !1,
                    writable: !0,
                    value: t[n]
                })
        }
        i(xx, "definePropertiesOnPrototype");
        function Dx(e, t, n) {
            function l(c) {
                (0,
                lo.defineProperty)(e, t, {
                    configurable: !0,
                    enumerable: !0,
                    writable: !0,
                    value: c
                })
            }
            i(l, "set");
            function o() {
                let c = n();
                return l(c),
                c
            }
            i(o, "get"),
            (0,
            lo.defineProperty)(e, t, {
                configurable: !0,
                enumerable: !0,
                get: o,
                set: l
            })
        }
        i(Dx, "defineLazyProperty")
    }
    );
    var M0 = b(Mf => {
        "use strict";
        Object.defineProperty(Mf, "__esModule", {
            value: !0
        });
        Mf.ReplaceableFunction = oo;
        var Cx = Tf()
          , Nx = Wt()
          , A0 = Zt()
          , Xa = Symbol("currentImplementation");
        function Rx(e) {
            this[Xa] = e
        }
        i(Rx, "overwrite");
        function wx(e, t) {
            let n = this[Xa];
            try {
                return this[Xa] = e,
                t()
            } finally {
                this[Xa] = n
            }
        }
        i(wx, "with_");
        function Af() {
            (0,
            A0.panic)("ReplaceableFunctionPrototype should not be called.")
        }
        i(Af, "ReplaceableFunctionPrototype");
        (0,
        Cx.definePropertiesOnPrototype)(Af, {
            [Xa]: (...e) => (0,
            A0.panic)("Current implementation for ReplaceableFunctionPrototype should not be called."),
            overwrite: Rx,
            with: wx
        });
        function oo(e) {
            let t = i( (...n) => t[Xa](...n), "proxy");
            return (0,
            Nx.setPrototypeOf)(t, Af),
            t[Xa] = e,
            t
        }
        i(oo, "ReplaceableFunction");
        oo.prototype = Af;
        oo.prototype.constructor = oo
    }
    );
    var D0 = b(qr => {
        "use strict";
        Object.defineProperty(qr, "__esModule", {
            value: !0
        });
        qr.Thunk = void 0;
        qr.Thunk_hasInstance = x0;
        qr.Deferred_normalize = zx;
        var qx = en();
        qr.Thunk = qx.identity;
        function x0(e) {
            return typeof e == "function"
        }
        i(x0, "Thunk_hasInstance");
        function zx(e) {
            return x0(e) ? e : () => e
        }
        i(zx, "Deferred_normalize")
    }
    );
    var N0 = b(C0 => {
        "use strict";
        Object.defineProperty(C0, "__esModule", {
            value: !0
        })
    }
    );
    var R0 = b(xf => {
        "use strict";
        Object.defineProperty(xf, "__esModule", {
            value: !0
        });
        xf.using = jx;
        function jx(e, t) {
            return t(e)
        }
        i(jx, "using")
    }
    );
    var w0 = b(co => {
        "use strict";
        Object.defineProperty(co, "__esModule", {
            value: !0
        });
        co.getAllNames = void 0;
        var Ux = no();
        co.getAllNames = (0,
        Ux.collect)(function*(e) {
            let {name: t, alias: n, aliases: a} = e;
            yield t,
            n && (yield n),
            a && (yield*a)
        })
    }
    );
    var q0 = b(Df => {
        "use strict";
        Object.defineProperty(Df, "__esModule", {
            value: !0
        });
        Df.IdNewtype = Hx;
        function Hx(e) {
            function t() {
                let n = 1
                  , a = i( () => n++, "factory");
                return a.new = t,
                a
            }
            return i(t, "createFactory"),
            t()
        }
        i(Hx, "IdNewtype")
    }
    );
    var z0 = b(Cf => {
        "use strict";
        Object.defineProperty(Cf, "__esModule", {
            value: !0
        });
        Cf.MarkerNewtype = Px;
        var Bx = Yl();
        function Px(e, t) {
            return (0,
            Bx.NewtypeChecker)(e, {
                constrain: t
            })
        }
        i(Px, "MarkerNewtype")
    }
    );
    var wf = b(Rf => {
        "use strict";
        Object.defineProperty(Rf, "__esModule", {
            value: !0
        });
        Rf.BigInt_getInt32s = Lx;
        var Nf = 32n
          , Kx = 1n << Nf;
        function Lx(e) {
            e < 0n && __NOT_IMPLEMENTED();
            let t = new Array;
            do
                t.push(Number(e % Nf)),
                e = e >> Nf;
            while (e > Kx);
            return t
        }
        i(Lx, "BigInt_getInt32s")
    }
    );
    var qf = b(Qa => {
        "use strict";
        Object.defineProperty(Qa, "__esModule", {
            value: !0
        });
        Qa.clamp = void 0;
        Qa.Number_toBits = Vx;
        Qa.Number_clamp = j0;
        Qa.clamp2 = Yx;
        var Gx = Qt()
          , so = Jn();
        function Vx(e) {
            let t = new ArrayBuffer(8);
            new Float64Array(t)[0] = e;
            let n = new Uint32Array(t)[0]
              , a = new Uint32Array(t)[1];
            return [n, a]
        }
        i(Vx, "Number_toBits");
        function j0(e, t, n) {
            return (0,
            so.max)(e, (0,
            so.min)(t, n))
        }
        i(j0, "Number_clamp");
        Qa.clamp = j0;
        function Yx(e, t, n) {
            return (0,
            Gx.isErrorNumber)(e) ? (t + n) / 2 : (0,
            so.max)(t, (0,
            so.min)(e, n))
        }
        i(Yx, "clamp2")
    }
    );
    var mo = b(rt => {
        "use strict";
        Object.defineProperty(rt, "__esModule", {
            value: !0
        });
        rt.Int32_Maximum = rt.Int32_Minimum = rt.Uint32_Maximum = rt.Uint32_Minimum = void 0;
        rt.Number_isInt32 = Xx;
        rt.modulo = U0;
        rt.gcd = Qx;
        rt.Random_intRangeInclusive = Zx;
        var fo = Jn();
        rt.Uint32_Minimum = 0;
        rt.Uint32_Maximum = 4294967295;
        rt.Int32_Minimum = 2147483648;
        rt.Int32_Maximum = 2147483647;
        function Xx(e) {
            return (e | 0) === e
        }
        i(Xx, "Number_isInt32");
        function U0(e, t) {
            return (e % t + t) % t
        }
        i(U0, "modulo");
        function Qx(e, t) {
            let n;
            for (; t !== 0; )
                n = t,
                t = U0(e, t),
                e = n;
            return e
        }
        i(Qx, "gcd");
        function Zx(e, t, n=fo.random) {
            return e = (0,
            fo.ceil)(e),
            t = (0,
            fo.floor)(t),
            (0,
            fo.floor)(n() * (t - e + 1) + e)
        }
        i(Zx, "Random_intRangeInclusive")
    }
    );
    var H0 = b(zf => {
        "use strict";
        Object.defineProperty(zf, "__esModule", {
            value: !0
        });
        zf.factorize = Ix;
        var kx = {
            apply(e, t, n) {
                return Reflect.construct(e, n)
            }
        };
        function Ix(e) {
            return new Proxy(e,kx)
        }
        i(Ix, "factorize")
    }
    );
    var B0 = b(tu => {
        "use strict";
        Object.defineProperty(tu, "__esModule", {
            value: !0
        });
        tu.Immutable = void 0;
        tu.decorateImmutable = Jx;
        var $n = Wt()
          , jf = class {
            static{i(this, "Immutable")
            }constructor() {}
            with(t) {
                (0,
                $n.freezeObject)(this);
                let n = (0,
                $n.createObject)(this);
                for (let[a,r] of (0,
                $n.ownStringProperties)(t))
                    (0,
                    $n.defineProperty)(n, a, {
                        enumerable: !0,
                        value: r
                    });
                return n
            }
        }
        ;
        tu.Immutable = jf;
        function Jx(e, t) {
            return class extends e {
                static{i(this, "immutableImpl")
                }constructor(...a) {
                    super(...a)
                }
                with(a) {
                    (0,
                    $n.freezeObject)(this);
                    let r = (0,
                    $n.createObject)(this);
                    for (let[u,l] of (0,
                    $n.ownStringProperties)(a))
                        (0,
                        $n.defineProperty)(r, u, {
                            enumerable: !0,
                            value: l
                        });
                    return r
                }
            }
        }
        i(Jx, "decorateImmutable")
    }
    );
    var K0 = b(Hf => {
        "use strict";
        Object.defineProperty(Hf, "__esModule", {
            value: !0
        });
        Hf.LazyRef = $x;
        var Fx = Ct()
          , P0 = Symbol("uninitialized")
          , Uf = class {
            static{i(this, "LazyRefImpl")
            }initializer = void 0;
            value = P0;
            constructor(t) {
                this.initializer = t
            }
            get current() {
                let t = this.value;
                return t === P0 && ((0,
                Fx.swear)(this.initializer),
                t = this.initializer(),
                this.initializer = void 0),
                t
            }
        }
        ;
        function $x(e) {
            return new Uf(e)
        }
        i($x, "LazyRef")
    }
    );
    var G0 = b(nu => {
        "use strict";
        Object.defineProperty(nu, "__esModule", {
            value: !0
        });
        nu.Ref = void 0;
        nu.Cell = L0;
        function L0(e) {
            return {
                current: e
            }
        }
        i(L0, "Cell");
        nu.Ref = L0
    }
    );
    var Y0 = b(Kf => {
        "use strict";
        Object.defineProperty(Kf, "__esModule", {
            value: !0
        });
        Kf.WriteOnceRef = Wx;
        var V0 = Zt()
          , Bf = Symbol("uninitialized")
          , Pf = class {
            static{i(this, "WriteOnceRefImpl")
            }value = Bf;
            get current() {
                let t = this.value;
                if (t === Bf)
                    (0,
                    V0.panic)("access before initialization");
                else
                    return t
            }
            set current(t) {
                this.value === Bf ? this.value = t : (0,
                V0.panic)("'current' can only be assigned once.")
            }
        }
        ;
        function Wx() {
            return new Pf
        }
        i(Wx, "WriteOnceRef")
    }
    );
    var Vf = b(an => {
        "use strict";
        Object.defineProperty(an, "__esModule", {
            value: !0
        });
        an.uppercase = tD;
        an.lowercase = nD;
        an.capitalize = Lf;
        an.uncapitalize = Gf;
        an.cancelCapitalize = aD;
        an.cancelUncapitalize = rD;
        an.mixedcase = iD;
        an.firstLetter = uD;
        var eD = en();
        function tD(e) {
            return e.toUpperCase()
        }
        i(tD, "uppercase");
        function nD(e) {
            return e.toLowerCase()
        }
        i(nD, "lowercase");
        function Lf(e) {
            return e.charAt(0).toUpperCase() + e.slice(1)
        }
        i(Lf, "capitalize");
        function Gf(e) {
            return e.charAt(0).toLowerCase() + e.slice(1)
        }
        i(Gf, "uncapitalize");
        var X0 = eD.identity;
        function aD(e) {
            return X0(Gf(e))
        }
        i(aD, "cancelCapitalize");
        function rD(e) {
            return X0(Lf(e))
        }
        i(rD, "cancelUncapitalize");
        function iD(e) {
            return [Lf(e), Gf(e)]
        }
        i(iD, "mixedcase");
        function uD(e) {
            return e[0]
        }
        i(uD, "firstLetter")
    }
    );
    var Z0 = b(zr => {
        "use strict";
        Object.defineProperty(zr, "__esModule", {
            value: !0
        });
        zr.char_hasInstance = Yf;
        zr.char = Q0;
        zr.characters = sD;
        zr.Char_isSurrogate = fD;
        var lD = Mr()
          , oD = 65536;
        function cD(e) {
            let t = e.codePointAt(0);
            return t !== void 0 ? t >= oD ? 2 : 1 : -1
        }
        i(cD, "expectedLength");
        function Yf(e) {
            return typeof e == "string" && e.length === cD(e)
        }
        i(Yf, "char_hasInstance");
        function Q0(e) {
            if (!Yf(e))
                throw new Error(`'${e}' does not constitute a single code point.`);
            return e
        }
        i(Q0, "char");
        (0,
        lD.HasInstance_inject)(Q0, Yf);
        function sD(e) {
            return [...e]
        }
        i(sD, "characters");
        function fD(e) {
            return e.length > 0 && e.codePointAt(0) !== e.charCodeAt(0)
        }
        i(fD, "Char_isSurrogate")
    }
    );
    var I0 = b($e => {
        "use strict";
        Object.defineProperty($e, "__esModule", {
            value: !0
        });
        $e.WordCase_Default = $e.WordCase_Values = $e.MixedCase_Values = $e.OriginalCase_Values = void 0;
        $e.bothCases = mD;
        $e.WordCase_apply = k0;
        $e.WordCase_applyRange = pD;
        var jr = Vf()
          , dD = Zt();
        function mD(e) {
            return [(0,
            jr.capitalize)(e), (0,
            jr.uncapitalize)(e)]
        }
        i(mD, "bothCases");
        $e.OriginalCase_Values = ["preserve"];
        $e.MixedCase_Values = ["capitalize", "uncapitalize"];
        $e.WordCase_Values = ["upper", "lower", ...$e.OriginalCase_Values, ...$e.MixedCase_Values];
        $e.WordCase_Default = "preserve";
        function k0(e, t) {
            switch (t) {
            case "preserve":
                return e;
            case "upper":
                return (0,
                jr.uppercase)(e);
            case "lower":
                return (0,
                jr.lowercase)(e);
            case "capitalize":
                return (0,
                jr.capitalize)(e);
            case "uncapitalize":
                return (0,
                jr.uncapitalize)(e);
            default:
                (0,
                dD.unreachable)(t)
            }
        }
        i(k0, "WordCase_apply");
        function pD(e, t) {
            return t.map(n => k0(e, n))
        }
        i(pD, "WordCase_applyRange")
    }
    );
    var au = b(Wn => {
        "use strict";
        Object.defineProperty(Wn, "__esModule", {
            value: !0
        });
        Wn.stringBuild = Wn.StringBuilder = void 0;
        var hD = Jn()
          , yD = 4
          , J0 = `
`
          , gD = " ";
        function vD(e=yD) {
            return typeof e == "number" ? gD.repeat(e) : e
        }
        i(vD, "normalizeIndentation");
        var bD = class {
            static{i(this, "StringBuilderImpl")
            }segments = new Array;
            currentLevel = 0;
            primedForIndent = !0;
            indentation;
            length = 0;
            constructor(t) {
                this.indentation = vD(t)
            }
            pushSegment(t) {
                this.segments.push(t),
                this.length += t.length
            }
            pushIndentation() {
                this.pushSegment(this.indentation.repeat(this.currentLevel))
            }
            scanForNewlines(t) {
                t.includes(J0) && (this.primedForIndent = !0)
            }
            increaseIndent() {
                this.currentLevel = this.currentLevel + 1
            }
            indent() {
                this.increaseIndent()
            }
            decreaseIndent() {
                this.currentLevel = (0,
                hD.max)(0, this.currentLevel - 1)
            }
            dedent() {
                this.decreaseIndent()
            }
            resetIndent() {
                this.currentLevel = 0
            }
            append(t) {
                t && (this.currentLevel > 0 && this.primedForIndent && (this.pushIndentation(),
                this.primedForIndent = !1),
                this.pushSegment(t),
                this.scanForNewlines(t))
            }
            appendLine(t) {
                this.append(t),
                this.append(J0)
            }
            include(t, ...n) {
                t && t.buildString(this, ...n)
            }
            includeLine(t, ...n) {
                this.include(t, ...n),
                this.appendLine()
            }
            buildString(t) {
                for (let n of this.segments)
                    t.append(n)
            }
            toString() {
                return this.segments.join("")
            }
            static stringify(t, ...n) {
                let a = new Wn.StringBuilder;
                return t.buildString(a, ...n),
                a.toString()
            }
        }
        ;
        Wn.StringBuilder = bD;
        Wn.stringBuild = Wn.StringBuilder.stringify
    }
    );
    var Xf = b(ru => {
        "use strict";
        Object.defineProperty(ru, "__esModule", {
            value: !0
        });
        ru.TextLocation = void 0;
        ru.getTextLocation = _D;
        var SD = au()
          , po = class {
            static{i(this, "TextLocation")
            }ln;
            col;
            constructor(t, n) {
                this.ln = t,
                this.col = n
            }
            buildString(t) {
                t.append(this.ln.toString()),
                t.append(":"),
                t.append(this.col.toString())
            }
            toString() {
                return (0,
                SD.stringBuild)(this)
            }
        }
        ;
        ru.TextLocation = po;
        function _D(e, t) {
            let n = 1
              , a = 1
              , r = Math.min(e.length - 1, t);
            for (let u = 0; u < r; u++)
                e[u] === `
` ? (n += 1,
                a = 1) : a += 1;
            return new po(n,a)
        }
        i(_D, "getTextLocation")
    }
    );
    var F0 = b(Zf => {
        "use strict";
        Object.defineProperty(Zf, "__esModule", {
            value: !0
        });
        Zf.Text_getDimensions = TD;
        var OD = Xf()
          , ED = Ef();
        function Qf(e) {
            return String(e).length
        }
        i(Qf, "strlen");
        function TD(e) {
            let t = e.split(`
`)
              , n = ((0,
            ED.from)(t).max(o => o.length) ?? 0) + 1
              , a = t.length + 1
              , r = Qf(n)
              , u = Qf(a)
              , l = Qf(new OD.TextLocation(a,n));
            return {
                maxCol: n,
                maxColLength: r,
                maxLn: a,
                maxLnLength: u,
                maxLocationLength: l
            }
        }
        i(TD, "Text_getDimensions")
    }
    );
    var $0 = b(kf => {
        "use strict";
        Object.defineProperty(kf, "__esModule", {
            value: !0
        });
        kf.emanSsalc = MD;
        var AD = en();
        function MD(...e) {
            return e.filter(AD.identity).join(" ").trim()
        }
        i(MD, "emanSsalc")
    }
    );
    var If = b(kt => {
        "use strict";
        Object.defineProperty(kt, "__esModule", {
            value: !0
        });
        kt.Map_fromDictionary = void 0;
        kt.Map_map = DD;
        kt.Map_reverse = CD;
        kt.Map_hasAny = ND;
        kt.Map_update = RD;
        kt.Map_increment = wD;
        kt.Map_toDictionary = qD;
        kt.Map_computeIfAbsent = zD;
        var W0 = io()
          , xD = Ar();
        function DD(e, t) {
            let n = new Map;
            for (let[a,r] of e)
                n.set(a, t(r, a));
            return n
        }
        i(DD, "Map_map");
        function CD(e) {
            let t = new Map;
            for (let[n,a] of e)
                t.set(a, n);
            return t
        }
        i(CD, "Map_reverse");
        function ND(e, t) {
            return e.has(t)
        }
        i(ND, "Map_hasAny");
        function RD(e, t, n, a) {
            e.has(t) || e.set(t, n(t)),
            e.set(t, a(e.get(t)))
        }
        i(RD, "Map_update");
        function wD(e, t) {
            e.set(t, (e.get(t) ?? 0) + 1)
        }
        i(wD, "Map_increment");
        function qD(e) {
            let t = (0,
            W0.Dictionary)();
            for (let[n,a] of e)
                t[n] = a;
            return t
        }
        i(qD, "Map_toDictionary");
        kt.Map_fromDictionary = (0,
        xD.deprecatedAlias)("Map_fromDictionary", W0.Dictionary_toMap);
        function zD(e, t, n) {
            if (e.has(t))
                return e.get(t);
            {
                let a = n(t);
                return e.set(t, a),
                a
            }
        }
        i(zD, "Map_computeIfAbsent")
    }
    );
    var yo = b(ho => {
        "use strict";
        Object.defineProperty(ho, "__esModule", {
            value: !0
        });
        ho.StringEnum = void 0;
        var eg = eu()
          , tg = Wt()
          , jD = au()
          , UD = If()
          , HD = Qt()
          , wt = Zt()
          , BD = [!0, "iota"];
        function PD(e) {
            return BD.includes(e)
        }
        i(PD, "isPlaceholder");
        function KD(e) {
            let t = new Map
              , n = new Set
              , a = new Set;
            function r(l, o) {
                n.has(l) && (0,
                wt.panic)(`duplicate member '${l}'`),
                a.has(o) && (0,
                wt.panic)(`duplicate ordinal (${o})`),
                t.set(l, o),
                n.add(l),
                a.add(o)
            }
            i(r, "addMember");
            let u = 0;
            if (e instanceof Array)
                for (let l of e)
                    r(l, u++);
            else
                for (let l in e) {
                    let o = e[l], c;
                    typeof o == "number" ? c = o : PD(o) ? c = u : (0,
                    wt.panic)(`'${o}' is not a valid ordinal initializer`),
                    (0,
                    HD.isInteger)(c) ? (r(l, c),
                    u = c + 1) : (0,
                    wt.panic)(`failed to convert '${o}' into a valid ordinal`)
                }
            return t
        }
        i(KD, "OrdinalMap");
        function LD(e) {
            let t = new jD.StringBuilder;
            t.append("StringEnum { ");
            for (let[n,a] of e)
                t.append(n),
                t.append(": "),
                t.append(a.toString()),
                t.append("; ");
            return t.append("}"),
            t.toString()
        }
        i(LD, "OrdinalMap_toString");
        function ng(e, t) {
            return (n, a) => {
                let r = e.indexOf(n)
                  , u = e.indexOf(a)
                  , l = e[t(r, u)];
                return l === void 0 && (0,
                wt.panic)(`function '${t.name}' return out of range`),
                l
            }
        }
        i(ng, "liftIndexFunction");
        function GD(e) {
            e.size === 0 && (0,
            wt.panic)("StringEnum must not be empty");
            let t = (0,
            UD.Map_reverse)(e)
              , n = Math.min(...e.values())
              , a = i(S => {
                if (s(S))
                    return S;
                (0,
                wt.panic)(`'${S}' is not a member of this string enum`)
            }
            , "constructor")
              , r = Array.from(e.keys()).sort( (S, x) => (0,
            eg.compare)(e.get(S), e.get(x)))
              , u = new Set(r);
            function l() {
                return r[Symbol.iterator]()
            }
            i(l, "iterator");
            let o = t.get(0) ?? t.get(n) ?? (0,
            wt.panic)("failed to find candidate default value");
            function c(S) {
                return new Proxy(this,{
                    get(x, D, z) {
                        return D === "default" ? S : Reflect.get(x, D, z)
                    }
                })
            }
            i(c, "withDefault");
            function s(S) {
                return u.has(S)
            }
            i(s, "hasInstance");
            function y(S) {
                return s(S) ? S : (0,
                wt.panic)(`'${S}' is not a member.`)
            }
            i(y, "check");
            function m(S, x) {
                return s(S) && S === x
            }
            i(m, "equals");
            let d = r.at(0) ?? (0,
            wt.panic)()
              , g = r.at(-1) ?? (0,
            wt.panic)()
              , T = ng(r, Math.min)
              , A = ng(r, Math.max);
            function R(S, x) {
                return (0,
                eg.compare)(r.indexOf(S), r.indexOf(x))
            }
            i(R, "compare");
            function p(S) {
                return e.get(S) ?? (0,
                wt.panic)(`unknown member '${S}'.`)
            }
            i(p, "getOrdinal");
            function f(S) {
                return t.get(S)
            }
            i(f, "fromOrdinal");
            let h = Math.max(...r.map(S => S.length));
            function v() {
                return LD(e)
            }
            return i(v, "toString"),
            (0,
            tg.defineProperty)(a, "name", {
                configurable: !0,
                value: "StringEnum(_)"
            }),
            (0,
            tg.defineProperty)(a, Symbol.hasInstance, {
                configurable: !0,
                writable: !0,
                enumerable: !0,
                value: void 0
            }),
            a.values = r,
            a.toString = v,
            a.equals = m,
            a.setOfValues = u,
            a.hasInstance = s,
            a[Symbol.hasInstance] = s,
            a.check = y,
            a.compare = R,
            a.min = T,
            a.max = A,
            a.minimum = d,
            a.maximum = g,
            a.maxLength = h,
            a.default = o,
            a.getOrdinal = p,
            a.fromOrdinal = f,
            a[Symbol.iterator] = l,
            a.withDefault = c,
            a
        }
        i(GD, "OrdinalMap_toStringEnum");
        var VD = i(e => GD(KD(e)), "StringEnum");
        ho.StringEnum = VD
    }
    );
    var ag = b(iu => {
        "use strict";
        Object.defineProperty(iu, "__esModule", {
            value: !0
        });
        iu.IdentifierStyleName = void 0;
        iu.IdentifierStyle = XD;
        var YD = yo();
        iu.IdentifierStyleName = (0,
        YD.StringEnum)(["alllower", "ALLUPPER", "camelCase", "PascalCase", "snake_case", "snake_Camel_Case", "Snake_Pascal_Case", "kebab-case", "Header-Case", "SCREAMING_SNAKE_CASE", "Sentence case", "mid sentence", "Title Case", "ALL CAPS"]);
        function XD(e) {
            __NOT_IMPLEMENTED()
        }
        i(XD, "IdentifierStyle")
    }
    );
    var rg = b(Jf => {
        "use strict";
        Object.defineProperty(Jf, "__esModule", {
            value: !0
        });
        Jf.words = kD;
        var QD = en()
          , ZD = " ";
        function kD(e) {
            return e.split(ZD).filter(QD.identity)
        }
        i(kD, "words")
    }
    );
    var ig = b(Ff => {
        "use strict";
        Object.defineProperty(Ff, "__esModule", {
            value: !0
        });
        Ff.getTextPreview = tC;
        var ID = au()
          , JD = Ct();
        function FD(e, t) {
            let[n,a] = [1, 1]
              , r = Math.min(e.length - 1, t);
            for (let u = 0; u < r; u++)
                e[u] === `
` ? (n += 1,
                a = 1) : a += 1;
            return [n, a]
        }
        i(FD, "getTextLocation");
        function $D(e, t) {
            let[n,a] = [0, e.length];
            e: for (let r = 0; r < e.length; r++) {
                if (r === t) {
                    for (let u = r; u < e.length; u++)
                        if (e[u] === "\r" || e[u] === `
`) {
                            a = u;
                            break e
                        }
                    a = e.length;
                    break e
                }
                e[r] === `
` && r + 1 < e.length && (n = r + 1)
            }
            return (0,
            JD.ensures)(0 <= n && n <= a && a <= e.length),
            [n, a]
        }
        i($D, "getLineLocation");
        var WD = /\n/g;
        function eC(e) {
            return 1 + (e.match(WD)?.length ?? 0)
        }
        i(eC, "getMaxLineNo");
        function tC(e) {
            let {source: t, errorStart: n, errorEnd: a, errorChar: r="~"} = e
              , [u] = FD(t, n)
              , [l,o] = $D(t, n)
              , c = eC(t).toString().length
              , s = l
              , y = n
              , m = Math.min(a, o)
              , d = o
              , g = u.toString().padStart(c)
              , T = " ┃ "
              , A = t.substring(s, y)
              , R = t.substring(y, m)
              , p = t.substring(m, d)
              , f = new ID.StringBuilder;
            return f.append(g),
            f.append(T),
            f.append(A),
            f.append(R),
            f.append(p),
            f.appendLine(),
            f.append(" ".repeat(c)),
            f.append(T),
            f.append(" ".repeat(A.length)),
            R.length > 0 ? f.append(r.repeat(R.length)) : f.append("↖"),
            f.toString()
        }
        i(tC, "getTextPreview")
    }
    );
    var $f = b(ea => {
        "use strict";
        Object.defineProperty(ea, "__esModule", {
            value: !0
        });
        ea.String_isEmpty = ug;
        ea.String_isTrimmed = nC;
        ea.String_isWhitespace = aC;
        ea.String_unPascalCase = rC;
        ea.String_condense = uC;
        ea.String_getCharCodes = lC;
        function ug(e) {
            return e.length === 0
        }
        i(ug, "String_isEmpty");
        function nC(e) {
            return e.trim() === e
        }
        i(nC, "String_isTrimmed");
        function aC(e) {
            return ug(e.trim())
        }
        i(aC, "String_isWhitespace");
        function rC(e) {
            return e.replace(/[A-Z]/g, t => " " + t).trim()
        }
        i(rC, "String_unPascalCase");
        var iC = /\s+/g;
        function uC(e) {
            return e.replaceAll(iC, " ").trim()
        }
        i(uC, "String_condense");
        function lC(e) {
            let t = e.length
              , n = new Array(t);
            for (let a = 0; a < t; a++)
                n[a] = e.charCodeAt(a);
            return n
        }
        i(lC, "String_getCharCodes")
    }
    );
    var lg = b(Wf => {
        "use strict";
        Object.defineProperty(Wf, "__esModule", {
            value: !0
        });
        Wf.StringEnum_combine = fC;
        var oC = yo()
          , cC = no()
          , sC = (0,
        cC.collect)(i(function *e(t) {
            function n(...l) {
                return [...l]
            }
            i(n, "tuple");
            let a = t.length;
            if (a === 0)
                return;
            let r = t[0];
            if (a === 1) {
                for (let l of r)
                    yield n(l);
                return
            }
            let u = t.slice(1);
            for (let l of r)
                for (let o of e(u))
                    yield n(l, ...o)
        }, "recurse"));
        function fC(e, t) {
            return (0,
            oC.StringEnum)(sC(e).map(n => t(...n)))
        }
        i(fC, "StringEnum_combine")
    }
    );
    var nd = b(Ur => {
        "use strict";
        Object.defineProperty(Ur, "__esModule", {
            value: !0
        });
        Ur.HashCode = td;
        Ur.HashCode_combineArray = og;
        Ur.HashCode_combine = dC;
        Ur.HashCode_random = mC;
        var ed = mo();
        function td(e) {
            return e | 0
        }
        i(td, "HashCode");
        function og(e) {
            let t = 17;
            for (let n of e)
                t = (t << 5) - t + n | 0;
            return td(t)
        }
        i(og, "HashCode_combineArray");
        function dC(...e) {
            return og(e)
        }
        i(dC, "HashCode_combine");
        function mC() {
            return td((0,
            ed.Random_intRangeInclusive)(ed.Int32_Minimum, ed.Int32_Maximum))
        }
        i(mC, "HashCode_random")
    }
    );
    var dg = b(Za => {
        "use strict";
        Object.defineProperty(Za, "__esModule", {
            value: !0
        });
        Za.hash = Za.hashAny = void 0;
        var it = nd()
          , pC = Ji()
          , hC = $f()
          , yC = wf()
          , gC = mo()
          , vC = qf()
          , bC = i( () => (0,
        it.HashCode)(4207812181), "hashUndefined")
          , SC = i( () => (0,
        it.HashCode)(3234984429), "hashNull")
          , _C = i(e => e ? (0,
        it.HashCode)(2954754766) : (0,
        it.HashCode)(2898270942), "hashBoolean")
          , OC = i(e => {
            if ((0,
            gC.Number_isInt32)(e))
                return (0,
                it.HashCode)(e);
            {
                let[t,n] = (0,
                vC.Number_toBits)(e);
                return (0,
                it.HashCode_combine)((0,
                it.HashCode)(t), (0,
                it.HashCode)(n))
            }
        }
        , "hashNumber")
          , EC = i(e => (0,
        it.HashCode_combineArray)((0,
        yC.BigInt_getInt32s)(e).map(it.HashCode)), "hashBigInt")
          , sg = i(e => (0,
        it.HashCode_combineArray)((0,
        hC.String_getCharCodes)(e).map(it.HashCode)), "hashString")
          , TC = i(e => {
            let t = e.description;
            return typeof t == "string" ? sg(t) : (0,
            it.HashCode)(3512471646)
        }
        , "hashSymbol")
          , AC = "getHashCode";
        function MC(e) {
            return AC in e && e.getHashCode === "function"
        }
        i(MC, "isHashableObject");
        var cg = new WeakMap
          , fg = i(e => {
            let t;
            return (t = cg.get(e)) || (MC(e) ? t = e.getHashCode() : t = (0,
            it.HashCode_random)(),
            cg.set(e, t)),
            t
        }
        , "hashObject")
          , xC = fg
          , DC = {
            undefined: bC,
            null: SC,
            boolean: _C,
            number: OC,
            bigint: EC,
            symbol: TC,
            string: sg,
            function: xC,
            object: fg
        };
        function CC(e) {
            return DC[(0,
            pC.typeof_withNull)(e)](e)
        }
        i(CC, "hashPerType");
        Za.hashAny = CC;
        Za.hash = Za.hashAny
    }
    );
    var pg = b(mg => {
        "use strict";
        Object.defineProperty(mg, "__esModule", {
            value: !0
        })
    }
    );
    var gg = b(mt => {
        "use strict";
        Object.defineProperty(mt, "__esModule", {
            value: !0
        });
        mt.Set_toFunction = void 0;
        mt.Set_getCachedSet = RC;
        mt.Set_hasAny = hg;
        mt.Set_overlapsWith = wC;
        mt.Set_isEmpty = qC;
        mt.Set_isNotEmpty = zC;
        mt.Set_dequeue = jC;
        mt.Set_toTypeGuard = yg;
        mt.Set_union = UC;
        mt.Set_intersection = HC;
        var NC = Zt()
          , ad = new WeakMap;
        function RC(e) {
            return ad.has(e) || ad.set(e, new Set(e)),
            ad.get(e) ?? (0,
            NC.panic)()
        }
        i(RC, "Set_getCachedSet");
        function hg(e, t) {
            return e.has(t)
        }
        i(hg, "Set_hasAny");
        function wC(e, t) {
            for (let n of t)
                if (e.has(n))
                    return !0;
            return !1
        }
        i(wC, "Set_overlapsWith");
        function qC(e) {
            return e.size === 0
        }
        i(qC, "Set_isEmpty");
        function zC(e) {
            return e.size !== 0
        }
        i(zC, "Set_isNotEmpty");
        function jC(e) {
            let t = e[Symbol.iterator]().next();
            if (!t.done) {
                let n = t.value;
                return e.delete(n),
                n
            }
        }
        i(jC, "Set_dequeue");
        function yg(e) {
            return t => hg(e, t)
        }
        i(yg, "Set_toTypeGuard");
        mt.Set_toFunction = yg;
        function UC(e, t) {
            return new Set((function*() {
                yield*e,
                yield*t
            }
            )())
        }
        i(UC, "Set_union");
        function HC(e, t) {
            let n = new Set;
            for (let a of e)
                t.has(a) && n.add(a);
            return n
        }
        i(HC, "Set_intersection")
    }
    );
    var bg = b(vg => {
        "use strict";
        Object.defineProperty(vg, "__esModule", {
            value: !0
        })
    }
    );
    var Ag = b(rd => {
        "use strict";
        Object.defineProperty(rd, "__esModule", {
            value: !0
        });
        rd.humanizeDuration = KC;
        var Sg = Ct()
          , BC = Jn()
          , _g = 1
          , Og = 1e3 * _g
          , Eg = 60 * Og
          , PC = 60 * Eg
          , go = [_g, Og, Eg, PC, 1 / 0]
          , Tg = ["ms", "s", "min", "h", "inf"];
        (0,
        Sg.assert)(go.length === Tg.length);
        function KC(e) {
            (0,
            Sg.requires)(e >= 0, "Duration must be positive.");
            let t = 0;
            for (let n = 1; n < go.length; n++)
                if (e < go[n]) {
                    t = n - 1;
                    break
                }
            return `${(0,
            BC.trunc)(e / go[t])}${Tg[t]}`
        }
        i(KC, "humanizeDuration")
    }
    );
    var Mg = b(id => {
        "use strict";
        Object.defineProperty(id, "__esModule", {
            value: !0
        });
        id.humanizePercentage = LC;
        function LC(e, t=0) {
            return `${(e * 100).toFixed(t)}%`
        }
        i(LC, "humanizePercentage")
    }
    );
    var Cg = b(uu => {
        "use strict";
        Object.defineProperty(uu, "__esModule", {
            value: !0
        });
        uu.pluralize = GC;
        uu.singularize = Dg;
        uu.singularizeNameof = YC;
        var {abs: xg} = Math;
        function GC(e, t, n=`${t}s`) {
            return `${e} ${xg(e) === 1 ? t : n}`
        }
        i(GC, "pluralize");
        function VC(e) {
            return e.endsWith("s") ? e.slice(0, -1) : e
        }
        i(VC, "deriveSingular");
        function Dg(e, t, n=VC(t)) {
            return `${e} ${xg(e) === 1 ? n : t}`
        }
        i(Dg, "singularize");
        function YC(e) {
            let t = new Array;
            for (let[n,a] of Object.entries(e))
                a !== void 0 && t.push(Dg(a, n));
            return t.join(", ")
        }
        i(YC, "singularizeNameof")
    }
    );
    var wg = b(bo => {
        "use strict";
        Object.defineProperty(bo, "__esModule", {
            value: !0
        });
        bo.possibleFractions = Rg;
        bo.humanizeRatio = kC;
        var XC = Ct()
          , QC = ki()
          , ud = class e {
            static{i(this, "Fraction")
            }numerator;
            denominator;
            constructor(t, n) {
                this.numerator = t,
                this.denominator = n,
                (0,
                QC.guard)(n !== 0)
            }
            toNumber() {
                return this.numerator / this.denominator
            }
            toArray() {
                return [this.numerator, this.denominator]
            }
            toString() {
                return `${this.numerator} / ${this.denominator}`
            }
            get isProper() {
                return this.numerator <= this.denominator
            }
            get reciprocal() {
                return new e(this.denominator,this.numerator)
            }
        }
          , vo = i( (e, t) => new ud(e,t), "frac");
        function *Rg(e) {
            new Array().push(vo(1, 1));
            for (let n = 1; n <= e; n++)
                for (let a = 1; a < n; a++)
                    yield vo(a, n)
        }
        i(Rg, "possibleFractions");
        function Ng(e, t) {
            (0,
            XC.requires)(e.isProper);
            let n = i(r => Math.abs(e.toNumber() - r.toNumber()), "error")
              , a = vo(1, 1);
            for (let r of Rg(t))
                n(r) < n(a) && (a = r);
            return a
        }
        i(Ng, "approximateProperFraction");
        function ZC(e, t) {
            return e.isProper ? Ng(e, t) : Ng(e.reciprocal, t).reciprocal
        }
        i(ZC, "approximateFraction");
        function kC(e) {
            let {numerator: t, numeratorSuffix: n="", ratioSeperator: a=":", denominator: r, denominatorSuffix: u="", limit: l=100} = e
              , {numerator: o, denominator: c} = ZC(vo(t, r), l);
            return `${o}${n} ${a} ${c}${u}`
        }
        i(kC, "humanizeRatio")
    }
    );
    var qg = b(O => {
        "use strict";
        var IC = O && O.__createBinding || (Object.create ? (function(e, t, n, a) {
            a === void 0 && (a = n);
            var r = Object.getOwnPropertyDescriptor(t, n);
            (!r || ("get"in r ? !t.__esModule : r.writable || r.configurable)) && (r = {
                enumerable: !0,
                get: i(function() {
                    return t[n]
                }, "get")
            }),
            Object.defineProperty(e, a, r)
        }
        ) : (function(e, t, n, a) {
            a === void 0 && (a = n),
            e[a] = t[n]
        }
        ))
          , E = O && O.__exportStar || function(e, t) {
            for (var n in e)
                n !== "default" && !Object.prototype.hasOwnProperty.call(t, n) && IC(t, e, n)
        }
        ;
        Object.defineProperty(O, "__esModule", {
            value: !0
        });
        E(Ar(), O);
        E(Bl(), O);
        E(ki(), O);
        E(Mr(), O);
        E(Qt(), O);
        E(iy(), O);
        E(Bs(), O);
        E(oy(), O);
        E(cy(), O);
        E(fy(), O);
        E(dy(), O);
        E(hy(), O);
        E(yy(), O);
        E(ks(), O);
        E(by(), O);
        E($s(), O);
        E(Oy(), O);
        E(Ty(), O);
        E(Cy(), O);
        E(wy(), O);
        E(Gs(), O);
        E(Ct(), O);
        E(Zt(), O);
        E(Hy(), O);
        E(By(), O);
        E(Jn(), O);
        E(Wt(), O);
        E(nf(), O);
        E(Qy(), O);
        E(ky(), O);
        E(Jy(), O);
        E($y(), O);
        E(Wy(), O);
        E(e0(), O);
        E(Ji(), O);
        E(n0(), O);
        E(a0(), O);
        E(i0(), O);
        E(no(), O);
        E(l0(), O);
        E(c0(), O);
        E(Ef(), O);
        E(en(), O);
        E(T0(), O);
        E(Vl(), O);
        E(M0(), O);
        E(D0(), O);
        E(N0(), O);
        E(R0(), O);
        E(w0(), O);
        E(kl(), O);
        E(Ql(), O);
        E(q0(), O);
        E(z0(), O);
        E(Ys(), O);
        E(Yl(), O);
        E(rf(), O);
        E(wf(), O);
        E(qf(), O);
        E(mo(), O);
        E(H0(), O);
        E(B0(), O);
        E(Tf(), O);
        E(K0(), O);
        E(G0(), O);
        E(Y0(), O);
        E(Vf(), O);
        E(Z0(), O);
        E(I0(), O);
        E(F0(), O);
        E($0(), O);
        E(ag(), O);
        E(rg(), O);
        E(Xf(), O);
        E(ig(), O);
        E($f(), O);
        E(au(), O);
        E(yo(), O);
        E(lg(), O);
        E(Ws(), O);
        E(dg(), O);
        E(nd(), O);
        E(eu(), O);
        E(mf(), O);
        E(bf(), O);
        E(io(), O);
        E(If(), O);
        E(pg(), O);
        E(gg(), O);
        E(bg(), O);
        E(Ag(), O);
        E(Mg(), O);
        E(Cg(), O);
        E(wg(), O)
    }
    );
    var X = b(_n => {
        "use strict";
        var JC = _n && _n.__createBinding || (Object.create ? (function(e, t, n, a) {
            a === void 0 && (a = n);
            var r = Object.getOwnPropertyDescriptor(t, n);
            (!r || ("get"in r ? !t.__esModule : r.writable || r.configurable)) && (r = {
                enumerable: !0,
                get: i(function() {
                    return t[n]
                }, "get")
            }),
            Object.defineProperty(e, a, r)
        }
        ) : (function(e, t, n, a) {
            a === void 0 && (a = n),
            e[a] = t[n]
        }
        ))
          , FC = _n && _n.__exportStar || function(e, t) {
            for (var n in e)
                n !== "default" && !Object.prototype.hasOwnProperty.call(t, n) && JC(t, e, n)
        }
        ;
        Object.defineProperty(_n, "__esModule", {
            value: !0
        });
        _n.__LIB_COMMONS = void 0;
        _n.__LIB_COMMONS = {};
        FC(qg(), _n)
    }
    );
    var cv = b( (B8, ov) => {
        "use strict";
        var Sd = Object.defineProperty
          , pN = Object.getOwnPropertyDescriptor
          , hN = Object.getOwnPropertyNames
          , yN = Object.prototype.hasOwnProperty
          , gN = i( (e, t) => {
            for (var n in t)
                Sd(e, n, {
                    get: t[n],
                    enumerable: !0
                })
        }
        , "Ae")
          , vN = i( (e, t, n, a) => {
            if (t && typeof t == "object" || typeof t == "function")
                for (let r of hN(t))
                    !yN.call(e, r) && r !== n && Sd(e, r, {
                        get: i( () => t[r], "get"),
                        enumerable: !(a = pN(t, r)) || a.enumerable
                    });
            return e
        }
        , "Ie")
          , bN = i(e => vN(Sd({}, "__esModule", {
            value: !0
        }), e), "De")
          , ev = {};
        gN(ev, {
            Immer: i( () => iv, "Immer"),
            applyPatches: i( () => zN, "applyPatches"),
            castDraft: i( () => HN, "castDraft"),
            castImmutable: i( () => BN, "castImmutable"),
            createDraft: i( () => jN, "createDraft"),
            current: i( () => uv, "current"),
            enableMapSet: i( () => CN, "enableMapSet"),
            enablePatches: i( () => DN, "enablePatches"),
            finishDraft: i( () => UN, "finishDraft"),
            freeze: i( () => Do, "freeze"),
            immerable: i( () => Br, "immerable"),
            isDraft: i( () => Tn, "isDraft"),
            isDraftable: i( () => It, "isDraftable"),
            nothing: i( () => xo, "nothing"),
            original: i( () => _N, "original"),
            produce: i( () => NN, "produce"),
            produceWithPatches: i( () => RN, "produceWithPatches"),
            setAutoFreeze: i( () => wN, "setAutoFreeze"),
            setUseStrictShallowCopy: i( () => qN, "setUseStrictShallowCopy")
        });
        ov.exports = bN(ev);
        var xo = Symbol.for("immer-nothing")
          , Br = Symbol.for("immer-draftable")
          , Z = Symbol.for("immer-state");
        function qe(e, ...t) {
            throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)
        }
        i(qe, "h");
        var ka = Object.getPrototypeOf;
        function Tn(e) {
            return !!e && !!e[Z]
        }
        i(Tn, "O");
        function It(e) {
            return e ? tv(e) || Array.isArray(e) || !!e[Br] || !!e.constructor?.[Br] || yu(e) || gu(e) : !1
        }
        i(It, "A");
        var SN = Object.prototype.constructor.toString();
        function tv(e) {
            if (!e || typeof e != "object")
                return !1;
            let t = ka(e);
            if (t === null)
                return !0;
            let n = Object.hasOwnProperty.call(t, "constructor") && t.constructor;
            return n === Object ? !0 : typeof n == "function" && Function.toString.call(n) === SN
        }
        i(tv, "ye");
        function _N(e) {
            return Tn(e) || qe(15, e),
            e[Z].t
        }
        i(_N, "le");
        function Pr(e, t) {
            Ia(e) === 0 ? Reflect.ownKeys(e).forEach(n => {
                t(n, e[n], e)
            }
            ) : e.forEach( (n, a) => t(a, n, e))
        }
        i(Pr, "_");
        function Ia(e) {
            let t = e[Z];
            return t ? t.o : Array.isArray(e) ? 1 : yu(e) ? 2 : gu(e) ? 3 : 0
        }
        i(Ia, "C");
        function du(e, t) {
            return Ia(e) === 2 ? e.has(t) : Object.prototype.hasOwnProperty.call(e, t)
        }
        i(du, "R");
        function md(e, t) {
            return Ia(e) === 2 ? e.get(t) : e[t]
        }
        i(md, "X");
        function nv(e, t, n) {
            let a = Ia(e);
            a === 2 ? e.set(t, n) : a === 3 ? e.add(n) : e[t] = n
        }
        i(nv, "Q");
        function ON(e, t) {
            return e === t ? e !== 0 || 1 / e === 1 / t : e !== e && t !== t
        }
        i(ON, "pe");
        function yu(e) {
            return e instanceof Map
        }
        i(yu, "v");
        function gu(e) {
            return e instanceof Set
        }
        i(gu, "k");
        function we(e) {
            return e.e || e.t
        }
        i(we, "T");
        function yd(e, t) {
            if (yu(e))
                return new Map(e);
            if (gu(e))
                return new Set(e);
            if (Array.isArray(e))
                return Array.prototype.slice.call(e);
            let n = tv(e);
            if (t === !0 || t === "class_only" && !n) {
                let a = Object.getOwnPropertyDescriptors(e);
                delete a[Z];
                let r = Reflect.ownKeys(a);
                for (let u = 0; u < r.length; u++) {
                    let l = r[u]
                      , o = a[l];
                    o.writable === !1 && (o.writable = !0,
                    o.configurable = !0),
                    (o.get || o.set) && (a[l] = {
                        configurable: !0,
                        writable: !0,
                        enumerable: o.enumerable,
                        value: e[l]
                    })
                }
                return Object.create(ka(e), a)
            } else {
                let a = ka(e);
                if (a !== null && n)
                    return {
                        ...e
                    };
                let r = Object.create(a);
                return Object.assign(r, e)
            }
        }
        i(yd, "L");
        function Do(e, t=!1) {
            return Co(e) || Tn(e) || !It(e) || (Ia(e) > 1 && (e.set = e.add = e.clear = e.delete = EN),
            Object.freeze(e),
            t && Object.entries(e).forEach( ([n,a]) => Do(a, !0))),
            e
        }
        i(Do, "K");
        function EN() {
            qe(2)
        }
        i(EN, "Me");
        function Co(e) {
            return Object.isFrozen(e)
        }
        i(Co, "$");
        var gd = {};
        function Ja(e) {
            let t = gd[e];
            return t || qe(0, e),
            t
        }
        i(Ja, "w");
        function av(e, t) {
            gd[e] || (gd[e] = t)
        }
        i(av, "Y");
        var mu;
        function To() {
            return mu
        }
        i(To, "B");
        function TN(e, t) {
            return {
                a: [],
                i: e,
                p: t,
                P: !0,
                d: 0
            }
        }
        i(TN, "_e");
        function Jg(e, t) {
            t && (Ja("Patches"),
            e.f = [],
            e.h = [],
            e.b = t)
        }
        i(Jg, "oe");
        function vd(e) {
            bd(e),
            e.a.forEach(AN),
            e.a = null
        }
        i(vd, "V");
        function bd(e) {
            e === mu && (mu = e.i)
        }
        i(bd, "Z");
        function Fg(e) {
            return mu = TN(mu, e)
        }
        i(Fg, "ie");
        function AN(e) {
            let t = e[Z];
            t.o === 0 || t.o === 1 ? t.x() : t.m = !0
        }
        i(AN, "we");
        function $g(e, t) {
            t.d = t.a.length;
            let n = t.a[0];
            return e !== void 0 && e !== n ? (n[Z].s && (vd(t),
            qe(4)),
            It(e) && (e = Ao(t, e),
            t.i || Mo(t, e)),
            t.f && Ja("Patches").T(n[Z].t, e, t.f, t.h)) : e = Ao(t, n, []),
            vd(t),
            t.f && t.b(t.f, t.h),
            e !== xo ? e : void 0
        }
        i($g, "se");
        function Ao(e, t, n) {
            if (Co(t))
                return t;
            let a = t[Z];
            if (!a)
                return Pr(t, (r, u) => Wg(e, a, t, r, u, n)),
                t;
            if (a.n !== e)
                return t;
            if (!a.s)
                return Mo(e, a.t, !0),
                a.t;
            if (!a.c) {
                a.c = !0,
                a.n.d--;
                let r = a.e
                  , u = r
                  , l = !1;
                a.o === 3 && (u = new Set(r),
                r.clear(),
                l = !0),
                Pr(u, (o, c) => Wg(e, a, r, o, c, n, l)),
                Mo(e, r, !1),
                n && e.f && Ja("Patches").g(a, n, e.f, e.h)
            }
            return a.e
        }
        i(Ao, "ee");
        function Wg(e, t, n, a, r, u, l) {
            if (Tn(r)) {
                let o = u && t && t.o !== 3 && !du(t.r, a) ? u.concat(a) : void 0
                  , c = Ao(e, r, o);
                if (nv(n, a, c),
                Tn(c))
                    e.P = !1;
                else
                    return
            } else
                l && n.add(r);
            if (It(r) && !Co(r)) {
                if (!e.p.y && e.d < 1)
                    return;
                Ao(e, r),
                (!t || !t.n.i) && typeof a != "symbol" && Object.prototype.propertyIsEnumerable.call(n, a) && Mo(e, r)
            }
        }
        i(Wg, "de");
        function Mo(e, t, n=!1) {
            !e.i && e.p.y && e.P && Do(t, n)
        }
        i(Mo, "te");
        function MN(e, t) {
            let n = Array.isArray(e)
              , a = {
                o: n ? 1 : 0,
                n: t ? t.n : To(),
                s: !1,
                c: !1,
                r: {},
                i: t,
                t: e,
                u: null,
                e: null,
                x: null,
                l: !1
            }
              , r = a
              , u = _d;
            n && (r = [a],
            u = pu);
            let {revoke: l, proxy: o} = Proxy.revocable(r, u);
            return a.u = o,
            a.x = l,
            o
        }
        i(MN, "he");
        var _d = {
            get(e, t) {
                if (t === Z)
                    return e;
                let n = we(e);
                if (!du(n, t))
                    return xN(e, n, t);
                let a = n[t];
                return e.c || !It(a) ? a : a === pd(e.t, t) ? (hd(e),
                e.e[t] = hu(a, e)) : a
            },
            has(e, t) {
                return t in we(e)
            },
            ownKeys(e) {
                return Reflect.ownKeys(we(e))
            },
            set(e, t, n) {
                let a = rv(we(e), t);
                if (a?.set)
                    return a.set.call(e.u, n),
                    !0;
                if (!e.s) {
                    let r = pd(we(e), t)
                      , u = r?.[Z];
                    if (u && u.t === n)
                        return e.e[t] = n,
                        e.r[t] = !1,
                        !0;
                    if (ON(n, r) && (n !== void 0 || du(e.t, t)))
                        return !0;
                    hd(e),
                    En(e)
                }
                return e.e[t] === n && (n !== void 0 || t in e.e) || Number.isNaN(n) && Number.isNaN(e.e[t]) || (e.e[t] = n,
                e.r[t] = !0),
                !0
            },
            deleteProperty(e, t) {
                return pd(e.t, t) !== void 0 || t in e.t ? (e.r[t] = !1,
                hd(e),
                En(e)) : delete e.r[t],
                e.e && delete e.e[t],
                !0
            },
            getOwnPropertyDescriptor(e, t) {
                let n = we(e)
                  , a = Reflect.getOwnPropertyDescriptor(n, t);
                return a && {
                    writable: !0,
                    configurable: e.o !== 1 || t !== "length",
                    enumerable: a.enumerable,
                    value: n[t]
                }
            },
            defineProperty() {
                qe(11)
            },
            getPrototypeOf(e) {
                return ka(e.t)
            },
            setPrototypeOf() {
                qe(12)
            }
        }
          , pu = {};
        Pr(_d, (e, t) => {
            pu[e] = function() {
                return arguments[0] = arguments[0][0],
                t.apply(this, arguments)
            }
        }
        );
        pu.deleteProperty = function(e, t) {
            return pu.set.call(this, e, t, void 0)
        }
        ;
        pu.set = function(e, t, n) {
            return _d.set.call(this, e[0], t, n, e[0])
        }
        ;
        function pd(e, t) {
            let n = e[Z];
            return (n ? we(n) : e)[t]
        }
        i(pd, "ce");
        function xN(e, t, n) {
            let a = rv(t, n);
            return a ? "value"in a ? a.value : a.get?.call(e.u) : void 0
        }
        i(xN, "Ee");
        function rv(e, t) {
            if (!(t in e))
                return;
            let n = ka(e);
            for (; n; ) {
                let a = Object.getOwnPropertyDescriptor(n, t);
                if (a)
                    return a;
                n = ka(n)
            }
        }
        i(rv, "me");
        function En(e) {
            e.s || (e.s = !0,
            e.i && En(e.i))
        }
        i(En, "E");
        function hd(e) {
            e.e || (e.e = yd(e.t, e.n.p.S))
        }
        i(hd, "fe");
        var iv = class {
            static{i(this, "J")
            }constructor(e) {
                this.y = !0,
                this.S = !1,
                this.produce = (t, n, a) => {
                    if (typeof t == "function" && typeof n != "function") {
                        let u = n;
                        n = t;
                        let l = this;
                        return function(o=u, ...c) {
                            return l.produce(o, s => n.call(this, s, ...c))
                        }
                    }
                    typeof n != "function" && qe(6),
                    a !== void 0 && typeof a != "function" && qe(7);
                    let r;
                    if (It(t)) {
                        let u = Fg(this)
                          , l = hu(t, void 0)
                          , o = !0;
                        try {
                            r = n(l),
                            o = !1
                        } finally {
                            o ? vd(u) : bd(u)
                        }
                        return Jg(u, a),
                        $g(r, u)
                    } else if (!t || typeof t != "object") {
                        if (r = n(t),
                        r === void 0 && (r = t),
                        r === xo && (r = void 0),
                        this.y && Do(r, !0),
                        a) {
                            let u = []
                              , l = [];
                            Ja("Patches").T(t, r, u, l),
                            a(u, l)
                        }
                        return r
                    } else
                        qe(1, t)
                }
                ,
                this.produceWithPatches = (t, n) => {
                    if (typeof t == "function")
                        return (u, ...l) => this.produceWithPatches(u, o => t(o, ...l));
                    let a, r;
                    return [this.produce(t, n, (u, l) => {
                        a = u,
                        r = l
                    }
                    ), a, r]
                }
                ,
                typeof e?.autoFreeze == "boolean" && this.setAutoFreeze(e.autoFreeze),
                typeof e?.useStrictShallowCopy == "boolean" && this.setUseStrictShallowCopy(e.useStrictShallowCopy)
            }
            createDraft(e) {
                It(e) || qe(8),
                Tn(e) && (e = uv(e));
                let t = Fg(this)
                  , n = hu(e, void 0);
                return n[Z].l = !0,
                bd(t),
                n
            }
            finishDraft(e, t) {
                let n = e && e[Z];
                (!n || !n.l) && qe(9);
                let {n: a} = n;
                return Jg(a, t),
                $g(void 0, a)
            }
            setAutoFreeze(e) {
                this.y = e
            }
            setUseStrictShallowCopy(e) {
                this.S = e
            }
            applyPatches(e, t) {
                let n;
                for (n = t.length - 1; n >= 0; n--) {
                    let r = t[n];
                    if (r.path.length === 0 && r.op === "replace") {
                        e = r.value;
                        break
                    }
                }
                n > -1 && (t = t.slice(n + 1));
                let a = Ja("Patches").A;
                return Tn(e) ? a(e, t) : this.produce(e, r => a(r, t))
            }
        }
        ;
        function hu(e, t) {
            let n = yu(e) ? Ja("MapSet").I(e, t) : gu(e) ? Ja("MapSet").D(e, t) : MN(e, t);
            return (t ? t.n : To()).a.push(n),
            n
        }
        i(hu, "W");
        function uv(e) {
            return Tn(e) || qe(10, e),
            lv(e)
        }
        i(uv, "re");
        function lv(e) {
            if (!It(e) || Co(e))
                return e;
            let t = e[Z], n;
            if (t) {
                if (!t.s)
                    return t.t;
                t.c = !0,
                n = yd(e, t.n.p.S)
            } else
                n = yd(e, !0);
            return Pr(n, (a, r) => {
                nv(n, a, lv(r))
            }
            ),
            t && (t.c = !1),
            n
        }
        i(lv, "Se");
        function DN() {
            let e = "replace"
              , t = "add"
              , n = "remove";
            function a(m, d, g, T) {
                switch (m.o) {
                case 0:
                case 2:
                    return u(m, d, g, T);
                case 1:
                    return r(m, d, g, T);
                case 3:
                    return l(m, d, g, T)
                }
            }
            i(a, "i");
            function r(m, d, g, T) {
                let {t: A, r: R} = m
                  , p = m.e;
                p.length < A.length && ([A,p] = [p, A],
                [g,T] = [T, g]);
                for (let f = 0; f < A.length; f++)
                    if (R[f] && p[f] !== A[f]) {
                        let h = d.concat([f]);
                        g.push({
                            op: e,
                            path: h,
                            value: y(p[f])
                        }),
                        T.push({
                            op: e,
                            path: h,
                            value: y(A[f])
                        })
                    }
                for (let f = A.length; f < p.length; f++) {
                    let h = d.concat([f]);
                    g.push({
                        op: t,
                        path: h,
                        value: y(p[f])
                    })
                }
                for (let f = p.length - 1; A.length <= f; --f) {
                    let h = d.concat([f]);
                    T.push({
                        op: n,
                        path: h
                    })
                }
            }
            i(r, "f");
            function u(m, d, g, T) {
                let {t: A, e: R} = m;
                Pr(m.r, (p, f) => {
                    let h = md(A, p)
                      , v = md(R, p)
                      , S = f ? du(A, p) ? e : t : n;
                    if (h === v && S === e)
                        return;
                    let x = d.concat(p);
                    g.push(S === n ? {
                        op: S,
                        path: x
                    } : {
                        op: S,
                        path: x,
                        value: v
                    }),
                    T.push(S === t ? {
                        op: n,
                        path: x
                    } : S === n ? {
                        op: t,
                        path: x,
                        value: y(h)
                    } : {
                        op: e,
                        path: x,
                        value: y(h)
                    })
                }
                )
            }
            i(u, "l");
            function l(m, d, g, T) {
                let {t: A, e: R} = m
                  , p = 0;
                A.forEach(f => {
                    if (!R.has(f)) {
                        let h = d.concat([p]);
                        g.push({
                            op: n,
                            path: h,
                            value: f
                        }),
                        T.unshift({
                            op: t,
                            path: h,
                            value: f
                        })
                    }
                    p++
                }
                ),
                p = 0,
                R.forEach(f => {
                    if (!A.has(f)) {
                        let h = d.concat([p]);
                        g.push({
                            op: t,
                            path: h,
                            value: f
                        }),
                        T.unshift({
                            op: n,
                            path: h,
                            value: f
                        })
                    }
                    p++
                }
                )
            }
            i(l, "c");
            function o(m, d, g, T) {
                g.push({
                    op: e,
                    path: [],
                    value: d === xo ? void 0 : d
                }),
                T.push({
                    op: e,
                    path: [],
                    value: m
                })
            }
            i(o, "b");
            function c(m, d) {
                return d.forEach(g => {
                    let {path: T, op: A} = g
                      , R = m;
                    for (let v = 0; v < T.length - 1; v++) {
                        let S = Ia(R)
                          , x = T[v];
                        typeof x != "string" && typeof x != "number" && (x = "" + x),
                        (S === 0 || S === 1) && (x === "__proto__" || x === "constructor") && qe(19),
                        typeof R == "function" && x === "prototype" && qe(19),
                        R = md(R, x),
                        typeof R != "object" && qe(18, T.join("/"))
                    }
                    let p = Ia(R)
                      , f = s(g.value)
                      , h = T[T.length - 1];
                    switch (A) {
                    case e:
                        switch (p) {
                        case 2:
                            return R.set(h, f);
                        case 3:
                            qe(16);
                        default:
                            return R[h] = f
                        }
                    case t:
                        switch (p) {
                        case 1:
                            return h === "-" ? R.push(f) : R.splice(h, 0, f);
                        case 2:
                            return R.set(h, f);
                        case 3:
                            return R.add(f);
                        default:
                            return R[h] = f
                        }
                    case n:
                        switch (p) {
                        case 1:
                            return R.splice(h, 1);
                        case 2:
                            return R.delete(h);
                        case 3:
                            return R.delete(g.value);
                        default:
                            return delete R[h]
                        }
                    default:
                        qe(17, A)
                    }
                }
                ),
                m
            }
            i(c, "a");
            function s(m) {
                if (!It(m))
                    return m;
                if (Array.isArray(m))
                    return m.map(s);
                if (yu(m))
                    return new Map(Array.from(m.entries()).map( ([g,T]) => [g, s(T)]));
                if (gu(m))
                    return new Set(Array.from(m).map(s));
                let d = Object.create(ka(m));
                for (let g in m)
                    d[g] = s(m[g]);
                return du(m, Br) && (d[Br] = m[Br]),
                d
            }
            i(s, "o");
            function y(m) {
                return Tn(m) ? s(m) : m
            }
            i(y, "p"),
            av("Patches", {
                A: c,
                g: a,
                T: o
            })
        }
        i(DN, "Pe");
        function CN() {
            class e extends Map {
                static{i(this, "e")
                }constructor(c, s) {
                    super(),
                    this[Z] = {
                        o: 2,
                        i: s,
                        n: s ? s.n : To(),
                        s: !1,
                        c: !1,
                        e: void 0,
                        r: void 0,
                        t: c,
                        u: this,
                        l: !1,
                        m: !1
                    }
                }
                get size() {
                    return we(this[Z]).size
                }
                has(c) {
                    return we(this[Z]).has(c)
                }
                set(c, s) {
                    let y = this[Z];
                    return l(y),
                    (!we(y).has(c) || we(y).get(c) !== s) && (n(y),
                    En(y),
                    y.r.set(c, !0),
                    y.e.set(c, s),
                    y.r.set(c, !0)),
                    this
                }
                delete(c) {
                    if (!this.has(c))
                        return !1;
                    let s = this[Z];
                    return l(s),
                    n(s),
                    En(s),
                    s.t.has(c) ? s.r.set(c, !1) : s.r.delete(c),
                    s.e.delete(c),
                    !0
                }
                clear() {
                    let c = this[Z];
                    l(c),
                    we(c).size && (n(c),
                    En(c),
                    c.r = new Map,
                    Pr(c.t, s => {
                        c.r.set(s, !1)
                    }
                    ),
                    c.e.clear())
                }
                forEach(c, s) {
                    let y = this[Z];
                    we(y).forEach( (m, d, g) => {
                        c.call(s, this.get(d), d, this)
                    }
                    )
                }
                get(c) {
                    let s = this[Z];
                    l(s);
                    let y = we(s).get(c);
                    if (s.c || !It(y) || y !== s.t.get(c))
                        return y;
                    let m = hu(y, s);
                    return n(s),
                    s.e.set(c, m),
                    m
                }
                keys() {
                    return we(this[Z]).keys()
                }
                values() {
                    let c = this.keys();
                    return {
                        [Symbol.iterator]: () => this.values(),
                        next: i( () => {
                            let s = c.next();
                            return s.done ? s : {
                                done: !1,
                                value: this.get(s.value)
                            }
                        }
                        , "next")
                    }
                }
                entries() {
                    let c = this.keys();
                    return {
                        [Symbol.iterator]: () => this.entries(),
                        next: i( () => {
                            let s = c.next();
                            if (s.done)
                                return s;
                            let y = this.get(s.value);
                            return {
                                done: !1,
                                value: [s.value, y]
                            }
                        }
                        , "next")
                    }
                }
                [Symbol.iterator]() {
                    return this.entries()
                }
            }
            function t(o, c) {
                return new e(o,c)
            }
            i(t, "t");
            function n(o) {
                o.e || (o.r = new Map,
                o.e = new Map(o.t))
            }
            i(n, "r");
            class a extends Set {
                static{i(this, "n")
                }constructor(c, s) {
                    super(),
                    this[Z] = {
                        o: 3,
                        i: s,
                        n: s ? s.n : To(),
                        s: !1,
                        c: !1,
                        e: void 0,
                        t: c,
                        u: this,
                        a: new Map,
                        m: !1,
                        l: !1
                    }
                }
                get size() {
                    return we(this[Z]).size
                }
                has(c) {
                    let s = this[Z];
                    return l(s),
                    s.e ? !!(s.e.has(c) || s.a.has(c) && s.e.has(s.a.get(c))) : s.t.has(c)
                }
                add(c) {
                    let s = this[Z];
                    return l(s),
                    this.has(c) || (u(s),
                    En(s),
                    s.e.add(c)),
                    this
                }
                delete(c) {
                    if (!this.has(c))
                        return !1;
                    let s = this[Z];
                    return l(s),
                    u(s),
                    En(s),
                    s.e.delete(c) || (s.a.has(c) ? s.e.delete(s.a.get(c)) : !1)
                }
                clear() {
                    let c = this[Z];
                    l(c),
                    we(c).size && (u(c),
                    En(c),
                    c.e.clear())
                }
                values() {
                    let c = this[Z];
                    return l(c),
                    u(c),
                    c.e.values()
                }
                entries() {
                    let c = this[Z];
                    return l(c),
                    u(c),
                    c.e.entries()
                }
                keys() {
                    return this.values()
                }
                [Symbol.iterator]() {
                    return this.values()
                }
                forEach(c, s) {
                    let y = this.values()
                      , m = y.next();
                    for (; !m.done; )
                        c.call(s, m.value, m.value, this),
                        m = y.next()
                }
            }
            function r(o, c) {
                return new a(o,c)
            }
            i(r, "i");
            function u(o) {
                o.e || (o.e = new Set,
                o.t.forEach(c => {
                    if (It(c)) {
                        let s = hu(c, o);
                        o.a.set(c, s),
                        o.e.add(s)
                    } else
                        o.e.add(c)
                }
                ))
            }
            i(u, "f");
            function l(o) {
                o.m && qe(3, JSON.stringify(we(o)))
            }
            i(l, "l"),
            av("MapSet", {
                I: t,
                D: r
            })
        }
        i(CN, "xe");
        var ht = new iv
          , NN = ht.produce
          , RN = ht.produceWithPatches.bind(ht)
          , wN = ht.setAutoFreeze.bind(ht)
          , qN = ht.setUseStrictShallowCopy.bind(ht)
          , zN = ht.applyPatches.bind(ht)
          , jN = ht.createDraft.bind(ht)
          , UN = ht.finishDraft.bind(ht);
        function HN(e) {
            return e
        }
        i(HN, "ke");
        function BN(e) {
            return e
        }
        i(BN, "Ke")
    }
    );
    var vu = b( (L8, sv) => {
        "use strict";
        sv.exports = cv()
    }
    );
    var Ov = b(B => {
        "use strict";
        var Ed = Symbol.for("react.transitional.element")
          , PN = Symbol.for("react.portal")
          , KN = Symbol.for("react.fragment")
          , LN = Symbol.for("react.strict_mode")
          , GN = Symbol.for("react.profiler")
          , VN = Symbol.for("react.consumer")
          , YN = Symbol.for("react.context")
          , XN = Symbol.for("react.forward_ref")
          , QN = Symbol.for("react.suspense")
          , ZN = Symbol.for("react.memo")
          , yv = Symbol.for("react.lazy")
          , fv = Symbol.iterator;
        function kN(e) {
            return e === null || typeof e != "object" ? null : (e = fv && e[fv] || e["@@iterator"],
            typeof e == "function" ? e : null)
        }
        i(kN, "getIteratorFn");
        var gv = {
            isMounted: i(function() {
                return !1
            }, "isMounted"),
            enqueueForceUpdate: i(function() {}, "enqueueForceUpdate"),
            enqueueReplaceState: i(function() {}, "enqueueReplaceState"),
            enqueueSetState: i(function() {}, "enqueueSetState")
        }
          , vv = Object.assign
          , bv = {};
        function Lr(e, t, n) {
            this.props = e,
            this.context = t,
            this.refs = bv,
            this.updater = n || gv
        }
        i(Lr, "Component");
        Lr.prototype.isReactComponent = {};
        Lr.prototype.setState = function(e, t) {
            if (typeof e != "object" && typeof e != "function" && e != null)
                throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
            this.updater.enqueueSetState(this, e, t, "setState")
        }
        ;
        Lr.prototype.forceUpdate = function(e) {
            this.updater.enqueueForceUpdate(this, e, "forceUpdate")
        }
        ;
        function Sv() {}
        i(Sv, "ComponentDummy");
        Sv.prototype = Lr.prototype;
        function Td(e, t, n) {
            this.props = e,
            this.context = t,
            this.refs = bv,
            this.updater = n || gv
        }
        i(Td, "PureComponent");
        var Ad = Td.prototype = new Sv;
        Ad.constructor = Td;
        vv(Ad, Lr.prototype);
        Ad.isPureReactComponent = !0;
        var dv = Array.isArray
          , fe = {
            H: null,
            A: null,
            T: null,
            S: null,
            V: null
        }
          , _v = Object.prototype.hasOwnProperty;
        function Md(e, t, n, a, r, u) {
            return n = u.ref,
            {
                $$typeof: Ed,
                type: e,
                key: t,
                ref: n !== void 0 ? n : null,
                props: u
            }
        }
        i(Md, "ReactElement");
        function IN(e, t) {
            return Md(e.type, t, void 0, void 0, void 0, e.props)
        }
        i(IN, "cloneAndReplaceKey");
        function xd(e) {
            return typeof e == "object" && e !== null && e.$$typeof === Ed
        }
        i(xd, "isValidElement");
        function JN(e) {
            var t = {
                "=": "=0",
                ":": "=2"
            };
            return "$" + e.replace(/[=:]/g, function(n) {
                return t[n]
            })
        }
        i(JN, "escape");
        var mv = /\/+/g;
        function Od(e, t) {
            return typeof e == "object" && e !== null && e.key != null ? JN("" + e.key) : t.toString(36)
        }
        i(Od, "getElementKey");
        function pv() {}
        i(pv, "noop$1");
        function FN(e) {
            switch (e.status) {
            case "fulfilled":
                return e.value;
            case "rejected":
                throw e.reason;
            default:
                switch (typeof e.status == "string" ? e.then(pv, pv) : (e.status = "pending",
                e.then(function(t) {
                    e.status === "pending" && (e.status = "fulfilled",
                    e.value = t)
                }, function(t) {
                    e.status === "pending" && (e.status = "rejected",
                    e.reason = t)
                })),
                e.status) {
                case "fulfilled":
                    return e.value;
                case "rejected":
                    throw e.reason
                }
            }
            throw e
        }
        i(FN, "resolveThenable");
        function Kr(e, t, n, a, r) {
            var u = typeof e;
            (u === "undefined" || u === "boolean") && (e = null);
            var l = !1;
            if (e === null)
                l = !0;
            else
                switch (u) {
                case "bigint":
                case "string":
                case "number":
                    l = !0;
                    break;
                case "object":
                    switch (e.$$typeof) {
                    case Ed:
                    case PN:
                        l = !0;
                        break;
                    case yv:
                        return l = e._init,
                        Kr(l(e._payload), t, n, a, r)
                    }
                }
            if (l)
                return r = r(e),
                l = a === "" ? "." + Od(e, 0) : a,
                dv(r) ? (n = "",
                l != null && (n = l.replace(mv, "$&/") + "/"),
                Kr(r, t, n, "", function(s) {
                    return s
                })) : r != null && (xd(r) && (r = IN(r, n + (r.key == null || e && e.key === r.key ? "" : ("" + r.key).replace(mv, "$&/") + "/") + l)),
                t.push(r)),
                1;
            l = 0;
            var o = a === "" ? "." : a + ":";
            if (dv(e))
                for (var c = 0; c < e.length; c++)
                    a = e[c],
                    u = o + Od(a, c),
                    l += Kr(a, t, n, u, r);
            else if (c = kN(e),
            typeof c == "function")
                for (e = c.call(e),
                c = 0; !(a = e.next()).done; )
                    a = a.value,
                    u = o + Od(a, c++),
                    l += Kr(a, t, n, u, r);
            else if (u === "object") {
                if (typeof e.then == "function")
                    return Kr(FN(e), t, n, a, r);
                throw t = String(e),
                Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.")
            }
            return l
        }
        i(Kr, "mapIntoArray");
        function No(e, t, n) {
            if (e == null)
                return e;
            var a = []
              , r = 0;
            return Kr(e, a, "", "", function(u) {
                return t.call(n, u, r++)
            }),
            a
        }
        i(No, "mapChildren");
        function $N(e) {
            if (e._status === -1) {
                var t = e._result;
                t = t(),
                t.then(function(n) {
                    (e._status === 0 || e._status === -1) && (e._status = 1,
                    e._result = n)
                }, function(n) {
                    (e._status === 0 || e._status === -1) && (e._status = 2,
                    e._result = n)
                }),
                e._status === -1 && (e._status = 0,
                e._result = t)
            }
            if (e._status === 1)
                return e._result.default;
            throw e._result
        }
        i($N, "lazyInitializer");
        var hv = typeof reportError == "function" ? reportError : function(e) {
            if (typeof window == "object" && typeof window.ErrorEvent == "function") {
                var t = new window.ErrorEvent("error",{
                    bubbles: !0,
                    cancelable: !0,
                    message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
                    error: e
                });
                if (!window.dispatchEvent(t))
                    return
            } else if (typeof process == "object" && typeof process.emit == "function") {
                process.emit("uncaughtException", e);
                return
            }
            console.error(e)
        }
        ;
        function WN() {}
        i(WN, "noop");
        B.Children = {
            map: No,
            forEach: i(function(e, t, n) {
                No(e, function() {
                    t.apply(this, arguments)
                }, n)
            }, "forEach"),
            count: i(function(e) {
                var t = 0;
                return No(e, function() {
                    t++
                }),
                t
            }, "count"),
            toArray: i(function(e) {
                return No(e, function(t) {
                    return t
                }) || []
            }, "toArray"),
            only: i(function(e) {
                if (!xd(e))
                    throw Error("React.Children.only expected to receive a single React element child.");
                return e
            }, "only")
        };
        B.Component = Lr;
        B.Fragment = KN;
        B.Profiler = GN;
        B.PureComponent = Td;
        B.StrictMode = LN;
        B.Suspense = QN;
        B.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = fe;
        B.__COMPILER_RUNTIME = {
            __proto__: null,
            c: i(function(e) {
                return fe.H.useMemoCache(e)
            }, "c")
        };
        B.cache = function(e) {
            return function() {
                return e.apply(null, arguments)
            }
        }
        ;
        B.cloneElement = function(e, t, n) {
            if (e == null)
                throw Error("The argument must be a React element, but you passed " + e + ".");
            var a = vv({}, e.props)
              , r = e.key
              , u = void 0;
            if (t != null)
                for (l in t.ref !== void 0 && (u = void 0),
                t.key !== void 0 && (r = "" + t.key),
                t)
                    !_v.call(t, l) || l === "key" || l === "__self" || l === "__source" || l === "ref" && t.ref === void 0 || (a[l] = t[l]);
            var l = arguments.length - 2;
            if (l === 1)
                a.children = n;
            else if (1 < l) {
                for (var o = Array(l), c = 0; c < l; c++)
                    o[c] = arguments[c + 2];
                a.children = o
            }
            return Md(e.type, r, void 0, void 0, u, a)
        }
        ;
        B.createContext = function(e) {
            return e = {
                $$typeof: YN,
                _currentValue: e,
                _currentValue2: e,
                _threadCount: 0,
                Provider: null,
                Consumer: null
            },
            e.Provider = e,
            e.Consumer = {
                $$typeof: VN,
                _context: e
            },
            e
        }
        ;
        B.createElement = function(e, t, n) {
            var a, r = {}, u = null;
            if (t != null)
                for (a in t.key !== void 0 && (u = "" + t.key),
                t)
                    _v.call(t, a) && a !== "key" && a !== "__self" && a !== "__source" && (r[a] = t[a]);
            var l = arguments.length - 2;
            if (l === 1)
                r.children = n;
            else if (1 < l) {
                for (var o = Array(l), c = 0; c < l; c++)
                    o[c] = arguments[c + 2];
                r.children = o
            }
            if (e && e.defaultProps)
                for (a in l = e.defaultProps,
                l)
                    r[a] === void 0 && (r[a] = l[a]);
            return Md(e, u, void 0, void 0, null, r)
        }
        ;
        B.createRef = function() {
            return {
                current: null
            }
        }
        ;
        B.forwardRef = function(e) {
            return {
                $$typeof: XN,
                render: e
            }
        }
        ;
        B.isValidElement = xd;
        B.lazy = function(e) {
            return {
                $$typeof: yv,
                _payload: {
                    _status: -1,
                    _result: e
                },
                _init: $N
            }
        }
        ;
        B.memo = function(e, t) {
            return {
                $$typeof: ZN,
                type: e,
                compare: t === void 0 ? null : t
            }
        }
        ;
        B.startTransition = function(e) {
            var t = fe.T
              , n = {};
            fe.T = n;
            try {
                var a = e()
                  , r = fe.S;
                r !== null && r(n, a),
                typeof a == "object" && a !== null && typeof a.then == "function" && a.then(WN, hv)
            } catch (u) {
                hv(u)
            } finally {
                fe.T = t
            }
        }
        ;
        B.unstable_useCacheRefresh = function() {
            return fe.H.useCacheRefresh()
        }
        ;
        B.use = function(e) {
            return fe.H.use(e)
        }
        ;
        B.useActionState = function(e, t, n) {
            return fe.H.useActionState(e, t, n)
        }
        ;
        B.useCallback = function(e, t) {
            return fe.H.useCallback(e, t)
        }
        ;
        B.useContext = function(e) {
            return fe.H.useContext(e)
        }
        ;
        B.useDebugValue = function() {}
        ;
        B.useDeferredValue = function(e, t) {
            return fe.H.useDeferredValue(e, t)
        }
        ;
        B.useEffect = function(e, t, n) {
            var a = fe.H;
            if (typeof n == "function")
                throw Error("useEffect CRUD overload is not enabled in this build of React.");
            return a.useEffect(e, t)
        }
        ;
        B.useId = function() {
            return fe.H.useId()
        }
        ;
        B.useImperativeHandle = function(e, t, n) {
            return fe.H.useImperativeHandle(e, t, n)
        }
        ;
        B.useInsertionEffect = function(e, t) {
            return fe.H.useInsertionEffect(e, t)
        }
        ;
        B.useLayoutEffect = function(e, t) {
            return fe.H.useLayoutEffect(e, t)
        }
        ;
        B.useMemo = function(e, t) {
            return fe.H.useMemo(e, t)
        }
        ;
        B.useOptimistic = function(e, t) {
            return fe.H.useOptimistic(e, t)
        }
        ;
        B.useReducer = function(e, t, n) {
            return fe.H.useReducer(e, t, n)
        }
        ;
        B.useRef = function(e) {
            return fe.H.useRef(e)
        }
        ;
        B.useState = function(e) {
            return fe.H.useState(e)
        }
        ;
        B.useSyncExternalStore = function(e, t, n) {
            return fe.H.useSyncExternalStore(e, t, n)
        }
        ;
        B.useTransition = function() {
            return fe.H.useTransition()
        }
        ;
        B.version = "19.1.1"
    }
    );
    var k = b( (Y8, Ev) => {
        "use strict";
        Ev.exports = Ov()
    }
    );
    var Tv = b(Ro => {
        "use strict";
        Object.defineProperty(Ro, "__esModule", {
            value: !0
        });
        Ro.Catch = void 0;
        var e3 = k()
          , Dd = class extends e3.Component {
            static{i(this, "Catch")
            }constructor(t) {
                super(t),
                this.state = {
                    hadError: !1
                }
            }
            static getDerivedStateFromError(t) {
                return {
                    hadError: !0
                }
            }
            componentDidCatch(t, n) {}
            render() {
                return this.state.hadError ? this.props.fallback : this.props.children
            }
        }
        ;
        Ro.Catch = Dd
    }
    );
    var Mv = b(wo => {
        "use strict";
        var t3 = Symbol.for("react.transitional.element")
          , n3 = Symbol.for("react.fragment");
        function Av(e, t, n) {
            var a = null;
            if (n !== void 0 && (a = "" + n),
            t.key !== void 0 && (a = "" + t.key),
            "key"in t) {
                n = {};
                for (var r in t)
                    r !== "key" && (n[r] = t[r])
            } else
                n = t;
            return t = n.ref,
            {
                $$typeof: t3,
                type: e,
                key: a,
                ref: t !== void 0 ? t : null,
                props: n
            }
        }
        i(Av, "jsxProd");
        wo.Fragment = n3;
        wo.jsx = Av;
        wo.jsxs = Av
    }
    );
    var ee = b( (I8, xv) => {
        "use strict";
        xv.exports = Mv()
    }
    );
    var Dv = b(qo => {
        "use strict";
        Object.defineProperty(qo, "__esModule", {
            value: !0
        });
        qo.ErrorBoundary = void 0;
        var bu = ee()
          , a3 = k()
          , r3 = X()
          , Cd = Symbol("ok")
          , Nd = class extends a3.Component {
            static{i(this, "ErrorBoundary")
            }constructor(t) {
                super(t),
                this.state = {
                    error: Cd
                }
            }
            static getDerivedStateFromError(t) {
                return {
                    error: t
                }
            }
            componentDidCatch(t, n) {}
            reset = i( () => void this.setState({
                error: Cd
            }), "reset");
            render() {
                let {error: t} = this.state;
                if (t === Cd)
                    return this.props.children;
                let n = t instanceof Error ? t.name : "error"
                  , a = (0,
                r3.formatThrowable)(t);
                return (0,
                bu.jsxs)("div", {
                    className: "CErrorBoundary",
                    children: [(0,
                    bu.jsxs)("h1", {
                        className: "Title",
                        children: ["Uncaught ", n]
                    }), (0,
                    bu.jsx)("button", {
                        onClick: this.reset,
                        children: "Retry"
                    }), (0,
                    bu.jsx)("pre", {
                        className: "Message",
                        children: (0,
                        bu.jsx)("code", {
                            children: a
                        })
                    })]
                })
            }
        }
        ;
        qo.ErrorBoundary = Nd
    }
    );
    var Cv = b(Rd => {
        "use strict";
        Object.defineProperty(Rd, "__esModule", {
            value: !0
        });
        Rd.markDraftable = l3;
        var i3 = X()
          , u3 = vu();
        function l3(e, t=!0) {
            return (0,
            i3.defineProperty)(e.prototype, u3.immerable, {
                configurable: !0,
                value: t
            }),
            e
        }
        i(l3, "markDraftable")
    }
    );
    var Pv = b(de => {
        "use strict";
        function jd(e, t) {
            var n = e.length;
            e.push(t);
            e: for (; 0 < n; ) {
                var a = n - 1 >>> 1
                  , r = e[a];
                if (0 < zo(r, t))
                    e[a] = t,
                    e[n] = r,
                    n = a;
                else
                    break e
            }
        }
        i(jd, "push");
        function ln(e) {
            return e.length === 0 ? null : e[0]
        }
        i(ln, "peek");
        function Uo(e) {
            if (e.length === 0)
                return null;
            var t = e[0]
              , n = e.pop();
            if (n !== t) {
                e[0] = n;
                e: for (var a = 0, r = e.length, u = r >>> 1; a < u; ) {
                    var l = 2 * (a + 1) - 1
                      , o = e[l]
                      , c = l + 1
                      , s = e[c];
                    if (0 > zo(o, n))
                        c < r && 0 > zo(s, o) ? (e[a] = s,
                        e[c] = n,
                        a = c) : (e[a] = o,
                        e[l] = n,
                        a = l);
                    else if (c < r && 0 > zo(s, n))
                        e[a] = s,
                        e[c] = n,
                        a = c;
                    else
                        break e
                }
            }
            return t
        }
        i(Uo, "pop");
        function zo(e, t) {
            var n = e.sortIndex - t.sortIndex;
            return n !== 0 ? n : e.id - t.id
        }
        i(zo, "compare");
        de.unstable_now = void 0;
        typeof performance == "object" && typeof performance.now == "function" ? (Nv = performance,
        de.unstable_now = function() {
            return Nv.now()
        }
        ) : (wd = Date,
        Rv = wd.now(),
        de.unstable_now = function() {
            return wd.now() - Rv
        }
        );
        var Nv, wd, Rv, An = [], na = [], o3 = 1, qt = null, Qe = 3, Ud = !1, Su = !1, _u = !1, Hd = !1, zv = typeof setTimeout == "function" ? setTimeout : null, jv = typeof clearTimeout == "function" ? clearTimeout : null, wv = typeof setImmediate < "u" ? setImmediate : null;
        function jo(e) {
            for (var t = ln(na); t !== null; ) {
                if (t.callback === null)
                    Uo(na);
                else if (t.startTime <= e)
                    Uo(na),
                    t.sortIndex = t.expirationTime,
                    jd(An, t);
                else
                    break;
                t = ln(na)
            }
        }
        i(jo, "advanceTimers");
        function Bd(e) {
            if (_u = !1,
            jo(e),
            !Su)
                if (ln(An) !== null)
                    Su = !0,
                    Vr || (Vr = !0,
                    Gr());
                else {
                    var t = ln(na);
                    t !== null && Pd(Bd, t.startTime - e)
                }
        }
        i(Bd, "handleTimeout");
        var Vr = !1
          , Ou = -1
          , Uv = 5
          , Hv = -1;
        function Bv() {
            return Hd ? !0 : !(de.unstable_now() - Hv < Uv)
        }
        i(Bv, "shouldYieldToHost");
        function qd() {
            if (Hd = !1,
            Vr) {
                var e = de.unstable_now();
                Hv = e;
                var t = !0;
                try {
                    e: {
                        Su = !1,
                        _u && (_u = !1,
                        jv(Ou),
                        Ou = -1),
                        Ud = !0;
                        var n = Qe;
                        try {
                            t: {
                                for (jo(e),
                                qt = ln(An); qt !== null && !(qt.expirationTime > e && Bv()); ) {
                                    var a = qt.callback;
                                    if (typeof a == "function") {
                                        qt.callback = null,
                                        Qe = qt.priorityLevel;
                                        var r = a(qt.expirationTime <= e);
                                        if (e = de.unstable_now(),
                                        typeof r == "function") {
                                            qt.callback = r,
                                            jo(e),
                                            t = !0;
                                            break t
                                        }
                                        qt === ln(An) && Uo(An),
                                        jo(e)
                                    } else
                                        Uo(An);
                                    qt = ln(An)
                                }
                                if (qt !== null)
                                    t = !0;
                                else {
                                    var u = ln(na);
                                    u !== null && Pd(Bd, u.startTime - e),
                                    t = !1
                                }
                            }
                            break e
                        } finally {
                            qt = null,
                            Qe = n,
                            Ud = !1
                        }
                        t = void 0
                    }
                } finally {
                    t ? Gr() : Vr = !1
                }
            }
        }
        i(qd, "performWorkUntilDeadline");
        var Gr;
        typeof wv == "function" ? Gr = i(function() {
            wv(qd)
        }, "schedulePerformWorkUntilDeadline") : typeof MessageChannel < "u" ? (zd = new MessageChannel,
        qv = zd.port2,
        zd.port1.onmessage = qd,
        Gr = i(function() {
            qv.postMessage(null)
        }, "schedulePerformWorkUntilDeadline")) : Gr = i(function() {
            zv(qd, 0)
        }, "schedulePerformWorkUntilDeadline");
        var zd, qv;
        function Pd(e, t) {
            Ou = zv(function() {
                e(de.unstable_now())
            }, t)
        }
        i(Pd, "requestHostTimeout");
        de.unstable_IdlePriority = 5;
        de.unstable_ImmediatePriority = 1;
        de.unstable_LowPriority = 4;
        de.unstable_NormalPriority = 3;
        de.unstable_Profiling = null;
        de.unstable_UserBlockingPriority = 2;
        de.unstable_cancelCallback = function(e) {
            e.callback = null
        }
        ;
        de.unstable_forceFrameRate = function(e) {
            0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Uv = 0 < e ? Math.floor(1e3 / e) : 5
        }
        ;
        de.unstable_getCurrentPriorityLevel = function() {
            return Qe
        }
        ;
        de.unstable_next = function(e) {
            switch (Qe) {
            case 1:
            case 2:
            case 3:
                var t = 3;
                break;
            default:
                t = Qe
            }
            var n = Qe;
            Qe = t;
            try {
                return e()
            } finally {
                Qe = n
            }
        }
        ;
        de.unstable_requestPaint = function() {
            Hd = !0
        }
        ;
        de.unstable_runWithPriority = function(e, t) {
            switch (e) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                e = 3
            }
            var n = Qe;
            Qe = e;
            try {
                return t()
            } finally {
                Qe = n
            }
        }
        ;
        de.unstable_scheduleCallback = function(e, t, n) {
            var a = de.unstable_now();
            switch (typeof n == "object" && n !== null ? (n = n.delay,
            n = typeof n == "number" && 0 < n ? a + n : a) : n = a,
            e) {
            case 1:
                var r = -1;
                break;
            case 2:
                r = 250;
                break;
            case 5:
                r = 1073741823;
                break;
            case 4:
                r = 1e4;
                break;
            default:
                r = 5e3
            }
            return r = n + r,
            e = {
                id: o3++,
                callback: t,
                priorityLevel: e,
                startTime: n,
                expirationTime: r,
                sortIndex: -1
            },
            n > a ? (e.sortIndex = n,
            jd(na, e),
            ln(An) === null && e === ln(na) && (_u ? (jv(Ou),
            Ou = -1) : _u = !0,
            Pd(Bd, n - a))) : (e.sortIndex = r,
            jd(An, e),
            Su || Ud || (Su = !0,
            Vr || (Vr = !0,
            Gr()))),
            e
        }
        ;
        de.unstable_shouldYield = Bv;
        de.unstable_wrapCallback = function(e) {
            var t = Qe;
            return function() {
                var n = Qe;
                Qe = t;
                try {
                    return e.apply(this, arguments)
                } finally {
                    Qe = n
                }
            }
        }
    }
    );
    var Lv = b( (n7, Kv) => {
        "use strict";
        Kv.exports = Pv()
    }
    );
    var Vv = b(et => {
        "use strict";
        var c3 = k();
        function Gv(e) {
            var t = "https://react.dev/errors/" + e;
            if (1 < arguments.length) {
                t += "?args[]=" + encodeURIComponent(arguments[1]);
                for (var n = 2; n < arguments.length; n++)
                    t += "&args[]=" + encodeURIComponent(arguments[n])
            }
            return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
        }
        i(Gv, "formatProdErrorMessage");
        function aa() {}
        i(aa, "noop");
        var We = {
            d: {
                f: aa,
                r: i(function() {
                    throw Error(Gv(522))
                }, "r"),
                D: aa,
                C: aa,
                L: aa,
                m: aa,
                X: aa,
                S: aa,
                M: aa
            },
            p: 0,
            findDOMNode: null
        }
          , s3 = Symbol.for("react.portal");
        function f3(e, t, n) {
            var a = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
            return {
                $$typeof: s3,
                key: a == null ? null : "" + a,
                children: e,
                containerInfo: t,
                implementation: n
            }
        }
        i(f3, "createPortal$1");
        var Eu = c3.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
        function Ho(e, t) {
            if (e === "font")
                return "";
            if (typeof t == "string")
                return t === "use-credentials" ? t : ""
        }
        i(Ho, "getCrossOriginStringAs");
        et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = We;
        et.createPortal = function(e, t) {
            var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
            if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
                throw Error(Gv(299));
            return f3(e, t, null, n)
        }
        ;
        et.flushSync = function(e) {
            var t = Eu.T
              , n = We.p;
            try {
                if (Eu.T = null,
                We.p = 2,
                e)
                    return e()
            } finally {
                Eu.T = t,
                We.p = n,
                We.d.f()
            }
        }
        ;
        et.preconnect = function(e, t) {
            typeof e == "string" && (t ? (t = t.crossOrigin,
            t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null,
            We.d.C(e, t))
        }
        ;
        et.prefetchDNS = function(e) {
            typeof e == "string" && We.d.D(e)
        }
        ;
        et.preinit = function(e, t) {
            if (typeof e == "string" && t && typeof t.as == "string") {
                var n = t.as
                  , a = Ho(n, t.crossOrigin)
                  , r = typeof t.integrity == "string" ? t.integrity : void 0
                  , u = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
                n === "style" ? We.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
                    crossOrigin: a,
                    integrity: r,
                    fetchPriority: u
                }) : n === "script" && We.d.X(e, {
                    crossOrigin: a,
                    integrity: r,
                    fetchPriority: u,
                    nonce: typeof t.nonce == "string" ? t.nonce : void 0
                })
            }
        }
        ;
        et.preinitModule = function(e, t) {
            if (typeof e == "string")
                if (typeof t == "object" && t !== null) {
                    if (t.as == null || t.as === "script") {
                        var n = Ho(t.as, t.crossOrigin);
                        We.d.M(e, {
                            crossOrigin: n,
                            integrity: typeof t.integrity == "string" ? t.integrity : void 0,
                            nonce: typeof t.nonce == "string" ? t.nonce : void 0
                        })
                    }
                } else
                    t == null && We.d.M(e)
        }
        ;
        et.preload = function(e, t) {
            if (typeof e == "string" && typeof t == "object" && t !== null && typeof t.as == "string") {
                var n = t.as
                  , a = Ho(n, t.crossOrigin);
                We.d.L(e, n, {
                    crossOrigin: a,
                    integrity: typeof t.integrity == "string" ? t.integrity : void 0,
                    nonce: typeof t.nonce == "string" ? t.nonce : void 0,
                    type: typeof t.type == "string" ? t.type : void 0,
                    fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
                    referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
                    imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
                    imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
                    media: typeof t.media == "string" ? t.media : void 0
                })
            }
        }
        ;
        et.preloadModule = function(e, t) {
            if (typeof e == "string")
                if (t) {
                    var n = Ho(t.as, t.crossOrigin);
                    We.d.m(e, {
                        as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
                        crossOrigin: n,
                        integrity: typeof t.integrity == "string" ? t.integrity : void 0
                    })
                } else
                    We.d.m(e)
        }
        ;
        et.requestFormReset = function(e) {
            We.d.r(e)
        }
        ;
        et.unstable_batchedUpdates = function(e, t) {
            return e(t)
        }
        ;
        et.useFormState = function(e, t, n) {
            return Eu.H.useFormState(e, t, n)
        }
        ;
        et.useFormStatus = function() {
            return Eu.H.useHostTransitionStatus()
        }
        ;
        et.version = "19.1.1"
    }
    );
    var Qv = b( (i7, Xv) => {
        "use strict";
        function Yv() {
            if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
                try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Yv)
                } catch (e) {
                    console.error(e)
                }
        }
        i(Yv, "checkDCE");
        Yv(),
        Xv.exports = Vv()
    }
    );
    var k_ = b(is => {
        "use strict";
        var Re = Lv()
          , pb = k()
          , d3 = Qv();
        function _(e) {
            var t = "https://react.dev/errors/" + e;
            if (1 < arguments.length) {
                t += "?args[]=" + encodeURIComponent(arguments[1]);
                for (var n = 2; n < arguments.length; n++)
                    t += "&args[]=" + encodeURIComponent(arguments[n])
            }
            return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
        }
        i(_, "formatProdErrorMessage");
        function hb(e) {
            return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
        }
        i(hb, "isValidContainer");
        function sl(e) {
            var t = e
              , n = e;
            if (e.alternate)
                for (; t.return; )
                    t = t.return;
            else {
                e = t;
                do
                    t = e,
                    (t.flags & 4098) !== 0 && (n = t.return),
                    e = t.return;
                while (e)
            }
            return t.tag === 3 ? n : null
        }
        i(sl, "getNearestMountedFiber");
        function yb(e) {
            if (e.tag === 13) {
                var t = e.memoizedState;
                if (t === null && (e = e.alternate,
                e !== null && (t = e.memoizedState)),
                t !== null)
                    return t.dehydrated
            }
            return null
        }
        i(yb, "getSuspenseInstanceFromFiber");
        function Zv(e) {
            if (sl(e) !== e)
                throw Error(_(188))
        }
        i(Zv, "assertIsMounted");
        function m3(e) {
            var t = e.alternate;
            if (!t) {
                if (t = sl(e),
                t === null)
                    throw Error(_(188));
                return t !== e ? null : e
            }
            for (var n = e, a = t; ; ) {
                var r = n.return;
                if (r === null)
                    break;
                var u = r.alternate;
                if (u === null) {
                    if (a = r.return,
                    a !== null) {
                        n = a;
                        continue
                    }
                    break
                }
                if (r.child === u.child) {
                    for (u = r.child; u; ) {
                        if (u === n)
                            return Zv(r),
                            e;
                        if (u === a)
                            return Zv(r),
                            t;
                        u = u.sibling
                    }
                    throw Error(_(188))
                }
                if (n.return !== a.return)
                    n = r,
                    a = u;
                else {
                    for (var l = !1, o = r.child; o; ) {
                        if (o === n) {
                            l = !0,
                            n = r,
                            a = u;
                            break
                        }
                        if (o === a) {
                            l = !0,
                            a = r,
                            n = u;
                            break
                        }
                        o = o.sibling
                    }
                    if (!l) {
                        for (o = u.child; o; ) {
                            if (o === n) {
                                l = !0,
                                n = u,
                                a = r;
                                break
                            }
                            if (o === a) {
                                l = !0,
                                a = u,
                                n = r;
                                break
                            }
                            o = o.sibling
                        }
                        if (!l)
                            throw Error(_(189))
                    }
                }
                if (n.alternate !== a)
                    throw Error(_(190))
            }
            if (n.tag !== 3)
                throw Error(_(188));
            return n.stateNode.current === n ? e : t
        }
        i(m3, "findCurrentFiberUsingSlowPath");
        function gb(e) {
            var t = e.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6)
                return e;
            for (e = e.child; e !== null; ) {
                if (t = gb(e),
                t !== null)
                    return t;
                e = e.sibling
            }
            return null
        }
        i(gb, "findCurrentHostFiberImpl");
        var le = Object.assign
          , p3 = Symbol.for("react.element")
          , Bo = Symbol.for("react.transitional.element")
          , wu = Symbol.for("react.portal")
          , Jr = Symbol.for("react.fragment")
          , vb = Symbol.for("react.strict_mode")
          , gm = Symbol.for("react.profiler")
          , h3 = Symbol.for("react.provider")
          , bb = Symbol.for("react.consumer")
          , Nn = Symbol.for("react.context")
          , dp = Symbol.for("react.forward_ref")
          , vm = Symbol.for("react.suspense")
          , bm = Symbol.for("react.suspense_list")
          , mp = Symbol.for("react.memo")
          , ua = Symbol.for("react.lazy");
        Symbol.for("react.scope");
        var Sm = Symbol.for("react.activity");
        Symbol.for("react.legacy_hidden");
        Symbol.for("react.tracing_marker");
        var y3 = Symbol.for("react.memo_cache_sentinel");
        Symbol.for("react.view_transition");
        var kv = Symbol.iterator;
        function Tu(e) {
            return e === null || typeof e != "object" ? null : (e = kv && e[kv] || e["@@iterator"],
            typeof e == "function" ? e : null)
        }
        i(Tu, "getIteratorFn");
        var g3 = Symbol.for("react.client.reference");
        function _m(e) {
            if (e == null)
                return null;
            if (typeof e == "function")
                return e.$$typeof === g3 ? null : e.displayName || e.name || null;
            if (typeof e == "string")
                return e;
            switch (e) {
            case Jr:
                return "Fragment";
            case gm:
                return "Profiler";
            case vb:
                return "StrictMode";
            case vm:
                return "Suspense";
            case bm:
                return "SuspenseList";
            case Sm:
                return "Activity"
            }
            if (typeof e == "object")
                switch (e.$$typeof) {
                case wu:
                    return "Portal";
                case Nn:
                    return (e.displayName || "Context") + ".Provider";
                case bb:
                    return (e._context.displayName || "Context") + ".Consumer";
                case dp:
                    var t = e.render;
                    return e = e.displayName,
                    e || (e = t.displayName || t.name || "",
                    e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
                    e;
                case mp:
                    return t = e.displayName || null,
                    t !== null ? t : _m(e.type) || "Memo";
                case ua:
                    t = e._payload,
                    e = e._init;
                    try {
                        return _m(e(t))
                    } catch {}
                }
            return null
        }
        i(_m, "getComponentNameFromType");
        var qu = Array.isArray
          , j = pb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
          , J = d3.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
          , tr = {
            pending: !1,
            data: null,
            method: null,
            action: null
        }
          , Om = []
          , Fr = -1;
        function pn(e) {
            return {
                current: e
            }
        }
        i(pn, "createCursor");
        function He(e) {
            0 > Fr || (e.current = Om[Fr],
            Om[Fr] = null,
            Fr--)
        }
        i(He, "pop");
        function pe(e, t) {
            Fr++,
            Om[Fr] = e.current,
            e.current = t
        }
        i(pe, "push");
        var fn = pn(null)
          , Ju = pn(null)
          , ya = pn(null)
          , pc = pn(null);
        function hc(e, t) {
            switch (pe(ya, t),
            pe(Ju, e),
            pe(fn, null),
            t.nodeType) {
            case 9:
            case 11:
                e = (e = t.documentElement) && (e = e.namespaceURI) ? eb(e) : 0;
                break;
            default:
                if (e = t.tagName,
                t = t.namespaceURI)
                    t = eb(t),
                    e = U_(t, e);
                else
                    switch (e) {
                    case "svg":
                        e = 1;
                        break;
                    case "math":
                        e = 2;
                        break;
                    default:
                        e = 0
                    }
            }
            He(fn),
            pe(fn, e)
        }
        i(hc, "pushHostContainer");
        function yi() {
            He(fn),
            He(Ju),
            He(ya)
        }
        i(yi, "popHostContainer");
        function Em(e) {
            e.memoizedState !== null && pe(pc, e);
            var t = fn.current
              , n = U_(t, e.type);
            t !== n && (pe(Ju, e),
            pe(fn, n))
        }
        i(Em, "pushHostContext");
        function yc(e) {
            Ju.current === e && (He(fn),
            He(Ju)),
            pc.current === e && (He(pc),
            ul._currentValue = tr)
        }
        i(yc, "popHostContext");
        var Tm = Object.prototype.hasOwnProperty
          , pp = Re.unstable_scheduleCallback
          , Kd = Re.unstable_cancelCallback
          , v3 = Re.unstable_shouldYield
          , b3 = Re.unstable_requestPaint
          , dn = Re.unstable_now
          , S3 = Re.unstable_getCurrentPriorityLevel
          , Sb = Re.unstable_ImmediatePriority
          , _b = Re.unstable_UserBlockingPriority
          , gc = Re.unstable_NormalPriority
          , _3 = Re.unstable_LowPriority
          , Ob = Re.unstable_IdlePriority
          , O3 = Re.log
          , E3 = Re.unstable_setDisableYieldValue
          , fl = null
          , St = null;
        function da(e) {
            if (typeof O3 == "function" && E3(e),
            St && typeof St.setStrictMode == "function")
                try {
                    St.setStrictMode(fl, e)
                } catch {}
        }
        i(da, "setIsStrictModeForDevtools");
        var _t = Math.clz32 ? Math.clz32 : M3
          , T3 = Math.log
          , A3 = Math.LN2;
        function M3(e) {
            return e >>>= 0,
            e === 0 ? 32 : 31 - (T3(e) / A3 | 0) | 0
        }
        i(M3, "clz32Fallback");
        var Po = 256
          , Ko = 4194304;
        function $a(e) {
            var t = e & 42;
            if (t !== 0)
                return t;
            switch (e & -e) {
            case 1:
                return 1;
            case 2:
                return 2;
            case 4:
                return 4;
            case 8:
                return 8;
            case 16:
                return 16;
            case 32:
                return 32;
            case 64:
                return 64;
            case 128:
                return 128;
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return e & 4194048;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return e & 62914560;
            case 67108864:
                return 67108864;
            case 134217728:
                return 134217728;
            case 268435456:
                return 268435456;
            case 536870912:
                return 536870912;
            case 1073741824:
                return 0;
            default:
                return e
            }
        }
        i($a, "getHighestPriorityLanes");
        function Yc(e, t, n) {
            var a = e.pendingLanes;
            if (a === 0)
                return 0;
            var r = 0
              , u = e.suspendedLanes
              , l = e.pingedLanes;
            e = e.warmLanes;
            var o = a & 134217727;
            return o !== 0 ? (a = o & ~u,
            a !== 0 ? r = $a(a) : (l &= o,
            l !== 0 ? r = $a(l) : n || (n = o & ~e,
            n !== 0 && (r = $a(n))))) : (o = a & ~u,
            o !== 0 ? r = $a(o) : l !== 0 ? r = $a(l) : n || (n = a & ~e,
            n !== 0 && (r = $a(n)))),
            r === 0 ? 0 : t !== 0 && t !== r && (t & u) === 0 && (u = r & -r,
            n = t & -t,
            u >= n || u === 32 && (n & 4194048) !== 0) ? t : r
        }
        i(Yc, "getNextLanes");
        function dl(e, t) {
            return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
        }
        i(dl, "checkIfRootIsPrerendering");
        function x3(e, t) {
            switch (e) {
            case 1:
            case 2:
            case 4:
            case 8:
            case 64:
                return t + 250;
            case 16:
            case 32:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return t + 5e3;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return -1;
            case 67108864:
            case 134217728:
            case 268435456:
            case 536870912:
            case 1073741824:
                return -1;
            default:
                return -1
            }
        }
        i(x3, "computeExpirationTime");
        function Eb() {
            var e = Po;
            return Po <<= 1,
            (Po & 4194048) === 0 && (Po = 256),
            e
        }
        i(Eb, "claimNextTransitionLane");
        function Tb() {
            var e = Ko;
            return Ko <<= 1,
            (Ko & 62914560) === 0 && (Ko = 4194304),
            e
        }
        i(Tb, "claimNextRetryLane");
        function Ld(e) {
            for (var t = [], n = 0; 31 > n; n++)
                t.push(e);
            return t
        }
        i(Ld, "createLaneMap");
        function ml(e, t) {
            e.pendingLanes |= t,
            t !== 268435456 && (e.suspendedLanes = 0,
            e.pingedLanes = 0,
            e.warmLanes = 0)
        }
        i(ml, "markRootUpdated$1");
        function D3(e, t, n, a, r, u) {
            var l = e.pendingLanes;
            e.pendingLanes = n,
            e.suspendedLanes = 0,
            e.pingedLanes = 0,
            e.warmLanes = 0,
            e.expiredLanes &= n,
            e.entangledLanes &= n,
            e.errorRecoveryDisabledLanes &= n,
            e.shellSuspendCounter = 0;
            var o = e.entanglements
              , c = e.expirationTimes
              , s = e.hiddenUpdates;
            for (n = l & ~n; 0 < n; ) {
                var y = 31 - _t(n)
                  , m = 1 << y;
                o[y] = 0,
                c[y] = -1;
                var d = s[y];
                if (d !== null)
                    for (s[y] = null,
                    y = 0; y < d.length; y++) {
                        var g = d[y];
                        g !== null && (g.lane &= -536870913)
                    }
                n &= ~m
            }
            a !== 0 && Ab(e, a, 0),
            u !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(l & ~t))
        }
        i(D3, "markRootFinished");
        function Ab(e, t, n) {
            e.pendingLanes |= t,
            e.suspendedLanes &= ~t;
            var a = 31 - _t(t);
            e.entangledLanes |= t,
            e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 4194090
        }
        i(Ab, "markSpawnedDeferredLane");
        function Mb(e, t) {
            var n = e.entangledLanes |= t;
            for (e = e.entanglements; n; ) {
                var a = 31 - _t(n)
                  , r = 1 << a;
                r & t | e[a] & t && (e[a] |= t),
                n &= ~r
            }
        }
        i(Mb, "markRootEntangled");
        function hp(e) {
            switch (e) {
            case 2:
                e = 1;
                break;
            case 8:
                e = 4;
                break;
            case 32:
                e = 16;
                break;
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                e = 128;
                break;
            case 268435456:
                e = 134217728;
                break;
            default:
                e = 0
            }
            return e
        }
        i(hp, "getBumpedLaneForHydrationByLane");
        function yp(e) {
            return e &= -e,
            2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
        }
        i(yp, "lanesToEventPriority");
        function xb() {
            var e = J.p;
            return e !== 0 ? e : (e = window.event,
            e === void 0 ? 32 : Q_(e.type))
        }
        i(xb, "resolveUpdatePriority");
        function C3(e, t) {
            var n = J.p;
            try {
                return J.p = e,
                t()
            } finally {
                J.p = n
            }
        }
        i(C3, "runWithPriority");
        var xa = Math.random().toString(36).slice(2)
          , Ze = "__reactFiber$" + xa
          , ct = "__reactProps$" + xa
          , xi = "__reactContainer$" + xa
          , Am = "__reactEvents$" + xa
          , N3 = "__reactListeners$" + xa
          , R3 = "__reactHandles$" + xa
          , Iv = "__reactResources$" + xa
          , pl = "__reactMarker$" + xa;
        function gp(e) {
            delete e[Ze],
            delete e[ct],
            delete e[Am],
            delete e[N3],
            delete e[R3]
        }
        i(gp, "detachDeletedInstance");
        function $r(e) {
            var t = e[Ze];
            if (t)
                return t;
            for (var n = e.parentNode; n; ) {
                if (t = n[xi] || n[Ze]) {
                    if (n = t.alternate,
                    t.child !== null || n !== null && n.child !== null)
                        for (e = ab(e); e !== null; ) {
                            if (n = e[Ze])
                                return n;
                            e = ab(e)
                        }
                    return t
                }
                e = n,
                n = e.parentNode
            }
            return null
        }
        i($r, "getClosestInstanceFromNode");
        function Di(e) {
            if (e = e[Ze] || e[xi]) {
                var t = e.tag;
                if (t === 5 || t === 6 || t === 13 || t === 26 || t === 27 || t === 3)
                    return e
            }
            return null
        }
        i(Di, "getInstanceFromNode");
        function zu(e) {
            var t = e.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6)
                return e.stateNode;
            throw Error(_(33))
        }
        i(zu, "getNodeFromInstance");
        function oi(e) {
            var t = e[Iv];
            return t || (t = e[Iv] = {
                hoistableStyles: new Map,
                hoistableScripts: new Map
            }),
            t
        }
        i(oi, "getResourcesFromRoot");
        function je(e) {
            e[pl] = !0
        }
        i(je, "markNodeAsHoistable");
        var Db = new Set
          , Cb = {};
        function dr(e, t) {
            gi(e, t),
            gi(e + "Capture", t)
        }
        i(dr, "registerTwoPhaseEvent");
        function gi(e, t) {
            for (Cb[e] = t,
            e = 0; e < t.length; e++)
                Db.add(t[e])
        }
        i(gi, "registerDirectEvent");
        var w3 = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
          , Jv = {}
          , Fv = {};
        function q3(e) {
            return Tm.call(Fv, e) ? !0 : Tm.call(Jv, e) ? !1 : w3.test(e) ? Fv[e] = !0 : (Jv[e] = !0,
            !1)
        }
        i(q3, "isAttributeNameSafe");
        function tc(e, t, n) {
            if (q3(t))
                if (n === null)
                    e.removeAttribute(t);
                else {
                    switch (typeof n) {
                    case "undefined":
                    case "function":
                    case "symbol":
                        e.removeAttribute(t);
                        return;
                    case "boolean":
                        var a = t.toLowerCase().slice(0, 5);
                        if (a !== "data-" && a !== "aria-") {
                            e.removeAttribute(t);
                            return
                        }
                    }
                    e.setAttribute(t, "" + n)
                }
        }
        i(tc, "setValueForAttribute");
        function Lo(e, t, n) {
            if (n === null)
                e.removeAttribute(t);
            else {
                switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    e.removeAttribute(t);
                    return
                }
                e.setAttribute(t, "" + n)
            }
        }
        i(Lo, "setValueForKnownAttribute");
        function Mn(e, t, n, a) {
            if (a === null)
                e.removeAttribute(n);
            else {
                switch (typeof a) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    e.removeAttribute(n);
                    return
                }
                e.setAttributeNS(t, n, "" + a)
            }
        }
        i(Mn, "setValueForNamespacedAttribute");
        var Gd, $v;
        function Zr(e) {
            if (Gd === void 0)
                try {
                    throw Error()
                } catch (n) {
                    var t = n.stack.trim().match(/\n( *(at )?)/);
                    Gd = t && t[1] || "",
                    $v = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : ""
                }
            return `
` + Gd + e + $v
        }
        i(Zr, "describeBuiltInComponentFrame");
        var Vd = !1;
        function Yd(e, t) {
            if (!e || Vd)
                return "";
            Vd = !0;
            var n = Error.prepareStackTrace;
            Error.prepareStackTrace = void 0;
            try {
                var a = {
                    DetermineComponentFrameRoot: i(function() {
                        try {
                            if (t) {
                                var m = i(function() {
                                    throw Error()
                                }, "Fake");
                                if (Object.defineProperty(m.prototype, "props", {
                                    set: i(function() {
                                        throw Error()
                                    }, "set")
                                }),
                                typeof Reflect == "object" && Reflect.construct) {
                                    try {
                                        Reflect.construct(m, [])
                                    } catch (g) {
                                        var d = g
                                    }
                                    Reflect.construct(e, [], m)
                                } else {
                                    try {
                                        m.call()
                                    } catch (g) {
                                        d = g
                                    }
                                    e.call(m.prototype)
                                }
                            } else {
                                try {
                                    throw Error()
                                } catch (g) {
                                    d = g
                                }
                                (m = e()) && typeof m.catch == "function" && m.catch(function() {})
                            }
                        } catch (g) {
                            if (g && d && typeof g.stack == "string")
                                return [g.stack, d.stack]
                        }
                        return [null, null]
                    }, "DetermineComponentFrameRoot")
                };
                a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
                var r = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
                r && r.configurable && Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
                    value: "DetermineComponentFrameRoot"
                });
                var u = a.DetermineComponentFrameRoot()
                  , l = u[0]
                  , o = u[1];
                if (l && o) {
                    var c = l.split(`
`)
                      , s = o.split(`
`);
                    for (r = a = 0; a < c.length && !c[a].includes("DetermineComponentFrameRoot"); )
                        a++;
                    for (; r < s.length && !s[r].includes("DetermineComponentFrameRoot"); )
                        r++;
                    if (a === c.length || r === s.length)
                        for (a = c.length - 1,
                        r = s.length - 1; 1 <= a && 0 <= r && c[a] !== s[r]; )
                            r--;
                    for (; 1 <= a && 0 <= r; a--,
                    r--)
                        if (c[a] !== s[r]) {
                            if (a !== 1 || r !== 1)
                                do
                                    if (a--,
                                    r--,
                                    0 > r || c[a] !== s[r]) {
                                        var y = `
` + c[a].replace(" at new ", " at ");
                                        return e.displayName && y.includes("<anonymous>") && (y = y.replace("<anonymous>", e.displayName)),
                                        y
                                    }
                                while (1 <= a && 0 <= r);
                            break
                        }
                }
            } finally {
                Vd = !1,
                Error.prepareStackTrace = n
            }
            return (n = e ? e.displayName || e.name : "") ? Zr(n) : ""
        }
        i(Yd, "describeNativeComponentFrame");
        function z3(e) {
            switch (e.tag) {
            case 26:
            case 27:
            case 5:
                return Zr(e.type);
            case 16:
                return Zr("Lazy");
            case 13:
                return Zr("Suspense");
            case 19:
                return Zr("SuspenseList");
            case 0:
            case 15:
                return Yd(e.type, !1);
            case 11:
                return Yd(e.type.render, !1);
            case 1:
                return Yd(e.type, !0);
            case 31:
                return Zr("Activity");
            default:
                return ""
            }
        }
        i(z3, "describeFiber");
        function Wv(e) {
            try {
                var t = "";
                do
                    t += z3(e),
                    e = e.return;
                while (e);
                return t
            } catch (n) {
                return `
Error generating stack: ` + n.message + `
` + n.stack
            }
        }
        i(Wv, "getStackByFiberInDevAndProd");
        function jt(e) {
            switch (typeof e) {
            case "bigint":
            case "boolean":
            case "number":
            case "string":
            case "undefined":
                return e;
            case "object":
                return e;
            default:
                return ""
            }
        }
        i(jt, "getToStringValue");
        function Nb(e) {
            var t = e.type;
            return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
        }
        i(Nb, "isCheckable");
        function j3(e) {
            var t = Nb(e) ? "checked" : "value"
              , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
              , a = "" + e[t];
            if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
                var r = n.get
                  , u = n.set;
                return Object.defineProperty(e, t, {
                    configurable: !0,
                    get: i(function() {
                        return r.call(this)
                    }, "get"),
                    set: i(function(l) {
                        a = "" + l,
                        u.call(this, l)
                    }, "set")
                }),
                Object.defineProperty(e, t, {
                    enumerable: n.enumerable
                }),
                {
                    getValue: i(function() {
                        return a
                    }, "getValue"),
                    setValue: i(function(l) {
                        a = "" + l
                    }, "setValue"),
                    stopTracking: i(function() {
                        e._valueTracker = null,
                        delete e[t]
                    }, "stopTracking")
                }
            }
        }
        i(j3, "trackValueOnNode");
        function vc(e) {
            e._valueTracker || (e._valueTracker = j3(e))
        }
        i(vc, "track");
        function Rb(e) {
            if (!e)
                return !1;
            var t = e._valueTracker;
            if (!t)
                return !0;
            var n = t.getValue()
              , a = "";
            return e && (a = Nb(e) ? e.checked ? "true" : "false" : e.value),
            e = a,
            e !== n ? (t.setValue(e),
            !0) : !1
        }
        i(Rb, "updateValueIfChanged");
        function bc(e) {
            if (e = e || (typeof document < "u" ? document : void 0),
            typeof e > "u")
                return null;
            try {
                return e.activeElement || e.body
            } catch {
                return e.body
            }
        }
        i(bc, "getActiveElement");
        var U3 = /[\n"\\]/g;
        function Bt(e) {
            return e.replace(U3, function(t) {
                return "\\" + t.charCodeAt(0).toString(16) + " "
            })
        }
        i(Bt, "escapeSelectorAttributeValueInsideDoubleQuotes");
        function Mm(e, t, n, a, r, u, l, o) {
            e.name = "",
            l != null && typeof l != "function" && typeof l != "symbol" && typeof l != "boolean" ? e.type = l : e.removeAttribute("type"),
            t != null ? l === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + jt(t)) : e.value !== "" + jt(t) && (e.value = "" + jt(t)) : l !== "submit" && l !== "reset" || e.removeAttribute("value"),
            t != null ? xm(e, l, jt(t)) : n != null ? xm(e, l, jt(n)) : a != null && e.removeAttribute("value"),
            r == null && u != null && (e.defaultChecked = !!u),
            r != null && (e.checked = r && typeof r != "function" && typeof r != "symbol"),
            o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.name = "" + jt(o) : e.removeAttribute("name")
        }
        i(Mm, "updateInput");
        function wb(e, t, n, a, r, u, l, o) {
            if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u),
            t != null || n != null) {
                if (!(u !== "submit" && u !== "reset" || t != null))
                    return;
                n = n != null ? "" + jt(n) : "",
                t = t != null ? "" + jt(t) : n,
                o || t === e.value || (e.value = t),
                e.defaultValue = t
            }
            a = a ?? r,
            a = typeof a != "function" && typeof a != "symbol" && !!a,
            e.checked = o ? e.checked : !!a,
            e.defaultChecked = !!a,
            l != null && typeof l != "function" && typeof l != "symbol" && typeof l != "boolean" && (e.name = l)
        }
        i(wb, "initInput");
        function xm(e, t, n) {
            t === "number" && bc(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n)
        }
        i(xm, "setDefaultValue");
        function ci(e, t, n, a) {
            if (e = e.options,
            t) {
                t = {};
                for (var r = 0; r < n.length; r++)
                    t["$" + n[r]] = !0;
                for (n = 0; n < e.length; n++)
                    r = t.hasOwnProperty("$" + e[n].value),
                    e[n].selected !== r && (e[n].selected = r),
                    r && a && (e[n].defaultSelected = !0)
            } else {
                for (n = "" + jt(n),
                t = null,
                r = 0; r < e.length; r++) {
                    if (e[r].value === n) {
                        e[r].selected = !0,
                        a && (e[r].defaultSelected = !0);
                        return
                    }
                    t !== null || e[r].disabled || (t = e[r])
                }
                t !== null && (t.selected = !0)
            }
        }
        i(ci, "updateOptions");
        function qb(e, t, n) {
            if (t != null && (t = "" + jt(t),
            t !== e.value && (e.value = t),
            n == null)) {
                e.defaultValue !== t && (e.defaultValue = t);
                return
            }
            e.defaultValue = n != null ? "" + jt(n) : ""
        }
        i(qb, "updateTextarea");
        function zb(e, t, n, a) {
            if (t == null) {
                if (a != null) {
                    if (n != null)
                        throw Error(_(92));
                    if (qu(a)) {
                        if (1 < a.length)
                            throw Error(_(93));
                        a = a[0]
                    }
                    n = a
                }
                n == null && (n = ""),
                t = n
            }
            n = jt(t),
            e.defaultValue = n,
            a = e.textContent,
            a === n && a !== "" && a !== null && (e.value = a)
        }
        i(zb, "initTextarea");
        function vi(e, t) {
            if (t) {
                var n = e.firstChild;
                if (n && n === e.lastChild && n.nodeType === 3) {
                    n.nodeValue = t;
                    return
                }
            }
            e.textContent = t
        }
        i(vi, "setTextContent");
        var H3 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
        function e1(e, t, n) {
            var a = t.indexOf("--") === 0;
            n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || H3.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px"
        }
        i(e1, "setValueForStyle");
        function jb(e, t, n) {
            if (t != null && typeof t != "object")
                throw Error(_(62));
            if (e = e.style,
            n != null) {
                for (var a in n)
                    !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "");
                for (var r in t)
                    a = t[r],
                    t.hasOwnProperty(r) && n[r] !== a && e1(e, r, a)
            } else
                for (var u in t)
                    t.hasOwnProperty(u) && e1(e, u, t[u])
        }
        i(jb, "setValueForStyles");
        function vp(e) {
            if (e.indexOf("-") === -1)
                return !1;
            switch (e) {
            case "annotation-xml":
            case "color-profile":
            case "font-face":
            case "font-face-src":
            case "font-face-uri":
            case "font-face-format":
            case "font-face-name":
            case "missing-glyph":
                return !1;
            default:
                return !0
            }
        }
        i(vp, "isCustomElement");
        var B3 = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
          , P3 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
        function nc(e) {
            return P3.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e
        }
        i(nc, "sanitizeURL");
        var Dm = null;
        function bp(e) {
            return e = e.target || e.srcElement || window,
            e.correspondingUseElement && (e = e.correspondingUseElement),
            e.nodeType === 3 ? e.parentNode : e
        }
        i(bp, "getEventTarget");
        var Wr = null
          , si = null;
        function t1(e) {
            var t = Di(e);
            if (t && (e = t.stateNode)) {
                var n = e[ct] || null;
                e: switch (e = t.stateNode,
                t.type) {
                case "input":
                    if (Mm(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name),
                    t = n.name,
                    n.type === "radio" && t != null) {
                        for (n = e; n.parentNode; )
                            n = n.parentNode;
                        for (n = n.querySelectorAll('input[name="' + Bt("" + t) + '"][type="radio"]'),
                        t = 0; t < n.length; t++) {
                            var a = n[t];
                            if (a !== e && a.form === e.form) {
                                var r = a[ct] || null;
                                if (!r)
                                    throw Error(_(90));
                                Mm(a, r.value, r.defaultValue, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name)
                            }
                        }
                        for (t = 0; t < n.length; t++)
                            a = n[t],
                            a.form === e.form && Rb(a)
                    }
                    break e;
                case "textarea":
                    qb(e, n.value, n.defaultValue);
                    break e;
                case "select":
                    t = n.value,
                    t != null && ci(e, !!n.multiple, t, !1)
                }
            }
        }
        i(t1, "restoreStateOfTarget");
        var Xd = !1;
        function Ub(e, t, n) {
            if (Xd)
                return e(t, n);
            Xd = !0;
            try {
                var a = e(t);
                return a
            } finally {
                if (Xd = !1,
                (Wr !== null || si !== null) && (es(),
                Wr && (t = Wr,
                e = si,
                si = Wr = null,
                t1(t),
                e)))
                    for (t = 0; t < e.length; t++)
                        t1(e[t])
            }
        }
        i(Ub, "batchedUpdates$1");
        function Fu(e, t) {
            var n = e.stateNode;
            if (n === null)
                return null;
            var a = n[ct] || null;
            if (a === null)
                return null;
            n = a[t];
            e: switch (t) {
            case "onClick":
            case "onClickCapture":
            case "onDoubleClick":
            case "onDoubleClickCapture":
            case "onMouseDown":
            case "onMouseDownCapture":
            case "onMouseMove":
            case "onMouseMoveCapture":
            case "onMouseUp":
            case "onMouseUpCapture":
            case "onMouseEnter":
                (a = !a.disabled) || (e = e.type,
                a = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
                e = !a;
                break e;
            default:
                e = !1
            }
            if (e)
                return null;
            if (n && typeof n != "function")
                throw Error(_(231, t, typeof n));
            return n
        }
        i(Fu, "getListener");
        var Hn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
          , Cm = !1;
        if (Hn)
            try {
                Yr = {},
                Object.defineProperty(Yr, "passive", {
                    get: i(function() {
                        Cm = !0
                    }, "get")
                }),
                window.addEventListener("test", Yr, Yr),
                window.removeEventListener("test", Yr, Yr)
            } catch {
                Cm = !1
            }
        var Yr, ma = null, Sp = null, ac = null;
        function Hb() {
            if (ac)
                return ac;
            var e, t = Sp, n = t.length, a, r = "value"in ma ? ma.value : ma.textContent, u = r.length;
            for (e = 0; e < n && t[e] === r[e]; e++)
                ;
            var l = n - e;
            for (a = 1; a <= l && t[n - a] === r[u - a]; a++)
                ;
            return ac = r.slice(e, 1 < a ? 1 - a : void 0)
        }
        i(Hb, "getData");
        function rc(e) {
            var t = e.keyCode;
            return "charCode"in e ? (e = e.charCode,
            e === 0 && t === 13 && (e = 13)) : e = t,
            e === 10 && (e = 13),
            32 <= e || e === 13 ? e : 0
        }
        i(rc, "getEventCharCode");
        function Go() {
            return !0
        }
        i(Go, "functionThatReturnsTrue");
        function n1() {
            return !1
        }
        i(n1, "functionThatReturnsFalse");
        function st(e) {
            function t(n, a, r, u, l) {
                this._reactName = n,
                this._targetInst = r,
                this.type = a,
                this.nativeEvent = u,
                this.target = l,
                this.currentTarget = null;
                for (var o in e)
                    e.hasOwnProperty(o) && (n = e[o],
                    this[o] = n ? n(u) : u[o]);
                return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Go : n1,
                this.isPropagationStopped = n1,
                this
            }
            return i(t, "SyntheticBaseEvent"),
            le(t.prototype, {
                preventDefault: i(function() {
                    this.defaultPrevented = !0;
                    var n = this.nativeEvent;
                    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
                    this.isDefaultPrevented = Go)
                }, "preventDefault"),
                stopPropagation: i(function() {
                    var n = this.nativeEvent;
                    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
                    this.isPropagationStopped = Go)
                }, "stopPropagation"),
                persist: i(function() {}, "persist"),
                isPersistent: Go
            }),
            t
        }
        i(st, "createSyntheticEvent");
        var mr = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: i(function(e) {
                return e.timeStamp || Date.now()
            }, "timeStamp"),
            defaultPrevented: 0,
            isTrusted: 0
        }, Xc = st(mr), hl = le({}, mr, {
            view: 0,
            detail: 0
        }), K3 = st(hl), Qd, Zd, Au, Qc = le({}, hl, {
            screenX: 0,
            screenY: 0,
            clientX: 0,
            clientY: 0,
            pageX: 0,
            pageY: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            getModifierState: _p,
            button: 0,
            buttons: 0,
            relatedTarget: i(function(e) {
                return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
            }, "relatedTarget"),
            movementX: i(function(e) {
                return "movementX"in e ? e.movementX : (e !== Au && (Au && e.type === "mousemove" ? (Qd = e.screenX - Au.screenX,
                Zd = e.screenY - Au.screenY) : Zd = Qd = 0,
                Au = e),
                Qd)
            }, "movementX"),
            movementY: i(function(e) {
                return "movementY"in e ? e.movementY : Zd
            }, "movementY")
        }), a1 = st(Qc), L3 = le({}, Qc, {
            dataTransfer: 0
        }), G3 = st(L3), V3 = le({}, hl, {
            relatedTarget: 0
        }), kd = st(V3), Y3 = le({}, mr, {
            animationName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }), X3 = st(Y3), Q3 = le({}, mr, {
            clipboardData: i(function(e) {
                return "clipboardData"in e ? e.clipboardData : window.clipboardData
            }, "clipboardData")
        }), Z3 = st(Q3), k3 = le({}, mr, {
            data: 0
        }), r1 = st(k3), I3 = {
            Esc: "Escape",
            Spacebar: " ",
            Left: "ArrowLeft",
            Up: "ArrowUp",
            Right: "ArrowRight",
            Down: "ArrowDown",
            Del: "Delete",
            Win: "OS",
            Menu: "ContextMenu",
            Apps: "ContextMenu",
            Scroll: "ScrollLock",
            MozPrintableKey: "Unidentified"
        }, J3 = {
            8: "Backspace",
            9: "Tab",
            12: "Clear",
            13: "Enter",
            16: "Shift",
            17: "Control",
            18: "Alt",
            19: "Pause",
            20: "CapsLock",
            27: "Escape",
            32: " ",
            33: "PageUp",
            34: "PageDown",
            35: "End",
            36: "Home",
            37: "ArrowLeft",
            38: "ArrowUp",
            39: "ArrowRight",
            40: "ArrowDown",
            45: "Insert",
            46: "Delete",
            112: "F1",
            113: "F2",
            114: "F3",
            115: "F4",
            116: "F5",
            117: "F6",
            118: "F7",
            119: "F8",
            120: "F9",
            121: "F10",
            122: "F11",
            123: "F12",
            144: "NumLock",
            145: "ScrollLock",
            224: "Meta"
        }, F3 = {
            Alt: "altKey",
            Control: "ctrlKey",
            Meta: "metaKey",
            Shift: "shiftKey"
        };
        function $3(e) {
            var t = this.nativeEvent;
            return t.getModifierState ? t.getModifierState(e) : (e = F3[e]) ? !!t[e] : !1
        }
        i($3, "modifierStateGetter");
        function _p() {
            return $3
        }
        i(_p, "getEventModifierState");
        var W3 = le({}, hl, {
            key: i(function(e) {
                if (e.key) {
                    var t = I3[e.key] || e.key;
                    if (t !== "Unidentified")
                        return t
                }
                return e.type === "keypress" ? (e = rc(e),
                e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? J3[e.keyCode] || "Unidentified" : ""
            }, "key"),
            code: 0,
            location: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            repeat: 0,
            locale: 0,
            getModifierState: _p,
            charCode: i(function(e) {
                return e.type === "keypress" ? rc(e) : 0
            }, "charCode"),
            keyCode: i(function(e) {
                return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
            }, "keyCode"),
            which: i(function(e) {
                return e.type === "keypress" ? rc(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
            }, "which")
        })
          , eR = st(W3)
          , tR = le({}, Qc, {
            pointerId: 0,
            width: 0,
            height: 0,
            pressure: 0,
            tangentialPressure: 0,
            tiltX: 0,
            tiltY: 0,
            twist: 0,
            pointerType: 0,
            isPrimary: 0
        })
          , i1 = st(tR)
          , nR = le({}, hl, {
            touches: 0,
            targetTouches: 0,
            changedTouches: 0,
            altKey: 0,
            metaKey: 0,
            ctrlKey: 0,
            shiftKey: 0,
            getModifierState: _p
        })
          , aR = st(nR)
          , rR = le({}, mr, {
            propertyName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        })
          , iR = st(rR)
          , uR = le({}, Qc, {
            deltaX: i(function(e) {
                return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
            }, "deltaX"),
            deltaY: i(function(e) {
                return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
            }, "deltaY"),
            deltaZ: 0,
            deltaMode: 0
        })
          , lR = st(uR)
          , oR = le({}, mr, {
            newState: 0,
            oldState: 0
        })
          , cR = st(oR)
          , sR = [9, 13, 27, 32]
          , Op = Hn && "CompositionEvent"in window
          , Uu = null;
        Hn && "documentMode"in document && (Uu = document.documentMode);
        var fR = Hn && "TextEvent"in window && !Uu
          , Bb = Hn && (!Op || Uu && 8 < Uu && 11 >= Uu)
          , u1 = " "
          , l1 = !1;
        function Pb(e, t) {
            switch (e) {
            case "keyup":
                return sR.indexOf(t.keyCode) !== -1;
            case "keydown":
                return t.keyCode !== 229;
            case "keypress":
            case "mousedown":
            case "focusout":
                return !0;
            default:
                return !1
            }
        }
        i(Pb, "isFallbackCompositionEnd");
        function Kb(e) {
            return e = e.detail,
            typeof e == "object" && "data"in e ? e.data : null
        }
        i(Kb, "getDataFromCustomEvent");
        var ei = !1;
        function dR(e, t) {
            switch (e) {
            case "compositionend":
                return Kb(t);
            case "keypress":
                return t.which !== 32 ? null : (l1 = !0,
                u1);
            case "textInput":
                return e = t.data,
                e === u1 && l1 ? null : e;
            default:
                return null
            }
        }
        i(dR, "getNativeBeforeInputChars");
        function mR(e, t) {
            if (ei)
                return e === "compositionend" || !Op && Pb(e, t) ? (e = Hb(),
                ac = Sp = ma = null,
                ei = !1,
                e) : null;
            switch (e) {
            case "paste":
                return null;
            case "keypress":
                if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                    if (t.char && 1 < t.char.length)
                        return t.char;
                    if (t.which)
                        return String.fromCharCode(t.which)
                }
                return null;
            case "compositionend":
                return Bb && t.locale !== "ko" ? null : t.data;
            default:
                return null
            }
        }
        i(mR, "getFallbackBeforeInputChars");
        var pR = {
            color: !0,
            date: !0,
            datetime: !0,
            "datetime-local": !0,
            email: !0,
            month: !0,
            number: !0,
            password: !0,
            range: !0,
            search: !0,
            tel: !0,
            text: !0,
            time: !0,
            url: !0,
            week: !0
        };
        function o1(e) {
            var t = e && e.nodeName && e.nodeName.toLowerCase();
            return t === "input" ? !!pR[e.type] : t === "textarea"
        }
        i(o1, "isTextInputElement");
        function Lb(e, t, n, a) {
            Wr ? si ? si.push(a) : si = [a] : Wr = a,
            t = Hc(t, "onChange"),
            0 < t.length && (n = new Xc("onChange","change",null,n,a),
            e.push({
                event: n,
                listeners: t
            }))
        }
        i(Lb, "createAndAccumulateChangeEvent");
        var Hu = null
          , $u = null;
        function hR(e) {
            q_(e, 0)
        }
        i(hR, "runEventInBatch");
        function Zc(e) {
            var t = zu(e);
            if (Rb(t))
                return e
        }
        i(Zc, "getInstIfValueChanged");
        function c1(e, t) {
            if (e === "change")
                return t
        }
        i(c1, "getTargetInstForChangeEvent");
        var Gb = !1;
        Hn && (Hn ? (Yo = "oninput"in document,
        Yo || (Id = document.createElement("div"),
        Id.setAttribute("oninput", "return;"),
        Yo = typeof Id.oninput == "function"),
        Vo = Yo) : Vo = !1,
        Gb = Vo && (!document.documentMode || 9 < document.documentMode));
        var Vo, Yo, Id;
        function s1() {
            Hu && (Hu.detachEvent("onpropertychange", Vb),
            $u = Hu = null)
        }
        i(s1, "stopWatchingForValueChange");
        function Vb(e) {
            if (e.propertyName === "value" && Zc($u)) {
                var t = [];
                Lb(t, $u, e, bp(e)),
                Ub(hR, t)
            }
        }
        i(Vb, "handlePropertyChange");
        function yR(e, t, n) {
            e === "focusin" ? (s1(),
            Hu = t,
            $u = n,
            Hu.attachEvent("onpropertychange", Vb)) : e === "focusout" && s1()
        }
        i(yR, "handleEventsForInputEventPolyfill");
        function gR(e) {
            if (e === "selectionchange" || e === "keyup" || e === "keydown")
                return Zc($u)
        }
        i(gR, "getTargetInstForInputEventPolyfill");
        function vR(e, t) {
            if (e === "click")
                return Zc(t)
        }
        i(vR, "getTargetInstForClickEvent");
        function bR(e, t) {
            if (e === "input" || e === "change")
                return Zc(t)
        }
        i(bR, "getTargetInstForInputOrChangeEvent");
        function SR(e, t) {
            return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
        }
        i(SR, "is");
        var Tt = typeof Object.is == "function" ? Object.is : SR;
        function Wu(e, t) {
            if (Tt(e, t))
                return !0;
            if (typeof e != "object" || e === null || typeof t != "object" || t === null)
                return !1;
            var n = Object.keys(e)
              , a = Object.keys(t);
            if (n.length !== a.length)
                return !1;
            for (a = 0; a < n.length; a++) {
                var r = n[a];
                if (!Tm.call(t, r) || !Tt(e[r], t[r]))
                    return !1
            }
            return !0
        }
        i(Wu, "shallowEqual");
        function f1(e) {
            for (; e && e.firstChild; )
                e = e.firstChild;
            return e
        }
        i(f1, "getLeafNode");
        function d1(e, t) {
            var n = f1(e);
            e = 0;
            for (var a; n; ) {
                if (n.nodeType === 3) {
                    if (a = e + n.textContent.length,
                    e <= t && a >= t)
                        return {
                            node: n,
                            offset: t - e
                        };
                    e = a
                }
                e: {
                    for (; n; ) {
                        if (n.nextSibling) {
                            n = n.nextSibling;
                            break e
                        }
                        n = n.parentNode
                    }
                    n = void 0
                }
                n = f1(n)
            }
        }
        i(d1, "getNodeForCharacterOffset");
        function Yb(e, t) {
            return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Yb(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
        }
        i(Yb, "containsNode");
        function Xb(e) {
            e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
            for (var t = bc(e.document); t instanceof e.HTMLIFrameElement; ) {
                try {
                    var n = typeof t.contentWindow.location.href == "string"
                } catch {
                    n = !1
                }
                if (n)
                    e = t.contentWindow;
                else
                    break;
                t = bc(e.document)
            }
            return t
        }
        i(Xb, "getActiveElementDeep");
        function Ep(e) {
            var t = e && e.nodeName && e.nodeName.toLowerCase();
            return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
        }
        i(Ep, "hasSelectionCapabilities");
        var _R = Hn && "documentMode"in document && 11 >= document.documentMode
          , ti = null
          , Nm = null
          , Bu = null
          , Rm = !1;
        function m1(e, t, n) {
            var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
            Rm || ti == null || ti !== bc(a) || (a = ti,
            "selectionStart"in a && Ep(a) ? a = {
                start: a.selectionStart,
                end: a.selectionEnd
            } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(),
            a = {
                anchorNode: a.anchorNode,
                anchorOffset: a.anchorOffset,
                focusNode: a.focusNode,
                focusOffset: a.focusOffset
            }),
            Bu && Wu(Bu, a) || (Bu = a,
            a = Hc(Nm, "onSelect"),
            0 < a.length && (t = new Xc("onSelect","select",null,t,n),
            e.push({
                event: t,
                listeners: a
            }),
            t.target = ti)))
        }
        i(m1, "constructSelectEvent");
        function Fa(e, t) {
            var n = {};
            return n[e.toLowerCase()] = t.toLowerCase(),
            n["Webkit" + e] = "webkit" + t,
            n["Moz" + e] = "moz" + t,
            n
        }
        i(Fa, "makePrefixMap");
        var ni = {
            animationend: Fa("Animation", "AnimationEnd"),
            animationiteration: Fa("Animation", "AnimationIteration"),
            animationstart: Fa("Animation", "AnimationStart"),
            transitionrun: Fa("Transition", "TransitionRun"),
            transitionstart: Fa("Transition", "TransitionStart"),
            transitioncancel: Fa("Transition", "TransitionCancel"),
            transitionend: Fa("Transition", "TransitionEnd")
        }
          , Jd = {}
          , Qb = {};
        Hn && (Qb = document.createElement("div").style,
        "AnimationEvent"in window || (delete ni.animationend.animation,
        delete ni.animationiteration.animation,
        delete ni.animationstart.animation),
        "TransitionEvent"in window || delete ni.transitionend.transition);
        function pr(e) {
            if (Jd[e])
                return Jd[e];
            if (!ni[e])
                return e;
            var t = ni[e], n;
            for (n in t)
                if (t.hasOwnProperty(n) && n in Qb)
                    return Jd[e] = t[n];
            return e
        }
        i(pr, "getVendorPrefixedEventName");
        var Zb = pr("animationend")
          , kb = pr("animationiteration")
          , Ib = pr("animationstart")
          , OR = pr("transitionrun")
          , ER = pr("transitionstart")
          , TR = pr("transitioncancel")
          , Jb = pr("transitionend")
          , Fb = new Map
          , wm = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
        wm.push("scrollEnd");
        function $t(e, t) {
            Fb.set(e, t),
            dr(t, [e])
        }
        i($t, "registerSimpleEvent");
        var p1 = new WeakMap;
        function Pt(e, t) {
            if (typeof e == "object" && e !== null) {
                var n = p1.get(e);
                return n !== void 0 ? n : (t = {
                    value: e,
                    source: t,
                    stack: Wv(t)
                },
                p1.set(e, t),
                t)
            }
            return {
                value: e,
                source: t,
                stack: Wv(t)
            }
        }
        i(Pt, "createCapturedValueAtFiber");
        var zt = []
          , ai = 0
          , Tp = 0;
        function kc() {
            for (var e = ai, t = Tp = ai = 0; t < e; ) {
                var n = zt[t];
                zt[t++] = null;
                var a = zt[t];
                zt[t++] = null;
                var r = zt[t];
                zt[t++] = null;
                var u = zt[t];
                if (zt[t++] = null,
                a !== null && r !== null) {
                    var l = a.pending;
                    l === null ? r.next = r : (r.next = l.next,
                    l.next = r),
                    a.pending = r
                }
                u !== 0 && $b(n, r, u)
            }
        }
        i(kc, "finishQueueingConcurrentUpdates");
        function Ic(e, t, n, a) {
            zt[ai++] = e,
            zt[ai++] = t,
            zt[ai++] = n,
            zt[ai++] = a,
            Tp |= a,
            e.lanes |= a,
            e = e.alternate,
            e !== null && (e.lanes |= a)
        }
        i(Ic, "enqueueUpdate$1");
        function Ap(e, t, n, a) {
            return Ic(e, t, n, a),
            Sc(e)
        }
        i(Ap, "enqueueConcurrentHookUpdate");
        function Ci(e, t) {
            return Ic(e, null, null, t),
            Sc(e)
        }
        i(Ci, "enqueueConcurrentRenderForLane");
        function $b(e, t, n) {
            e.lanes |= n;
            var a = e.alternate;
            a !== null && (a.lanes |= n);
            for (var r = !1, u = e.return; u !== null; )
                u.childLanes |= n,
                a = u.alternate,
                a !== null && (a.childLanes |= n),
                u.tag === 22 && (e = u.stateNode,
                e === null || e._visibility & 1 || (r = !0)),
                e = u,
                u = u.return;
            return e.tag === 3 ? (u = e.stateNode,
            r && t !== null && (r = 31 - _t(n),
            e = u.hiddenUpdates,
            a = e[r],
            a === null ? e[r] = [t] : a.push(t),
            t.lane = n | 536870912),
            u) : null
        }
        i($b, "markUpdateLaneFromFiberToRoot");
        function Sc(e) {
            if (50 < ku)
                throw ku = 0,
                Wm = null,
                Error(_(185));
            for (var t = e.return; t !== null; )
                e = t,
                t = e.return;
            return e.tag === 3 ? e.stateNode : null
        }
        i(Sc, "getRootForUpdatedFiber");
        var ri = {};
        function AR(e, t, n, a) {
            this.tag = e,
            this.key = n,
            this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
            this.index = 0,
            this.refCleanup = this.ref = null,
            this.pendingProps = t,
            this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
            this.mode = a,
            this.subtreeFlags = this.flags = 0,
            this.deletions = null,
            this.childLanes = this.lanes = 0,
            this.alternate = null
        }
        i(AR, "FiberNode");
        function bt(e, t, n, a) {
            return new AR(e,t,n,a)
        }
        i(bt, "createFiberImplClass");
        function Mp(e) {
            return e = e.prototype,
            !(!e || !e.isReactComponent)
        }
        i(Mp, "shouldConstruct");
        function jn(e, t) {
            var n = e.alternate;
            return n === null ? (n = bt(e.tag, t, e.key, e.mode),
            n.elementType = e.elementType,
            n.type = e.type,
            n.stateNode = e.stateNode,
            n.alternate = e,
            e.alternate = n) : (n.pendingProps = t,
            n.type = e.type,
            n.flags = 0,
            n.subtreeFlags = 0,
            n.deletions = null),
            n.flags = e.flags & 65011712,
            n.childLanes = e.childLanes,
            n.lanes = e.lanes,
            n.child = e.child,
            n.memoizedProps = e.memoizedProps,
            n.memoizedState = e.memoizedState,
            n.updateQueue = e.updateQueue,
            t = e.dependencies,
            n.dependencies = t === null ? null : {
                lanes: t.lanes,
                firstContext: t.firstContext
            },
            n.sibling = e.sibling,
            n.index = e.index,
            n.ref = e.ref,
            n.refCleanup = e.refCleanup,
            n
        }
        i(jn, "createWorkInProgress");
        function Wb(e, t) {
            e.flags &= 65011714;
            var n = e.alternate;
            return n === null ? (e.childLanes = 0,
            e.lanes = t,
            e.child = null,
            e.subtreeFlags = 0,
            e.memoizedProps = null,
            e.memoizedState = null,
            e.updateQueue = null,
            e.dependencies = null,
            e.stateNode = null) : (e.childLanes = n.childLanes,
            e.lanes = n.lanes,
            e.child = n.child,
            e.subtreeFlags = 0,
            e.deletions = null,
            e.memoizedProps = n.memoizedProps,
            e.memoizedState = n.memoizedState,
            e.updateQueue = n.updateQueue,
            e.type = n.type,
            t = n.dependencies,
            e.dependencies = t === null ? null : {
                lanes: t.lanes,
                firstContext: t.firstContext
            }),
            e
        }
        i(Wb, "resetWorkInProgress");
        function ic(e, t, n, a, r, u) {
            var l = 0;
            if (a = e,
            typeof e == "function")
                Mp(e) && (l = 1);
            else if (typeof e == "string")
                l = Aw(e, n, fn.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
            else
                e: switch (e) {
                case Sm:
                    return e = bt(31, n, t, r),
                    e.elementType = Sm,
                    e.lanes = u,
                    e;
                case Jr:
                    return nr(n.children, r, u, t);
                case vb:
                    l = 8,
                    r |= 24;
                    break;
                case gm:
                    return e = bt(12, n, t, r | 2),
                    e.elementType = gm,
                    e.lanes = u,
                    e;
                case vm:
                    return e = bt(13, n, t, r),
                    e.elementType = vm,
                    e.lanes = u,
                    e;
                case bm:
                    return e = bt(19, n, t, r),
                    e.elementType = bm,
                    e.lanes = u,
                    e;
                default:
                    if (typeof e == "object" && e !== null)
                        switch (e.$$typeof) {
                        case h3:
                        case Nn:
                            l = 10;
                            break e;
                        case bb:
                            l = 9;
                            break e;
                        case dp:
                            l = 11;
                            break e;
                        case mp:
                            l = 14;
                            break e;
                        case ua:
                            l = 16,
                            a = null;
                            break e
                        }
                    l = 29,
                    n = Error(_(130, e === null ? "null" : typeof e, "")),
                    a = null
                }
            return t = bt(l, n, t, r),
            t.elementType = e,
            t.type = a,
            t.lanes = u,
            t
        }
        i(ic, "createFiberFromTypeAndProps");
        function nr(e, t, n, a) {
            return e = bt(7, e, a, t),
            e.lanes = n,
            e
        }
        i(nr, "createFiberFromFragment");
        function Fd(e, t, n) {
            return e = bt(6, e, null, t),
            e.lanes = n,
            e
        }
        i(Fd, "createFiberFromText");
        function $d(e, t, n) {
            return t = bt(4, e.children !== null ? e.children : [], e.key, t),
            t.lanes = n,
            t.stateNode = {
                containerInfo: e.containerInfo,
                pendingChildren: null,
                implementation: e.implementation
            },
            t
        }
        i($d, "createFiberFromPortal");
        var ii = []
          , ui = 0
          , _c = null
          , Oc = 0
          , Ut = []
          , Ht = 0
          , ar = null
          , Rn = 1
          , wn = "";
        function Wa(e, t) {
            ii[ui++] = Oc,
            ii[ui++] = _c,
            _c = e,
            Oc = t
        }
        i(Wa, "pushTreeFork");
        function eS(e, t, n) {
            Ut[Ht++] = Rn,
            Ut[Ht++] = wn,
            Ut[Ht++] = ar,
            ar = e;
            var a = Rn;
            e = wn;
            var r = 32 - _t(a) - 1;
            a &= ~(1 << r),
            n += 1;
            var u = 32 - _t(t) + r;
            if (30 < u) {
                var l = r - r % 5;
                u = (a & (1 << l) - 1).toString(32),
                a >>= l,
                r -= l,
                Rn = 1 << 32 - _t(t) + r | n << r | a,
                wn = u + e
            } else
                Rn = 1 << u | n << r | a,
                wn = e
        }
        i(eS, "pushTreeId");
        function xp(e) {
            e.return !== null && (Wa(e, 1),
            eS(e, 1, 0))
        }
        i(xp, "pushMaterializedTreeId");
        function Dp(e) {
            for (; e === _c; )
                _c = ii[--ui],
                ii[ui] = null,
                Oc = ii[--ui],
                ii[ui] = null;
            for (; e === ar; )
                ar = Ut[--Ht],
                Ut[Ht] = null,
                wn = Ut[--Ht],
                Ut[Ht] = null,
                Rn = Ut[--Ht],
                Ut[Ht] = null
        }
        i(Dp, "popTreeContext");
        var tt = null
          , ye = null
          , I = !1
          , rr = null
          , cn = !1
          , qm = Error(_(519));
        function or(e) {
            var t = Error(_(418, ""));
            throw el(Pt(t, e)),
            qm
        }
        i(or, "throwOnHydrationMismatch");
        function h1(e) {
            var t = e.stateNode
              , n = e.type
              , a = e.memoizedProps;
            switch (t[Ze] = e,
            t[ct] = a,
            n) {
            case "dialog":
                K("cancel", t),
                K("close", t);
                break;
            case "iframe":
            case "object":
            case "embed":
                K("load", t);
                break;
            case "video":
            case "audio":
                for (n = 0; n < al.length; n++)
                    K(al[n], t);
                break;
            case "source":
                K("error", t);
                break;
            case "img":
            case "image":
            case "link":
                K("error", t),
                K("load", t);
                break;
            case "details":
                K("toggle", t);
                break;
            case "input":
                K("invalid", t),
                wb(t, a.value, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name, !0),
                vc(t);
                break;
            case "select":
                K("invalid", t);
                break;
            case "textarea":
                K("invalid", t),
                zb(t, a.value, a.defaultValue, a.children),
                vc(t)
            }
            n = a.children,
            typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || j_(t.textContent, n) ? (a.popover != null && (K("beforetoggle", t),
            K("toggle", t)),
            a.onScroll != null && K("scroll", t),
            a.onScrollEnd != null && K("scrollend", t),
            a.onClick != null && (t.onclick = as),
            t = !0) : t = !1,
            t || or(e)
        }
        i(h1, "prepareToHydrateHostInstance");
        function y1(e) {
            for (tt = e.return; tt; )
                switch (tt.tag) {
                case 5:
                case 13:
                    cn = !1;
                    return;
                case 27:
                case 3:
                    cn = !0;
                    return;
                default:
                    tt = tt.return
                }
        }
        i(y1, "popToNextHostParent");
        function Mu(e) {
            if (e !== tt)
                return !1;
            if (!I)
                return y1(e),
                I = !0,
                !1;
            var t = e.tag, n;
            if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type,
            n = !(n !== "form" && n !== "button") || ip(e.type, e.memoizedProps)),
            n = !n),
            n && ye && or(e),
            y1(e),
            t === 13) {
                if (e = e.memoizedState,
                e = e !== null ? e.dehydrated : null,
                !e)
                    throw Error(_(317));
                e: {
                    for (e = e.nextSibling,
                    t = 0; e; ) {
                        if (e.nodeType === 8)
                            if (n = e.data,
                            n === "/$") {
                                if (t === 0) {
                                    ye = Ft(e.nextSibling);
                                    break e
                                }
                                t--
                            } else
                                n !== "$" && n !== "$!" && n !== "$?" || t++;
                        e = e.nextSibling
                    }
                    ye = null
                }
            } else
                t === 27 ? (t = ye,
                Da(e.type) ? (e = op,
                op = null,
                ye = e) : ye = t) : ye = tt ? Ft(e.stateNode.nextSibling) : null;
            return !0
        }
        i(Mu, "popHydrationState");
        function yl() {
            ye = tt = null,
            I = !1
        }
        i(yl, "resetHydrationState");
        function g1() {
            var e = rr;
            return e !== null && (ot === null ? ot = e : ot.push.apply(ot, e),
            rr = null),
            e
        }
        i(g1, "upgradeHydrationErrorsToRecoverable");
        function el(e) {
            rr === null ? rr = [e] : rr.push(e)
        }
        i(el, "queueHydrationError");
        var zm = pn(null)
          , hr = null
          , qn = null;
        function oa(e, t, n) {
            pe(zm, t._currentValue),
            t._currentValue = n
        }
        i(oa, "pushProvider");
        function Un(e) {
            e._currentValue = zm.current,
            He(zm)
        }
        i(Un, "popProvider");
        function jm(e, t, n) {
            for (; e !== null; ) {
                var a = e.alternate;
                if ((e.childLanes & t) !== t ? (e.childLanes |= t,
                a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
                e === n)
                    break;
                e = e.return
            }
        }
        i(jm, "scheduleContextWorkOnParentPath");
        function Um(e, t, n, a) {
            var r = e.child;
            for (r !== null && (r.return = e); r !== null; ) {
                var u = r.dependencies;
                if (u !== null) {
                    var l = r.child;
                    u = u.firstContext;
                    e: for (; u !== null; ) {
                        var o = u;
                        u = r;
                        for (var c = 0; c < t.length; c++)
                            if (o.context === t[c]) {
                                u.lanes |= n,
                                o = u.alternate,
                                o !== null && (o.lanes |= n),
                                jm(u.return, n, e),
                                a || (l = null);
                                break e
                            }
                        u = o.next
                    }
                } else if (r.tag === 18) {
                    if (l = r.return,
                    l === null)
                        throw Error(_(341));
                    l.lanes |= n,
                    u = l.alternate,
                    u !== null && (u.lanes |= n),
                    jm(l, n, e),
                    l = null
                } else
                    l = r.child;
                if (l !== null)
                    l.return = r;
                else
                    for (l = r; l !== null; ) {
                        if (l === e) {
                            l = null;
                            break
                        }
                        if (r = l.sibling,
                        r !== null) {
                            r.return = l.return,
                            l = r;
                            break
                        }
                        l = l.return
                    }
                r = l
            }
        }
        i(Um, "propagateContextChanges");
        function gl(e, t, n, a) {
            e = null;
            for (var r = t, u = !1; r !== null; ) {
                if (!u) {
                    if ((r.flags & 524288) !== 0)
                        u = !0;
                    else if ((r.flags & 262144) !== 0)
                        break
                }
                if (r.tag === 10) {
                    var l = r.alternate;
                    if (l === null)
                        throw Error(_(387));
                    if (l = l.memoizedProps,
                    l !== null) {
                        var o = r.type;
                        Tt(r.pendingProps.value, l.value) || (e !== null ? e.push(o) : e = [o])
                    }
                } else if (r === pc.current) {
                    if (l = r.alternate,
                    l === null)
                        throw Error(_(387));
                    l.memoizedState.memoizedState !== r.memoizedState.memoizedState && (e !== null ? e.push(ul) : e = [ul])
                }
                r = r.return
            }
            e !== null && Um(t, e, n, a),
            t.flags |= 262144
        }
        i(gl, "propagateParentContextChanges");
        function Ec(e) {
            for (e = e.firstContext; e !== null; ) {
                if (!Tt(e.context._currentValue, e.memoizedValue))
                    return !0;
                e = e.next
            }
            return !1
        }
        i(Ec, "checkIfContextChanged");
        function cr(e) {
            hr = e,
            qn = null,
            e = e.dependencies,
            e !== null && (e.firstContext = null)
        }
        i(cr, "prepareToReadContext");
        function ke(e) {
            return tS(hr, e)
        }
        i(ke, "readContext");
        function Xo(e, t) {
            return hr === null && cr(e),
            tS(e, t)
        }
        i(Xo, "readContextDuringReconciliation");
        function tS(e, t) {
            var n = t._currentValue;
            if (t = {
                context: t,
                memoizedValue: n,
                next: null
            },
            qn === null) {
                if (e === null)
                    throw Error(_(308));
                qn = t,
                e.dependencies = {
                    lanes: 0,
                    firstContext: t
                },
                e.flags |= 524288
            } else
                qn = qn.next = t;
            return n
        }
        i(tS, "readContextForConsumer");
        var MR = typeof AbortController < "u" ? AbortController : function() {
            var e = []
              , t = this.signal = {
                aborted: !1,
                addEventListener: i(function(n, a) {
                    e.push(a)
                }, "addEventListener")
            };
            this.abort = function() {
                t.aborted = !0,
                e.forEach(function(n) {
                    return n()
                })
            }
        }
          , xR = Re.unstable_scheduleCallback
          , DR = Re.unstable_NormalPriority
          , Ce = {
            $$typeof: Nn,
            Consumer: null,
            Provider: null,
            _currentValue: null,
            _currentValue2: null,
            _threadCount: 0
        };
        function Cp() {
            return {
                controller: new MR,
                data: new Map,
                refCount: 0
            }
        }
        i(Cp, "createCache");
        function vl(e) {
            e.refCount--,
            e.refCount === 0 && xR(DR, function() {
                e.controller.abort()
            })
        }
        i(vl, "releaseCache");
        var Pu = null
          , Hm = 0
          , bi = 0
          , fi = null;
        function CR(e, t) {
            if (Pu === null) {
                var n = Pu = [];
                Hm = 0,
                bi = $p(),
                fi = {
                    status: "pending",
                    value: void 0,
                    then: i(function(a) {
                        n.push(a)
                    }, "then")
                }
            }
            return Hm++,
            t.then(v1, v1),
            t
        }
        i(CR, "entangleAsyncAction");
        function v1() {
            if (--Hm === 0 && Pu !== null) {
                fi !== null && (fi.status = "fulfilled");
                var e = Pu;
                Pu = null,
                bi = 0,
                fi = null;
                for (var t = 0; t < e.length; t++)
                    (0,
                    e[t])()
            }
        }
        i(v1, "pingEngtangledActionScope");
        function NR(e, t) {
            var n = []
              , a = {
                status: "pending",
                value: null,
                reason: null,
                then: i(function(r) {
                    n.push(r)
                }, "then")
            };
            return e.then(function() {
                a.status = "fulfilled",
                a.value = t;
                for (var r = 0; r < n.length; r++)
                    (0,
                    n[r])(t)
            }, function(r) {
                for (a.status = "rejected",
                a.reason = r,
                r = 0; r < n.length; r++)
                    (0,
                    n[r])(void 0)
            }),
            a
        }
        i(NR, "chainThenableValue");
        var b1 = j.S;
        j.S = function(e, t) {
            typeof t == "object" && t !== null && typeof t.then == "function" && CR(e, t),
            b1 !== null && b1(e, t)
        }
        ;
        var ir = pn(null);
        function Np() {
            var e = ir.current;
            return e !== null ? e : ue.pooledCache
        }
        i(Np, "peekCacheFromPool");
        function uc(e, t) {
            t === null ? pe(ir, ir.current) : pe(ir, t.pool)
        }
        i(uc, "pushTransition");
        function nS() {
            var e = Np();
            return e === null ? null : {
                parent: Ce._currentValue,
                pool: e
            }
        }
        i(nS, "getSuspendedCache");
        var bl = Error(_(460))
          , aS = Error(_(474))
          , Jc = Error(_(542))
          , Bm = {
            then: i(function() {}, "then")
        };
        function S1(e) {
            return e = e.status,
            e === "fulfilled" || e === "rejected"
        }
        i(S1, "isThenableResolved");
        function Qo() {}
        i(Qo, "noop$3");
        function rS(e, t, n) {
            switch (n = e[n],
            n === void 0 ? e.push(t) : n !== t && (t.then(Qo, Qo),
            t = n),
            t.status) {
            case "fulfilled":
                return t.value;
            case "rejected":
                throw e = t.reason,
                O1(e),
                e;
            default:
                if (typeof t.status == "string")
                    t.then(Qo, Qo);
                else {
                    if (e = ue,
                    e !== null && 100 < e.shellSuspendCounter)
                        throw Error(_(482));
                    e = t,
                    e.status = "pending",
                    e.then(function(a) {
                        if (t.status === "pending") {
                            var r = t;
                            r.status = "fulfilled",
                            r.value = a
                        }
                    }, function(a) {
                        if (t.status === "pending") {
                            var r = t;
                            r.status = "rejected",
                            r.reason = a
                        }
                    })
                }
                switch (t.status) {
                case "fulfilled":
                    return t.value;
                case "rejected":
                    throw e = t.reason,
                    O1(e),
                    e
                }
                throw Ku = t,
                bl
            }
        }
        i(rS, "trackUsedThenable");
        var Ku = null;
        function _1() {
            if (Ku === null)
                throw Error(_(459));
            var e = Ku;
            return Ku = null,
            e
        }
        i(_1, "getSuspendedThenable");
        function O1(e) {
            if (e === bl || e === Jc)
                throw Error(_(483))
        }
        i(O1, "checkIfUseWrappedInAsyncCatch");
        var la = !1;
        function Rp(e) {
            e.updateQueue = {
                baseState: e.memoizedState,
                firstBaseUpdate: null,
                lastBaseUpdate: null,
                shared: {
                    pending: null,
                    lanes: 0,
                    hiddenCallbacks: null
                },
                callbacks: null
            }
        }
        i(Rp, "initializeUpdateQueue");
        function Pm(e, t) {
            e = e.updateQueue,
            t.updateQueue === e && (t.updateQueue = {
                baseState: e.baseState,
                firstBaseUpdate: e.firstBaseUpdate,
                lastBaseUpdate: e.lastBaseUpdate,
                shared: e.shared,
                callbacks: null
            })
        }
        i(Pm, "cloneUpdateQueue");
        function ga(e) {
            return {
                lane: e,
                tag: 0,
                payload: null,
                callback: null,
                next: null
            }
        }
        i(ga, "createUpdate");
        function va(e, t, n) {
            var a = e.updateQueue;
            if (a === null)
                return null;
            if (a = a.shared,
            (W & 2) !== 0) {
                var r = a.pending;
                return r === null ? t.next = t : (t.next = r.next,
                r.next = t),
                a.pending = t,
                t = Sc(e),
                $b(e, null, n),
                t
            }
            return Ic(e, a, t, n),
            Sc(e)
        }
        i(va, "enqueueUpdate");
        function Lu(e, t, n) {
            if (t = t.updateQueue,
            t !== null && (t = t.shared,
            (n & 4194048) !== 0)) {
                var a = t.lanes;
                a &= e.pendingLanes,
                n |= a,
                t.lanes = n,
                Mb(e, n)
            }
        }
        i(Lu, "entangleTransitions");
        function Wd(e, t) {
            var n = e.updateQueue
              , a = e.alternate;
            if (a !== null && (a = a.updateQueue,
            n === a)) {
                var r = null
                  , u = null;
                if (n = n.firstBaseUpdate,
                n !== null) {
                    do {
                        var l = {
                            lane: n.lane,
                            tag: n.tag,
                            payload: n.payload,
                            callback: null,
                            next: null
                        };
                        u === null ? r = u = l : u = u.next = l,
                        n = n.next
                    } while (n !== null);
                    u === null ? r = u = t : u = u.next = t
                } else
                    r = u = t;
                n = {
                    baseState: a.baseState,
                    firstBaseUpdate: r,
                    lastBaseUpdate: u,
                    shared: a.shared,
                    callbacks: a.callbacks
                },
                e.updateQueue = n;
                return
            }
            e = n.lastBaseUpdate,
            e === null ? n.firstBaseUpdate = t : e.next = t,
            n.lastBaseUpdate = t
        }
        i(Wd, "enqueueCapturedUpdate");
        var Km = !1;
        function Gu() {
            if (Km) {
                var e = fi;
                if (e !== null)
                    throw e
            }
        }
        i(Gu, "suspendIfUpdateReadFromEntangledAsyncAction");
        function Vu(e, t, n, a) {
            Km = !1;
            var r = e.updateQueue;
            la = !1;
            var u = r.firstBaseUpdate
              , l = r.lastBaseUpdate
              , o = r.shared.pending;
            if (o !== null) {
                r.shared.pending = null;
                var c = o
                  , s = c.next;
                c.next = null,
                l === null ? u = s : l.next = s,
                l = c;
                var y = e.alternate;
                y !== null && (y = y.updateQueue,
                o = y.lastBaseUpdate,
                o !== l && (o === null ? y.firstBaseUpdate = s : o.next = s,
                y.lastBaseUpdate = c))
            }
            if (u !== null) {
                var m = r.baseState;
                l = 0,
                y = s = c = null,
                o = u;
                do {
                    var d = o.lane & -536870913
                      , g = d !== o.lane;
                    if (g ? (Y & d) === d : (a & d) === d) {
                        d !== 0 && d === bi && (Km = !0),
                        y !== null && (y = y.next = {
                            lane: 0,
                            tag: o.tag,
                            payload: o.payload,
                            callback: null,
                            next: null
                        });
                        e: {
                            var T = e
                              , A = o;
                            d = t;
                            var R = n;
                            switch (A.tag) {
                            case 1:
                                if (T = A.payload,
                                typeof T == "function") {
                                    m = T.call(R, m, d);
                                    break e
                                }
                                m = T;
                                break e;
                            case 3:
                                T.flags = T.flags & -65537 | 128;
                            case 0:
                                if (T = A.payload,
                                d = typeof T == "function" ? T.call(R, m, d) : T,
                                d == null)
                                    break e;
                                m = le({}, m, d);
                                break e;
                            case 2:
                                la = !0
                            }
                        }
                        d = o.callback,
                        d !== null && (e.flags |= 64,
                        g && (e.flags |= 8192),
                        g = r.callbacks,
                        g === null ? r.callbacks = [d] : g.push(d))
                    } else
                        g = {
                            lane: d,
                            tag: o.tag,
                            payload: o.payload,
                            callback: o.callback,
                            next: null
                        },
                        y === null ? (s = y = g,
                        c = m) : y = y.next = g,
                        l |= d;
                    if (o = o.next,
                    o === null) {
                        if (o = r.shared.pending,
                        o === null)
                            break;
                        g = o,
                        o = g.next,
                        g.next = null,
                        r.lastBaseUpdate = g,
                        r.shared.pending = null
                    }
                } while (!0);
                y === null && (c = m),
                r.baseState = c,
                r.firstBaseUpdate = s,
                r.lastBaseUpdate = y,
                u === null && (r.shared.lanes = 0),
                Ma |= l,
                e.lanes = l,
                e.memoizedState = m
            }
        }
        i(Vu, "processUpdateQueue");
        function iS(e, t) {
            if (typeof e != "function")
                throw Error(_(191, e));
            e.call(t)
        }
        i(iS, "callCallback");
        function uS(e, t) {
            var n = e.callbacks;
            if (n !== null)
                for (e.callbacks = null,
                e = 0; e < n.length; e++)
                    iS(n[e], t)
        }
        i(uS, "commitCallbacks");
        var Si = pn(null)
          , Tc = pn(0);
        function E1(e, t) {
            e = Kn,
            pe(Tc, e),
            pe(Si, t),
            Kn = e | t.baseLanes
        }
        i(E1, "pushHiddenContext");
        function Lm() {
            pe(Tc, Kn),
            pe(Si, Si.current)
        }
        i(Lm, "reuseHiddenContextOnStack");
        function wp() {
            Kn = Tc.current,
            He(Si),
            He(Tc)
        }
        i(wp, "popHiddenContext");
        var Ta = 0
          , P = null
          , ne = null
          , Te = null
          , Ac = !1
          , di = !1
          , sr = !1
          , Mc = 0
          , tl = 0
          , mi = null
          , RR = 0;
        function Se() {
            throw Error(_(321))
        }
        i(Se, "throwInvalidHookError");
        function qp(e, t) {
            if (t === null)
                return !1;
            for (var n = 0; n < t.length && n < e.length; n++)
                if (!Tt(e[n], t[n]))
                    return !1;
            return !0
        }
        i(qp, "areHookInputsEqual");
        function zp(e, t, n, a, r, u) {
            return Ta = u,
            P = t,
            t.memoizedState = null,
            t.updateQueue = null,
            t.lanes = 0,
            j.H = e === null || e.memoizedState === null ? HS : BS,
            sr = !1,
            u = n(a, r),
            sr = !1,
            di && (u = oS(t, n, a, r)),
            lS(e),
            u
        }
        i(zp, "renderWithHooks");
        function lS(e) {
            j.H = xc;
            var t = ne !== null && ne.next !== null;
            if (Ta = 0,
            Te = ne = P = null,
            Ac = !1,
            tl = 0,
            mi = null,
            t)
                throw Error(_(300));
            e === null || Ue || (e = e.dependencies,
            e !== null && Ec(e) && (Ue = !0))
        }
        i(lS, "finishRenderingHooks");
        function oS(e, t, n, a) {
            P = e;
            var r = 0;
            do {
                if (di && (mi = null),
                tl = 0,
                di = !1,
                25 <= r)
                    throw Error(_(301));
                if (r += 1,
                Te = ne = null,
                e.updateQueue != null) {
                    var u = e.updateQueue;
                    u.lastEffect = null,
                    u.events = null,
                    u.stores = null,
                    u.memoCache != null && (u.memoCache.index = 0)
                }
                j.H = BR,
                u = t(n, a)
            } while (di);
            return u
        }
        i(oS, "renderWithHooksAgain");
        function wR() {
            var e = j.H
              , t = e.useState()[0];
            return t = typeof t.then == "function" ? Sl(t) : t,
            e = e.useState()[0],
            (ne !== null ? ne.memoizedState : null) !== e && (P.flags |= 1024),
            t
        }
        i(wR, "TransitionAwareHostComponent");
        function jp() {
            var e = Mc !== 0;
            return Mc = 0,
            e
        }
        i(jp, "checkDidRenderIdHook");
        function Up(e, t, n) {
            t.updateQueue = e.updateQueue,
            t.flags &= -2053,
            e.lanes &= ~n
        }
        i(Up, "bailoutHooks");
        function Hp(e) {
            if (Ac) {
                for (e = e.memoizedState; e !== null; ) {
                    var t = e.queue;
                    t !== null && (t.pending = null),
                    e = e.next
                }
                Ac = !1
            }
            Ta = 0,
            Te = ne = P = null,
            di = !1,
            tl = Mc = 0,
            mi = null
        }
        i(Hp, "resetHooksOnUnwind");
        function ut() {
            var e = {
                memoizedState: null,
                baseState: null,
                baseQueue: null,
                queue: null,
                next: null
            };
            return Te === null ? P.memoizedState = Te = e : Te = Te.next = e,
            Te
        }
        i(ut, "mountWorkInProgressHook");
        function Ae() {
            if (ne === null) {
                var e = P.alternate;
                e = e !== null ? e.memoizedState : null
            } else
                e = ne.next;
            var t = Te === null ? P.memoizedState : Te.next;
            if (t !== null)
                Te = t,
                ne = e;
            else {
                if (e === null)
                    throw P.alternate === null ? Error(_(467)) : Error(_(310));
                ne = e,
                e = {
                    memoizedState: ne.memoizedState,
                    baseState: ne.baseState,
                    baseQueue: ne.baseQueue,
                    queue: ne.queue,
                    next: null
                },
                Te === null ? P.memoizedState = Te = e : Te = Te.next = e
            }
            return Te
        }
        i(Ae, "updateWorkInProgressHook");
        function Bp() {
            return {
                lastEffect: null,
                events: null,
                stores: null,
                memoCache: null
            }
        }
        i(Bp, "createFunctionComponentUpdateQueue");
        function Sl(e) {
            var t = tl;
            return tl += 1,
            mi === null && (mi = []),
            e = rS(mi, e, t),
            t = P,
            (Te === null ? t.memoizedState : Te.next) === null && (t = t.alternate,
            j.H = t === null || t.memoizedState === null ? HS : BS),
            e
        }
        i(Sl, "useThenable");
        function Fc(e) {
            if (e !== null && typeof e == "object") {
                if (typeof e.then == "function")
                    return Sl(e);
                if (e.$$typeof === Nn)
                    return ke(e)
            }
            throw Error(_(438, String(e)))
        }
        i(Fc, "use");
        function Pp(e) {
            var t = null
              , n = P.updateQueue;
            if (n !== null && (t = n.memoCache),
            t == null) {
                var a = P.alternate;
                a !== null && (a = a.updateQueue,
                a !== null && (a = a.memoCache,
                a != null && (t = {
                    data: a.data.map(function(r) {
                        return r.slice()
                    }),
                    index: 0
                })))
            }
            if (t == null && (t = {
                data: [],
                index: 0
            }),
            n === null && (n = Bp(),
            P.updateQueue = n),
            n.memoCache = t,
            n = t.data[t.index],
            n === void 0)
                for (n = t.data[t.index] = Array(e),
                a = 0; a < e; a++)
                    n[a] = y3;
            return t.index++,
            n
        }
        i(Pp, "useMemoCache");
        function Bn(e, t) {
            return typeof t == "function" ? t(e) : t
        }
        i(Bn, "basicStateReducer");
        function lc(e) {
            var t = Ae();
            return Kp(t, ne, e)
        }
        i(lc, "updateReducer");
        function Kp(e, t, n) {
            var a = e.queue;
            if (a === null)
                throw Error(_(311));
            a.lastRenderedReducer = n;
            var r = e.baseQueue
              , u = a.pending;
            if (u !== null) {
                if (r !== null) {
                    var l = r.next;
                    r.next = u.next,
                    u.next = l
                }
                t.baseQueue = r = u,
                a.pending = null
            }
            if (u = e.baseState,
            r === null)
                e.memoizedState = u;
            else {
                t = r.next;
                var o = l = null
                  , c = null
                  , s = t
                  , y = !1;
                do {
                    var m = s.lane & -536870913;
                    if (m !== s.lane ? (Y & m) === m : (Ta & m) === m) {
                        var d = s.revertLane;
                        if (d === 0)
                            c !== null && (c = c.next = {
                                lane: 0,
                                revertLane: 0,
                                action: s.action,
                                hasEagerState: s.hasEagerState,
                                eagerState: s.eagerState,
                                next: null
                            }),
                            m === bi && (y = !0);
                        else if ((Ta & d) === d) {
                            s = s.next,
                            d === bi && (y = !0);
                            continue
                        } else
                            m = {
                                lane: 0,
                                revertLane: s.revertLane,
                                action: s.action,
                                hasEagerState: s.hasEagerState,
                                eagerState: s.eagerState,
                                next: null
                            },
                            c === null ? (o = c = m,
                            l = u) : c = c.next = m,
                            P.lanes |= d,
                            Ma |= d;
                        m = s.action,
                        sr && n(u, m),
                        u = s.hasEagerState ? s.eagerState : n(u, m)
                    } else
                        d = {
                            lane: m,
                            revertLane: s.revertLane,
                            action: s.action,
                            hasEagerState: s.hasEagerState,
                            eagerState: s.eagerState,
                            next: null
                        },
                        c === null ? (o = c = d,
                        l = u) : c = c.next = d,
                        P.lanes |= m,
                        Ma |= m;
                    s = s.next
                } while (s !== null && s !== t);
                if (c === null ? l = u : c.next = o,
                !Tt(u, e.memoizedState) && (Ue = !0,
                y && (n = fi,
                n !== null)))
                    throw n;
                e.memoizedState = u,
                e.baseState = l,
                e.baseQueue = c,
                a.lastRenderedState = u
            }
            return r === null && (a.lanes = 0),
            [e.memoizedState, a.dispatch]
        }
        i(Kp, "updateReducerImpl");
        function em(e) {
            var t = Ae()
              , n = t.queue;
            if (n === null)
                throw Error(_(311));
            n.lastRenderedReducer = e;
            var a = n.dispatch
              , r = n.pending
              , u = t.memoizedState;
            if (r !== null) {
                n.pending = null;
                var l = r = r.next;
                do
                    u = e(u, l.action),
                    l = l.next;
                while (l !== r);
                Tt(u, t.memoizedState) || (Ue = !0),
                t.memoizedState = u,
                t.baseQueue === null && (t.baseState = u),
                n.lastRenderedState = u
            }
            return [u, a]
        }
        i(em, "rerenderReducer");
        function cS(e, t, n) {
            var a = P
              , r = Ae()
              , u = I;
            if (u) {
                if (n === void 0)
                    throw Error(_(407));
                n = n()
            } else
                n = t();
            var l = !Tt((ne || r).memoizedState, n);
            l && (r.memoizedState = n,
            Ue = !0),
            r = r.queue;
            var o = dS.bind(null, a, r, e);
            if (_l(2048, 8, o, [e]),
            r.getSnapshot !== t || l || Te !== null && Te.memoizedState.tag & 1) {
                if (a.flags |= 2048,
                _i(9, $c(), fS.bind(null, a, r, n, t), null),
                ue === null)
                    throw Error(_(349));
                u || (Ta & 124) !== 0 || sS(a, t, n)
            }
            return n
        }
        i(cS, "updateSyncExternalStore");
        function sS(e, t, n) {
            e.flags |= 16384,
            e = {
                getSnapshot: t,
                value: n
            },
            t = P.updateQueue,
            t === null ? (t = Bp(),
            P.updateQueue = t,
            t.stores = [e]) : (n = t.stores,
            n === null ? t.stores = [e] : n.push(e))
        }
        i(sS, "pushStoreConsistencyCheck");
        function fS(e, t, n, a) {
            t.value = n,
            t.getSnapshot = a,
            mS(t) && pS(e)
        }
        i(fS, "updateStoreInstance");
        function dS(e, t, n) {
            return n(function() {
                mS(t) && pS(e)
            })
        }
        i(dS, "subscribeToStore");
        function mS(e) {
            var t = e.getSnapshot;
            e = e.value;
            try {
                var n = t();
                return !Tt(e, n)
            } catch {
                return !0
            }
        }
        i(mS, "checkIfSnapshotChanged");
        function pS(e) {
            var t = Ci(e, 2);
            t !== null && Et(t, e, 2)
        }
        i(pS, "forceStoreRerender");
        function Gm(e) {
            var t = ut();
            if (typeof e == "function") {
                var n = e;
                if (e = n(),
                sr) {
                    da(!0);
                    try {
                        n()
                    } finally {
                        da(!1)
                    }
                }
            }
            return t.memoizedState = t.baseState = e,
            t.queue = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Bn,
                lastRenderedState: e
            },
            t
        }
        i(Gm, "mountStateImpl");
        function hS(e, t, n, a) {
            return e.baseState = n,
            Kp(e, ne, typeof a == "function" ? a : Bn)
        }
        i(hS, "updateOptimisticImpl");
        function qR(e, t, n, a, r) {
            if (Wc(e))
                throw Error(_(485));
            if (e = t.action,
            e !== null) {
                var u = {
                    payload: r,
                    action: e,
                    next: null,
                    isTransition: !0,
                    status: "pending",
                    value: null,
                    reason: null,
                    listeners: [],
                    then: i(function(l) {
                        u.listeners.push(l)
                    }, "then")
                };
                j.T !== null ? n(!0) : u.isTransition = !1,
                a(u),
                n = t.pending,
                n === null ? (u.next = t.pending = u,
                yS(t, u)) : (u.next = n.next,
                t.pending = n.next = u)
            }
        }
        i(qR, "dispatchActionState");
        function yS(e, t) {
            var n = t.action
              , a = t.payload
              , r = e.state;
            if (t.isTransition) {
                var u = j.T
                  , l = {};
                j.T = l;
                try {
                    var o = n(r, a)
                      , c = j.S;
                    c !== null && c(l, o),
                    T1(e, t, o)
                } catch (s) {
                    Vm(e, t, s)
                } finally {
                    j.T = u
                }
            } else
                try {
                    u = n(r, a),
                    T1(e, t, u)
                } catch (s) {
                    Vm(e, t, s)
                }
        }
        i(yS, "runActionStateAction");
        function T1(e, t, n) {
            n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(function(a) {
                A1(e, t, a)
            }, function(a) {
                return Vm(e, t, a)
            }) : A1(e, t, n)
        }
        i(T1, "handleActionReturnValue");
        function A1(e, t, n) {
            t.status = "fulfilled",
            t.value = n,
            gS(t),
            e.state = n,
            t = e.pending,
            t !== null && (n = t.next,
            n === t ? e.pending = null : (n = n.next,
            t.next = n,
            yS(e, n)))
        }
        i(A1, "onActionSuccess");
        function Vm(e, t, n) {
            var a = e.pending;
            if (e.pending = null,
            a !== null) {
                a = a.next;
                do
                    t.status = "rejected",
                    t.reason = n,
                    gS(t),
                    t = t.next;
                while (t !== a)
            }
            e.action = null
        }
        i(Vm, "onActionError");
        function gS(e) {
            e = e.listeners;
            for (var t = 0; t < e.length; t++)
                (0,
                e[t])()
        }
        i(gS, "notifyActionListeners");
        function vS(e, t) {
            return t
        }
        i(vS, "actionStateReducer");
        function M1(e, t) {
            if (I) {
                var n = ue.formState;
                if (n !== null) {
                    e: {
                        var a = P;
                        if (I) {
                            if (ye) {
                                t: {
                                    for (var r = ye, u = cn; r.nodeType !== 8; ) {
                                        if (!u) {
                                            r = null;
                                            break t
                                        }
                                        if (r = Ft(r.nextSibling),
                                        r === null) {
                                            r = null;
                                            break t
                                        }
                                    }
                                    u = r.data,
                                    r = u === "F!" || u === "F" ? r : null
                                }
                                if (r) {
                                    ye = Ft(r.nextSibling),
                                    a = r.data === "F!";
                                    break e
                                }
                            }
                            or(a)
                        }
                        a = !1
                    }
                    a && (t = n[0])
                }
            }
            return n = ut(),
            n.memoizedState = n.baseState = t,
            a = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: vS,
                lastRenderedState: t
            },
            n.queue = a,
            n = zS.bind(null, P, a),
            a.dispatch = n,
            a = Gm(!1),
            u = Yp.bind(null, P, !1, a.queue),
            a = ut(),
            r = {
                state: t,
                dispatch: null,
                action: e,
                pending: null
            },
            a.queue = r,
            n = qR.bind(null, P, r, u, n),
            r.dispatch = n,
            a.memoizedState = e,
            [t, n, !1]
        }
        i(M1, "mountActionState");
        function x1(e) {
            var t = Ae();
            return bS(t, ne, e)
        }
        i(x1, "updateActionState");
        function bS(e, t, n) {
            if (t = Kp(e, t, vS)[0],
            e = lc(Bn)[0],
            typeof t == "object" && t !== null && typeof t.then == "function")
                try {
                    var a = Sl(t)
                } catch (l) {
                    throw l === bl ? Jc : l
                }
            else
                a = t;
            t = Ae();
            var r = t.queue
              , u = r.dispatch;
            return n !== t.memoizedState && (P.flags |= 2048,
            _i(9, $c(), zR.bind(null, r, n), null)),
            [a, u, e]
        }
        i(bS, "updateActionStateImpl");
        function zR(e, t) {
            e.action = t
        }
        i(zR, "actionStateActionEffect");
        function D1(e) {
            var t = Ae()
              , n = ne;
            if (n !== null)
                return bS(t, n, e);
            Ae(),
            t = t.memoizedState,
            n = Ae();
            var a = n.queue.dispatch;
            return n.memoizedState = e,
            [t, a, !1]
        }
        i(D1, "rerenderActionState");
        function _i(e, t, n, a) {
            return e = {
                tag: e,
                create: n,
                deps: a,
                inst: t,
                next: null
            },
            t = P.updateQueue,
            t === null && (t = Bp(),
            P.updateQueue = t),
            n = t.lastEffect,
            n === null ? t.lastEffect = e.next = e : (a = n.next,
            n.next = e,
            e.next = a,
            t.lastEffect = e),
            e
        }
        i(_i, "pushSimpleEffect");
        function $c() {
            return {
                destroy: void 0,
                resource: void 0
            }
        }
        i($c, "createEffectInstance");
        function SS() {
            return Ae().memoizedState
        }
        i(SS, "updateRef");
        function oc(e, t, n, a) {
            var r = ut();
            a = a === void 0 ? null : a,
            P.flags |= e,
            r.memoizedState = _i(1 | t, $c(), n, a)
        }
        i(oc, "mountEffectImpl");
        function _l(e, t, n, a) {
            var r = Ae();
            a = a === void 0 ? null : a;
            var u = r.memoizedState.inst;
            ne !== null && a !== null && qp(a, ne.memoizedState.deps) ? r.memoizedState = _i(t, u, n, a) : (P.flags |= e,
            r.memoizedState = _i(1 | t, u, n, a))
        }
        i(_l, "updateEffectImpl");
        function C1(e, t) {
            oc(8390656, 8, e, t)
        }
        i(C1, "mountEffect");
        function _S(e, t) {
            _l(2048, 8, e, t)
        }
        i(_S, "updateEffect");
        function OS(e, t) {
            return _l(4, 2, e, t)
        }
        i(OS, "updateInsertionEffect");
        function ES(e, t) {
            return _l(4, 4, e, t)
        }
        i(ES, "updateLayoutEffect");
        function TS(e, t) {
            if (typeof t == "function") {
                e = e();
                var n = t(e);
                return function() {
                    typeof n == "function" ? n() : t(null)
                }
            }
            if (t != null)
                return e = e(),
                t.current = e,
                function() {
                    t.current = null
                }
        }
        i(TS, "imperativeHandleEffect");
        function AS(e, t, n) {
            n = n != null ? n.concat([e]) : null,
            _l(4, 4, TS.bind(null, t, e), n)
        }
        i(AS, "updateImperativeHandle");
        function Lp() {}
        i(Lp, "mountDebugValue");
        function MS(e, t) {
            var n = Ae();
            t = t === void 0 ? null : t;
            var a = n.memoizedState;
            return t !== null && qp(t, a[1]) ? a[0] : (n.memoizedState = [e, t],
            e)
        }
        i(MS, "updateCallback");
        function xS(e, t) {
            var n = Ae();
            t = t === void 0 ? null : t;
            var a = n.memoizedState;
            if (t !== null && qp(t, a[1]))
                return a[0];
            if (a = e(),
            sr) {
                da(!0);
                try {
                    e()
                } finally {
                    da(!1)
                }
            }
            return n.memoizedState = [a, t],
            a
        }
        i(xS, "updateMemo");
        function Gp(e, t, n) {
            return n === void 0 || (Ta & 1073741824) !== 0 ? e.memoizedState = t : (e.memoizedState = n,
            e = g_(),
            P.lanes |= e,
            Ma |= e,
            n)
        }
        i(Gp, "mountDeferredValueImpl");
        function DS(e, t, n, a) {
            return Tt(n, t) ? n : Si.current !== null ? (e = Gp(e, n, a),
            Tt(e, t) || (Ue = !0),
            e) : (Ta & 42) === 0 ? (Ue = !0,
            e.memoizedState = n) : (e = g_(),
            P.lanes |= e,
            Ma |= e,
            t)
        }
        i(DS, "updateDeferredValueImpl");
        function CS(e, t, n, a, r) {
            var u = J.p;
            J.p = u !== 0 && 8 > u ? u : 8;
            var l = j.T
              , o = {};
            j.T = o,
            Yp(e, !1, t, n);
            try {
                var c = r()
                  , s = j.S;
                if (s !== null && s(o, c),
                c !== null && typeof c == "object" && typeof c.then == "function") {
                    var y = NR(c, a);
                    Yu(e, t, y, Ot(e))
                } else
                    Yu(e, t, a, Ot(e))
            } catch (m) {
                Yu(e, t, {
                    then: i(function() {}, "then"),
                    status: "rejected",
                    reason: m
                }, Ot())
            } finally {
                J.p = u,
                j.T = l
            }
        }
        i(CS, "startTransition");
        function jR() {}
        i(jR, "noop$2");
        function Ym(e, t, n, a) {
            if (e.tag !== 5)
                throw Error(_(476));
            var r = NS(e).queue;
            CS(e, r, t, tr, n === null ? jR : function() {
                return RS(e),
                n(a)
            }
            )
        }
        i(Ym, "startHostTransition");
        function NS(e) {
            var t = e.memoizedState;
            if (t !== null)
                return t;
            t = {
                memoizedState: tr,
                baseState: tr,
                baseQueue: null,
                queue: {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: Bn,
                    lastRenderedState: tr
                },
                next: null
            };
            var n = {};
            return t.next = {
                memoizedState: n,
                baseState: n,
                baseQueue: null,
                queue: {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: Bn,
                    lastRenderedState: n
                },
                next: null
            },
            e.memoizedState = t,
            e = e.alternate,
            e !== null && (e.memoizedState = t),
            t
        }
        i(NS, "ensureFormComponentIsStateful");
        function RS(e) {
            var t = NS(e).next.queue;
            Yu(e, t, {}, Ot())
        }
        i(RS, "requestFormReset$1");
        function Vp() {
            return ke(ul)
        }
        i(Vp, "useHostTransitionStatus");
        function wS() {
            return Ae().memoizedState
        }
        i(wS, "updateId");
        function qS() {
            return Ae().memoizedState
        }
        i(qS, "updateRefresh");
        function UR(e) {
            for (var t = e.return; t !== null; ) {
                switch (t.tag) {
                case 24:
                case 3:
                    var n = Ot();
                    e = ga(n);
                    var a = va(t, e, n);
                    a !== null && (Et(a, t, n),
                    Lu(a, t, n)),
                    t = {
                        cache: Cp()
                    },
                    e.payload = t;
                    return
                }
                t = t.return
            }
        }
        i(UR, "refreshCache");
        function HR(e, t, n) {
            var a = Ot();
            n = {
                lane: a,
                revertLane: 0,
                action: n,
                hasEagerState: !1,
                eagerState: null,
                next: null
            },
            Wc(e) ? jS(t, n) : (n = Ap(e, t, n, a),
            n !== null && (Et(n, e, a),
            US(n, t, a)))
        }
        i(HR, "dispatchReducerAction");
        function zS(e, t, n) {
            var a = Ot();
            Yu(e, t, n, a)
        }
        i(zS, "dispatchSetState");
        function Yu(e, t, n, a) {
            var r = {
                lane: a,
                revertLane: 0,
                action: n,
                hasEagerState: !1,
                eagerState: null,
                next: null
            };
            if (Wc(e))
                jS(t, r);
            else {
                var u = e.alternate;
                if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer,
                u !== null))
                    try {
                        var l = t.lastRenderedState
                          , o = u(l, n);
                        if (r.hasEagerState = !0,
                        r.eagerState = o,
                        Tt(o, l))
                            return Ic(e, t, r, 0),
                            ue === null && kc(),
                            !1
                    } catch {} finally {}
                if (n = Ap(e, t, r, a),
                n !== null)
                    return Et(n, e, a),
                    US(n, t, a),
                    !0
            }
            return !1
        }
        i(Yu, "dispatchSetStateInternal");
        function Yp(e, t, n, a) {
            if (a = {
                lane: 2,
                revertLane: $p(),
                action: a,
                hasEagerState: !1,
                eagerState: null,
                next: null
            },
            Wc(e)) {
                if (t)
                    throw Error(_(479))
            } else
                t = Ap(e, n, a, 2),
                t !== null && Et(t, e, 2)
        }
        i(Yp, "dispatchOptimisticSetState");
        function Wc(e) {
            var t = e.alternate;
            return e === P || t !== null && t === P
        }
        i(Wc, "isRenderPhaseUpdate");
        function jS(e, t) {
            di = Ac = !0;
            var n = e.pending;
            n === null ? t.next = t : (t.next = n.next,
            n.next = t),
            e.pending = t
        }
        i(jS, "enqueueRenderPhaseUpdate");
        function US(e, t, n) {
            if ((n & 4194048) !== 0) {
                var a = t.lanes;
                a &= e.pendingLanes,
                n |= a,
                t.lanes = n,
                Mb(e, n)
            }
        }
        i(US, "entangleTransitionUpdate");
        var xc = {
            readContext: ke,
            use: Fc,
            useCallback: Se,
            useContext: Se,
            useEffect: Se,
            useImperativeHandle: Se,
            useLayoutEffect: Se,
            useInsertionEffect: Se,
            useMemo: Se,
            useReducer: Se,
            useRef: Se,
            useState: Se,
            useDebugValue: Se,
            useDeferredValue: Se,
            useTransition: Se,
            useSyncExternalStore: Se,
            useId: Se,
            useHostTransitionStatus: Se,
            useFormState: Se,
            useActionState: Se,
            useOptimistic: Se,
            useMemoCache: Se,
            useCacheRefresh: Se
        }
          , HS = {
            readContext: ke,
            use: Fc,
            useCallback: i(function(e, t) {
                return ut().memoizedState = [e, t === void 0 ? null : t],
                e
            }, "useCallback"),
            useContext: ke,
            useEffect: C1,
            useImperativeHandle: i(function(e, t, n) {
                n = n != null ? n.concat([e]) : null,
                oc(4194308, 4, TS.bind(null, t, e), n)
            }, "useImperativeHandle"),
            useLayoutEffect: i(function(e, t) {
                return oc(4194308, 4, e, t)
            }, "useLayoutEffect"),
            useInsertionEffect: i(function(e, t) {
                oc(4, 2, e, t)
            }, "useInsertionEffect"),
            useMemo: i(function(e, t) {
                var n = ut();
                t = t === void 0 ? null : t;
                var a = e();
                if (sr) {
                    da(!0);
                    try {
                        e()
                    } finally {
                        da(!1)
                    }
                }
                return n.memoizedState = [a, t],
                a
            }, "useMemo"),
            useReducer: i(function(e, t, n) {
                var a = ut();
                if (n !== void 0) {
                    var r = n(t);
                    if (sr) {
                        da(!0);
                        try {
                            n(t)
                        } finally {
                            da(!1)
                        }
                    }
                } else
                    r = t;
                return a.memoizedState = a.baseState = r,
                e = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: e,
                    lastRenderedState: r
                },
                a.queue = e,
                e = e.dispatch = HR.bind(null, P, e),
                [a.memoizedState, e]
            }, "useReducer"),
            useRef: i(function(e) {
                var t = ut();
                return e = {
                    current: e
                },
                t.memoizedState = e
            }, "useRef"),
            useState: i(function(e) {
                e = Gm(e);
                var t = e.queue
                  , n = zS.bind(null, P, t);
                return t.dispatch = n,
                [e.memoizedState, n]
            }, "useState"),
            useDebugValue: Lp,
            useDeferredValue: i(function(e, t) {
                var n = ut();
                return Gp(n, e, t)
            }, "useDeferredValue"),
            useTransition: i(function() {
                var e = Gm(!1);
                return e = CS.bind(null, P, e.queue, !0, !1),
                ut().memoizedState = e,
                [!1, e]
            }, "useTransition"),
            useSyncExternalStore: i(function(e, t, n) {
                var a = P
                  , r = ut();
                if (I) {
                    if (n === void 0)
                        throw Error(_(407));
                    n = n()
                } else {
                    if (n = t(),
                    ue === null)
                        throw Error(_(349));
                    (Y & 124) !== 0 || sS(a, t, n)
                }
                r.memoizedState = n;
                var u = {
                    value: n,
                    getSnapshot: t
                };
                return r.queue = u,
                C1(dS.bind(null, a, u, e), [e]),
                a.flags |= 2048,
                _i(9, $c(), fS.bind(null, a, u, n, t), null),
                n
            }, "useSyncExternalStore"),
            useId: i(function() {
                var e = ut()
                  , t = ue.identifierPrefix;
                if (I) {
                    var n = wn
                      , a = Rn;
                    n = (a & ~(1 << 32 - _t(a) - 1)).toString(32) + n,
                    t = "«" + t + "R" + n,
                    n = Mc++,
                    0 < n && (t += "H" + n.toString(32)),
                    t += "»"
                } else
                    n = RR++,
                    t = "«" + t + "r" + n.toString(32) + "»";
                return e.memoizedState = t
            }, "useId"),
            useHostTransitionStatus: Vp,
            useFormState: M1,
            useActionState: M1,
            useOptimistic: i(function(e) {
                var t = ut();
                t.memoizedState = t.baseState = e;
                var n = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: null,
                    lastRenderedState: null
                };
                return t.queue = n,
                t = Yp.bind(null, P, !0, n),
                n.dispatch = t,
                [e, t]
            }, "useOptimistic"),
            useMemoCache: Pp,
            useCacheRefresh: i(function() {
                return ut().memoizedState = UR.bind(null, P)
            }, "useCacheRefresh")
        }
          , BS = {
            readContext: ke,
            use: Fc,
            useCallback: MS,
            useContext: ke,
            useEffect: _S,
            useImperativeHandle: AS,
            useInsertionEffect: OS,
            useLayoutEffect: ES,
            useMemo: xS,
            useReducer: lc,
            useRef: SS,
            useState: i(function() {
                return lc(Bn)
            }, "useState"),
            useDebugValue: Lp,
            useDeferredValue: i(function(e, t) {
                var n = Ae();
                return DS(n, ne.memoizedState, e, t)
            }, "useDeferredValue"),
            useTransition: i(function() {
                var e = lc(Bn)[0]
                  , t = Ae().memoizedState;
                return [typeof e == "boolean" ? e : Sl(e), t]
            }, "useTransition"),
            useSyncExternalStore: cS,
            useId: wS,
            useHostTransitionStatus: Vp,
            useFormState: x1,
            useActionState: x1,
            useOptimistic: i(function(e, t) {
                var n = Ae();
                return hS(n, ne, e, t)
            }, "useOptimistic"),
            useMemoCache: Pp,
            useCacheRefresh: qS
        }
          , BR = {
            readContext: ke,
            use: Fc,
            useCallback: MS,
            useContext: ke,
            useEffect: _S,
            useImperativeHandle: AS,
            useInsertionEffect: OS,
            useLayoutEffect: ES,
            useMemo: xS,
            useReducer: em,
            useRef: SS,
            useState: i(function() {
                return em(Bn)
            }, "useState"),
            useDebugValue: Lp,
            useDeferredValue: i(function(e, t) {
                var n = Ae();
                return ne === null ? Gp(n, e, t) : DS(n, ne.memoizedState, e, t)
            }, "useDeferredValue"),
            useTransition: i(function() {
                var e = em(Bn)[0]
                  , t = Ae().memoizedState;
                return [typeof e == "boolean" ? e : Sl(e), t]
            }, "useTransition"),
            useSyncExternalStore: cS,
            useId: wS,
            useHostTransitionStatus: Vp,
            useFormState: D1,
            useActionState: D1,
            useOptimistic: i(function(e, t) {
                var n = Ae();
                return ne !== null ? hS(n, ne, e, t) : (n.baseState = e,
                [e, n.queue.dispatch])
            }, "useOptimistic"),
            useMemoCache: Pp,
            useCacheRefresh: qS
        }
          , pi = null
          , nl = 0;
        function Zo(e) {
            var t = nl;
            return nl += 1,
            pi === null && (pi = []),
            rS(pi, e, t)
        }
        i(Zo, "unwrapThenable");
        function xu(e, t) {
            t = t.props.ref,
            e.ref = t !== void 0 ? t : null
        }
        i(xu, "coerceRef");
        function ko(e, t) {
            throw t.$$typeof === p3 ? Error(_(525)) : (e = Object.prototype.toString.call(t),
            Error(_(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)))
        }
        i(ko, "throwOnInvalidObjectType");
        function N1(e) {
            var t = e._init;
            return t(e._payload)
        }
        i(N1, "resolveLazy");
        function PS(e) {
            function t(p, f) {
                if (e) {
                    var h = p.deletions;
                    h === null ? (p.deletions = [f],
                    p.flags |= 16) : h.push(f)
                }
            }
            i(t, "deleteChild");
            function n(p, f) {
                if (!e)
                    return null;
                for (; f !== null; )
                    t(p, f),
                    f = f.sibling;
                return null
            }
            i(n, "deleteRemainingChildren");
            function a(p) {
                for (var f = new Map; p !== null; )
                    p.key !== null ? f.set(p.key, p) : f.set(p.index, p),
                    p = p.sibling;
                return f
            }
            i(a, "mapRemainingChildren");
            function r(p, f) {
                return p = jn(p, f),
                p.index = 0,
                p.sibling = null,
                p
            }
            i(r, "useFiber");
            function u(p, f, h) {
                return p.index = h,
                e ? (h = p.alternate,
                h !== null ? (h = h.index,
                h < f ? (p.flags |= 67108866,
                f) : h) : (p.flags |= 67108866,
                f)) : (p.flags |= 1048576,
                f)
            }
            i(u, "placeChild");
            function l(p) {
                return e && p.alternate === null && (p.flags |= 67108866),
                p
            }
            i(l, "placeSingleChild");
            function o(p, f, h, v) {
                return f === null || f.tag !== 6 ? (f = Fd(h, p.mode, v),
                f.return = p,
                f) : (f = r(f, h),
                f.return = p,
                f)
            }
            i(o, "updateTextNode");
            function c(p, f, h, v) {
                var S = h.type;
                return S === Jr ? y(p, f, h.props.children, v, h.key) : f !== null && (f.elementType === S || typeof S == "object" && S !== null && S.$$typeof === ua && N1(S) === f.type) ? (f = r(f, h.props),
                xu(f, h),
                f.return = p,
                f) : (f = ic(h.type, h.key, h.props, null, p.mode, v),
                xu(f, h),
                f.return = p,
                f)
            }
            i(c, "updateElement");
            function s(p, f, h, v) {
                return f === null || f.tag !== 4 || f.stateNode.containerInfo !== h.containerInfo || f.stateNode.implementation !== h.implementation ? (f = $d(h, p.mode, v),
                f.return = p,
                f) : (f = r(f, h.children || []),
                f.return = p,
                f)
            }
            i(s, "updatePortal");
            function y(p, f, h, v, S) {
                return f === null || f.tag !== 7 ? (f = nr(h, p.mode, v, S),
                f.return = p,
                f) : (f = r(f, h),
                f.return = p,
                f)
            }
            i(y, "updateFragment");
            function m(p, f, h) {
                if (typeof f == "string" && f !== "" || typeof f == "number" || typeof f == "bigint")
                    return f = Fd("" + f, p.mode, h),
                    f.return = p,
                    f;
                if (typeof f == "object" && f !== null) {
                    switch (f.$$typeof) {
                    case Bo:
                        return h = ic(f.type, f.key, f.props, null, p.mode, h),
                        xu(h, f),
                        h.return = p,
                        h;
                    case wu:
                        return f = $d(f, p.mode, h),
                        f.return = p,
                        f;
                    case ua:
                        var v = f._init;
                        return f = v(f._payload),
                        m(p, f, h)
                    }
                    if (qu(f) || Tu(f))
                        return f = nr(f, p.mode, h, null),
                        f.return = p,
                        f;
                    if (typeof f.then == "function")
                        return m(p, Zo(f), h);
                    if (f.$$typeof === Nn)
                        return m(p, Xo(p, f), h);
                    ko(p, f)
                }
                return null
            }
            i(m, "createChild");
            function d(p, f, h, v) {
                var S = f !== null ? f.key : null;
                if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
                    return S !== null ? null : o(p, f, "" + h, v);
                if (typeof h == "object" && h !== null) {
                    switch (h.$$typeof) {
                    case Bo:
                        return h.key === S ? c(p, f, h, v) : null;
                    case wu:
                        return h.key === S ? s(p, f, h, v) : null;
                    case ua:
                        return S = h._init,
                        h = S(h._payload),
                        d(p, f, h, v)
                    }
                    if (qu(h) || Tu(h))
                        return S !== null ? null : y(p, f, h, v, null);
                    if (typeof h.then == "function")
                        return d(p, f, Zo(h), v);
                    if (h.$$typeof === Nn)
                        return d(p, f, Xo(p, h), v);
                    ko(p, h)
                }
                return null
            }
            i(d, "updateSlot");
            function g(p, f, h, v, S) {
                if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
                    return p = p.get(h) || null,
                    o(f, p, "" + v, S);
                if (typeof v == "object" && v !== null) {
                    switch (v.$$typeof) {
                    case Bo:
                        return p = p.get(v.key === null ? h : v.key) || null,
                        c(f, p, v, S);
                    case wu:
                        return p = p.get(v.key === null ? h : v.key) || null,
                        s(f, p, v, S);
                    case ua:
                        var x = v._init;
                        return v = x(v._payload),
                        g(p, f, h, v, S)
                    }
                    if (qu(v) || Tu(v))
                        return p = p.get(h) || null,
                        y(f, p, v, S, null);
                    if (typeof v.then == "function")
                        return g(p, f, h, Zo(v), S);
                    if (v.$$typeof === Nn)
                        return g(p, f, h, Xo(f, v), S);
                    ko(f, v)
                }
                return null
            }
            i(g, "updateFromMap");
            function T(p, f, h, v) {
                for (var S = null, x = null, D = f, z = f = 0, V = null; D !== null && z < h.length; z++) {
                    D.index > z ? (V = D,
                    D = null) : V = D.sibling;
                    var q = d(p, D, h[z], v);
                    if (q === null) {
                        D === null && (D = V);
                        break
                    }
                    e && D && q.alternate === null && t(p, D),
                    f = u(q, f, z),
                    x === null ? S = q : x.sibling = q,
                    x = q,
                    D = V
                }
                if (z === h.length)
                    return n(p, D),
                    I && Wa(p, z),
                    S;
                if (D === null) {
                    for (; z < h.length; z++)
                        D = m(p, h[z], v),
                        D !== null && (f = u(D, f, z),
                        x === null ? S = D : x.sibling = D,
                        x = D);
                    return I && Wa(p, z),
                    S
                }
                for (D = a(D); z < h.length; z++)
                    V = g(D, p, z, h[z], v),
                    V !== null && (e && V.alternate !== null && D.delete(V.key === null ? z : V.key),
                    f = u(V, f, z),
                    x === null ? S = V : x.sibling = V,
                    x = V);
                return e && D.forEach(function(Je) {
                    return t(p, Je)
                }),
                I && Wa(p, z),
                S
            }
            i(T, "reconcileChildrenArray");
            function A(p, f, h, v) {
                if (h == null)
                    throw Error(_(151));
                for (var S = null, x = null, D = f, z = f = 0, V = null, q = h.next(); D !== null && !q.done; z++,
                q = h.next()) {
                    D.index > z ? (V = D,
                    D = null) : V = D.sibling;
                    var Je = d(p, D, q.value, v);
                    if (Je === null) {
                        D === null && (D = V);
                        break
                    }
                    e && D && Je.alternate === null && t(p, D),
                    f = u(Je, f, z),
                    x === null ? S = Je : x.sibling = Je,
                    x = Je,
                    D = V
                }
                if (q.done)
                    return n(p, D),
                    I && Wa(p, z),
                    S;
                if (D === null) {
                    for (; !q.done; z++,
                    q = h.next())
                        q = m(p, q.value, v),
                        q !== null && (f = u(q, f, z),
                        x === null ? S = q : x.sibling = q,
                        x = q);
                    return I && Wa(p, z),
                    S
                }
                for (D = a(D); !q.done; z++,
                q = h.next())
                    q = g(D, p, z, q.value, v),
                    q !== null && (e && q.alternate !== null && D.delete(q.key === null ? z : q.key),
                    f = u(q, f, z),
                    x === null ? S = q : x.sibling = q,
                    x = q);
                return e && D.forEach(function(Tr) {
                    return t(p, Tr)
                }),
                I && Wa(p, z),
                S
            }
            i(A, "reconcileChildrenIterator");
            function R(p, f, h, v) {
                if (typeof h == "object" && h !== null && h.type === Jr && h.key === null && (h = h.props.children),
                typeof h == "object" && h !== null) {
                    switch (h.$$typeof) {
                    case Bo:
                        e: {
                            for (var S = h.key; f !== null; ) {
                                if (f.key === S) {
                                    if (S = h.type,
                                    S === Jr) {
                                        if (f.tag === 7) {
                                            n(p, f.sibling),
                                            v = r(f, h.props.children),
                                            v.return = p,
                                            p = v;
                                            break e
                                        }
                                    } else if (f.elementType === S || typeof S == "object" && S !== null && S.$$typeof === ua && N1(S) === f.type) {
                                        n(p, f.sibling),
                                        v = r(f, h.props),
                                        xu(v, h),
                                        v.return = p,
                                        p = v;
                                        break e
                                    }
                                    n(p, f);
                                    break
                                } else
                                    t(p, f);
                                f = f.sibling
                            }
                            h.type === Jr ? (v = nr(h.props.children, p.mode, v, h.key),
                            v.return = p,
                            p = v) : (v = ic(h.type, h.key, h.props, null, p.mode, v),
                            xu(v, h),
                            v.return = p,
                            p = v)
                        }
                        return l(p);
                    case wu:
                        e: {
                            for (S = h.key; f !== null; ) {
                                if (f.key === S)
                                    if (f.tag === 4 && f.stateNode.containerInfo === h.containerInfo && f.stateNode.implementation === h.implementation) {
                                        n(p, f.sibling),
                                        v = r(f, h.children || []),
                                        v.return = p,
                                        p = v;
                                        break e
                                    } else {
                                        n(p, f);
                                        break
                                    }
                                else
                                    t(p, f);
                                f = f.sibling
                            }
                            v = $d(h, p.mode, v),
                            v.return = p,
                            p = v
                        }
                        return l(p);
                    case ua:
                        return S = h._init,
                        h = S(h._payload),
                        R(p, f, h, v)
                    }
                    if (qu(h))
                        return T(p, f, h, v);
                    if (Tu(h)) {
                        if (S = Tu(h),
                        typeof S != "function")
                            throw Error(_(150));
                        return h = S.call(h),
                        A(p, f, h, v)
                    }
                    if (typeof h.then == "function")
                        return R(p, f, Zo(h), v);
                    if (h.$$typeof === Nn)
                        return R(p, f, Xo(p, h), v);
                    ko(p, h)
                }
                return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h,
                f !== null && f.tag === 6 ? (n(p, f.sibling),
                v = r(f, h),
                v.return = p,
                p = v) : (n(p, f),
                v = Fd(h, p.mode, v),
                v.return = p,
                p = v),
                l(p)) : n(p, f)
            }
            return i(R, "reconcileChildFibersImpl"),
            function(p, f, h, v) {
                try {
                    nl = 0;
                    var S = R(p, f, h, v);
                    return pi = null,
                    S
                } catch (D) {
                    if (D === bl || D === Jc)
                        throw D;
                    var x = bt(29, D, null, p.mode);
                    return x.lanes = v,
                    x.return = p,
                    x
                } finally {}
            }
        }
        i(PS, "createChildReconciler");
        var Oi = PS(!0)
          , KS = PS(!1)
          , Lt = pn(null)
          , mn = null;
        function ca(e) {
            var t = e.alternate;
            pe(Ne, Ne.current & 1),
            pe(Lt, e),
            mn === null && (t === null || Si.current !== null || t.memoizedState !== null) && (mn = e)
        }
        i(ca, "pushPrimaryTreeSuspenseHandler");
        function LS(e) {
            if (e.tag === 22) {
                if (pe(Ne, Ne.current),
                pe(Lt, e),
                mn === null) {
                    var t = e.alternate;
                    t !== null && t.memoizedState !== null && (mn = e)
                }
            } else
                sa(e)
        }
        i(LS, "pushOffscreenSuspenseHandler");
        function sa() {
            pe(Ne, Ne.current),
            pe(Lt, Lt.current)
        }
        i(sa, "reuseSuspenseHandlerOnStack");
        function zn(e) {
            He(Lt),
            mn === e && (mn = null),
            He(Ne)
        }
        i(zn, "popSuspenseHandler");
        var Ne = pn(0);
        function Dc(e) {
            for (var t = e; t !== null; ) {
                if (t.tag === 13) {
                    var n = t.memoizedState;
                    if (n !== null && (n = n.dehydrated,
                    n === null || n.data === "$?" || lp(n)))
                        return t
                } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
                    if ((t.flags & 128) !== 0)
                        return t
                } else if (t.child !== null) {
                    t.child.return = t,
                    t = t.child;
                    continue
                }
                if (t === e)
                    break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        return null;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
            return null
        }
        i(Dc, "findFirstSuspended");
        function tm(e, t, n, a) {
            t = e.memoizedState,
            n = n(a, t),
            n = n == null ? t : le({}, t, n),
            e.memoizedState = n,
            e.lanes === 0 && (e.updateQueue.baseState = n)
        }
        i(tm, "applyDerivedStateFromProps");
        var Xm = {
            enqueueSetState: i(function(e, t, n) {
                e = e._reactInternals;
                var a = Ot()
                  , r = ga(a);
                r.payload = t,
                n != null && (r.callback = n),
                t = va(e, r, a),
                t !== null && (Et(t, e, a),
                Lu(t, e, a))
            }, "enqueueSetState"),
            enqueueReplaceState: i(function(e, t, n) {
                e = e._reactInternals;
                var a = Ot()
                  , r = ga(a);
                r.tag = 1,
                r.payload = t,
                n != null && (r.callback = n),
                t = va(e, r, a),
                t !== null && (Et(t, e, a),
                Lu(t, e, a))
            }, "enqueueReplaceState"),
            enqueueForceUpdate: i(function(e, t) {
                e = e._reactInternals;
                var n = Ot()
                  , a = ga(n);
                a.tag = 2,
                t != null && (a.callback = t),
                t = va(e, a, n),
                t !== null && (Et(t, e, n),
                Lu(t, e, n))
            }, "enqueueForceUpdate")
        };
        function R1(e, t, n, a, r, u, l) {
            return e = e.stateNode,
            typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, l) : t.prototype && t.prototype.isPureReactComponent ? !Wu(n, a) || !Wu(r, u) : !0
        }
        i(R1, "checkShouldComponentUpdate");
        function w1(e, t, n, a) {
            e = t.state,
            typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a),
            typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a),
            t.state !== e && Xm.enqueueReplaceState(t, t.state, null)
        }
        i(w1, "callComponentWillReceiveProps");
        function fr(e, t) {
            var n = t;
            if ("ref"in t) {
                n = {};
                for (var a in t)
                    a !== "ref" && (n[a] = t[a])
            }
            if (e = e.defaultProps) {
                n === t && (n = le({}, n));
                for (var r in e)
                    n[r] === void 0 && (n[r] = e[r])
            }
            return n
        }
        i(fr, "resolveClassComponentProps");
        var Cc = typeof reportError == "function" ? reportError : function(e) {
            if (typeof window == "object" && typeof window.ErrorEvent == "function") {
                var t = new window.ErrorEvent("error",{
                    bubbles: !0,
                    cancelable: !0,
                    message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
                    error: e
                });
                if (!window.dispatchEvent(t))
                    return
            } else if (typeof process == "object" && typeof process.emit == "function") {
                process.emit("uncaughtException", e);
                return
            }
            console.error(e)
        }
        ;
        function GS(e) {
            Cc(e)
        }
        i(GS, "defaultOnUncaughtError");
        function VS(e) {
            console.error(e)
        }
        i(VS, "defaultOnCaughtError");
        function YS(e) {
            Cc(e)
        }
        i(YS, "defaultOnRecoverableError");
        function Nc(e, t) {
            try {
                var n = e.onUncaughtError;
                n(t.value, {
                    componentStack: t.stack
                })
            } catch (a) {
                setTimeout(function() {
                    throw a
                })
            }
        }
        i(Nc, "logUncaughtError");
        function q1(e, t, n) {
            try {
                var a = e.onCaughtError;
                a(n.value, {
                    componentStack: n.stack,
                    errorBoundary: t.tag === 1 ? t.stateNode : null
                })
            } catch (r) {
                setTimeout(function() {
                    throw r
                })
            }
        }
        i(q1, "logCaughtError");
        function Qm(e, t, n) {
            return n = ga(n),
            n.tag = 3,
            n.payload = {
                element: null
            },
            n.callback = function() {
                Nc(e, t)
            }
            ,
            n
        }
        i(Qm, "createRootErrorUpdate");
        function XS(e) {
            return e = ga(e),
            e.tag = 3,
            e
        }
        i(XS, "createClassErrorUpdate");
        function QS(e, t, n, a) {
            var r = n.type.getDerivedStateFromError;
            if (typeof r == "function") {
                var u = a.value;
                e.payload = function() {
                    return r(u)
                }
                ,
                e.callback = function() {
                    q1(t, n, a)
                }
            }
            var l = n.stateNode;
            l !== null && typeof l.componentDidCatch == "function" && (e.callback = function() {
                q1(t, n, a),
                typeof r != "function" && (ba === null ? ba = new Set([this]) : ba.add(this));
                var o = a.stack;
                this.componentDidCatch(a.value, {
                    componentStack: o !== null ? o : ""
                })
            }
            )
        }
        i(QS, "initializeClassErrorUpdate");
        function PR(e, t, n, a, r) {
            if (n.flags |= 32768,
            a !== null && typeof a == "object" && typeof a.then == "function") {
                if (t = n.alternate,
                t !== null && gl(t, n, r, !0),
                n = Lt.current,
                n !== null) {
                    switch (n.tag) {
                    case 13:
                        return mn === null ? ep() : n.alternate === null && ge === 0 && (ge = 3),
                        n.flags &= -257,
                        n.flags |= 65536,
                        n.lanes = r,
                        a === Bm ? n.flags |= 16384 : (t = n.updateQueue,
                        t === null ? n.updateQueue = new Set([a]) : t.add(a),
                        dm(e, a, r)),
                        !1;
                    case 22:
                        return n.flags |= 65536,
                        a === Bm ? n.flags |= 16384 : (t = n.updateQueue,
                        t === null ? (t = {
                            transitions: null,
                            markerInstances: null,
                            retryQueue: new Set([a])
                        },
                        n.updateQueue = t) : (n = t.retryQueue,
                        n === null ? t.retryQueue = new Set([a]) : n.add(a)),
                        dm(e, a, r)),
                        !1
                    }
                    throw Error(_(435, n.tag))
                }
                return dm(e, a, r),
                ep(),
                !1
            }
            if (I)
                return t = Lt.current,
                t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256),
                t.flags |= 65536,
                t.lanes = r,
                a !== qm && (e = Error(_(422), {
                    cause: a
                }),
                el(Pt(e, n)))) : (a !== qm && (t = Error(_(423), {
                    cause: a
                }),
                el(Pt(t, n))),
                e = e.current.alternate,
                e.flags |= 65536,
                r &= -r,
                e.lanes |= r,
                a = Pt(a, n),
                r = Qm(e.stateNode, a, r),
                Wd(e, r),
                ge !== 4 && (ge = 2)),
                !1;
            var u = Error(_(520), {
                cause: a
            });
            if (u = Pt(u, n),
            Zu === null ? Zu = [u] : Zu.push(u),
            ge !== 4 && (ge = 2),
            t === null)
                return !0;
            a = Pt(a, n),
            n = t;
            do {
                switch (n.tag) {
                case 3:
                    return n.flags |= 65536,
                    e = r & -r,
                    n.lanes |= e,
                    e = Qm(n.stateNode, a, e),
                    Wd(n, e),
                    !1;
                case 1:
                    if (t = n.type,
                    u = n.stateNode,
                    (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (ba === null || !ba.has(u))))
                        return n.flags |= 65536,
                        r &= -r,
                        n.lanes |= r,
                        r = XS(r),
                        QS(r, e, n, a),
                        Wd(n, r),
                        !1
                }
                n = n.return
            } while (n !== null);
            return !1
        }
        i(PR, "throwException");
        var ZS = Error(_(461))
          , Ue = !1;
        function Ke(e, t, n, a) {
            t.child = e === null ? KS(t, null, n, a) : Oi(t, e.child, n, a)
        }
        i(Ke, "reconcileChildren");
        function z1(e, t, n, a, r) {
            n = n.render;
            var u = t.ref;
            if ("ref"in a) {
                var l = {};
                for (var o in a)
                    o !== "ref" && (l[o] = a[o])
            } else
                l = a;
            return cr(t),
            a = zp(e, t, n, l, u, r),
            o = jp(),
            e !== null && !Ue ? (Up(e, t, r),
            Pn(e, t, r)) : (I && o && xp(t),
            t.flags |= 1,
            Ke(e, t, a, r),
            t.child)
        }
        i(z1, "updateForwardRef");
        function j1(e, t, n, a, r) {
            if (e === null) {
                var u = n.type;
                return typeof u == "function" && !Mp(u) && u.defaultProps === void 0 && n.compare === null ? (t.tag = 15,
                t.type = u,
                kS(e, t, u, a, r)) : (e = ic(n.type, null, a, t, t.mode, r),
                e.ref = t.ref,
                e.return = t,
                t.child = e)
            }
            if (u = e.child,
            !Xp(e, r)) {
                var l = u.memoizedProps;
                if (n = n.compare,
                n = n !== null ? n : Wu,
                n(l, a) && e.ref === t.ref)
                    return Pn(e, t, r)
            }
            return t.flags |= 1,
            e = jn(u, a),
            e.ref = t.ref,
            e.return = t,
            t.child = e
        }
        i(j1, "updateMemoComponent");
        function kS(e, t, n, a, r) {
            if (e !== null) {
                var u = e.memoizedProps;
                if (Wu(u, a) && e.ref === t.ref)
                    if (Ue = !1,
                    t.pendingProps = a = u,
                    Xp(e, r))
                        (e.flags & 131072) !== 0 && (Ue = !0);
                    else
                        return t.lanes = e.lanes,
                        Pn(e, t, r)
            }
            return Zm(e, t, n, a, r)
        }
        i(kS, "updateSimpleMemoComponent");
        function IS(e, t, n) {
            var a = t.pendingProps
              , r = a.children
              , u = e !== null ? e.memoizedState : null;
            if (a.mode === "hidden") {
                if ((t.flags & 128) !== 0) {
                    if (a = u !== null ? u.baseLanes | n : n,
                    e !== null) {
                        for (r = t.child = e.child,
                        u = 0; r !== null; )
                            u = u | r.lanes | r.childLanes,
                            r = r.sibling;
                        t.childLanes = u & ~a
                    } else
                        t.childLanes = 0,
                        t.child = null;
                    return U1(e, t, a, n)
                }
                if ((n & 536870912) !== 0)
                    t.memoizedState = {
                        baseLanes: 0,
                        cachePool: null
                    },
                    e !== null && uc(t, u !== null ? u.cachePool : null),
                    u !== null ? E1(t, u) : Lm(),
                    LS(t);
                else
                    return t.lanes = t.childLanes = 536870912,
                    U1(e, t, u !== null ? u.baseLanes | n : n, n)
            } else
                u !== null ? (uc(t, u.cachePool),
                E1(t, u),
                sa(t),
                t.memoizedState = null) : (e !== null && uc(t, null),
                Lm(),
                sa(t));
            return Ke(e, t, r, n),
            t.child
        }
        i(IS, "updateOffscreenComponent");
        function U1(e, t, n, a) {
            var r = Np();
            return r = r === null ? null : {
                parent: Ce._currentValue,
                pool: r
            },
            t.memoizedState = {
                baseLanes: n,
                cachePool: r
            },
            e !== null && uc(t, null),
            Lm(),
            LS(t),
            e !== null && gl(e, t, a, !0),
            null
        }
        i(U1, "deferHiddenOffscreenComponent");
        function cc(e, t) {
            var n = t.ref;
            if (n === null)
                e !== null && e.ref !== null && (t.flags |= 4194816);
            else {
                if (typeof n != "function" && typeof n != "object")
                    throw Error(_(284));
                (e === null || e.ref !== n) && (t.flags |= 4194816)
            }
        }
        i(cc, "markRef");
        function Zm(e, t, n, a, r) {
            return cr(t),
            n = zp(e, t, n, a, void 0, r),
            a = jp(),
            e !== null && !Ue ? (Up(e, t, r),
            Pn(e, t, r)) : (I && a && xp(t),
            t.flags |= 1,
            Ke(e, t, n, r),
            t.child)
        }
        i(Zm, "updateFunctionComponent");
        function H1(e, t, n, a, r, u) {
            return cr(t),
            t.updateQueue = null,
            n = oS(t, a, n, r),
            lS(e),
            a = jp(),
            e !== null && !Ue ? (Up(e, t, u),
            Pn(e, t, u)) : (I && a && xp(t),
            t.flags |= 1,
            Ke(e, t, n, u),
            t.child)
        }
        i(H1, "replayFunctionComponent");
        function B1(e, t, n, a, r) {
            if (cr(t),
            t.stateNode === null) {
                var u = ri
                  , l = n.contextType;
                typeof l == "object" && l !== null && (u = ke(l)),
                u = new n(a,u),
                t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null,
                u.updater = Xm,
                t.stateNode = u,
                u._reactInternals = t,
                u = t.stateNode,
                u.props = a,
                u.state = t.memoizedState,
                u.refs = {},
                Rp(t),
                l = n.contextType,
                u.context = typeof l == "object" && l !== null ? ke(l) : ri,
                u.state = t.memoizedState,
                l = n.getDerivedStateFromProps,
                typeof l == "function" && (tm(t, n, l, a),
                u.state = t.memoizedState),
                typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (l = u.state,
                typeof u.componentWillMount == "function" && u.componentWillMount(),
                typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(),
                l !== u.state && Xm.enqueueReplaceState(u, u.state, null),
                Vu(t, a, u, r),
                Gu(),
                u.state = t.memoizedState),
                typeof u.componentDidMount == "function" && (t.flags |= 4194308),
                a = !0
            } else if (e === null) {
                u = t.stateNode;
                var o = t.memoizedProps
                  , c = fr(n, o);
                u.props = c;
                var s = u.context
                  , y = n.contextType;
                l = ri,
                typeof y == "object" && y !== null && (l = ke(y));
                var m = n.getDerivedStateFromProps;
                y = typeof m == "function" || typeof u.getSnapshotBeforeUpdate == "function",
                o = t.pendingProps !== o,
                y || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o || s !== l) && w1(t, u, a, l),
                la = !1;
                var d = t.memoizedState;
                u.state = d,
                Vu(t, a, u, r),
                Gu(),
                s = t.memoizedState,
                o || d !== s || la ? (typeof m == "function" && (tm(t, n, m, a),
                s = t.memoizedState),
                (c = la || R1(t, n, c, a, d, s, l)) ? (y || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(),
                typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
                t.memoizedProps = a,
                t.memoizedState = s),
                u.props = a,
                u.state = s,
                u.context = l,
                a = c) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
                a = !1)
            } else {
                u = t.stateNode,
                Pm(e, t),
                l = t.memoizedProps,
                y = fr(n, l),
                u.props = y,
                m = t.pendingProps,
                d = u.context,
                s = n.contextType,
                c = ri,
                typeof s == "object" && s !== null && (c = ke(s)),
                o = n.getDerivedStateFromProps,
                (s = typeof o == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (l !== m || d !== c) && w1(t, u, a, c),
                la = !1,
                d = t.memoizedState,
                u.state = d,
                Vu(t, a, u, r),
                Gu();
                var g = t.memoizedState;
                l !== m || d !== g || la || e !== null && e.dependencies !== null && Ec(e.dependencies) ? (typeof o == "function" && (tm(t, n, o, a),
                g = t.memoizedState),
                (y = la || R1(t, n, y, a, d, g, c) || e !== null && e.dependencies !== null && Ec(e.dependencies)) ? (s || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, g, c),
                typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(a, g, c)),
                typeof u.componentDidUpdate == "function" && (t.flags |= 4),
                typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4),
                typeof u.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024),
                t.memoizedProps = a,
                t.memoizedState = g),
                u.props = a,
                u.state = g,
                u.context = c,
                a = y) : (typeof u.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4),
                typeof u.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024),
                a = !1)
            }
            return u = a,
            cc(e, t),
            a = (t.flags & 128) !== 0,
            u || a ? (u = t.stateNode,
            n = a && typeof n.getDerivedStateFromError != "function" ? null : u.render(),
            t.flags |= 1,
            e !== null && a ? (t.child = Oi(t, e.child, null, r),
            t.child = Oi(t, null, n, r)) : Ke(e, t, n, r),
            t.memoizedState = u.state,
            e = t.child) : e = Pn(e, t, r),
            e
        }
        i(B1, "updateClassComponent");
        function P1(e, t, n, a) {
            return yl(),
            t.flags |= 256,
            Ke(e, t, n, a),
            t.child
        }
        i(P1, "mountHostRootWithoutHydrating");
        var nm = {
            dehydrated: null,
            treeContext: null,
            retryLane: 0,
            hydrationErrors: null
        };
        function am(e) {
            return {
                baseLanes: e,
                cachePool: nS()
            }
        }
        i(am, "mountSuspenseOffscreenState");
        function rm(e, t, n) {
            return e = e !== null ? e.childLanes & ~n : 0,
            t && (e |= Kt),
            e
        }
        i(rm, "getRemainingWorkInPrimaryTree");
        function JS(e, t, n) {
            var a = t.pendingProps, r = !1, u = (t.flags & 128) !== 0, l;
            if ((l = u) || (l = e !== null && e.memoizedState === null ? !1 : (Ne.current & 2) !== 0),
            l && (r = !0,
            t.flags &= -129),
            l = (t.flags & 32) !== 0,
            t.flags &= -33,
            e === null) {
                if (I) {
                    if (r ? ca(t) : sa(t),
                    I) {
                        var o = ye, c;
                        if (c = o) {
                            e: {
                                for (c = o,
                                o = cn; c.nodeType !== 8; ) {
                                    if (!o) {
                                        o = null;
                                        break e
                                    }
                                    if (c = Ft(c.nextSibling),
                                    c === null) {
                                        o = null;
                                        break e
                                    }
                                }
                                o = c
                            }
                            o !== null ? (t.memoizedState = {
                                dehydrated: o,
                                treeContext: ar !== null ? {
                                    id: Rn,
                                    overflow: wn
                                } : null,
                                retryLane: 536870912,
                                hydrationErrors: null
                            },
                            c = bt(18, null, null, 0),
                            c.stateNode = o,
                            c.return = t,
                            t.child = c,
                            tt = t,
                            ye = null,
                            c = !0) : c = !1
                        }
                        c || or(t)
                    }
                    if (o = t.memoizedState,
                    o !== null && (o = o.dehydrated,
                    o !== null))
                        return lp(o) ? t.lanes = 32 : t.lanes = 536870912,
                        null;
                    zn(t)
                }
                return o = a.children,
                a = a.fallback,
                r ? (sa(t),
                r = t.mode,
                o = Rc({
                    mode: "hidden",
                    children: o
                }, r),
                a = nr(a, r, n, null),
                o.return = t,
                a.return = t,
                o.sibling = a,
                t.child = o,
                r = t.child,
                r.memoizedState = am(n),
                r.childLanes = rm(e, l, n),
                t.memoizedState = nm,
                a) : (ca(t),
                km(t, o))
            }
            if (c = e.memoizedState,
            c !== null && (o = c.dehydrated,
            o !== null)) {
                if (u)
                    t.flags & 256 ? (ca(t),
                    t.flags &= -257,
                    t = im(e, t, n)) : t.memoizedState !== null ? (sa(t),
                    t.child = e.child,
                    t.flags |= 128,
                    t = null) : (sa(t),
                    r = a.fallback,
                    o = t.mode,
                    a = Rc({
                        mode: "visible",
                        children: a.children
                    }, o),
                    r = nr(r, o, n, null),
                    r.flags |= 2,
                    a.return = t,
                    r.return = t,
                    a.sibling = r,
                    t.child = a,
                    Oi(t, e.child, null, n),
                    a = t.child,
                    a.memoizedState = am(n),
                    a.childLanes = rm(e, l, n),
                    t.memoizedState = nm,
                    t = r);
                else if (ca(t),
                lp(o)) {
                    if (l = o.nextSibling && o.nextSibling.dataset,
                    l)
                        var s = l.dgst;
                    l = s,
                    a = Error(_(419)),
                    a.stack = "",
                    a.digest = l,
                    el({
                        value: a,
                        source: null,
                        stack: null
                    }),
                    t = im(e, t, n)
                } else if (Ue || gl(e, t, n, !1),
                l = (n & e.childLanes) !== 0,
                Ue || l) {
                    if (l = ue,
                    l !== null && (a = n & -n,
                    a = (a & 42) !== 0 ? 1 : hp(a),
                    a = (a & (l.suspendedLanes | n)) !== 0 ? 0 : a,
                    a !== 0 && a !== c.retryLane))
                        throw c.retryLane = a,
                        Ci(e, a),
                        Et(l, e, a),
                        ZS;
                    o.data === "$?" || ep(),
                    t = im(e, t, n)
                } else
                    o.data === "$?" ? (t.flags |= 192,
                    t.child = e.child,
                    t = null) : (e = c.treeContext,
                    ye = Ft(o.nextSibling),
                    tt = t,
                    I = !0,
                    rr = null,
                    cn = !1,
                    e !== null && (Ut[Ht++] = Rn,
                    Ut[Ht++] = wn,
                    Ut[Ht++] = ar,
                    Rn = e.id,
                    wn = e.overflow,
                    ar = t),
                    t = km(t, a.children),
                    t.flags |= 4096);
                return t
            }
            return r ? (sa(t),
            r = a.fallback,
            o = t.mode,
            c = e.child,
            s = c.sibling,
            a = jn(c, {
                mode: "hidden",
                children: a.children
            }),
            a.subtreeFlags = c.subtreeFlags & 65011712,
            s !== null ? r = jn(s, r) : (r = nr(r, o, n, null),
            r.flags |= 2),
            r.return = t,
            a.return = t,
            a.sibling = r,
            t.child = a,
            a = r,
            r = t.child,
            o = e.child.memoizedState,
            o === null ? o = am(n) : (c = o.cachePool,
            c !== null ? (s = Ce._currentValue,
            c = c.parent !== s ? {
                parent: s,
                pool: s
            } : c) : c = nS(),
            o = {
                baseLanes: o.baseLanes | n,
                cachePool: c
            }),
            r.memoizedState = o,
            r.childLanes = rm(e, l, n),
            t.memoizedState = nm,
            a) : (ca(t),
            n = e.child,
            e = n.sibling,
            n = jn(n, {
                mode: "visible",
                children: a.children
            }),
            n.return = t,
            n.sibling = null,
            e !== null && (l = t.deletions,
            l === null ? (t.deletions = [e],
            t.flags |= 16) : l.push(e)),
            t.child = n,
            t.memoizedState = null,
            n)
        }
        i(JS, "updateSuspenseComponent");
        function km(e, t) {
            return t = Rc({
                mode: "visible",
                children: t
            }, e.mode),
            t.return = e,
            e.child = t
        }
        i(km, "mountSuspensePrimaryChildren");
        function Rc(e, t) {
            return e = bt(22, e, null, t),
            e.lanes = 0,
            e.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null
            },
            e
        }
        i(Rc, "mountWorkInProgressOffscreenFiber");
        function im(e, t, n) {
            return Oi(t, e.child, null, n),
            e = km(t, t.pendingProps.children),
            e.flags |= 2,
            t.memoizedState = null,
            e
        }
        i(im, "retrySuspenseComponentWithoutHydrating");
        function K1(e, t, n) {
            e.lanes |= t;
            var a = e.alternate;
            a !== null && (a.lanes |= t),
            jm(e.return, t, n)
        }
        i(K1, "scheduleSuspenseWorkOnFiber");
        function um(e, t, n, a, r) {
            var u = e.memoizedState;
            u === null ? e.memoizedState = {
                isBackwards: t,
                rendering: null,
                renderingStartTime: 0,
                last: a,
                tail: n,
                tailMode: r
            } : (u.isBackwards = t,
            u.rendering = null,
            u.renderingStartTime = 0,
            u.last = a,
            u.tail = n,
            u.tailMode = r)
        }
        i(um, "initSuspenseListRenderState");
        function FS(e, t, n) {
            var a = t.pendingProps
              , r = a.revealOrder
              , u = a.tail;
            if (Ke(e, t, a.children, n),
            a = Ne.current,
            (a & 2) !== 0)
                a = a & 1 | 2,
                t.flags |= 128;
            else {
                if (e !== null && (e.flags & 128) !== 0)
                    e: for (e = t.child; e !== null; ) {
                        if (e.tag === 13)
                            e.memoizedState !== null && K1(e, n, t);
                        else if (e.tag === 19)
                            K1(e, n, t);
                        else if (e.child !== null) {
                            e.child.return = e,
                            e = e.child;
                            continue
                        }
                        if (e === t)
                            break e;
                        for (; e.sibling === null; ) {
                            if (e.return === null || e.return === t)
                                break e;
                            e = e.return
                        }
                        e.sibling.return = e.return,
                        e = e.sibling
                    }
                a &= 1
            }
            switch (pe(Ne, a),
            r) {
            case "forwards":
                for (n = t.child,
                r = null; n !== null; )
                    e = n.alternate,
                    e !== null && Dc(e) === null && (r = n),
                    n = n.sibling;
                n = r,
                n === null ? (r = t.child,
                t.child = null) : (r = n.sibling,
                n.sibling = null),
                um(t, !1, r, n, u);
                break;
            case "backwards":
                for (n = null,
                r = t.child,
                t.child = null; r !== null; ) {
                    if (e = r.alternate,
                    e !== null && Dc(e) === null) {
                        t.child = r;
                        break
                    }
                    e = r.sibling,
                    r.sibling = n,
                    n = r,
                    r = e
                }
                um(t, !0, n, null, u);
                break;
            case "together":
                um(t, !1, null, null, void 0);
                break;
            default:
                t.memoizedState = null
            }
            return t.child
        }
        i(FS, "updateSuspenseListComponent");
        function Pn(e, t, n) {
            if (e !== null && (t.dependencies = e.dependencies),
            Ma |= t.lanes,
            (n & t.childLanes) === 0)
                if (e !== null) {
                    if (gl(e, t, n, !1),
                    (n & t.childLanes) === 0)
                        return null
                } else
                    return null;
            if (e !== null && t.child !== e.child)
                throw Error(_(153));
            if (t.child !== null) {
                for (e = t.child,
                n = jn(e, e.pendingProps),
                t.child = n,
                n.return = t; e.sibling !== null; )
                    e = e.sibling,
                    n = n.sibling = jn(e, e.pendingProps),
                    n.return = t;
                n.sibling = null
            }
            return t.child
        }
        i(Pn, "bailoutOnAlreadyFinishedWork");
        function Xp(e, t) {
            return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies,
            !!(e !== null && Ec(e)))
        }
        i(Xp, "checkScheduledUpdateOrContext");
        function KR(e, t, n) {
            switch (t.tag) {
            case 3:
                hc(t, t.stateNode.containerInfo),
                oa(t, Ce, e.memoizedState.cache),
                yl();
                break;
            case 27:
            case 5:
                Em(t);
                break;
            case 4:
                hc(t, t.stateNode.containerInfo);
                break;
            case 10:
                oa(t, t.type, t.memoizedProps.value);
                break;
            case 13:
                var a = t.memoizedState;
                if (a !== null)
                    return a.dehydrated !== null ? (ca(t),
                    t.flags |= 128,
                    null) : (n & t.child.childLanes) !== 0 ? JS(e, t, n) : (ca(t),
                    e = Pn(e, t, n),
                    e !== null ? e.sibling : null);
                ca(t);
                break;
            case 19:
                var r = (e.flags & 128) !== 0;
                if (a = (n & t.childLanes) !== 0,
                a || (gl(e, t, n, !1),
                a = (n & t.childLanes) !== 0),
                r) {
                    if (a)
                        return FS(e, t, n);
                    t.flags |= 128
                }
                if (r = t.memoizedState,
                r !== null && (r.rendering = null,
                r.tail = null,
                r.lastEffect = null),
                pe(Ne, Ne.current),
                a)
                    break;
                return null;
            case 22:
            case 23:
                return t.lanes = 0,
                IS(e, t, n);
            case 24:
                oa(t, Ce, e.memoizedState.cache)
            }
            return Pn(e, t, n)
        }
        i(KR, "attemptEarlyBailoutIfNoScheduledUpdate");
        function $S(e, t, n) {
            if (e !== null)
                if (e.memoizedProps !== t.pendingProps)
                    Ue = !0;
                else {
                    if (!Xp(e, n) && (t.flags & 128) === 0)
                        return Ue = !1,
                        KR(e, t, n);
                    Ue = (e.flags & 131072) !== 0
                }
            else
                Ue = !1,
                I && (t.flags & 1048576) !== 0 && eS(t, Oc, t.index);
            switch (t.lanes = 0,
            t.tag) {
            case 16:
                e: {
                    e = t.pendingProps;
                    var a = t.elementType
                      , r = a._init;
                    if (a = r(a._payload),
                    t.type = a,
                    typeof a == "function")
                        Mp(a) ? (e = fr(a, e),
                        t.tag = 1,
                        t = B1(null, t, a, e, n)) : (t.tag = 0,
                        t = Zm(null, t, a, e, n));
                    else {
                        if (a != null) {
                            if (r = a.$$typeof,
                            r === dp) {
                                t.tag = 11,
                                t = z1(null, t, a, e, n);
                                break e
                            } else if (r === mp) {
                                t.tag = 14,
                                t = j1(null, t, a, e, n);
                                break e
                            }
                        }
                        throw t = _m(a) || a,
                        Error(_(306, t, ""))
                    }
                }
                return t;
            case 0:
                return Zm(e, t, t.type, t.pendingProps, n);
            case 1:
                return a = t.type,
                r = fr(a, t.pendingProps),
                B1(e, t, a, r, n);
            case 3:
                e: {
                    if (hc(t, t.stateNode.containerInfo),
                    e === null)
                        throw Error(_(387));
                    a = t.pendingProps;
                    var u = t.memoizedState;
                    r = u.element,
                    Pm(e, t),
                    Vu(t, a, null, n);
                    var l = t.memoizedState;
                    if (a = l.cache,
                    oa(t, Ce, a),
                    a !== u.cache && Um(t, [Ce], n, !0),
                    Gu(),
                    a = l.element,
                    u.isDehydrated)
                        if (u = {
                            element: a,
                            isDehydrated: !1,
                            cache: l.cache
                        },
                        t.updateQueue.baseState = u,
                        t.memoizedState = u,
                        t.flags & 256) {
                            t = P1(e, t, a, n);
                            break e
                        } else if (a !== r) {
                            r = Pt(Error(_(424)), t),
                            el(r),
                            t = P1(e, t, a, n);
                            break e
                        } else {
                            switch (e = t.stateNode.containerInfo,
                            e.nodeType) {
                            case 9:
                                e = e.body;
                                break;
                            default:
                                e = e.nodeName === "HTML" ? e.ownerDocument.body : e
                            }
                            for (ye = Ft(e.firstChild),
                            tt = t,
                            I = !0,
                            rr = null,
                            cn = !0,
                            n = KS(t, null, a, n),
                            t.child = n; n; )
                                n.flags = n.flags & -3 | 4096,
                                n = n.sibling
                        }
                    else {
                        if (yl(),
                        a === r) {
                            t = Pn(e, t, n);
                            break e
                        }
                        Ke(e, t, a, n)
                    }
                    t = t.child
                }
                return t;
            case 26:
                return cc(e, t),
                e === null ? (n = ib(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : I || (n = t.type,
                e = t.pendingProps,
                a = Bc(ya.current).createElement(n),
                a[Ze] = t,
                a[ct] = e,
                Ge(a, n, e),
                je(a),
                t.stateNode = a) : t.memoizedState = ib(t.type, e.memoizedProps, t.pendingProps, e.memoizedState),
                null;
            case 27:
                return Em(t),
                e === null && I && (a = t.stateNode = B_(t.type, t.pendingProps, ya.current),
                tt = t,
                cn = !0,
                r = ye,
                Da(t.type) ? (op = r,
                ye = Ft(a.firstChild)) : ye = r),
                Ke(e, t, t.pendingProps.children, n),
                cc(e, t),
                e === null && (t.flags |= 4194304),
                t.child;
            case 5:
                return e === null && I && ((r = a = ye) && (a = dw(a, t.type, t.pendingProps, cn),
                a !== null ? (t.stateNode = a,
                tt = t,
                ye = Ft(a.firstChild),
                cn = !1,
                r = !0) : r = !1),
                r || or(t)),
                Em(t),
                r = t.type,
                u = t.pendingProps,
                l = e !== null ? e.memoizedProps : null,
                a = u.children,
                ip(r, u) ? a = null : l !== null && ip(r, l) && (t.flags |= 32),
                t.memoizedState !== null && (r = zp(e, t, wR, null, null, n),
                ul._currentValue = r),
                cc(e, t),
                Ke(e, t, a, n),
                t.child;
            case 6:
                return e === null && I && ((e = n = ye) && (n = mw(n, t.pendingProps, cn),
                n !== null ? (t.stateNode = n,
                tt = t,
                ye = null,
                e = !0) : e = !1),
                e || or(t)),
                null;
            case 13:
                return JS(e, t, n);
            case 4:
                return hc(t, t.stateNode.containerInfo),
                a = t.pendingProps,
                e === null ? t.child = Oi(t, null, a, n) : Ke(e, t, a, n),
                t.child;
            case 11:
                return z1(e, t, t.type, t.pendingProps, n);
            case 7:
                return Ke(e, t, t.pendingProps, n),
                t.child;
            case 8:
                return Ke(e, t, t.pendingProps.children, n),
                t.child;
            case 12:
                return Ke(e, t, t.pendingProps.children, n),
                t.child;
            case 10:
                return a = t.pendingProps,
                oa(t, t.type, a.value),
                Ke(e, t, a.children, n),
                t.child;
            case 9:
                return r = t.type._context,
                a = t.pendingProps.children,
                cr(t),
                r = ke(r),
                a = a(r),
                t.flags |= 1,
                Ke(e, t, a, n),
                t.child;
            case 14:
                return j1(e, t, t.type, t.pendingProps, n);
            case 15:
                return kS(e, t, t.type, t.pendingProps, n);
            case 19:
                return FS(e, t, n);
            case 31:
                return a = t.pendingProps,
                n = t.mode,
                a = {
                    mode: a.mode,
                    children: a.children
                },
                e === null ? (n = Rc(a, n),
                n.ref = t.ref,
                t.child = n,
                n.return = t,
                t = n) : (n = jn(e.child, a),
                n.ref = t.ref,
                t.child = n,
                n.return = t,
                t = n),
                t;
            case 22:
                return IS(e, t, n);
            case 24:
                return cr(t),
                a = ke(Ce),
                e === null ? (r = Np(),
                r === null && (r = ue,
                u = Cp(),
                r.pooledCache = u,
                u.refCount++,
                u !== null && (r.pooledCacheLanes |= n),
                r = u),
                t.memoizedState = {
                    parent: a,
                    cache: r
                },
                Rp(t),
                oa(t, Ce, r)) : ((e.lanes & n) !== 0 && (Pm(e, t),
                Vu(t, null, null, n),
                Gu()),
                r = e.memoizedState,
                u = t.memoizedState,
                r.parent !== a ? (r = {
                    parent: a,
                    cache: a
                },
                t.memoizedState = r,
                t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = r),
                oa(t, Ce, a)) : (a = u.cache,
                oa(t, Ce, a),
                a !== r.cache && Um(t, [Ce], n, !0))),
                Ke(e, t, t.pendingProps.children, n),
                t.child;
            case 29:
                throw t.pendingProps
            }
            throw Error(_(156, t.tag))
        }
        i($S, "beginWork");
        function xn(e) {
            e.flags |= 4
        }
        i(xn, "markUpdate");
        function L1(e, t) {
            if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
                e.flags &= -16777217;
            else if (e.flags |= 16777216,
            !L_(t)) {
                if (t = Lt.current,
                t !== null && ((Y & 4194048) === Y ? mn !== null : (Y & 62914560) !== Y && (Y & 536870912) === 0 || t !== mn))
                    throw Ku = Bm,
                    aS;
                e.flags |= 8192
            }
        }
        i(L1, "preloadResourceAndSuspendIfNeeded");
        function Io(e, t) {
            t !== null && (e.flags |= 4),
            e.flags & 16384 && (t = e.tag !== 22 ? Tb() : 536870912,
            e.lanes |= t,
            Ei |= t)
        }
        i(Io, "scheduleRetryEffect");
        function Du(e, t) {
            if (!I)
                switch (e.tailMode) {
                case "hidden":
                    t = e.tail;
                    for (var n = null; t !== null; )
                        t.alternate !== null && (n = t),
                        t = t.sibling;
                    n === null ? e.tail = null : n.sibling = null;
                    break;
                case "collapsed":
                    n = e.tail;
                    for (var a = null; n !== null; )
                        n.alternate !== null && (a = n),
                        n = n.sibling;
                    a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null
                }
        }
        i(Du, "cutOffTailIfNeeded");
        function he(e) {
            var t = e.alternate !== null && e.alternate.child === e.child
              , n = 0
              , a = 0;
            if (t)
                for (var r = e.child; r !== null; )
                    n |= r.lanes | r.childLanes,
                    a |= r.subtreeFlags & 65011712,
                    a |= r.flags & 65011712,
                    r.return = e,
                    r = r.sibling;
            else
                for (r = e.child; r !== null; )
                    n |= r.lanes | r.childLanes,
                    a |= r.subtreeFlags,
                    a |= r.flags,
                    r.return = e,
                    r = r.sibling;
            return e.subtreeFlags |= a,
            e.childLanes = n,
            t
        }
        i(he, "bubbleProperties");
        function LR(e, t, n) {
            var a = t.pendingProps;
            switch (Dp(t),
            t.tag) {
            case 31:
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
                return he(t),
                null;
            case 1:
                return he(t),
                null;
            case 3:
                return n = t.stateNode,
                a = null,
                e !== null && (a = e.memoizedState.cache),
                t.memoizedState.cache !== a && (t.flags |= 2048),
                Un(Ce),
                yi(),
                n.pendingContext && (n.context = n.pendingContext,
                n.pendingContext = null),
                (e === null || e.child === null) && (Mu(t) ? xn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024,
                g1())),
                he(t),
                null;
            case 26:
                return n = t.memoizedState,
                e === null ? (xn(t),
                n !== null ? (he(t),
                L1(t, n)) : (he(t),
                t.flags &= -16777217)) : n ? n !== e.memoizedState ? (xn(t),
                he(t),
                L1(t, n)) : (he(t),
                t.flags &= -16777217) : (e.memoizedProps !== a && xn(t),
                he(t),
                t.flags &= -16777217),
                null;
            case 27:
                yc(t),
                n = ya.current;
                var r = t.type;
                if (e !== null && t.stateNode != null)
                    e.memoizedProps !== a && xn(t);
                else {
                    if (!a) {
                        if (t.stateNode === null)
                            throw Error(_(166));
                        return he(t),
                        null
                    }
                    e = fn.current,
                    Mu(t) ? h1(t, e) : (e = B_(r, a, n),
                    t.stateNode = e,
                    xn(t))
                }
                return he(t),
                null;
            case 5:
                if (yc(t),
                n = t.type,
                e !== null && t.stateNode != null)
                    e.memoizedProps !== a && xn(t);
                else {
                    if (!a) {
                        if (t.stateNode === null)
                            throw Error(_(166));
                        return he(t),
                        null
                    }
                    if (e = fn.current,
                    Mu(t))
                        h1(t, e);
                    else {
                        switch (r = Bc(ya.current),
                        e) {
                        case 1:
                            e = r.createElementNS("http://www.w3.org/2000/svg", n);
                            break;
                        case 2:
                            e = r.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                            break;
                        default:
                            switch (n) {
                            case "svg":
                                e = r.createElementNS("http://www.w3.org/2000/svg", n);
                                break;
                            case "math":
                                e = r.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                                break;
                            case "script":
                                e = r.createElement("div"),
                                e.innerHTML = "<script><\/script>",
                                e = e.removeChild(e.firstChild);
                                break;
                            case "select":
                                e = typeof a.is == "string" ? r.createElement("select", {
                                    is: a.is
                                }) : r.createElement("select"),
                                a.multiple ? e.multiple = !0 : a.size && (e.size = a.size);
                                break;
                            default:
                                e = typeof a.is == "string" ? r.createElement(n, {
                                    is: a.is
                                }) : r.createElement(n)
                            }
                        }
                        e[Ze] = t,
                        e[ct] = a;
                        e: for (r = t.child; r !== null; ) {
                            if (r.tag === 5 || r.tag === 6)
                                e.appendChild(r.stateNode);
                            else if (r.tag !== 4 && r.tag !== 27 && r.child !== null) {
                                r.child.return = r,
                                r = r.child;
                                continue
                            }
                            if (r === t)
                                break e;
                            for (; r.sibling === null; ) {
                                if (r.return === null || r.return === t)
                                    break e;
                                r = r.return
                            }
                            r.sibling.return = r.return,
                            r = r.sibling
                        }
                        t.stateNode = e;
                        e: switch (Ge(e, n, a),
                        n) {
                        case "button":
                        case "input":
                        case "select":
                        case "textarea":
                            e = !!a.autoFocus;
                            break e;
                        case "img":
                            e = !0;
                            break e;
                        default:
                            e = !1
                        }
                        e && xn(t)
                    }
                }
                return he(t),
                t.flags &= -16777217,
                null;
            case 6:
                if (e && t.stateNode != null)
                    e.memoizedProps !== a && xn(t);
                else {
                    if (typeof a != "string" && t.stateNode === null)
                        throw Error(_(166));
                    if (e = ya.current,
                    Mu(t)) {
                        if (e = t.stateNode,
                        n = t.memoizedProps,
                        a = null,
                        r = tt,
                        r !== null)
                            switch (r.tag) {
                            case 27:
                            case 5:
                                a = r.memoizedProps
                            }
                        e[Ze] = t,
                        e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || j_(e.nodeValue, n)),
                        e || or(t)
                    } else
                        e = Bc(e).createTextNode(a),
                        e[Ze] = t,
                        t.stateNode = e
                }
                return he(t),
                null;
            case 13:
                if (a = t.memoizedState,
                e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                    if (r = Mu(t),
                    a !== null && a.dehydrated !== null) {
                        if (e === null) {
                            if (!r)
                                throw Error(_(318));
                            if (r = t.memoizedState,
                            r = r !== null ? r.dehydrated : null,
                            !r)
                                throw Error(_(317));
                            r[Ze] = t
                        } else
                            yl(),
                            (t.flags & 128) === 0 && (t.memoizedState = null),
                            t.flags |= 4;
                        he(t),
                        r = !1
                    } else
                        r = g1(),
                        e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r),
                        r = !0;
                    if (!r)
                        return t.flags & 256 ? (zn(t),
                        t) : (zn(t),
                        null)
                }
                if (zn(t),
                (t.flags & 128) !== 0)
                    return t.lanes = n,
                    t;
                if (n = a !== null,
                e = e !== null && e.memoizedState !== null,
                n) {
                    a = t.child,
                    r = null,
                    a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (r = a.alternate.memoizedState.cachePool.pool);
                    var u = null;
                    a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool),
                    u !== r && (a.flags |= 2048)
                }
                return n !== e && n && (t.child.flags |= 8192),
                Io(t, t.updateQueue),
                he(t),
                null;
            case 4:
                return yi(),
                e === null && Wp(t.stateNode.containerInfo),
                he(t),
                null;
            case 10:
                return Un(t.type),
                he(t),
                null;
            case 19:
                if (He(Ne),
                r = t.memoizedState,
                r === null)
                    return he(t),
                    null;
                if (a = (t.flags & 128) !== 0,
                u = r.rendering,
                u === null)
                    if (a)
                        Du(r, !1);
                    else {
                        if (ge !== 0 || e !== null && (e.flags & 128) !== 0)
                            for (e = t.child; e !== null; ) {
                                if (u = Dc(e),
                                u !== null) {
                                    for (t.flags |= 128,
                                    Du(r, !1),
                                    e = u.updateQueue,
                                    t.updateQueue = e,
                                    Io(t, e),
                                    t.subtreeFlags = 0,
                                    e = n,
                                    n = t.child; n !== null; )
                                        Wb(n, e),
                                        n = n.sibling;
                                    return pe(Ne, Ne.current & 1 | 2),
                                    t.child
                                }
                                e = e.sibling
                            }
                        r.tail !== null && dn() > qc && (t.flags |= 128,
                        a = !0,
                        Du(r, !1),
                        t.lanes = 4194304)
                    }
                else {
                    if (!a)
                        if (e = Dc(u),
                        e !== null) {
                            if (t.flags |= 128,
                            a = !0,
                            e = e.updateQueue,
                            t.updateQueue = e,
                            Io(t, e),
                            Du(r, !0),
                            r.tail === null && r.tailMode === "hidden" && !u.alternate && !I)
                                return he(t),
                                null
                        } else
                            2 * dn() - r.renderingStartTime > qc && n !== 536870912 && (t.flags |= 128,
                            a = !0,
                            Du(r, !1),
                            t.lanes = 4194304);
                    r.isBackwards ? (u.sibling = t.child,
                    t.child = u) : (e = r.last,
                    e !== null ? e.sibling = u : t.child = u,
                    r.last = u)
                }
                return r.tail !== null ? (t = r.tail,
                r.rendering = t,
                r.tail = t.sibling,
                r.renderingStartTime = dn(),
                t.sibling = null,
                e = Ne.current,
                pe(Ne, a ? e & 1 | 2 : e & 1),
                t) : (he(t),
                null);
            case 22:
            case 23:
                return zn(t),
                wp(),
                a = t.memoizedState !== null,
                e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192),
                a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (he(t),
                t.subtreeFlags & 6 && (t.flags |= 8192)) : he(t),
                n = t.updateQueue,
                n !== null && Io(t, n.retryQueue),
                n = null,
                e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool),
                a = null,
                t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool),
                a !== n && (t.flags |= 2048),
                e !== null && He(ir),
                null;
            case 24:
                return n = null,
                e !== null && (n = e.memoizedState.cache),
                t.memoizedState.cache !== n && (t.flags |= 2048),
                Un(Ce),
                he(t),
                null;
            case 25:
                return null;
            case 30:
                return null
            }
            throw Error(_(156, t.tag))
        }
        i(LR, "completeWork");
        function GR(e, t) {
            switch (Dp(t),
            t.tag) {
            case 1:
                return e = t.flags,
                e & 65536 ? (t.flags = e & -65537 | 128,
                t) : null;
            case 3:
                return Un(Ce),
                yi(),
                e = t.flags,
                (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128,
                t) : null;
            case 26:
            case 27:
            case 5:
                return yc(t),
                null;
            case 13:
                if (zn(t),
                e = t.memoizedState,
                e !== null && e.dehydrated !== null) {
                    if (t.alternate === null)
                        throw Error(_(340));
                    yl()
                }
                return e = t.flags,
                e & 65536 ? (t.flags = e & -65537 | 128,
                t) : null;
            case 19:
                return He(Ne),
                null;
            case 4:
                return yi(),
                null;
            case 10:
                return Un(t.type),
                null;
            case 22:
            case 23:
                return zn(t),
                wp(),
                e !== null && He(ir),
                e = t.flags,
                e & 65536 ? (t.flags = e & -65537 | 128,
                t) : null;
            case 24:
                return Un(Ce),
                null;
            case 25:
                return null;
            default:
                return null
            }
        }
        i(GR, "unwindWork");
        function WS(e, t) {
            switch (Dp(t),
            t.tag) {
            case 3:
                Un(Ce),
                yi();
                break;
            case 26:
            case 27:
            case 5:
                yc(t);
                break;
            case 4:
                yi();
                break;
            case 13:
                zn(t);
                break;
            case 19:
                He(Ne);
                break;
            case 10:
                Un(t.type);
                break;
            case 22:
            case 23:
                zn(t),
                wp(),
                e !== null && He(ir);
                break;
            case 24:
                Un(Ce)
            }
        }
        i(WS, "unwindInterruptedWork");
        function Ol(e, t) {
            try {
                var n = t.updateQueue
                  , a = n !== null ? n.lastEffect : null;
                if (a !== null) {
                    var r = a.next;
                    n = r;
                    do {
                        if ((n.tag & e) === e) {
                            a = void 0;
                            var u = n.create
                              , l = n.inst;
                            a = u(),
                            l.destroy = a
                        }
                        n = n.next
                    } while (n !== r)
                }
            } catch (o) {
                re(t, t.return, o)
            }
        }
        i(Ol, "commitHookEffectListMount");
        function Aa(e, t, n) {
            try {
                var a = t.updateQueue
                  , r = a !== null ? a.lastEffect : null;
                if (r !== null) {
                    var u = r.next;
                    a = u;
                    do {
                        if ((a.tag & e) === e) {
                            var l = a.inst
                              , o = l.destroy;
                            if (o !== void 0) {
                                l.destroy = void 0,
                                r = t;
                                var c = n
                                  , s = o;
                                try {
                                    s()
                                } catch (y) {
                                    re(r, c, y)
                                }
                            }
                        }
                        a = a.next
                    } while (a !== u)
                }
            } catch (y) {
                re(t, t.return, y)
            }
        }
        i(Aa, "commitHookEffectListUnmount");
        function e_(e) {
            var t = e.updateQueue;
            if (t !== null) {
                var n = e.stateNode;
                try {
                    uS(t, n)
                } catch (a) {
                    re(e, e.return, a)
                }
            }
        }
        i(e_, "commitClassCallbacks");
        function t_(e, t, n) {
            n.props = fr(e.type, e.memoizedProps),
            n.state = e.memoizedState;
            try {
                n.componentWillUnmount()
            } catch (a) {
                re(e, t, a)
            }
        }
        i(t_, "safelyCallComponentWillUnmount");
        function Xu(e, t) {
            try {
                var n = e.ref;
                if (n !== null) {
                    switch (e.tag) {
                    case 26:
                    case 27:
                    case 5:
                        var a = e.stateNode;
                        break;
                    case 30:
                        a = e.stateNode;
                        break;
                    default:
                        a = e.stateNode
                    }
                    typeof n == "function" ? e.refCleanup = n(a) : n.current = a
                }
            } catch (r) {
                re(e, t, r)
            }
        }
        i(Xu, "safelyAttachRef");
        function sn(e, t) {
            var n = e.ref
              , a = e.refCleanup;
            if (n !== null)
                if (typeof a == "function")
                    try {
                        a()
                    } catch (r) {
                        re(e, t, r)
                    } finally {
                        e.refCleanup = null,
                        e = e.alternate,
                        e != null && (e.refCleanup = null)
                    }
                else if (typeof n == "function")
                    try {
                        n(null)
                    } catch (r) {
                        re(e, t, r)
                    }
                else
                    n.current = null
        }
        i(sn, "safelyDetachRef");
        function n_(e) {
            var t = e.type
              , n = e.memoizedProps
              , a = e.stateNode;
            try {
                e: switch (t) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                    n.autoFocus && a.focus();
                    break e;
                case "img":
                    n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet)
                }
            } catch (r) {
                re(e, e.return, r)
            }
        }
        i(n_, "commitHostMount");
        function lm(e, t, n) {
            try {
                var a = e.stateNode;
                lw(a, e.type, n, t),
                a[ct] = t
            } catch (r) {
                re(e, e.return, r)
            }
        }
        i(lm, "commitHostUpdate");
        function a_(e) {
            return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Da(e.type) || e.tag === 4
        }
        i(a_, "isHostParent");
        function om(e) {
            e: for (; ; ) {
                for (; e.sibling === null; ) {
                    if (e.return === null || a_(e.return))
                        return null;
                    e = e.return
                }
                for (e.sibling.return = e.return,
                e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
                    if (e.tag === 27 && Da(e.type) || e.flags & 2 || e.child === null || e.tag === 4)
                        continue e;
                    e.child.return = e,
                    e = e.child
                }
                if (!(e.flags & 2))
                    return e.stateNode
            }
        }
        i(om, "getHostSibling");
        function Im(e, t, n) {
            var a = e.tag;
            if (a === 5 || a === 6)
                e = e.stateNode,
                t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n,
                t.appendChild(e),
                n = n._reactRootContainer,
                n != null || t.onclick !== null || (t.onclick = as));
            else if (a !== 4 && (a === 27 && Da(e.type) && (n = e.stateNode,
            t = null),
            e = e.child,
            e !== null))
                for (Im(e, t, n),
                e = e.sibling; e !== null; )
                    Im(e, t, n),
                    e = e.sibling
        }
        i(Im, "insertOrAppendPlacementNodeIntoContainer");
        function wc(e, t, n) {
            var a = e.tag;
            if (a === 5 || a === 6)
                e = e.stateNode,
                t ? n.insertBefore(e, t) : n.appendChild(e);
            else if (a !== 4 && (a === 27 && Da(e.type) && (n = e.stateNode),
            e = e.child,
            e !== null))
                for (wc(e, t, n),
                e = e.sibling; e !== null; )
                    wc(e, t, n),
                    e = e.sibling
        }
        i(wc, "insertOrAppendPlacementNode");
        function r_(e) {
            var t = e.stateNode
              , n = e.memoizedProps;
            try {
                for (var a = e.type, r = t.attributes; r.length; )
                    t.removeAttributeNode(r[0]);
                Ge(t, a, n),
                t[Ze] = e,
                t[ct] = n
            } catch (u) {
                re(e, e.return, u)
            }
        }
        i(r_, "commitHostSingletonAcquisition");
        var Cn = !1
          , _e = !1
          , cm = !1
          , G1 = typeof WeakSet == "function" ? WeakSet : Set
          , ze = null;
        function VR(e, t) {
            if (e = e.containerInfo,
            ap = Gc,
            e = Xb(e),
            Ep(e)) {
                if ("selectionStart"in e)
                    var n = {
                        start: e.selectionStart,
                        end: e.selectionEnd
                    };
                else
                    e: {
                        n = (n = e.ownerDocument) && n.defaultView || window;
                        var a = n.getSelection && n.getSelection();
                        if (a && a.rangeCount !== 0) {
                            n = a.anchorNode;
                            var r = a.anchorOffset
                              , u = a.focusNode;
                            a = a.focusOffset;
                            try {
                                n.nodeType,
                                u.nodeType
                            } catch {
                                n = null;
                                break e
                            }
                            var l = 0
                              , o = -1
                              , c = -1
                              , s = 0
                              , y = 0
                              , m = e
                              , d = null;
                            t: for (; ; ) {
                                for (var g; m !== n || r !== 0 && m.nodeType !== 3 || (o = l + r),
                                m !== u || a !== 0 && m.nodeType !== 3 || (c = l + a),
                                m.nodeType === 3 && (l += m.nodeValue.length),
                                (g = m.firstChild) !== null; )
                                    d = m,
                                    m = g;
                                for (; ; ) {
                                    if (m === e)
                                        break t;
                                    if (d === n && ++s === r && (o = l),
                                    d === u && ++y === a && (c = l),
                                    (g = m.nextSibling) !== null)
                                        break;
                                    m = d,
                                    d = m.parentNode
                                }
                                m = g
                            }
                            n = o === -1 || c === -1 ? null : {
                                start: o,
                                end: c
                            }
                        } else
                            n = null
                    }
                n = n || {
                    start: 0,
                    end: 0
                }
            } else
                n = null;
            for (rp = {
                focusedElem: e,
                selectionRange: n
            },
            Gc = !1,
            ze = t; ze !== null; )
                if (t = ze,
                e = t.child,
                (t.subtreeFlags & 1024) !== 0 && e !== null)
                    e.return = t,
                    ze = e;
                else
                    for (; ze !== null; ) {
                        switch (t = ze,
                        u = t.alternate,
                        e = t.flags,
                        t.tag) {
                        case 0:
                            break;
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if ((e & 1024) !== 0 && u !== null) {
                                e = void 0,
                                n = t,
                                r = u.memoizedProps,
                                u = u.memoizedState,
                                a = n.stateNode;
                                try {
                                    var T = fr(n.type, r, n.elementType === n.type);
                                    e = a.getSnapshotBeforeUpdate(T, u),
                                    a.__reactInternalSnapshotBeforeUpdate = e
                                } catch (A) {
                                    re(n, n.return, A)
                                }
                            }
                            break;
                        case 3:
                            if ((e & 1024) !== 0) {
                                if (e = t.stateNode.containerInfo,
                                n = e.nodeType,
                                n === 9)
                                    up(e);
                                else if (n === 1)
                                    switch (e.nodeName) {
                                    case "HEAD":
                                    case "HTML":
                                    case "BODY":
                                        up(e);
                                        break;
                                    default:
                                        e.textContent = ""
                                    }
                            }
                            break;
                        case 5:
                        case 26:
                        case 27:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            if ((e & 1024) !== 0)
                                throw Error(_(163))
                        }
                        if (e = t.sibling,
                        e !== null) {
                            e.return = t.return,
                            ze = e;
                            break
                        }
                        ze = t.return
                    }
        }
        i(VR, "commitBeforeMutationEffects");
        function i_(e, t, n) {
            var a = n.flags;
            switch (n.tag) {
            case 0:
            case 11:
            case 15:
                ra(e, n),
                a & 4 && Ol(5, n);
                break;
            case 1:
                if (ra(e, n),
                a & 4)
                    if (e = n.stateNode,
                    t === null)
                        try {
                            e.componentDidMount()
                        } catch (l) {
                            re(n, n.return, l)
                        }
                    else {
                        var r = fr(n.type, t.memoizedProps);
                        t = t.memoizedState;
                        try {
                            e.componentDidUpdate(r, t, e.__reactInternalSnapshotBeforeUpdate)
                        } catch (l) {
                            re(n, n.return, l)
                        }
                    }
                a & 64 && e_(n),
                a & 512 && Xu(n, n.return);
                break;
            case 3:
                if (ra(e, n),
                a & 64 && (e = n.updateQueue,
                e !== null)) {
                    if (t = null,
                    n.child !== null)
                        switch (n.child.tag) {
                        case 27:
                        case 5:
                            t = n.child.stateNode;
                            break;
                        case 1:
                            t = n.child.stateNode
                        }
                    try {
                        uS(e, t)
                    } catch (l) {
                        re(n, n.return, l)
                    }
                }
                break;
            case 27:
                t === null && a & 4 && r_(n);
            case 26:
            case 5:
                ra(e, n),
                t === null && a & 4 && n_(n),
                a & 512 && Xu(n, n.return);
                break;
            case 12:
                ra(e, n);
                break;
            case 13:
                ra(e, n),
                a & 4 && o_(e, n),
                a & 64 && (e = n.memoizedState,
                e !== null && (e = e.dehydrated,
                e !== null && (n = $R.bind(null, n),
                pw(e, n))));
                break;
            case 22:
                if (a = n.memoizedState !== null || Cn,
                !a) {
                    t = t !== null && t.memoizedState !== null || _e,
                    r = Cn;
                    var u = _e;
                    Cn = a,
                    (_e = t) && !u ? ia(e, n, (n.subtreeFlags & 8772) !== 0) : ra(e, n),
                    Cn = r,
                    _e = u
                }
                break;
            case 30:
                break;
            default:
                ra(e, n)
            }
        }
        i(i_, "commitLayoutEffectOnFiber");
        function u_(e) {
            var t = e.alternate;
            t !== null && (e.alternate = null,
            u_(t)),
            e.child = null,
            e.deletions = null,
            e.sibling = null,
            e.tag === 5 && (t = e.stateNode,
            t !== null && gp(t)),
            e.stateNode = null,
            e.return = null,
            e.dependencies = null,
            e.memoizedProps = null,
            e.memoizedState = null,
            e.pendingProps = null,
            e.stateNode = null,
            e.updateQueue = null
        }
        i(u_, "detachFiberAfterEffects");
        var me = null
          , lt = !1;
        function Dn(e, t, n) {
            for (n = n.child; n !== null; )
                l_(e, t, n),
                n = n.sibling
        }
        i(Dn, "recursivelyTraverseDeletionEffects");
        function l_(e, t, n) {
            if (St && typeof St.onCommitFiberUnmount == "function")
                try {
                    St.onCommitFiberUnmount(fl, n)
                } catch {}
            switch (n.tag) {
            case 26:
                _e || sn(n, t),
                Dn(e, t, n),
                n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode,
                n.parentNode.removeChild(n));
                break;
            case 27:
                _e || sn(n, t);
                var a = me
                  , r = lt;
                Da(n.type) && (me = n.stateNode,
                lt = !1),
                Dn(e, t, n),
                Iu(n.stateNode),
                me = a,
                lt = r;
                break;
            case 5:
                _e || sn(n, t);
            case 6:
                if (a = me,
                r = lt,
                me = null,
                Dn(e, t, n),
                me = a,
                lt = r,
                me !== null)
                    if (lt)
                        try {
                            (me.nodeType === 9 ? me.body : me.nodeName === "HTML" ? me.ownerDocument.body : me).removeChild(n.stateNode)
                        } catch (u) {
                            re(n, t, u)
                        }
                    else
                        try {
                            me.removeChild(n.stateNode)
                        } catch (u) {
                            re(n, t, u)
                        }
                break;
            case 18:
                me !== null && (lt ? (e = me,
                nb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode),
                cl(e)) : nb(me, n.stateNode));
                break;
            case 4:
                a = me,
                r = lt,
                me = n.stateNode.containerInfo,
                lt = !0,
                Dn(e, t, n),
                me = a,
                lt = r;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                _e || Aa(2, n, t),
                _e || Aa(4, n, t),
                Dn(e, t, n);
                break;
            case 1:
                _e || (sn(n, t),
                a = n.stateNode,
                typeof a.componentWillUnmount == "function" && t_(n, t, a)),
                Dn(e, t, n);
                break;
            case 21:
                Dn(e, t, n);
                break;
            case 22:
                _e = (a = _e) || n.memoizedState !== null,
                Dn(e, t, n),
                _e = a;
                break;
            default:
                Dn(e, t, n)
            }
        }
        i(l_, "commitDeletionEffectsOnFiber");
        function o_(e, t) {
            if (t.memoizedState === null && (e = t.alternate,
            e !== null && (e = e.memoizedState,
            e !== null && (e = e.dehydrated,
            e !== null))))
                try {
                    cl(e)
                } catch (n) {
                    re(t, t.return, n)
                }
        }
        i(o_, "commitSuspenseHydrationCallbacks");
        function YR(e) {
            switch (e.tag) {
            case 13:
            case 19:
                var t = e.stateNode;
                return t === null && (t = e.stateNode = new G1),
                t;
            case 22:
                return e = e.stateNode,
                t = e._retryCache,
                t === null && (t = e._retryCache = new G1),
                t;
            default:
                throw Error(_(435, e.tag))
            }
        }
        i(YR, "getRetryCache");
        function sm(e, t) {
            var n = YR(e);
            t.forEach(function(a) {
                var r = WR.bind(null, e, a);
                n.has(a) || (n.add(a),
                a.then(r, r))
            })
        }
        i(sm, "attachSuspenseRetryListeners");
        function yt(e, t) {
            var n = t.deletions;
            if (n !== null)
                for (var a = 0; a < n.length; a++) {
                    var r = n[a]
                      , u = e
                      , l = t
                      , o = l;
                    e: for (; o !== null; ) {
                        switch (o.tag) {
                        case 27:
                            if (Da(o.type)) {
                                me = o.stateNode,
                                lt = !1;
                                break e
                            }
                            break;
                        case 5:
                            me = o.stateNode,
                            lt = !1;
                            break e;
                        case 3:
                        case 4:
                            me = o.stateNode.containerInfo,
                            lt = !0;
                            break e
                        }
                        o = o.return
                    }
                    if (me === null)
                        throw Error(_(160));
                    l_(u, l, r),
                    me = null,
                    lt = !1,
                    u = r.alternate,
                    u !== null && (u.return = null),
                    r.return = null
                }
            if (t.subtreeFlags & 13878)
                for (t = t.child; t !== null; )
                    c_(t, e),
                    t = t.sibling
        }
        i(yt, "recursivelyTraverseMutationEffects");
        var Jt = null;
        function c_(e, t) {
            var n = e.alternate
              , a = e.flags;
            switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                yt(t, e),
                gt(e),
                a & 4 && (Aa(3, e, e.return),
                Ol(3, e),
                Aa(5, e, e.return));
                break;
            case 1:
                yt(t, e),
                gt(e),
                a & 512 && (_e || n === null || sn(n, n.return)),
                a & 64 && Cn && (e = e.updateQueue,
                e !== null && (a = e.callbacks,
                a !== null && (n = e.shared.hiddenCallbacks,
                e.shared.hiddenCallbacks = n === null ? a : n.concat(a))));
                break;
            case 26:
                var r = Jt;
                if (yt(t, e),
                gt(e),
                a & 512 && (_e || n === null || sn(n, n.return)),
                a & 4) {
                    var u = n !== null ? n.memoizedState : null;
                    if (a = e.memoizedState,
                    n === null)
                        if (a === null)
                            if (e.stateNode === null) {
                                e: {
                                    a = e.type,
                                    n = e.memoizedProps,
                                    r = r.ownerDocument || r;
                                    t: switch (a) {
                                    case "title":
                                        u = r.getElementsByTagName("title")[0],
                                        (!u || u[pl] || u[Ze] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = r.createElement(a),
                                        r.head.insertBefore(u, r.querySelector("head > title"))),
                                        Ge(u, a, n),
                                        u[Ze] = e,
                                        je(u),
                                        a = u;
                                        break e;
                                    case "link":
                                        var l = lb("link", "href", r).get(a + (n.href || ""));
                                        if (l) {
                                            for (var o = 0; o < l.length; o++)
                                                if (u = l[o],
                                                u.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && u.getAttribute("rel") === (n.rel == null ? null : n.rel) && u.getAttribute("title") === (n.title == null ? null : n.title) && u.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                                    l.splice(o, 1);
                                                    break t
                                                }
                                        }
                                        u = r.createElement(a),
                                        Ge(u, a, n),
                                        r.head.appendChild(u);
                                        break;
                                    case "meta":
                                        if (l = lb("meta", "content", r).get(a + (n.content || ""))) {
                                            for (o = 0; o < l.length; o++)
                                                if (u = l[o],
                                                u.getAttribute("content") === (n.content == null ? null : "" + n.content) && u.getAttribute("name") === (n.name == null ? null : n.name) && u.getAttribute("property") === (n.property == null ? null : n.property) && u.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && u.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                                                    l.splice(o, 1);
                                                    break t
                                                }
                                        }
                                        u = r.createElement(a),
                                        Ge(u, a, n),
                                        r.head.appendChild(u);
                                        break;
                                    default:
                                        throw Error(_(468, a))
                                    }
                                    u[Ze] = e,
                                    je(u),
                                    a = u
                                }
                                e.stateNode = a
                            } else
                                ob(r, e.type, e.stateNode);
                        else
                            e.stateNode = ub(r, a, e.memoizedProps);
                    else
                        u !== a ? (u === null ? n.stateNode !== null && (n = n.stateNode,
                        n.parentNode.removeChild(n)) : u.count--,
                        a === null ? ob(r, e.type, e.stateNode) : ub(r, a, e.memoizedProps)) : a === null && e.stateNode !== null && lm(e, e.memoizedProps, n.memoizedProps)
                }
                break;
            case 27:
                yt(t, e),
                gt(e),
                a & 512 && (_e || n === null || sn(n, n.return)),
                n !== null && a & 4 && lm(e, e.memoizedProps, n.memoizedProps);
                break;
            case 5:
                if (yt(t, e),
                gt(e),
                a & 512 && (_e || n === null || sn(n, n.return)),
                e.flags & 32) {
                    r = e.stateNode;
                    try {
                        vi(r, "")
                    } catch (g) {
                        re(e, e.return, g)
                    }
                }
                a & 4 && e.stateNode != null && (r = e.memoizedProps,
                lm(e, r, n !== null ? n.memoizedProps : r)),
                a & 1024 && (cm = !0);
                break;
            case 6:
                if (yt(t, e),
                gt(e),
                a & 4) {
                    if (e.stateNode === null)
                        throw Error(_(162));
                    a = e.memoizedProps,
                    n = e.stateNode;
                    try {
                        n.nodeValue = a
                    } catch (g) {
                        re(e, e.return, g)
                    }
                }
                break;
            case 3:
                if (dc = null,
                r = Jt,
                Jt = Pc(t.containerInfo),
                yt(t, e),
                Jt = r,
                gt(e),
                a & 4 && n !== null && n.memoizedState.isDehydrated)
                    try {
                        cl(t.containerInfo)
                    } catch (g) {
                        re(e, e.return, g)
                    }
                cm && (cm = !1,
                s_(e));
                break;
            case 4:
                a = Jt,
                Jt = Pc(e.stateNode.containerInfo),
                yt(t, e),
                gt(e),
                Jt = a;
                break;
            case 12:
                yt(t, e),
                gt(e);
                break;
            case 13:
                yt(t, e),
                gt(e),
                e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Jp = dn()),
                a & 4 && (a = e.updateQueue,
                a !== null && (e.updateQueue = null,
                sm(e, a)));
                break;
            case 22:
                r = e.memoizedState !== null;
                var c = n !== null && n.memoizedState !== null
                  , s = Cn
                  , y = _e;
                if (Cn = s || r,
                _e = y || c,
                yt(t, e),
                _e = y,
                Cn = s,
                gt(e),
                a & 8192)
                    e: for (t = e.stateNode,
                    t._visibility = r ? t._visibility & -2 : t._visibility | 1,
                    r && (n === null || c || Cn || _e || er(e)),
                    n = null,
                    t = e; ; ) {
                        if (t.tag === 5 || t.tag === 26) {
                            if (n === null) {
                                c = n = t;
                                try {
                                    if (u = c.stateNode,
                                    r)
                                        l = u.style,
                                        typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
                                    else {
                                        o = c.stateNode;
                                        var m = c.memoizedProps.style
                                          , d = m != null && m.hasOwnProperty("display") ? m.display : null;
                                        o.style.display = d == null || typeof d == "boolean" ? "" : ("" + d).trim()
                                    }
                                } catch (g) {
                                    re(c, c.return, g)
                                }
                            }
                        } else if (t.tag === 6) {
                            if (n === null) {
                                c = t;
                                try {
                                    c.stateNode.nodeValue = r ? "" : c.memoizedProps
                                } catch (g) {
                                    re(c, c.return, g)
                                }
                            }
                        } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                            t.child.return = t,
                            t = t.child;
                            continue
                        }
                        if (t === e)
                            break e;
                        for (; t.sibling === null; ) {
                            if (t.return === null || t.return === e)
                                break e;
                            n === t && (n = null),
                            t = t.return
                        }
                        n === t && (n = null),
                        t.sibling.return = t.return,
                        t = t.sibling
                    }
                a & 4 && (a = e.updateQueue,
                a !== null && (n = a.retryQueue,
                n !== null && (a.retryQueue = null,
                sm(e, n))));
                break;
            case 19:
                yt(t, e),
                gt(e),
                a & 4 && (a = e.updateQueue,
                a !== null && (e.updateQueue = null,
                sm(e, a)));
                break;
            case 30:
                break;
            case 21:
                break;
            default:
                yt(t, e),
                gt(e)
            }
        }
        i(c_, "commitMutationEffectsOnFiber");
        function gt(e) {
            var t = e.flags;
            if (t & 2) {
                try {
                    for (var n, a = e.return; a !== null; ) {
                        if (a_(a)) {
                            n = a;
                            break
                        }
                        a = a.return
                    }
                    if (n == null)
                        throw Error(_(160));
                    switch (n.tag) {
                    case 27:
                        var r = n.stateNode
                          , u = om(e);
                        wc(e, u, r);
                        break;
                    case 5:
                        var l = n.stateNode;
                        n.flags & 32 && (vi(l, ""),
                        n.flags &= -33);
                        var o = om(e);
                        wc(e, o, l);
                        break;
                    case 3:
                    case 4:
                        var c = n.stateNode.containerInfo
                          , s = om(e);
                        Im(e, s, c);
                        break;
                    default:
                        throw Error(_(161))
                    }
                } catch (y) {
                    re(e, e.return, y)
                }
                e.flags &= -3
            }
            t & 4096 && (e.flags &= -4097)
        }
        i(gt, "commitReconciliationEffects");
        function s_(e) {
            if (e.subtreeFlags & 1024)
                for (e = e.child; e !== null; ) {
                    var t = e;
                    s_(t),
                    t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
                    e = e.sibling
                }
        }
        i(s_, "recursivelyResetForms");
        function ra(e, t) {
            if (t.subtreeFlags & 8772)
                for (t = t.child; t !== null; )
                    i_(e, t.alternate, t),
                    t = t.sibling
        }
        i(ra, "recursivelyTraverseLayoutEffects");
        function er(e) {
            for (e = e.child; e !== null; ) {
                var t = e;
                switch (t.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                    Aa(4, t, t.return),
                    er(t);
                    break;
                case 1:
                    sn(t, t.return);
                    var n = t.stateNode;
                    typeof n.componentWillUnmount == "function" && t_(t, t.return, n),
                    er(t);
                    break;
                case 27:
                    Iu(t.stateNode);
                case 26:
                case 5:
                    sn(t, t.return),
                    er(t);
                    break;
                case 22:
                    t.memoizedState === null && er(t);
                    break;
                case 30:
                    er(t);
                    break;
                default:
                    er(t)
                }
                e = e.sibling
            }
        }
        i(er, "recursivelyTraverseDisappearLayoutEffects");
        function ia(e, t, n) {
            for (n = n && (t.subtreeFlags & 8772) !== 0,
            t = t.child; t !== null; ) {
                var a = t.alternate
                  , r = e
                  , u = t
                  , l = u.flags;
                switch (u.tag) {
                case 0:
                case 11:
                case 15:
                    ia(r, u, n),
                    Ol(4, u);
                    break;
                case 1:
                    if (ia(r, u, n),
                    a = u,
                    r = a.stateNode,
                    typeof r.componentDidMount == "function")
                        try {
                            r.componentDidMount()
                        } catch (s) {
                            re(a, a.return, s)
                        }
                    if (a = u,
                    r = a.updateQueue,
                    r !== null) {
                        var o = a.stateNode;
                        try {
                            var c = r.shared.hiddenCallbacks;
                            if (c !== null)
                                for (r.shared.hiddenCallbacks = null,
                                r = 0; r < c.length; r++)
                                    iS(c[r], o)
                        } catch (s) {
                            re(a, a.return, s)
                        }
                    }
                    n && l & 64 && e_(u),
                    Xu(u, u.return);
                    break;
                case 27:
                    r_(u);
                case 26:
                case 5:
                    ia(r, u, n),
                    n && a === null && l & 4 && n_(u),
                    Xu(u, u.return);
                    break;
                case 12:
                    ia(r, u, n);
                    break;
                case 13:
                    ia(r, u, n),
                    n && l & 4 && o_(r, u);
                    break;
                case 22:
                    u.memoizedState === null && ia(r, u, n),
                    Xu(u, u.return);
                    break;
                case 30:
                    break;
                default:
                    ia(r, u, n)
                }
                t = t.sibling
            }
        }
        i(ia, "recursivelyTraverseReappearLayoutEffects");
        function Qp(e, t) {
            var n = null;
            e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool),
            e = null,
            t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool),
            e !== n && (e != null && e.refCount++,
            n != null && vl(n))
        }
        i(Qp, "commitOffscreenPassiveMountEffects");
        function Zp(e, t) {
            e = null,
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            t = t.memoizedState.cache,
            t !== e && (t.refCount++,
            e != null && vl(e))
        }
        i(Zp, "commitCachePassiveMountEffect");
        function on(e, t, n, a) {
            if (t.subtreeFlags & 10256)
                for (t = t.child; t !== null; )
                    f_(e, t, n, a),
                    t = t.sibling
        }
        i(on, "recursivelyTraversePassiveMountEffects");
        function f_(e, t, n, a) {
            var r = t.flags;
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                on(e, t, n, a),
                r & 2048 && Ol(9, t);
                break;
            case 1:
                on(e, t, n, a);
                break;
            case 3:
                on(e, t, n, a),
                r & 2048 && (e = null,
                t.alternate !== null && (e = t.alternate.memoizedState.cache),
                t = t.memoizedState.cache,
                t !== e && (t.refCount++,
                e != null && vl(e)));
                break;
            case 12:
                if (r & 2048) {
                    on(e, t, n, a),
                    e = t.stateNode;
                    try {
                        var u = t.memoizedProps
                          , l = u.id
                          , o = u.onPostCommit;
                        typeof o == "function" && o(l, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0)
                    } catch (c) {
                        re(t, t.return, c)
                    }
                } else
                    on(e, t, n, a);
                break;
            case 13:
                on(e, t, n, a);
                break;
            case 23:
                break;
            case 22:
                u = t.stateNode,
                l = t.alternate,
                t.memoizedState !== null ? u._visibility & 2 ? on(e, t, n, a) : Qu(e, t) : u._visibility & 2 ? on(e, t, n, a) : (u._visibility |= 2,
                kr(e, t, n, a, (t.subtreeFlags & 10256) !== 0)),
                r & 2048 && Qp(l, t);
                break;
            case 24:
                on(e, t, n, a),
                r & 2048 && Zp(t.alternate, t);
                break;
            default:
                on(e, t, n, a)
            }
        }
        i(f_, "commitPassiveMountOnFiber");
        function kr(e, t, n, a, r) {
            for (r = r && (t.subtreeFlags & 10256) !== 0,
            t = t.child; t !== null; ) {
                var u = e
                  , l = t
                  , o = n
                  , c = a
                  , s = l.flags;
                switch (l.tag) {
                case 0:
                case 11:
                case 15:
                    kr(u, l, o, c, r),
                    Ol(8, l);
                    break;
                case 23:
                    break;
                case 22:
                    var y = l.stateNode;
                    l.memoizedState !== null ? y._visibility & 2 ? kr(u, l, o, c, r) : Qu(u, l) : (y._visibility |= 2,
                    kr(u, l, o, c, r)),
                    r && s & 2048 && Qp(l.alternate, l);
                    break;
                case 24:
                    kr(u, l, o, c, r),
                    r && s & 2048 && Zp(l.alternate, l);
                    break;
                default:
                    kr(u, l, o, c, r)
                }
                t = t.sibling
            }
        }
        i(kr, "recursivelyTraverseReconnectPassiveEffects");
        function Qu(e, t) {
            if (t.subtreeFlags & 10256)
                for (t = t.child; t !== null; ) {
                    var n = e
                      , a = t
                      , r = a.flags;
                    switch (a.tag) {
                    case 22:
                        Qu(n, a),
                        r & 2048 && Qp(a.alternate, a);
                        break;
                    case 24:
                        Qu(n, a),
                        r & 2048 && Zp(a.alternate, a);
                        break;
                    default:
                        Qu(n, a)
                    }
                    t = t.sibling
                }
        }
        i(Qu, "recursivelyTraverseAtomicPassiveEffects");
        var ju = 8192;
        function Xr(e) {
            if (e.subtreeFlags & ju)
                for (e = e.child; e !== null; )
                    d_(e),
                    e = e.sibling
        }
        i(Xr, "recursivelyAccumulateSuspenseyCommit");
        function d_(e) {
            switch (e.tag) {
            case 26:
                Xr(e),
                e.flags & ju && e.memoizedState !== null && xw(Jt, e.memoizedState, e.memoizedProps);
                break;
            case 5:
                Xr(e);
                break;
            case 3:
            case 4:
                var t = Jt;
                Jt = Pc(e.stateNode.containerInfo),
                Xr(e),
                Jt = t;
                break;
            case 22:
                e.memoizedState === null && (t = e.alternate,
                t !== null && t.memoizedState !== null ? (t = ju,
                ju = 16777216,
                Xr(e),
                ju = t) : Xr(e));
                break;
            default:
                Xr(e)
            }
        }
        i(d_, "accumulateSuspenseyCommitOnFiber");
        function m_(e) {
            var t = e.alternate;
            if (t !== null && (e = t.child,
            e !== null)) {
                t.child = null;
                do
                    t = e.sibling,
                    e.sibling = null,
                    e = t;
                while (e !== null)
            }
        }
        i(m_, "detachAlternateSiblings");
        function Cu(e) {
            var t = e.deletions;
            if ((e.flags & 16) !== 0) {
                if (t !== null)
                    for (var n = 0; n < t.length; n++) {
                        var a = t[n];
                        ze = a,
                        h_(a, e)
                    }
                m_(e)
            }
            if (e.subtreeFlags & 10256)
                for (e = e.child; e !== null; )
                    p_(e),
                    e = e.sibling
        }
        i(Cu, "recursivelyTraversePassiveUnmountEffects");
        function p_(e) {
            switch (e.tag) {
            case 0:
            case 11:
            case 15:
                Cu(e),
                e.flags & 2048 && Aa(9, e, e.return);
                break;
            case 3:
                Cu(e);
                break;
            case 12:
                Cu(e);
                break;
            case 22:
                var t = e.stateNode;
                e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3,
                sc(e)) : Cu(e);
                break;
            default:
                Cu(e)
            }
        }
        i(p_, "commitPassiveUnmountOnFiber");
        function sc(e) {
            var t = e.deletions;
            if ((e.flags & 16) !== 0) {
                if (t !== null)
                    for (var n = 0; n < t.length; n++) {
                        var a = t[n];
                        ze = a,
                        h_(a, e)
                    }
                m_(e)
            }
            for (e = e.child; e !== null; ) {
                switch (t = e,
                t.tag) {
                case 0:
                case 11:
                case 15:
                    Aa(8, t, t.return),
                    sc(t);
                    break;
                case 22:
                    n = t.stateNode,
                    n._visibility & 2 && (n._visibility &= -3,
                    sc(t));
                    break;
                default:
                    sc(t)
                }
                e = e.sibling
            }
        }
        i(sc, "recursivelyTraverseDisconnectPassiveEffects");
        function h_(e, t) {
            for (; ze !== null; ) {
                var n = ze;
                switch (n.tag) {
                case 0:
                case 11:
                case 15:
                    Aa(8, n, t);
                    break;
                case 23:
                case 22:
                    if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                        var a = n.memoizedState.cachePool.pool;
                        a != null && a.refCount++
                    }
                    break;
                case 24:
                    vl(n.memoizedState.cache)
                }
                if (a = n.child,
                a !== null)
                    a.return = n,
                    ze = a;
                else
                    e: for (n = e; ze !== null; ) {
                        a = ze;
                        var r = a.sibling
                          , u = a.return;
                        if (u_(a),
                        a === n) {
                            ze = null;
                            break e
                        }
                        if (r !== null) {
                            r.return = u,
                            ze = r;
                            break e
                        }
                        ze = u
                    }
            }
        }
        i(h_, "commitPassiveUnmountEffectsInsideOfDeletedTree_begin");
        var XR = {
            getCacheForType: i(function(e) {
                var t = ke(Ce)
                  , n = t.data.get(e);
                return n === void 0 && (n = e(),
                t.data.set(e, n)),
                n
            }, "getCacheForType")
        }
          , QR = typeof WeakMap == "function" ? WeakMap : Map
          , W = 0
          , ue = null
          , L = null
          , Y = 0
          , $ = 0
          , vt = null
          , pa = !1
          , Ni = !1
          , kp = !1
          , Kn = 0
          , ge = 0
          , Ma = 0
          , ur = 0
          , Ip = 0
          , Kt = 0
          , Ei = 0
          , Zu = null
          , ot = null
          , Jm = !1
          , Jp = 0
          , qc = 1 / 0
          , zc = null
          , ba = null
          , Le = 0
          , Sa = null
          , Ti = null
          , hi = 0
          , Fm = 0
          , $m = null
          , y_ = null
          , ku = 0
          , Wm = null;
        function Ot() {
            if ((W & 2) !== 0 && Y !== 0)
                return Y & -Y;
            if (j.T !== null) {
                var e = bi;
                return e !== 0 ? e : $p()
            }
            return xb()
        }
        i(Ot, "requestUpdateLane");
        function g_() {
            Kt === 0 && (Kt = (Y & 536870912) === 0 || I ? Eb() : 536870912);
            var e = Lt.current;
            return e !== null && (e.flags |= 32),
            Kt
        }
        i(g_, "requestDeferredLane");
        function Et(e, t, n) {
            (e === ue && ($ === 2 || $ === 9) || e.cancelPendingCommit !== null) && (Ai(e, 0),
            ha(e, Y, Kt, !1)),
            ml(e, n),
            ((W & 2) === 0 || e !== ue) && (e === ue && ((W & 2) === 0 && (ur |= n),
            ge === 4 && ha(e, Y, Kt, !1)),
            hn(e))
        }
        i(Et, "scheduleUpdateOnFiber");
        function v_(e, t, n) {
            if ((W & 6) !== 0)
                throw Error(_(327));
            var a = !n && (t & 124) === 0 && (t & e.expiredLanes) === 0 || dl(e, t)
              , r = a ? IR(e, t) : fm(e, t, !0)
              , u = a;
            do {
                if (r === 0) {
                    Ni && !a && ha(e, t, 0, !1);
                    break
                } else {
                    if (n = e.current.alternate,
                    u && !ZR(n)) {
                        r = fm(e, t, !1),
                        u = !1;
                        continue
                    }
                    if (r === 2) {
                        if (u = t,
                        e.errorRecoveryDisabledLanes & u)
                            var l = 0;
                        else
                            l = e.pendingLanes & -536870913,
                            l = l !== 0 ? l : l & 536870912 ? 536870912 : 0;
                        if (l !== 0) {
                            t = l;
                            e: {
                                var o = e;
                                r = Zu;
                                var c = o.current.memoizedState.isDehydrated;
                                if (c && (Ai(o, l).flags |= 256),
                                l = fm(o, l, !1),
                                l !== 2) {
                                    if (kp && !c) {
                                        o.errorRecoveryDisabledLanes |= u,
                                        ur |= u,
                                        r = 4;
                                        break e
                                    }
                                    u = ot,
                                    ot = r,
                                    u !== null && (ot === null ? ot = u : ot.push.apply(ot, u))
                                }
                                r = l
                            }
                            if (u = !1,
                            r !== 2)
                                continue
                        }
                    }
                    if (r === 1) {
                        Ai(e, 0),
                        ha(e, t, 0, !0);
                        break
                    }
                    e: {
                        switch (a = e,
                        u = r,
                        u) {
                        case 0:
                        case 1:
                            throw Error(_(345));
                        case 4:
                            if ((t & 4194048) !== t)
                                break;
                        case 6:
                            ha(a, t, Kt, !pa);
                            break e;
                        case 2:
                            ot = null;
                            break;
                        case 3:
                        case 5:
                            break;
                        default:
                            throw Error(_(329))
                        }
                        if ((t & 62914560) === t && (r = Jp + 300 - dn(),
                        10 < r)) {
                            if (ha(a, t, Kt, !pa),
                            Yc(a, 0, !0) !== 0)
                                break e;
                            a.timeoutHandle = H_(V1.bind(null, a, n, ot, zc, Jm, t, Kt, ur, Ei, pa, u, 2, -0, 0), r);
                            break e
                        }
                        V1(a, n, ot, zc, Jm, t, Kt, ur, Ei, pa, u, 0, -0, 0)
                    }
                }
                break
            } while (!0);
            hn(e)
        }
        i(v_, "performWorkOnRoot");
        function V1(e, t, n, a, r, u, l, o, c, s, y, m, d, g) {
            if (e.timeoutHandle = -1,
            m = t.subtreeFlags,
            (m & 8192 || (m & 16785408) === 16785408) && (il = {
                stylesheets: null,
                count: 0,
                unsuspend: Mw
            },
            d_(t),
            m = Dw(),
            m !== null)) {
                e.cancelPendingCommit = m(X1.bind(null, e, t, u, n, a, r, l, o, c, y, 1, d, g)),
                ha(e, u, l, !s);
                return
            }
            X1(e, t, u, n, a, r, l, o, c)
        }
        i(V1, "commitRootWhenReady");
        function ZR(e) {
            for (var t = e; ; ) {
                var n = t.tag;
                if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue,
                n !== null && (n = n.stores,
                n !== null)))
                    for (var a = 0; a < n.length; a++) {
                        var r = n[a]
                          , u = r.getSnapshot;
                        r = r.value;
                        try {
                            if (!Tt(u(), r))
                                return !1
                        } catch {
                            return !1
                        }
                    }
                if (n = t.child,
                t.subtreeFlags & 16384 && n !== null)
                    n.return = t,
                    t = n;
                else {
                    if (t === e)
                        break;
                    for (; t.sibling === null; ) {
                        if (t.return === null || t.return === e)
                            return !0;
                        t = t.return
                    }
                    t.sibling.return = t.return,
                    t = t.sibling
                }
            }
            return !0
        }
        i(ZR, "isRenderConsistentWithExternalStores");
        function ha(e, t, n, a) {
            t &= ~Ip,
            t &= ~ur,
            e.suspendedLanes |= t,
            e.pingedLanes &= ~t,
            a && (e.warmLanes |= t),
            a = e.expirationTimes;
            for (var r = t; 0 < r; ) {
                var u = 31 - _t(r)
                  , l = 1 << u;
                a[u] = -1,
                r &= ~l
            }
            n !== 0 && Ab(e, n, t)
        }
        i(ha, "markRootSuspended");
        function es() {
            return (W & 6) === 0 ? (El(0, !1),
            !1) : !0
        }
        i(es, "flushSyncWork$1");
        function Fp() {
            if (L !== null) {
                if ($ === 0)
                    var e = L.return;
                else
                    e = L,
                    qn = hr = null,
                    Hp(e),
                    pi = null,
                    nl = 0,
                    e = L;
                for (; e !== null; )
                    WS(e.alternate, e),
                    e = e.return;
                L = null
            }
        }
        i(Fp, "resetWorkInProgressStack");
        function Ai(e, t) {
            var n = e.timeoutHandle;
            n !== -1 && (e.timeoutHandle = -1,
            cw(n)),
            n = e.cancelPendingCommit,
            n !== null && (e.cancelPendingCommit = null,
            n()),
            Fp(),
            ue = e,
            L = n = jn(e.current, null),
            Y = t,
            $ = 0,
            vt = null,
            pa = !1,
            Ni = dl(e, t),
            kp = !1,
            Ei = Kt = Ip = ur = Ma = ge = 0,
            ot = Zu = null,
            Jm = !1,
            (t & 8) !== 0 && (t |= t & 32);
            var a = e.entangledLanes;
            if (a !== 0)
                for (e = e.entanglements,
                a &= t; 0 < a; ) {
                    var r = 31 - _t(a)
                      , u = 1 << r;
                    t |= e[r],
                    a &= ~u
                }
            return Kn = t,
            kc(),
            n
        }
        i(Ai, "prepareFreshStack");
        function b_(e, t) {
            P = null,
            j.H = xc,
            t === bl || t === Jc ? (t = _1(),
            $ = 3) : t === aS ? (t = _1(),
            $ = 4) : $ = t === ZS ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1,
            vt = t,
            L === null && (ge = 1,
            Nc(e, Pt(t, e.current)))
        }
        i(b_, "handleThrow");
        function S_() {
            var e = j.H;
            return j.H = xc,
            e === null ? xc : e
        }
        i(S_, "pushDispatcher");
        function __() {
            var e = j.A;
            return j.A = XR,
            e
        }
        i(__, "pushAsyncDispatcher");
        function ep() {
            ge = 4,
            pa || (Y & 4194048) !== Y && Lt.current !== null || (Ni = !0),
            (Ma & 134217727) === 0 && (ur & 134217727) === 0 || ue === null || ha(ue, Y, Kt, !1)
        }
        i(ep, "renderDidSuspendDelayIfPossible");
        function fm(e, t, n) {
            var a = W;
            W |= 2;
            var r = S_()
              , u = __();
            (ue !== e || Y !== t) && (zc = null,
            Ai(e, t)),
            t = !1;
            var l = ge;
            e: do
                try {
                    if ($ !== 0 && L !== null) {
                        var o = L
                          , c = vt;
                        switch ($) {
                        case 8:
                            Fp(),
                            l = 6;
                            break e;
                        case 3:
                        case 2:
                        case 9:
                        case 6:
                            Lt.current === null && (t = !0);
                            var s = $;
                            if ($ = 0,
                            vt = null,
                            li(e, o, c, s),
                            n && Ni) {
                                l = 0;
                                break e
                            }
                            break;
                        default:
                            s = $,
                            $ = 0,
                            vt = null,
                            li(e, o, c, s)
                        }
                    }
                    kR(),
                    l = ge;
                    break
                } catch (y) {
                    b_(e, y)
                }
            while (!0);
            return t && e.shellSuspendCounter++,
            qn = hr = null,
            W = a,
            j.H = r,
            j.A = u,
            L === null && (ue = null,
            Y = 0,
            kc()),
            l
        }
        i(fm, "renderRootSync");
        function kR() {
            for (; L !== null; )
                O_(L)
        }
        i(kR, "workLoopSync");
        function IR(e, t) {
            var n = W;
            W |= 2;
            var a = S_()
              , r = __();
            ue !== e || Y !== t ? (zc = null,
            qc = dn() + 500,
            Ai(e, t)) : Ni = dl(e, t);
            e: do
                try {
                    if ($ !== 0 && L !== null) {
                        t = L;
                        var u = vt;
                        t: switch ($) {
                        case 1:
                            $ = 0,
                            vt = null,
                            li(e, t, u, 1);
                            break;
                        case 2:
                        case 9:
                            if (S1(u)) {
                                $ = 0,
                                vt = null,
                                Y1(t);
                                break
                            }
                            t = i(function() {
                                $ !== 2 && $ !== 9 || ue !== e || ($ = 7),
                                hn(e)
                            }, "lanes"),
                            u.then(t, t);
                            break e;
                        case 3:
                            $ = 7;
                            break e;
                        case 4:
                            $ = 5;
                            break e;
                        case 7:
                            S1(u) ? ($ = 0,
                            vt = null,
                            Y1(t)) : ($ = 0,
                            vt = null,
                            li(e, t, u, 7));
                            break;
                        case 5:
                            var l = null;
                            switch (L.tag) {
                            case 26:
                                l = L.memoizedState;
                            case 5:
                            case 27:
                                var o = L;
                                if (!l || L_(l)) {
                                    $ = 0,
                                    vt = null;
                                    var c = o.sibling;
                                    if (c !== null)
                                        L = c;
                                    else {
                                        var s = o.return;
                                        s !== null ? (L = s,
                                        ts(s)) : L = null
                                    }
                                    break t
                                }
                            }
                            $ = 0,
                            vt = null,
                            li(e, t, u, 5);
                            break;
                        case 6:
                            $ = 0,
                            vt = null,
                            li(e, t, u, 6);
                            break;
                        case 8:
                            Fp(),
                            ge = 6;
                            break e;
                        default:
                            throw Error(_(462))
                        }
                    }
                    JR();
                    break
                } catch (y) {
                    b_(e, y)
                }
            while (!0);
            return qn = hr = null,
            j.H = a,
            j.A = r,
            W = n,
            L !== null ? 0 : (ue = null,
            Y = 0,
            kc(),
            ge)
        }
        i(IR, "renderRootConcurrent");
        function JR() {
            for (; L !== null && !v3(); )
                O_(L)
        }
        i(JR, "workLoopConcurrentByScheduler");
        function O_(e) {
            var t = $S(e.alternate, e, Kn);
            e.memoizedProps = e.pendingProps,
            t === null ? ts(e) : L = t
        }
        i(O_, "performUnitOfWork");
        function Y1(e) {
            var t = e
              , n = t.alternate;
            switch (t.tag) {
            case 15:
            case 0:
                t = H1(n, t, t.pendingProps, t.type, void 0, Y);
                break;
            case 11:
                t = H1(n, t, t.pendingProps, t.type.render, t.ref, Y);
                break;
            case 5:
                Hp(t);
            default:
                WS(n, t),
                t = L = Wb(t, Kn),
                t = $S(n, t, Kn)
            }
            e.memoizedProps = e.pendingProps,
            t === null ? ts(e) : L = t
        }
        i(Y1, "replaySuspendedUnitOfWork");
        function li(e, t, n, a) {
            qn = hr = null,
            Hp(t),
            pi = null,
            nl = 0;
            var r = t.return;
            try {
                if (PR(e, r, t, n, Y)) {
                    ge = 1,
                    Nc(e, Pt(n, e.current)),
                    L = null;
                    return
                }
            } catch (u) {
                if (r !== null)
                    throw L = r,
                    u;
                ge = 1,
                Nc(e, Pt(n, e.current)),
                L = null;
                return
            }
            t.flags & 32768 ? (I || a === 1 ? e = !0 : Ni || (Y & 536870912) !== 0 ? e = !1 : (pa = e = !0,
            (a === 2 || a === 9 || a === 3 || a === 6) && (a = Lt.current,
            a !== null && a.tag === 13 && (a.flags |= 16384))),
            E_(t, e)) : ts(t)
        }
        i(li, "throwAndUnwindWorkLoop");
        function ts(e) {
            var t = e;
            do {
                if ((t.flags & 32768) !== 0) {
                    E_(t, pa);
                    return
                }
                e = t.return;
                var n = LR(t.alternate, t, Kn);
                if (n !== null) {
                    L = n;
                    return
                }
                if (t = t.sibling,
                t !== null) {
                    L = t;
                    return
                }
                L = t = e
            } while (t !== null);
            ge === 0 && (ge = 5)
        }
        i(ts, "completeUnitOfWork");
        function E_(e, t) {
            do {
                var n = GR(e.alternate, e);
                if (n !== null) {
                    n.flags &= 32767,
                    L = n;
                    return
                }
                if (n = e.return,
                n !== null && (n.flags |= 32768,
                n.subtreeFlags = 0,
                n.deletions = null),
                !t && (e = e.sibling,
                e !== null)) {
                    L = e;
                    return
                }
                L = e = n
            } while (e !== null);
            ge = 6,
            L = null
        }
        i(E_, "unwindUnitOfWork");
        function X1(e, t, n, a, r, u, l, o, c) {
            e.cancelPendingCommit = null;
            do
                ns();
            while (Le !== 0);
            if ((W & 6) !== 0)
                throw Error(_(327));
            if (t !== null) {
                if (t === e.current)
                    throw Error(_(177));
                if (u = t.lanes | t.childLanes,
                u |= Tp,
                D3(e, n, u, l, o, c),
                e === ue && (L = ue = null,
                Y = 0),
                Ti = t,
                Sa = e,
                hi = n,
                Fm = u,
                $m = r,
                y_ = a,
                (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null,
                e.callbackPriority = 0,
                ew(gc, function() {
                    return D_(!0),
                    null
                })) : (e.callbackNode = null,
                e.callbackPriority = 0),
                a = (t.flags & 13878) !== 0,
                (t.subtreeFlags & 13878) !== 0 || a) {
                    a = j.T,
                    j.T = null,
                    r = J.p,
                    J.p = 2,
                    l = W,
                    W |= 4;
                    try {
                        VR(e, t, n)
                    } finally {
                        W = l,
                        J.p = r,
                        j.T = a
                    }
                }
                Le = 1,
                T_(),
                A_(),
                M_()
            }
        }
        i(X1, "commitRoot");
        function T_() {
            if (Le === 1) {
                Le = 0;
                var e = Sa
                  , t = Ti
                  , n = (t.flags & 13878) !== 0;
                if ((t.subtreeFlags & 13878) !== 0 || n) {
                    n = j.T,
                    j.T = null;
                    var a = J.p;
                    J.p = 2;
                    var r = W;
                    W |= 4;
                    try {
                        c_(t, e);
                        var u = rp
                          , l = Xb(e.containerInfo)
                          , o = u.focusedElem
                          , c = u.selectionRange;
                        if (l !== o && o && o.ownerDocument && Yb(o.ownerDocument.documentElement, o)) {
                            if (c !== null && Ep(o)) {
                                var s = c.start
                                  , y = c.end;
                                if (y === void 0 && (y = s),
                                "selectionStart"in o)
                                    o.selectionStart = s,
                                    o.selectionEnd = Math.min(y, o.value.length);
                                else {
                                    var m = o.ownerDocument || document
                                      , d = m && m.defaultView || window;
                                    if (d.getSelection) {
                                        var g = d.getSelection()
                                          , T = o.textContent.length
                                          , A = Math.min(c.start, T)
                                          , R = c.end === void 0 ? A : Math.min(c.end, T);
                                        !g.extend && A > R && (l = R,
                                        R = A,
                                        A = l);
                                        var p = d1(o, A)
                                          , f = d1(o, R);
                                        if (p && f && (g.rangeCount !== 1 || g.anchorNode !== p.node || g.anchorOffset !== p.offset || g.focusNode !== f.node || g.focusOffset !== f.offset)) {
                                            var h = m.createRange();
                                            h.setStart(p.node, p.offset),
                                            g.removeAllRanges(),
                                            A > R ? (g.addRange(h),
                                            g.extend(f.node, f.offset)) : (h.setEnd(f.node, f.offset),
                                            g.addRange(h))
                                        }
                                    }
                                }
                            }
                            for (m = [],
                            g = o; g = g.parentNode; )
                                g.nodeType === 1 && m.push({
                                    element: g,
                                    left: g.scrollLeft,
                                    top: g.scrollTop
                                });
                            for (typeof o.focus == "function" && o.focus(),
                            o = 0; o < m.length; o++) {
                                var v = m[o];
                                v.element.scrollLeft = v.left,
                                v.element.scrollTop = v.top
                            }
                        }
                        Gc = !!ap,
                        rp = ap = null
                    } finally {
                        W = r,
                        J.p = a,
                        j.T = n
                    }
                }
                e.current = t,
                Le = 2
            }
        }
        i(T_, "flushMutationEffects");
        function A_() {
            if (Le === 2) {
                Le = 0;
                var e = Sa
                  , t = Ti
                  , n = (t.flags & 8772) !== 0;
                if ((t.subtreeFlags & 8772) !== 0 || n) {
                    n = j.T,
                    j.T = null;
                    var a = J.p;
                    J.p = 2;
                    var r = W;
                    W |= 4;
                    try {
                        i_(e, t.alternate, t)
                    } finally {
                        W = r,
                        J.p = a,
                        j.T = n
                    }
                }
                Le = 3
            }
        }
        i(A_, "flushLayoutEffects");
        function M_() {
            if (Le === 4 || Le === 3) {
                Le = 0,
                b3();
                var e = Sa
                  , t = Ti
                  , n = hi
                  , a = y_;
                (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Le = 5 : (Le = 0,
                Ti = Sa = null,
                x_(e, e.pendingLanes));
                var r = e.pendingLanes;
                if (r === 0 && (ba = null),
                yp(n),
                t = t.stateNode,
                St && typeof St.onCommitFiberRoot == "function")
                    try {
                        St.onCommitFiberRoot(fl, t, void 0, (t.current.flags & 128) === 128)
                    } catch {}
                if (a !== null) {
                    t = j.T,
                    r = J.p,
                    J.p = 2,
                    j.T = null;
                    try {
                        for (var u = e.onRecoverableError, l = 0; l < a.length; l++) {
                            var o = a[l];
                            u(o.value, {
                                componentStack: o.stack
                            })
                        }
                    } finally {
                        j.T = t,
                        J.p = r
                    }
                }
                (hi & 3) !== 0 && ns(),
                hn(e),
                r = e.pendingLanes,
                (n & 4194090) !== 0 && (r & 42) !== 0 ? e === Wm ? ku++ : (ku = 0,
                Wm = e) : ku = 0,
                El(0, !1)
            }
        }
        i(M_, "flushSpawnedWork");
        function x_(e, t) {
            (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache,
            t != null && (e.pooledCache = null,
            vl(t)))
        }
        i(x_, "releaseRootPooledCache");
        function ns(e) {
            return T_(),
            A_(),
            M_(),
            D_(e)
        }
        i(ns, "flushPendingEffects");
        function D_() {
            if (Le !== 5)
                return !1;
            var e = Sa
              , t = Fm;
            Fm = 0;
            var n = yp(hi)
              , a = j.T
              , r = J.p;
            try {
                J.p = 32 > n ? 32 : n,
                j.T = null,
                n = $m,
                $m = null;
                var u = Sa
                  , l = hi;
                if (Le = 0,
                Ti = Sa = null,
                hi = 0,
                (W & 6) !== 0)
                    throw Error(_(331));
                var o = W;
                if (W |= 4,
                p_(u.current),
                f_(u, u.current, l, n),
                W = o,
                El(0, !1),
                St && typeof St.onPostCommitFiberRoot == "function")
                    try {
                        St.onPostCommitFiberRoot(fl, u)
                    } catch {}
                return !0
            } finally {
                J.p = r,
                j.T = a,
                x_(e, t)
            }
        }
        i(D_, "flushPassiveEffects");
        function Q1(e, t, n) {
            t = Pt(n, t),
            t = Qm(e.stateNode, t, 2),
            e = va(e, t, 2),
            e !== null && (ml(e, 2),
            hn(e))
        }
        i(Q1, "captureCommitPhaseErrorOnRoot");
        function re(e, t, n) {
            if (e.tag === 3)
                Q1(e, e, n);
            else
                for (; t !== null; ) {
                    if (t.tag === 3) {
                        Q1(t, e, n);
                        break
                    } else if (t.tag === 1) {
                        var a = t.stateNode;
                        if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ba === null || !ba.has(a))) {
                            e = Pt(n, e),
                            n = XS(2),
                            a = va(t, n, 2),
                            a !== null && (QS(n, a, t, e),
                            ml(a, 2),
                            hn(a));
                            break
                        }
                    }
                    t = t.return
                }
        }
        i(re, "captureCommitPhaseError");
        function dm(e, t, n) {
            var a = e.pingCache;
            if (a === null) {
                a = e.pingCache = new QR;
                var r = new Set;
                a.set(t, r)
            } else
                r = a.get(t),
                r === void 0 && (r = new Set,
                a.set(t, r));
            r.has(n) || (kp = !0,
            r.add(n),
            e = FR.bind(null, e, t, n),
            t.then(e, e))
        }
        i(dm, "attachPingListener");
        function FR(e, t, n) {
            var a = e.pingCache;
            a !== null && a.delete(t),
            e.pingedLanes |= e.suspendedLanes & n,
            e.warmLanes &= ~n,
            ue === e && (Y & n) === n && (ge === 4 || ge === 3 && (Y & 62914560) === Y && 300 > dn() - Jp ? (W & 2) === 0 && Ai(e, 0) : Ip |= n,
            Ei === Y && (Ei = 0)),
            hn(e)
        }
        i(FR, "pingSuspendedRoot");
        function C_(e, t) {
            t === 0 && (t = Tb()),
            e = Ci(e, t),
            e !== null && (ml(e, t),
            hn(e))
        }
        i(C_, "retryTimedOutBoundary");
        function $R(e) {
            var t = e.memoizedState
              , n = 0;
            t !== null && (n = t.retryLane),
            C_(e, n)
        }
        i($R, "retryDehydratedSuspenseBoundary");
        function WR(e, t) {
            var n = 0;
            switch (e.tag) {
            case 13:
                var a = e.stateNode
                  , r = e.memoizedState;
                r !== null && (n = r.retryLane);
                break;
            case 19:
                a = e.stateNode;
                break;
            case 22:
                a = e.stateNode._retryCache;
                break;
            default:
                throw Error(_(314))
            }
            a !== null && a.delete(t),
            C_(e, n)
        }
        i(WR, "resolveRetryWakeable");
        function ew(e, t) {
            return pp(e, t)
        }
        i(ew, "scheduleCallback$1");
        var jc = null
          , Ir = null
          , tp = !1
          , Uc = !1
          , mm = !1
          , lr = 0;
        function hn(e) {
            e !== Ir && e.next === null && (Ir === null ? jc = Ir = e : Ir = Ir.next = e),
            Uc = !0,
            tp || (tp = !0,
            nw())
        }
        i(hn, "ensureRootIsScheduled");
        function El(e, t) {
            if (!mm && Uc) {
                mm = !0;
                do
                    for (var n = !1, a = jc; a !== null; ) {
                        if (!t)
                            if (e !== 0) {
                                var r = a.pendingLanes;
                                if (r === 0)
                                    var u = 0;
                                else {
                                    var l = a.suspendedLanes
                                      , o = a.pingedLanes;
                                    u = (1 << 31 - _t(42 | e) + 1) - 1,
                                    u &= r & ~(l & ~o),
                                    u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0
                                }
                                u !== 0 && (n = !0,
                                Z1(a, u))
                            } else
                                u = Y,
                                u = Yc(a, a === ue ? u : 0, a.cancelPendingCommit !== null || a.timeoutHandle !== -1),
                                (u & 3) === 0 || dl(a, u) || (n = !0,
                                Z1(a, u));
                        a = a.next
                    }
                while (n);
                mm = !1
            }
        }
        i(El, "flushSyncWorkAcrossRoots_impl");
        function tw() {
            N_()
        }
        i(tw, "processRootScheduleInImmediateTask");
        function N_() {
            Uc = tp = !1;
            var e = 0;
            lr !== 0 && (ow() && (e = lr),
            lr = 0);
            for (var t = dn(), n = null, a = jc; a !== null; ) {
                var r = a.next
                  , u = R_(a, t);
                u === 0 ? (a.next = null,
                n === null ? jc = r : n.next = r,
                r === null && (Ir = n)) : (n = a,
                (e !== 0 || (u & 3) !== 0) && (Uc = !0)),
                a = r
            }
            El(e, !1)
        }
        i(N_, "processRootScheduleInMicrotask");
        function R_(e, t) {
            for (var n = e.suspendedLanes, a = e.pingedLanes, r = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
                var l = 31 - _t(u)
                  , o = 1 << l
                  , c = r[l];
                c === -1 ? ((o & n) === 0 || (o & a) !== 0) && (r[l] = x3(o, t)) : c <= t && (e.expiredLanes |= o),
                u &= ~o
            }
            if (t = ue,
            n = Y,
            n = Yc(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
            a = e.callbackNode,
            n === 0 || e === t && ($ === 2 || $ === 9) || e.cancelPendingCommit !== null)
                return a !== null && a !== null && Kd(a),
                e.callbackNode = null,
                e.callbackPriority = 0;
            if ((n & 3) === 0 || dl(e, n)) {
                if (t = n & -n,
                t === e.callbackPriority)
                    return t;
                switch (a !== null && Kd(a),
                yp(n)) {
                case 2:
                case 8:
                    n = _b;
                    break;
                case 32:
                    n = gc;
                    break;
                case 268435456:
                    n = Ob;
                    break;
                default:
                    n = gc
                }
                return a = w_.bind(null, e),
                n = pp(n, a),
                e.callbackPriority = t,
                e.callbackNode = n,
                t
            }
            return a !== null && a !== null && Kd(a),
            e.callbackPriority = 2,
            e.callbackNode = null,
            2
        }
        i(R_, "scheduleTaskForRootDuringMicrotask");
        function w_(e, t) {
            if (Le !== 0 && Le !== 5)
                return e.callbackNode = null,
                e.callbackPriority = 0,
                null;
            var n = e.callbackNode;
            if (ns(!0) && e.callbackNode !== n)
                return null;
            var a = Y;
            return a = Yc(e, e === ue ? a : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
            a === 0 ? null : (v_(e, a, t),
            R_(e, dn()),
            e.callbackNode != null && e.callbackNode === n ? w_.bind(null, e) : null)
        }
        i(w_, "performWorkOnRootViaSchedulerTask");
        function Z1(e, t) {
            if (ns())
                return null;
            v_(e, t, !0)
        }
        i(Z1, "performSyncWorkOnRoot");
        function nw() {
            sw(function() {
                (W & 6) !== 0 ? pp(Sb, tw) : N_()
            })
        }
        i(nw, "scheduleImmediateRootScheduleTask");
        function $p() {
            return lr === 0 && (lr = Eb()),
            lr
        }
        i($p, "requestTransitionLane");
        function k1(e) {
            return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : nc("" + e)
        }
        i(k1, "coerceFormActionProp");
        function I1(e, t) {
            var n = t.ownerDocument.createElement("input");
            return n.name = t.name,
            n.value = t.value,
            e.id && n.setAttribute("form", e.id),
            t.parentNode.insertBefore(n, t),
            e = new FormData(e),
            n.parentNode.removeChild(n),
            e
        }
        i(I1, "createFormDataWithSubmitter");
        function aw(e, t, n, a, r) {
            if (t === "submit" && n && n.stateNode === r) {
                var u = k1((r[ct] || null).action)
                  , l = a.submitter;
                l && (t = (t = l[ct] || null) ? k1(t.formAction) : l.getAttribute("formAction"),
                t !== null && (u = t,
                l = null));
                var o = new Xc("action","action",null,a,r);
                e.push({
                    event: o,
                    listeners: [{
                        instance: null,
                        listener: i(function() {
                            if (a.defaultPrevented) {
                                if (lr !== 0) {
                                    var c = l ? I1(r, l) : new FormData(r);
                                    Ym(n, {
                                        pending: !0,
                                        data: c,
                                        method: r.method,
                                        action: u
                                    }, null, c)
                                }
                            } else
                                typeof u == "function" && (o.preventDefault(),
                                c = l ? I1(r, l) : new FormData(r),
                                Ym(n, {
                                    pending: !0,
                                    data: c,
                                    method: r.method,
                                    action: u
                                }, u, c))
                        }, "listener"),
                        currentTarget: r
                    }]
                })
            }
        }
        i(aw, "extractEvents$1");
        for (Jo = 0; Jo < wm.length; Jo++)
            Fo = wm[Jo],
            J1 = Fo.toLowerCase(),
            F1 = Fo[0].toUpperCase() + Fo.slice(1),
            $t(J1, "on" + F1);
        var Fo, J1, F1, Jo;
        $t(Zb, "onAnimationEnd");
        $t(kb, "onAnimationIteration");
        $t(Ib, "onAnimationStart");
        $t("dblclick", "onDoubleClick");
        $t("focusin", "onFocus");
        $t("focusout", "onBlur");
        $t(OR, "onTransitionRun");
        $t(ER, "onTransitionStart");
        $t(TR, "onTransitionCancel");
        $t(Jb, "onTransitionEnd");
        gi("onMouseEnter", ["mouseout", "mouseover"]);
        gi("onMouseLeave", ["mouseout", "mouseover"]);
        gi("onPointerEnter", ["pointerout", "pointerover"]);
        gi("onPointerLeave", ["pointerout", "pointerover"]);
        dr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
        dr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
        dr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
        dr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
        dr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
        dr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
        var al = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
          , rw = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(al));
        function q_(e, t) {
            t = (t & 4) !== 0;
            for (var n = 0; n < e.length; n++) {
                var a = e[n]
                  , r = a.event;
                a = a.listeners;
                e: {
                    var u = void 0;
                    if (t)
                        for (var l = a.length - 1; 0 <= l; l--) {
                            var o = a[l]
                              , c = o.instance
                              , s = o.currentTarget;
                            if (o = o.listener,
                            c !== u && r.isPropagationStopped())
                                break e;
                            u = o,
                            r.currentTarget = s;
                            try {
                                u(r)
                            } catch (y) {
                                Cc(y)
                            }
                            r.currentTarget = null,
                            u = c
                        }
                    else
                        for (l = 0; l < a.length; l++) {
                            if (o = a[l],
                            c = o.instance,
                            s = o.currentTarget,
                            o = o.listener,
                            c !== u && r.isPropagationStopped())
                                break e;
                            u = o,
                            r.currentTarget = s;
                            try {
                                u(r)
                            } catch (y) {
                                Cc(y)
                            }
                            r.currentTarget = null,
                            u = c
                        }
                }
            }
        }
        i(q_, "processDispatchQueue");
        function K(e, t) {
            var n = t[Am];
            n === void 0 && (n = t[Am] = new Set);
            var a = e + "__bubble";
            n.has(a) || (z_(t, e, 2, !1),
            n.add(a))
        }
        i(K, "listenToNonDelegatedEvent");
        function pm(e, t, n) {
            var a = 0;
            t && (a |= 4),
            z_(n, e, a, t)
        }
        i(pm, "listenToNativeEvent");
        var $o = "_reactListening" + Math.random().toString(36).slice(2);
        function Wp(e) {
            if (!e[$o]) {
                e[$o] = !0,
                Db.forEach(function(n) {
                    n !== "selectionchange" && (rw.has(n) || pm(n, !1, e),
                    pm(n, !0, e))
                });
                var t = e.nodeType === 9 ? e : e.ownerDocument;
                t === null || t[$o] || (t[$o] = !0,
                pm("selectionchange", !1, t))
            }
        }
        i(Wp, "listenToAllSupportedEvents");
        function z_(e, t, n, a) {
            switch (Q_(t)) {
            case 2:
                var r = Rw;
                break;
            case 8:
                r = ww;
                break;
            default:
                r = ah
            }
            n = r.bind(null, t, n, e),
            r = void 0,
            !Cm || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (r = !0),
            a ? r !== void 0 ? e.addEventListener(t, n, {
                capture: !0,
                passive: r
            }) : e.addEventListener(t, n, !0) : r !== void 0 ? e.addEventListener(t, n, {
                passive: r
            }) : e.addEventListener(t, n, !1)
        }
        i(z_, "addTrappedEventListener");
        function hm(e, t, n, a, r) {
            var u = a;
            if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
                e: for (; ; ) {
                    if (a === null)
                        return;
                    var l = a.tag;
                    if (l === 3 || l === 4) {
                        var o = a.stateNode.containerInfo;
                        if (o === r)
                            break;
                        if (l === 4)
                            for (l = a.return; l !== null; ) {
                                var c = l.tag;
                                if ((c === 3 || c === 4) && l.stateNode.containerInfo === r)
                                    return;
                                l = l.return
                            }
                        for (; o !== null; ) {
                            if (l = $r(o),
                            l === null)
                                return;
                            if (c = l.tag,
                            c === 5 || c === 6 || c === 26 || c === 27) {
                                a = u = l;
                                continue e
                            }
                            o = o.parentNode
                        }
                    }
                    a = a.return
                }
            Ub(function() {
                var s = u
                  , y = bp(n)
                  , m = [];
                e: {
                    var d = Fb.get(e);
                    if (d !== void 0) {
                        var g = Xc
                          , T = e;
                        switch (e) {
                        case "keypress":
                            if (rc(n) === 0)
                                break e;
                        case "keydown":
                        case "keyup":
                            g = eR;
                            break;
                        case "focusin":
                            T = "focus",
                            g = kd;
                            break;
                        case "focusout":
                            T = "blur",
                            g = kd;
                            break;
                        case "beforeblur":
                        case "afterblur":
                            g = kd;
                            break;
                        case "click":
                            if (n.button === 2)
                                break e;
                        case "auxclick":
                        case "dblclick":
                        case "mousedown":
                        case "mousemove":
                        case "mouseup":
                        case "mouseout":
                        case "mouseover":
                        case "contextmenu":
                            g = a1;
                            break;
                        case "drag":
                        case "dragend":
                        case "dragenter":
                        case "dragexit":
                        case "dragleave":
                        case "dragover":
                        case "dragstart":
                        case "drop":
                            g = G3;
                            break;
                        case "touchcancel":
                        case "touchend":
                        case "touchmove":
                        case "touchstart":
                            g = aR;
                            break;
                        case Zb:
                        case kb:
                        case Ib:
                            g = X3;
                            break;
                        case Jb:
                            g = iR;
                            break;
                        case "scroll":
                        case "scrollend":
                            g = K3;
                            break;
                        case "wheel":
                            g = lR;
                            break;
                        case "copy":
                        case "cut":
                        case "paste":
                            g = Z3;
                            break;
                        case "gotpointercapture":
                        case "lostpointercapture":
                        case "pointercancel":
                        case "pointerdown":
                        case "pointermove":
                        case "pointerout":
                        case "pointerover":
                        case "pointerup":
                            g = i1;
                            break;
                        case "toggle":
                        case "beforetoggle":
                            g = cR
                        }
                        var A = (t & 4) !== 0
                          , R = !A && (e === "scroll" || e === "scrollend")
                          , p = A ? d !== null ? d + "Capture" : null : d;
                        A = [];
                        for (var f = s, h; f !== null; ) {
                            var v = f;
                            if (h = v.stateNode,
                            v = v.tag,
                            v !== 5 && v !== 26 && v !== 27 || h === null || p === null || (v = Fu(f, p),
                            v != null && A.push(rl(f, v, h))),
                            R)
                                break;
                            f = f.return
                        }
                        0 < A.length && (d = new g(d,T,null,n,y),
                        m.push({
                            event: d,
                            listeners: A
                        }))
                    }
                }
                if ((t & 7) === 0) {
                    e: {
                        if (d = e === "mouseover" || e === "pointerover",
                        g = e === "mouseout" || e === "pointerout",
                        d && n !== Dm && (T = n.relatedTarget || n.fromElement) && ($r(T) || T[xi]))
                            break e;
                        if ((g || d) && (d = y.window === y ? y : (d = y.ownerDocument) ? d.defaultView || d.parentWindow : window,
                        g ? (T = n.relatedTarget || n.toElement,
                        g = s,
                        T = T ? $r(T) : null,
                        T !== null && (R = sl(T),
                        A = T.tag,
                        T !== R || A !== 5 && A !== 27 && A !== 6) && (T = null)) : (g = null,
                        T = s),
                        g !== T)) {
                            if (A = a1,
                            v = "onMouseLeave",
                            p = "onMouseEnter",
                            f = "mouse",
                            (e === "pointerout" || e === "pointerover") && (A = i1,
                            v = "onPointerLeave",
                            p = "onPointerEnter",
                            f = "pointer"),
                            R = g == null ? d : zu(g),
                            h = T == null ? d : zu(T),
                            d = new A(v,f + "leave",g,n,y),
                            d.target = R,
                            d.relatedTarget = h,
                            v = null,
                            $r(y) === s && (A = new A(p,f + "enter",T,n,y),
                            A.target = h,
                            A.relatedTarget = R,
                            v = A),
                            R = v,
                            g && T)
                                t: {
                                    for (A = g,
                                    p = T,
                                    f = 0,
                                    h = A; h; h = Qr(h))
                                        f++;
                                    for (h = 0,
                                    v = p; v; v = Qr(v))
                                        h++;
                                    for (; 0 < f - h; )
                                        A = Qr(A),
                                        f--;
                                    for (; 0 < h - f; )
                                        p = Qr(p),
                                        h--;
                                    for (; f--; ) {
                                        if (A === p || p !== null && A === p.alternate)
                                            break t;
                                        A = Qr(A),
                                        p = Qr(p)
                                    }
                                    A = null
                                }
                            else
                                A = null;
                            g !== null && $1(m, d, g, A, !1),
                            T !== null && R !== null && $1(m, R, T, A, !0)
                        }
                    }
                    e: {
                        if (d = s ? zu(s) : window,
                        g = d.nodeName && d.nodeName.toLowerCase(),
                        g === "select" || g === "input" && d.type === "file")
                            var S = c1;
                        else if (o1(d))
                            if (Gb)
                                S = bR;
                            else {
                                S = gR;
                                var x = yR
                            }
                        else
                            g = d.nodeName,
                            !g || g.toLowerCase() !== "input" || d.type !== "checkbox" && d.type !== "radio" ? s && vp(s.elementType) && (S = c1) : S = vR;
                        if (S && (S = S(e, s))) {
                            Lb(m, S, n, y);
                            break e
                        }
                        x && x(e, d, s),
                        e === "focusout" && s && d.type === "number" && s.memoizedProps.value != null && xm(d, "number", d.value)
                    }
                    switch (x = s ? zu(s) : window,
                    e) {
                    case "focusin":
                        (o1(x) || x.contentEditable === "true") && (ti = x,
                        Nm = s,
                        Bu = null);
                        break;
                    case "focusout":
                        Bu = Nm = ti = null;
                        break;
                    case "mousedown":
                        Rm = !0;
                        break;
                    case "contextmenu":
                    case "mouseup":
                    case "dragend":
                        Rm = !1,
                        m1(m, n, y);
                        break;
                    case "selectionchange":
                        if (_R)
                            break;
                    case "keydown":
                    case "keyup":
                        m1(m, n, y)
                    }
                    var D;
                    if (Op)
                        e: {
                            switch (e) {
                            case "compositionstart":
                                var z = "onCompositionStart";
                                break e;
                            case "compositionend":
                                z = "onCompositionEnd";
                                break e;
                            case "compositionupdate":
                                z = "onCompositionUpdate";
                                break e
                            }
                            z = void 0
                        }
                    else
                        ei ? Pb(e, n) && (z = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (z = "onCompositionStart");
                    z && (Bb && n.locale !== "ko" && (ei || z !== "onCompositionStart" ? z === "onCompositionEnd" && ei && (D = Hb()) : (ma = y,
                    Sp = "value"in ma ? ma.value : ma.textContent,
                    ei = !0)),
                    x = Hc(s, z),
                    0 < x.length && (z = new r1(z,e,null,n,y),
                    m.push({
                        event: z,
                        listeners: x
                    }),
                    D ? z.data = D : (D = Kb(n),
                    D !== null && (z.data = D)))),
                    (D = fR ? dR(e, n) : mR(e, n)) && (z = Hc(s, "onBeforeInput"),
                    0 < z.length && (x = new r1("onBeforeInput","beforeinput",null,n,y),
                    m.push({
                        event: x,
                        listeners: z
                    }),
                    x.data = D)),
                    aw(m, e, s, n, y)
                }
                q_(m, t)
            })
        }
        i(hm, "dispatchEventForPluginEventSystem");
        function rl(e, t, n) {
            return {
                instance: e,
                listener: t,
                currentTarget: n
            }
        }
        i(rl, "createDispatchListener");
        function Hc(e, t) {
            for (var n = t + "Capture", a = []; e !== null; ) {
                var r = e
                  , u = r.stateNode;
                if (r = r.tag,
                r !== 5 && r !== 26 && r !== 27 || u === null || (r = Fu(e, n),
                r != null && a.unshift(rl(e, r, u)),
                r = Fu(e, t),
                r != null && a.push(rl(e, r, u))),
                e.tag === 3)
                    return a;
                e = e.return
            }
            return []
        }
        i(Hc, "accumulateTwoPhaseListeners");
        function Qr(e) {
            if (e === null)
                return null;
            do
                e = e.return;
            while (e && e.tag !== 5 && e.tag !== 27);
            return e || null
        }
        i(Qr, "getParent");
        function $1(e, t, n, a, r) {
            for (var u = t._reactName, l = []; n !== null && n !== a; ) {
                var o = n
                  , c = o.alternate
                  , s = o.stateNode;
                if (o = o.tag,
                c !== null && c === a)
                    break;
                o !== 5 && o !== 26 && o !== 27 || s === null || (c = s,
                r ? (s = Fu(n, u),
                s != null && l.unshift(rl(n, s, c))) : r || (s = Fu(n, u),
                s != null && l.push(rl(n, s, c)))),
                n = n.return
            }
            l.length !== 0 && e.push({
                event: t,
                listeners: l
            })
        }
        i($1, "accumulateEnterLeaveListenersForEvent");
        var iw = /\r\n?/g
          , uw = /\u0000|\uFFFD/g;
        function W1(e) {
            return (typeof e == "string" ? e : "" + e).replace(iw, `
`).replace(uw, "")
        }
        i(W1, "normalizeMarkupForTextOrAttribute");
        function j_(e, t) {
            return t = W1(t),
            W1(e) === t
        }
        i(j_, "checkForUnmatchedText");
        function as() {}
        i(as, "noop$1");
        function te(e, t, n, a, r, u) {
            switch (n) {
            case "children":
                typeof a == "string" ? t === "body" || t === "textarea" && a === "" || vi(e, a) : (typeof a == "number" || typeof a == "bigint") && t !== "body" && vi(e, "" + a);
                break;
            case "className":
                Lo(e, "class", a);
                break;
            case "tabIndex":
                Lo(e, "tabindex", a);
                break;
            case "dir":
            case "role":
            case "viewBox":
            case "width":
            case "height":
                Lo(e, n, a);
                break;
            case "style":
                jb(e, a, u);
                break;
            case "data":
                if (t !== "object") {
                    Lo(e, "data", a);
                    break
                }
            case "src":
            case "href":
                if (a === "" && (t !== "a" || n !== "href")) {
                    e.removeAttribute(n);
                    break
                }
                if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
                    e.removeAttribute(n);
                    break
                }
                a = nc("" + a),
                e.setAttribute(n, a);
                break;
            case "action":
            case "formAction":
                if (typeof a == "function") {
                    e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                    break
                } else
                    typeof u == "function" && (n === "formAction" ? (t !== "input" && te(e, t, "name", r.name, r, null),
                    te(e, t, "formEncType", r.formEncType, r, null),
                    te(e, t, "formMethod", r.formMethod, r, null),
                    te(e, t, "formTarget", r.formTarget, r, null)) : (te(e, t, "encType", r.encType, r, null),
                    te(e, t, "method", r.method, r, null),
                    te(e, t, "target", r.target, r, null)));
                if (a == null || typeof a == "symbol" || typeof a == "boolean") {
                    e.removeAttribute(n);
                    break
                }
                a = nc("" + a),
                e.setAttribute(n, a);
                break;
            case "onClick":
                a != null && (e.onclick = as);
                break;
            case "onScroll":
                a != null && K("scroll", e);
                break;
            case "onScrollEnd":
                a != null && K("scrollend", e);
                break;
            case "dangerouslySetInnerHTML":
                if (a != null) {
                    if (typeof a != "object" || !("__html"in a))
                        throw Error(_(61));
                    if (n = a.__html,
                    n != null) {
                        if (r.children != null)
                            throw Error(_(60));
                        e.innerHTML = n
                    }
                }
                break;
            case "multiple":
                e.multiple = a && typeof a != "function" && typeof a != "symbol";
                break;
            case "muted":
                e.muted = a && typeof a != "function" && typeof a != "symbol";
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "defaultValue":
            case "defaultChecked":
            case "innerHTML":
            case "ref":
                break;
            case "autoFocus":
                break;
            case "xlinkHref":
                if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
                    e.removeAttribute("xlink:href");
                    break
                }
                n = nc("" + a),
                e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
                break;
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
                a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "" + a) : e.removeAttribute(n);
                break;
            case "inert":
            case "allowFullScreen":
            case "async":
            case "autoPlay":
            case "controls":
            case "default":
            case "defer":
            case "disabled":
            case "disablePictureInPicture":
            case "disableRemotePlayback":
            case "formNoValidate":
            case "hidden":
            case "loop":
            case "noModule":
            case "noValidate":
            case "open":
            case "playsInline":
            case "readOnly":
            case "required":
            case "reversed":
            case "scoped":
            case "seamless":
            case "itemScope":
                a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
                break;
            case "capture":
            case "download":
                a === !0 ? e.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
                break;
            case "cols":
            case "rows":
            case "size":
            case "span":
                a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(n, a) : e.removeAttribute(n);
                break;
            case "rowSpan":
            case "start":
                a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(n) : e.setAttribute(n, a);
                break;
            case "popover":
                K("beforetoggle", e),
                K("toggle", e),
                tc(e, "popover", a);
                break;
            case "xlinkActuate":
                Mn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
                break;
            case "xlinkArcrole":
                Mn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
                break;
            case "xlinkRole":
                Mn(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
                break;
            case "xlinkShow":
                Mn(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
                break;
            case "xlinkTitle":
                Mn(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
                break;
            case "xlinkType":
                Mn(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
                break;
            case "xmlBase":
                Mn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
                break;
            case "xmlLang":
                Mn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
                break;
            case "xmlSpace":
                Mn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
                break;
            case "is":
                tc(e, "is", a);
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = B3.get(n) || n,
                tc(e, n, a))
            }
        }
        i(te, "setProp");
        function np(e, t, n, a, r, u) {
            switch (n) {
            case "style":
                jb(e, a, u);
                break;
            case "dangerouslySetInnerHTML":
                if (a != null) {
                    if (typeof a != "object" || !("__html"in a))
                        throw Error(_(61));
                    if (n = a.__html,
                    n != null) {
                        if (r.children != null)
                            throw Error(_(60));
                        e.innerHTML = n
                    }
                }
                break;
            case "children":
                typeof a == "string" ? vi(e, a) : (typeof a == "number" || typeof a == "bigint") && vi(e, "" + a);
                break;
            case "onScroll":
                a != null && K("scroll", e);
                break;
            case "onScrollEnd":
                a != null && K("scrollend", e);
                break;
            case "onClick":
                a != null && (e.onclick = as);
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "innerHTML":
            case "ref":
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                if (!Cb.hasOwnProperty(n))
                    e: {
                        if (n[0] === "o" && n[1] === "n" && (r = n.endsWith("Capture"),
                        t = n.slice(2, r ? n.length - 7 : void 0),
                        u = e[ct] || null,
                        u = u != null ? u[n] : null,
                        typeof u == "function" && e.removeEventListener(t, u, r),
                        typeof a == "function")) {
                            typeof u != "function" && u !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)),
                            e.addEventListener(t, a, r);
                            break e
                        }
                        n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : tc(e, n, a)
                    }
            }
        }
        i(np, "setPropOnCustomElement");
        function Ge(e, t, n) {
            switch (t) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "img":
                K("error", e),
                K("load", e);
                var a = !1, r = !1, u;
                for (u in n)
                    if (n.hasOwnProperty(u)) {
                        var l = n[u];
                        if (l != null)
                            switch (u) {
                            case "src":
                                a = !0;
                                break;
                            case "srcSet":
                                r = !0;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                throw Error(_(137, t));
                            default:
                                te(e, t, u, l, n, null)
                            }
                    }
                r && te(e, t, "srcSet", n.srcSet, n, null),
                a && te(e, t, "src", n.src, n, null);
                return;
            case "input":
                K("invalid", e);
                var o = u = l = r = null
                  , c = null
                  , s = null;
                for (a in n)
                    if (n.hasOwnProperty(a)) {
                        var y = n[a];
                        if (y != null)
                            switch (a) {
                            case "name":
                                r = y;
                                break;
                            case "type":
                                l = y;
                                break;
                            case "checked":
                                c = y;
                                break;
                            case "defaultChecked":
                                s = y;
                                break;
                            case "value":
                                u = y;
                                break;
                            case "defaultValue":
                                o = y;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                if (y != null)
                                    throw Error(_(137, t));
                                break;
                            default:
                                te(e, t, a, y, n, null)
                            }
                    }
                wb(e, u, o, c, s, l, r, !1),
                vc(e);
                return;
            case "select":
                K("invalid", e),
                a = l = u = null;
                for (r in n)
                    if (n.hasOwnProperty(r) && (o = n[r],
                    o != null))
                        switch (r) {
                        case "value":
                            u = o;
                            break;
                        case "defaultValue":
                            l = o;
                            break;
                        case "multiple":
                            a = o;
                        default:
                            te(e, t, r, o, n, null)
                        }
                t = u,
                n = l,
                e.multiple = !!a,
                t != null ? ci(e, !!a, t, !1) : n != null && ci(e, !!a, n, !0);
                return;
            case "textarea":
                K("invalid", e),
                u = r = a = null;
                for (l in n)
                    if (n.hasOwnProperty(l) && (o = n[l],
                    o != null))
                        switch (l) {
                        case "value":
                            a = o;
                            break;
                        case "defaultValue":
                            r = o;
                            break;
                        case "children":
                            u = o;
                            break;
                        case "dangerouslySetInnerHTML":
                            if (o != null)
                                throw Error(_(91));
                            break;
                        default:
                            te(e, t, l, o, n, null)
                        }
                zb(e, a, r, u),
                vc(e);
                return;
            case "option":
                for (c in n)
                    if (n.hasOwnProperty(c) && (a = n[c],
                    a != null))
                        switch (c) {
                        case "selected":
                            e.selected = a && typeof a != "function" && typeof a != "symbol";
                            break;
                        default:
                            te(e, t, c, a, n, null)
                        }
                return;
            case "dialog":
                K("beforetoggle", e),
                K("toggle", e),
                K("cancel", e),
                K("close", e);
                break;
            case "iframe":
            case "object":
                K("load", e);
                break;
            case "video":
            case "audio":
                for (a = 0; a < al.length; a++)
                    K(al[a], e);
                break;
            case "image":
                K("error", e),
                K("load", e);
                break;
            case "details":
                K("toggle", e);
                break;
            case "embed":
            case "source":
            case "link":
                K("error", e),
                K("load", e);
            case "area":
            case "base":
            case "br":
            case "col":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "track":
            case "wbr":
            case "menuitem":
                for (s in n)
                    if (n.hasOwnProperty(s) && (a = n[s],
                    a != null))
                        switch (s) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(_(137, t));
                        default:
                            te(e, t, s, a, n, null)
                        }
                return;
            default:
                if (vp(t)) {
                    for (y in n)
                        n.hasOwnProperty(y) && (a = n[y],
                        a !== void 0 && np(e, t, y, a, n, void 0));
                    return
                }
            }
            for (o in n)
                n.hasOwnProperty(o) && (a = n[o],
                a != null && te(e, t, o, a, n, null))
        }
        i(Ge, "setInitialProperties");
        function lw(e, t, n, a) {
            switch (t) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "input":
                var r = null
                  , u = null
                  , l = null
                  , o = null
                  , c = null
                  , s = null
                  , y = null;
                for (g in n) {
                    var m = n[g];
                    if (n.hasOwnProperty(g) && m != null)
                        switch (g) {
                        case "checked":
                            break;
                        case "value":
                            break;
                        case "defaultValue":
                            c = m;
                        default:
                            a.hasOwnProperty(g) || te(e, t, g, null, a, m)
                        }
                }
                for (var d in a) {
                    var g = a[d];
                    if (m = n[d],
                    a.hasOwnProperty(d) && (g != null || m != null))
                        switch (d) {
                        case "type":
                            u = g;
                            break;
                        case "name":
                            r = g;
                            break;
                        case "checked":
                            s = g;
                            break;
                        case "defaultChecked":
                            y = g;
                            break;
                        case "value":
                            l = g;
                            break;
                        case "defaultValue":
                            o = g;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (g != null)
                                throw Error(_(137, t));
                            break;
                        default:
                            g !== m && te(e, t, d, g, a, m)
                        }
                }
                Mm(e, l, o, c, s, y, u, r);
                return;
            case "select":
                g = l = o = d = null;
                for (u in n)
                    if (c = n[u],
                    n.hasOwnProperty(u) && c != null)
                        switch (u) {
                        case "value":
                            break;
                        case "multiple":
                            g = c;
                        default:
                            a.hasOwnProperty(u) || te(e, t, u, null, a, c)
                        }
                for (r in a)
                    if (u = a[r],
                    c = n[r],
                    a.hasOwnProperty(r) && (u != null || c != null))
                        switch (r) {
                        case "value":
                            d = u;
                            break;
                        case "defaultValue":
                            o = u;
                            break;
                        case "multiple":
                            l = u;
                        default:
                            u !== c && te(e, t, r, u, a, c)
                        }
                t = o,
                n = l,
                a = g,
                d != null ? ci(e, !!n, d, !1) : !!a != !!n && (t != null ? ci(e, !!n, t, !0) : ci(e, !!n, n ? [] : "", !1));
                return;
            case "textarea":
                g = d = null;
                for (o in n)
                    if (r = n[o],
                    n.hasOwnProperty(o) && r != null && !a.hasOwnProperty(o))
                        switch (o) {
                        case "value":
                            break;
                        case "children":
                            break;
                        default:
                            te(e, t, o, null, a, r)
                        }
                for (l in a)
                    if (r = a[l],
                    u = n[l],
                    a.hasOwnProperty(l) && (r != null || u != null))
                        switch (l) {
                        case "value":
                            d = r;
                            break;
                        case "defaultValue":
                            g = r;
                            break;
                        case "children":
                            break;
                        case "dangerouslySetInnerHTML":
                            if (r != null)
                                throw Error(_(91));
                            break;
                        default:
                            r !== u && te(e, t, l, r, a, u)
                        }
                qb(e, d, g);
                return;
            case "option":
                for (var T in n)
                    if (d = n[T],
                    n.hasOwnProperty(T) && d != null && !a.hasOwnProperty(T))
                        switch (T) {
                        case "selected":
                            e.selected = !1;
                            break;
                        default:
                            te(e, t, T, null, a, d)
                        }
                for (c in a)
                    if (d = a[c],
                    g = n[c],
                    a.hasOwnProperty(c) && d !== g && (d != null || g != null))
                        switch (c) {
                        case "selected":
                            e.selected = d && typeof d != "function" && typeof d != "symbol";
                            break;
                        default:
                            te(e, t, c, d, a, g)
                        }
                return;
            case "img":
            case "link":
            case "area":
            case "base":
            case "br":
            case "col":
            case "embed":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "source":
            case "track":
            case "wbr":
            case "menuitem":
                for (var A in n)
                    d = n[A],
                    n.hasOwnProperty(A) && d != null && !a.hasOwnProperty(A) && te(e, t, A, null, a, d);
                for (s in a)
                    if (d = a[s],
                    g = n[s],
                    a.hasOwnProperty(s) && d !== g && (d != null || g != null))
                        switch (s) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (d != null)
                                throw Error(_(137, t));
                            break;
                        default:
                            te(e, t, s, d, a, g)
                        }
                return;
            default:
                if (vp(t)) {
                    for (var R in n)
                        d = n[R],
                        n.hasOwnProperty(R) && d !== void 0 && !a.hasOwnProperty(R) && np(e, t, R, void 0, a, d);
                    for (y in a)
                        d = a[y],
                        g = n[y],
                        !a.hasOwnProperty(y) || d === g || d === void 0 && g === void 0 || np(e, t, y, d, a, g);
                    return
                }
            }
            for (var p in n)
                d = n[p],
                n.hasOwnProperty(p) && d != null && !a.hasOwnProperty(p) && te(e, t, p, null, a, d);
            for (m in a)
                d = a[m],
                g = n[m],
                !a.hasOwnProperty(m) || d === g || d == null && g == null || te(e, t, m, d, a, g)
        }
        i(lw, "updateProperties");
        var ap = null
          , rp = null;
        function Bc(e) {
            return e.nodeType === 9 ? e : e.ownerDocument
        }
        i(Bc, "getOwnerDocumentFromRootContainer");
        function eb(e) {
            switch (e) {
            case "http://www.w3.org/2000/svg":
                return 1;
            case "http://www.w3.org/1998/Math/MathML":
                return 2;
            default:
                return 0
            }
        }
        i(eb, "getOwnHostContext");
        function U_(e, t) {
            if (e === 0)
                switch (t) {
                case "svg":
                    return 1;
                case "math":
                    return 2;
                default:
                    return 0
                }
            return e === 1 && t === "foreignObject" ? 0 : e
        }
        i(U_, "getChildHostContextProd");
        function ip(e, t) {
            return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
        }
        i(ip, "shouldSetTextContent");
        var ym = null;
        function ow() {
            var e = window.event;
            return e && e.type === "popstate" ? e === ym ? !1 : (ym = e,
            !0) : (ym = null,
            !1)
        }
        i(ow, "shouldAttemptEagerTransition");
        var H_ = typeof setTimeout == "function" ? setTimeout : void 0
          , cw = typeof clearTimeout == "function" ? clearTimeout : void 0
          , tb = typeof Promise == "function" ? Promise : void 0
          , sw = typeof queueMicrotask == "function" ? queueMicrotask : typeof tb < "u" ? function(e) {
            return tb.resolve(null).then(e).catch(fw)
        }
        : H_;
        function fw(e) {
            setTimeout(function() {
                throw e
            })
        }
        i(fw, "handleErrorInNextTick");
        function Da(e) {
            return e === "head"
        }
        i(Da, "isSingletonScope");
        function nb(e, t) {
            var n = t
              , a = 0
              , r = 0;
            do {
                var u = n.nextSibling;
                if (e.removeChild(n),
                u && u.nodeType === 8)
                    if (n = u.data,
                    n === "/$") {
                        if (0 < a && 8 > a) {
                            n = a;
                            var l = e.ownerDocument;
                            if (n & 1 && Iu(l.documentElement),
                            n & 2 && Iu(l.body),
                            n & 4)
                                for (n = l.head,
                                Iu(n),
                                l = n.firstChild; l; ) {
                                    var o = l.nextSibling
                                      , c = l.nodeName;
                                    l[pl] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && l.rel.toLowerCase() === "stylesheet" || n.removeChild(l),
                                    l = o
                                }
                        }
                        if (r === 0) {
                            e.removeChild(u),
                            cl(t);
                            return
                        }
                        r--
                    } else
                        n === "$" || n === "$?" || n === "$!" ? r++ : a = n.charCodeAt(0) - 48;
                else
                    a = 0;
                n = u
            } while (n);
            cl(t)
        }
        i(nb, "clearSuspenseBoundary");
        function up(e) {
            var t = e.firstChild;
            for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
                var n = t;
                switch (t = t.nextSibling,
                n.nodeName) {
                case "HTML":
                case "HEAD":
                case "BODY":
                    up(n),
                    gp(n);
                    continue;
                case "SCRIPT":
                case "STYLE":
                    continue;
                case "LINK":
                    if (n.rel.toLowerCase() === "stylesheet")
                        continue
                }
                e.removeChild(n)
            }
        }
        i(up, "clearContainerSparingly");
        function dw(e, t, n, a) {
            for (; e.nodeType === 1; ) {
                var r = n;
                if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                    if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
                        break
                } else if (a) {
                    if (!e[pl])
                        switch (t) {
                        case "meta":
                            if (!e.hasAttribute("itemprop"))
                                break;
                            return e;
                        case "link":
                            if (u = e.getAttribute("rel"),
                            u === "stylesheet" && e.hasAttribute("data-precedence"))
                                break;
                            if (u !== r.rel || e.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || e.getAttribute("title") !== (r.title == null ? null : r.title))
                                break;
                            return e;
                        case "style":
                            if (e.hasAttribute("data-precedence"))
                                break;
                            return e;
                        case "script":
                            if (u = e.getAttribute("src"),
                            (u !== (r.src == null ? null : r.src) || e.getAttribute("type") !== (r.type == null ? null : r.type) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                                break;
                            return e;
                        default:
                            return e
                        }
                } else if (t === "input" && e.type === "hidden") {
                    var u = r.name == null ? null : "" + r.name;
                    if (r.type === "hidden" && e.getAttribute("name") === u)
                        return e
                } else
                    return e;
                if (e = Ft(e.nextSibling),
                e === null)
                    break
            }
            return null
        }
        i(dw, "canHydrateInstance");
        function mw(e, t, n) {
            if (t === "")
                return null;
            for (; e.nodeType !== 3; )
                if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Ft(e.nextSibling),
                e === null))
                    return null;
            return e
        }
        i(mw, "canHydrateTextInstance");
        function lp(e) {
            return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState === "complete"
        }
        i(lp, "isSuspenseInstanceFallback");
        function pw(e, t) {
            var n = e.ownerDocument;
            if (e.data !== "$?" || n.readyState === "complete")
                t();
            else {
                var a = i(function() {
                    t(),
                    n.removeEventListener("DOMContentLoaded", a)
                }, "listener");
                n.addEventListener("DOMContentLoaded", a),
                e._reactRetry = a
            }
        }
        i(pw, "registerSuspenseInstanceRetry");
        function Ft(e) {
            for (; e != null; e = e.nextSibling) {
                var t = e.nodeType;
                if (t === 1 || t === 3)
                    break;
                if (t === 8) {
                    if (t = e.data,
                    t === "$" || t === "$!" || t === "$?" || t === "F!" || t === "F")
                        break;
                    if (t === "/$")
                        return null
                }
            }
            return e
        }
        i(Ft, "getNextHydratable");
        var op = null;
        function ab(e) {
            e = e.previousSibling;
            for (var t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "$" || n === "$!" || n === "$?") {
                        if (t === 0)
                            return e;
                        t--
                    } else
                        n === "/$" && t++
                }
                e = e.previousSibling
            }
            return null
        }
        i(ab, "getParentSuspenseInstance");
        function B_(e, t, n) {
            switch (t = Bc(n),
            e) {
            case "html":
                if (e = t.documentElement,
                !e)
                    throw Error(_(452));
                return e;
            case "head":
                if (e = t.head,
                !e)
                    throw Error(_(453));
                return e;
            case "body":
                if (e = t.body,
                !e)
                    throw Error(_(454));
                return e;
            default:
                throw Error(_(451))
            }
        }
        i(B_, "resolveSingletonInstance");
        function Iu(e) {
            for (var t = e.attributes; t.length; )
                e.removeAttributeNode(t[0]);
            gp(e)
        }
        i(Iu, "releaseSingletonInstance");
        var Gt = new Map
          , rb = new Set;
        function Pc(e) {
            return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument
        }
        i(Pc, "getHoistableRoot");
        var Ln = J.d;
        J.d = {
            f: hw,
            r: yw,
            D: gw,
            C: vw,
            L: bw,
            m: Sw,
            X: Ow,
            S: _w,
            M: Ew
        };
        function hw() {
            var e = Ln.f()
              , t = es();
            return e || t
        }
        i(hw, "flushSyncWork");
        function yw(e) {
            var t = Di(e);
            t !== null && t.tag === 5 && t.type === "form" ? RS(t) : Ln.r(e)
        }
        i(yw, "requestFormReset");
        var Ri = typeof document > "u" ? null : document;
        function P_(e, t, n) {
            var a = Ri;
            if (a && typeof t == "string" && t) {
                var r = Bt(t);
                r = 'link[rel="' + e + '"][href="' + r + '"]',
                typeof n == "string" && (r += '[crossorigin="' + n + '"]'),
                rb.has(r) || (rb.add(r),
                e = {
                    rel: e,
                    crossOrigin: n,
                    href: t
                },
                a.querySelector(r) === null && (t = a.createElement("link"),
                Ge(t, "link", e),
                je(t),
                a.head.appendChild(t)))
            }
        }
        i(P_, "preconnectAs");
        function gw(e) {
            Ln.D(e),
            P_("dns-prefetch", e, null)
        }
        i(gw, "prefetchDNS");
        function vw(e, t) {
            Ln.C(e, t),
            P_("preconnect", e, t)
        }
        i(vw, "preconnect");
        function bw(e, t, n) {
            Ln.L(e, t, n);
            var a = Ri;
            if (a && e && t) {
                var r = 'link[rel="preload"][as="' + Bt(t) + '"]';
                t === "image" && n && n.imageSrcSet ? (r += '[imagesrcset="' + Bt(n.imageSrcSet) + '"]',
                typeof n.imageSizes == "string" && (r += '[imagesizes="' + Bt(n.imageSizes) + '"]')) : r += '[href="' + Bt(e) + '"]';
                var u = r;
                switch (t) {
                case "style":
                    u = Mi(e);
                    break;
                case "script":
                    u = wi(e)
                }
                Gt.has(u) || (e = le({
                    rel: "preload",
                    href: t === "image" && n && n.imageSrcSet ? void 0 : e,
                    as: t
                }, n),
                Gt.set(u, e),
                a.querySelector(r) !== null || t === "style" && a.querySelector(Tl(u)) || t === "script" && a.querySelector(Al(u)) || (t = a.createElement("link"),
                Ge(t, "link", e),
                je(t),
                a.head.appendChild(t)))
            }
        }
        i(bw, "preload");
        function Sw(e, t) {
            Ln.m(e, t);
            var n = Ri;
            if (n && e) {
                var a = t && typeof t.as == "string" ? t.as : "script"
                  , r = 'link[rel="modulepreload"][as="' + Bt(a) + '"][href="' + Bt(e) + '"]'
                  , u = r;
                switch (a) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    u = wi(e)
                }
                if (!Gt.has(u) && (e = le({
                    rel: "modulepreload",
                    href: e
                }, t),
                Gt.set(u, e),
                n.querySelector(r) === null)) {
                    switch (a) {
                    case "audioworklet":
                    case "paintworklet":
                    case "serviceworker":
                    case "sharedworker":
                    case "worker":
                    case "script":
                        if (n.querySelector(Al(u)))
                            return
                    }
                    a = n.createElement("link"),
                    Ge(a, "link", e),
                    je(a),
                    n.head.appendChild(a)
                }
            }
        }
        i(Sw, "preloadModule");
        function _w(e, t, n) {
            Ln.S(e, t, n);
            var a = Ri;
            if (a && e) {
                var r = oi(a).hoistableStyles
                  , u = Mi(e);
                t = t || "default";
                var l = r.get(u);
                if (!l) {
                    var o = {
                        loading: 0,
                        preload: null
                    };
                    if (l = a.querySelector(Tl(u)))
                        o.loading = 5;
                    else {
                        e = le({
                            rel: "stylesheet",
                            href: e,
                            "data-precedence": t
                        }, n),
                        (n = Gt.get(u)) && eh(e, n);
                        var c = l = a.createElement("link");
                        je(c),
                        Ge(c, "link", e),
                        c._p = new Promise(function(s, y) {
                            c.onload = s,
                            c.onerror = y
                        }
                        ),
                        c.addEventListener("load", function() {
                            o.loading |= 1
                        }),
                        c.addEventListener("error", function() {
                            o.loading |= 2
                        }),
                        o.loading |= 4,
                        fc(l, t, a)
                    }
                    l = {
                        type: "stylesheet",
                        instance: l,
                        count: 1,
                        state: o
                    },
                    r.set(u, l)
                }
            }
        }
        i(_w, "preinitStyle");
        function Ow(e, t) {
            Ln.X(e, t);
            var n = Ri;
            if (n && e) {
                var a = oi(n).hoistableScripts
                  , r = wi(e)
                  , u = a.get(r);
                u || (u = n.querySelector(Al(r)),
                u || (e = le({
                    src: e,
                    async: !0
                }, t),
                (t = Gt.get(r)) && th(e, t),
                u = n.createElement("script"),
                je(u),
                Ge(u, "link", e),
                n.head.appendChild(u)),
                u = {
                    type: "script",
                    instance: u,
                    count: 1,
                    state: null
                },
                a.set(r, u))
            }
        }
        i(Ow, "preinitScript");
        function Ew(e, t) {
            Ln.M(e, t);
            var n = Ri;
            if (n && e) {
                var a = oi(n).hoistableScripts
                  , r = wi(e)
                  , u = a.get(r);
                u || (u = n.querySelector(Al(r)),
                u || (e = le({
                    src: e,
                    async: !0,
                    type: "module"
                }, t),
                (t = Gt.get(r)) && th(e, t),
                u = n.createElement("script"),
                je(u),
                Ge(u, "link", e),
                n.head.appendChild(u)),
                u = {
                    type: "script",
                    instance: u,
                    count: 1,
                    state: null
                },
                a.set(r, u))
            }
        }
        i(Ew, "preinitModuleScript");
        function ib(e, t, n, a) {
            var r = (r = ya.current) ? Pc(r) : null;
            if (!r)
                throw Error(_(446));
            switch (e) {
            case "meta":
            case "title":
                return null;
            case "style":
                return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Mi(n.href),
                n = oi(r).hoistableStyles,
                a = n.get(t),
                a || (a = {
                    type: "style",
                    instance: null,
                    count: 0,
                    state: null
                },
                n.set(t, a)),
                a) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            case "link":
                if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
                    e = Mi(n.href);
                    var u = oi(r).hoistableStyles
                      , l = u.get(e);
                    if (l || (r = r.ownerDocument || r,
                    l = {
                        type: "stylesheet",
                        instance: null,
                        count: 0,
                        state: {
                            loading: 0,
                            preload: null
                        }
                    },
                    u.set(e, l),
                    (u = r.querySelector(Tl(e))) && !u._p && (l.instance = u,
                    l.state.loading = 5),
                    Gt.has(e) || (n = {
                        rel: "preload",
                        as: "style",
                        href: n.href,
                        crossOrigin: n.crossOrigin,
                        integrity: n.integrity,
                        media: n.media,
                        hrefLang: n.hrefLang,
                        referrerPolicy: n.referrerPolicy
                    },
                    Gt.set(e, n),
                    u || Tw(r, e, n, l.state))),
                    t && a === null)
                        throw Error(_(528, ""));
                    return l
                }
                if (t && a !== null)
                    throw Error(_(529, ""));
                return null;
            case "script":
                return t = n.async,
                n = n.src,
                typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = wi(n),
                n = oi(r).hoistableScripts,
                a = n.get(t),
                a || (a = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null
                },
                n.set(t, a)),
                a) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            default:
                throw Error(_(444, e))
            }
        }
        i(ib, "getResource");
        function Mi(e) {
            return 'href="' + Bt(e) + '"'
        }
        i(Mi, "getStyleKey");
        function Tl(e) {
            return 'link[rel="stylesheet"][' + e + "]"
        }
        i(Tl, "getStylesheetSelectorFromKey");
        function K_(e) {
            return le({}, e, {
                "data-precedence": e.precedence,
                precedence: null
            })
        }
        i(K_, "stylesheetPropsFromRawProps");
        function Tw(e, t, n, a) {
            e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? a.loading = 1 : (t = e.createElement("link"),
            a.preload = t,
            t.addEventListener("load", function() {
                return a.loading |= 1
            }),
            t.addEventListener("error", function() {
                return a.loading |= 2
            }),
            Ge(t, "link", n),
            je(t),
            e.head.appendChild(t))
        }
        i(Tw, "preloadStylesheet");
        function wi(e) {
            return '[src="' + Bt(e) + '"]'
        }
        i(wi, "getScriptKey");
        function Al(e) {
            return "script[async]" + e
        }
        i(Al, "getScriptSelectorFromKey");
        function ub(e, t, n) {
            if (t.count++,
            t.instance === null)
                switch (t.type) {
                case "style":
                    var a = e.querySelector('style[data-href~="' + Bt(n.href) + '"]');
                    if (a)
                        return t.instance = a,
                        je(a),
                        a;
                    var r = le({}, n, {
                        "data-href": n.href,
                        "data-precedence": n.precedence,
                        href: null,
                        precedence: null
                    });
                    return a = (e.ownerDocument || e).createElement("style"),
                    je(a),
                    Ge(a, "style", r),
                    fc(a, n.precedence, e),
                    t.instance = a;
                case "stylesheet":
                    r = Mi(n.href);
                    var u = e.querySelector(Tl(r));
                    if (u)
                        return t.state.loading |= 4,
                        t.instance = u,
                        je(u),
                        u;
                    a = K_(n),
                    (r = Gt.get(r)) && eh(a, r),
                    u = (e.ownerDocument || e).createElement("link"),
                    je(u);
                    var l = u;
                    return l._p = new Promise(function(o, c) {
                        l.onload = o,
                        l.onerror = c
                    }
                    ),
                    Ge(u, "link", a),
                    t.state.loading |= 4,
                    fc(u, n.precedence, e),
                    t.instance = u;
                case "script":
                    return u = wi(n.src),
                    (r = e.querySelector(Al(u))) ? (t.instance = r,
                    je(r),
                    r) : (a = n,
                    (r = Gt.get(u)) && (a = le({}, n),
                    th(a, r)),
                    e = e.ownerDocument || e,
                    r = e.createElement("script"),
                    je(r),
                    Ge(r, "link", a),
                    e.head.appendChild(r),
                    t.instance = r);
                case "void":
                    return null;
                default:
                    throw Error(_(443, t.type))
                }
            else
                t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance,
                t.state.loading |= 4,
                fc(a, n.precedence, e));
            return t.instance
        }
        i(ub, "acquireResource");
        function fc(e, t, n) {
            for (var a = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), r = a.length ? a[a.length - 1] : null, u = r, l = 0; l < a.length; l++) {
                var o = a[l];
                if (o.dataset.precedence === t)
                    u = o;
                else if (u !== r)
                    break
            }
            u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = n.nodeType === 9 ? n.head : n,
            t.insertBefore(e, t.firstChild))
        }
        i(fc, "insertStylesheet");
        function eh(e, t) {
            e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
            e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
            e.title == null && (e.title = t.title)
        }
        i(eh, "adoptPreloadPropsForStylesheet");
        function th(e, t) {
            e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
            e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
            e.integrity == null && (e.integrity = t.integrity)
        }
        i(th, "adoptPreloadPropsForScript");
        var dc = null;
        function lb(e, t, n) {
            if (dc === null) {
                var a = new Map
                  , r = dc = new Map;
                r.set(n, a)
            } else
                r = dc,
                a = r.get(n),
                a || (a = new Map,
                r.set(n, a));
            if (a.has(e))
                return a;
            for (a.set(e, null),
            n = n.getElementsByTagName(e),
            r = 0; r < n.length; r++) {
                var u = n[r];
                if (!(u[pl] || u[Ze] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
                    var l = u.getAttribute(t) || "";
                    l = e + l;
                    var o = a.get(l);
                    o ? o.push(u) : a.set(l, [u])
                }
            }
            return a
        }
        i(lb, "getHydratableHoistableCache");
        function ob(e, t, n) {
            e = e.ownerDocument || e,
            e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null)
        }
        i(ob, "mountHoistable");
        function Aw(e, t, n) {
            if (n === 1 || t.itemProp != null)
                return !1;
            switch (e) {
            case "meta":
            case "title":
                return !0;
            case "style":
                if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
                    break;
                return !0;
            case "link":
                if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
                    break;
                switch (t.rel) {
                case "stylesheet":
                    return e = t.disabled,
                    typeof t.precedence == "string" && e == null;
                default:
                    return !0
                }
            case "script":
                if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
                    return !0
            }
            return !1
        }
        i(Aw, "isHostHoistableType");
        function L_(e) {
            return !(e.type === "stylesheet" && (e.state.loading & 3) === 0)
        }
        i(L_, "preloadResource");
        var il = null;
        function Mw() {}
        i(Mw, "noop");
        function xw(e, t, n) {
            if (il === null)
                throw Error(_(475));
            var a = il;
            if (t.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (t.state.loading & 4) === 0) {
                if (t.instance === null) {
                    var r = Mi(n.href)
                      , u = e.querySelector(Tl(r));
                    if (u) {
                        e = u._p,
                        e !== null && typeof e == "object" && typeof e.then == "function" && (a.count++,
                        a = Kc.bind(a),
                        e.then(a, a)),
                        t.state.loading |= 4,
                        t.instance = u,
                        je(u);
                        return
                    }
                    u = e.ownerDocument || e,
                    n = K_(n),
                    (r = Gt.get(r)) && eh(n, r),
                    u = u.createElement("link"),
                    je(u);
                    var l = u;
                    l._p = new Promise(function(o, c) {
                        l.onload = o,
                        l.onerror = c
                    }
                    ),
                    Ge(u, "link", n),
                    t.instance = u
                }
                a.stylesheets === null && (a.stylesheets = new Map),
                a.stylesheets.set(t, e),
                (e = t.state.preload) && (t.state.loading & 3) === 0 && (a.count++,
                t = Kc.bind(a),
                e.addEventListener("load", t),
                e.addEventListener("error", t))
            }
        }
        i(xw, "suspendResource");
        function Dw() {
            if (il === null)
                throw Error(_(475));
            var e = il;
            return e.stylesheets && e.count === 0 && cp(e, e.stylesheets),
            0 < e.count ? function(t) {
                var n = setTimeout(function() {
                    if (e.stylesheets && cp(e, e.stylesheets),
                    e.unsuspend) {
                        var a = e.unsuspend;
                        e.unsuspend = null,
                        a()
                    }
                }, 6e4);
                return e.unsuspend = t,
                function() {
                    e.unsuspend = null,
                    clearTimeout(n)
                }
            }
            : null
        }
        i(Dw, "waitForCommitToBeReady");
        function Kc() {
            if (this.count--,
            this.count === 0) {
                if (this.stylesheets)
                    cp(this, this.stylesheets);
                else if (this.unsuspend) {
                    var e = this.unsuspend;
                    this.unsuspend = null,
                    e()
                }
            }
        }
        i(Kc, "onUnsuspend");
        var Lc = null;
        function cp(e, t) {
            e.stylesheets = null,
            e.unsuspend !== null && (e.count++,
            Lc = new Map,
            t.forEach(Cw, e),
            Lc = null,
            Kc.call(e))
        }
        i(cp, "insertSuspendedStylesheets");
        function Cw(e, t) {
            if (!(t.state.loading & 4)) {
                var n = Lc.get(e);
                if (n)
                    var a = n.get(null);
                else {
                    n = new Map,
                    Lc.set(e, n);
                    for (var r = e.querySelectorAll("link[data-precedence],style[data-precedence]"), u = 0; u < r.length; u++) {
                        var l = r[u];
                        (l.nodeName === "LINK" || l.getAttribute("media") !== "not all") && (n.set(l.dataset.precedence, l),
                        a = l)
                    }
                    a && n.set(null, a)
                }
                r = t.instance,
                l = r.getAttribute("data-precedence"),
                u = n.get(l) || a,
                u === a && n.set(null, r),
                n.set(l, r),
                this.count++,
                a = Kc.bind(this),
                r.addEventListener("load", a),
                r.addEventListener("error", a),
                u ? u.parentNode.insertBefore(r, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e,
                e.insertBefore(r, e.firstChild)),
                t.state.loading |= 4
            }
        }
        i(Cw, "insertStylesheetIntoRoot");
        var ul = {
            $$typeof: Nn,
            Provider: null,
            Consumer: null,
            _currentValue: tr,
            _currentValue2: tr,
            _threadCount: 0
        };
        function Nw(e, t, n, a, r, u, l, o) {
            this.tag = 1,
            this.containerInfo = e,
            this.pingCache = this.current = this.pendingChildren = null,
            this.timeoutHandle = -1,
            this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
            this.callbackPriority = 0,
            this.expirationTimes = Ld(-1),
            this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
            this.entanglements = Ld(0),
            this.hiddenUpdates = Ld(null),
            this.identifierPrefix = a,
            this.onUncaughtError = r,
            this.onCaughtError = u,
            this.onRecoverableError = l,
            this.pooledCache = null,
            this.pooledCacheLanes = 0,
            this.formState = o,
            this.incompleteTransitions = new Map
        }
        i(Nw, "FiberRootNode");
        function G_(e, t, n, a, r, u, l, o, c, s, y, m) {
            return e = new Nw(e,t,n,l,o,c,s,m),
            t = 1,
            u === !0 && (t |= 24),
            u = bt(3, null, null, t),
            e.current = u,
            u.stateNode = e,
            t = Cp(),
            t.refCount++,
            e.pooledCache = t,
            t.refCount++,
            u.memoizedState = {
                element: a,
                isDehydrated: n,
                cache: t
            },
            Rp(u),
            e
        }
        i(G_, "createFiberRoot");
        function V_(e) {
            return e ? (e = ri,
            e) : ri
        }
        i(V_, "getContextForSubtree");
        function Y_(e, t, n, a, r, u) {
            r = V_(r),
            a.context === null ? a.context = r : a.pendingContext = r,
            a = ga(t),
            a.payload = {
                element: n
            },
            u = u === void 0 ? null : u,
            u !== null && (a.callback = u),
            n = va(e, a, t),
            n !== null && (Et(n, e, t),
            Lu(n, e, t))
        }
        i(Y_, "updateContainerImpl");
        function cb(e, t) {
            if (e = e.memoizedState,
            e !== null && e.dehydrated !== null) {
                var n = e.retryLane;
                e.retryLane = n !== 0 && n < t ? n : t
            }
        }
        i(cb, "markRetryLaneImpl");
        function nh(e, t) {
            cb(e, t),
            (e = e.alternate) && cb(e, t)
        }
        i(nh, "markRetryLaneIfNotHydrated");
        function X_(e) {
            if (e.tag === 13) {
                var t = Ci(e, 67108864);
                t !== null && Et(t, e, 67108864),
                nh(e, 67108864)
            }
        }
        i(X_, "attemptContinuousHydration");
        var Gc = !0;
        function Rw(e, t, n, a) {
            var r = j.T;
            j.T = null;
            var u = J.p;
            try {
                J.p = 2,
                ah(e, t, n, a)
            } finally {
                J.p = u,
                j.T = r
            }
        }
        i(Rw, "dispatchDiscreteEvent");
        function ww(e, t, n, a) {
            var r = j.T;
            j.T = null;
            var u = J.p;
            try {
                J.p = 8,
                ah(e, t, n, a)
            } finally {
                J.p = u,
                j.T = r
            }
        }
        i(ww, "dispatchContinuousEvent");
        function ah(e, t, n, a) {
            if (Gc) {
                var r = sp(a);
                if (r === null)
                    hm(e, t, a, Vc, n),
                    sb(e, a);
                else if (zw(r, e, t, n, a))
                    a.stopPropagation();
                else if (sb(e, a),
                t & 4 && -1 < qw.indexOf(e)) {
                    for (; r !== null; ) {
                        var u = Di(r);
                        if (u !== null)
                            switch (u.tag) {
                            case 3:
                                if (u = u.stateNode,
                                u.current.memoizedState.isDehydrated) {
                                    var l = $a(u.pendingLanes);
                                    if (l !== 0) {
                                        var o = u;
                                        for (o.pendingLanes |= 2,
                                        o.entangledLanes |= 2; l; ) {
                                            var c = 1 << 31 - _t(l);
                                            o.entanglements[1] |= c,
                                            l &= ~c
                                        }
                                        hn(u),
                                        (W & 6) === 0 && (qc = dn() + 500,
                                        El(0, !1))
                                    }
                                }
                                break;
                            case 13:
                                o = Ci(u, 2),
                                o !== null && Et(o, u, 2),
                                es(),
                                nh(u, 2)
                            }
                        if (u = sp(a),
                        u === null && hm(e, t, a, Vc, n),
                        u === r)
                            break;
                        r = u
                    }
                    r !== null && a.stopPropagation()
                } else
                    hm(e, t, a, null, n)
            }
        }
        i(ah, "dispatchEvent");
        function sp(e) {
            return e = bp(e),
            rh(e)
        }
        i(sp, "findInstanceBlockingEvent");
        var Vc = null;
        function rh(e) {
            if (Vc = null,
            e = $r(e),
            e !== null) {
                var t = sl(e);
                if (t === null)
                    e = null;
                else {
                    var n = t.tag;
                    if (n === 13) {
                        if (e = yb(t),
                        e !== null)
                            return e;
                        e = null
                    } else if (n === 3) {
                        if (t.stateNode.current.memoizedState.isDehydrated)
                            return t.tag === 3 ? t.stateNode.containerInfo : null;
                        e = null
                    } else
                        t !== e && (e = null)
                }
            }
            return Vc = e,
            null
        }
        i(rh, "findInstanceBlockingTarget");
        function Q_(e) {
            switch (e) {
            case "beforetoggle":
            case "cancel":
            case "click":
            case "close":
            case "contextmenu":
            case "copy":
            case "cut":
            case "auxclick":
            case "dblclick":
            case "dragend":
            case "dragstart":
            case "drop":
            case "focusin":
            case "focusout":
            case "input":
            case "invalid":
            case "keydown":
            case "keypress":
            case "keyup":
            case "mousedown":
            case "mouseup":
            case "paste":
            case "pause":
            case "play":
            case "pointercancel":
            case "pointerdown":
            case "pointerup":
            case "ratechange":
            case "reset":
            case "resize":
            case "seeked":
            case "submit":
            case "toggle":
            case "touchcancel":
            case "touchend":
            case "touchstart":
            case "volumechange":
            case "change":
            case "selectionchange":
            case "textInput":
            case "compositionstart":
            case "compositionend":
            case "compositionupdate":
            case "beforeblur":
            case "afterblur":
            case "beforeinput":
            case "blur":
            case "fullscreenchange":
            case "focus":
            case "hashchange":
            case "popstate":
            case "select":
            case "selectstart":
                return 2;
            case "drag":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "mousemove":
            case "mouseout":
            case "mouseover":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "scroll":
            case "touchmove":
            case "wheel":
            case "mouseenter":
            case "mouseleave":
            case "pointerenter":
            case "pointerleave":
                return 8;
            case "message":
                switch (S3()) {
                case Sb:
                    return 2;
                case _b:
                    return 8;
                case gc:
                case _3:
                    return 32;
                case Ob:
                    return 268435456;
                default:
                    return 32
                }
            default:
                return 32
            }
        }
        i(Q_, "getEventPriority");
        var fp = !1
          , _a = null
          , Oa = null
          , Ea = null
          , ll = new Map
          , ol = new Map
          , fa = []
          , qw = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
        function sb(e, t) {
            switch (e) {
            case "focusin":
            case "focusout":
                _a = null;
                break;
            case "dragenter":
            case "dragleave":
                Oa = null;
                break;
            case "mouseover":
            case "mouseout":
                Ea = null;
                break;
            case "pointerover":
            case "pointerout":
                ll.delete(t.pointerId);
                break;
            case "gotpointercapture":
            case "lostpointercapture":
                ol.delete(t.pointerId)
            }
        }
        i(sb, "clearIfContinuousEvent");
        function Nu(e, t, n, a, r, u) {
            return e === null || e.nativeEvent !== u ? (e = {
                blockedOn: t,
                domEventName: n,
                eventSystemFlags: a,
                nativeEvent: u,
                targetContainers: [r]
            },
            t !== null && (t = Di(t),
            t !== null && X_(t)),
            e) : (e.eventSystemFlags |= a,
            t = e.targetContainers,
            r !== null && t.indexOf(r) === -1 && t.push(r),
            e)
        }
        i(Nu, "accumulateOrCreateContinuousQueuedReplayableEvent");
        function zw(e, t, n, a, r) {
            switch (t) {
            case "focusin":
                return _a = Nu(_a, e, t, n, a, r),
                !0;
            case "dragenter":
                return Oa = Nu(Oa, e, t, n, a, r),
                !0;
            case "mouseover":
                return Ea = Nu(Ea, e, t, n, a, r),
                !0;
            case "pointerover":
                var u = r.pointerId;
                return ll.set(u, Nu(ll.get(u) || null, e, t, n, a, r)),
                !0;
            case "gotpointercapture":
                return u = r.pointerId,
                ol.set(u, Nu(ol.get(u) || null, e, t, n, a, r)),
                !0
            }
            return !1
        }
        i(zw, "queueIfContinuousEvent");
        function Z_(e) {
            var t = $r(e.target);
            if (t !== null) {
                var n = sl(t);
                if (n !== null) {
                    if (t = n.tag,
                    t === 13) {
                        if (t = yb(n),
                        t !== null) {
                            e.blockedOn = t,
                            C3(e.priority, function() {
                                if (n.tag === 13) {
                                    var a = Ot();
                                    a = hp(a);
                                    var r = Ci(n, a);
                                    r !== null && Et(r, n, a),
                                    nh(n, a)
                                }
                            });
                            return
                        }
                    } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                        return
                    }
                }
            }
            e.blockedOn = null
        }
        i(Z_, "attemptExplicitHydrationTarget");
        function mc(e) {
            if (e.blockedOn !== null)
                return !1;
            for (var t = e.targetContainers; 0 < t.length; ) {
                var n = sp(e.nativeEvent);
                if (n === null) {
                    n = e.nativeEvent;
                    var a = new n.constructor(n.type,n);
                    Dm = a,
                    n.target.dispatchEvent(a),
                    Dm = null
                } else
                    return t = Di(n),
                    t !== null && X_(t),
                    e.blockedOn = n,
                    !1;
                t.shift()
            }
            return !0
        }
        i(mc, "attemptReplayContinuousQueuedEvent");
        function fb(e, t, n) {
            mc(e) && n.delete(t)
        }
        i(fb, "attemptReplayContinuousQueuedEventInMap");
        function jw() {
            fp = !1,
            _a !== null && mc(_a) && (_a = null),
            Oa !== null && mc(Oa) && (Oa = null),
            Ea !== null && mc(Ea) && (Ea = null),
            ll.forEach(fb),
            ol.forEach(fb)
        }
        i(jw, "replayUnblockedEvents");
        function Wo(e, t) {
            e.blockedOn === t && (e.blockedOn = null,
            fp || (fp = !0,
            Re.unstable_scheduleCallback(Re.unstable_NormalPriority, jw)))
        }
        i(Wo, "scheduleCallbackIfUnblocked");
        var ec = null;
        function db(e) {
            ec !== e && (ec = e,
            Re.unstable_scheduleCallback(Re.unstable_NormalPriority, function() {
                ec === e && (ec = null);
                for (var t = 0; t < e.length; t += 3) {
                    var n = e[t]
                      , a = e[t + 1]
                      , r = e[t + 2];
                    if (typeof a != "function") {
                        if (rh(a || n) === null)
                            continue;
                        break
                    }
                    var u = Di(n);
                    u !== null && (e.splice(t, 3),
                    t -= 3,
                    Ym(u, {
                        pending: !0,
                        data: r,
                        method: n.method,
                        action: a
                    }, a, r))
                }
            }))
        }
        i(db, "scheduleReplayQueueIfNeeded");
        function cl(e) {
            function t(c) {
                return Wo(c, e)
            }
            i(t, "unblock"),
            _a !== null && Wo(_a, e),
            Oa !== null && Wo(Oa, e),
            Ea !== null && Wo(Ea, e),
            ll.forEach(t),
            ol.forEach(t);
            for (var n = 0; n < fa.length; n++) {
                var a = fa[n];
                a.blockedOn === e && (a.blockedOn = null)
            }
            for (; 0 < fa.length && (n = fa[0],
            n.blockedOn === null); )
                Z_(n),
                n.blockedOn === null && fa.shift();
            if (n = (e.ownerDocument || e).$$reactFormReplay,
            n != null)
                for (a = 0; a < n.length; a += 3) {
                    var r = n[a]
                      , u = n[a + 1]
                      , l = r[ct] || null;
                    if (typeof u == "function")
                        l || db(n);
                    else if (l) {
                        var o = null;
                        if (u && u.hasAttribute("formAction")) {
                            if (r = u,
                            l = u[ct] || null)
                                o = l.formAction;
                            else if (rh(r) !== null)
                                continue
                        } else
                            o = l.action;
                        typeof o == "function" ? n[a + 1] = o : (n.splice(a, 3),
                        a -= 3),
                        db(n)
                    }
                }
        }
        i(cl, "retryIfBlockedOn");
        function ih(e) {
            this._internalRoot = e
        }
        i(ih, "ReactDOMRoot");
        rs.prototype.render = ih.prototype.render = function(e) {
            var t = this._internalRoot;
            if (t === null)
                throw Error(_(409));
            var n = t.current
              , a = Ot();
            Y_(n, a, e, t, null, null)
        }
        ;
        rs.prototype.unmount = ih.prototype.unmount = function() {
            var e = this._internalRoot;
            if (e !== null) {
                this._internalRoot = null;
                var t = e.containerInfo;
                Y_(e.current, 2, null, e, null, null),
                es(),
                t[xi] = null
            }
        }
        ;
        function rs(e) {
            this._internalRoot = e
        }
        i(rs, "ReactDOMHydrationRoot");
        rs.prototype.unstable_scheduleHydration = function(e) {
            if (e) {
                var t = xb();
                e = {
                    blockedOn: null,
                    target: e,
                    priority: t
                };
                for (var n = 0; n < fa.length && t !== 0 && t < fa[n].priority; n++)
                    ;
                fa.splice(n, 0, e),
                n === 0 && Z_(e)
            }
        }
        ;
        var mb = pb.version;
        if (mb !== "19.1.1")
            throw Error(_(527, mb, "19.1.1"));
        J.findDOMNode = function(e) {
            var t = e._reactInternals;
            if (t === void 0)
                throw typeof e.render == "function" ? Error(_(188)) : (e = Object.keys(e).join(","),
                Error(_(268, e)));
            return e = m3(t),
            e = e !== null ? gb(e) : null,
            e = e === null ? null : e.stateNode,
            e
        }
        ;
        var Uw = {
            bundleType: 0,
            version: "19.1.1",
            rendererPackageName: "react-dom",
            currentDispatcherRef: j,
            reconcilerVersion: "19.1.1"
        };
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (Ru = __REACT_DEVTOOLS_GLOBAL_HOOK__,
        !Ru.isDisabled && Ru.supportsFiber))
            try {
                fl = Ru.inject(Uw),
                St = Ru
            } catch {}
        var Ru;
        is.createRoot = function(e, t) {
            if (!hb(e))
                throw Error(_(299));
            var n = !1
              , a = ""
              , r = GS
              , u = VS
              , l = YS
              , o = null;
            return t != null && (t.unstable_strictMode === !0 && (n = !0),
            t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
            t.onUncaughtError !== void 0 && (r = t.onUncaughtError),
            t.onCaughtError !== void 0 && (u = t.onCaughtError),
            t.onRecoverableError !== void 0 && (l = t.onRecoverableError),
            t.unstable_transitionCallbacks !== void 0 && (o = t.unstable_transitionCallbacks)),
            t = G_(e, 1, !1, null, null, n, a, r, u, l, o, null),
            e[xi] = t.current,
            Wp(e),
            new ih(t)
        }
        ;
        is.hydrateRoot = function(e, t, n) {
            if (!hb(e))
                throw Error(_(299));
            var a = !1
              , r = ""
              , u = GS
              , l = VS
              , o = YS
              , c = null
              , s = null;
            return n != null && (n.unstable_strictMode === !0 && (a = !0),
            n.identifierPrefix !== void 0 && (r = n.identifierPrefix),
            n.onUncaughtError !== void 0 && (u = n.onUncaughtError),
            n.onCaughtError !== void 0 && (l = n.onCaughtError),
            n.onRecoverableError !== void 0 && (o = n.onRecoverableError),
            n.unstable_transitionCallbacks !== void 0 && (c = n.unstable_transitionCallbacks),
            n.formState !== void 0 && (s = n.formState)),
            t = G_(e, 1, !0, t, n ?? null, a, r, u, l, o, c, s),
            t.context = V_(null),
            n = t.current,
            a = Ot(),
            a = hp(a),
            r = ga(a),
            r.callback = null,
            va(n, r, a),
            n = a,
            t.current.lanes = n,
            ml(t, n),
            hn(t),
            e[xi] = t.current,
            Wp(e),
            new rs(t)
        }
        ;
        is.version = "19.1.1"
    }
    );
    var F_ = b( (c7, J_) => {
        "use strict";
        function I_() {
            if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
                try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(I_)
                } catch (e) {
                    console.error(e)
                }
        }
        i(I_, "checkDCE");
        I_(),
        J_.exports = k_()
    }
    );
    var W_ = b(uh => {
        "use strict";
        Object.defineProperty(uh, "__esModule", {
            value: !0
        });
        uh.createRootById = Pw;
        var Hw = F_()
          , Bw = X()
          , $_ = "#";
        function Pw(e) {
            e.startsWith($_) && (e = e.slice($_.length));
            let t = document.getElementById(e) ?? (0,
            Bw.panic)(`could not find '#${e}'`);
            return (0,
            Hw.createRoot)(t)
        }
        i(Pw, "createRootById")
    }
    );
    var oh = b(Ca => {
        "use strict";
        Object.defineProperty(Ca, "__esModule", {
            value: !0
        });
        Ca.ActionObjectReducer = void 0;
        Ca.applyStoredCall_unsafe = eO;
        Ca.logStoredCall = tO;
        Ca.augmentDispatch = Vw;
        Ca.ObjectMatcher_toReducer = nO;
        var lh = X()
          , Kw = vu();
        function eO(e, {name: t, args: n}, a=e) {
            t in e || (0,
            lh.panic)(`method '${t}' is missing in target`);
            let r = e[t];
            return typeof r != "function" && (0,
            lh.panic)(`property '${t}' of '${e}' is not a function`),
            r.apply(a, n)
        }
        i(eO, "applyStoredCall_unsafe");
        function *Lw(e) {
            yield`${e.name}(`;
            let t = !0;
            for (let n of e.args)
                t ? t = !1 : yield",",
                typeof n == "function" ? yield`ƒ ${n.name || "(anonymous)"}` : typeof n == "string" ? yield`"${n}"` : yield n;
            yield")"
        }
        i(Lw, "segments");
        function tO(e, t=console.log) {
            t(...Lw(e))
        }
        i(tO, "logStoredCall");
        var Gw = {
            get(e, t, n) {
                return typeof t == "string" && !(t in e) && (0,
                lh.defineProperty)(e, t, {
                    configurable: !0,
                    enumerable: !0,
                    value: i( (...a) => e({
                        name: t,
                        args: a
                    }), "value")
                }),
                Reflect.get(e, t, n)
            }
        };
        function Vw(e) {
            return new Proxy(e,Gw)
        }
        i(Vw, "augmentDispatch");
        function nO(e, t={}) {
            let {logCalls: n=!1} = t;
            return (0,
            Kw.produce)( (a, r) => {
                n && tO(r),
                eO(e, r, a)
            }
            )
        }
        i(nO, "ObjectMatcher_toReducer");
        Ca.ActionObjectReducer = nO
    }
    );
    var aO = b(ch => {
        "use strict";
        Object.defineProperty(ch, "__esModule", {
            value: !0
        });
        ch.useAugmentedDispatch = Qw;
        var Yw = oh()
          , Xw = k();
        function Qw(e) {
            return (0,
            Xw.useMemo)( () => (0,
            Yw.augmentDispatch)(e), [e])
        }
        i(Qw, "useAugmentedDispatch")
    }
    );
    var iO = b(sh => {
        "use strict";
        Object.defineProperty(sh, "__esModule", {
            value: !0
        });
        sh.useDelay = Zw;
        var rO = k();
        function Zw(e) {
            let[t,n] = (0,
            rO.useState)(!1);
            return (0,
            rO.useEffect)( () => {
                let a = setTimeout(n, e, !0);
                return () => clearTimeout(a)
            }
            , []),
            t
        }
        i(Zw, "useDelay")
    }
    );
    var uO = b(yr => {
        "use strict";
        Object.defineProperty(yr, "__esModule", {
            value: !0
        });
        yr.useSelectEvent = yr.useInputEvent = void 0;
        yr.useEvent = dh;
        var fh = k();
        function dh(e) {
            let t = (0,
            fh.useRef)(null);
            return (0,
            fh.useLayoutEffect)( () => {
                t.current = e
            }
            , [e]),
            (0,
            fh.useCallback)(function(...a) {
                return t.current.apply(this, a)
            }, [])
        }
        i(dh, "useEvent");
        yr.useInputEvent = dh;
        yr.useSelectEvent = dh
    }
    );
    var lO = b(Ml => {
        "use strict";
        Object.defineProperty(Ml, "__esModule", {
            value: !0
        });
        Ml.useEventListener = ph;
        Ml.useWindowEventListener = kw;
        Ml.useRefEventListener = Iw;
        var mh = k();
        function ph(e, t, n, a=!1) {
            let r = (0,
            mh.useRef)(n);
            (0,
            mh.useLayoutEffect)( () => {
                r.current = n
            }
            , [n]),
            (0,
            mh.useEffect)( () => {
                if (e) {
                    let u = i((l => r.current?.(l)), "callback");
                    return e.addEventListener(t, u, a),
                    () => {
                        e.removeEventListener(t, u, a)
                    }
                }
            }
            , [e, t, r, a])
        }
        i(ph, "useEventListener");
        function kw(e, t, n=!1) {
            ph(window, e, t, n)
        }
        i(kw, "useWindowEventListener");
        function Iw(e, t, n, a=!1) {
            ph(e.current, t, n, a)
        }
        i(Iw, "useRefEventListener")
    }
    );
    var vh = b(gh => {
        "use strict";
        Object.defineProperty(gh, "__esModule", {
            value: !0
        });
        gh.useLocation = $w;
        var Jw = k()
          , hh = new Set;
        function oO() {
            for (let e of hh)
                try {
                    e()
                } catch (t) {
                    console.error(t)
                }
        }
        i(oO, "notify");
        function Fw(e) {
            return hh.add(e),
            () => hh.delete(e)
        }
        i(Fw, "subscribe");
        function yh() {
            return window.location.href
        }
        i(yh, "getSnapshot");
        function $w(e) {
            return (0,
            Jw.useSyncExternalStore)(Fw, () => e(yh()))
        }
        i($w, "useLocation");
        try {
            window.navigation.addEventListener("navigate", () => void setTimeout(oO), {
                passive: !0
            })
        } catch {
            let e = yh();
            setInterval( () => {
                let t = yh();
                e !== t && (e = t,
                oO())
            }
            , 500)
        }
    }
    );
    var sO = b(xl => {
        "use strict";
        Object.defineProperty(xl, "__esModule", {
            value: !0
        });
        xl.getSearchParam = cO;
        xl.useSearchParam = eq;
        xl.setSearchParam = tq;
        var Ww = vh();
        function cO(e, t=window.location.href) {
            return new URL(t).searchParams.get(e)
        }
        i(cO, "getSearchParam");
        function eq(e) {
            return (0,
            Ww.useLocation)(t => cO(e, t))
        }
        i(eq, "useSearchParam");
        function tq(e, t) {
            let n = new URL(window.location.href);
            t !== null ? n.searchParams.set(e, t) : n.searchParams.delete(e),
            window.history.replaceState(null, "", n)
        }
        i(tq, "setSearchParam")
    }
    );
    var dO = b(us => {
        "use strict";
        Object.defineProperty(us, "__esModule", {
            value: !0
        });
        us.useMemoCall = nq;
        us.useCallbackCall = aq;
        var fO = k();
        function nq(...e) {
            return (0,
            fO.useMemo)( () => {
                let[t,...n] = e;
                return t(...n)
            }
            , e)
        }
        i(nq, "useMemoCall");
        function aq(...e) {
            return (0,
            fO.useCallback)( () => {
                let[t,...n] = e;
                return t(...n)
            }
            , e)
        }
        i(aq, "useCallbackCall")
    }
    );
    var pO = b(ls => {
        "use strict";
        Object.defineProperty(ls, "__esModule", {
            value: !0
        });
        ls.CImage = void 0;
        var mO = ee()
          , rq = k()
          , iq = X();
        ls.CImage = (0,
        rq.memo)(function(e) {
            let t = {
                ...e,
                className: (0,
                iq.emanSsalc)("CImage", e.className)
            };
            return !0 ? (0,
            mO.jsx)("img", {
                ...t
            }) : (0,
            mO.jsx)("video", {
                ...t,
                muted: !0,
                autoPlay: !0,
                loop: !0
            })
        })
    }
    );
    var yO = b(cs => {
        "use strict";
        Object.defineProperty(cs, "__esModule", {
            value: !0
        });
        cs.createDraftableStore = oq;
        cs.DraftableStoreProvider = sq;
        var uq = ee()
          , Vt = k()
          , os = vu()
          , bh = Symbol("context")
          , hO = Symbol("constructor");
        function lq(e) {
            return typeof e == "function" ? e : () => e
        }
        i(lq, "prime");
        function oq(e) {
            let t = (0,
            Vt.createContext)(null);
            function n() {
                let m = (0,
                Vt.useContext)(y[bh]);
                if (m === null) {
                    let {name: d="???"} = y[hO];
                    throw new Error(`missing provider for store '${d}'`)
                }
                return m
            }
            i(n, "useInstance");
            function a() {
                return n().dispatch
            }
            i(a, "useDispatch");
            function r(m) {
                let d = n();
                return (0,
                Vt.useSyncExternalStore)(d.subscribe, () => m(d.getState()))
            }
            i(r, "useSelector");
            function u(m) {
                return function(d) {
                    let g = n()
                      , T = (0,
                    Vt.useSyncExternalStore)(g.subscribe, () => m(g.getState())[d])
                      , A = (0,
                    Vt.useRef)(m)
                      , R = (0,
                    Vt.useRef)(d);
                    (0,
                    Vt.useLayoutEffect)( () => {
                        A.current = m,
                        R.current = d
                    }
                    , [m, d]);
                    let p = (0,
                    Vt.useCallback)(f => {
                        g.dispatch(h => {
                            let v = A.current
                              , S = R.current
                              , x = v(h);
                            x[S] = lq(f)(x[S])
                        }
                        )
                    }
                    , []);
                    return [T, p]
                }
            }
            i(u, "useSelectorState");
            let l = {
                get(m, d, g) {
                    return Reflect.has(m, d) || Object.defineProperty(m, d, {
                        configurable: !0,
                        value: i( (...T) => m(d, ...T), "value")
                    }),
                    Reflect.get(m, d, g)
                }
            };
            function o(m) {
                let d = a()
                  , g = (0,
                Vt.useRef)(m);
                (0,
                Vt.useLayoutEffect)( () => {
                    g.current = m
                }
                , [m]);
                let T = (0,
                Vt.useCallback)( (A, ...R) => d(p => {
                    let f = g.current;
                    f(p)[A](...R)
                }
                ), []);
                return new Proxy(T,l)
            }
            i(o, "useReceiver");
            let c = new Proxy({},{
                get: i( (m, d) => r(g => g[d]), "get")
            });
            function s() {
                return c
            }
            i(s, "useShallowState");
            let y = {
                [bh]: t,
                [hO]: e,
                useDispatch: a,
                useSelector: r,
                useSelectorState: u,
                useReceiver: o,
                useShallowState: s
            };
            return y
        }
        i(oq, "createDraftableStore");
        function cq(e) {
            if (!(0,
            os.isDraftable)(e))
                throw new Error("initial value must be draftable");
            let t = new Set;
            function n() {
                for (let o of t)
                    o()
            }
            i(n, "notify");
            function a(o) {
                return t.add(o),
                () => t.delete(o)
            }
            i(a, "subscribe");
            let r = (0,
            os.freeze)(e, !0);
            function u() {
                return r
            }
            i(u, "getState");
            function l(o) {
                let c = (0,
                os.createDraft)(r);
                try {
                    o(c)
                } catch (s) {
                    console.error(s);
                    return
                }
                r = (0,
                os.finishDraft)(c),
                n()
            }
            return i(l, "dispatch"),
            {
                dispatch: l,
                getState: u,
                subscribe: a
            }
        }
        i(cq, "createStoreInstance");
        function sq({store: e, children: t, initial: n}) {
            let a = (0,
            Vt.useRef)(null);
            a.current ??= cq(n);
            let r = e[bh].Provider;
            return (0,
            uq.jsx)(r, {
                value: a.current,
                children: t
            })
        }
        i(sq, "DraftableStoreProvider")
    }
    );
    var gO = b(Me => {
        "use strict";
        var fq = Me && Me.__createBinding || (Object.create ? (function(e, t, n, a) {
            a === void 0 && (a = n);
            var r = Object.getOwnPropertyDescriptor(t, n);
            (!r || ("get"in r ? !t.__esModule : r.writable || r.configurable)) && (r = {
                enumerable: !0,
                get: i(function() {
                    return t[n]
                }, "get")
            }),
            Object.defineProperty(e, a, r)
        }
        ) : (function(e, t, n, a) {
            a === void 0 && (a = n),
            e[a] = t[n]
        }
        ))
          , ft = Me && Me.__exportStar || function(e, t) {
            for (var n in e)
                n !== "default" && !Object.prototype.hasOwnProperty.call(t, n) && fq(t, e, n)
        }
        ;
        Object.defineProperty(Me, "__esModule", {
            value: !0
        });
        ft(Tv(), Me);
        ft(Dv(), Me);
        ft(Cv(), Me);
        ft(W_(), Me);
        ft(aO(), Me);
        ft(iO(), Me);
        ft(uO(), Me);
        ft(lO(), Me);
        ft(vh(), Me);
        ft(sO(), Me);
        ft(dO(), Me);
        ft(pO(), Me);
        ft(yO(), Me);
        ft(oh(), Me)
    }
    );
    var Yt = b(Gn => {
        "use strict";
        var dq = Gn && Gn.__createBinding || (Object.create ? (function(e, t, n, a) {
            a === void 0 && (a = n);
            var r = Object.getOwnPropertyDescriptor(t, n);
            (!r || ("get"in r ? !t.__esModule : r.writable || r.configurable)) && (r = {
                enumerable: !0,
                get: i(function() {
                    return t[n]
                }, "get")
            }),
            Object.defineProperty(e, a, r)
        }
        ) : (function(e, t, n, a) {
            a === void 0 && (a = n),
            e[a] = t[n]
        }
        ))
          , mq = Gn && Gn.__exportStar || function(e, t) {
            for (var n in e)
                n !== "default" && !Object.prototype.hasOwnProperty.call(t, n) && dq(t, e, n)
        }
        ;
        Object.defineProperty(Gn, "__esModule", {
            value: !0
        });
        Gn.__LIB_REACT_DOM_COMMONS = void 0;
        var pq = vu();
        (0,
        pq.enableMapSet)();
        Gn.__LIB_REACT_DOM_COMMONS = {};
        mq(gO(), Gn)
    }
    );
    var De = M(X());
    var Q = M(X());
    var $C = String.fromCharCode
      , ld = i(e => e.charCodeAt(0), "ord")
      , WC = ld("₀") - ld("0");
    function zg(e) {
        return $C(ld(e) + WC)
    }
    i(zg, "digitToSubscript");
    var So = M(X());
    function jg(e, t) {
        let n = i(a => (t(a) || (0,
        So.panic)("invalid argument"),
        a), "func");
        return n.hasInstance = (a => e(a) && t(a)),
        (0,
        So.HasInstance_inject)(n, n.hasInstance),
        n
    }
    i(jg, "Checker");
    var Xe = M(X());
    function eN(e, t) {
        for (; t !== 0; ) {
            let n = t;
            t = (0,
            Xe.modulo)(e, t),
            e = n
        }
        return e
    }
    i(eN, "gcd");
    var On = class Hr {
        static{i(this, "RatioImpl")
        }numer;
        denom;
        constructor(t, n=1) {
            (0,
            Xe.isInteger)(t) || (0,
            Xe.panic)("numerator must be integer"),
            (0,
            Xe.isInteger)(n) || (0,
            Xe.panic)("denominator must be integer"),
            n === 0 && (0,
            Xe.panic)("denominator must not be 0"),
            n < 0 && (t *= -1,
            n *= -1);
            let a = eN(t, n);
            this.numer = t / a,
            this.denom = n / a
        }
        static zero = new this(0);
        static one = new this(1);
        static default = this.zero;
        negative() {
            return new Hr(-this.numer,this.denom)
        }
        plus(t) {
            return new Hr(this.numer * t.denom + t.numer * this.denom,this.denom * t.denom)
        }
        minus(t) {
            return new Hr(this.numer * t.denom - t.numer * this.denom,this.denom * t.denom)
        }
        times(t) {
            return new Hr(this.numer * t.numer,this.denom * t.denom)
        }
        dividedBy(t) {
            return new Hr(this.numer * t.denom,this.denom * t.numer)
        }
        toString(t) {
            let {numer: n, denom: a} = this;
            return n === 0 || a === 1 ? n.toString(t) : `${n.toString(t)}/${a.toString(t)}`
        }
        valueOf() {
            return this.numer / this.denom
        }
        compare(t) {
            let {numer: n, denom: a} = this
              , {numer: r, denom: u} = t;
            return (0,
            Xe.Ordering)(n * u - r * a)
        }
        equals(t) {
            return this.compare(t) === Xe.Ordering.Equal
        }
    }
    ;
    (0,
    Xe.Function_setNameOf)({
        Ratio: On
    });
    var g8 = (0,
    Xe.factorize)(On);
    function Oo({values: e, name: t}, n, a) {
        let r = e.indexOf(n);
        if (r === Q.Array_IndexNotFound)
            throw new Error(`'${n}' is not a member of '${t}'`);
        let u = (0,
        Q.modulo)(r + a, e.length);
        return e[u]
    }
    i(Oo, "transpose");
    var C = (0,
    Q.NewtypeChecker)("Interval", {
        constrain: Q.isNatural
    })
      , tN = C(1)
      , T8 = C(2)
      , A8 = C(6)
      , od = {
        P1: C(0),
        d2: C(0),
        m2: C(1),
        A1: C(1),
        M2: C(2),
        d3: C(2),
        m3: C(3),
        A2: C(3),
        M3: C(4),
        d4: C(4),
        P4: C(5),
        A3: C(5),
        d5: C(6),
        A4: C(6),
        P5: C(7),
        d6: C(7),
        m6: C(8),
        A5: C(8),
        M6: C(9),
        d7: C(9),
        m7: C(10),
        A6: C(10),
        M7: C(11),
        d8: C(11),
        P8: C(12),
        A7: C(12),
        m9: C(13),
        M9: C(14),
        m10: C(15),
        M10: C(16),
        P11: C(17),
        P12: C(19),
        m13: C(20),
        M13: C(21),
        m14: C(22),
        M14: C(23),
        P15: C(24)
    }
      , nN = (0,
    Q.StringEnum)((0,
    Q.ownKeys)(od));
    function cd(e) {
        return od[e]
    }
    i(cd, "parseInterval");
    var sd = (0,
    Q.collect)(function*(e) {
        for (let t of nN)
            od[t] === e && (yield t)
    })
      , se = (0,
    Q.StringEnum)(["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]);
    function Ug(e) {
        return e.includes("#")
    }
    i(Ug, "pitchClassHasSharp");
    function ta(e) {
        return e.replaceAll("#", "♯")
    }
    i(ta, "pitchClassToString");
    var Hg = jg(Q.isNatural, e => -1 <= e && e <= 9);
    function aN(e, t=!1) {
        let n = e.toString();
        return t ? n.replaceAll(/[0-9]/g, zg).replaceAll("-", "₋") : n
    }
    i(aN, "octaveToString");
    var Bg = -1;
    function Pg(e, t, n) {
        return e.values.length * (n - Bg) + e.getOrdinal(t)
    }
    i(Pg, "encodePitch");
    function rN(e, t) {
        let n = e.fromOrdinal((0,
        Q.modulo)(t, e.values.length)) ?? (0,
        Q.panic)()
          , a = Hg((0,
        Q.floor)(t / e.values.length) + Bg);
        return [n, a]
    }
    i(rN, "decodePitch");
    var lu = (0,
    Q.NewtypeChecker)("Pitch", {
        constrain: Q.isInteger
    });
    function ou(e, t) {
        return lu(Pg(se, e, t))
    }
    i(ou, "composePitch");
    function cu(e) {
        return rN(se, e)
    }
    i(cu, "decomposePitch");
    var iN = ou("A", 4);
    function Kg(e) {
        return 440 * 2 ** ((e - iN) / 12)
    }
    i(Kg, "getPitchFrequency");
    function Lg(e, t) {
        return C((0,
        Q.abs)(t - e))
    }
    i(Lg, "getInterval");
    function Gg(e, t) {
        return C(e + t)
    }
    i(Gg, "combineInterval");
    function uN(e, t) {
        return lu(e + t)
    }
    i(uN, "addInterval");
    function *Eo(e, t, n=tN) {
        for (let a = e; a <= t; a = uN(a, n))
            yield a
    }
    i(Eo, "getPitchRange");
    function N(e) {
        let t, n;
        if (e.length === 2)
            t = e.substring(0, 1),
            n = e.substring(1, 2);
        else if (e.length === 3)
            t = e.substring(0, 2),
            n = e.substring(2, 3);
        else
            return;
        if (t = t.toUpperCase(),
        !se.hasInstance(t))
            return;
        let a = parseInt(n, 10);
        if (Hg.hasInstance(a))
            return ou(t, a)
    }
    i(N, "parsePitch");
    function un(e) {
        return cu(e)[0]
    }
    i(un, "pitchClass");
    function su(e, t=!0) {
        let[n,a] = cu(e);
        return `${ta(n)}${aN(a, t)}`
    }
    i(su, "pitchToString");
    function Vg(e) {
        return Ug(un(e))
    }
    i(Vg, "pitchHasSharp");
    var pt = new On(1,1)
      , M8 = new On(1,2)
      , fu = new On(1,4)
      , x8 = new On(1,8)
      , D8 = new On(1,16)
      , C8 = new On(3,2);
    var lN = {
        C: "C",
        "C#": "C",
        D: "D",
        "D#": "D",
        E: "E",
        F: "F",
        "F#": "F",
        G: "G",
        "G#": "G",
        A: "A",
        "A#": "A",
        B: "B"
    }
      , Yg = (0,
    Q.StringEnum)([...new Set((0,
    Q.ownStringProperties)(lN).map(Q.snd))]);
    function oN(e) {
        return Yg(e[0])
    }
    i(oN, "discardClassAccidental");
    var cN = (0,
    Q.NewtypeChecker)("DiatonicPitch", {
        constrain: Q.isInteger
    });
    function fd(e, t) {
        return cN(Pg(Yg, e, t))
    }
    i(fd, "composeDiatonicPitch");
    function Xg(e) {
        let[t,n] = cu(e)
          , a = oN(t)
          , r = Ug(t);
        return [fd(a, n), r]
    }
    i(Xg, "lowerPitch");
    var Qg = (0,
    De.StringEnum)(["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"]);
    function sN(e) {
        return Qg.fromOrdinal(se.getOrdinal(e)) ?? (0,
        De.panic)(`invalid pitch class '${e}'`)
    }
    i(sN, "convertPitchClass");
    var dd = [0, 1, 2, 3, 4, 5, 6, 7, 8]
      , fN = {
        values: dd,
        hasInstance(e) {
            return (0,
            De.isNatural)(e) && dd.includes(e)
        },
        *[Symbol.iterator]() {
            yield*dd
        }
    };
    function dN(e, t) {
        return `${e}${t}`
    }
    i(dN, "composeInstrumentPitchName");
    function Zg(e) {
        if (!(0,
        De.isString)(e))
            return !1;
        let t, n;
        if (e.length === 2)
            t = e.substring(0, 1),
            n = e.substring(1, 2);
        else if (e.length === 3)
            t = e.substring(0, 2),
            n = e.substring(2, 3);
        else
            return !1;
        if (!Qg.hasInstance(t))
            return !1;
        let a = parseInt(n, 10);
        return !!fN.hasInstance(a)
    }
    i(Zg, "isInstrumentPitchName");
    function mN(e) {
        let[t,n] = cu(e)
          , a = sN(t);
        if (n !== -1)
            return dN(a, n)
    }
    i(mN, "convertPitch");
    function kg(e) {
        (0,
        De.isObject)(e) || (0,
        De.panic)(`'${e}' is not an object`);
        for (let[t,n] of (0,
        De.ownStringProperties)(e))
            Zg(t) || (0,
            De.panic)(`'${t}' is not an instrument pitch`),
            (0,
            De.isHref)(n) || (0,
            De.panic)(`'${n}' is not an href`);
        return e
    }
    i(kg, "checkIsSampleMap");
    function Ig(e) {
        let t = new Map;
        for (let[c,s] of (0,
        De.ownStringProperties)(e))
            Zg(c) || (0,
            De.panic)(`expected instrument pitch, found '${c}'`),
            t.set(c, new Audio(s));
        function n(c) {
            let s = mN(c);
            return s && t.get(s)
        }
        i(n, "getSampleForPitch");
        let a = new Set;
        function r(c) {
            c.currentTime = 0,
            c.play(),
            a.add(c)
        }
        i(r, "start");
        function u(c) {
            c.pause(),
            a.delete(c)
        }
        i(u, "stop");
        function l() {
            for (let c of a)
                u(c)
        }
        i(l, "stopAll");
        let o = !1;
        return {
            get sustain() {
                return o
            },
            set sustain(c) {
                this.sustain && !c && l(),
                o = c
            },
            press(c) {
                let s = n(c);
                s && r(s)
            },
            release(c) {
                let s = n(c);
                s && !o && u(s)
            },
            releaseAll() {
                o || l()
            }
        }
    }
    i(Ig, "createSampledInstrument");
    var Er = M(Yt());
    var bO = M(X());
    var vO = (0,
    bO.from)(Eo(N("C0"), N("B8"))).associateWith(Kg).toMap();
    async function SO(e) {
        let t = new AudioContext({
            latencyHint: "interactive"
        })
          , n = new Map
          , a = .1
          , r = .5;
        function u(c) {
            if (n.has(c))
                return;
            let s = new OscillatorNode(t,{
                type: e,
                frequency: c
            })
              , y = t.createGain();
            y.gain.setValueAtTime(0, t.currentTime),
            y.gain.linearRampToValueAtTime(1, t.currentTime + a),
            s.connect(y),
            y.connect(t.destination),
            s.start(),
            n.set(c, {
                osc: s,
                gain: y
            })
        }
        i(u, "start");
        function l(c) {
            let s = n.get(c);
            if (s) {
                let {osc: y, gain: m} = s;
                m.gain.linearRampToValueAtTime(0, t.currentTime + r),
                setTimeout( () => y.stop(), r * 2e3),
                n.delete(c)
            }
        }
        i(l, "stop");
        function o() {
            let c = n.keys().toArray();
            for (let s of c)
                l(s)
        }
        return i(o, "stopAll"),
        {
            press(c) {
                let s = vO.get(c);
                s && u(s)
            },
            release(c) {
                let s = vO.get(c);
                s && l(s)
            },
            releaseAll() {
                o()
            },
            sustain: !1
        }
    }
    i(SO, "createSynthInstrument");
    var _O = class {
        static{i(this, "VirtualKeyboardImpl")
        }instrument;
        pitchByCode;
        codesByPitch;
        timestamp = performance.now();
        listeners = new Set;
        pressed = new Set;
        constructor({instrument: t, keybinds: n}) {
            this.instrument = t;
            let a = this.pitchByCode = new Map(n)
              , r = this.codesByPitch = new Map;
            for (let[u,l] of a) {
                let o = r.get(l);
                !o && r.set(l, o = []),
                o.push(u)
            }
        }
        notify() {
            this.timestamp = performance.now();
            for (let t of this.listeners)
                t()
        }
        subscribe = i(t => (this.listeners.add(t),
        () => this.listeners.delete(t)), "subscribe");
        getPressedKeys() {
            return this.pressed.values()
        }
        codeToPitch(t) {
            return this.pitchByCode.get(t)
        }
        pitchToCode(t) {
            return this.codesByPitch.get(t) ?? []
        }
        recognizesCode(t) {
            return this.pitchByCode.has(t)
        }
        setSustained(t) {
            this.instrument.sustain = t
        }
        press(t) {
            let n = this.pitchByCode.get(t);
            n && (this.pressed.add(n),
            this.instrument.press(n)),
            this.notify()
        }
        release(t) {
            let n = this.pitchByCode.get(t);
            n && (this.pressed.delete(n),
            this.instrument.release(n)),
            this.notify()
        }
        releaseAll() {
            this.pressed.clear(),
            this.instrument.releaseAll(),
            this.notify()
        }
    }
    ;
    var DT = M(Yt());
    var Vn = M(k())
      , Na = M(X());
    var TO = M(ee())
      , OO = (0,
    Vn.createContext)(void 0)
      , hq = OO.Provider;
    function EO({value: e, children: t}) {
        return (0,
        TO.jsx)(hq, {
            value: e,
            children: t
        })
    }
    i(EO, "ProvideKeyboard");
    function qi() {
        return (0,
        Vn.useContext)(OO) ?? (0,
        Na.panic)("missing keyboard context")
    }
    i(qi, "useKeyboard");
    function zi(e) {
        e === void 0 && (console.error("missing selector fun"),
        e = Na.identity);
        let t = qi()
          , n = (0,
        Vn.useRef)(-1)
          , a = (0,
        Vn.useRef)(void 0);
        return (0,
        Vn.useSyncExternalStore)(t.subscribe, () => ((0,
        Na.SameValueZero)(n.current, t.timestamp) || (n.current = t.timestamp,
        a.current = void 0),
        e(a.current ??= t.getPressedKeys().toArray().sort(Na.compareAny))))
    }
    i(zi, "usePressedKeys");
    var BO = M(Yt());
    var MO = M(X());
    var ss = M(X());
    var Q7 = (0,
    ss.StringEnum)(["warning", "error"]);
    function yq(e) {
        switch (e) {
        case "warning":
            return "warn";
        default:
            return e
        }
    }
    i(yq, "toConsoleMethod");
    var ji = class AO {
        constructor(t, n) {
            this.kind = t;
            this.message = n
        }
        static{i(this, "DiagnosticImpl")
        }static from(t) {
            return new AO("error",t.message)
        }
        get ok() {
            return this.kind !== "error"
        }
        logTo(t) {
            t[yq(this.kind)](this.message)
        }
        toString() {
            switch (this.kind) {
            case "warning":
                return `WARNING: ${this.message}`;
            case "error":
                return `ERROR: ${this.message}`
            }
        }
    }
    ;
    (0,
    ss.Function_setNameOf)({
        Diagnostic: ji
    });
    var Yn = class {
        static{i(this, "DiagnosticListImpl")
        }diagnostics;
        constructor(t=[]) {
            this.diagnostics = [...t]
        }
        get size() {
            return this.diagnostics.length
        }
        get ok() {
            return this.diagnostics.every(t => t.ok)
        }
        [Symbol.iterator]() {
            return this.diagnostics[Symbol.iterator]()
        }
        join(t) {
            let n = this;
            return new Yn((function*() {
                yield*n,
                yield*t
            }
            )())
        }
        add(t) {
            this.diagnostics.push(t)
        }
        addAll(t) {
            this.diagnostics.push(...t)
        }
        warn(t) {
            this.add(new ji("warning",t))
        }
        error(t) {
            this.add(new ji("error",t))
        }
        toString() {
            return this.diagnostics.join(`
`)
        }
    }
    ;
    (0,
    MO.Function_setNameOf)({
        DiagnosticList: Yn
    });
    var H = M(X());
    var xO = M(X());
    function DO(e, t) {
        let n = e.length
          , a = new Array(n);
        for (let r = 0; r < n; r++)
            a[r] = e[(0,
            xO.modulo)(r + t, n)];
        return a
    }
    i(DO, "rotateArray");
    var fs = M(X());
    function CO(e) {
        switch (e) {
        case 1:
            return "1st";
        case 2:
            return "2nd";
        case 3:
            return "3rd";
        default:
            return `${e}th`
        }
    }
    i(CO, "ordinal");
    var ds = se.getOrdinal
      , gq = cd("P8")
      , gn = (0,
    H.NewtypeChecker)("ScalePattern", {
        constrain: i(e => (0,
        H.isArray)(e) && e.every(C.hasInstance), "constrain"),
        refine: i(e => e.length > 0 && e.reduce(Gg) === gq, "refine")
    });
    function Ra(e, t) {
        return gn(DO(e, t))
    }
    i(Ra, "cyclePattern");
    var yn = gn([2, 2, 1, 2, 2, 2, 1].map(C))
      , vq = gn([2, 1, 2, 2, 1, 2, 2].map(C))
      , bq = gn([2, 1, 2, 2, 1, 3, 1].map(C))
      , Sq = gn([2, 1, 2, 2, 2, 2, 1].map(C))
      , _q = gn([2, 2, 3, 2, 3].map(C))
      , Oq = gn([3, 2, 2, 3, 2].map(C))
      , Eq = gn([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1].map(C))
      , ms = {
        chromatic: {
            pattern: Eq
        },
        major: {
            notable: !0,
            pattern: yn
        },
        naturalMinor: {
            title: "(Natural) Minor",
            notable: !0,
            pattern: vq
        },
        harmonicMinor: {
            title: "Harmonic Minor",
            notable: !0,
            pattern: bq
        },
        melodicMinor: {
            title: "Melodic Minor",
            notable: !0,
            pattern: Sq
        },
        ionian: {
            pattern: Ra(yn, 0)
        },
        dorian: {
            pattern: Ra(yn, 1)
        },
        phrygian: {
            pattern: Ra(yn, 2)
        },
        lydian: {
            pattern: Ra(yn, 3)
        },
        mixolydian: {
            pattern: Ra(yn, 4)
        },
        aeolian: {
            pattern: Ra(yn, 5)
        },
        locrian: {
            pattern: Ra(yn, 6)
        },
        majorPentatonic: {
            notable: !0,
            title: "Major Pentatonic",
            pattern: _q
        },
        minorPentatonic: {
            title: "Minor Pentatonic",
            pattern: Oq
        },
        whole: {
            title: "Whole Tone",
            pattern: gn([2, 2, 2, 2, 2, 2].map(C))
        }
    }
      , ps = (0,
    H.StringEnum)((0,
    H.ownKeys)(ms));
    function Tq(e) {
        return !!ms[e].notable
    }
    i(Tq, "scalePatternNameIsNotable");
    function Sh(e) {
        return ms[e].title ?? (0,
        H.capitalize)(e)
    }
    i(Sh, "scalePatternNameToString");
    function _h(e) {
        return ms[e].pattern
    }
    i(_h, "parseScalePattern");
    function *Oh(e) {
        for (let t of ps)
            (0,
            H.compareIterable)(e, _h(t)) === H.Ordering.Equal && (yield t)
    }
    i(Oh, "knownScalePatterns");
    var Aq = (0,
    H.NewtypeChecker)("ScaleMode", {
        constrain: H.isNatural
    });
    var Mq = (0,
    H.NewtypeChecker)("Scale", {
        constrain: i(e => (0,
        H.isArray)(e) && e.every(se.hasInstance), "constrain"),
        refine: i(e => e.length > 0 && new Set(e).size === e.length, "refine")
    });
    function NO({root: e, pattern: t}) {
        let n = new Array
          , a = e;
        for (let r of t)
            if (n.push(a),
            a = Oo(se, a, r),
            a === e)
                break;
        return Mq(n)
    }
    i(NO, "createScale");
    function xq(e) {
        let t = e[0]
          , n = e.length
          , a = new Array(e.length);
        for (let r = 0; r < n; r++) {
            let u = ds(e[(0,
            H.modulo)(r, n)])
              , l = ds(e[(0,
            H.modulo)(r + 1, n)]);
            a[r] = C((0,
            H.modulo)(l + 12 - u, 12))
        }
        return {
            root: t,
            pattern: gn(a)
        }
    }
    i(xq, "uncreateScale");
    function Dq(e) {
        return e.mode === 0 || Tq(e.name)
    }
    i(Dq, "scaleAnalysisIsNotable");
    function Cq(e, t) {
        return (0,
        H.Ordering)((0,
        H.compare)(e.mode, t.mode) || ps.compare(e.name, t.name) || H.Ordering.Equal)
    }
    i(Cq, "compareScaleAnalysis");
    function Nq({name: e, mode: t, root: n}) {
        let a = new H.StringBuilder;
        return t !== 0 && (a.append(CO(t + 1).toString()),
        a.append(" mode of ")),
        a.append(ta(n)),
        a.append(" "),
        a.append(Sh(e)),
        a.toString()
    }
    i(Nq, "scaleAnalysisToString");
    var Rq = (0,
    H.collect)(function*(e) {
        let t = xq(e).pattern
          , n = e.length;
        for (let a = 0; a < n; a++) {
            let r = Aq(a)
              , u = e[(0,
            H.modulo)(-a, n)]
              , l = Ra(t, -a);
            for (let o of Oh(l))
                yield{
                    name: o,
                    root: u,
                    mode: r
                }
        }
    });
    function RO(e) {
        return [...Rq(e)].filter(Dq).sort(Cq).map(Nq)
    }
    i(RO, "scaleAliases");
    var Eh = (0,
    H.NewtypeChecker)("KeySignature", {
        constrain: H.isInteger,
        refine: i(e => (0,
        H.abs)(e) <= 7, "refine")
    })
      , hs = Eh(0)
      , wq = cd("P5");
    function Th(e) {
        let t = "C"
          , n = (0,
        H.abs)(e)
          , a = (0,
        H.sign)(e) * wq;
        for (let r = 0; r < n; r++)
            t = Oo(se, t, a);
        return t
    }
    i(Th, "majorKey");
    var qq = ds("A") - ds("C");
    function wO(e) {
        return Oo(se, Th(e), qq)
    }
    i(wO, "minorKey");
    function qO(e) {
        switch (!0) {
        case e > 0:
            return "♯".repeat(e);
        case e < 0:
            return "♭".repeat(-e);
        default:
            return "♮"
        }
    }
    i(qO, "keySignatureToString");
    var HO = M(Yt());
    var zO = M(X());
    var gs = class ys {
        static{i(this, "CompileResultImpl")
        }value;
        report;
        constructor(t, n) {
            let a = new Yn(n ?? []);
            this.value = a.ok ? t : void 0,
            this.report = a
        }
        static try(t) {
            let n = new Yn, a;
            try {
                a = t(n)
            } catch (r) {
                if (r instanceof Error)
                    n.add(ji.from(r));
                else
                    throw r
            }
            return new ys(a,n)
        }
        coerce() {
            return (0,
            zO.requires)(this.value === void 0, "coercion requires undefined value"),
            this
        }
        map(t, ...n) {
            let {value: a, report: r} = this;
            return a !== void 0 ? new ys(t(a, ...n),r) : this.coerce()
        }
        then(t, ...n) {
            let {value: a, report: r} = this;
            if (a !== void 0) {
                let {value: u, report: l} = t(a, ...n);
                return new ys(u,(function*() {
                    yield*r,
                    yield*l
                }
                )())
            } else
                return this.coerce()
        }
    }
    ;
    function jO(e) {
        let t = {
            ast: {
                kind: "literal",
                tag: "kek"
            }
        };
        return new gs(t,null)
    }
    i(jO, "parseProgram");
    var UO = M(Yt());
    var Ah = class {
        static{i(this, "DynamicScaleImpl")
        }value;
        aliases;
        update() {
            this.value = NO(this),
            this.aliases = RO(this.value)
        }
        constructor() {
            this.update()
        }
        root = se.default;
        pattern = yn;
        setRoot(t) {
            this.root = t,
            this.update()
        }
        setPattern(t) {
            this.pattern = t,
            this.update()
        }
    }
    ;
    (0,
    UO.markDraftable)(Ah);
    var Mh = `% What they call "Andalusian cadence"
<A_3 C E>
<G_3 B D>
<F_3 A C>
<E_3 G# B>
`
      , Dl = class {
        static{i(this, "AppImpl")
        }scale = new Ah;
        limitToScale = !1;
        key = hs;
        setKey(t) {
            this.key = t
        }
        program = Mh;
        diagnostics = new Yn;
        arrangement = void 0;
        setProgram(t) {
            this.program = t;
            let {value: n, report: a} = jO(t);
            this.diagnostics = a,
            n || (this.arrangement = void 0)
        }
    }
    ;
    (0,
    HO.markDraftable)(Dl);
    var xh = (0,
    BO.createDraftableStore)(Dl)
      , {useSelector: dt, useSelectorState: PO, useDispatch: jH, useReceiver: Hi, useShallowState: KO} = xh;
    function Ie(e, t) {
        return {
            kind: "note",
            pitch: e,
            value: t
        }
    }
    i(Ie, "Note");
    function LO(e) {
        return {
            kind: "rest",
            value: e
        }
    }
    i(LO, "Rest");
    function Bi(...e) {
        return {
            kind: "harmony",
            parts: e
        }
    }
    i(Bi, "Harmony");
    function GO(...e) {
        return {
            kind: "melody",
            parts: e
        }
    }
    i(GO, "Melody");
    function zq(e, t) {
        return {
            beatsPerMeasure: e,
            beatsPerNote: t
        }
    }
    i(zq, "TimeSignature");
    var VO = zq(4, 4);
    function YO(e, t) {
        let n = t.beatsPerSecond ?? (t.beatsPerMinute ?? 120) / 60;
        return {
            signature: e,
            beatsPerSecond: n
        }
    }
    i(YO, "TimingInfo");
    function XO({signature: {beatsPerNote: e}, beatsPerSecond: t}) {
        return e / t
    }
    i(XO, "timingToNoteDuration");
    var Xn = M(X());
    function jq(e, t) {
        return {
            kind: "press",
            pitch: e,
            afterOrigin: t
        }
    }
    i(jq, "PressCommand");
    function Uq(e, t) {
        return {
            kind: "release",
            pitch: e,
            afterOrigin: t
        }
    }
    i(Uq, "ReleaseCommand");
    function Hq(e, t) {
        return (0,
        Xn.compare)(e.afterOrigin, t.afterOrigin)
    }
    i(Hq, "compareCommand");
    var Dh = (0,
    Xn.UnionMatcher)({
        note({pitch: e, value: t}, n, {commands: a, note: r}) {
            let u = t.valueOf() * r;
            return a.push(jq(e, n)),
            a.push(Uq(e, n + u)),
            u
        },
        rest({value: e}, t, {note: n}) {
            return e.valueOf() * n
        },
        harmony({parts: e}, t, n) {
            let a = 0;
            for (let r of e)
                a = (0,
                Xn.max)(a, Dh(r, t, n));
            return a
        },
        melody({parts: e}, t, n) {
            let a = 0;
            for (let r of e)
                a += Dh(r, t + a, n);
            return a
        }
    });
    function QO(e, t) {
        let n = new Array
          , a = XO(t)
          , r = Dh(e, 0, {
            commands: n,
            note: a
        });
        return n.sort(Hq),
        {
            commands: n,
            duration: r
        }
    }
    i(QO, "sequence");
    function ZO({commands: e}, t) {
        let n = !1;
        return {
            play() {
                (async function() {
                    let a = 0;
                    for (let {kind: r, pitch: u, afterOrigin: l} of e) {
                        let o = (0,
                        Xn.max)(0, l - a);
                        if (o > .001 && (await (0,
                        Xn.sleep)(o * 1e3),
                        a = l),
                        n)
                            return;
                        t[r](u)
                    }
                }
                )()
            },
            stop() {
                n = !0,
                t.releaseAll()
            }
        }
    }
    i(ZO, "createProgramPlayer");
    var vn = M(ee());
    function kO({persist: e=!1, children: t}) {
        return (0,
        vn.jsx)("div", {
            className: "CPanelContainer",
            children: t
        })
    }
    i(kO, "CPanelContainer");
    var wa = i( ({id: e, title: t, children: n}) => (0,
    vn.jsxs)("div", {
        className: "CPanel",
        "data-id": e,
        children: [(0,
        vn.jsxs)("div", {
            className: "Header",
            children: [(0,
            vn.jsx)("div", {
                children: (0,
                vn.jsx)("div", {
                    className: "Title",
                    children: t
                })
            }), (0,
            vn.jsx)("div", {
                children: (0,
                vn.jsx)("button", {
                    className: "Close",
                    children: "×"
                })
            })]
        }), (0,
        vn.jsx)("div", {
            className: "Body",
            children: n
        })]
    }), "CPanel");
    var AT = M(k());
    var cE = M(Yt());
    var Pi = M(X());
    var IO = "%"
      , JO = (0,
    Pi.StringEnum)(["!", "~", ",", ";", "?", "|", "+", "-", "*", "/", "_", "(", ")", "[", "]", "{", "}", "<", ">", "`", "'", `
`])
      , ZH = (0,
    Pi.StringEnum)(["->"])
      , FO = (0,
    Pi.StringEnum)(["not", "fun"])
      , $O = (0,
    Pi.StringEnum)(["<comment>", "<pitch-class>", "<flat>", "<natural>", "<sharp>", "<number>", "<sub-number>", "<identifier>", "<space>", "<???>"])
      , WO = (0,
    Pi.StringEnum)(["#sof", "#eof"]);
    var Ch = M(X());
    var Ki = M(X());
    function tE(e, t, n, a) {
        n > a && (0,
        Ki.panic)(`invalid character range ${n}..<${a}`);
        let r = t.substring(n, a)
          , u = WO.hasInstance(e)
          , l = r.length === 0;
        return u !== l && (u ? (0,
        Ki.panic)(`'${e}' must have an empty lexeme`) : (0,
        Ki.panic)(`'${e}' must have a non-empty lexeme`)),
        {
            kind: e,
            lexeme: r,
            start: n,
            end: a
        }
    }
    i(tE, "Token");
    function eE(e) {
        return JSON.stringify(e).slice(1, -1)
    }
    i(eE, "escapeLexeme");
    function nE({kind: e, lexeme: t, start: n, end: a}) {
        let r = eE(e)
          , u = eE(t)
          , l = new Ki.StringBuilder;
        return l.append(r.padEnd($O.maxLength)),
        l.append(" ("),
        l.append(n.toString().padStart(4)),
        l.append("..<"),
        l.append(a.toString().padStart(4)),
        l.append(")"),
        e !== t && (l.append(' "'),
        l.append(u),
        l.append('"')),
        l.toString()
    }
    i(nE, "tokenToString");
    var Pq = JO.hasInstance
      , Kq = FO.hasInstance;
    function vs(e) {
        return (0,
        Ch.requires)(!e.global, "pattern must not be global"),
        (0,
        Ch.requires)(!e.sticky, "pattern must not be sticky"),
        t => e.test(t)
    }
    i(vs, "createCharacterTest");
    var aE = vs(new RegExp("^[\\u{2080}-\\u{2089}]$","v"))
      , rE = vs(new RegExp("^[ \\t\\r]$","v"))
      , iE = vs(new RegExp("^[0-9]$","v"))
      , uE = vs(new RegExp("^[\\p{L}]$","v"))
      , lE = se.hasInstance
      , Nh = class {
        constructor(t) {
            this.source = t
        }
        static{i(this, "Scanner")
        }report = new Yn;
        startIndex = 0;
        currentIndex = 0;
        get currentChar() {
            return this.source[this.currentIndex]
        }
        get isAtEnd() {
            return this.currentChar === void 0
        }
        get lexeme() {
            return this.source.slice(this.startIndex, this.currentIndex)
        }
        synchronize() {
            this.startIndex = this.currentIndex
        }
        advance() {
            return this.source[this.currentIndex++]
        }
        check(t) {
            let n = this.currentChar;
            return !!(n !== void 0 && t(n))
        }
        match(t) {
            return this.check(t) ? (this.advance(),
            !0) : !1
        }
        matchConstant(t) {
            return this.match(n => n === t)
        }
        advanceWhile(t) {
            for (; this.match(t); )
                ;
        }
        token(t) {
            return tE(t, this.source, this.startIndex, this.currentIndex)
        }
        tryScan() {
            let t = this.advance();
            if (t !== void 0)
                switch (!0) {
                case rE(t):
                    return this.advanceWhile(rE),
                    this.token("<space>");
                case t === IO:
                    return this.advanceWhile(n => n !== `
`),
                    this.matchConstant(`
`),
                    this.token("<comment>");
                case (t === "b" || t === "♭"):
                    return this.token("<flat>");
                case t === "♮":
                    return this.token("<natural>");
                case (t === "#" || t === "♯"):
                    return this.token("<sharp>");
                case t === "-":
                    return this.token(this.matchConstant(">") ? "->" : "-");
                case Pq(t):
                    return this.token(t);
                case iE(t):
                    return this.advanceWhile(iE),
                    this.token("<number>");
                case aE(t):
                    return this.advanceWhile(aE),
                    this.token("<sub-number>");
                case lE(t):
                    return this.advanceWhile(lE),
                    this.token("<pitch-class>");
                case t === "\\":
                    return this.advanceWhile(uE),
                    this.token("<identifier>");
                default:
                    {
                        this.advanceWhile(uE);
                        let n = this.lexeme;
                        return this.token(Kq(n) ? n : "<???>")
                    }
                }
        }
        scanAll() {
            let t = new Array;
            for (t.push(this.token("#sof")); !this.isAtEnd; ) {
                this.synchronize();
                let n = this.tryScan();
                n && t.push(n)
            }
            return this.synchronize(),
            t.push(this.token("#eof")),
            t
        }
    }
    ;
    function oE(e) {
        let t = new Nh(e)
          , n = t.scanAll();
        return new gs(n,t.report)
    }
    i(oE, "scan");
    var bs = M(ee());
    function sE() {
        let e = dt(n => n.program)
          , {value: t=[]} = (0,
        cE.useMemoCall)(oE, e);
        return (0,
        bs.jsx)("div", {
            className: "CDiagnostics",
            children: (0,
            bs.jsx)("pre", {
                children: (0,
                bs.jsx)("code", {
                    children: t.map(nE).join(`
`)
                })
            })
        })
    }
    i(sE, "CDiagnostics");
    var ie = M(X());
    function dE(e) {
        return e.at(0)
    }
    i(dE, "getRoot");
    function Rh(e) {
        let t = e.at(0) ?? lu(0);
        return e.map(n => Lg(t, n))
    }
    i(Rh, "IntegerNotation");
    function mE(e) {
        return `{${e.join(", ")}}`
    }
    i(mE, "integerNotationToString");
    var pE = {
        5: [0, 7].map(C),
        dim: [0, 3, 6].map(C),
        min: [0, 3, 7].map(C),
        maj: [0, 4, 7].map(C),
        aug: [0, 4, 8].map(C),
        sus2: [0, 2, 7].map(C),
        sus4: [0, 5, 7].map(C),
        add2: [0, 2, 4, 7].map(C),
        add4: [0, 4, 5, 7].map(C),
        add9: [0, 4, 7, 14].map(C),
        add11: [0, 4, 7, 17].map(C),
        dim7: [0, 3, 6, 9].map(C),
        halfdim7: [0, 3, 6, 10].map(C),
        min7: [0, 3, 7, 10].map(C),
        dom7: [0, 4, 7, 10].map(C),
        aug7: [0, 4, 8, 10].map(C),
        minmaj7: [0, 3, 7, 11].map(C),
        maj7: [0, 4, 7, 11].map(C),
        augmaj7: [0, 4, 8, 11].map(C)
    }
      , Vq = (0,
    ie.StringEnum)((0,
    ie.ownKeys)(pE))
      , hE = (0,
    ie.PartialRecord_toTotalFunction)({
        min: !0,
        dim: !0
    }, ie.alwaysFalse)
      , wh = (0,
    ie.PartialRecord_toTotalFunction)({
        maj: "",
        dim: "°",
        min: "m",
        aug: "+",
        dim7: `${"°"}7`,
        halfdim7: `${"𝆩"}7`,
        dom7: "7"
    }, ie.identity);
    function Yq(e) {
        for (let t of Vq) {
            let n = pE[t];
            if ((0,
            ie.compareIterable)(e, n) === ie.Ordering.Equal)
                return t
        }
    }
    i(Yq, "getChordKind");
    function Xq(e) {
        return e.length - 1
    }
    i(Xq, "getMaximumInversion");
    function Qq(e, t) {
        let n = e.slice()
          , a = n.length
          , r = (0,
        ie.sign)(t) * 12;
        function u(l) {
            l = (0,
            ie.modulo)(l, a),
            n[l] = lu(n[l] + r)
        }
        switch (i(u, "shiftIndex"),
        !0) {
        case t === 0:
            break;
        case t > 0:
            {
                for (let l = 0; l <= t; l++)
                    u(l);
                break
            }
        case t < 0:
            {
                for (let l = t; l < 0; l++)
                    u(l);
                break
            }
        }
        return n.sort(ie.compareAny)
    }
    i(Qq, "applyInversion");
    var yE = (0,
    ie.collect)(i(function*(t) {
        let n = Xq(t);
        for (let a = 0; a <= n; a++) {
            let r = Qq(t, -a)
              , u = Yq(Rh(r));
            if (u) {
                let l = un(dE(r))
                  , o = un(dE(t));
                yield{
                    root: l,
                    kind: u,
                    inversion: a,
                    bass: o
                }
            }
        }
    }, "getAllChordKinds"));
    function gE({root: e, kind: t, bass: n, inversion: a}) {
        let r = new ie.StringBuilder;
        return r.append(ta(e)),
        r.append(wh(t)),
        a !== 0 && (r.append("/"),
        r.append(ta(n))),
        r.toString()
    }
    i(gE, "extendedChordToString");
    var vE = (0,
    ie.collect)(function*(e) {
        let t = e.length;
        for (let n = 1; n < t; n++)
            for (let a of sd(e[n])) {
                yield a;
                break
            }
    })
      , bE = (0,
    ie.collect)(function*(e) {
        let t = e.length;
        for (let n = 1; n < t; n++) {
            let a = C(e[n] - e[n - 1]);
            for (let r of sd(a)) {
                yield r;
                break
            }
        }
    });
    var nt = M(X());
    var Cl = M(X());
    function qh(e) {
        let t = e.slice()
          , n = new Set(t);
        function a() {
            return t[Symbol.iterator]()
        }
        i(a, "iterator");
        let r = i(o => (0,
        Cl.Set_hasAny)(n, o), "hasInstance")
          , u = i(o => {
            if (r(o))
                return o;
            throw new Error(`invalid number member ${o}`)
        }
        , "constructor");
        function l() {
            return `[${t.join(", ")}]`
        }
        return i(l, "toString"),
        (0,
        Cl.defineProperty)(u, "name", {
            configurable: !0,
            value: "NumberEnum(_)"
        }),
        (0,
        Cl.defineProperty)(u, Symbol.hasInstance, {
            configurable: !0,
            writable: !0,
            enumerable: !0,
            value: void 0
        }),
        u.values = t,
        u.setOfValues = n,
        u.hasInstance = r,
        u[Symbol.hasInstance] = r,
        u[Symbol.iterator] = a,
        u.toString = l,
        u
    }
    i(qh, "NumberEnum");
    var At = qh([1, 2, 3, 4, 5, 6, 7]);
    function Zq(e) {
        return `${e.toString()}`
    }
    i(Zq, "scaleDegreeIndexToString");
    var kq = (0,
    nt.Record_toFunction)({
        1: "I",
        2: "II",
        3: "III",
        4: "IV",
        5: "V",
        6: "VI",
        7: "VII"
    })
      , Mt = qh([-1, 0, 1])
      , _E = (0,
    nt.Record_toFunction)({
        [-1]: "♭",
        0: "",
        1: "♯"
    })
      , Iq = (0,
    nt.NewtypeChecker)("ScaleDegree", {
        constrain: nt.isFinite
    })
      , Jq = .25;
    function Xt(e, t) {
        return Iq(e + t * Jq)
    }
    i(Xt, "composeScaleDegree");
    function OE(e) {
        let t = (0,
        nt.round)(e)
          , n = e - t;
        return [At(t), Mt((0,
        nt.sign)(n))]
    }
    i(OE, "decomposeScaleDegree");
    function Ss(e) {
        let[t,n] = OE(e);
        return `${_E(n)}${Zq(t)}`
    }
    i(Ss, "scaleDegreeToString");
    function Fq(e, t=!1) {
        let[n,a] = OE(e)
          , r = `${_E(a)}${kq(n)}`;
        return t && (r = r.toLowerCase()),
        r
    }
    i(Fq, "scaleDegreeToRoman");
    var $q = [Xt(At(1), Mt(0)), Xt(At(2), Mt(-1)), Xt(At(2), Mt(0)), Xt(At(3), Mt(-1)), Xt(At(3), Mt(0)), Xt(At(4), Mt(0)), Xt(At(5), Mt(-1)), Xt(At(5), Mt(0)), Xt(At(6), Mt(-1)), Xt(At(6), Mt(0)), Xt(At(7), Mt(-1)), Xt(At(7), Mt(0))]
      , SE = se.getOrdinal;
    function Nl(e, t) {
        let n = (0,
        nt.modulo)(SE(e) - SE(t), 12);
        return $q[n] ?? (0,
        nt.panic)(`failed to find scale degree of ${e} in the key of ${t} major`)
    }
    i(Nl, "majorScaleDegree");
    function EE(e, t) {
        let n = Nl(e.root, t)
          , a = e.kind;
        return {
            rootDegree: n,
            chordKind: a
        }
    }
    i(EE, "harmonicFunction");
    function TE({rootDegree: e, chordKind: t}) {
        return `${Fq(e, hE(t))}${t !== "min" ? wh(t) : ""}`
    }
    i(TE, "harmonicFunctionToString");
    var ME = M(k());
    var xE = M(X());
    var AE = M(X());
    var Rl = M(ee())
      , xt = i((function({title: t, ...n}) {
        return (0,
        Rl.jsxs)("div", {
            className: "CBox",
            children: [(0,
            Rl.jsx)("div", {
                className: "Title",
                children: t
            }), (0,
            Rl.jsx)("div", {
                className: (0,
                AE.emanSsalc)("Content", n.className),
                ...n
            })]
        })
    }
    ), "CBox");
    var Oe = M(ee())
      , DE = (0,
    ME.memo)(i(function({}) {
        let t = zi(xE.identity)
          , n = dt(c => c.scale.root)
          , a = Rh(t)
          , r = vE(a)
          , u = bE(a)
          , o = t.at(0) && yE(t);
        return (0,
        Oe.jsxs)("div", {
            className: "CChordInfo",
            children: [(0,
            Oe.jsx)(xt, {
                title: "Integer notation",
                children: a.length > 0 && (0,
                Oe.jsx)(Oe.Fragment, {
                    children: mE(a)
                })
            }), (0,
            Oe.jsx)(xt, {
                title: "Interval(s) between note and root",
                children: a.length > 0 && (0,
                Oe.jsx)(Oe.Fragment, {
                    children: r.join(", ")
                })
            }), (0,
            Oe.jsx)(xt, {
                title: "Interval(s) between each note",
                children: a.length > 0 && (0,
                Oe.jsx)(Oe.Fragment, {
                    children: u.join(", ")
                })
            }), (0,
            Oe.jsx)(xt, {
                title: "Chord name(s)",
                children: o && o.map( (c, s) => (0,
                Oe.jsxs)("span", {
                    children: [s !== 0 && (0,
                    Oe.jsx)(Oe.Fragment, {
                        children: ", "
                    }), gE(c), " (", TE(EE(c, n)), ")"]
                }, s))
            }), (0,
            Oe.jsx)(xt, {
                title: "Pitch(es)",
                children: t.map( (c, s) => (0,
                Oe.jsxs)("span", {
                    children: [s !== 0 && (0,
                    Oe.jsx)(Oe.Fragment, {
                        children: ", "
                    }), su(c), " (", Ss(Nl(un(c), n)), ")"]
                }, s))
            })]
        })
    }, "CChordInfo"));
    var vr = M(Yt());
    var qa = M(X())
      , NE = M(k());
    var ve = M(ee())
      , CE = i(function({type: t, value: n, onChange: a, render: r=qa.identity}) {
        let u = (0,
        vr.useSelectEvent)(l => {
            let o = l.target.value;
            t.hasInstance(o) && a(o)
        }
        );
        return (0,
        ve.jsx)("select", {
            value: n,
            onChange: u,
            children: t.values.map(l => (0,
            ve.jsx)("option", {
                value: l,
                children: r(l)
            }, l))
        })
    }, "CEnumSelect")
      , Wq = (0,
    qa.collect)(function*(e) {
        let[t="C"] = e
          , n = e.length;
        if (n !== 0)
            for (let a = 0; a < n; a++) {
                let r = e[a]
                  , u = e[(0,
                qa.modulo)(a + 1, n)];
                yield(0,
                ve.jsxs)("div", {
                    className: "Pitch",
                    children: [(0,
                    ve.jsx)("span", {
                        className: "Value",
                        children: ta(r)
                    }), (0,
                    ve.jsx)("span", {
                        className: "Degree",
                        children: Ss(Nl(r, t))
                    })]
                }, `pitch-${r}`);
                let l = C((0,
                qa.modulo)(se.getOrdinal(u) - se.getOrdinal(r), 12));
                yield(0,
                ve.jsx)("div", {
                    className: "Interval",
                    style: {
                        "--size": l
                    },
                    children: l
                }, `interval-${r}`)
            }
    })
      , RE = (0,
    NE.memo)(i(function({}) {
        let {setRoot: t, setPattern: n} = Hi(d => d.scale)
          , a = dt(d => d.scale.value)
          , r = dt(d => d.scale.aliases)
          , u = dt(d => d.scale.root)
          , l = (0,
        vr.useEvent)(d => {
            t(d)
        }
        )
          , o = dt(d => Oh(d.scale.pattern).next().value)
          , c = (0,
        vr.useEvent)(d => {
            n(_h(d))
        }
        )
          , [s,y] = PO(qa.identity)("limitToScale")
          , m = (0,
        vr.useInputEvent)(d => void y(d.target.checked));
        return (0,
        ve.jsxs)("div", {
            className: "CScaleInfo CBoxContainer",
            children: [(0,
            ve.jsxs)(xt, {
                title: "Current scale",
                children: [(0,
                ve.jsxs)("dl", {
                    children: [(0,
                    ve.jsx)("dt", {
                        children: "Root"
                    }), (0,
                    ve.jsx)("dd", {
                        children: (0,
                        ve.jsx)(CE, {
                            type: se,
                            value: u,
                            onChange: l
                        })
                    }), (0,
                    ve.jsx)("dt", {
                        children: "Scale"
                    }), (0,
                    ve.jsx)("dd", {
                        children: o && (0,
                        ve.jsx)(CE, {
                            type: ps,
                            value: o,
                            onChange: c,
                            render: Sh
                        }) || "???"
                    })]
                }), (0,
                ve.jsxs)("label", {
                    children: [(0,
                    ve.jsx)("input", {
                        type: "checkbox",
                        checked: s,
                        onChange: m
                    }), " ", "limit keyboard to scale"]
                })]
            }), (0,
            ve.jsx)(xt, {
                title: "Also known as",
                children: r.join(", ")
            }), (0,
            ve.jsxs)(xt, {
                title: "Scale pitches",
                children: [(0,
                ve.jsx)("div", {
                    className: "CScale",
                    children: Wq(a)
                }), "(scale degrees are relative to the parallel major scale)"]
            })]
        })
    }, "CScaleInfo"));
    var br = M(k())
      , za = M(Yt());
    function zh({code: e}) {
        return e
    }
    i(zh, "getKeyCode");
    function wE(e, t) {
        return e.startsWith(t) ? e.slice(t.length) : !1
    }
    i(wE, "tryRemovePrefix");
    var e4 = {
        Backquote: "`",
        Minus: "−",
        Equal: "=",
        Backspace: "⌫",
        Tab: "⭾",
        BracketLeft: "[",
        BracketRight: "]",
        Backslash: "\\",
        Semicolon: ";",
        Enter: "↵",
        Quote: "'",
        Comma: ",",
        Period: ".",
        Slash: "/",
        ShiftRight: "⇧",
        Insert: "⎀",
        Home: "⤒",
        PageUp: "⇞",
        Delete: "⌦",
        End: "⤓",
        PageDown: "⇟"
    };
    function qE(e) {
        return wE(e, "Key") || wE(e, "Digit") || e4[e] || e
    }
    i(qE, "keyCodeToString");
    var Li = M(X());
    var bn = M(ee())
      , t4 = (0,
    br.memo)(i(function({pitch: t}) {
        let n = un(t)
          , a = Vg(t)
          , r = qi()
          , u = zi(d => d.includes(t))
          , l = dt(d => d.limitToScale)
          , o = dt(d => d.scale.value.includes(n))
          , s = r.pitchToCode(t).at(0) ?? ""
          , y = (0,
        za.useEvent)( () => {
            (0,
            Li.implies)(l, o) && r.instrument.press(t)
        }
        )
          , m = (0,
        za.useEvent)( () => {
            (0,
            Li.implies)(l, o) && r.instrument.release(t)
        }
        );
        return (0,
        bn.jsxs)("div", {
            className: (0,
            Li.emanSsalc)("CKey", un(t), a ? "Black" : "White", o ? "In" : "Out", l && "Limited", u && "Active"),
            "data-pitch": t,
            onMouseDown: y,
            onMouseLeave: m,
            onMouseUp: m,
            children: [(0,
            bn.jsx)("span", {
                className: "Pitch",
                children: su(t)
            }), (0,
            bn.jsx)("span", {
                className: "Key",
                children: s && qE(s) || " "
            })]
        })
    }, "CKey"))
      , n4 = (0,
    br.memo)(i(function({octave: t}) {
        return (0,
        bn.jsx)("div", {
            className: "COctave",
            children: Eo(ou(se.minimum, t), ou(se.maximum, t)).toArray().map(n => (0,
            bn.jsx)(t4, {
                pitch: n
            }, n))
        })
    }, "CKeyboardOctave"))
      , zE = "F1";
    function jE({octaves: e}) {
        let t = qi()
          , {scale: n, limitToScale: a} = KO()
          , r = (0,
        br.useRef)(null)
          , u = (0,
        br.useCallback)(s => {
            s && document.activeElement === document.body && (r.current = s,
            s.focus())
        }
        , [])
          , l = (0,
        za.useEvent)(s => {
            let y = zh(s);
            if (!s.repeat) {
                let m = t.codeToPitch(y)
                  , d = m && un(m);
                d && (0,
                Li.implies)(a, n.value.includes(d)) && t.press(y)
            }
            t.recognizesCode(y) && s.preventDefault()
        }
        )
          , o = (0,
        za.useEvent)(s => {
            let y = zh(s);
            s.repeat || t.release(y),
            t.recognizesCode(y) && s.preventDefault()
        }
        );
        (0,
        za.useWindowEventListener)("keydown", s => {
            s.code === zE && (s.preventDefault(),
            r.current?.focus())
        }
        );
        let c = (0,
        za.useEvent)( () => void t.releaseAll());
        return (0,
        bn.jsxs)("div", {
            ref: u,
            className: "CKeyboard",
            tabIndex: 0,
            onKeyDown: l,
            onKeyUp: o,
            onBlur: c,
            children: [e.map(s => (0,
            bn.jsx)(n4, {
                octave: s
            }, s)), (0,
            bn.jsxs)("div", {
                className: "FocusLost",
                children: ["Click or press ", zE, " to focus"]
            })]
        })
    }
    i(jE, "CKeyboard");
    var MT = M(Yt());
    var Vi = M(k());
    function a4(e, t, n) {
        return t in e ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[t] = n,
        e
    }
    i(a4, "_defineProperty");
    function UE(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var a = Object.getOwnPropertySymbols(e);
            t && (a = a.filter(function(r) {
                return Object.getOwnPropertyDescriptor(e, r).enumerable
            })),
            n.push.apply(n, a)
        }
        return n
    }
    i(UE, "ownKeys");
    function jh(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t] != null ? arguments[t] : {};
            t % 2 ? UE(Object(n), !0).forEach(function(a) {
                a4(e, a, n[a])
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : UE(Object(n)).forEach(function(a) {
                Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a))
            })
        }
        return e
    }
    i(jh, "_objectSpread2");
    function r4(e, t) {
        if (e == null)
            return {};
        var n = {}, a = Object.keys(e), r, u;
        for (u = 0; u < a.length; u++)
            r = a[u],
            !(t.indexOf(r) >= 0) && (n[r] = e[r]);
        return n
    }
    i(r4, "_objectWithoutPropertiesLoose");
    function BE(e, t) {
        if (e == null)
            return {};
        var n = r4(e, t), a, r;
        if (Object.getOwnPropertySymbols) {
            var u = Object.getOwnPropertySymbols(e);
            for (r = 0; r < u.length; r++)
                a = u[r],
                !(t.indexOf(a) >= 0) && Object.prototype.propertyIsEnumerable.call(e, a) && (n[a] = e[a])
        }
        return n
    }
    i(BE, "_objectWithoutProperties");
    function PE(e, t) {
        return i4(e) || u4(e, t) || l4(e, t) || o4()
    }
    i(PE, "_slicedToArray");
    function i4(e) {
        if (Array.isArray(e))
            return e
    }
    i(i4, "_arrayWithHoles");
    function u4(e, t) {
        if (!(typeof Symbol > "u" || !(Symbol.iterator in Object(e)))) {
            var n = []
              , a = !0
              , r = !1
              , u = void 0;
            try {
                for (var l = e[Symbol.iterator](), o; !(a = (o = l.next()).done) && (n.push(o.value),
                !(t && n.length === t)); a = !0)
                    ;
            } catch (c) {
                r = !0,
                u = c
            } finally {
                try {
                    !a && l.return != null && l.return()
                } finally {
                    if (r)
                        throw u
                }
            }
            return n
        }
    }
    i(u4, "_iterableToArrayLimit");
    function l4(e, t) {
        if (e) {
            if (typeof e == "string")
                return HE(e, t);
            var n = Object.prototype.toString.call(e).slice(8, -1);
            if (n === "Object" && e.constructor && (n = e.constructor.name),
            n === "Map" || n === "Set")
                return Array.from(e);
            if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
                return HE(e, t)
        }
    }
    i(l4, "_unsupportedIterableToArray");
    function HE(e, t) {
        (t == null || t > e.length) && (t = e.length);
        for (var n = 0, a = new Array(t); n < t; n++)
            a[n] = e[n];
        return a
    }
    i(HE, "_arrayLikeToArray");
    function o4() {
        throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
    }
    i(o4, "_nonIterableRest");
    function c4(e, t, n) {
        return t in e ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[t] = n,
        e
    }
    i(c4, "_defineProperty");
    function KE(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var a = Object.getOwnPropertySymbols(e);
            t && (a = a.filter(function(r) {
                return Object.getOwnPropertyDescriptor(e, r).enumerable
            })),
            n.push.apply(n, a)
        }
        return n
    }
    i(KE, "ownKeys");
    function LE(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t] != null ? arguments[t] : {};
            t % 2 ? KE(Object(n), !0).forEach(function(a) {
                c4(e, a, n[a])
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : KE(Object(n)).forEach(function(a) {
                Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a))
            })
        }
        return e
    }
    i(LE, "_objectSpread2");
    function s4() {
        for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
            t[n] = arguments[n];
        return function(a) {
            return t.reduceRight(function(r, u) {
                return u(r)
            }, a)
        }
    }
    i(s4, "compose");
    function wl(e) {
        return i(function t() {
            for (var n = this, a = arguments.length, r = new Array(a), u = 0; u < a; u++)
                r[u] = arguments[u];
            return r.length >= e.length ? e.apply(this, r) : function() {
                for (var l = arguments.length, o = new Array(l), c = 0; c < l; c++)
                    o[c] = arguments[c];
                return t.apply(n, [].concat(r, o))
            }
        }, "curried")
    }
    i(wl, "curry");
    function Os(e) {
        return {}.toString.call(e).includes("Object")
    }
    i(Os, "isObject");
    function f4(e) {
        return !Object.keys(e).length
    }
    i(f4, "isEmpty");
    function ql(e) {
        return typeof e == "function"
    }
    i(ql, "isFunction");
    function d4(e, t) {
        return Object.prototype.hasOwnProperty.call(e, t)
    }
    i(d4, "hasOwnProperty");
    function m4(e, t) {
        return Os(t) || ja("changeType"),
        Object.keys(t).some(function(n) {
            return !d4(e, n)
        }) && ja("changeField"),
        t
    }
    i(m4, "validateChanges");
    function p4(e) {
        ql(e) || ja("selectorType")
    }
    i(p4, "validateSelector");
    function h4(e) {
        ql(e) || Os(e) || ja("handlerType"),
        Os(e) && Object.values(e).some(function(t) {
            return !ql(t)
        }) && ja("handlersType")
    }
    i(h4, "validateHandler");
    function y4(e) {
        e || ja("initialIsRequired"),
        Os(e) || ja("initialType"),
        f4(e) && ja("initialContent")
    }
    i(y4, "validateInitial");
    function g4(e, t) {
        throw new Error(e[t] || e.default)
    }
    i(g4, "throwError");
    var v4 = {
        initialIsRequired: "initial state is required",
        initialType: "initial state should be an object",
        initialContent: "initial state shouldn't be an empty object",
        handlerType: "handler should be an object or a function",
        handlersType: "all handlers should be a functions",
        selectorType: "selector should be a function",
        changeType: "provided value of changes should be an object",
        changeField: 'it seams you want to change a field in the state which is not specified in the "initial" state',
        default: "an unknown error accured in `state-local` package"
    }
      , ja = wl(g4)(v4)
      , _s = {
        changes: m4,
        selector: p4,
        handler: h4,
        initial: y4
    };
    function b4(e) {
        var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        _s.initial(e),
        _s.handler(t);
        var n = {
            current: e
        }
          , a = wl(O4)(n, t)
          , r = wl(_4)(n)
          , u = wl(_s.changes)(e)
          , l = wl(S4)(n);
        function o() {
            var s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function(y) {
                return y
            }
            ;
            return _s.selector(s),
            s(n.current)
        }
        i(o, "getState");
        function c(s) {
            s4(a, r, u, l)(s)
        }
        return i(c, "setState"),
        [o, c]
    }
    i(b4, "create");
    function S4(e, t) {
        return ql(t) ? t(e.current) : t
    }
    i(S4, "extractChanges");
    function _4(e, t) {
        return e.current = LE(LE({}, e.current), t),
        t
    }
    i(_4, "updateState");
    function O4(e, t, n) {
        return ql(t) ? t(e.current) : Object.keys(n).forEach(function(a) {
            var r;
            return (r = t[a]) === null || r === void 0 ? void 0 : r.call(t, e.current[a])
        }),
        n
    }
    i(O4, "didStateUpdate");
    var E4 = {
        create: b4
    }
      , GE = E4;
    var T4 = {
        paths: {
            vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs"
        }
    }
      , VE = T4;
    function A4(e) {
        return i(function t() {
            for (var n = this, a = arguments.length, r = new Array(a), u = 0; u < a; u++)
                r[u] = arguments[u];
            return r.length >= e.length ? e.apply(this, r) : function() {
                for (var l = arguments.length, o = new Array(l), c = 0; c < l; c++)
                    o[c] = arguments[c];
                return t.apply(n, [].concat(r, o))
            }
        }, "curried")
    }
    i(A4, "curry");
    var YE = A4;
    function M4(e) {
        return {}.toString.call(e).includes("Object")
    }
    i(M4, "isObject");
    var XE = M4;
    function x4(e) {
        return e || QE("configIsRequired"),
        XE(e) || QE("configType"),
        e.urls ? (D4(),
        {
            paths: {
                vs: e.urls.monacoBase
            }
        }) : e
    }
    i(x4, "validateConfig");
    function D4() {
        console.warn(ZE.deprecation)
    }
    i(D4, "informAboutDeprecation");
    function C4(e, t) {
        throw new Error(e[t] || e.default)
    }
    i(C4, "throwError");
    var ZE = {
        configIsRequired: "the configuration object is required",
        configType: "the configuration object should be an object",
        default: "an unknown error accured in `@monaco-editor/loader` package",
        deprecation: `Deprecation warning!
    You are using deprecated way of configuration.

    Instead of using
      monaco.config({ urls: { monacoBase: '...' } })
    use
      monaco.config({ paths: { vs: '...' } })

    For more please check the link https://github.com/suren-atoyan/monaco-loader#config
  `
    }
      , QE = YE(C4)(ZE)
      , N4 = {
        config: x4
    }
      , kE = N4;
    var R4 = i(function() {
        for (var t = arguments.length, n = new Array(t), a = 0; a < t; a++)
            n[a] = arguments[a];
        return function(r) {
            return n.reduceRight(function(u, l) {
                return l(u)
            }, r)
        }
    }, "compose")
      , IE = R4;
    function JE(e, t) {
        return Object.keys(t).forEach(function(n) {
            t[n]instanceof Object && e[n] && Object.assign(t[n], JE(e[n], t[n]))
        }),
        jh(jh({}, e), t)
    }
    i(JE, "merge");
    var FE = JE;
    var w4 = {
        type: "cancelation",
        msg: "operation is manually canceled"
    };
    function q4(e) {
        var t = !1
          , n = new Promise(function(a, r) {
            e.then(function(u) {
                return t ? r(w4) : a(u)
            }),
            e.catch(r)
        }
        );
        return n.cancel = function() {
            return t = !0
        }
        ,
        n
    }
    i(q4, "makeCancelable");
    var Es = q4;
    var z4 = GE.create({
        config: VE,
        isInitialized: !1,
        resolve: null,
        reject: null,
        monaco: null
    })
      , $E = PE(z4, 2)
      , zl = $E[0]
      , Ts = $E[1];
    function j4(e) {
        var t = kE.config(e)
          , n = t.monaco
          , a = BE(t, ["monaco"]);
        Ts(function(r) {
            return {
                config: FE(r.config, a),
                monaco: n
            }
        })
    }
    i(j4, "config");
    function U4() {
        var e = zl(function(t) {
            var n = t.monaco
              , a = t.isInitialized
              , r = t.resolve;
            return {
                monaco: n,
                isInitialized: a,
                resolve: r
            }
        });
        if (!e.isInitialized) {
            if (Ts({
                isInitialized: !0
            }),
            e.monaco)
                return e.resolve(e.monaco),
                Es(Uh);
            if (window.monaco && window.monaco.editor)
                return WE(window.monaco),
                e.resolve(window.monaco),
                Es(Uh);
            IE(H4, P4)(K4)
        }
        return Es(Uh)
    }
    i(U4, "init");
    function H4(e) {
        return document.body.appendChild(e)
    }
    i(H4, "injectScripts");
    function B4(e) {
        var t = document.createElement("script");
        return e && (t.src = e),
        t
    }
    i(B4, "createScript");
    function P4(e) {
        var t = zl(function(a) {
            var r = a.config
              , u = a.reject;
            return {
                config: r,
                reject: u
            }
        })
          , n = B4("".concat(t.config.paths.vs, "/loader.js"));
        return n.onload = function() {
            return e()
        }
        ,
        n.onerror = t.reject,
        n
    }
    i(P4, "getMonacoLoaderScript");
    function K4() {
        var e = zl(function(n) {
            var a = n.config
              , r = n.resolve
              , u = n.reject;
            return {
                config: a,
                resolve: r,
                reject: u
            }
        })
          , t = window.require;
        t.config(e.config),
        t(["vs/editor/editor.main"], function(n) {
            WE(n),
            e.resolve(n)
        }, function(n) {
            e.reject(n)
        })
    }
    i(K4, "configureLoader");
    function WE(e) {
        zl().monaco || Ts({
            monaco: e
        })
    }
    i(WE, "storeMonacoInstance");
    function L4() {
        return zl(function(e) {
            var t = e.monaco;
            return t
        })
    }
    i(L4, "__getMonacoInstance");
    var Uh = new Promise(function(e, t) {
        return Ts({
            resolve: e,
            reject: t
        })
    }
    )
      , G4 = {
        config: j4,
        init: U4,
        __getMonacoInstance: L4
    }
      , Sr = G4;
    var eT = M(k(), 1)
      , Be = M(k(), 1);
    var tT = M(k(), 1)
      , Ms = M(k(), 1)
      , nT = M(k(), 1)
      , rT = M(k(), 1)
      , xs = M(k(), 1)
      , az = M(k(), 1);
    var lT = M(k(), 1)
      , be = M(k(), 1);
    var Ds = M(k(), 1);
    var V4 = {
        wrapper: {
            display: "flex",
            position: "relative",
            textAlign: "initial"
        },
        fullWidth: {
            width: "100%"
        },
        hide: {
            display: "none"
        }
    }
      , Hh = V4
      , Y4 = {
        container: {
            display: "flex",
            height: "100%",
            width: "100%",
            justifyContent: "center",
            alignItems: "center"
        }
    }
      , X4 = Y4;
    function Q4({children: e}) {
        return nT.default.createElement("div", {
            style: X4.container
        }, e)
    }
    i(Q4, "Me");
    var Z4 = Q4
      , k4 = Z4;
    function I4({width: e, height: t, isEditorReady: n, loading: a, _ref: r, className: u, wrapperProps: l}) {
        return Ms.default.createElement("section", {
            style: {
                ...Hh.wrapper,
                width: e,
                height: t
            },
            ...l
        }, !n && Ms.default.createElement(k4, null, a), Ms.default.createElement("div", {
            ref: r,
            style: {
                ...Hh.fullWidth,
                ...!n && Hh.hide
            },
            className: u
        }))
    }
    i(I4, "Ee");
    var J4 = I4
      , aT = (0,
    tT.memo)(J4);
    function F4(e) {
        (0,
        rT.useEffect)(e, [])
    }
    i(F4, "Ce");
    var iT = F4;
    function $4(e, t, n=!0) {
        let a = (0,
        xs.useRef)(!0);
        (0,
        xs.useEffect)(a.current || !n ? () => {
            a.current = !1
        }
        : e, t)
    }
    i($4, "he");
    var Dt = $4;
    function jl() {}
    i(jl, "D");
    function Gi(e, t, n, a) {
        return W4(e, a) || ez(e, t, n, a)
    }
    i(Gi, "h");
    function W4(e, t) {
        return e.editor.getModel(uT(e, t))
    }
    i(W4, "De");
    function ez(e, t, n, a) {
        return e.editor.createModel(t, n, a ? uT(e, a) : void 0)
    }
    i(ez, "be");
    function uT(e, t) {
        return e.Uri.parse(t)
    }
    i(uT, "te");
    function tz({original: e, modified: t, language: n, originalLanguage: a, modifiedLanguage: r, originalModelPath: u, modifiedModelPath: l, keepCurrentOriginalModel: o=!1, keepCurrentModifiedModel: c=!1, theme: s="light", loading: y="Loading...", options: m={}, height: d="100%", width: g="100%", className: T, wrapperProps: A={}, beforeMount: R=jl, onMount: p=jl}) {
        let[f,h] = (0,
        Be.useState)(!1)
          , [v,S] = (0,
        Be.useState)(!0)
          , x = (0,
        Be.useRef)(null)
          , D = (0,
        Be.useRef)(null)
          , z = (0,
        Be.useRef)(null)
          , V = (0,
        Be.useRef)(p)
          , q = (0,
        Be.useRef)(R)
          , Je = (0,
        Be.useRef)(!1);
        iT( () => {
            let oe = Sr.init();
            return oe.then(Ve => (D.current = Ve) && S(!1)).catch(Ve => Ve?.type !== "cancelation" && console.error("Monaco initialization: error:", Ve)),
            () => x.current ? Xi() : oe.cancel()
        }
        ),
        Dt( () => {
            if (x.current && D.current) {
                let oe = x.current.getOriginalEditor()
                  , Ve = Gi(D.current, e || "", a || n || "text", u || "");
                Ve !== oe.getModel() && oe.setModel(Ve)
            }
        }
        , [u], f),
        Dt( () => {
            if (x.current && D.current) {
                let oe = x.current.getModifiedEditor()
                  , Ve = Gi(D.current, t || "", r || n || "text", l || "");
                Ve !== oe.getModel() && oe.setModel(Ve)
            }
        }
        , [l], f),
        Dt( () => {
            let oe = x.current.getModifiedEditor();
            oe.getOption(D.current.editor.EditorOption.readOnly) ? oe.setValue(t || "") : t !== oe.getValue() && (oe.executeEdits("", [{
                range: oe.getModel().getFullModelRange(),
                text: t || "",
                forceMoveMarkers: !0
            }]),
            oe.pushUndoStop())
        }
        , [t], f),
        Dt( () => {
            x.current?.getModel()?.original.setValue(e || "")
        }
        , [e], f),
        Dt( () => {
            let {original: oe, modified: Ve} = x.current.getModel();
            D.current.editor.setModelLanguage(oe, a || n || "text"),
            D.current.editor.setModelLanguage(Ve, r || n || "text")
        }
        , [n, a, r], f),
        Dt( () => {
            D.current?.editor.setTheme(s)
        }
        , [s], f),
        Dt( () => {
            x.current?.updateOptions(m)
        }
        , [m], f);
        let Tr = (0,
        Be.useCallback)( () => {
            if (!D.current)
                return;
            q.current(D.current);
            let oe = Gi(D.current, e || "", a || n || "text", u || "")
              , Ve = Gi(D.current, t || "", r || n || "text", l || "");
            x.current?.setModel({
                original: oe,
                modified: Ve
            })
        }
        , [n, t, r, e, a, u, l])
          , Hl = (0,
        Be.useCallback)( () => {
            !Je.current && z.current && (x.current = D.current.editor.createDiffEditor(z.current, {
                automaticLayout: !0,
                ...m
            }),
            Tr(),
            D.current?.editor.setTheme(s),
            h(!0),
            Je.current = !0)
        }
        , [m, s, Tr]);
        (0,
        Be.useEffect)( () => {
            f && V.current(x.current, D.current)
        }
        , [f]),
        (0,
        Be.useEffect)( () => {
            !v && !f && Hl()
        }
        , [v, f, Hl]);
        function Xi() {
            let oe = x.current?.getModel();
            o || oe?.original?.dispose(),
            c || oe?.modified?.dispose(),
            x.current?.dispose()
        }
        return i(Xi, "I"),
        Be.default.createElement(aT, {
            width: g,
            height: d,
            isEditorReady: f,
            loading: y,
            _ref: z,
            className: T,
            wrapperProps: A
        })
    }
    i(tz, "Oe");
    var nz = tz
      , Q5 = (0,
    eT.memo)(nz);
    function rz(e) {
        let t = (0,
        Ds.useRef)();
        return (0,
        Ds.useEffect)( () => {
            t.current = e
        }
        , [e]),
        t.current
    }
    i(rz, "He");
    var iz = rz
      , As = new Map;
    function uz({defaultValue: e, defaultLanguage: t, defaultPath: n, value: a, language: r, path: u, theme: l="light", line: o, loading: c="Loading...", options: s={}, overrideServices: y={}, saveViewState: m=!0, keepCurrentModel: d=!1, width: g="100%", height: T="100%", className: A, wrapperProps: R={}, beforeMount: p=jl, onMount: f=jl, onChange: h, onValidate: v=jl}) {
        let[S,x] = (0,
        be.useState)(!1)
          , [D,z] = (0,
        be.useState)(!0)
          , V = (0,
        be.useRef)(null)
          , q = (0,
        be.useRef)(null)
          , Je = (0,
        be.useRef)(null)
          , Tr = (0,
        be.useRef)(f)
          , Hl = (0,
        be.useRef)(p)
          , Xi = (0,
        be.useRef)()
          , oe = (0,
        be.useRef)(a)
          , Ve = iz(u)
          , Xh = (0,
        be.useRef)(!1)
          , Rs = (0,
        be.useRef)(!1);
        iT( () => {
            let Fe = Sr.init();
            return Fe.then(Zn => (V.current = Zn) && z(!1)).catch(Zn => Zn?.type !== "cancelation" && console.error("Monaco initialization: error:", Zn)),
            () => q.current ? NT() : Fe.cancel()
        }
        ),
        Dt( () => {
            let Fe = Gi(V.current, e || a || "", t || r || "", u || n || "");
            Fe !== q.current?.getModel() && (m && As.set(Ve, q.current?.saveViewState()),
            q.current?.setModel(Fe),
            m && q.current?.restoreViewState(As.get(u)))
        }
        , [u], S),
        Dt( () => {
            q.current?.updateOptions(s)
        }
        , [s], S),
        Dt( () => {
            !q.current || a === void 0 || (q.current.getOption(V.current.editor.EditorOption.readOnly) ? q.current.setValue(a) : a !== q.current.getValue() && (Rs.current = !0,
            q.current.executeEdits("", [{
                range: q.current.getModel().getFullModelRange(),
                text: a,
                forceMoveMarkers: !0
            }]),
            q.current.pushUndoStop(),
            Rs.current = !1))
        }
        , [a], S),
        Dt( () => {
            let Fe = q.current?.getModel();
            Fe && r && V.current?.editor.setModelLanguage(Fe, r)
        }
        , [r], S),
        Dt( () => {
            o !== void 0 && q.current?.revealLine(o)
        }
        , [o], S),
        Dt( () => {
            V.current?.editor.setTheme(l)
        }
        , [l], S);
        let Qh = (0,
        be.useCallback)( () => {
            if (!(!Je.current || !V.current) && !Xh.current) {
                Hl.current(V.current);
                let Fe = u || n
                  , Zn = Gi(V.current, a || e || "", t || r || "", Fe || "");
                q.current = V.current?.editor.create(Je.current, {
                    model: Zn,
                    automaticLayout: !0,
                    ...s
                }, y),
                m && q.current.restoreViewState(As.get(Fe)),
                V.current.editor.setTheme(l),
                o !== void 0 && q.current.revealLine(o),
                x(!0),
                Xh.current = !0
            }
        }
        , [e, t, n, a, r, u, s, y, m, l, o]);
        (0,
        be.useEffect)( () => {
            S && Tr.current(q.current, V.current)
        }
        , [S]),
        (0,
        be.useEffect)( () => {
            !D && !S && Qh()
        }
        , [D, S, Qh]),
        oe.current = a,
        (0,
        be.useEffect)( () => {
            S && h && (Xi.current?.dispose(),
            Xi.current = q.current?.onDidChangeModelContent(Fe => {
                Rs.current || h(q.current.getValue(), Fe)
            }
            ))
        }
        , [S, h]),
        (0,
        be.useEffect)( () => {
            if (S) {
                let Fe = V.current.editor.onDidChangeMarkers(Zn => {
                    let ws = q.current.getModel()?.uri;
                    if (ws && Zn.find(qs => qs.path === ws.path)) {
                        let qs = V.current.editor.getModelMarkers({
                            resource: ws
                        });
                        v?.(qs)
                    }
                }
                );
                return () => {
                    Fe?.dispose()
                }
            }
            return () => {}
        }
        , [S, v]);
        function NT() {
            Xi.current?.dispose(),
            d ? m && As.set(u, q.current.saveViewState()) : q.current.getModel()?.dispose(),
            q.current.dispose()
        }
        return i(NT, "pe"),
        be.default.createElement(aT, {
            width: g,
            height: T,
            isEditorReady: S,
            loading: c,
            _ref: Je,
            className: A,
            wrapperProps: R
        })
    }
    i(uz, "Ve");
    var lz = uz
      , oT = (0,
    lT.memo)(lz);
    var fT = M(Yt())
      , dT = M(X());
    function cT(e) {
        let t;
        return (n, ...a) => {
            t !== void 0 && clearTimeout(t),
            t = setTimeout(n, e, ...a)
        }
    }
    i(cT, "createDebouncer");
    var sT = "DawesRechordnizer";
    var Bh = M(ee())
      , oz = {
        fontFamily: '"JetBrains Mono", monospace',
        language: "text",
        automaticLayout: !0
    }
      , cz = cT(500)
      , sz = `${sT}/Scratchpad`
      , mT = (0,
    Vi.memo)(i(function({}) {
        let {setProgram: t} = Hi(dT.identity)
          , n = (0,
        Vi.useRef)(null)
          , a = (0,
        Vi.useCallback)( (u, l) => {
            n.current = u;
            let o = u.getModel();
            o && (o.pushEOL(l.editor.EndOfLineSequence.LF),
            o.onDidChangeContent( () => {
                let c = o.getValue();
                cz( () => {
                    t(c),
                    localStorage.setItem(sz, c)
                }
                )
            }
            ))
        }
        , [])
          , r = (0,
        fT.useEvent)(u => {
            u.code === "KeyS" && u.ctrlKey && u.preventDefault()
        }
        );
        return (0,
        Bh.jsx)("div", {
            className: "CEditor",
            onKeyDown: r,
            children: (0,
            Bh.jsx)(oT, {
                onMount: a,
                height: "40vh",
                options: oz,
                defaultValue: Mh
            })
        })
    }, "CEditor"));
    var Yi = M(k());
    var xe = M(X());
    var gP = (0,
    xe.StringEnum)({
        "𝄫": -2,
        "♭": -1,
        "♮": 0,
        "♯": 1,
        "𝄪": 2
    }).withDefault("♮")
      , pT = (0,
    xe.NewtypeChecker)("StaffPosition", {
        constrain: xe.isInteger
    })
      , G = (0,
    xe.NewtypeChecker)("StaffLine", {
        constrain: xe.isInteger
    });
    function hT(e) {
        return e / 2
    }
    i(hT, "approximateStaffLine");
    function yz(e) {
        return G((0,
        xe.trunc)(e / 2))
    }
    i(yz, "staffLine");
    var gz = [G(5), G(4), G(3), G(2), G(1), G(-1), G(-2), G(-3), G(-4), G(-5)]
      , vP = [G(7), G(6), G(5), G(4), G(3), G(2), G(1), G(0), G(-1), G(-2), G(-3), G(-4), G(-5), G(-6), G(-7)];
    function yT(e) {
        return e === 0 || (0,
        xe.abs)(e) > 5
    }
    i(yT, "staffLineNeedsSupport");
    var vz = fd("C", 4);
    function bz(e) {
        return pT(e - vz)
    }
    i(bz, "diatonicPitchStaffPosition");
    function Sz(e) {
        let t = new Set(gz);
        for (let {position: n} of e) {
            if (n === 0) {
                t.add(G(0));
                continue
            }
            for (let a = yz(n); a !== 0; a -= (0,
            xe.sign)(a))
                t.add(G(a))
        }
        return [...t].sort(xe.compare)
    }
    i(Sz, "notesToLines");
    function _z(e, t) {
        let[n,a] = Xg(e);
        return {
            position: bz(n),
            inverseLength: 1,
            modifier: a ? "♯" : "♮",
            offset: 0
        }
    }
    i(_z, "drawPitch");
    function Ph(e, t) {
        return t.position - e.position <= 1
    }
    i(Ph, "notesTouch");
    function gT(e, t=hs) {
        let n = e.map(u => _z(u, t)).sort( ({position: u}, {position: l}) => u - l)
          , a = n.length;
        for (let u = 1; u < a; u++) {
            let l = n[u - 1]
              , o = n[u]
              , c = u + 1 < a ? n[u + 1] : void 0;
            Ph(l, o) && (c === void 0 || !Ph(o, c)) && o.modifier === "♯" && (o.position = pT(o.position + 1),
            o.modifier = "♭")
        }
        for (let u = 1; u < a; u++) {
            let l = n[u - 1]
              , o = n[u];
            Ph(l, o) && !l.offset && (o.offset = o.modifier !== "♮" ? -1 : 1)
        }
        return {
            lines: Sz(n),
            notes: n
        }
    }
    i(gT, "preparePitchSetDrawing");
    var bP = (0,
    xe.StringEnum)(["𝄢", "𝄡", "𝄞"])
      , SP = (0,
    xe.Record_toFunction)({
        "𝄞": G(2),
        "𝄡": G(0),
        "𝄢": G(-2)
    })
      , _P = (0,
    xe.Record_toFunction)({
        "𝄞": N("B4"),
        "𝄡": N("C4"),
        "𝄢": N("D3")
    });
    var _r = M(X());
    function bT(e, t, n, a, r) {
        let u = e.measureText(t)
          , l = u.width
          , o = u[`${r}BoundingBoxAscent`] - u[`${r}BoundingBoxDescent`];
        e.fillText(t, n - l / 2, a + o / 2)
    }
    i(bT, "fillCenteredText");
    function Kh(e, t, n) {
        return e = (0,
        _r.clamp2)(e, 0, 1),
        t + (n - t) * e
    }
    i(Kh, "lerp");
    var Lh = 25
      , Oz = 2
      , Ez = 50
      , Tz = 260
      , Az = 80
      , Mz = 75
      , xz = 175
      , Dz = "48px sans-serif";
    function Gh(e) {
        return 175 - e * Lh
    }
    i(Gh, "getLinePositionY");
    var Cz = {
        "𝄞": G(2),
        "𝄡": G(0),
        "𝄢": G(-2)
    };
    function vT(e, t) {
        e.fillStyle = "black",
        e.font = Dz;
        let n = Gh(Cz[t]);
        bT(e, t, Mz, n, "actual")
    }
    i(vT, "drawClef");
    function Nz(e, t, n) {
        let a = yT(t) ? Az : 0
          , r = Ez + a
          , u = Gh(t);
        e.strokeStyle = "black",
        e.lineWidth = Oz,
        e.beginPath(),
        e.moveTo(r + 0, u),
        e.lineTo(r + n - a * 2, u),
        e.stroke()
    }
    i(Nz, "drawLine");
    function Rz(e, {position: t, modifier: n, offset: a}) {
        let r = xz + a * Lh
          , u = Gh(hT(t))
          , o = (e.lineWidth = 2) / 2
          , c = 6 + o
          , s = 10 + o
          , y = 16 - o
          , m = Lh / 2 - o
          , d = -10 * _r.tau / 360
          , g = 0
          , T = 10;
        e.strokeStyle = "black";
        for (let A = 0; A < T; A++) {
            let R = A / (0,
            _r.max)(1, T - 1);
            e.beginPath(),
            e.ellipse(r, u, Kh(R, c, y), Kh(R, s, m), Kh(R, d, g), 0, _r.tau),
            e.stroke()
        }
        n !== "♮" && (e.fillStyle = "black",
        e.font = "48px sans-serif",
        bT(e, n, r - 2 * y, u, "actual"))
    }
    i(Rz, "drawNote");
    function ST(e, {width: t, height: n}, a) {
        e.fillStyle = "white",
        e.fillRect(0, 0, t, n);
        let {lines: r, notes: u} = gT(a);
        for (let l of r)
            Nz(e, l, Tz);
        vT(e, "𝄞"),
        vT(e, "𝄢");
        for (let l of u)
            Rz(e, l)
    }
    i(ST, "drawSheetMusic");
    var _T = M(k());
    var Yh = new Set;
    function wz(e) {
        return Yh.add(e),
        () => Yh.delete(e)
    }
    i(wz, "subscribe");
    function qz() {
        for (let e of Yh)
            e()
    }
    i(qz, "notify");
    var Vh;
    i(function e() {
        Vh?.removeEventListener("change", e),
        Vh = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),
        Vh.addEventListener("change", e),
        qz()
    }, "onResolutionChange")();
    function OT() {
        return (0,
        _T.useSyncExternalStore)(wz, () => window.devicePixelRatio)
    }
    i(OT, "useDevicePixelRatio");
    var Ul = M(X());
    var ET = M(Yt());
    var Qn = M(ee())
      , TT = (0,
    Yi.memo)(i(function({width: t=360, height: n=360}) {
        let a = (0,
        Yi.useRef)(void 0)
          , r = OT()
          , u = zi(Ul.identity)
          , l = dt(y => y.key)
          , {setKey: o} = Hi(Ul.identity)
          , c = (0,
        ET.useInputEvent)(y => {
            let m = +y.target.value;
            Eh.hasInstance(m) && o(m)
        }
        )
          , s = (0,
        Yi.useCallback)(y => {
            if (a.current = void 0,
            y === null)
                return;
            y.width = r * t,
            y.height = r * n,
            y.style.width = `${t}px`,
            y.style.height = `${n}px`;
            let m = a.current = y.getContext("2d") ?? (0,
            Ul.panic)("failed to acquire 2D context");
            m.setTransform(1, 0, 0, 1, 0, 0),
            m.scale(r, r),
            m.clearRect(0, 0, t, n),
            ST(m, {
                width: t,
                height: n
            }, u)
        }
        , [t, n, r, u]);
        return (0,
        Qn.jsxs)("div", {
            className: "CStaff CBoxContainer",
            children: [(0,
            Qn.jsxs)(xt, {
                title: "Key signature",
                children: [(0,
                Qn.jsx)("input", {
                    type: "number",
                    value: l,
                    min: -7,
                    max: 7,
                    step: 1,
                    onChange: c
                }), (0,
                Qn.jsx)("br", {}), qO(l), (0,
                Qn.jsx)("br", {}), Th(l), " Major / ", wO(l), " Minor"]
            }), (0,
            Qn.jsx)(xt, {
                title: "Staff",
                children: (0,
                Qn.jsx)("canvas", {
                    ref: s
                })
            })]
        })
    }, "CStaff"));
    var Pe = M(ee())
      , zz = GO(Bi(Ie(N("C3"), pt), Ie(N("E3"), pt), Ie(N("G3"), pt)), Bi(Ie(N("G3"), pt), Ie(N("B3"), pt), Ie(N("D4"), pt)), Bi(Ie(N("A3"), pt), Ie(N("C4"), pt), Ie(N("E4"), pt)), Bi(Ie(N("F3"), pt), Ie(N("A3"), pt), Ie(N("C4"), pt)), Bi(Ie(N("C3"), fu), Ie(N("E3"), fu), Ie(N("G3"), fu), LO(fu)))
      , jz = YO(VO, {
        beatsPerMinute: 240
    })
      , Uz = QO(zz, jz)
      , Hz = [2, 3, 4, 5, 6];
    function xT() {
        let e = qi()
          , t = (0,
        AT.useRef)(void 0)
          , n = (0,
        MT.useEvent)( () => {
            t.current?.stop(),
            t.current = ZO(Uz, e.instrument),
            t.current.play()
        }
        );
        return (0,
        Pe.jsx)("div", {
            className: "CApp",
            children: (0,
            Pe.jsxs)(kO, {
                children: [(0,
                Pe.jsx)(wa, {
                    id: "scale",
                    title: "Scale",
                    children: (0,
                    Pe.jsx)(RE, {})
                }), (0,
                Pe.jsx)(wa, {
                    id: "chord",
                    title: "Current chord",
                    children: (0,
                    Pe.jsx)(DE, {})
                }), (0,
                Pe.jsx)(wa, {
                    id: "staff",
                    title: "Staff",
                    children: (0,
                    Pe.jsx)(TT, {})
                }), (0,
                Pe.jsx)(wa, {
                    id: "keyboard",
                    title: "Keyboard",
                    children: (0,
                    Pe.jsx)(jE, {
                        octaves: Hz
                    })
                }), (0,
                Pe.jsx)(wa, {
                    id: "player ",
                    title: "Player",
                    children: (0,
                    Pe.jsx)("button", {
                        onClick: n,
                        children: "Play"
                    })
                }), (0,
                Pe.jsx)(wa, {
                    id: "editor",
                    title: "Editor",
                    children: (0,
                    Pe.jsx)(mT, {})
                }), (0,
                Pe.jsx)(wa, {
                    id: "diagnostics",
                    title: "Diagnostics",
                    children: (0,
                    Pe.jsx)(sE, {})
                })]
            })
        })
    }
    i(xT, "CApp");
    var Or = M(ee());
    function CT({keyboard: e}) {
        let t = new Dl;
        return (0,
        Or.jsx)(Or.Fragment, {
            children: (0,
            Or.jsx)(EO, {
                value: e,
                children: (0,
                Or.jsx)(DT.DraftableStoreProvider, {
                    store: xh,
                    initial: t,
                    children: (0,
                    Or.jsx)(xT, {})
                })
            })
        })
    }
    i(CT, "CAppLoader");
    var Ns = M(k());
    var Cs = M(ee())
      , Bz = new Map([["Backquote", N("A#2")], ["Tab", N("B2")], ["KeyQ", N("C3")], ["Digit2", N("C#3")], ["KeyW", N("D3")], ["Digit3", N("D#3")], ["KeyE", N("E3")], ["KeyR", N("F3")], ["Digit5", N("F#3")], ["KeyT", N("G3")], ["Digit6", N("G#3")], ["KeyY", N("A3")], ["Digit7", N("A#3")], ["KeyU", N("B3")], ["KeyI", N("C4")], ["Digit9", N("C#4")], ["KeyO", N("D4")], ["Digit0", N("D#4")], ["KeyP", N("E4")], ["BracketLeft", N("F4")], ["Equal", N("F#4")], ["BracketRight", N("G4")], ["Backspace", N("G#4")], ["Backslash", N("A4")], ["Insert", N("A#4")], ["Delete", N("B4")], ["End", N("C5")], ["Home", N("C#5")], ["PageUp", N("D#5")], ["PageDown", N("D5")], ["ShiftLeft", N("E4")], ["KeyZ", N("F4")], ["KeyS", N("F#4")], ["KeyX", N("G4")], ["KeyD", N("G#4")], ["KeyC", N("A4")], ["KeyF", N("A#4")], ["KeyV", N("B4")], ["KeyB", N("C5")], ["KeyH", N("C#5")], ["KeyN", N("D5")], ["KeyJ", N("D#5")], ["KeyM", N("E5")], ["Comma", N("F5")], ["KeyL", N("F#5")], ["Period", N("G5")], ["Semicolon", N("G#5")], ["Slash", N("A5")], ["Quote", N("A#5")], ["ShiftRight", N("B5")]])
      , Pz = {
        AcousticGrandPiano: "Assets/AcousticGrandPiano.json",
        Marimba: "Assets/Marimba.json",
        Harpischord: "Assets/Harpischord.json",
        Celesta: "Assets/Celesta.json",
        Clavinet: "Assets/Clavinet.json",
        Xylophone: "Assets/Xylophone.json"
    };
    async function Kz(e) {
        let t = await fetch(Pz[e]);
        if (!t.ok)
            throw new Error(`fetch failed: ${t}`);
        let n = await t.json();
        return Ig(kg(n))
    }
    i(Kz, "loadInstrumentWithFont");
    (async function() {
        let e = (0,
        Er.getSearchParam)("debug") !== null ? Ns.StrictMode : Ns.Fragment
          , t = await ((0,
        Er.getSearchParam)("synth") !== null ? SO("triangle") : Kz("AcousticGrandPiano"))
          , n = new _O({
            keybinds: Bz,
            instrument: t
        });
        n.setSustained(!0),
        (0,
        Er.createRootById)("#Viewport").render((0,
        Cs.jsx)(e, {
            children: (0,
            Cs.jsx)(Er.ErrorBoundary, {
                children: (0,
                Cs.jsx)(CT, {
                    keyboard: n
                })
            })
        }))
    }
    )();
}
)();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
