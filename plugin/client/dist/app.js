(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // src/cep-runtime-inject.js
  function defineAt(proto) {
    if (!proto || typeof proto.at === "function") return;
    Object.defineProperty(proto, "at", {
      value: function at(index) {
        const length = this.length >>> 0;
        let position = Math.trunc(Number(index) || 0);
        if (position < 0) position += length;
        if (position < 0 || position >= length) return void 0;
        return this[position];
      },
      writable: true,
      configurable: true
    });
  }
  var init_cep_runtime_inject = __esm({
    "src/cep-runtime-inject.js"() {
      if (typeof Object.hasOwn !== "function") {
        Object.defineProperty(Object, "hasOwn", {
          value: function hasOwn(target, key) {
            return Object.prototype.hasOwnProperty.call(Object(target), key);
          },
          writable: true,
          configurable: true
        });
      }
      defineAt(Array.prototype);
      defineAt(String.prototype);
      if (typeof globalThis.structuredClone !== "function") {
        globalThis.structuredClone = function structuredClone(value) {
          if (value === void 0) return void 0;
          return JSON.parse(JSON.stringify(value));
        };
      }
    }
  });

  // node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      init_cep_runtime_inject();
      var l = Symbol.for("react.element");
      var n = Symbol.for("react.portal");
      var p = Symbol.for("react.fragment");
      var q = Symbol.for("react.strict_mode");
      var r = Symbol.for("react.profiler");
      var t = Symbol.for("react.provider");
      var u = Symbol.for("react.context");
      var v = Symbol.for("react.forward_ref");
      var w = Symbol.for("react.suspense");
      var x = Symbol.for("react.memo");
      var y = Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A2(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z && a[z] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D2 = {};
      function E(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e || B;
      }
      E.prototype.isReactComponent = {};
      E.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E.prototype;
      function G(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e || B;
      }
      var H = G.prototype = new F();
      H.constructor = G;
      C(H, E.prototype);
      H.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K = { current: null };
      var L3 = { key: true, ref: true, __self: true, __source: true };
      function M(a, b, e) {
        var d, c = {}, k = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L3.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e;
        else if (1 < g) {
          for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
          c.children = f;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
      }
      function N(a, b) {
        return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R(a, b, e, d, c) {
        var k = typeof a;
        if ("undefined" === k || "boolean" === k) a = null;
        var h = false;
        if (null === a) h = true;
        else switch (k) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l:
              case n:
                h = true;
            }
        }
        if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
          return a2;
        })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I(a)) for (var g = 0; g < a.length; g++) {
          k = a[g];
          var f = d + Q(k, g);
          h += R(k, b, e, f, c);
        }
        else if (f = A2(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
        else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S2(a, b, e) {
        if (null == a) return a;
        var d = [], c = 0;
        R(a, d, "", "", function(a2) {
          return b.call(e, a2, c++);
        });
        return d;
      }
      function T2(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W2 = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
      function X2() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S2, forEach: function(a, b, e) {
        S2(a, function() {
          b.apply(this, arguments);
        }, e);
      }, count: function(a) {
        var b = 0;
        S2(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S2(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W2;
      exports.act = X2;
      exports.cloneElement = function(a, b, e) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k = a.ref, h = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k = b.ref, h = K.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f in b) J.call(b, f) && !L3.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M;
      exports.createFactory = function(a) {
        var b = M.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T2 };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X2;
      exports.useCallback = function(a, b) {
        return U.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e) {
        return U.current.useImperativeHandle(a, b, e);
      };
      exports.useInsertionEffect = function(a, b) {
        return U.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e) {
        return U.current.useReducer(a, b, e);
      };
      exports.useRef = function(a) {
        return U.current.useRef(a);
      };
      exports.useState = function(a) {
        return U.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e) {
        return U.current.useSyncExternalStore(a, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // node_modules/react/index.js
  var require_react = __commonJS({
    "node_modules/react/index.js"(exports, module) {
      "use strict";
      init_cep_runtime_inject();
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      init_cep_runtime_inject();
      function f(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e = a[d];
          if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
          else break a;
        }
      }
      function h(a) {
        return 0 === a.length ? null : a[0];
      }
      function k(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x = a[n];
            if (0 > g(C, c)) n < e && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var l;
      var p;
      var q;
      var r = [];
      var t = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z = false;
      var A2 = false;
      var B = false;
      var D2 = "function" === typeof setTimeout ? setTimeout : null;
      var E = "function" === typeof clearTimeout ? clearTimeout : null;
      var F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a) {
        for (var b = h(t); null !== b; ) {
          if (null === b.callback) k(t);
          else if (b.startTime <= a) k(t), b.sortIndex = b.expirationTime, f(r, b);
          else break;
          b = h(t);
        }
      }
      function H(a) {
        B = false;
        G(a);
        if (!A2) if (null !== h(r)) A2 = true, I(J);
        else {
          var b = h(t);
          null !== b && K(H, b.startTime - a);
        }
      }
      function J(a, b) {
        A2 = false;
        B && (B = false, E(L3), L3 = -1);
        z = true;
        var c = y;
        try {
          G(b);
          for (v = h(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h(r) && k(r);
              G(b);
            } else k(r);
            v = h(r);
          }
          if (null !== v) var w = true;
          else {
            var m = h(t);
            null !== m && K(H, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y = c, z = false;
        }
      }
      var N = false;
      var O = null;
      var L3 = -1;
      var P = 5;
      var Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O) {
          var a = exports.unstable_now();
          Q = a;
          var b = true;
          try {
            b = O(true, a);
          } finally {
            b ? S2() : (N = false, O = null);
          }
        } else N = false;
      }
      var S2;
      if ("function" === typeof F) S2 = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T2 = new MessageChannel(), U = T2.port2;
        T2.port1.onmessage = R;
        S2 = function() {
          U.postMessage(null);
        };
      } else S2 = function() {
        D2(R, 0);
      };
      var T2;
      var U;
      function I(a) {
        O = a;
        N || (N = true, S2());
      }
      function K(a, b) {
        L3 = D2(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A2 || z || (A2 = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c + e;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f(t, a), null === h(r) && a === h(t) && (B ? (E(L3), L3 = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A2 || z || (A2 = true, I(J)));
        return a;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      init_cep_runtime_inject();
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      init_cep_runtime_inject();
      var aa = require_react();
      var ca = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = /* @__PURE__ */ new Set();
      var ea = {};
      function fa(a, b) {
        ha(a, b);
        ha(a + "Capture", b);
      }
      function ha(a, b) {
        ea[a] = b;
        for (a = 0; a < b.length; a++) da.add(b[a]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a) {
        if (ja.call(ma, a)) return true;
        if (ja.call(la, a)) return false;
        if (ka.test(a)) return ma[a] = true;
        la[a] = true;
        return false;
      }
      function pa(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e, f, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f;
        this.removeEmptyString = g;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra,
          sa
        );
        z[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta(a, b, c, d) {
        var e = z.hasOwnProperty(b) ? z[b] : null;
        if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = Symbol.for("react.element");
      var wa = Symbol.for("react.portal");
      var ya = Symbol.for("react.fragment");
      var za = Symbol.for("react.strict_mode");
      var Aa = Symbol.for("react.profiler");
      var Ba = Symbol.for("react.provider");
      var Ca = Symbol.for("react.context");
      var Da = Symbol.for("react.forward_ref");
      var Ea = Symbol.for("react.suspense");
      var Fa = Symbol.for("react.suspense_list");
      var Ga = Symbol.for("react.memo");
      var Ha = Symbol.for("react.lazy");
      Symbol.for("react.scope");
      Symbol.for("react.debug_trace_mode");
      var Ia = Symbol.for("react.offscreen");
      Symbol.for("react.legacy_hidden");
      Symbol.for("react.cache");
      Symbol.for("react.tracing_marker");
      var Ja = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja && a[Ja] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A2 = Object.assign;
      var La;
      function Ma(a) {
        if (void 0 === La) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La = b && b[1] || "";
        }
        return "\n" + La + a;
      }
      var Na = false;
      function Oa(a, b) {
        if (!a || Na) return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l) {
              var d = l;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l) {
              d = l;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l) {
              d = l;
            }
            a();
          }
        } catch (l) {
          if (l && d && "string" === typeof l.stack) {
            for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
            for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
              if (1 !== g || 1 !== h) {
                do
                  if (g--, h--, 0 > h || e[g] !== f[h]) {
                    var k = "\n" + e[g].replace(" at new ", " at ");
                    a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                    return k;
                  }
                while (1 <= g && 0 <= h);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
      }
      function Pa(a) {
        switch (a.tag) {
          case 5:
            return Ma(a.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa(a.type, false), a;
          case 11:
            return a = Oa(a.type.render, false), a;
          case 1:
            return a = Oa(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca:
            return (a.displayName || "Context") + ".Consumer";
          case Ba:
            return (a._context.displayName || "Context") + ".Provider";
          case Da:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga:
            return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
          case Ha:
            b = a._payload;
            a = a._init;
            try {
              return Qa(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e = c.get, f = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya(a, b) {
        var c = b.checked;
        return A2({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
          for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b = null;
          for (e = 0; e < a.length; e++) {
            if (a[e].value === c) {
              a[e].selected = true;
              d && (a[e].defaultSelected = true);
              return;
            }
            null !== b || a[e].disabled || (b = a[e]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A2({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a, b) {
        var c = Sa(b.value), d = Sa(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e);
          });
        } : a;
      }(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e) : a[c] = e;
        }
      }
      var tb = A2({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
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
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e, f, g, h, k) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e, f, g, h, k) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e, f, g, h, k) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e = c.return;
          if (null === e) break;
          var f = e.alternate;
          if (null === f) {
            d = e.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e.child === f.child) {
            for (f = e.child; f; ) {
              if (f === c) return Xb(e), a;
              if (f === d) return Xb(e), b;
              f = f.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e, d = f;
          else {
            for (var g = false, h = e.child; h; ) {
              if (h === c) {
                g = true;
                c = e;
                d = f;
                break;
              }
              if (h === d) {
                g = true;
                d = e;
                c = f;
                break;
              }
              h = h.sibling;
            }
            if (!g) {
              for (h = f.child; h; ) {
                if (h === c) {
                  g = true;
                  c = f;
                  d = e;
                  break;
                }
                if (h === d) {
                  g = true;
                  d = f;
                  c = e;
                  break;
                }
                h = h.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a) {
        switch (a & -a) {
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
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h = g & ~e;
          0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
        } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
        return d;
      }
      function vc(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
          case 8:
          case 16:
          case 32:
          case 64:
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
            return b + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return -1;
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function wc(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
          var g = 31 - oc(f), h = 1 << g, k = e[g];
          if (-1 === k) {
            if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
          } else k <= b && (a.expiredLanes |= h);
          f &= ~h;
        }
      }
      function xc(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e = 31 - oc(c), f = 1 << e;
          b[e] = 0;
          d[e] = -1;
          a[e] = -1;
          c &= ~f;
        }
      }
      function Cc(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc(c), e = 1 << d;
          e & b | a[d] & b && (a[d] |= b);
          c &= ~e;
        }
      }
      var C = 0;
      function Dc(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e, f) {
        if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e && -1 === b.indexOf(e) && b.push(e);
        return a;
      }
      function Uc(a, b, c, d, e) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a, b, c, d, e), true;
          case "dragenter":
            return Mc = Tc(Mc, a, b, c, d, e), true;
          case "mouseover":
            return Nc = Tc(Nc, a, b, c, d, e), true;
          case "pointerover":
            var f = e.pointerId;
            Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
            return true;
          case "gotpointercapture":
            return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
        }
        return false;
      }
      function Vc(a) {
        var b = Wc(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc(a) && c.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad(b2, a);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc && ad(Lc, a);
        null !== Mc && ad(Mc, a);
        null !== Nc && ad(Nc, a);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function gd(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e = Yc(a, b, c, d);
          if (null === e) hd(a, b, d, id, c), Sc(a, d);
          else if (Uc(e, a, b, c, d)) d.stopPropagation();
          else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
            for (; null !== e; ) {
              var f = Cb(e);
              null !== f && Ec(f);
              f = Yc(a, b, c, d);
              null === f && hd(a, b, d, id, c);
              if (f === e) break;
              e = f;
            }
            null !== e && d.stopPropagation();
          } else hd(a, b, d, null, c);
        }
      }
      var id = null;
      function Yc(a, b, c, d) {
        id = null;
        a = xb(d);
        a = Wc(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id = a;
        return null;
      }
      function jd(a) {
        switch (a) {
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
            return 1;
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
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md) return md;
        var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
        for (a = 0; a < c && b[a] === e[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
        return md = e.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e, f, g) {
          this._reactName = b2;
          this._targetInst = e;
          this.type = d;
          this.nativeEvent = f;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
          this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A2(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd(sd);
      var ud = A2({}, sd, { view: 0, detail: 0 });
      var vd = rd(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A2({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
        return wd;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd;
      } });
      var Bd = rd(Ad);
      var Cd = A2({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A2({}, ud, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A2({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A2({}, sd, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A2({}, sd, { data: 0 });
      var Ld = rd(Kd);
      var Md = {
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
      };
      var Nd = {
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
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A2({}, ud, { key: function(a) {
        if (a.key) {
          var b = Md[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd(Qd);
      var Sd = A2({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A2({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A2({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd = A2({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd(Yd);
      var $d = [9, 13, 27, 32];
      var ae = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce = ia && "TextEvent" in window && !be;
      var de = ia && (!ae || be && 8 < be && 11 >= be);
      var ee = String.fromCharCode(32);
      var fe = false;
      function ge(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie = false;
      function je(a, b) {
        switch (a) {
          case "compositionend":
            return he(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe = true;
            return ee;
          case "textInput":
            return a = b.data, a === ee && fe ? null : a;
          default:
            return null;
        }
      }
      function ke(a, b) {
        if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
      }
      function ne(a, b, c, d) {
        Eb(d);
        b = oe(b, "onChange");
        0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe = null;
      var qe = null;
      function re(a) {
        se(a, 0);
      }
      function te(a) {
        var b = ue(a);
        if (Wa(b)) return a;
      }
      function ve(a, b) {
        if ("change" === a) return b;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = "function" === typeof ze.oninput;
          }
          xe = ye;
        } else xe = false;
        we = xe && (!document.documentMode || 9 < document.documentMode);
      }
      var xe;
      var ye;
      var ze;
      function Ae() {
        pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
      }
      function Be(a) {
        if ("value" === a.propertyName && te(qe)) {
          var b = [];
          ne(b, qe, a, xb(a));
          Jb(re, b);
        }
      }
      function Ce(a, b, c) {
        "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
      }
      function De(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
      }
      function Ee(a, b) {
        if ("click" === a) return te(b);
      }
      function Fe(a, b) {
        if ("input" === a || "change" === a) return te(b);
      }
      function Ge(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He = "function" === typeof Object.is ? Object.is : Ge;
      function Ie(a, b) {
        if (He(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e = c[d];
          if (!ja.call(b, e) || !He(a[e], b[e])) return false;
        }
        return true;
      }
      function Je(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke(a, b) {
        var c = Je(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je(c);
        }
      }
      function Le(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me() {
        for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa(a.document);
        }
        return b;
      }
      function Ne(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe(a) {
        var b = Me(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e = c.textContent.length, f = Math.min(d.start, e);
              d = void 0 === d.end ? f : Math.min(d.end, e);
              !a.extend && f > d && (e = d, d = f, f = e);
              e = Ke(c, f);
              var g = Ke(
                c,
                d
              );
              e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
      }
      function Ve(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a) {
        if (Xe[a]) return Xe[a];
        if (!We[a]) return a;
        var b = We[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
        return a;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e = d.event;
          d = d.listeners;
          a: {
            var f = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h = d[g], k = h.instance, l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
            else for (g = 0; g < d.length; g++) {
              h = d[g];
              k = h.instance;
              l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D2(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e = ed;
            break;
          case 4:
            e = gd;
            break;
          default:
            e = fd;
        }
        c = e.bind(null, b, c, a);
        e = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
        d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
      }
      function hd(a, b, c, d, e) {
        var f = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h = d.stateNode.containerInfo;
            if (h === e || 8 === h.nodeType && h.parentNode === e) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k = g.tag;
              if (3 === k || 4 === k) {
                if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
              }
              g = g.return;
            }
            for (; null !== h; ) {
              g = Wc(h);
              if (null === g) return;
              k = g.tag;
              if (5 === k || 6 === k) {
                d = f = g;
                continue a;
              }
              h = h.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f, e2 = xb(c), g2 = [];
          a: {
            var h2 = df.get(a);
            if (void 0 !== h2) {
              var k2 = td, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k2 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k2 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k2 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k2 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k2 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k2 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k2 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k2 = Hd;
                  break;
                case cf:
                  k2 = Xd;
                  break;
                case "scroll":
                  k2 = vd;
                  break;
                case "wheel":
                  k2 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k2 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k2 = Td;
              }
              var t = 0 !== (b & 4), J = !t && "scroll" === a, x = t ? null !== h2 ? h2 + "Capture" : null : h2;
              t = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F = u.stateNode;
                5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t.push(tf(w, F, u))));
                if (J) break;
                w = w.return;
              }
              0 < t.length && (h2 = new k2(h2, n, null, c, e2), g2.push({ event: h2, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h2 = "mouseover" === a || "pointerover" === a;
              k2 = "mouseout" === a || "pointerout" === a;
              if (h2 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
              if (k2 || h2) {
                h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
                if (k2) {
                  if (n = c.relatedTarget || c.toElement, k2 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k2 = null, n = d2;
                if (k2 !== n) {
                  t = Bd;
                  F = "onMouseLeave";
                  x = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                  J = null == k2 ? h2 : ue(k2);
                  u = null == n ? h2 : ue(n);
                  h2 = new t(F, w + "leave", k2, c, e2);
                  h2.target = J;
                  h2.relatedTarget = u;
                  F = null;
                  Wc(e2) === d2 && (t = new t(x, w + "enter", n, c, e2), t.target = u, t.relatedTarget = J, F = t);
                  J = F;
                  if (k2 && n) b: {
                    t = k2;
                    x = n;
                    w = 0;
                    for (u = t; u; u = vf(u)) w++;
                    u = 0;
                    for (F = x; F; F = vf(F)) u++;
                    for (; 0 < w - u; ) t = vf(t), w--;
                    for (; 0 < u - w; ) x = vf(x), u--;
                    for (; w--; ) {
                      if (t === x || null !== x && t === x.alternate) break b;
                      t = vf(t);
                      x = vf(x);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k2 && wf(g2, h2, k2, t, false);
                  null !== n && null !== J && wf(g2, J, n, t, true);
                }
              }
            }
            a: {
              h2 = d2 ? ue(d2) : window;
              k2 = h2.nodeName && h2.nodeName.toLowerCase();
              if ("select" === k2 || "input" === k2 && "file" === h2.type) var na = ve;
              else if (me(h2)) if (we) na = Fe;
              else {
                na = De;
                var xa = Ce;
              }
              else (k2 = h2.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
              if (na && (na = na(a, d2))) {
                ne(g2, na, c, e2);
                break a;
              }
              xa && xa(a, h2, d2);
              "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
            }
            xa = d2 ? ue(d2) : window;
            switch (a) {
              case "focusin":
                if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g2, c, e2);
                break;
              case "selectionchange":
                if (Pe) break;
              case "keydown":
              case "keyup":
                Ue(g2, c, e2);
            }
            var $a;
            if (ae) b: {
              switch (a) {
                case "compositionstart":
                  var ba = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba = "onCompositionUpdate";
                  break b;
              }
              ba = void 0;
            }
            else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
            ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
            if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
          }
          se(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e = a, f = e.stateNode;
          5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e) {
        for (var f = b._reactName, g = []; null !== c && c !== d; ) {
          var h = c, k = h.alternate, l = h.stateNode;
          if (null !== k && k === d) break;
          5 === h.tag && null !== l && (h = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e = c.nextSibling;
          a.removeChild(c);
          if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e = {}, f;
        for (f in c) e[f] = b[f];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
        return e;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E(Wf);
        E(H);
      }
      function ag(a, b, c) {
        if (H.current !== Vf) throw Error(p(168));
        G(H, b);
        G(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
        return A2({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G(H, a);
        G(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
        G(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e = 32 - oc(d) - 1;
        d &= ~(1 << e);
        c += 1;
        var f = 32 - oc(b) + e;
        if (30 < f) {
          var g = e - e % 5;
          f = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e -= g;
          rg = 1 << 32 - oc(b) + e | c << e | d;
          sg = f + a;
        } else rg = 1 << f | c << e | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I) return Fg(a), I = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e = d, f = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
            b = function(a2) {
              var b2 = e.refs;
              null === a2 ? delete b2[f] : b2[f] = a2;
            };
            b._stringRef = f;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k(a2, b2, c2, d2) {
          var f2 = c2.type;
          if (f2 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f2) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha:
                var d2 = b2._init;
                return q(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e2 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e2 ? k(a2, b2, c2, d2) : null;
              case wa:
                return c2.key === e2 ? l(a2, b2, c2, d2) : null;
              case Ha:
                return e2 = c2._init, r(
                  a2,
                  b2,
                  e2(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e2) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
              case wa:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
              case Ha:
                var f2 = d2._init;
                return y(a2, b2, c2, f2(d2._payload), e2);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e2, g2, h2, k2) {
          for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
            u.index > w ? (x = u, u = null) : x = u.sibling;
            var n2 = r(e2, u, h2[w], k2);
            if (null === n2) {
              null === u && (u = x);
              break;
            }
            a && u && null === n2.alternate && b(e2, u);
            g2 = f(n2, g2, w);
            null === m2 ? l2 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x;
          }
          if (w === h2.length) return c(e2, u), I && tg(e2, w), l2;
          if (null === u) {
            for (; w < h2.length; w++) u = q(e2, h2[w], k2), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
            I && tg(e2, w);
            return l2;
          }
          for (u = d(e2, u); w < h2.length; w++) x = y(u, e2, w, h2[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m2 ? l2 = x : m2.sibling = x, m2 = x);
          a && u.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function t(e2, g2, h2, k2) {
          var l2 = Ka(h2);
          if ("function" !== typeof l2) throw Error(p(150));
          h2 = l2.call(h2);
          if (null == h2) throw Error(p(151));
          for (var u = l2 = null, m2 = g2, w = g2 = 0, x = null, n2 = h2.next(); null !== m2 && !n2.done; w++, n2 = h2.next()) {
            m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
            var t2 = r(e2, m2, n2.value, k2);
            if (null === t2) {
              null === m2 && (m2 = x);
              break;
            }
            a && m2 && null === t2.alternate && b(e2, m2);
            g2 = f(t2, g2, w);
            null === u ? l2 = t2 : u.sibling = t2;
            u = t2;
            m2 = x;
          }
          if (n2.done) return c(
            e2,
            m2
          ), I && tg(e2, w), l2;
          if (null === m2) {
            for (; !n2.done; w++, n2 = h2.next()) n2 = q(e2, n2.value, k2), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
            I && tg(e2, w);
            return l2;
          }
          for (m2 = d(e2, m2); !n2.done; w++, n2 = h2.next()) n2 = y(m2, e2, w, n2.value, k2), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function J(a2, d2, f2, h2) {
          "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
          if ("object" === typeof f2 && null !== f2) {
            switch (f2.$$typeof) {
              case va:
                a: {
                  for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                    if (l2.key === k2) {
                      k2 = f2.type;
                      if (k2 === ya) {
                        if (7 === l2.tag) {
                          c(a2, l2.sibling);
                          d2 = e(l2, f2.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                        c(a2, l2.sibling);
                        d2 = e(l2, f2.props);
                        d2.ref = Lg(a2, l2, f2);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l2);
                      break;
                    } else b(a2, l2);
                    l2 = l2.sibling;
                  }
                  f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f2), h2.return = a2, a2 = h2);
                }
                return g(a2);
              case wa:
                a: {
                  for (l2 = f2.key; null !== d2; ) {
                    if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                      c(a2, d2.sibling);
                      d2 = e(d2, f2.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f2, a2.mode, h2);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha:
                return l2 = f2._init, J(a2, d2, l2(f2._payload), h2);
            }
            if (eb(f2)) return n(a2, d2, f2, h2);
            if (Ka(f2)) return t(a2, d2, f2, h2);
            Mg(a2, f2);
          }
          return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e = b.interleaved;
        null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K & 2)) {
          var e = d.pending;
          null === e ? b.next = b : (b.next = e.next, e.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e = d.interleaved;
        null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e = null, f = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f ? e = f = g : f = f.next = g;
              c = c.next;
            } while (null !== c);
            null === f ? e = f = b : f = f.next = b;
          } else e = f = b;
          c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e = a.updateQueue;
        jh = false;
        var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
        if (null !== h) {
          e.shared.pending = null;
          var k = h, l = k.next;
          k.next = null;
          null === g ? f = l : g.next = l;
          g = k;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l : h.next = l, m.lastBaseUpdate = k));
        }
        if (null !== f) {
          var q = e.baseState;
          g = 0;
          m = l = k = null;
          h = f;
          do {
            var r = h.lane, y = h.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h.tag,
                payload: h.payload,
                callback: h.callback,
                next: null
              });
              a: {
                var n = a, t = h;
                r = b;
                y = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q = n.call(y, q, r);
                      break a;
                    }
                    q = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y, q, r) : n;
                    if (null === r || void 0 === r) break a;
                    q = A2({}, q, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h] : r.push(h));
            } else y = { eventTime: y, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l = m = y, k = q) : m = m.next = y, g |= r;
            h = h.next;
            if (null === h) if (h = e.shared.pending, null === h) break;
            else r = h, h = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
          } while (1);
          null === m && (k = q);
          e.baseState = k;
          e.firstBaseUpdate = l;
          e.lastBaseUpdate = m;
          b = e.shared.interleaved;
          if (null !== b) {
            e = b;
            do
              g |= e.lane, e = e.next;
            while (e !== b);
          } else null === f && (e.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e = d.callback;
          if (null !== e) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e) throw Error(p(191, e));
            e.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G(wh, b);
        G(vh, a);
        G(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E(uh);
        G(uh, b);
      }
      function zh() {
        E(uh);
        E(vh);
        E(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G(vh, a), G(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E(uh), E(vh));
      }
      var L3 = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M = null;
      var N = null;
      var O = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e, f) {
        Hh = f;
        M = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e);
        if (Jh) {
          f = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f) throw Error(p(301));
            f += 1;
            O = N = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N && null !== N.next;
        Hh = 0;
        O = N = M = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O ? M.memoizedState = O = a : O = O.next = a;
        return O;
      }
      function Uh() {
        if (null === N) {
          var a = M.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N.next;
        var b = null === O ? M.memoizedState : O.next;
        if (null !== b) O = b, N = a;
        else {
          if (null === a) throw Error(p(310));
          N = a;
          a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          null === O ? M.memoizedState = O = a : O = O.next = a;
        }
        return O;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N, e = d.baseQueue, f = c.pending;
        if (null !== f) {
          if (null !== e) {
            var g = e.next;
            e.next = f.next;
            f.next = g;
          }
          d.baseQueue = e = f;
          c.pending = null;
        }
        if (null !== e) {
          f = e.next;
          d = d.baseState;
          var h = g = null, k = null, l = f;
          do {
            var m = l.lane;
            if ((Hh & m) === m) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
            else {
              var q = {
                lane: m,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null
              };
              null === k ? (h = k = q, g = d) : k = k.next = q;
              M.lanes |= m;
              rh |= m;
            }
            l = l.next;
          } while (null !== l && l !== f);
          null === k ? g = d : k.next = h;
          He(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e = a;
          do
            f = e.lane, M.lanes |= f, rh |= f, e = e.next;
          while (e !== a);
        } else null === e && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e = c.pending, f = b.memoizedState;
        if (null !== e) {
          c.pending = null;
          var g = e = e.next;
          do
            f = a(f, g.action), g = g.next;
          while (g !== e);
          He(f, b.memoizedState) || (dh = true);
          b.memoizedState = f;
          null === b.baseQueue && (b.baseState = f);
          c.lastRenderedState = f;
        }
        return [f, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
        f && (d.memoizedState = e, dh = true);
        d = d.queue;
        $h(ai.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e, b), void 0, null);
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e);
        }
        return e;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei(b) && fi(a);
      }
      function ai(a, b, c) {
        return c(function() {
          ei(b) && fi(a);
        });
      }
      function ei(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii.bind(null, M, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e = Th();
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e = Uh();
        d = void 0 === d ? null : d;
        var f = void 0;
        if (null !== N) {
          var g = N.memoizedState;
          f = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e.memoizedState = bi(b, c, f, d);
            return;
          }
        }
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, f, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni(a, b) {
        return li(4, 2, a, b);
      }
      function oi(a, b) {
        return li(4, 4, a, b);
      }
      function pi(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi.bind(null, b, a), c);
      }
      function ri() {
      }
      function si(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e = R();
          gi(c, a, d, e);
          Bi(c, b, d);
        }
      }
      function ii(a, b, c) {
        var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, e);
        else {
          var f = a.alternate;
          if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
            var g = b.lastRenderedState, h = f(g, c);
            e.hasEagerState = true;
            e.eagerState = h;
            if (He(h, g)) {
              var k = b.interleaved;
              null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
              b.interleaved = e;
              return;
            }
          } catch (l) {
          } finally {
          }
          c = hh(a, b, e, d);
          null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
        }
      }
      function zi(a) {
        var b = a.alternate;
        return a === M || null !== b && b === M;
      }
      function Ai(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M, e = Th();
        if (I) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e.memoizedState = c;
        var f = { value: c, getSnapshot: b };
        e.queue = f;
        mi(ai.bind(
          null,
          d,
          f,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q.identifierPrefix;
        if (I) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui(b, N.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a) {
        var b = Uh();
        return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a, b) {
        if (a && a.defaultProps) {
          b = A2({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A2({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.tag = 1;
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R(), d = yi(a), e = mh(c, d);
        e.tag = 2;
        void 0 !== b && null !== b && (e.callback = b);
        b = nh(a, e, d);
        null !== b && (gi(b, a, d, c), oh(b, a, d));
      } };
      function Fi(a, b, c, d, e, f, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
      }
      function Gi(a, b, c) {
        var d = false, e = Vf;
        var f = b.contextType;
        "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
        b = new b(c, f);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
        return b;
      }
      function Hi(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a, b, c, d) {
        var e = a.stateNode;
        e.props = c;
        e.state = a.memoizedState;
        e.refs = {};
        kh(a);
        var f = b.contextType;
        "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a, f));
        e.state = a.memoizedState;
        f = b.getDerivedStateFromProps;
        "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
        "function" === typeof e.componentDidMount && (a.flags |= 4194308);
      }
      function Ji(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa(d), d = d.return;
          while (d);
          var e = c;
        } catch (f) {
          e = "\nError generating stack: " + f.message + "\n" + f.stack;
        }
        return { value: a, source: b, stack: e, digest: null };
      }
      function Ki(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a, b);
        };
        return c;
      }
      function Qi(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e = b.value;
          c.payload = function() {
            return d(e);
          };
          c.callback = function() {
            Li(a, b);
          };
        }
        var f = a.stateNode;
        null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
          Li(a, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi();
          var e = /* @__PURE__ */ new Set();
          d.set(b, e);
        } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
        e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
      }
      function Ui(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi(a, b, c, d, e) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e;
        return a;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi(a, b, c, d, e) {
        c = c.render;
        var f = b.ref;
        ch(b, e);
        d = Nh(a, b, c, d, f, e);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && c && vg(b);
        b.flags |= 1;
        Xi(a, b, d, e);
        return b.child;
      }
      function $i(a, b, c, d, e) {
        if (null === a) {
          var f = c.type;
          if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
          a = Rg(c.type, null, d, b, b.mode, e);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f = a.child;
        if (0 === (a.lanes & e)) {
          var g = f.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie;
          if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
        }
        b.flags |= 1;
        a = Pg(f, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e) {
        if (null !== a) {
          var f = a.memoizedProps;
          if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi(a, b, e);
        }
        return cj(a, b, c, d, e);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f ? f.baseLanes : c;
          G(ej, fj);
          fj |= d;
        }
        else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
        Xi(a, b, e, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e) {
        var f = Zf(c) ? Xf : H.current;
        f = Yf(b, f);
        ch(b, e);
        c = Nh(a, b, c, d, f, e);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && d && vg(b);
        b.flags |= 1;
        Xi(a, b, c, e);
        return b.child;
      }
      function hj(a, b, c, d, e) {
        if (Zf(c)) {
          var f = true;
          cg(b);
        } else f = false;
        ch(b, e);
        if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
        else if (null === a) {
          var g = b.stateNode, h = b.memoizedProps;
          g.props = h;
          var k = g.context, l = c.contextType;
          "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H.current, l = Yf(b, l));
          var m = c.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Hi(b, g, d, l);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          k = b.memoizedState;
          h !== d || r !== k || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h = b.memoizedProps;
          l = b.type === b.elementType ? h : Ci(b.type, h);
          g.props = l;
          q = b.pendingProps;
          r = g.context;
          k = c.contextType;
          "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b, k));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r !== k) && Hi(b, g, d, k);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          var n = b.memoizedState;
          h !== q || r !== n || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n, k) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f, e);
      }
      function jj(a, b, c, d, e, f) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
        d = b.stateNode;
        Wi.current = b;
        var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a, b, h, f);
        b.memoizedState = d.state;
        e && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e) {
        Ig();
        Jg(e);
        b.flags |= 256;
        Xi(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e = L3.current, f = false, g = 0 !== (b.flags & 128), h;
        (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
        if (h) f = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e |= 1;
        G(L3, e & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e = a.memoizedState;
        if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
        if (f) {
          f = d.fallback;
          g = b.mode;
          e = a.child;
          h = e.sibling;
          var k = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
          null !== h ? f = Pg(h, f) : (f = Tg(f, g, c, null), f.flags |= 2);
          f.return = b;
          d.return = b;
          d.sibling = f;
          b.child = d;
          d = f;
          f = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f.memoizedState = g;
          f.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f = a.child;
        a = f.sibling;
        d = Pg(f, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e, f, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f = d.fallback;
          e = b.mode;
          d = pj({ mode: "visible", children: d.children }, e, 0, null);
          f = Tg(f, e, g, null);
          f.flags |= 2;
          d.return = b;
          f.return = b;
          d.sibling = f;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e.data) {
          d = e.nextSibling && e.nextSibling.dataset;
          if (d) var h = d.dgst;
          d = h;
          f = Error(p(419));
          d = Ki(f, d, void 0);
          return sj(a, b, g, d);
        }
        h = 0 !== (g & a.childLanes);
        if (dh || h) {
          d = Q;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e = 2;
                break;
              case 16:
                e = 8;
                break;
              case 64:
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
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                e = 32;
                break;
              case 536870912:
                e = 268435456;
                break;
              default:
                e = 0;
            }
            e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
            0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
        a = f.treeContext;
        yg = Lf(e.nextSibling);
        xg = b;
        I = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e) {
        var f = a.memoizedState;
        null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e = d.revealOrder, f = d.tail;
        Xi(a, b, d.children, c);
        d = L3.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G(L3, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e) {
          case "forwards":
            c = b.child;
            for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
            c = e;
            null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
            wj(b, false, e, c, f);
            break;
          case "backwards":
            c = null;
            e = b.child;
            for (b.child = null; null !== e; ) {
              a = e.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e;
                break;
              }
              a = e.sibling;
              e.sibling = c;
              c = e;
              e = a;
            }
            wj(b, true, c, null, f);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e = b.memoizedProps.value;
            G(Wg, d._currentValue);
            d._currentValue = e;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G(L3, L3.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G(L3, L3.current & 1);
              a = Zi(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G(L3, L3.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e = b.memoizedState;
            null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
            G(L3, L3.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e = a.memoizedProps;
        if (e !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f = null;
          switch (c) {
            case "input":
              e = Ya(a, e);
              d = Ya(a, d);
              f = [];
              break;
            case "select":
              e = A2({}, e, { value: void 0 });
              d = A2({}, d, { value: void 0 });
              f = [];
              break;
            case "textarea":
              e = gb(a, e);
              d = gb(a, d);
              f = [];
              break;
            default:
              "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
            var h = e[l];
            for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
          for (l in d) {
            var k = d[l];
            h = null != e ? e[l] : void 0;
            if (d.hasOwnProperty(l) && k !== h && (null != k || null != h)) if ("style" === l) if (h) {
              for (g in h) !h.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k) k.hasOwnProperty(g) && h[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
            } else c || (f || (f = []), f.push(
              l,
              c
            )), c = k;
            else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h = h ? h.__html : void 0, null != k && h !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D2("scroll", a), f || h === k || (f = [])) : (f = f || []).push(l, k));
          }
          c && (f = f || []).push("style", c);
          var l = f;
          if (b.updateQueue = l) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S2(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
        else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return S2(b), null;
          case 1:
            return Zf(b.type) && $f(), S2(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E(Wf);
            E(H);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S2(b);
            return null;
          case 5:
            Bh(b);
            var e = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S2(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D2("cancel", d);
                    D2("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D2("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D2(lf[e], d);
                    break;
                  case "source":
                    D2("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D2(
                      "error",
                      d
                    );
                    D2("load", d);
                    break;
                  case "details":
                    D2("toggle", d);
                    break;
                  case "input":
                    Za(d, f);
                    D2("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f.multiple };
                    D2("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f), D2("invalid", d);
                }
                ub(c, f);
                e = null;
                for (var g in f) if (f.hasOwnProperty(g)) {
                  var h = f[g];
                  "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                    d.textContent,
                    h,
                    a
                  ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D2("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va(d);
                    db(d, f, true);
                    break;
                  case "textarea":
                    Va(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f.onClick && (d.onclick = Bf);
                }
                d = e;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e.nodeType ? e : e.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D2("cancel", a);
                      D2("close", a);
                      e = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D2("load", a);
                      e = d;
                      break;
                    case "video":
                    case "audio":
                      for (e = 0; e < lf.length; e++) D2(lf[e], a);
                      e = d;
                      break;
                    case "source":
                      D2("error", a);
                      e = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D2(
                        "error",
                        a
                      );
                      D2("load", a);
                      e = d;
                      break;
                    case "details":
                      D2("toggle", a);
                      e = d;
                      break;
                    case "input":
                      Za(a, d);
                      e = Ya(a, d);
                      D2("invalid", a);
                      break;
                    case "option":
                      e = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e = A2({}, d, { value: void 0 });
                      D2("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e = gb(a, d);
                      D2("invalid", a);
                      break;
                    default:
                      e = d;
                  }
                  ub(c, e);
                  h = e;
                  for (f in h) if (h.hasOwnProperty(f)) {
                    var k = h[f];
                    "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D2("scroll", a) : null != k && ta(a, f, k, g));
                  }
                  switch (c) {
                    case "input":
                      Va(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f = d.value;
                      null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S2(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S2(b);
            return null;
          case 13:
            E(L3);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
              else if (f = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f) throw Error(p(318));
                  f = b.memoizedState;
                  f = null !== f ? f.dehydrated : null;
                  if (!f) throw Error(p(317));
                  f[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S2(b);
                f = false;
              } else null !== zg && (Fj(zg), zg = null), f = true;
              if (!f) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L3.current & 1) ? 0 === T2 && (T2 = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S2(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S2(b), null;
          case 10:
            return ah(b.type._context), S2(b), null;
          case 17:
            return Zf(b.type) && $f(), S2(b), null;
          case 19:
            E(L3);
            f = b.memoizedState;
            if (null === f) return S2(b), null;
            d = 0 !== (b.flags & 128);
            g = f.rendering;
            if (null === g) if (d) Dj(f, false);
            else {
              if (0 !== T2 || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G(L3, L3.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S2(b), null;
              } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
              f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
            }
            if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L3.current, G(L3, d ? c & 1 | 2 : c & 1), b;
            S2(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S2(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S2(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E(L3);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E(L3), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W2(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W2(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me();
        if (Ne(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e = d.anchorOffset, f = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f.nodeType;
              } catch (F) {
                c = null;
                break a;
              }
              var g = 0, h = -1, k = -1, l = 0, m = 0, q = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q !== c || 0 !== e && 3 !== q.nodeType || (h = g + e);
                  q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
                  3 === q.nodeType && (g += q.nodeValue.length);
                  if (null === (y = q.firstChild)) break;
                  r = q;
                  q = y;
                }
                for (; ; ) {
                  if (q === a) break b;
                  r === c && ++l === e && (h = g);
                  r === f && ++m === d && (k = g);
                  if (null !== (y = q.nextSibling)) break;
                  q = r;
                  r = q.parentNode;
                }
                q = y;
              }
              c = -1 === h || -1 === k ? null : { start: h, end: k };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
        else for (; null !== V; ) {
          b = V;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J);
                  x.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F) {
            W2(b, b.return, F);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V = a;
            break;
          }
          V = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e = d = d.next;
          do {
            if ((e.tag & a) === a) {
              var f = e.destroy;
              e.destroy = void 0;
              void 0 !== f && Mj(b, c, f);
            }
            e = e.next;
          } while (e !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X2 = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c);
        } catch (h) {
        }
        switch (c.tag) {
          case 5:
            U || Lj(c, b);
          case 6:
            var d = X2, e = Xj;
            X2 = null;
            Yj(a, b, c);
            X2 = d;
            Xj = e;
            null !== X2 && (Xj ? (a = X2, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X2.removeChild(c.stateNode));
            break;
          case 18:
            null !== X2 && (Xj ? (a = X2, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X2, c.stateNode));
            break;
          case 4:
            d = X2;
            e = Xj;
            X2 = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X2 = d;
            Xj = e;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e = d = d.next;
              do {
                var f = e, g = f.destroy;
                f = f.tag;
                void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
                e = e.next;
              } while (e !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h) {
              W2(c, b, h);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e = c[d];
          try {
            var f = a, g = b, h = g;
            a: for (; null !== h; ) {
              switch (h.tag) {
                case 5:
                  X2 = h.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X2 = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X2 = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h = h.return;
            }
            if (null === X2) throw Error(p(160));
            Zj(f, g, e);
            X2 = null;
            Xj = false;
            var k = e.alternate;
            null !== k && (k.return = null);
            e.return = null;
          } catch (l) {
            W2(e, b, l);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W2(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e = a.stateNode;
              try {
                ob(e, "");
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            if (d & 4 && (e = a.stateNode, null != e)) {
              var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h = a.type, k = a.updateQueue;
              a.updateQueue = null;
              if (null !== k) try {
                "input" === h && "radio" === f.type && null != f.name && ab(e, f);
                vb(h, g);
                var l = vb(h, f);
                for (g = 0; g < k.length; g += 2) {
                  var m = k[g], q = k[g + 1];
                  "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
                }
                switch (h) {
                  case "input":
                    bb(e, f);
                    break;
                  case "textarea":
                    ib(e, f);
                    break;
                  case "select":
                    var r = e._wrapperState.wasMultiple;
                    e._wrapperState.wasMultiple = !!f.multiple;
                    var y = f.value;
                    null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                      e,
                      !!f.multiple,
                      f.defaultValue,
                      true
                    ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
                }
                e[Pf] = f;
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e = a.stateNode;
              f = a.memoizedProps;
              try {
                e.nodeValue = f;
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W2(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e = a.child;
            e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U = (l = U) || m, ck(b, a), U = l) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
                for (q = V = m; null !== V; ) {
                  r = V;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W2(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V = y) : gk(q);
                }
                m = m.sibling;
              }
              a: for (m = null, q = a; ; ) {
                if (5 === q.tag) {
                  if (null === m) {
                    m = q;
                    try {
                      e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h.style.display = rb("display", g));
                    } catch (t) {
                      W2(a, a.return, t);
                    }
                  }
                } else if (6 === q.tag) {
                  if (null === m) try {
                    q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                  } catch (t) {
                    W2(a, a.return, t);
                  }
                } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
                  q.child.return = q;
                  q = q.child;
                  continue;
                }
                if (q === a) break a;
                for (; null === q.sibling; ) {
                  if (null === q.return || q.return === a) break a;
                  m === q && (m = null);
                  q = q.return;
                }
                m === q && (m = null);
                q.sibling.return = q.return;
                q = q.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e = d.stateNode;
                d.flags & 32 && (ob(e, ""), d.flags &= -33);
                var f = Uj(a);
                Wj(a, f, e);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h = Uj(a);
                Vj(a, h, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k) {
            W2(a, a.return, k);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V; ) {
          var e = V, f = e.child;
          if (22 === e.tag && d) {
            var g = null !== e.memoizedState || Jj;
            if (!g) {
              var h = e.alternate, k = null !== h && null !== h.memoizedState || U;
              h = Jj;
              var l = U;
              Jj = g;
              if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
              for (; null !== f; ) V = f, ik(f, b, c), f = f.sibling;
              V = e;
              Jj = h;
              U = l;
            }
            kk(a, b, c);
          } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
                  else {
                    var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                    d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f = b.updateQueue;
                  null !== f && sh(b, f, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h;
                    var k = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k.autoFocus && c.focus();
                        break;
                      case "img":
                        k.src && (c.src = k.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (null === b.memoizedState) {
                    var l = b.alternate;
                    if (null !== l) {
                      var m = l.memoizedState;
                      if (null !== m) {
                        var q = m.dehydrated;
                        null !== q && bd(q);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(p(163));
              }
              U || b.flags & 512 && Rj(b);
            } catch (r) {
              W2(b, b.return, r);
            }
          }
          if (b === a) {
            V = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function gk(a) {
        for (; null !== V; ) {
          var b = V;
          if (b === a) {
            V = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function jk(a) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k) {
                  W2(b, c, k);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k) {
                    W2(b, e, k);
                  }
                }
                var f = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W2(b, f, k);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W2(b, g, k);
                }
            }
          } catch (k) {
            W2(b, b.return, k);
          }
          if (b === a) {
            V = null;
            break;
          }
          var h = b.sibling;
          if (null !== h) {
            h.return = b.return;
            V = h;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok = ua.ReactCurrentBatchConfig;
      var K = 0;
      var Q = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T2 = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R() {
        return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a, c, d);
        if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T2 && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc(a, b);
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K & 6) && jg();
          }), c = null;
          else {
            switch (Dc(d)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e = K;
          K |= 2;
          var f = Jk();
          if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h) {
              Mk(a, h);
            }
          while (1);
          $g();
          mk.current = f;
          K = e;
          null !== Y ? b = 0 : (Q = null, Z = 0, b = T2);
        }
        if (0 !== b) {
          2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
          if (6 === b) Ck(a, d);
          else {
            e = a.current.alternate;
            if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
            a.finishedWork = e;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
                  if (0 !== uc(a, 0)) break;
                  e = a.suspendedLanes;
                  if ((e & d) !== d) {
                    R();
                    a.pingedLanes |= a.suspendedLanes & e;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f = 1 << g;
                  g = b[g];
                  g > e && (e = g);
                  d &= ~f;
                }
                d = e;
                d = B() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e = c[d], f = e.getSnapshot;
              e = e.value;
              try {
                if (!He(f(), e)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K & 6)) throw Error(p(327));
        Hk();
        var b = uc(a, 0);
        if (0 === (b & 1)) return Dk(a, B()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B());
        return null;
      }
      function Qk(a, b) {
        var c = K;
        K |= 1;
        try {
          return a(b);
        } finally {
          K = c, 0 === K && (Gj = B() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
        var b = K;
        K |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E(Wf);
              E(H);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E(L3);
              break;
            case 19:
              E(L3);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q = a;
        Y = a = Pg(a.current, null);
        Z = fj = b;
        T2 = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e = d.next, f = c.pending;
            if (null !== f) {
              var g = f.next;
              f.next = e;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M.memoizedState; null !== d; ) {
                var e = d.queue;
                null !== e && (e.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O = N = M = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T2 = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f = a, g = c.return, h = c, k = b;
              b = Z;
              h.flags |= 32768;
              if (null !== k && "object" === typeof k && "function" === typeof k.then) {
                var l = k, m = h, q = m.tag;
                if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi(y, g, h, f, b);
                  y.mode & 1 && Si(f, l, b);
                  b = y;
                  k = l;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k);
                    b.updateQueue = t;
                  } else n.add(k);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f, l, b);
                    tj();
                    break a;
                  }
                  k = Error(p(426));
                }
              } else if (I && h.mode & 1) {
                var J = Ui(g);
                if (null !== J) {
                  0 === (J.flags & 65536) && (J.flags |= 256);
                  Vi(J, g, h, f, b);
                  Jg(Ji(k, h));
                  break a;
                }
              }
              f = k = Ji(k, h);
              4 !== T2 && (T2 = 2);
              null === sk ? sk = [f] : sk.push(f);
              f = g;
              do {
                switch (f.tag) {
                  case 3:
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var x = Ni(f, k, b);
                    ph(f, x);
                    break a;
                  case 1:
                    h = k;
                    var w = f.type, u = f.stateNode;
                    if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f.flags |= 65536;
                      b &= -b;
                      f.lanes |= b;
                      var F = Qi(f, h, b);
                      ph(f, F);
                      break a;
                    }
                }
                f = f.return;
              } while (null !== f);
            }
            Sk(c);
          } catch (na) {
            b = na;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T2 || 3 === T2 || 2 === T2) T2 = 4;
        null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
      }
      function Ik(a, b) {
        var c = K;
        K |= 2;
        var d = Jk();
        if (Q !== a || Z !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e) {
            Mk(a, e);
          }
        while (1);
        $g();
        K = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q = null;
        Z = 0;
        return T2;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T2 = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T2 && (T2 = 5);
      }
      function Pk(a, b, c) {
        var d = C, e = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f = c.lanes | c.childLanes;
        Bc(a, f);
        a === Q && (Y = Q = null, Z = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f) {
          f = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h = K;
          K |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e);
          dc();
          K = h;
          C = g;
          ok.transition = f;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e);
        f = a.pendingLanes;
        0 === f && (Ri = null);
        mc(c.stateNode, d);
        Dk(a, B());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
        if (Oi) throw Oi = false, a = Pi, Pi = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f = a.pendingLanes;
        0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K & 6)) throw Error(p(331));
              var e = K;
              K |= 4;
              for (V = a.current; null !== V; ) {
                var f = V, g = f.child;
                if (0 !== (V.flags & 16)) {
                  var h = f.deletions;
                  if (null !== h) {
                    for (var k = 0; k < h.length; k++) {
                      var l = h[k];
                      for (V = l; null !== V; ) {
                        var m = V;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f);
                        }
                        var q = m.child;
                        if (null !== q) q.return = m, V = q;
                        else for (; null !== V; ) {
                          m = V;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l) {
                            V = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V = r;
                            break;
                          }
                          V = y;
                        }
                      }
                    }
                    var n = f.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J = t.sibling;
                          t.sibling = null;
                          t = J;
                        } while (null !== t);
                      }
                    }
                    V = f;
                  }
                }
                if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
                else b: for (; null !== V; ) {
                  f = V;
                  if (0 !== (f.flags & 2048)) switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f, f.return);
                  }
                  var x = f.sibling;
                  if (null !== x) {
                    x.return = f.return;
                    V = x;
                    break b;
                  }
                  V = f.return;
                }
              }
              var w = a.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h = V;
                  if (0 !== (h.flags & 2048)) try {
                    switch (h.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h);
                    }
                  } catch (na) {
                    W2(h, h.return, na);
                  }
                  if (h === g) {
                    V = null;
                    break b;
                  }
                  var F = h.sibling;
                  if (null !== F) {
                    F.return = h.return;
                    V = F;
                    break b;
                  }
                  V = h.return;
                }
              }
              K = e;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a);
              } catch (na) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R();
        null !== a && (Ac(a, 1, b), Dk(a, b));
      }
      function W2(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a = Ji(c, a);
              a = Qi(b, a, 1);
              b = nh(b, a, 1);
              a = R();
              null !== b && (Ac(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R();
        a.pingedLanes |= a.suspendedLanes & c;
        Q === a && (Z & c) === c && (4 === T2 || 3 === T2 && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c = R();
        a = ih(a, b);
        null !== a && (Ac(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e = a.memoizedState;
            null !== e && (c = e.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e = Yf(b, H.current);
            ch(b, c);
            e = Nh(null, b, d, a, e, c);
            var f = Sh();
            b.flags |= 1;
            "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e = d._init;
              d = e(d._payload);
              b.type = d;
              e = b.tag = Zk(d);
              a = Ci(d, a);
              switch (e) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
          case 1:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f = b.memoizedState;
              e = f.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
                e = Ji(Error(p(423)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else if (d !== e) {
                e = Ji(Error(p(424)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e) {
                  b = Zi(a, b, c);
                  break a;
                }
                Xi(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
          case 11:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
          case 7:
            return Xi(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e = b.pendingProps;
              f = b.memoizedProps;
              g = e.value;
              G(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f) if (He(f.value, g)) {
                if (f.children === e.children && !Wf.current) {
                  b = Zi(a, b, c);
                  break a;
                }
              } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
                var h = f.dependencies;
                if (null !== h) {
                  g = f.child;
                  for (var k = h.firstContext; null !== k; ) {
                    if (k.context === d) {
                      if (1 === f.tag) {
                        k = mh(-1, c & -c);
                        k.tag = 2;
                        var l = f.updateQueue;
                        if (null !== l) {
                          l = l.shared;
                          var m = l.pending;
                          null === m ? k.next = k : (k.next = m.next, m.next = k);
                          l.pending = k;
                        }
                      }
                      f.lanes |= c;
                      k = f.alternate;
                      null !== k && (k.lanes |= c);
                      bh(
                        f.return,
                        c,
                        b
                      );
                      h.lanes |= c;
                      break;
                    }
                    k = k.next;
                  }
                } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
                else if (18 === f.tag) {
                  g = f.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h = g.alternate;
                  null !== h && (h.lanes |= c);
                  bh(g, c, b);
                  g = f.sibling;
                } else g = f.child;
                if (null !== g) g.return = f;
                else for (g = f; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f = g.sibling;
                  if (null !== f) {
                    f.return = g.return;
                    g = f;
                    break;
                  }
                  g = g.return;
                }
                f = g;
              }
              Xi(a, b, e.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
          case 14:
            return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da) return 11;
          if (a === Ga) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e, f) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya:
            return Tg(c.children, e, f, b);
          case za:
            g = 8;
            e |= 8;
            break;
          case Aa:
            return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
          case Ea:
            return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
          case Fa:
            return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
          case Ia:
            return pj(c, e, f, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e);
        b.elementType = a;
        b.type = d;
        b.lanes = f;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al(a, b, c, d, e) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a, b, c, d, e, f, g, h, k) {
        a = new al(a, b, c, h, k);
        1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
        f = Bg(3, null, null, b);
        a.current = f;
        f.stateNode = a;
        f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f);
        return a;
      }
      function cl(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el(a, b, c, d, e, f, g, h, k) {
        a = bl(c, d, true, a, e, f, g, h, k);
        a.context = dl(null);
        c = a.current;
        d = R();
        e = yi(c);
        f = mh(d, e);
        f.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f, e);
        a.current.lanes = e;
        Ac(a, e, d);
        Dk(a, d);
        return a;
      }
      function fl(a, b, c, d) {
        var e = b.current, f = R(), g = yi(e);
        c = dl(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e, b, g);
        null !== a && (gi(a, e, g, f), oh(a, e, g));
        return g;
      }
      function gl(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il(a, b) {
        hl(a, b);
        (a = a.alternate) && hl(a, b);
      }
      function jl() {
        return null;
      }
      var kl = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll(a) {
        this._internalRoot = a;
      }
      ml.prototype.render = ll.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl(a, b, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml(a) {
        this._internalRoot = a;
      }
      ml.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
          Qc.splice(c, 0, a);
          0 === c && Vc(a);
        }
      };
      function nl(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl() {
      }
      function ql(a, b, c, d, e) {
        if (e) {
          if ("function" === typeof d) {
            var f = d;
            d = function() {
              var a2 = gl(g);
              f.call(a2);
            };
          }
          var g = el(b, d, a, 0, null, false, false, "", pl);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e = a.lastChild; ) a.removeChild(e);
        if ("function" === typeof d) {
          var h = d;
          d = function() {
            var a2 = gl(k);
            h.call(a2);
          };
        }
        var k = bl(a, 0, false, null, null, false, false, "", pl);
        a._reactRootContainer = k;
        a[uf] = k.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl(b, k, c, d);
        });
        return k;
      }
      function rl(a, b, c, d, e) {
        var f = c._reactRootContainer;
        if (f) {
          var g = f;
          if ("function" === typeof e) {
            var h = e;
            e = function() {
              var a2 = gl(g);
              h.call(a2);
            };
          }
          fl(b, g, a, e);
        } else g = ql(c, b, a, e, d);
        return gl(g);
      }
      Ec = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc(b.pendingLanes);
              0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R();
                gi(b2, a, 1, c2);
              }
            }), il(a, 1);
        }
      };
      Fc = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R();
            gi(b, a, 134217728, c);
          }
          il(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R();
            gi(c, a, b, d);
          }
          il(a, b);
        }
      };
      Hc = function() {
        return C;
      };
      Ic = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e = Db(d);
                  if (!e) throw Error(p(90));
                  Wa(d);
                  bb(d, e);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber) try {
          kc = vl.inject(ul), lc = vl;
        } catch (a) {
        }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl(a)) throw Error(p(299));
        var c = false, d = "", e = kl;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
        b = bl(a, 1, false, null, null, c, false, d, e);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
          c,
          e
        );
        return new ml(b);
      };
      exports.render = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      init_cep_runtime_inject();
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/client.js
  var require_client = __commonJS({
    "node_modules/react-dom/client.js"(exports) {
      "use strict";
      init_cep_runtime_inject();
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // node_modules/react/cjs/react-jsx-runtime.production.min.js
  var require_react_jsx_runtime_production_min = __commonJS({
    "node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports) {
      "use strict";
      init_cep_runtime_inject();
      var f = require_react();
      var k = Symbol.for("react.element");
      var l = Symbol.for("react.fragment");
      var m = Object.prototype.hasOwnProperty;
      var n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
      var p = { key: true, ref: true, __self: true, __source: true };
      function q(c, a, g) {
        var b, d = {}, e = null, h = null;
        void 0 !== g && (e = "" + g);
        void 0 !== a.key && (e = "" + a.key);
        void 0 !== a.ref && (h = a.ref);
        for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
        if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
        return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
      }
      exports.Fragment = l;
      exports.jsx = q;
      exports.jsxs = q;
    }
  });

  // node_modules/react/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "node_modules/react/jsx-runtime.js"(exports, module) {
      "use strict";
      init_cep_runtime_inject();
      if (true) {
        module.exports = require_react_jsx_runtime_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // src/main.jsx
  init_cep_runtime_inject();
  var import_react37 = __toESM(require_react(), 1);
  var import_client = __toESM(require_client(), 1);

  // src/app/App.jsx
  init_cep_runtime_inject();
  var import_react36 = __toESM(require_react(), 1);

  // src/app/i18n.jsx
  init_cep_runtime_inject();
  var import_react = __toESM(require_react(), 1);
  var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
  var LangCtx = import_react.default.createContext({ lang: "zh", setLang: () => {
  } });
  var KEY = "ae_mcp_panel_lang";
  function LangProvider({ children }) {
    const [lang, setLangState] = import_react.default.useState(() => {
      try {
        const v = window.localStorage.getItem(KEY);
        if (v === "zh" || v === "en") return v;
      } catch (e) {
      }
      return /^zh/i.test(navigator.language || "") ? "zh" : "en";
    });
    const setLang = (v) => {
      setLangState(v);
      try {
        window.localStorage.setItem(KEY, v);
      } catch (e) {
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangCtx.Provider, { value: { lang, setLang }, children });
  }
  var useLang = () => import_react.default.useContext(LangCtx);

  // src/components/shell/StatusBar.jsx
  init_cep_runtime_inject();
  var import_react7 = __toESM(require_react(), 1);

  // src/components/core/Icon.jsx
  init_cep_runtime_inject();
  var import_react4 = __toESM(require_react(), 1);

  // node_modules/lucide-react/dist/esm/lucide-react.js
  init_cep_runtime_inject();

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  init_cep_runtime_inject();
  var import_react3 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/shared/src/utils.js
  init_cep_runtime_inject();
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var mergeClasses = (...classes) => classes.filter((className, index, array) => {
    return Boolean(className) && array.indexOf(className) === index;
  }).join(" ");

  // node_modules/lucide-react/dist/esm/Icon.js
  init_cep_runtime_inject();
  var import_react2 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/defaultAttributes.js
  init_cep_runtime_inject();
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var Icon = (0, import_react2.forwardRef)(
    ({
      color = "currentColor",
      size = 24,
      strokeWidth = 2,
      absoluteStrokeWidth,
      className = "",
      children,
      iconNode,
      ...rest
    }, ref) => {
      return (0, import_react2.createElement)(
        "svg",
        {
          ref,
          ...defaultAttributes,
          width: size,
          height: size,
          stroke: color,
          strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
          className: mergeClasses("lucide", className),
          ...rest
        },
        [
          ...iconNode.map(([tag, attrs]) => (0, import_react2.createElement)(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react3.forwardRef)(
      ({ className, ...props }, ref) => (0, import_react3.createElement)(Icon, {
        ref,
        iconNode,
        className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
        ...props
      })
    );
    Component.displayName = `${iconName}`;
    return Component;
  };

  // node_modules/lucide-react/dist/esm/icons/archive-restore.js
  init_cep_runtime_inject();
  var ArchiveRestore = createLucideIcon("ArchiveRestore", [
    ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
    ["path", { d: "M4 8v11a2 2 0 0 0 2 2h2", key: "tvwodi" }],
    ["path", { d: "M20 8v11a2 2 0 0 1-2 2h-2", key: "1gkqxj" }],
    ["path", { d: "m9 15 3-3 3 3", key: "1pd0qc" }],
    ["path", { d: "M12 12v9", key: "192myk" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/archive.js
  init_cep_runtime_inject();
  var Archive = createLucideIcon("Archive", [
    ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
    ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8", key: "1s80jp" }],
    ["path", { d: "M10 12h4", key: "a56b0p" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/arrow-up.js
  init_cep_runtime_inject();
  var ArrowUp = createLucideIcon("ArrowUp", [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/book-open.js
  init_cep_runtime_inject();
  var BookOpen = createLucideIcon("BookOpen", [
    ["path", { d: "M12 7v14", key: "1akyts" }],
    [
      "path",
      {
        d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
        key: "ruj8y"
      }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/box.js
  init_cep_runtime_inject();
  var Box = createLucideIcon("Box", [
    [
      "path",
      {
        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
        key: "hh9hay"
      }
    ],
    ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
    ["path", { d: "M12 22V12", key: "d0xqtd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/brain.js
  init_cep_runtime_inject();
  var Brain = createLucideIcon("Brain", [
    [
      "path",
      {
        d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
        key: "l5xja"
      }
    ],
    [
      "path",
      {
        d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
        key: "ep3f8r"
      }
    ],
    ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4", key: "1p4c4q" }],
    ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
    ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
    ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
    ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
    ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
    ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/check.js
  init_cep_runtime_inject();
  var Check = createLucideIcon("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);

  // node_modules/lucide-react/dist/esm/icons/chevron-down.js
  init_cep_runtime_inject();
  var ChevronDown = createLucideIcon("ChevronDown", [
    ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/chevron-right.js
  init_cep_runtime_inject();
  var ChevronRight = createLucideIcon("ChevronRight", [
    ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/circle-alert.js
  init_cep_runtime_inject();
  var CircleAlert = createLucideIcon("CircleAlert", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/circle-slash.js
  init_cep_runtime_inject();
  var CircleSlash = createLucideIcon("CircleSlash", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "9", x2: "15", y1: "15", y2: "9", key: "1dfufj" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/circle.js
  init_cep_runtime_inject();
  var Circle = createLucideIcon("Circle", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/copy.js
  init_cep_runtime_inject();
  var Copy = createLucideIcon("Copy", [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/download.js
  init_cep_runtime_inject();
  var Download = createLucideIcon("Download", [
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
    ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/external-link.js
  init_cep_runtime_inject();
  var ExternalLink = createLucideIcon("ExternalLink", [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/eye-off.js
  init_cep_runtime_inject();
  var EyeOff = createLucideIcon("EyeOff", [
    [
      "path",
      {
        d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
        key: "ct8e1f"
      }
    ],
    ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
    [
      "path",
      {
        d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
        key: "13bj9a"
      }
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/eye.js
  init_cep_runtime_inject();
  var Eye = createLucideIcon("Eye", [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/file-text.js
  init_cep_runtime_inject();
  var FileText = createLucideIcon("FileText", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/github.js
  init_cep_runtime_inject();
  var Github = createLucideIcon("Github", [
    [
      "path",
      {
        d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
        key: "tonef"
      }
    ],
    ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "9comsn" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/globe.js
  init_cep_runtime_inject();
  var Globe = createLucideIcon("Globe", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/history.js
  init_cep_runtime_inject();
  var History = createLucideIcon("History", [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/info.js
  init_cep_runtime_inject();
  var Info = createLucideIcon("Info", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/list-checks.js
  init_cep_runtime_inject();
  var ListChecks = createLucideIcon("ListChecks", [
    ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
    ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }],
    ["path", { d: "M13 6h8", key: "15sg57" }],
    ["path", { d: "M13 12h8", key: "h98zly" }],
    ["path", { d: "M13 18h8", key: "oe0vm4" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/list.js
  init_cep_runtime_inject();
  var List = createLucideIcon("List", [
    ["path", { d: "M3 12h.01", key: "nlz23k" }],
    ["path", { d: "M3 18h.01", key: "1tta3j" }],
    ["path", { d: "M3 6h.01", key: "1rqtza" }],
    ["path", { d: "M8 12h13", key: "1za7za" }],
    ["path", { d: "M8 18h13", key: "1lx6n3" }],
    ["path", { d: "M8 6h13", key: "ik3vkj" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/message-square.js
  init_cep_runtime_inject();
  var MessageSquare = createLucideIcon("MessageSquare", [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/pause.js
  init_cep_runtime_inject();
  var Pause = createLucideIcon("Pause", [
    ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
    ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/pencil.js
  init_cep_runtime_inject();
  var Pencil = createLucideIcon("Pencil", [
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ],
    ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/play.js
  init_cep_runtime_inject();
  var Play = createLucideIcon("Play", [
    ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/plug.js
  init_cep_runtime_inject();
  var Plug = createLucideIcon("Plug", [
    ["path", { d: "M12 22v-5", key: "1ega77" }],
    ["path", { d: "M9 8V2", key: "14iosj" }],
    ["path", { d: "M15 8V2", key: "18g5xt" }],
    ["path", { d: "M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z", key: "osxo6l" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/plus.js
  init_cep_runtime_inject();
  var Plus = createLucideIcon("Plus", [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/rotate-cw.js
  init_cep_runtime_inject();
  var RotateCw = createLucideIcon("RotateCw", [
    ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/search.js
  init_cep_runtime_inject();
  var Search = createLucideIcon("Search", [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/send.js
  init_cep_runtime_inject();
  var Send = createLucideIcon("Send", [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3"
      }
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/settings.js
  init_cep_runtime_inject();
  var Settings = createLucideIcon("Settings", [
    [
      "path",
      {
        d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
        key: "1qme2f"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/shield-alert.js
  init_cep_runtime_inject();
  var ShieldAlert = createLucideIcon("ShieldAlert", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "M12 8v4", key: "1got3b" }],
    ["path", { d: "M12 16h.01", key: "1drbdi" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/shield.js
  init_cep_runtime_inject();
  var Shield = createLucideIcon("Shield", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/sparkles.js
  init_cep_runtime_inject();
  var Sparkles = createLucideIcon("Sparkles", [
    [
      "path",
      {
        d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
        key: "4pj2yx"
      }
    ],
    ["path", { d: "M20 3v4", key: "1olli1" }],
    ["path", { d: "M22 5h-4", key: "1gvqau" }],
    ["path", { d: "M4 17v2", key: "vumght" }],
    ["path", { d: "M5 18H3", key: "zchphs" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/square.js
  init_cep_runtime_inject();
  var Square = createLucideIcon("Square", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/stethoscope.js
  init_cep_runtime_inject();
  var Stethoscope = createLucideIcon("Stethoscope", [
    ["path", { d: "M11 2v2", key: "1539x4" }],
    ["path", { d: "M5 2v2", key: "1yf1q8" }],
    ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1", key: "rb5t3r" }],
    ["path", { d: "M8 15a6 6 0 0 0 12 0v-3", key: "x18d4x" }],
    ["circle", { cx: "20", cy: "10", r: "2", key: "ts1r5v" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/trash-2.js
  init_cep_runtime_inject();
  var Trash2 = createLucideIcon("Trash2", [
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
    ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
    ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
    ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/triangle-alert.js
  init_cep_runtime_inject();
  var TriangleAlert = createLucideIcon("TriangleAlert", [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/undo-2.js
  init_cep_runtime_inject();
  var Undo2 = createLucideIcon("Undo2", [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/wrench.js
  init_cep_runtime_inject();
  var Wrench = createLucideIcon("Wrench", [
    [
      "path",
      {
        d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
        key: "cbrjhi"
      }
    ]
  ]);

  // node_modules/lucide-react/dist/esm/icons/x.js
  init_cep_runtime_inject();
  var X = createLucideIcon("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]);

  // node_modules/lucide-react/dist/esm/icons/zap.js
  init_cep_runtime_inject();
  var Zap = createLucideIcon("Zap", [
    [
      "path",
      {
        d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
        key: "1xq2db"
      }
    ]
  ]);

  // src/components/core/Icon.jsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
  var MAP = {
    sparkles: Sparkles,
    pause: Pause,
    play: Play,
    shield: Shield,
    "shield-alert": ShieldAlert,
    "undo-2": Undo2,
    plug: Plug,
    check: Check,
    x: X,
    "circle-slash": CircleSlash,
    stethoscope: Stethoscope,
    "chevron-down": ChevronDown,
    "chevron-right": ChevronRight,
    settings: Settings,
    copy: Copy,
    "rotate-cw": RotateCw,
    "triangle-alert": TriangleAlert,
    search: Search,
    send: Send,
    square: Square,
    plus: Plus,
    eye: Eye,
    "eye-off": EyeOff,
    "external-link": ExternalLink,
    "file-text": FileText,
    "trash-2": Trash2,
    history: History,
    "message-square": MessageSquare,
    "list-checks": ListChecks,
    globe: Globe,
    list: List,
    download: Download,
    "book-open": BookOpen,
    github: Github,
    "arrow-up": ArrowUp,
    "circle-alert": CircleAlert,
    info: Info,
    circle: Circle,
    box: Box,
    brain: Brain,
    zap: Zap,
    wrench: Wrench,
    pencil: Pencil,
    archive: Archive,
    "archive-restore": ArchiveRestore
  };
  function Icon2({ name, size = 14, strokeWidth = 1.75, color = "currentColor", style }) {
    const C = MAP[name];
    if (!C) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(C, { size, strokeWidth, color, style, "aria-hidden": "true" });
  }

  // src/components/core/StatusDot.jsx
  init_cep_runtime_inject();
  var import_react5 = __toESM(require_react(), 1);
  var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
  var DOT_COLORS = {
    connected: "var(--ok)",
    waiting: "var(--neutral-status)",
    error: "var(--error)",
    paused: "var(--warn)"
  };
  function StatusDot({ status = "waiting", size = 8, style }) {
    if (status === "paused") {
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon2, { name: "pause", size: size + 4, strokeWidth: 2.5, color: DOT_COLORS.paused, style });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "span",
      {
        style: {
          width: size,
          height: size,
          flex: "none",
          borderRadius: "50%",
          background: DOT_COLORS[status] || DOT_COLORS.waiting,
          animation: status === "waiting" ? "ds-pulse 1.6s var(--ease-in-out) infinite" : void 0,
          boxShadow: status === "error" ? "0 0 0 3px var(--error-bg)" : void 0,
          ...style
        }
      }
    );
  }

  // src/components/core/IconButton.jsx
  init_cep_runtime_inject();
  var import_react6 = __toESM(require_react(), 1);
  var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
  function IconButton({
    icon,
    title,
    size = "md",
    variant = "ghost",
    active = false,
    danger = false,
    disabled = false,
    onClick,
    style
  }) {
    const [hover, setHover] = import_react6.default.useState(false);
    const [press, setPress] = import_react6.default.useState(false);
    const px = size === "lg" ? 28 : 24;
    const color = danger ? "var(--error)" : active || hover && !disabled ? "var(--text-primary)" : "var(--text-secondary)";
    const bg = disabled ? "transparent" : press ? "var(--bg-active)" : active ? "var(--bg-active)" : hover ? "var(--bg-hover)" : "transparent";
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "button",
      {
        type: "button",
        className: "ds-focusable",
        title,
        "aria-label": title,
        "aria-pressed": active || void 0,
        disabled,
        onClick,
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => {
          setHover(false);
          setPress(false);
        },
        onMouseDown: () => setPress(true),
        onMouseUp: () => setPress(false),
        style: {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: px,
          height: px,
          flex: "none",
          padding: 0,
          background: bg,
          color,
          border: variant === "secondary" ? "1px solid var(--border-strong)" : "1px solid transparent",
          borderRadius: "var(--radius-md)",
          cursor: disabled ? "default" : "pointer",
          opacity: disabled ? 0.45 : 1,
          transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)",
          ...style
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon2, { name: icon, size: size === "lg" ? 16 : 14 })
      }
    );
  }

  // src/components/shell/StatusBar.jsx
  var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
  function StatusBar({
    status = "waiting",
    label,
    onStatusClick,
    onTogglePause,
    onSettings,
    pauseTitle = "\u6682\u505C\u6240\u6709 AI \u64CD\u4F5C Pause all AI actions",
    resumeTitle = "\u6062\u590D Resume",
    settingsTitle = "\u8BBE\u7F6E Settings",
    style
  }) {
    const [hover, setHover] = import_react7.default.useState(false);
    const paused = status === "paused";
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "div",
      {
        style: {
          height: "var(--statusbar-h)",
          flex: "none",
          display: "flex",
          alignItems: "center",
          gap: "var(--space-1)",
          padding: "0 var(--space-15) 0 var(--space-1)",
          background: "var(--bg-panel)",
          borderBottom: `1px solid ${paused ? "var(--warn-border)" : "var(--border-default)"}`,
          ...style
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              className: "ds-focusable",
              onClick: onStatusClick,
              onMouseEnter: () => setHover(true),
              onMouseLeave: () => setHover(false),
              style: {
                display: "flex",
                alignItems: "center",
                gap: "var(--space-15)",
                height: 26,
                padding: "0 var(--space-2)",
                minWidth: 0,
                background: hover ? "var(--bg-hover)" : "transparent",
                border: "none",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                transition: "background var(--dur-fast) var(--ease-out)"
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(StatusDot, { status }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                  "span",
                  {
                    style: {
                      font: `var(--weight-medium) var(--text-body)/1 var(--font-ui)`,
                      color: paused ? "var(--warn)" : "var(--text-primary)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    },
                    children: label
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon2, { name: "chevron-down", size: 11, color: "var(--text-tertiary)" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { flex: 1 } }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(PauseButton, { paused, title: paused ? resumeTitle : pauseTitle, onClick: onTogglePause }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconButton, { icon: "settings", title: settingsTitle, onClick: onSettings })
        ]
      }
    );
  }
  function PauseButton({ paused, title, onClick }) {
    const [hover, setHover] = import_react7.default.useState(false);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "button",
      {
        type: "button",
        className: "ds-focusable",
        title,
        "aria-label": title,
        "aria-pressed": paused,
        onClick,
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => setHover(false),
        style: {
          width: 24,
          height: 24,
          flex: "none",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 0,
          background: paused ? "var(--warn-bg)" : hover ? "var(--bg-hover)" : "transparent",
          color: paused ? "var(--warn)" : hover ? "var(--text-primary)" : "var(--text-secondary)",
          border: paused ? "1px solid var(--warn-border)" : "1px solid transparent",
          borderRadius: "var(--radius-md)",
          cursor: "pointer",
          transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon2, { name: paused ? "play" : "pause", size: 13, strokeWidth: 2.25 })
      }
    );
  }

  // src/components/shell/TabBar.jsx
  init_cep_runtime_inject();
  var import_react8 = __toESM(require_react(), 1);
  var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
  function TabBar({ tabs = [], active, onChange, style }) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "div",
      {
        role: "tablist",
        style: {
          height: "var(--tabbar-h)",
          flex: "none",
          display: "grid",
          gridTemplateColumns: `repeat(${tabs.length || 1}, 1fr)`,
          background: "var(--bg-panel)",
          borderTop: "1px solid var(--border-default)",
          ...style
        },
        children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Tab, { tab, selected: tab.id === active, onSelect: () => onChange && onChange(tab.id) }, tab.id))
      }
    );
  }
  function Tab({ tab, selected, onSelect }) {
    const [hover, setHover] = import_react8.default.useState(false);
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": selected,
        className: "ds-focusable",
        onClick: onSelect,
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => setHover(false),
        style: {
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          padding: 0,
          background: hover && !selected ? "var(--bg-hover)" : "transparent",
          border: "none",
          color: selected ? "var(--text-primary)" : hover ? "var(--text-secondary)" : "var(--text-tertiary)",
          cursor: "pointer",
          transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "span",
            {
              style: {
                position: "absolute",
                top: -1,
                left: "25%",
                right: "25%",
                height: 2,
                background: selected ? "var(--gray-11)" : "transparent",
                transition: "background var(--dur-fast) var(--ease-out)"
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { style: { position: "relative" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon2, { name: tab.icon, size: 14 }),
            tab.dot ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { position: "absolute", top: -2, right: -4, width: 5, height: 5, borderRadius: "50%", background: "var(--warn)" } }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { font: `var(--weight-medium) var(--text-micro)/1 var(--font-ui)` }, children: tab.label })
        ]
      }
    );
  }

  // src/components/shell/ConfirmDialog.jsx
  init_cep_runtime_inject();
  var import_react10 = __toESM(require_react(), 1);

  // src/components/core/Button.jsx
  init_cep_runtime_inject();
  var import_react9 = __toESM(require_react(), 1);
  var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
  var BTN_H = { sm: 20, md: 24, lg: 28 };
  var BTN_PAD = { sm: 8, md: 10, lg: 12 };
  var VARIANTS = {
    primary: {
      base: { background: "var(--gray-11)", color: "var(--text-on-solid)", border: "1px solid transparent" },
      hover: { background: "#ffffff" },
      press: { background: "var(--gray-10)" }
    },
    secondary: {
      base: { background: "transparent", color: "var(--text-primary)", border: "1px solid var(--border-strong)" },
      hover: { background: "var(--bg-hover)" },
      press: { background: "var(--bg-active)" }
    },
    ghost: {
      base: { background: "transparent", color: "var(--text-secondary)", border: "1px solid transparent" },
      hover: { background: "var(--bg-hover)", color: "var(--text-primary)" },
      press: { background: "var(--bg-active)", color: "var(--text-primary)" }
    },
    danger: {
      base: { background: "var(--error-bg)", color: "var(--error)", border: "1px solid var(--error-border)" },
      hover: { background: "rgba(248, 81, 73, 0.2)" },
      press: { background: "rgba(248, 81, 73, 0.26)" }
    },
    accent: {
      base: { background: "var(--accent)", color: "var(--text-on-solid)", border: "1px solid transparent" },
      hover: { background: "var(--accent-hover)" },
      press: { background: "var(--accent-press)" }
    }
  };
  function Button({
    variant = "secondary",
    size = "md",
    icon,
    children,
    disabled = false,
    full = false,
    onClick,
    title,
    style
  }) {
    const [hover, setHover] = import_react9.default.useState(false);
    const [press, setPress] = import_react9.default.useState(false);
    const v = VARIANTS[variant] || VARIANTS.secondary;
    const state = disabled ? {} : press ? { ...v.hover, ...v.press } : hover ? v.hover : {};
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
      "button",
      {
        type: "button",
        className: "ds-focusable",
        title,
        disabled,
        onClick,
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => {
          setHover(false);
          setPress(false);
        },
        onMouseDown: () => setPress(true),
        onMouseUp: () => setPress(false),
        style: {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          height: BTN_H[size] || BTN_H.md,
          minHeight: size === "sm" ? void 0 : "var(--hit-min)",
          padding: `0 ${BTN_PAD[size] || 10}px`,
          width: full ? "100%" : void 0,
          borderRadius: "var(--radius-md)",
          font: `var(--weight-medium) var(--text-body)/1 var(--font-ui)`,
          whiteSpace: "nowrap",
          cursor: disabled ? "default" : "pointer",
          opacity: disabled ? 0.45 : 1,
          transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)",
          ...v.base,
          ...state,
          ...style
        },
        children: [
          icon ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon2, { name: icon, size: size === "sm" ? 12 : 14 }) : null,
          children
        ]
      }
    );
  }

  // src/components/shell/ConfirmDialog.jsx
  var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
  function ConfirmDialog({
    open = false,
    title,
    body,
    confirmLabel = "\u786E\u8BA4",
    cancelLabel = "\u53D6\u6D88",
    danger = false,
    onConfirm,
    onCancel,
    style
  }) {
    if (!open) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { style: { position: "absolute", inset: 0, zIndex: 40, display: "flex", alignItems: "center", justifyContent: "center", padding: "var(--space-4)" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "div",
        {
          onClick: onCancel,
          style: { position: "absolute", inset: 0, background: "var(--scrim)", animation: "ds-fade var(--dur-slow) var(--ease-out)" }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "div",
        {
          role: "alertdialog",
          "aria-label": typeof title === "string" ? title : void 0,
          style: {
            position: "relative",
            width: "100%",
            maxWidth: 280,
            padding: "var(--space-3)",
            background: "var(--bg-overlay)",
            border: "1px solid var(--border-strong)",
            borderRadius: "var(--radius-lg)",
            boxShadow: "var(--shadow-overlay)",
            animation: "ds-fade-up var(--dur-slow) var(--ease-out)",
            ...style
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { style: { font: `var(--weight-semibold) var(--text-heading)/var(--leading-tight) var(--font-ui)`, color: "var(--text-primary)" }, children: title }),
            body ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { style: { marginTop: "var(--space-15)", font: `var(--weight-regular) var(--text-caption)/var(--leading-normal) var(--font-ui)`, color: "var(--text-secondary)" }, children: body }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { style: { display: "flex", justifyContent: "flex-end", gap: "var(--space-15)", marginTop: "var(--space-3)" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Button, { variant: "ghost", onClick: onCancel, children: cancelLabel }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Button, { variant: danger ? "danger" : "primary", onClick: onConfirm, children: confirmLabel })
            ] })
          ]
        }
      )
    ] });
  }

  // src/screens/SettingsScreen.jsx
  init_cep_runtime_inject();
  var import_react19 = __toESM(require_react(), 1);

  // src/components/shell/PanelUpdate.jsx
  init_cep_runtime_inject();
  var import_react11 = __toESM(require_react(), 1);
  var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
  function PanelUpdateBanner({ update, lang, onOpen, onDismiss }) {
    const en = lang === "en";
    const text = en ? `Panel ${update.current} \u2192 ${update.latest}` : `\u9762\u677F ${update.current} \u2192 ${update.latest}`;
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "panel-update-banner", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { title: text, children: text }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Button, { size: "sm", variant: "ghost", onClick: onOpen, children: en ? "View release" : "\u67E5\u770B\u66F4\u65B0" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconButton, { icon: "x", title: en ? "Dismiss this version" : "\u5173\u95ED\u6B64\u7248\u672C\u63D0\u9192", onClick: onDismiss })
    ] });
  }
  function PanelUpdateSettings({ update, lang, onCheck, onOpen }) {
    const en = lang === "en";
    const reasons = en ? {
      timeout: "Request timed out.",
      network: "Network or service unavailable.",
      limited: "GitHub limited or denied the request.",
      release: "No comparable stable release.",
      version: "Panel version cannot be compared."
    } : {
      timeout: "\u8BF7\u6C42\u8D85\u65F6\u3002",
      network: "\u7F51\u7EDC\u6216\u670D\u52A1\u4E0D\u53EF\u7528\u3002",
      limited: "GitHub \u9650\u6D41\u6216\u62D2\u7EDD\u8BF7\u6C42\u3002",
      release: "\u672A\u83B7\u5F97\u53EF\u6BD4\u8F83\u7684\u7A33\u5B9A\u7248\u3002",
      version: "\u9762\u677F\u7248\u672C\u65E0\u6CD5\u6BD4\u8F83\u3002"
    };
    const message = (update == null ? void 0 : update.status) === "checking" ? en ? "Checking panel release\u2026" : "\u6B63\u5728\u68C0\u67E5\u9762\u677F Release\u2026" : (update == null ? void 0 : update.status) === "update" ? en ? `Panel update: ${update.latest}` : `\u9762\u677F\u53EF\u66F4\u65B0\uFF1A${update.latest}` : (update == null ? void 0 : update.status) === "current" ? en ? `No newer stable panel release (${update.latest}).` : `\u6CA1\u6709\u66F4\u9AD8\u7684\u9762\u677F\u7A33\u5B9A\u7248\uFF08${update.latest}\uFF09\u3002` : (en ? "Panel update unknown. " : "\u9762\u677F\u66F4\u65B0\u72B6\u6001\u672A\u77E5\u3002") + (reasons[update == null ? void 0 : update.reason] || "");
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "panel-update-settings", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { role: "status", children: message }),
      (update == null ? void 0 : update.openFailed) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { role: "alert", children: en ? "Could not open the release page. Check your default browser and retry." : "\u65E0\u6CD5\u6253\u5F00 Release \u9875\u9762\uFF0C\u8BF7\u68C0\u67E5\u9ED8\u8BA4\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\u3002" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Button, { size: "sm", disabled: (update == null ? void 0 : update.status) === "checking", onClick: onCheck, children: en ? "Check panel updates" : "\u68C0\u67E5\u9762\u677F\u66F4\u65B0" }),
        (update == null ? void 0 : update.status) === "update" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Button, { size: "sm", onClick: onOpen, children: en ? "View release" : "\u67E5\u770B\u66F4\u65B0" }) : null
      ] })
    ] });
  }

  // package.json
  var package_default = {
    name: "ae-mcp-panel",
    version: "0.11.3",
    private: true,
    type: "module",
    scripts: {
      build: "node build.mjs",
      watch: "node build.mjs --watch",
      "verify-bundle": "node verify-bundle.mjs",
      test: "node --test"
    },
    dependencies: {
      "lucide-react": "0.453.0",
      react: "18.3.1",
      "react-dom": "18.3.1"
    },
    devDependencies: {
      esbuild: "0.24.2"
    }
  };

  // src/components/core/Badge.jsx
  init_cep_runtime_inject();
  var import_react12 = __toESM(require_react(), 1);
  var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
  var BADGE_COLORS = {
    ok: { color: "var(--ok)", background: "var(--ok-bg)", borderColor: "var(--ok-border)" },
    warn: { color: "var(--warn)", background: "var(--warn-bg)", borderColor: "var(--warn-border)" },
    error: { color: "var(--error)", background: "var(--error-bg)", borderColor: "var(--error-border)" },
    accent: { color: "var(--accent)", background: "var(--accent-bg)", borderColor: "var(--accent-border)" },
    neutral: { color: "var(--text-secondary)", background: "var(--bg-hover)", borderColor: "var(--border-strong)" }
  };
  function Badge({ status = "neutral", icon, dot = false, children, style }) {
    const c = BADGE_COLORS[status] || BADGE_COLORS.neutral;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
      "span",
      {
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          height: 16,
          padding: "0 6px",
          borderRadius: "var(--radius-sm)",
          border: `1px solid ${c.borderColor}`,
          background: c.background,
          color: c.color,
          font: `var(--weight-medium) var(--text-micro)/1 var(--font-ui)`,
          whiteSpace: "nowrap",
          ...style
        },
        children: [
          dot ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { style: { width: 5, height: 5, borderRadius: "50%", background: "currentColor", flex: "none" } }) : null,
          icon ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon2, { name: icon, size: 10, strokeWidth: 2 }) : null,
          children
        ]
      }
    );
  }

  // src/components/core/Switch.jsx
  init_cep_runtime_inject();
  var import_react13 = __toESM(require_react(), 1);
  var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
  function Switch({ checked = false, onChange, disabled = false, title, style }) {
    const [hover, setHover] = import_react13.default.useState(false);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "button",
      {
        type: "button",
        role: "switch",
        "aria-checked": checked,
        className: "ds-focusable",
        title,
        disabled,
        onClick: () => onChange && onChange(!checked),
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => setHover(false),
        style: {
          display: "inline-flex",
          alignItems: "center",
          width: 28,
          height: 16,
          flex: "none",
          padding: 2,
          margin: "4px 0",
          /* pads the 16px control to a ≥24px hit area */
          background: checked ? hover && !disabled ? "#ffffff" : "var(--gray-11)" : hover && !disabled ? "var(--gray-8)" : "var(--gray-7)",
          border: "none",
          borderRadius: "var(--radius-full)",
          cursor: disabled ? "default" : "pointer",
          opacity: disabled ? 0.45 : 1,
          transition: "background var(--dur-fast) var(--ease-out)",
          ...style
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "span",
          {
            style: {
              width: 12,
              height: 12,
              borderRadius: "var(--radius-full)",
              background: checked ? "var(--gray-3)" : "var(--gray-10)",
              transform: checked ? "translateX(12px)" : "translateX(0)",
              transition: "transform var(--dur-fast) var(--ease-out), background var(--dur-fast) var(--ease-out)"
            }
          }
        )
      }
    );
  }

  // src/components/core/Segmented.jsx
  init_cep_runtime_inject();
  var import_react14 = __toESM(require_react(), 1);
  var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
  function Segmented({ options = [], value, onChange, full = false, style }) {
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "div",
      {
        role: "radiogroup",
        style: {
          display: full ? "flex" : "inline-flex",
          gap: 2,
          padding: 2,
          background: "var(--bg-well)",
          border: "1px solid var(--border-default)",
          borderRadius: "var(--radius-md)",
          ...style
        },
        children: options.map((opt) => {
          const selected = opt.value === value;
          return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SegmentedOption, { opt, selected, full, onSelect: () => onChange && onChange(opt.value) }, opt.value);
        })
      }
    );
  }
  function SegmentedOption({ opt, selected, full, onSelect }) {
    const [hover, setHover] = import_react14.default.useState(false);
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": selected,
        className: "ds-focusable",
        onClick: onSelect,
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => setHover(false),
        style: {
          flex: full ? 1 : void 0,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 5,
          height: 20,
          padding: "0 8px",
          background: selected ? "var(--gray-5)" : hover ? "var(--bg-hover)" : "transparent",
          color: selected ? "var(--text-primary)" : hover ? "var(--text-secondary)" : "var(--text-tertiary)",
          border: selected ? "1px solid var(--border-strong)" : "1px solid transparent",
          borderRadius: "var(--radius-sm)",
          font: `var(--weight-medium) var(--text-caption)/1 var(--font-ui)`,
          whiteSpace: "nowrap",
          cursor: "pointer",
          transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)"
        },
        children: [
          opt.icon ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon2, { name: opt.icon, size: 12 }) : null,
          opt.label
        ]
      }
    );
  }

  // src/components/forms/Input.jsx
  init_cep_runtime_inject();
  var import_react15 = __toESM(require_react(), 1);
  var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1);
  function Input({
    value,
    onChange,
    placeholder,
    type = "text",
    secret = false,
    mono = false,
    disabled = false,
    error = false,
    size = "md",
    icon,
    suffix,
    full = true,
    style,
    onKeyDown,
    onBlur,
    autoFocus = false,
    ariaLabel
  }) {
    const [focus, setFocus] = import_react15.default.useState(false);
    const [revealed, setRevealed] = import_react15.default.useState(false);
    const h = size === "lg" ? 28 : 24;
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
      "span",
      {
        style: {
          display: full ? "flex" : "inline-flex",
          alignItems: "center",
          gap: 4,
          height: h,
          padding: "0 2px 0 8px",
          background: "var(--bg-well)",
          border: `1px solid ${error ? "var(--error-border)" : focus ? "var(--border-strong)" : "var(--border-default)"}`,
          boxShadow: focus ? "0 0 0 1px var(--focus-ring)" : "none",
          borderRadius: "var(--radius-md)",
          opacity: disabled ? 0.45 : 1,
          transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
          ...style
        },
        children: [
          icon ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon2, { name: icon, size: 13, color: "var(--text-tertiary)" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            "input",
            {
              type: secret && !revealed ? "password" : type === "password" ? "text" : type,
              value,
              placeholder,
              disabled,
              onChange: (e) => onChange && onChange(e.target.value),
              onFocus: () => setFocus(true),
              onBlur: (event) => {
                setFocus(false);
                if (onBlur) onBlur(event);
              },
              onKeyDown,
              autoFocus,
              "aria-label": ariaLabel,
              style: {
                flex: 1,
                minWidth: 0,
                background: "transparent",
                border: "none",
                outline: "none",
                padding: 0,
                color: error ? "var(--error)" : "var(--text-primary)",
                font: `var(--weight-regular) ${mono || secret ? "var(--text-caption)" : "var(--text-body)"}/1 ${mono || secret ? "var(--font-mono)" : "var(--font-ui)"}`
              }
            }
          ),
          secret ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            IconButton,
            {
              icon: revealed ? "eye-off" : "eye",
              title: revealed ? "Hide" : "Show",
              onClick: () => setRevealed(!revealed),
              style: { width: 20, height: 20 }
            }
          ) : null,
          suffix
        ]
      }
    );
  }

  // src/components/forms/Select.jsx
  init_cep_runtime_inject();
  var import_react16 = __toESM(require_react(), 1);
  var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1);
  function Select({ options = [], value, onChange, disabled = false, full = true, size = "md", style }) {
    const [focus, setFocus] = import_react16.default.useState(false);
    const h = size === "lg" ? 28 : 24;
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
      "span",
      {
        style: {
          position: "relative",
          display: full ? "flex" : "inline-flex",
          alignItems: "center",
          height: h,
          background: "var(--bg-well)",
          border: `1px solid ${focus ? "var(--border-strong)" : "var(--border-default)"}`,
          boxShadow: focus ? "0 0 0 1px var(--focus-ring)" : "none",
          borderRadius: "var(--radius-md)",
          opacity: disabled ? 0.45 : 1,
          transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
          ...style
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
            "select",
            {
              value,
              disabled,
              onChange: (e) => onChange && onChange(e.target.value),
              onFocus: () => setFocus(true),
              onBlur: () => setFocus(false),
              style: {
                flex: 1,
                minWidth: 0,
                height: "100%",
                appearance: "none",
                WebkitAppearance: "none",
                background: "transparent",
                border: "none",
                outline: "none",
                padding: "0 22px 0 8px",
                color: "var(--text-primary)",
                font: `var(--weight-regular) var(--text-body)/1 var(--font-ui)`,
                cursor: disabled ? "default" : "pointer"
              },
              children: options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("option", { value: opt.value, style: { background: "var(--bg-overlay)", color: "var(--text-primary)" }, children: opt.label }, opt.value))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
            Icon2,
            {
              name: "chevron-down",
              size: 12,
              color: "var(--text-tertiary)",
              style: { position: "absolute", right: 6, pointerEvents: "none" }
            }
          )
        ]
      }
    );
  }

  // src/components/forms/Field.jsx
  init_cep_runtime_inject();
  var import_react17 = __toESM(require_react(), 1);
  var import_jsx_runtime15 = __toESM(require_jsx_runtime(), 1);
  function Field({ label, hint, caption, layout = "stack", children, style }) {
    if (layout === "row") {
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "var(--space-2)", minHeight: "var(--hit-min)", ...style }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: { font: `var(--weight-regular) var(--text-body)/var(--leading-tight) var(--font-ui)`, color: "var(--text-primary)" }, children: label }),
          caption ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: { font: `var(--weight-regular) var(--text-caption)/var(--leading-tight) var(--font-ui)`, color: "var(--text-tertiary)", marginTop: 2 }, children: caption }) : null
        ] }),
        children
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: "var(--space-1)", ...style }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "var(--space-2)" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("label", { style: { font: `var(--weight-medium) var(--text-caption)/var(--leading-tight) var(--font-ui)`, color: "var(--text-secondary)" }, children: label }),
        hint ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { style: { font: `var(--weight-regular) var(--text-caption)/var(--leading-tight) var(--font-ui)`, color: "var(--text-tertiary)" }, children: hint }) : null
      ] }),
      children,
      caption ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: { font: `var(--weight-regular) var(--text-caption)/var(--leading-normal) var(--font-ui)`, color: "var(--text-tertiary)" }, children: caption }) : null
    ] });
  }

  // src/cep/externalClients.js
  init_cep_runtime_inject();
  var EXTERNAL_CLIENTS = [
    {
      id: "claude-desktop",
      name: "Claude Desktop",
      kind: "mcp-shim",
      installHint: "Claude Desktop uses the bundled stdio-to-HTTP shim and requires system Node.",
      loginHint: "Sign in to Claude Desktop before using the connection.",
      docsUrl: "https://support.anthropic.com/en/articles/10949351-getting-started-with-model-context-protocol-mcp-on-claude-for-desktop"
    },
    {
      id: "claude-code",
      name: "Claude Code",
      kind: "mcp-http",
      installHint: "Add the panel host as a Streamable HTTP MCP server.",
      loginHint: "Run claude /login if Claude Code is not signed in.",
      docsUrl: "https://docs.anthropic.com/en/docs/claude-code/mcp"
    },
    {
      id: "cursor",
      name: "Cursor",
      kind: "mcp-http",
      installHint: "Open Cursor MCP settings and add the local panel URL.",
      loginHint: "Restart Cursor after saving MCP settings.",
      docsUrl: "https://docs.cursor.com/context/model-context-protocol"
    }
  ];
  function httpConfigFor(client, port = 11488, extensionRoot = "<extension root>") {
    const id = typeof client === "string" ? client : client && client.id;
    const url = `http://127.0.0.1:${port}/mcp`;
    const shimPath = String(extensionRoot).replace(/[\\/]+$/, "") + "/host/stdio-shim.js";
    if (id === "claude-desktop") {
      return {
        mcpServers: {
          ae: {
            command: "node",
            args: [shimPath],
            env: { AE_MCP_HTTP_URL: url }
          }
        }
      };
    }
    if (id === "claude-code") {
      return `claude mcp add --transport http ae ${url}`;
    }
    if (id === "cursor") return { mcpServers: { ae: { url } } };
    return { mcpServers: { ae: { type: "http", url } } };
  }
  function externalClientConfigText({
    client,
    port = 11488,
    extensionRoot = "<extension root>"
  } = {}) {
    const config = httpConfigFor(client, port, extensionRoot);
    return typeof config === "string" ? config : JSON.stringify(config, null, 2);
  }

  // src/lib/clipboard.js
  init_cep_runtime_inject();
  function copyTextLegacy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok ? Promise.resolve() : Promise.reject(new Error("execCommand copy failed"));
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => copyTextLegacy(text));
    }
    return copyTextLegacy(text);
  }

  // src/lib/settingsSections.js
  init_cep_runtime_inject();
  var KEY2 = "ae_mcp_settings_sections";
  var SECTION_IDS = ["conn", "externalClients", "sec", "gen", "about"];
  function defaultSectionState() {
    return { conn: true, externalClients: false, sec: false, gen: false, about: false };
  }
  function loadSectionState(storage) {
    try {
      const raw = storage.getItem(KEY2);
      if (!raw) return defaultSectionState();
      const parsed = JSON.parse(raw);
      const state = defaultSectionState();
      for (const id of SECTION_IDS) {
        if (typeof parsed[id] === "boolean") state[id] = parsed[id];
      }
      return state;
    } catch (e) {
      return defaultSectionState();
    }
  }
  function saveSectionState(storage, state) {
    try {
      storage.setItem(KEY2, JSON.stringify(state));
    } catch (e) {
    }
  }
  function toggleSection(state, id) {
    return { ...state, [id]: !state[id] };
  }

  // src/cep/platform/index.js
  init_cep_runtime_inject();

  // src/cep/platform/macos.js
  init_cep_runtime_inject();

  // src/cep/platform/paths.js
  init_cep_runtime_inject();
  function assertAbsoluteHome(home, separator) {
    const value = String(home || "").trim();
    const absolute = separator === "\\" ? /^(?:[A-Za-z]:\\|\\\\)/.test(value) : value.startsWith("/");
    if (!absolute) throw new Error("A non-empty absolute home path is required");
    return trimTrailing(nativeSeparators(value, separator), separator);
  }
  function nativeSeparators(value, separator) {
    const text = String(value || "");
    return separator === "\\" ? text.replace(/\//g, "\\") : text;
  }
  function trimTrailing(value, separator) {
    if (separator === "\\" && /^[A-Za-z]:\\$/.test(value)) return value;
    if (value === "/") return value;
    while (value.endsWith(separator)) value = value.slice(0, -1);
    return value;
  }
  function splitRoot(value, separator) {
    if (separator === "/") return { root: value.startsWith("/") ? "/" : "", rest: value.replace(/^\/+/, "") };
    const normalized = value.replace(/\//g, "\\");
    const drive = normalized.match(/^([A-Za-z]:)\\/);
    if (drive) return { root: drive[1] + "\\", rest: normalized.slice(drive[0].length) };
    const unc = normalized.match(/^(\\\\[^\\]+\\[^\\]+)\\?/);
    if (unc) return { root: unc[1] + "\\", rest: normalized.slice(unc[0].length) };
    return { root: "", rest: normalized.replace(/^\\+/, "") };
  }
  function normalizePath(value, separator) {
    const input = nativeSeparators(value, separator);
    const { root, rest } = splitRoot(input, separator);
    const parts = [];
    for (const part of rest.split(separator)) {
      if (!part || part === ".") continue;
      if (part === "..") {
        if (parts.length && parts[parts.length - 1] !== "..") parts.pop();
        else if (!root) parts.push(part);
        continue;
      }
      parts.push(part);
    }
    const body = parts.join(separator);
    if (!root) return body || ".";
    return body ? root + body : root;
  }
  function normalizeCepSystemPath(value, platform) {
    var _a;
    let normalized = String(value || "");
    const fileUrl = normalized.match(/^file:\/\/(.*)$/i);
    const legacyFilePath = !fileUrl && /^file:\\+/i.test(normalized);
    if (fileUrl) {
      const body = fileUrl[1];
      normalized = body.startsWith("/") || /^[A-Za-z]:[\\/]/.test(body) ? body : "//" + body;
    } else if (legacyFilePath) {
      const body = normalized.slice("file:".length);
      normalized = /^\\+[A-Za-z]:\\/.test(body) ? body.replace(/^\\+/, "") : body;
    }
    if (fileUrl || legacyFilePath) {
      try {
        normalized = decodeURIComponent(normalized);
      } catch (cause) {
        const error = new Error("CEP file URL contains invalid percent encoding");
        error.code = "CEP_PATH_INVALID";
        error.cause = cause;
        throw error;
      }
    }
    if (/^\/[A-Za-z]:/.test(normalized)) normalized = normalized.slice(1);
    if ((_a = platform == null ? void 0 : platform.paths) == null ? void 0 : _a.resolve) return platform.paths.resolve([normalized]);
    return normalized;
  }
  function readCepSystemPath({ cs: cs2, cep, platform, pathType = "extension" } = {}) {
    var _a;
    const rawCep = cep === void 0 ? (_a = globalThis.window) == null ? void 0 : _a.__adobe_cep__ : cep;
    const value = rawCep && typeof rawCep.getSystemPath === "function" ? rawCep.getSystemPath(pathType) : cs2 && typeof cs2.getSystemPath === "function" ? cs2.getSystemPath(pathType) : "";
    if (!value) throw new Error("CEP system path is unavailable: " + pathType);
    return normalizeCepSystemPath(value, platform);
  }
  function createPathCatalog({ home, temp, platform }) {
    const windows = platform === "win32";
    const separator = windows ? "\\" : "/";
    const normalizedHome = assertAbsoluteHome(home, separator);
    const normalizedTemp = normalizePath(String(temp || ""), separator);
    const join = (parts) => {
      const values = Array.from(parts || []).map((part) => String(part || "")).filter(Boolean);
      if (!values.length) return ".";
      return normalizePath(values.join(separator), separator);
    };
    const resolve = (parts) => {
      const values = Array.from(parts || []).map((part) => String(part || "")).filter(Boolean);
      if (!values.length) return normalizedHome;
      let combined = "";
      for (const value of values) {
        const normalized = nativeSeparators(value, separator);
        const absolute = separator === "\\" ? /^(?:[A-Za-z]:\\|\\\\)/.test(normalized) : normalized.startsWith("/");
        if (absolute) {
          combined = normalized;
          continue;
        }
        if (windows) {
          const driveRelative = normalized.match(/^([A-Za-z]:)(?!\\)(.*)$/);
          if (driveRelative) {
            const drive = driveRelative[1];
            const combinedDrive = String(combined).match(/^([A-Za-z]:)\\/);
            const homeDrive = normalizedHome.match(/^([A-Za-z]:)\\/);
            const base = combinedDrive && combinedDrive[1].toLowerCase() === drive.toLowerCase() ? combined : homeDrive && homeDrive[1].toLowerCase() === drive.toLowerCase() ? normalizedHome : drive + "\\";
            const rest = driveRelative[2];
            combined = rest ? trimTrailing(base, separator) + separator + rest : base;
            continue;
          }
          if (/^\\(?!\\)/.test(normalized)) {
            const currentRoot = splitRoot(String(combined || normalizedHome), separator).root;
            const currentDrive = currentRoot.match(/^([A-Za-z]:)\\$/);
            combined = currentDrive ? currentDrive[1] + normalized : trimTrailing(currentRoot, separator) + normalized;
            continue;
          }
        }
        combined = combined ? combined + separator + normalized : normalized;
      }
      if (!(separator === "\\" ? /^(?:[A-Za-z]:\\|\\\\)/.test(combined) : combined.startsWith("/"))) {
        combined = normalizedHome + separator + combined;
      }
      return normalizePath(combined, separator);
    };
    const dirname = (value) => {
      const normalized = normalizePath(value, separator);
      const { root } = splitRoot(normalized, separator);
      const end = trimTrailing(normalized, separator).lastIndexOf(separator);
      if (end < 0) return ".";
      if (end < root.length) return root || separator;
      return normalized.slice(0, end) || root || separator;
    };
    const basename = (value) => {
      const normalized = trimTrailing(normalizePath(value, separator), separator);
      const end = normalized.lastIndexOf(separator);
      return end < 0 ? normalized : normalized.slice(end + 1);
    };
    const isAbsolute = (value) => separator === "\\" ? /^(?:[A-Za-z]:\\|\\\\)/.test(String(value || "").replace(/\//g, "\\")) : String(value || "").startsWith("/");
    const canonical = (value) => {
      const resolved = resolve([value]);
      return windows ? resolved.toLowerCase() : resolved;
    };
    const contains = (root, candidate) => {
      const normalizedRoot = trimTrailing(canonical(root), separator);
      const normalizedCandidate = canonical(candidate);
      const childPrefix = normalizedRoot.endsWith(separator) ? normalizedRoot : normalizedRoot + separator;
      return normalizedCandidate === normalizedRoot || normalizedCandidate.startsWith(childPrefix);
    };
    const same = (left, right) => canonical(left) === canonical(right);
    const configRoot = join([normalizedHome, ".ae-mcp"]);
    return Object.freeze({
      home: normalizedHome,
      tempRoot: normalizedTemp,
      configRoot,
      toolsRoot: join([configRoot, "tools"]),
      legacySkillsRoot: join([configRoot, "skills"]),
      migrationRoot: join([configRoot, "migrations"]),
      logsRoot: join([configRoot, "logs"]),
      captureSpool: join([configRoot, "capture-spool"]),
      join,
      dirname,
      basename,
      resolve,
      isAbsolute,
      contains,
      same
    });
  }

  // src/cep/platform/process.js
  init_cep_runtime_inject();
  var DEFAULT_TIMEOUT_MS = 2500;
  var DEFAULT_OUTPUT_LIMIT = 8192;
  var TERMINATE_GRACE_MS = 50;
  var FORCE_CLOSE_GRACE_MS = 250;
  var EXECUTABLE_IDS = /* @__PURE__ */ new Set([
    "node",
    "claude",
    "codex",
    "npm",
    "opencode",
    "brew",
    "winget",
    "powershell"
  ]);
  var WINDOWS_COMMAND_SCRIPT = /\.(?:cmd|bat)$/i;
  function environmentKey(environment, name, caseInsensitive) {
    if (!caseInsensitive) return Object.prototype.hasOwnProperty.call(environment, name) ? name : null;
    const normalized = String(name).toLowerCase();
    return Object.keys(environment).find((key) => key.toLowerCase() === normalized) || null;
  }
  function environmentValue(environment, name, caseInsensitive) {
    const key = environmentKey(environment, name, caseInsensitive);
    return key === null ? void 0 : environment[key];
  }
  function setEnvironmentDefault(environment, name, value, caseInsensitive) {
    const existing = environmentKey(environment, name, caseInsensitive);
    if (existing === null || !environment[existing]) environment[existing || name] = String(value);
  }
  function definedEnvironment(caseInsensitive, ...sources) {
    const result = {};
    for (const source of sources) {
      for (const [key, value] of Object.entries(source || {})) {
        if (value === void 0 || value === null) continue;
        const existing = environmentKey(result, key, caseInsensitive);
        if (existing !== null && existing !== key) delete result[existing];
        result[key] = String(value);
      }
    }
    return result;
  }
  function appendBytes(current, chunk, remaining) {
    if (remaining <= 0) return current;
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk || ""));
    let decoded = buffer.subarray(0, remaining).toString("utf8");
    while (Buffer.byteLength(decoded, "utf8") > remaining) decoded = decoded.slice(0, -1);
    return current + decoded;
  }
  function byteLength(value) {
    return Buffer.byteLength(String(value || ""), "utf8");
  }
  function compareVersions(actual, minimum) {
    const left = String(actual || "").match(/\d+(?:\.\d+){0,3}/);
    const right = String(minimum || "").match(/\d+(?:\.\d+){0,3}/);
    if (!left || !right) return null;
    const a = left[0].split(".").map(Number);
    const b = right[0].split(".").map(Number);
    for (let index = 0; index < Math.max(a.length, b.length); index += 1) {
      const delta = (a[index] || 0) - (b[index] || 0);
      if (delta) return delta;
    }
    return 0;
  }
  function reportedArch(output) {
    if (/\b(?:arm64|aarch64)\b/i.test(output)) return "arm64";
    if (/\b(?:x64|amd64|x86_64)\b/i.test(output)) return "x64";
    return null;
  }
  function cpuArchitecture(cpuType) {
    if (cpuType === 16777228) return "arm64";
    if (cpuType === 16777223) return "x64";
    return null;
  }
  function inspectNativeArchitectures(bytes) {
    if (!Buffer.isBuffer(bytes) || bytes.length < 8) return [];
    const architectures = /* @__PURE__ */ new Set();
    const littleMagic = bytes.readUInt32LE(0);
    const bigMagic = bytes.readUInt32BE(0);
    if (littleMagic === 4277009103 || littleMagic === 4277009102) {
      const arch = cpuArchitecture(bytes.readUInt32LE(4));
      if (arch) architectures.add(arch);
    } else if (bigMagic === 4277009103 || bigMagic === 4277009102) {
      const arch = cpuArchitecture(bytes.readUInt32BE(4));
      if (arch) architectures.add(arch);
    } else if ([3405691582, 3405691583].includes(bigMagic)) {
      const entryBytes = bigMagic === 3405691583 ? 32 : 20;
      const count = bytes.readUInt32BE(4);
      if (count <= 64 && 8 + count * entryBytes <= bytes.length) {
        for (let index = 0; index < count; index += 1) {
          const arch = cpuArchitecture(bytes.readUInt32BE(8 + index * entryBytes));
          if (arch) architectures.add(arch);
        }
      }
    } else if ([3199925962, 3216703178].includes(littleMagic)) {
      const entryBytes = littleMagic === 3216703178 ? 32 : 20;
      const count = bytes.readUInt32LE(4);
      if (count <= 64 && 8 + count * entryBytes <= bytes.length) {
        for (let index = 0; index < count; index += 1) {
          const arch = cpuArchitecture(bytes.readUInt32LE(8 + index * entryBytes));
          if (arch) architectures.add(arch);
        }
      }
    } else if (bytes[0] === 77 && bytes[1] === 90 && bytes.length >= 64) {
      const peOffset = bytes.readUInt32LE(60);
      if (peOffset <= bytes.length - 6 && bytes.toString("binary", peOffset, peOffset + 4) === "PE\0\0") {
        const machine = bytes.readUInt16LE(peOffset + 4);
        if (machine === 34404) architectures.add("x64");
        if (machine === 43620) architectures.add("arm64");
      }
    }
    return [...architectures];
  }
  function isNodeScript(path, bytes) {
    if (/\.(?:cjs|mjs|js)$/i.test(path)) return true;
    if (!Buffer.isBuffer(bytes) || bytes.length < 2) return false;
    const firstLine = bytes.toString("utf8", 0, Math.min(bytes.length, 512)).split(/\r?\n/, 1)[0];
    return /^#!.*\bnode(?:\.exe)?(?:\s|$)/i.test(firstLine);
  }
  function createProcessBoundary({ deps, paths, platform, extensionRoot = deps.extensionRoot }) {
    const windows = platform === "win32";
    const separator = windows ? ";" : ":";
    function completeEnvironment(...sources) {
      const result = definedEnvironment(windows, ...sources);
      if (windows) {
        setEnvironmentDefault(result, "USERPROFILE", paths.home, true);
        setEnvironmentDefault(result, "HOME", paths.home, true);
        setEnvironmentDefault(result, "APPDATA", paths.join([paths.home, "AppData", "Roaming"]), true);
        setEnvironmentDefault(result, "LOCALAPPDATA", paths.join([paths.home, "AppData", "Local"]), true);
        setEnvironmentDefault(result, "TEMP", paths.tempRoot, true);
        setEnvironmentDefault(result, "TMP", paths.tempRoot, true);
        const pathKey = environmentKey(result, "PATH", true) || "Path";
        if (result[pathKey] === void 0) result[pathKey] = "";
      } else {
        setEnvironmentDefault(result, "HOME", paths.home, false);
        if (result.PATH === void 0) result.PATH = "";
      }
      return result;
    }
    function completeSpawnEnv(base = {}, additions = {}) {
      return completeEnvironment(deps.env, base, additions);
    }
    function spawn(executable, args = [], options = {}) {
      if (!executable || executable.ok !== true || !executable.path) throw new TypeError("A successful executable resolution is required");
      if (windows && WINDOWS_COMMAND_SCRIPT.test(executable.path)) {
        throw new TypeError("Windows command scripts must be materialized through a verified native Node executable");
      }
      const hasExplicitEnv = Object.prototype.hasOwnProperty.call(options, "env");
      const environment = hasExplicitEnv ? completeEnvironment(options.env || {}) : completeSpawnEnv();
      if (windows && (executable.source === "registry-path" || executable.source === "standard")) {
        const pathKey = environmentKey(environment, "PATH", true) || "Path";
        const executableDirectory = paths.dirname(executable.path);
        const pathDirectories = String(environment[pathKey] || "").split(separator).filter(Boolean);
        if (!pathDirectories.some((directory) => windowsPathEqual(directory, executableDirectory))) {
          environment[pathKey] = [executableDirectory, ...pathDirectories].join(separator);
        }
      }
      const commandArgs = [...executable.argsPrefix || [], ...args];
      return deps.spawnImpl(executable.path, commandArgs, {
        ...options,
        shell: false,
        env: environment
      });
    }
    function run(request) {
      const started = deps.now();
      const timeoutMs = request.timeoutMs === void 0 ? DEFAULT_TIMEOUT_MS : Math.max(0, Number(request.timeoutMs));
      const maxOutputBytes = request.maxOutputBytes === void 0 ? DEFAULT_OUTPUT_LIMIT : Math.max(0, Number(request.maxOutputBytes));
      let stdout = "";
      let stderr = "";
      let settled = false;
      let timedOut = false;
      let aborted = false;
      let timer = null;
      let killTimer = null;
      let forceCloseTimer = null;
      return new Promise((resolve) => {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        let proc;
        const finish = (exitCode, signal) => {
          if (settled) return;
          settled = true;
          if (timer) clearTimeout(timer);
          if (killTimer) clearTimeout(killTimer);
          if (forceCloseTimer) clearTimeout(forceCloseTimer);
          if (request.signal) request.signal.removeEventListener("abort", onAbort);
          resolve({
            exitCode: typeof exitCode === "number" ? exitCode : null,
            signal: signal || null,
            stdout,
            stderr,
            durationMs: Math.max(0, deps.now() - started),
            timedOut,
            aborted
          });
        };
        const armForceClose = (signal) => {
          if (forceCloseTimer) clearTimeout(forceCloseTimer);
          forceCloseTimer = setTimeout(() => finish(null, signal), FORCE_CLOSE_GRACE_MS);
        };
        const terminate = (reason) => {
          if (settled) return;
          if (reason === "timeout") timedOut = true;
          if (reason === "abort") aborted = true;
          try {
            if (!proc) {
              armForceClose("SIGTERM");
              return;
            }
            proc.kill("SIGTERM");
            killTimer = setTimeout(() => {
              if (settled) return;
              try {
                proc.kill("SIGKILL");
              } catch (error) {
              }
              armForceClose("SIGKILL");
            }, TERMINATE_GRACE_MS);
          } catch (error) {
            armForceClose("SIGTERM");
          }
        };
        const onAbort = () => terminate("abort");
        if ((_a = request.signal) == null ? void 0 : _a.aborted) {
          aborted = true;
          finish(null, null);
          return;
        }
        try {
          const spawnOptions = {
            cwd: request.cwd,
            stdio: "pipe",
            windowsHide: true
          };
          if (Object.prototype.hasOwnProperty.call(request, "env")) spawnOptions.env = request.env || {};
          proc = spawn(request.executable, request.args || [], spawnOptions);
        } catch (error) {
          stderr = String(error && error.message ? error.message : error);
          finish(null, null);
          return;
        }
        (_c = (_b = proc.stdout) == null ? void 0 : _b.on) == null ? void 0 : _c.call(_b, "data", (chunk) => {
          const remaining = maxOutputBytes - byteLength(stdout) - byteLength(stderr);
          stdout = appendBytes(stdout, chunk, remaining);
        });
        (_e = (_d = proc.stderr) == null ? void 0 : _d.on) == null ? void 0 : _e.call(_d, "data", (chunk) => {
          const remaining = maxOutputBytes - byteLength(stdout) - byteLength(stderr);
          stderr = appendBytes(stderr, chunk, remaining);
        });
        (_f = proc.on) == null ? void 0 : _f.call(proc, "error", (error) => {
          const remaining = maxOutputBytes - byteLength(stdout) - byteLength(stderr);
          stderr = appendBytes(stderr, error && error.message ? error.message : error, remaining);
        });
        (_g = proc.on) == null ? void 0 : _g.call(proc, "close", finish);
        if (request.stdin !== void 0 && ((_h = proc.stdin) == null ? void 0 : _h.end)) proc.stdin.end(String(request.stdin));
        if (request.signal) request.signal.addEventListener("abort", onAbort, { once: true });
        if (timeoutMs > 0) timer = setTimeout(() => terminate("timeout"), timeoutMs);
      });
    }
    function readCandidatePrefix(path) {
      try {
        if (deps.fs.openSync && deps.fs.readSync && deps.fs.closeSync) {
          const fd = deps.fs.openSync(path, "r");
          try {
            const buffer = Buffer.alloc(64 * 1024);
            const bytesRead = deps.fs.readSync(fd, buffer, 0, buffer.length, 0);
            return buffer.subarray(0, bytesRead);
          } finally {
            deps.fs.closeSync(fd);
          }
        }
        if (deps.fs.readFileSync) {
          const value = deps.fs.readFileSync(path);
          return Buffer.from(value).subarray(0, 64 * 1024);
        }
      } catch (error) {
        return null;
      }
      return null;
    }
    function fileCandidate(path, source, environment = deps.env, readableScript = false) {
      var _a, _b, _c, _d;
      try {
        if (!deps.fs.existsSync(path)) return null;
        const resolved = deps.fs.realpathSync ? deps.fs.realpathSync(path) : path;
        if (deps.fs.statSync && !deps.fs.statSync(resolved).isFile()) return null;
        const bytes = readCandidatePrefix(resolved);
        const nodeScript = readableScript && isNodeScript(resolved, bytes);
        if (deps.fs.accessSync) {
          const posixMode = nodeScript ? (_b = (_a = deps.fs.constants) == null ? void 0 : _a.R_OK) != null ? _b : 4 : (_d = (_c = deps.fs.constants) == null ? void 0 : _c.X_OK) != null ? _d : 1;
          deps.fs.accessSync(resolved, windows ? void 0 : posixMode);
        }
        return {
          path: resolved,
          argsPrefix: [],
          displayPath: resolved,
          source,
          architectureInspected: Boolean(bytes && bytes.length),
          nativeArchitectures: inspectNativeArchitectures(bytes),
          nodeScript,
          windowsCommandScript: windows && WINDOWS_COMMAND_SCRIPT.test(resolved),
          prefixBytes: bytes
        };
      } catch (error) {
        return null;
      }
    }
    function runtimeCandidates(id) {
      if (!windows || id !== "opencode" || !extensionRoot) return [];
      return [paths.join([extensionRoot, "runtime", "opencode", "opencode.exe"])];
    }
    function pathCandidates(id, env) {
      const raw = windows ? environmentValue(env, "PATH", true) || "" : env.PATH || "";
      const extensions = windows ? ["", ".exe", ".com", ".cmd", ".bat"] : [""];
      const result = [];
      for (const directory of String(raw).split(separator).filter(Boolean)) {
        for (const extension of extensions) result.push(paths.join([directory, id + extension]));
      }
      return result;
    }
    function windowsPathEqual(left, right) {
      return String(left).replace(/[\\/]+$/, "").toLowerCase() === String(right).replace(/[\\/]+$/, "").toLowerCase();
    }
    function expandedRegistryPath(value, type, env) {
      if (type.toUpperCase() !== "REG_EXPAND_SZ") return value;
      return value.replace(/%([^%]+)%/g, (match, name) => {
        const replacement = environmentValue(env, name, true);
        return replacement === void 0 ? match : String(replacement);
      });
    }
    function registryPathValue(output, env) {
      const line = String(output || "").split(/\r?\n/).find((value) => {
        return /^\s*Path\s+REG_(?:SZ|EXPAND_SZ)\s+/i.test(value);
      });
      if (!line) return null;
      const match = line.match(/^\s*Path\s+(REG_(?:SZ|EXPAND_SZ))\s+(.*)$/i);
      return match ? expandedRegistryPath(match[2], match[1], env) : null;
    }
    async function registryPathCandidates(id, env) {
      if (!windows) return [];
      const systemRoot = String(environmentValue(env, "SystemRoot", true) || environmentValue(env, "WINDIR", true) || "C:\\Windows");
      const executable = {
        ok: true,
        id: "reg",
        path: paths.join([systemRoot, "System32", "reg.exe"]),
        argsPrefix: [],
        source: "registry-path",
        version: null,
        arch: null
      };
      const queries = [
        ["HKCU\\Environment", "/v", "Path"],
        ["HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Environment", "/v", "Path"]
      ];
      const values = [];
      for (const args of queries) {
        const result = await run({
          executable,
          args: ["query", ...args],
          env,
          timeoutMs: DEFAULT_TIMEOUT_MS,
          maxOutputBytes: DEFAULT_OUTPUT_LIMIT
        });
        if (result.exitCode !== 0 || result.timedOut || result.aborted) continue;
        const value = registryPathValue(result.stdout, env);
        if (value !== null) values.push(value);
      }
      const inherited = String(environmentValue(env, "PATH", true) || "").split(separator).filter(Boolean);
      const directories = [];
      for (const value of values) {
        for (const directory of value.split(separator).filter(Boolean)) {
          if (inherited.some((entry) => windowsPathEqual(entry, directory))) continue;
          if (!directories.some((entry) => windowsPathEqual(entry, directory))) directories.push(directory);
        }
      }
      const extensions = ["", ".exe", ".com", ".cmd", ".bat"];
      return directories.flatMap((directory) => extensions.map((extension) => paths.join([directory, id + extension])));
    }
    function standardCandidates(id, env) {
      if (!windows) {
        const values2 = ["/opt/homebrew/bin", "/usr/local/bin", "/usr/bin"].map((root) => paths.join([root, id]));
        return values2;
      }
      const values = [];
      const systemRoot = String(environmentValue(env, "SystemRoot", true) || environmentValue(env, "WINDIR", true) || "C:\\Windows");
      if (id === "node") values.push(paths.join([environmentValue(env, "ProgramFiles", true) || "C:\\Program Files", "nodejs", "node.exe"]));
      const appData = environmentValue(env, "APPDATA", true) || paths.join([paths.home, "AppData", "Roaming"]);
      values.push(paths.join([appData, "npm", id + ".cmd"]));
      const local = environmentValue(env, "LOCALAPPDATA", true) || paths.join([paths.home, "AppData", "Local"]);
      if (id === "winget") values.unshift(paths.join([local, "Microsoft", "WindowsApps", "winget.exe"]));
      if (id === "powershell") values.unshift(paths.join([systemRoot, "System32", "WindowsPowerShell", "v1.0", "powershell.exe"]));
      values.push(paths.join([local, "Programs", id, id + ".exe"]));
      values.push(paths.join([paths.home, ".local", "bin", id + ".exe"]));
      values.push(paths.join([paths.home, "scoop", "shims", id + ".exe"]));
      values.push(paths.join([paths.home, "scoop", "shims", id + ".cmd"]));
      if (id === "opencode") values.push(paths.join([paths.home, ".opencode", "bin", "opencode.exe"]));
      return values;
    }
    function windowsPathInside(root, candidate) {
      const normalizedRoot = String(paths.resolve([root])).replace(/\\+$/, "").toLowerCase();
      const normalizedCandidate = String(paths.resolve([candidate])).toLowerCase();
      return normalizedCandidate === normalizedRoot || normalizedCandidate.startsWith(normalizedRoot + "\\");
    }
    function strictNpmCmdEntry(candidate) {
      var _a, _b, _c, _d, _e;
      if (!/\.cmd$/i.test(candidate.path) || !Buffer.isBuffer(candidate.prefixBytes)) return null;
      const text = candidate.prefixBytes.toString("utf8");
      if (text.includes("\0") || /\r(?!\n)/.test(text)) return null;
      const lines = text.replace(/\r\n/g, "\n").split("\n");
      if (lines.at(-1) === "") lines.pop();
      const common = [
        "@ECHO off",
        "GOTO start",
        ":find_dp0",
        "SET dp0=%~dp0",
        "EXIT /b",
        ":start",
        "SETLOCAL",
        "CALL :find_dp0",
        "",
        'IF EXIST "%dp0%\\node.exe" (',
        '  SET "_prog=%dp0%\\node.exe"',
        ") ELSE (",
        '  SET "_prog=node"'
      ];
      if (common.some((line, index) => lines[index] !== line)) return null;
      let invocation = null;
      if (lines.length === common.length + 3 && lines[common.length] === ")" && lines[common.length + 1] === "") {
        invocation = lines[common.length + 2].match(
          /^endLocal & goto #_undefined_# 2>NUL \|\| title %COMSPEC% & set PATHEXT=%PATHEXT:;\.JS;=;% & "%_prog%" {1,2}"%dp0%\\([^"\r\n]+?\.(?:cjs|mjs|js))" %\*$/
        );
      } else if (lines.length === common.length + 4 && lines[common.length] === "  SET PATHEXT=%PATHEXT:;.JS;=;%" && lines[common.length + 1] === ")" && lines[common.length + 2] === "") {
        invocation = lines[common.length + 3].match(
          /^endLocal & goto #_undefined_# 2>NUL \|\| title %COMSPEC% & "%_prog%" {1,2}"%dp0%\\([^"\r\n]+?\.(?:cjs|mjs|js))" %\*$/
        );
      }
      if (!invocation || /[%:*?"<>|]/.test(invocation[1])) return null;
      const shimDirectory = paths.dirname(candidate.displayPath);
      const localNodeModules = paths.basename(shimDirectory).toLowerCase() === ".bin" && paths.basename(paths.dirname(shimDirectory)).toLowerCase() === "node_modules" ? paths.dirname(shimDirectory) : null;
      const globalNodeModules = invocation[1].toLowerCase().startsWith("node_modules\\") ? paths.join([shimDirectory, "node_modules"]) : null;
      const allowedRoot = localNodeModules || globalNodeModules;
      if (!allowedRoot) return null;
      const lexicalEntry = paths.resolve([shimDirectory, invocation[1]]);
      if (!windowsPathInside(allowedRoot, lexicalEntry) || !deps.fs.existsSync(lexicalEntry)) return null;
      try {
        const entryInfo = (deps.fs.lstatSync || deps.fs.statSync).call(deps.fs, lexicalEntry);
        if (!entryInfo || !entryInfo.isFile() || ((_a = entryInfo.isSymbolicLink) == null ? void 0 : _a.call(entryInfo))) return null;
        (_e = (_d = deps.fs).accessSync) == null ? void 0 : _e.call(_d, lexicalEntry, (_c = (_b = deps.fs.constants) == null ? void 0 : _b.R_OK) != null ? _c : 4);
        const realEntry = deps.fs.realpathSync ? deps.fs.realpathSync(lexicalEntry) : lexicalEntry;
        const realRoot = deps.fs.realpathSync ? deps.fs.realpathSync(allowedRoot) : allowedRoot;
        if (!windowsPathInside(realRoot, realEntry)) return null;
        return realEntry;
      } catch (error) {
        return null;
      }
    }
    function strictNpmCmdExeEntry(candidate) {
      var _a, _b, _c, _d, _e;
      if (!/\.cmd$/i.test(candidate.path) || !Buffer.isBuffer(candidate.prefixBytes)) return null;
      const text = candidate.prefixBytes.toString("utf8");
      if (text.includes("\0") || /\r(?!\n)/.test(text)) return null;
      const lines = text.replace(/\r\n/g, "\n").split("\n");
      if (lines.at(-1) === "") lines.pop();
      const common = [
        "@ECHO off",
        "GOTO start",
        ":find_dp0",
        "SET dp0=%~dp0",
        "EXIT /b",
        ":start",
        "SETLOCAL",
        "CALL :find_dp0"
      ];
      if (lines.length !== common.length + 1) return null;
      if (common.some((line, index) => lines[index] !== line)) return null;
      const invocation = lines[common.length].match(/^"%dp0%\\(node_modules\\[^"\r\n]+?\.exe)"[ \t]+%\*$/i);
      if (!invocation || /[%:*?"<>|]/.test(invocation[1])) return null;
      const shimDirectory = paths.dirname(candidate.displayPath);
      const allowedRoot = paths.join([shimDirectory, "node_modules"]);
      const lexicalEntry = paths.resolve([shimDirectory, invocation[1]]);
      if (!windowsPathInside(allowedRoot, lexicalEntry) || !deps.fs.existsSync(lexicalEntry)) return null;
      try {
        const entryInfo = (deps.fs.lstatSync || deps.fs.statSync).call(deps.fs, lexicalEntry);
        if (!entryInfo || !entryInfo.isFile() || ((_a = entryInfo.isSymbolicLink) == null ? void 0 : _a.call(entryInfo))) return null;
        (_e = (_d = deps.fs).accessSync) == null ? void 0 : _e.call(_d, lexicalEntry, (_c = (_b = deps.fs.constants) == null ? void 0 : _b.R_OK) != null ? _c : 4);
        const realEntry = deps.fs.realpathSync ? deps.fs.realpathSync(lexicalEntry) : lexicalEntry;
        const realRoot = deps.fs.realpathSync ? deps.fs.realpathSync(allowedRoot) : allowedRoot;
        if (!windowsPathInside(realRoot, realEntry)) return null;
        return realEntry;
      } catch (error) {
        return null;
      }
    }
    function strictClaudeNativeEntry(candidate) {
      var _a, _b, _c, _d, _e;
      if (!/\.cmd$/i.test(candidate.path) || !Buffer.isBuffer(candidate.prefixBytes)) return null;
      const text = candidate.prefixBytes.toString("utf8");
      if (text.includes("\0") || /\r(?!\n)/.test(text)) return null;
      const lines = text.replace(/\r\n/g, "\n").split("\n");
      if (lines.at(-1) === "") lines.pop();
      const common = [
        "@ECHO off",
        "GOTO start",
        ":find_dp0",
        "SET dp0=%~dp0",
        "EXIT /b",
        ":start",
        "SETLOCAL",
        "CALL :find_dp0"
      ];
      if (lines.length !== common.length + 1) return null;
      if (common.some((line, index) => lines[index] !== line)) return null;
      const shimDirectory = paths.dirname(candidate.displayPath);
      const localNodeModules = paths.basename(shimDirectory).toLowerCase() === ".bin" && paths.basename(paths.dirname(shimDirectory)).toLowerCase() === "node_modules" ? paths.dirname(shimDirectory) : null;
      const nodeModules = localNodeModules || paths.join([shimDirectory, "node_modules"]);
      const relativeEntry = localNodeModules ? "..\\@anthropic-ai\\claude-code\\bin\\claude.exe" : "node_modules\\@anthropic-ai\\claude-code\\bin\\claude.exe";
      const invocation = lines[common.length].match(/^"%dp0%\\([^"]+)"\s+%\*$/);
      if (!invocation || invocation[1].toLowerCase() !== relativeEntry.toLowerCase()) return null;
      const packageRoot = paths.join([nodeModules, "@anthropic-ai", "claude-code"]);
      const lexicalEntry = paths.join([packageRoot, "bin", "claude.exe"]);
      if (!windowsPathInside(packageRoot, lexicalEntry) || !deps.fs.existsSync(lexicalEntry)) return null;
      try {
        const entryInfo = (deps.fs.lstatSync || deps.fs.statSync).call(deps.fs, lexicalEntry);
        if (!entryInfo || !entryInfo.isFile() || ((_a = entryInfo.isSymbolicLink) == null ? void 0 : _a.call(entryInfo))) return null;
        (_e = (_d = deps.fs).accessSync) == null ? void 0 : _e.call(_d, lexicalEntry, (_c = (_b = deps.fs.constants) == null ? void 0 : _b.X_OK) != null ? _c : 1);
        const realEntry = deps.fs.realpathSync ? deps.fs.realpathSync(lexicalEntry) : lexicalEntry;
        const realRoot = deps.fs.realpathSync ? deps.fs.realpathSync(packageRoot) : packageRoot;
        if (!windowsPathInside(realRoot, realEntry)) return null;
        return realEntry;
      } catch (error) {
        return null;
      }
    }
    async function materializeScriptCandidate(candidate, id, options, attempts) {
      if (candidate.windowsCommandScript && id === "node") {
        attempts.push({ path: candidate.displayPath, source: candidate.source, detail: "Node command wrappers are not trusted interpreters" });
        return { candidate: null, failure: "NOT_FOUND" };
      }
      if (!candidate.nodeScript && !candidate.windowsCommandScript) {
        return { candidate, failure: null };
      }
      if (candidate.windowsCommandScript) {
        const nativeEntry = strictNpmCmdExeEntry(candidate);
        const nativeCandidate = nativeEntry ? fileCandidate(nativeEntry, candidate.source, options.env) : null;
        if (nativeCandidate) {
          return {
            failure: null,
            candidate: {
              ...nativeCandidate,
              displayPath: candidate.displayPath
            }
          };
        }
      }
      if (candidate.windowsCommandScript && id === "claude") {
        const nativeEntry = strictClaudeNativeEntry(candidate);
        const nativeCandidate = nativeEntry ? fileCandidate(nativeEntry, candidate.source, options.env) : null;
        if (!nativeCandidate) {
          attempts.push({
            path: candidate.displayPath,
            source: candidate.source,
            detail: "Claude command wrapper does not select the in-package native executable"
          });
          return { candidate: null, failure: "NOT_FOUND" };
        }
        return {
          failure: null,
          candidate: {
            ...nativeCandidate,
            displayPath: candidate.displayPath
          }
        };
      }
      let scriptEntry = candidate.displayPath;
      if (candidate.windowsCommandScript) {
        scriptEntry = strictNpmCmdEntry(candidate);
        if (!scriptEntry) {
          attempts.push({ path: candidate.displayPath, source: candidate.source, detail: "command wrapper is not a strict in-root npm cmd-shim" });
          return { candidate: null, failure: "NOT_FOUND" };
        }
      }
      const node = await resolveExecutable("node", {
        env: options.env,
        minimumVersion: "18.0.0",
        requiredArch: options.requiredArch
      });
      if (!node.ok) {
        attempts.push({ path: candidate.displayPath, source: candidate.source, detail: "bundled script requires Node: " + node.code });
        return { candidate: null, failure: node.code || "NOT_FOUND" };
      }
      return {
        failure: null,
        candidate: {
          ...candidate,
          path: node.path,
          argsPrefix: [...node.argsPrefix || [], scriptEntry],
          forcedArch: node.arch,
          windowsCommandScript: false
        }
      };
    }
    async function probe(candidate, id, options, attempts) {
      var _a, _b;
      const executable = { ok: true, id, path: candidate.path, displayPath: candidate.displayPath, argsPrefix: candidate.argsPrefix, source: candidate.source, version: null, arch: null };
      let verifiedArch = candidate.forcedArch || null;
      if (options.requiredArch && ((_a = candidate.nativeArchitectures) == null ? void 0 : _a.length)) {
        if (!candidate.nativeArchitectures.includes(options.requiredArch)) {
          attempts.push({ path: candidate.displayPath, source: candidate.source, detail: "native architecture does not match " + options.requiredArch });
          return { failure: "ARCH_MISMATCH" };
        }
        verifiedArch = options.requiredArch;
      } else if (options.requiredArch && candidate.architectureInspected && !verifiedArch) {
        attempts.push({ path: candidate.displayPath, source: candidate.source, detail: "native or interpreter architecture could not be verified" });
        return { failure: "ARCH_MISMATCH" };
      }
      if (options.requiredArch && verifiedArch && verifiedArch !== options.requiredArch) {
        attempts.push({ path: candidate.displayPath, source: candidate.source, detail: "architecture " + verifiedArch + " does not match " + options.requiredArch });
        return { failure: "ARCH_MISMATCH" };
      }
      const args = id === "node" ? ["-p", 'process.version + " " + process.arch'] : id === "powershell" ? ["-NoProfile", "-Command", "$PSVersionTable.PSVersion.ToString()"] : ["--version"];
      const result = await run({ executable, args, env: options.env, timeoutMs: DEFAULT_TIMEOUT_MS, maxOutputBytes: DEFAULT_OUTPUT_LIMIT });
      const output = (result.stdout + "\n" + result.stderr).trim();
      if (result.exitCode !== 0 || result.timedOut || result.aborted) {
        attempts.push({ path: candidate.displayPath, source: candidate.source, detail: result.timedOut ? "probe timed out" : output || "probe failed" });
        return { failure: "PROBE_FAILED" };
      }
      const versionMatch = output.match(/\d+(?:\.\d+){0,3}/);
      const version = versionMatch ? versionMatch[0] : null;
      if (options.minimumVersion) {
        const compared = compareVersions(version, options.minimumVersion);
        if (compared === null || compared < 0) {
          attempts.push({ path: candidate.displayPath, source: candidate.source, detail: "version " + (version || "unknown") + " is below " + options.minimumVersion });
          return { failure: "VERSION_TOO_OLD" };
        }
      }
      const arch = verifiedArch || (((_b = candidate.nativeArchitectures) == null ? void 0 : _b.length) === 1 ? candidate.nativeArchitectures[0] : reportedArch(output));
      if (options.requiredArch && arch !== options.requiredArch) {
        attempts.push({ path: candidate.displayPath, source: candidate.source, detail: "architecture " + arch + " does not match " + options.requiredArch });
        return { failure: "ARCH_MISMATCH" };
      }
      return { success: { ...executable, version, arch } };
    }
    async function loginShellCandidate(id, env, attempts) {
      if (windows || !["claude", "codex", "npm", "opencode", "node"].includes(id)) return null;
      const shell = fileCandidate("/bin/zsh", "standard", env);
      if (!shell) return null;
      const begin = "__AE_MCP_PATH_BEGIN__";
      const end = "__AE_MCP_PATH_END__";
      const fixedName = id;
      const command = 'p="$(command -v -- ' + fixedName + ' 2>/dev/null)"; printf "' + begin + "%s" + end + '\\n" "$p"';
      const result = await run({
        executable: { ok: true, id, path: shell.path, argsPrefix: [], source: "login-shell", version: null, arch: null },
        args: ["-lc", command],
        env,
        timeoutMs: DEFAULT_TIMEOUT_MS,
        maxOutputBytes: DEFAULT_OUTPUT_LIMIT
      });
      const lines = result.stdout.split(/\r?\n/).filter(Boolean);
      const match = lines.length === 1 && !result.stderr.trim() ? lines[0].match(/^__AE_MCP_PATH_BEGIN__(.+)__AE_MCP_PATH_END__$/) : null;
      if (!match) {
        if (result.stdout || result.stderr) attempts.push({ path: "/bin/zsh", source: "login-shell", detail: "login shell output was polluted or empty" });
        return null;
      }
      return fileCandidate(match[1], "login-shell", env);
    }
    async function resolveExecutable(id, options = {}) {
      if (!EXECUTABLE_IDS.has(id)) throw new TypeError("Unsupported executable id: " + id);
      const hasExplicitEnv = Object.prototype.hasOwnProperty.call(options, "env");
      const env = hasExplicitEnv ? completeEnvironment(options.env || {}) : completeSpawnEnv();
      const envKey = "AE_MCP_" + id.toUpperCase().replace("-", "_") + "_CLI";
      const override = String(options.overridePath || environmentValue(env, envKey, windows) || "").trim();
      const attempts = [];
      let strongestFailure = "NOT_FOUND";
      const groups = [
        { source: "override", values: override ? [override] : [] },
        { source: "runtime", values: runtimeCandidates(id) },
        { source: "path", values: pathCandidates(id, env) }
      ];
      for (const group of groups) {
        for (const path of group.values) {
          const rawCandidate = fileCandidate(path, group.source, env, id !== "node");
          if (!rawCandidate) continue;
          const materialized = await materializeScriptCandidate(rawCandidate, id, { ...options, env }, attempts);
          const candidate = materialized.candidate;
          if (!candidate) {
            if (materialized.failure === "ARCH_MISMATCH") strongestFailure = "ARCH_MISMATCH";
            else if (materialized.failure === "VERSION_TOO_OLD" && strongestFailure !== "ARCH_MISMATCH") strongestFailure = "VERSION_TOO_OLD";
            continue;
          }
          const result = await probe(candidate, id, { ...options, env }, attempts);
          if (result.success) return result.success;
          strongestFailure = result.failure === "ARCH_MISMATCH" ? result.failure : strongestFailure === "NOT_FOUND" || strongestFailure === "PROBE_FAILED" && result.failure === "VERSION_TOO_OLD" ? result.failure : strongestFailure;
        }
      }
      if (windows && !hasExplicitEnv) {
        for (const path of await registryPathCandidates(id, env)) {
          const rawCandidate = fileCandidate(path, "registry-path", env, id !== "node");
          if (!rawCandidate) continue;
          const materialized = await materializeScriptCandidate(rawCandidate, id, { ...options, env }, attempts);
          const candidate = materialized.candidate;
          if (!candidate) {
            if (materialized.failure === "ARCH_MISMATCH") strongestFailure = "ARCH_MISMATCH";
            else if (materialized.failure === "VERSION_TOO_OLD" && strongestFailure !== "ARCH_MISMATCH") strongestFailure = "VERSION_TOO_OLD";
            continue;
          }
          const result = await probe(candidate, id, { ...options, env }, attempts);
          if (result.success) return result.success;
          strongestFailure = result.failure === "ARCH_MISMATCH" ? result.failure : strongestFailure === "NOT_FOUND" || strongestFailure === "PROBE_FAILED" && result.failure === "VERSION_TOO_OLD" ? result.failure : strongestFailure;
        }
      }
      const shellCandidate = await loginShellCandidate(id, env, attempts);
      if (shellCandidate) {
        const result = await probe(shellCandidate, id, { ...options, env }, attempts);
        if (result.success) return result.success;
        strongestFailure = result.failure;
      }
      for (const path of standardCandidates(id, env)) {
        const rawCandidate = fileCandidate(path, "standard", env, id !== "node");
        if (!rawCandidate) continue;
        const materialized = await materializeScriptCandidate(rawCandidate, id, { ...options, env }, attempts);
        const candidate = materialized.candidate;
        if (!candidate) {
          if (materialized.failure === "ARCH_MISMATCH") strongestFailure = "ARCH_MISMATCH";
          else if (materialized.failure === "VERSION_TOO_OLD" && strongestFailure !== "ARCH_MISMATCH") strongestFailure = "VERSION_TOO_OLD";
          continue;
        }
        const result = await probe(candidate, id, { ...options, env }, attempts);
        if (result.success) return result.success;
        strongestFailure = result.failure;
      }
      return { ok: false, id, code: strongestFailure, attempts };
    }
    return { completeSpawnEnv, resolveExecutable, run, spawn };
  }

  // src/cep/platform/http-json.js
  init_cep_runtime_inject();
  function createHttpJsonRequester({ httpImpl, httpsImpl }) {
    return function requestJson({ url, headers = {}, timeoutMs = 8e3 }) {
      return new Promise((resolve, reject) => {
        const target = url instanceof URL ? url : new URL(String(url));
        const transport = target.protocol === "https:" ? httpsImpl : target.protocol === "http:" ? httpImpl : null;
        if (!(transport == null ? void 0 : transport.request)) {
          reject(new Error("HTTP transport is unavailable"));
          return;
        }
        let settled = false;
        const finish = (callback, value) => {
          if (settled) return;
          settled = true;
          callback(value);
        };
        const req = transport.request(target.toString(), { method: "GET", headers }, (res) => {
          var _a;
          let text = "";
          (_a = res.setEncoding) == null ? void 0 : _a.call(res, "utf8");
          res.on("data", (chunk) => {
            text += String(chunk);
          });
          res.on("error", (error) => finish(reject, error));
          res.on("end", () => {
            let json = null;
            try {
              json = JSON.parse(text);
            } catch {
            }
            const status = Number(res.statusCode || 0);
            finish(resolve, { ok: status >= 200 && status < 300, status, json, text });
          });
        });
        req.on("error", (error) => finish(reject, error));
        req.setTimeout(timeoutMs, () => {
          const error = new Error("Request timed out");
          error.code = "ETIMEDOUT";
          req.destroy(error);
          finish(reject, error);
        });
        req.end();
      });
    };
  }

  // src/cep/platform/macos.js
  function normalizedExecutableName(value) {
    return String(value || "").trim().split("/").at(-1).replace(/\.exe$/i, "").toLowerCase();
  }
  function createMacosAdapter(deps) {
    if (!deps || deps.platform !== "darwin" || deps.arch !== "arm64") throw new Error("macOS arm64 dependencies are required");
    const paths = createPathCatalog({ home: deps.home, temp: deps.temp, platform: deps.platform });
    const boundary = createProcessBoundary({
      deps,
      paths,
      platform: deps.platform,
      extensionRoot: deps.extensionRoot
    });
    const fixed = (id, path, argsPrefix = []) => ({ ok: true, id, path, argsPrefix, source: "standard", version: null, arch: "arm64" });
    return Object.freeze({
      id: "macos-arm64",
      pid: deps.pid,
      canManageUserPath: false,
      paths,
      fs: deps.fs,
      requestJson: createHttpJsonRequester(deps),
      ...boundary,
      async resolveAeHostPid({ cepPid = deps.pid, timeoutMs = 4e3 } = {}) {
        if (!Number.isSafeInteger(cepPid) || cepPid <= 1 || !Number.isFinite(timeoutMs) || timeoutMs <= 0) return null;
        const now = deps.now || Date.now;
        const deadline = now() + Math.min(1e4, timeoutMs);
        const visited = /* @__PURE__ */ new Set();
        let current = cepPid;
        try {
          for (let depth = 0; depth < 12 && current > 1 && now() < deadline; depth += 1) {
            if (visited.has(current)) return null;
            visited.add(current);
            const reply = await boundary.run({
              executable: fixed("ps", "/bin/ps"),
              args: ["-p", String(current), "-ww", "-o", "pid=,ppid=,comm="],
              timeoutMs: Math.min(1e3, deadline - now()),
              maxOutputBytes: 4096
            });
            if (reply.exitCode !== 0 || reply.timedOut || reply.aborted) return null;
            const match = String(reply.stdout).trim().match(/^(\d+)\s+(\d+)\s+(.+)$/);
            if (!match || Number(match[1]) !== current) return null;
            if (/\/(?:Adobe )?After Effects[^/]*\.app\/Contents\/MacOS\/After Effects$/.test(match[3]) && !/\/(?:Adobe )?After Effects[^/]*beta[^/]*\//i.test(match[3])) return current;
            current = Number(match[2]);
          }
        } catch {
        }
        return null;
      },
      async processAlive({ pid } = {}) {
        const processId = Number(pid);
        if (!Number.isInteger(processId) || processId <= 0) return false;
        try {
          const result = await boundary.run({
            executable: fixed("ps", "/bin/ps"),
            args: ["-p", String(processId), "-o", "pid="],
            timeoutMs: 3e3
          });
          return result.exitCode === 0 && Boolean(String(result.stdout || "").trim());
        } catch {
          return false;
        }
      },
      async terminateProcess({ pid, executableName } = {}) {
        if (!Number.isInteger(pid) || pid <= 0) {
          return { ok: false, matched: false, killed: false, detail: "invalid pid" };
        }
        try {
          const inspected = await boundary.run({
            executable: fixed("ps", "/bin/ps"),
            args: ["-p", String(pid), "-o", "comm="],
            timeoutMs: 3e3
          });
          if (inspected.exitCode !== 0 || inspected.timedOut || inspected.aborted) {
            return { ok: false, matched: false, killed: false, detail: "ps failed" };
          }
          const command = String(inspected.stdout || "").trim().split(/\r?\n/, 1)[0];
          if (!command) return { ok: true, matched: false, killed: false, detail: "process not found" };
          if (normalizedExecutableName(command) !== normalizedExecutableName(executableName)) {
            return { ok: true, matched: false, killed: false, detail: "pid reused by " + command };
          }
          const terminated = await boundary.run({
            executable: fixed("kill", "/bin/kill"),
            args: ["-9", String(pid)],
            timeoutMs: 3e3
          });
          const killed = terminated.exitCode === 0 && !terminated.timedOut && !terminated.aborted;
          return {
            ok: killed,
            matched: true,
            killed,
            detail: killed ? "terminated" : "kill failed"
          };
        } catch (error) {
          return { ok: false, matched: false, killed: false, detail: (error == null ? void 0 : error.message) || String(error) };
        }
      },
      revealFile(filePath) {
        return boundary.run({
          executable: fixed("system-open", "/usr/bin/open"),
          args: ["-R", String(filePath)],
          timeoutMs: 5e3
        });
      },
      openLoginTerminal(tool) {
        if (tool !== "claude" && tool !== "codex") throw new TypeError("Unsupported login tool");
        const command = tool === "claude" ? "claude" : "codex login";
        const script = 'tell application "Terminal" to do script ' + JSON.stringify(command) + '\ntell application "Terminal" to activate';
        return boundary.run({ executable: fixed(tool, "/usr/bin/osascript"), args: ["-e", script], timeoutMs: 5e3 });
      },
      legacyWizardInstallCommands() {
        return {
          node: { file: "brew", executableId: "brew", args: ["install", "node@24"] }
        };
      }
    });
  }

  // src/cep/platform/windows.js
  init_cep_runtime_inject();
  function envValue(environment, name) {
    const key = Object.keys(environment || {}).find((candidate) => candidate.toLowerCase() === name.toLowerCase());
    return key === void 0 ? void 0 : environment[key];
  }
  function normalizedExecutableName2(value) {
    return String(value || "").trim().split(/[\\/]/).at(-1).replace(/\.exe$/i, "").toLowerCase();
  }
  function tasklistImage(stdout) {
    const line = String(stdout || "").split(/\r?\n/).find((value) => /^"/.test(value.trim()));
    const match = line && line.trim().match(/^"((?:[^"]|"")*)"/);
    return match ? match[1].replace(/""/g, '"') : "";
  }
  var USER_PATH_DEFAULT = Object.freeze({ value: "", type: "REG_EXPAND_SZ" });
  var BROADCAST_SCRIPT = [
    "Add-Type @'",
    "using System;",
    "using System.Runtime.InteropServices;",
    "public static class EnvironmentChange {",
    "  public static readonly IntPtr HWND_BROADCAST = new IntPtr(0xffff);",
    "  public const uint WM_SETTINGCHANGE = 0x001A;",
    "  public const uint SMTO_ABORTIFHUNG = 0x0002;",
    '  [DllImport("user32.dll", CharSet = CharSet.Unicode)]',
    "  public static extern IntPtr SendMessageTimeout(IntPtr hWnd, uint Msg, UIntPtr wParam, string lParam, uint fuFlags, uint uTimeout, out UIntPtr lpdwResult);",
    "}",
    "'@",
    "$result = [UIntPtr]::Zero",
    '[EnvironmentChange]::SendMessageTimeout([EnvironmentChange]::HWND_BROADCAST, [EnvironmentChange]::WM_SETTINGCHANGE, [UIntPtr]::Zero, "Environment", [EnvironmentChange]::SMTO_ABORTIFHUNG, 2000, [ref]$result) | Out-Null'
  ].join("\n");
  function normalizedPathEntry(value) {
    let result = String(value || "").trim().replace(/\//g, "\\");
    while (result.length > 3 && result.endsWith("\\")) result = result.slice(0, -1);
    return result.toLowerCase();
  }
  function expandEnvironmentEntry(value, environment) {
    return String(value || "").replace(/%([^%]+)%/g, (match, name) => {
      const replacement = envValue(environment, name);
      return replacement === void 0 ? match : String(replacement);
    });
  }
  function pathIncludesEntry(rawValue, directory, environment) {
    const expected = normalizedPathEntry(directory);
    if (!expected) return false;
    return String(rawValue || "").split(";").some((entry) => normalizedPathEntry(entry) === expected || normalizedPathEntry(expandEnvironmentEntry(entry, environment)) === expected);
  }
  function parseUserPath(output) {
    const line = String(output || "").split(/\r?\n/).find((entry) => /^\s*Path\s+REG_(?:SZ|EXPAND_SZ)\s+/i.test(entry));
    if (!line) return null;
    const match = line.match(/^\s*Path\s+(REG_(?:SZ|EXPAND_SZ))\s+(.*)$/i);
    return match ? { value: match[2].trim(), type: match[1].toUpperCase() } : null;
  }
  function createWindowsAdapter(deps) {
    if (!deps || deps.platform !== "win32" || deps.arch !== "x64") throw new Error("Windows x64 dependencies are required");
    const paths = createPathCatalog({ home: deps.home, temp: deps.temp, platform: deps.platform });
    const boundary = createProcessBoundary({
      deps,
      paths,
      platform: deps.platform,
      extensionRoot: deps.extensionRoot
    });
    const systemRoot = String(envValue(deps.env, "SystemRoot") || envValue(deps.env, "WINDIR") || "C:\\Windows");
    const fixed = (id, path, argsPrefix = []) => ({ ok: true, id, path, argsPrefix, source: "standard", version: null, arch: "x64" });
    const registry = fixed("reg", paths.join([systemRoot, "System32", "reg.exe"]));
    const powershell = fixed(
      "powershell",
      paths.join([systemRoot, "System32", "WindowsPowerShell", "v1.0", "powershell.exe"])
    );
    async function readUserPath() {
      const result = await boundary.run({
        executable: registry,
        args: ["query", "HKCU\\Environment", "/v", "Path"]
      });
      if (result.exitCode !== 0 || result.timedOut || result.aborted) return { ...USER_PATH_DEFAULT };
      return parseUserPath(result.stdout) || { ...USER_PATH_DEFAULT };
    }
    async function addUserPathEntry(directory) {
      var _a, _b;
      const entry = String(directory || "").trim();
      if (!entry) throw new Error("A non-empty PATH directory is required");
      const current = await readUserPath();
      const environment = boundary.completeSpawnEnv();
      if (pathIncludesEntry(current.value, entry, environment)) return { changed: false };
      const value = current.value ? current.value + ";" + entry : entry;
      const written = await boundary.run({
        executable: registry,
        args: [
          "add",
          "HKCU\\Environment",
          "/v",
          "Path",
          "/t",
          current.type,
          "/d",
          value,
          "/f"
        ]
      });
      if (written.exitCode !== 0 || written.timedOut || written.aborted) {
        throw new Error((written.stderr || written.stdout || "reg add failed").trim());
      }
      try {
        const broadcast = await boundary.run({
          executable: powershell,
          args: ["-NoProfile", "-Command", BROADCAST_SCRIPT]
        });
        if (broadcast.exitCode !== 0 || broadcast.timedOut || broadcast.aborted) {
          throw new Error((broadcast.stderr || broadcast.stdout || "broadcast failed").trim());
        }
      } catch (error) {
        (_b = (_a = globalThis.console) == null ? void 0 : _a.warn) == null ? void 0 : _b.call(_a, "User PATH broadcast failed:", error);
      }
      return { changed: true };
    }
    return Object.freeze({
      id: "windows-x64",
      pid: deps.pid,
      canManageUserPath: true,
      paths,
      fs: deps.fs,
      requestJson: createHttpJsonRequester(deps),
      ...boundary,
      async resolveAeHostPid({ cepPid = deps.pid, timeoutMs = 4e3 } = {}) {
        if (!Number.isSafeInteger(cepPid) || cepPid <= 1 || !Number.isFinite(timeoutMs) || timeoutMs <= 0) return null;
        const script = [
          "$aeProbePid=" + cepPid,
          "$aeProbeProcesses=@{}",
          "Get-CimInstance Win32_Process -Property ProcessId,ParentProcessId,ExecutablePath -ErrorAction Stop | ForEach-Object {$aeProbeProcesses[[int]$_.ProcessId]=$_}",
          "$aeProbeSeen=@{}",
          "$aeProbeRows=@(for($aeProbeDepth=0;$aeProbeDepth -lt 12 -and $aeProbePid -gt 1;$aeProbeDepth++){",
          "if($aeProbeSeen.ContainsKey($aeProbePid)){break}",
          "$aeProbeSeen[$aeProbePid]=$true",
          "$aeProbeItem=$aeProbeProcesses[$aeProbePid]",
          "if(-not $aeProbeItem){break}",
          "[pscustomobject]@{pid=[int]$aeProbeItem.ProcessId;ppid=[int]$aeProbeItem.ParentProcessId;executablePath=$aeProbeItem.ExecutablePath}",
          "$aeProbePid=[int]$aeProbeItem.ParentProcessId",
          "})",
          "ConvertTo-Json -InputObject $aeProbeRows -Compress"
        ].join("\n");
        try {
          const reply = await boundary.run({
            executable: powershell,
            args: ["-NoProfile", "-NonInteractive", "-Command", script],
            timeoutMs: Math.min(1e4, timeoutMs),
            maxOutputBytes: 16384
          });
          if (reply.exitCode !== 0 || reply.timedOut || reply.aborted) return null;
          const rows = JSON.parse(reply.stdout);
          if (!Array.isArray(rows) || rows.length > 12) return null;
          let expected = cepPid;
          const visited = /* @__PURE__ */ new Set();
          for (const row of rows) {
            if (row.pid !== expected || visited.has(row.pid) || !Number.isSafeInteger(row.ppid)) return null;
            visited.add(row.pid);
            const executable = String(row.executablePath || "");
            if (/[\\/]AfterFX\.exe$/i.test(executable) && !/(?:^|[\\/])(?:Adobe )?After Effects[^\\/]*beta[^\\/]*(?:[\\/]|$)/i.test(executable)) return row.pid;
            expected = row.ppid;
          }
        } catch {
        }
        return null;
      },
      async processAlive({ pid } = {}) {
        const processId = Number(pid);
        if (!Number.isInteger(processId) || processId <= 0) return false;
        try {
          const tasklist = paths.join([systemRoot, "System32", "tasklist.exe"]);
          const result = await boundary.run({
            executable: fixed("tasklist", tasklist),
            args: ["/FI", "PID eq " + processId, "/FO", "CSV", "/NH"],
            timeoutMs: 3e3
          });
          return result.exitCode === 0 && Boolean(tasklistImage(result.stdout));
        } catch {
          return false;
        }
      },
      async terminateProcess({ pid, executableName } = {}) {
        if (!Number.isInteger(pid) || pid <= 0) {
          return { ok: false, matched: false, killed: false, detail: "invalid pid" };
        }
        try {
          const tasklist = paths.join([systemRoot, "System32", "tasklist.exe"]);
          const inspected = await boundary.run({
            executable: fixed("tasklist", tasklist),
            args: ["/FI", "PID eq " + pid, "/FO", "CSV", "/NH"],
            timeoutMs: 3e3
          });
          if (inspected.exitCode !== 0 || inspected.timedOut || inspected.aborted) {
            return { ok: false, matched: false, killed: false, detail: "tasklist failed" };
          }
          const image = tasklistImage(inspected.stdout);
          if (!image) return { ok: true, matched: false, killed: false, detail: "process not found" };
          if (normalizedExecutableName2(image) !== normalizedExecutableName2(executableName)) {
            return { ok: true, matched: false, killed: false, detail: "pid reused by " + image };
          }
          const taskkill = paths.join([systemRoot, "System32", "taskkill.exe"]);
          const terminated = await boundary.run({
            executable: fixed("taskkill", taskkill),
            args: ["/PID", String(pid), "/T", "/F"],
            timeoutMs: 3e3
          });
          const killed = terminated.exitCode === 0 && !terminated.timedOut && !terminated.aborted;
          return {
            ok: killed,
            matched: true,
            killed,
            detail: killed ? "terminated" : "taskkill failed"
          };
        } catch (error) {
          return { ok: false, matched: false, killed: false, detail: (error == null ? void 0 : error.message) || String(error) };
        }
      },
      revealFile(filePath) {
        const explorer = paths.join([systemRoot, "explorer.exe"]);
        return boundary.run({
          executable: fixed("explorer", explorer),
          args: ["/select,", String(filePath)],
          timeoutMs: 5e3
        });
      },
      openLoginTerminal(tool) {
        if (tool !== "claude" && tool !== "codex") throw new TypeError("Unsupported login tool");
        const cmd = paths.join([systemRoot, "System32", "cmd.exe"]);
        const args = tool === "claude" ? ["start", "", "claude"] : ["start", "", "codex", "login"];
        return boundary.run({ executable: fixed(tool, cmd, ["/d", "/s", "/c"]), args, timeoutMs: 5e3 });
      },
      readUserPath,
      userPathIncludes(rawValue, directory) {
        return pathIncludesEntry(rawValue, directory, boundary.completeSpawnEnv());
      },
      addUserPathEntry,
      legacyWizardInstallCommands() {
        return {
          node: { file: "winget", executableId: "winget", args: ["install", "--id", "OpenJS.NodeJS.LTS", "-e", "--accept-source-agreements", "--accept-package-agreements"] },
          claude: {
            file: "powershell",
            executableId: "powershell",
            args: [
              "-NoProfile",
              "-ExecutionPolicy",
              "Bypass",
              "-Command",
              "irm https://claude.ai/install.ps1 | iex"
            ]
          }
        };
      }
    });
  }

  // src/cep/platform/index.js
  var PlatformCapabilityError = class extends Error {
    constructor(code, message) {
      super(message);
      this.name = "PlatformCapabilityError";
      this.code = code;
    }
  };
  function cepRequire() {
    var _a, _b, _c;
    if ((_b = (_a = globalThis.window) == null ? void 0 : _a.cep_node) == null ? void 0 : _b.require) return globalThis.window.cep_node.require;
    if ((_c = globalThis.window) == null ? void 0 : _c.require) return globalThis.window.require;
    if (globalThis.require) return globalThis.require;
    throw new PlatformCapabilityError("CEP_NODE_UNAVAILABLE", "CEP Node require is unavailable");
  }
  function windowsEnvValue(environment, name) {
    const key = Object.keys(environment || {}).find((candidate) => candidate.toLowerCase() === name.toLowerCase());
    return key === void 0 ? void 0 : environment[key];
  }
  function extensionRootFromPage() {
    var _a, _b, _c;
    try {
      const root = (_c = (_b = (_a = globalThis.window) == null ? void 0 : _a.__adobe_cep__) == null ? void 0 : _b.getSystemPath) == null ? void 0 : _c.call(_b, "extension");
      if (typeof root === "string" && root.trim()) return normalizeCepSystemPath(root);
    } catch {
    }
    try {
      const location = globalThis.location;
      if (typeof (location == null ? void 0 : location.href) !== "string" || !location.href.startsWith("file:")) return null;
      let pagePath = decodeURIComponent(new URL(location.href).pathname);
      pagePath = pagePath.replace(/^\/([A-Za-z]:\/)/, "$1");
      const clientDirectory = pagePath.slice(0, pagePath.lastIndexOf("/"));
      const root = clientDirectory.slice(0, clientDirectory.lastIndexOf("/"));
      return root || null;
    } catch {
      return null;
    }
  }
  function defaultPlatformDependencies() {
    var _a, _b;
    const require2 = cepRequire();
    const processImpl = ((_b = (_a = globalThis.window) == null ? void 0 : _a.cep_node) == null ? void 0 : _b.process) || globalThis.process;
    if (!processImpl) throw new PlatformCapabilityError("CEP_NODE_UNAVAILABLE", "CEP Node process is unavailable");
    const os = require2("os");
    const env = { ...processImpl.env || {} };
    const platform = processImpl.platform;
    const home = platform === "win32" ? windowsEnvValue(env, "USERPROFILE") || os.homedir() : env.HOME || os.homedir();
    return {
      platform,
      arch: processImpl.arch,
      pid: processImpl.pid,
      home,
      temp: os.tmpdir(),
      extensionRoot: extensionRootFromPage(),
      env,
      fs: require2("fs"),
      httpImpl: require2("http"),
      httpsImpl: require2("https"),
      spawnImpl: require2("child_process").spawn,
      now: () => Date.now()
    };
  }
  function createPlatformAdapter(deps = defaultPlatformDependencies()) {
    if (deps.platform === "darwin" && deps.arch === "arm64") return createMacosAdapter(deps);
    if (deps.platform === "win32" && deps.arch === "x64") return createWindowsAdapter(deps);
    throw new PlatformCapabilityError("UNSUPPORTED_PLATFORM", deps.platform + "-" + deps.arch + " is not supported");
  }

  // src/components/shell/Toast.jsx
  init_cep_runtime_inject();
  var import_react18 = __toESM(require_react(), 1);
  var import_jsx_runtime16 = __toESM(require_jsx_runtime(), 1);
  var TOAST_ICONS = {
    ok: { icon: "check", color: "var(--ok)" },
    error: { icon: "circle-alert", color: "var(--error)" },
    warn: { icon: "triangle-alert", color: "var(--warn)" },
    info: { icon: "info", color: "var(--text-secondary)" }
  };
  function Toast({ type = "info", message, actionLabel, onAction, onClose, style }) {
    const t = TOAST_ICONS[type] || TOAST_ICONS.info;
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
      "div",
      {
        role: "status",
        style: {
          display: "flex",
          alignItems: "center",
          gap: "var(--space-2)",
          maxWidth: "100%",
          padding: "5px 6px 5px 10px",
          background: "var(--bg-overlay)",
          border: "1px solid var(--border-strong)",
          borderRadius: "var(--radius-md)",
          boxShadow: "var(--shadow-toast)",
          animation: "ds-fade-up var(--dur-slow) var(--ease-out)",
          ...style
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon2, { name: t.icon, size: 13, strokeWidth: 2.25, color: t.color }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            "span",
            {
              style: {
                flex: 1,
                minWidth: 0,
                font: `var(--weight-regular) var(--text-caption)/var(--leading-tight) var(--font-ui)`,
                color: "var(--text-primary)"
              },
              children: message
            }
          ),
          actionLabel ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ToastAction, { label: actionLabel, onClick: onAction }) : null,
          onClose ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(IconButton, { icon: "x", title: "\u5173\u95ED Dismiss", onClick: onClose, style: { width: 20, height: 20 } }) : null
        ]
      }
    );
  }
  function ToastAction({ label, onClick }) {
    const [hover, setHover] = import_react18.default.useState(false);
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "button",
      {
        type: "button",
        className: "ds-focusable",
        onClick,
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => setHover(false),
        style: {
          flex: "none",
          height: 20,
          padding: "0 6px",
          background: hover ? "var(--bg-active)" : "var(--bg-hover)",
          border: "1px solid var(--border-strong)",
          borderRadius: "var(--radius-sm)",
          color: "var(--text-primary)",
          font: `var(--weight-medium) var(--text-caption)/1 var(--font-ui)`,
          cursor: "pointer",
          whiteSpace: "nowrap"
        },
        children: label
      }
    );
  }

  // src/lib/externalLinks.js
  init_cep_runtime_inject();
  var ALLOWED_PROTOCOLS = /* @__PURE__ */ new Set(["https:"]);
  var DEFAULT_EVAL_SCRIPT_TIMEOUT_MS = 3e3;
  var EVAL_SCRIPT_SUCCESS_MARKER = "AE_MCP_OPEN_EXTERNAL_OK";
  var EVAL_SCRIPT_FAILURE_MARKER = "AE_MCP_OPEN_EXTERNAL_FAIL:";
  var REPO_URL = "https://github.com/JUNKDOGE-JOE/after-effects-mcp";
  var DOCS_URL_ZH = `${REPO_URL}#readme`;
  var DOCS_URL_EN = `${REPO_URL}#readme`;
  function docsUrlForLocale(locale) {
    return String(locale || "").toLowerCase().startsWith("zh") ? DOCS_URL_ZH : DOCS_URL_EN;
  }
  function normalizeExternalUrl(value) {
    if (typeof value !== "string" || /[\u0000-\u001f\u007f]/.test(value)) {
      throw new Error("External URL must be a clean https URL");
    }
    const URLConstructor = globalThis.URL;
    if (typeof URLConstructor !== "function") throw new Error("URL validation is unavailable");
    const parsed = new URLConstructor(value);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol) || !parsed.hostname || parsed.username || parsed.password) {
      throw new Error("Only public https URLs can be opened");
    }
    return parsed.href;
  }
  function buildExternalOpenScript(url) {
    const normalizedUrl = normalizeExternalUrl(url);
    const scriptUrl = JSON.stringify(normalizedUrl);
    return [
      "(function () {",
      "  try {",
      `    var url = ${scriptUrl};`,
      '    var os = String($.os || "");',
      "    var command;",
      "    if (/^win/i.test(os)) {",
      '      var windowsUrl = url.replace(/([&|<>^])/g, "^$1").replace(/%/g, "%%").replace(/!/g, "^!");',
      '      command = "cmd /d /c start \\"\\" \\"" + windowsUrl + "\\"";',
      "    } else {",
      '      var macUrl = url.replace(/(["\\\\$`])/g, "\\\\$1");',
      '      command = "open \\"" + macUrl + "\\"";',
      "    }",
      "    var output = system.callSystem(command);",
      `    return ${JSON.stringify(EVAL_SCRIPT_SUCCESS_MARKER)} + String(output == null ? "" : output);`,
      "  } catch (error) {",
      `    return ${JSON.stringify(EVAL_SCRIPT_FAILURE_MARKER)} + String(error);`,
      "  }",
      "}());"
    ].join("\n");
  }
  function currentWindow(windowObject) {
    if (windowObject) return windowObject;
    return typeof globalThis.window === "object" ? globalThis.window : null;
  }
  function logAttempt(logger, attempt) {
    if (typeof logger !== "function") return;
    try {
      logger(attempt);
    } catch (error) {
      return;
    }
  }
  async function runAttempt(method, operation, logger) {
    try {
      const returnValue = await operation();
      const success = returnValue !== false;
      const attempt = { method, status: success ? "success" : "failed", returnValue };
      logAttempt(logger, attempt);
      return attempt;
    } catch (error) {
      const attempt = { method, status: "failed", error: String(error && error.message ? error.message : error) };
      logAttempt(logger, attempt);
      return attempt;
    }
  }
  function unavailableAttempt(method, logger, reason) {
    const attempt = { method, status: "unavailable", error: reason };
    logAttempt(logger, attempt);
    return attempt;
  }
  function resolveCSInterface(windowObject, provided) {
    if (provided) return provided;
    const Constructor = windowObject && windowObject.CSInterface;
    if (typeof Constructor !== "function") return null;
    return new Constructor();
  }
  function evalScriptResult(result) {
    const text = String(result == null ? "" : result);
    if (text.startsWith(EVAL_SCRIPT_SUCCESS_MARKER)) return { success: true, returnValue: result };
    return { success: false, error: text || "ExtendScript returned no success marker" };
  }
  function runEvalScript(csInterface, script, timeoutMs) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        reject(new Error(`ExtendScript timeout after ${timeoutMs}ms`));
      }, timeoutMs);
      const finish = (callback) => (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        callback(value);
      };
      try {
        csInterface.evalScript(script, finish((result) => {
          const parsed = evalScriptResult(result);
          if (parsed.success) resolve(parsed.returnValue);
          else reject(new Error(parsed.error));
        }));
      } catch (error) {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          reject(error);
        }
      }
    });
  }
  async function openExternal(url, options = {}) {
    const attempts = [];
    const logger = options.logger || ((attempt) => {
      if (attempt.status === "success") console.info(`[external-link] ${attempt.method}`, attempt.returnValue);
      else console.warn(`[external-link] ${attempt.method}`, attempt.error || attempt.returnValue);
    });
    let normalizedUrl;
    try {
      normalizedUrl = normalizeExternalUrl(url);
    } catch (error) {
      const attempt = { method: "validation", status: "failed", error: String(error.message || error) };
      attempts.push(attempt);
      logAttempt(logger, attempt);
      const failure2 = { ok: false, url: String(url || ""), attempts };
      if (typeof options.onFailure === "function") options.onFailure(failure2);
      return failure2;
    }
    const win = currentWindow(options.windowObject);
    const cepOpen = win && win.cep && win.cep.util && win.cep.util.openURLInDefaultBrowser;
    if (typeof cepOpen === "function") {
      const attempt = await runAttempt("cep.util.openURLInDefaultBrowser", () => cepOpen.call(win.cep.util, normalizedUrl), logger);
      attempts.push(attempt);
      if (attempt.status === "success") return { ok: true, method: attempt.method, url: normalizedUrl, attempts };
    } else {
      attempts.push(unavailableAttempt("cep.util.openURLInDefaultBrowser", logger, "CEP URL opener is unavailable"));
    }
    let csInterface = options.csInterface || null;
    let csInterfaceResolutionFailed = false;
    if (!csInterface) {
      try {
        csInterface = resolveCSInterface(win, null);
      } catch (error) {
        csInterfaceResolutionFailed = true;
        const attempt = { method: "CSInterface.openURLInDefaultBrowser", status: "failed", error: String(error.message || error) };
        attempts.push(attempt);
        logAttempt(logger, attempt);
      }
    }
    if (csInterface && typeof csInterface.openURLInDefaultBrowser === "function") {
      const attempt = await runAttempt("CSInterface.openURLInDefaultBrowser", () => csInterface.openURLInDefaultBrowser(normalizedUrl), logger);
      attempts.push(attempt);
      if (attempt.status === "success") return { ok: true, method: attempt.method, url: normalizedUrl, attempts };
    } else if (!csInterfaceResolutionFailed) {
      attempts.push(unavailableAttempt("CSInterface.openURLInDefaultBrowser", logger, "CSInterface URL opener is unavailable"));
    }
    if (csInterface && typeof csInterface.evalScript === "function") {
      const script = buildExternalOpenScript(normalizedUrl);
      const attempt = await runAttempt("CSInterface.evalScript", () => runEvalScript(
        csInterface,
        script,
        options.evalScriptTimeoutMs || DEFAULT_EVAL_SCRIPT_TIMEOUT_MS
      ), logger);
      attempts.push(attempt);
      if (attempt.status === "success") return { ok: true, method: attempt.method, url: normalizedUrl, attempts };
    } else {
      attempts.push(unavailableAttempt("CSInterface.evalScript", logger, "CSInterface evalScript is unavailable"));
    }
    const failure = { ok: false, url: normalizedUrl, attempts };
    if (typeof options.onFailure === "function") options.onFailure(failure);
    return failure;
  }

  // src/screens/SettingsScreen.jsx
  var import_jsx_runtime17 = __toESM(require_jsx_runtime(), 1);
  var S = {
    zh: {
      conn: "\u8FDE\u63A5",
      externalClients: "\u5916\u63A5\u5BA2\u6237\u7AEF",
      externalClientsCap: "\u590D\u5236\u5BBF\u4E3B URL\uFF0C\u6216\u4E3A Claude Desktop \u4F7F\u7528 Node shim\u3002",
      mcpShim: "Node shim\uFF08\u53EF\u9009\uFF09",
      mcpHttp: "MCP HTTP",
      panelOpenNote: "\u9762\u677F\u5F00\u7740\u624D\u80FD\u8FDE\u63A5\uFF1B\u5173\u95ED\u6216\u91CD\u8F7D\u9762\u677F\u540E\u5BA2\u6237\u7AEF\u9700\u8981\u91CD\u8FDE\u3002",
      openDocs: "\u6253\u5F00\u6587\u6863",
      sec: "\u5B89\u5168",
      gen: "\u901A\u7528",
      about: "\u5173\u4E8E",
      port: "\u7AEF\u53E3",
      workDir: "\u5DE5\u4F5C\u76EE\u5F55",
      workDirHint: "\u9ED8\u8BA4\u4F7F\u7528 AEP \u6240\u5728\u76EE\u5F55\uFF1B\u672A\u4FDD\u5B58\u6216\u76EE\u5F55\u4E0D\u53EF\u5199\u65F6\u4F7F\u7528\u7528\u6237\u76EE\u5F55\u3002",
      browseWorkDir: "\u6D4F\u89C8\u2026",
      resetWorkDir: "\u6062\u590D\u9ED8\u8BA4",
      portHint: "\u9ED8\u8BA4 11488",
      apply: "\u5E94\u7528",
      token: "\u8BBF\u95EE Token",
      regen: "\u91CD\u65B0\u751F\u6210",
      tokenCap: "\u91CD\u65B0\u751F\u6210\u540E\u9700\u91CD\u542F\u4F60\u7684 AI \u5BA2\u6237\u7AEF",
      tokenMissing: "\u672A\u627E\u5230 ~/.ae-mcp/auth-token",
      clients: "\u5DF2\u8FDE\u63A5\u5BA2\u6237\u7AEF",
      mcpSessions: "\u6D3B\u52A8 MCP \u4F1A\u8BDD",
      sessionSourcePanel: "\u9762\u677F\u5185\u4F1A\u8BDD",
      sessionSourceExternal: "\u5916\u90E8\u5BA2\u6237\u7AEF",
      sessionId: "session",
      lastActive: "\u6700\u540E\u6D3B\u8DC3",
      blocked: "\u5C4F\u853D",
      mins: (n) => `${n} \u5206\u949F\u524D`,
      hours: (n) => `${n} \u5C0F\u65F6\u524D`,
      language: "\u754C\u9762\u8BED\u8A00",
      logLevel: "\u65E5\u5FD7\u7EA7\u522B",
      exportLog: "\u5BFC\u51FA\u65E5\u5FD7",
      mcp: "MCP \u914D\u7F6E",
      logs: "\u65E5\u5FD7",
      copy: "\u590D\u5236",
      copied: "\u5DF2\u590D\u5236",
      verPanel: "\u9762\u677F",
      verHost: "Host \u811A\u672C",
      pending: "P3 \u63A5\u901A",
      docs: "\u6587\u6863",
      github: "GitHub",
      rerunWizard: "\u91CD\u65B0\u8FD0\u884C\u5411\u5BFC",
      externalLinkFailed: "\u65E0\u6CD5\u6253\u5F00\u94FE\u63A5\uFF0C\u8BF7\u68C0\u67E5\u9ED8\u8BA4\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\u3002"
    },
    en: {
      conn: "Connection",
      externalClients: "External clients",
      externalClientsCap: "Copy the host URL, or use the Node shim for Claude Desktop.",
      mcpShim: "Node shim (optional)",
      mcpHttp: "MCP HTTP",
      panelOpenNote: "The panel must stay open. Clients reconnect after the panel closes or reloads.",
      openDocs: "Open docs",
      sec: "Security",
      gen: "General",
      about: "About",
      port: "Port",
      workDir: "Work directory",
      workDirHint: "Defaults to the AEP folder, or your home folder for unsaved projects or unwritable folders.",
      browseWorkDir: "Browse\u2026",
      resetWorkDir: "Use default",
      portHint: "Default 11488",
      apply: "Apply",
      token: "Access token",
      regen: "Regenerate",
      tokenCap: "Restart your AI client after regenerating.",
      tokenMissing: "~/.ae-mcp/auth-token not found",
      clients: "Connected clients",
      mcpSessions: "Active MCP sessions",
      sessionSourcePanel: "Panel session",
      sessionSourceExternal: "External client",
      sessionId: "session",
      lastActive: "Last active",
      blocked: "Block",
      mins: (n) => `${n} min ago`,
      hours: (n) => `${n} h ago`,
      language: "Language",
      logLevel: "Log level",
      exportLog: "Export log",
      mcp: "MCP config",
      logs: "Logs",
      copy: "Copy",
      copied: "Copied",
      verPanel: "Panel",
      verHost: "Host script",
      pending: "P3",
      docs: "Docs",
      github: "GitHub",
      rerunWizard: "Re-run setup wizard",
      externalLinkFailed: "Could not open the link. Check your default browser and try again."
    }
  };
  function Section({ id, title, children, disabled, caption, expanded, onToggle }) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: "var(--space-2)", opacity: disabled ? 0.45 : 1 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
        "button",
        {
          type: "button",
          "aria-expanded": expanded,
          className: "ds-focusable",
          onClick: () => onToggle && onToggle(id),
          style: { display: "flex", alignItems: "center", gap: 6, width: "100%", background: "none", border: "none", padding: "0 0 2px", cursor: "pointer", borderBottom: "1px solid var(--border-subtle)", textAlign: "left" },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon2, { name: expanded ? "chevron-down" : "chevron-right", size: 12, strokeWidth: 2, color: "var(--text-tertiary)" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { font: "600 11px/1 var(--font-ui)", letterSpacing: "0.04em", color: "var(--text-tertiary)", textTransform: "uppercase" }, children: title })
          ]
        }
      ),
      expanded && caption ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { font: "400 10px/1.35 var(--font-ui)", color: "var(--text-tertiary)" }, children: caption }) : null,
      expanded ? children : null
    ] });
  }
  function ClientRow({ name, lastActive, blocked, onBlock, blockLabel }) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 8, minHeight: 32, padding: "2px 8px", background: "var(--bg-well)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", opacity: blocked ? 0.55 : 1 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { style: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { display: "block", font: "500 12px/1.35 var(--font-ui)", color: "var(--text-primary)", textDecoration: blocked ? "line-through" : "none" }, children: name }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { display: "block", font: "400 10px/1.35 var(--font-ui)", color: "var(--text-tertiary)" }, children: lastActive })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { font: "400 10px/1 var(--font-ui)", color: "var(--text-tertiary)" }, children: blockLabel }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Switch, { checked: blocked, onChange: onBlock })
    ] });
  }
  function McpSessionRow({ session, t, onBlock }) {
    const info = session.clientInfo || {};
    const name = info.version ? `${info.name} \xB7 ${info.version}` : info.name || session.clientName || "-";
    const source = session.source === "panel" ? t.sessionSourcePanel : t.sessionSourceExternal;
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 8, minHeight: 42, padding: "4px 8px", background: "var(--bg-well)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", opacity: session.blocked ? 0.55 : 1 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { style: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { display: "block", font: "500 12px/1.35 var(--font-ui)", color: "var(--text-primary)", textDecoration: session.blocked ? "line-through" : "none" }, children: name }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { style: { display: "block", font: "400 10px/1.35 var(--font-mono)", color: "var(--text-tertiary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: [
          t.sessionId,
          ": ",
          session.sessionId
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { style: { display: "block", font: "400 10px/1.35 var(--font-ui)", color: "var(--text-tertiary)" }, children: [
          source,
          " \xB7 ",
          formatLastSeen(session.lastActivityAt, t)
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Switch, { checked: !!session.blocked, onChange: (value) => onBlock && onBlock(info.name, value) })
    ] });
  }
  function ExternalClientRow({ client, t, configText, copied, onCopy, onOpenExternal, copyDisabled = false }) {
    const isShim = client.kind === "mcp-shim";
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("details", { style: { border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", background: "var(--bg-well)", padding: "7px 8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("summary", { style: { cursor: "pointer", listStyle: "none", display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { style: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { display: "block", font: "500 12px/1.35 var(--font-ui)", color: "var(--text-primary)" }, children: client.name }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "span",
            {
              style: {
                display: "block",
                font: "400 10px/1.35 var(--font-ui)",
                color: "var(--text-tertiary)"
              },
              children: isShim ? t.mcpShim : t.mcpHttp
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          Button,
          {
            variant: "secondary",
            size: "sm",
            icon: "copy",
            disabled: copyDisabled,
            onClick: (e) => {
              e.preventDefault();
              if (!copyDisabled) onCopy();
            },
            children: copied && !copyDisabled ? t.copied : t.copy
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }, children: [
        client.installHint ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { font: "400 10px/1.45 var(--font-ui)", color: "var(--text-secondary)" }, children: client.installHint }) : null,
        client.loginHint ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { font: "400 10px/1.45 var(--font-ui)", color: "var(--text-tertiary)" }, children: client.loginHint }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "pre",
          {
            style: {
              margin: 0,
              maxHeight: 128,
              overflow: "auto",
              padding: 8,
              border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-sm)",
              background: "var(--gray-0)",
              color: "var(--text-secondary)",
              font: "400 10px/1.4 var(--font-mono)",
              whiteSpace: "pre"
            },
            children: configText
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "div",
          {
            style: {
              font: "400 10px/1.45 var(--font-ui)",
              color: "var(--text-tertiary)"
            },
            children: t.panelOpenNote
          }
        ),
        client.networkNote ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { font: "400 10px/1.45 var(--font-ui)", color: "var(--text-tertiary)" }, children: client.networkNote }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "a",
          {
            href: client.docsUrl,
            onClick: (event) => {
              event.preventDefault();
              onOpenExternal(client.docsUrl);
            },
            style: { font: "500 11px/1.35 var(--font-ui)", color: "var(--accent)" },
            children: t.openDocs
          }
        )
      ] })
    ] });
  }
  function VersionRow({ label, value, badge }) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 8, minHeight: 24 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { flex: 1, font: "400 12px/1.35 var(--font-ui)", color: "var(--text-primary)" }, children: label }),
      badge,
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { font: "400 11px/1 var(--font-mono)", color: "var(--text-secondary)" }, children: value })
    ] });
  }
  function maskToken(value) {
    const v = String(value || "").trim();
    if (!v) return "";
    if (v.length <= 10) return "*".repeat(v.length);
    return v.slice(0, 7) + "*".repeat(Math.min(10, v.length - 11)) + v.slice(-4);
  }
  function readTokenValue() {
    try {
      const platform = createPlatformAdapter();
      const tokenPath2 = platform.paths.join([platform.paths.configRoot, "auth-token"]);
      return platform.fs.readFileSync(tokenPath2, "utf8").trim();
    } catch (e) {
      return "";
    }
  }
  function formatLastSeen(ts, t) {
    if (!ts) return t.lastActive + " \xB7 -";
    const mins = Math.max(0, Math.round((Date.now() - ts) / 6e4));
    if (mins < 60) return `${t.lastActive} \xB7 ${t.mins(mins)}`;
    return `${t.lastActive} \xB7 ${t.hours(Math.round(mins / 60))}`;
  }
  function SettingsScreen({
    lang = "zh",
    onLangChange,
    port = 11488,
    onApplyPort,
    workDir = "",
    workDirError = "",
    onApplyWorkDir,
    onBrowseWorkDir,
    onResetWorkDir,
    mcpConfig,
    extensionRoot = "<extension root>",
    mcpReady = true,
    logs = [],
    clients = [],
    mcpSessions = [],
    onBlockClient,
    onBlockMcpClient,
    onRegenToken,
    hostVersion = "-",
    panelUpdate,
    onCheckPanelUpdate,
    onOpenPanelRelease,
    logLevel = "info",
    onLogLevel,
    onExportLogs,
    onRerunWizard
  }) {
    const t = S[lang] || S.zh;
    const [externalLinkError, setExternalLinkError] = import_react19.default.useState("");
    const [draftPort, setDraftPort] = import_react19.default.useState(String(port));
    const [draftWorkDir, setDraftWorkDir] = import_react19.default.useState(workDir);
    const [tokenRaw, setTokenRaw] = import_react19.default.useState("");
    const [copied, setCopied] = import_react19.default.useState("");
    const [sections, setSections] = import_react19.default.useState(() => loadSectionState(window.localStorage));
    const onToggleSection = (id) => setSections((s) => {
      const next = toggleSection(s, id);
      saveSectionState(window.localStorage, next);
      return next;
    });
    import_react19.default.useEffect(() => setDraftPort(String(port)), [port]);
    import_react19.default.useEffect(() => setDraftWorkDir(workDir), [workDir]);
    import_react19.default.useEffect(() => setTokenRaw(readTokenValue()), []);
    const copy = (label, text) => {
      copyText(text).then(() => {
        setCopied(label);
        setTimeout(() => setCopied(""), 1200);
      }).catch(() => {
      });
    };
    const tokenDisplay = tokenRaw ? maskToken(tokenRaw) : t.tokenMissing;
    const regenerate = () => {
      if (!onRegenToken) return;
      const result = onRegenToken();
      if (result && typeof result.then === "function") {
        result.then((token) => setTokenRaw(token || readTokenValue())).catch(() => {
        });
      } else {
        setTokenRaw(result || readTokenValue());
      }
    };
    const handleExternalLink = (url) => {
      setExternalLinkError("");
      return openExternal(url, { onFailure: () => setExternalLinkError(t.externalLinkFailed) });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { flex: 1, minHeight: 0, overflow: "auto", padding: "var(--space-3)", display: "flex", flexDirection: "column", gap: "var(--space-5)" }, children: [
      externalLinkError ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Toast, { type: "error", message: externalLinkError, onClose: () => setExternalLinkError("") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Section, { id: "conn", title: t.conn, expanded: sections.conn, onToggle: onToggleSection, children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Field, { label: t.workDir, caption: workDirError || t.workDirHint, children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", gap: 6 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Input, { mono: true, value: draftWorkDir, onChange: setDraftWorkDir, style: { flex: 1 } }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { variant: "secondary", onClick: () => onApplyWorkDir == null ? void 0 : onApplyWorkDir(draftWorkDir), children: t.apply })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", gap: 6, marginTop: 6 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { variant: "secondary", onClick: onBrowseWorkDir, children: t.browseWorkDir }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { variant: "secondary", onClick: onResetWorkDir, children: t.resetWorkDir })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Field, { label: t.port, hint: t.portHint, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Input, { mono: true, value: draftPort, onChange: setDraftPort, style: { flex: 1 } }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { variant: "secondary", onClick: () => onApplyPort && onApplyPort(draftPort), children: t.apply })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Field, { label: t.token, caption: t.tokenCap, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Input, { mono: true, value: tokenDisplay, style: { flex: 1 }, suffix: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(IconButton, { icon: "copy", title: t.copy, disabled: !tokenRaw, onClick: () => copy("token", tokenRaw), style: { width: 20, height: 20 } }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { variant: "secondary", icon: "rotate-cw", onClick: regenerate, children: t.regen })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Field, { label: t.mcp, caption: copied === "mcp" ? t.copied : null, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("pre", { style: { margin: 0, maxHeight: 160, overflow: "auto", padding: 8, border: "1px solid var(--border-default)", borderRadius: "var(--radius-md)", background: "var(--bg-well)", color: "var(--text-secondary)", font: "400 10px/1.4 var(--font-mono)" }, children: mcpConfig }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { variant: "secondary", icon: "copy", disabled: !mcpReady, onClick: () => copy("mcp", mcpConfig), children: t.copy })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Section, { id: "externalClients", title: t.externalClients, caption: t.externalClientsCap, expanded: sections.externalClients, onToggle: onToggleSection, children: EXTERNAL_CLIENTS.map((externalClient) => {
        const configText = mcpReady ? externalClientConfigText({
          client: externalClient,
          port: Number(draftPort) || port || 11488,
          extensionRoot
        }) : "";
        return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          ExternalClientRow,
          {
            client: externalClient,
            t,
            configText,
            copied: copied === externalClient.id,
            copyDisabled: !mcpReady,
            onCopy: () => copy(externalClient.id, configText),
            onOpenExternal: handleExternalLink
          },
          externalClient.id
        );
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Section, { id: "sec", title: t.sec, expanded: sections.sec, onToggle: onToggleSection, children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { font: "500 11px/1.35 var(--font-ui)", color: "var(--text-secondary)", marginTop: 2 }, children: t.mcpSessions }),
        mcpSessions.map((session) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          McpSessionRow,
          {
            session,
            t,
            onBlock: onBlockMcpClient
          },
          session.sessionId
        )),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { style: { font: "500 11px/1.35 var(--font-ui)", color: "var(--text-secondary)", marginTop: 2 }, children: t.clients }),
        clients.map((client) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          ClientRow,
          {
            name: client.label,
            lastActive: formatLastSeen(client.lastSeen, t),
            blocked: !!client.blocked,
            onBlock: (v) => onBlockClient && onBlockClient(client.label, v),
            blockLabel: t.blocked
          },
          client.label
        ))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Section, { id: "gen", title: t.gen, expanded: sections.gen, onToggle: onToggleSection, children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Field, { label: t.language, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Segmented, { full: true, value: lang, onChange: onLangChange, options: [{ value: "zh", label: "\u4E2D\u6587" }, { value: "en", label: "English" }] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Field, { label: t.logLevel, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Select, { value: logLevel, onChange: onLogLevel, style: { flex: 1 }, options: [
            { value: "error", label: "Error" },
            { value: "info", label: "Info" },
            { value: "debug", label: "Debug" }
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { variant: "secondary", icon: "download", onClick: onExportLogs, children: t.exportLog })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Field, { label: t.logs, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("details", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("summary", { style: { cursor: "pointer", color: "var(--text-secondary)", font: "500 11px/1.35 var(--font-ui)" }, children: t.logs }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("pre", { style: { margin: "6px 0 0", maxHeight: 128, overflow: "auto", padding: 8, border: "1px solid var(--border-default)", borderRadius: "var(--radius-md)", background: "var(--bg-well)", color: "var(--text-tertiary)", font: "400 10px/1.4 var(--font-mono)" }, children: logs.join("\n") })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Section, { id: "about", title: t.about, expanded: sections.about, onToggle: onToggleSection, children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(VersionRow, { label: t.verPanel, value: `v${package_default.version}` }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(PanelUpdateSettings, { update: panelUpdate, lang, onCheck: onCheckPanelUpdate, onOpen: onOpenPanelRelease }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(VersionRow, { label: t.verHost, value: hostVersion, badge: hostVersion === "-" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Badge, { status: "neutral", children: t.pending }) : null }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { style: { display: "flex", gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { variant: "ghost", size: "sm", icon: "book-open", onClick: () => handleExternalLink(docsUrlForLocale(lang)), children: t.docs }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { variant: "ghost", size: "sm", icon: "github", onClick: () => handleExternalLink(REPO_URL), children: t.github }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { flex: 1 } }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Button, { variant: "ghost", size: "sm", icon: "rotate-cw", onClick: onRerunWizard, children: t.rerunWizard })
        ] })
      ] })
    ] });
  }

  // src/screens/ActivityScreen.jsx
  init_cep_runtime_inject();
  var import_react23 = __toESM(require_react(), 1);

  // src/components/shell/EmptyState.jsx
  init_cep_runtime_inject();
  var import_react20 = __toESM(require_react(), 1);
  var import_jsx_runtime18 = __toESM(require_jsx_runtime(), 1);
  function EmptyState({ icon = "inbox", title, caption, action, compact = false, style }) {
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "var(--space-2)",
          padding: compact ? "var(--space-4)" : "var(--space-6) var(--space-4)",
          textAlign: "center",
          ...style
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "span",
            {
              style: {
                width: compact ? 36 : 48,
                height: compact ? 36 : 48,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--bg-well)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "50%"
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon2, { name: icon, size: compact ? 16 : 20, strokeWidth: 1.5, color: "var(--text-tertiary)" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: { font: `var(--weight-medium) var(--text-heading)/var(--leading-tight) var(--font-ui)`, color: "var(--text-secondary)" }, children: title }),
          caption ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: { maxWidth: 240, font: `var(--weight-regular) var(--text-caption)/var(--leading-normal) var(--font-ui)`, color: "var(--text-tertiary)" }, children: caption }) : null,
          action ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { style: { marginTop: "var(--space-1)" }, children: action }) : null
        ]
      }
    );
  }

  // src/components/activity/FilterBar.jsx
  init_cep_runtime_inject();
  var import_react21 = __toESM(require_react(), 1);
  var import_jsx_runtime19 = __toESM(require_jsx_runtime(), 1);
  function FilterBar({
    query = "",
    onQuery,
    searchPlaceholder = "\u641C\u7D22\u64CD\u4F5C\u2026",
    filters = [],
    style
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { style: { display: "flex", gap: "var(--space-15)", padding: "var(--space-2)", borderBottom: "1px solid var(--border-subtle)", ...style }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        Input,
        {
          value: query,
          onChange: onQuery,
          placeholder: searchPlaceholder,
          style: { flex: 1 },
          suffix: null
        }
      ),
      filters.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Select, { full: false, value: f.value, onChange: f.onChange, options: f.options, style: { flex: "none", width: f.width || 96 } }, i))
    ] });
  }

  // src/components/activity/ActivityRow.jsx
  init_cep_runtime_inject();
  var import_react22 = __toESM(require_react(), 1);
  var import_jsx_runtime20 = __toESM(require_jsx_runtime(), 1);
  var RESULT = {
    success: { icon: "check", color: "var(--ok)" },
    error: { icon: "x", color: "var(--error)" },
    denied: { icon: "circle-slash", color: "var(--text-tertiary)" },
    empty: { icon: "triangle-alert", color: "var(--warn)" }
  };
  function ActivityRow({
    time,
    source,
    verb,
    target,
    result = "success",
    resultTitle,
    params,
    undoLabel = "\u64A4\u9500\u5230\u6B64\u524D",
    onUndo,
    expandable = true,
    style
  }) {
    const [expanded, setExpanded] = import_react22.default.useState(false);
    const [hover, setHover] = import_react22.default.useState(false);
    const r = RESULT[result] || RESULT.success;
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: { borderBottom: "1px solid var(--border-subtle)", ...style }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
        "div",
        {
          role: expandable ? "button" : void 0,
          onClick: expandable ? () => setExpanded(!expanded) : void 0,
          onMouseEnter: () => setHover(true),
          onMouseLeave: () => setHover(false),
          style: {
            display: "flex",
            alignItems: "center",
            gap: "var(--space-15)",
            minHeight: "var(--hit-min)",
            padding: "2px var(--space-2)",
            cursor: expandable ? "pointer" : "default",
            background: hover && expandable ? "var(--bg-hover)" : "transparent",
            transition: "background var(--dur-fast) var(--ease-out)"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { title: resultTitle, style: { display: "inline-flex", flex: "none" }, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon2, { name: r.icon, size: 12, strokeWidth: 2.5, color: r.color }) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { flex: "none", font: `var(--weight-regular) var(--text-micro)/1 var(--font-mono)`, color: "var(--text-tertiary)" }, children: time }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Badge, { status: "neutral", style: { flex: "none", maxWidth: 84, overflow: "hidden" }, children: source }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { style: { flex: "none", font: `var(--weight-medium) var(--text-caption)/1 var(--font-ui)`, color: "var(--text-primary)", whiteSpace: "nowrap" }, children: verb }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
              "span",
              {
                style: {
                  flex: 1,
                  minWidth: 0,
                  font: `var(--weight-regular) var(--text-caption)/1 var(--font-ui)`,
                  color: "var(--text-tertiary)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                },
                children: target
              }
            ),
            expandable ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
              Icon2,
              {
                name: "chevron-down",
                size: 11,
                color: "var(--text-tertiary)",
                style: { transform: expanded ? "rotate(180deg)" : "none", transition: "transform var(--dur-base) var(--ease-out)" }
              }
            ) : null
          ]
        }
      ),
      expanded ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { style: { padding: "0 var(--space-2) var(--space-2) 26px", display: "flex", flexDirection: "column", gap: "var(--space-15)" }, children: [
        params != null ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
          "pre",
          {
            style: {
              margin: 0,
              padding: "var(--space-2)",
              background: "var(--gray-0)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-sm)",
              font: `var(--weight-regular) var(--text-micro)/1.6 var(--font-mono)`,
              color: "var(--text-secondary)",
              maxHeight: 120,
              overflow: "auto",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all"
            },
            children: typeof params === "string" ? params : JSON.stringify(params, null, 2)
          }
        ) : null,
        onUndo ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Button, { size: "sm", variant: "secondary", icon: "undo-2", onClick: onUndo, style: { alignSelf: "flex-start" }, children: undoLabel }) : null
      ] }) : null
    ] });
  }

  // src/lib/activityModel.js
  init_cep_runtime_inject();
  function eventTitle(evt, lang) {
    const raw = evt.undoGroup || "";
    const m = /^MCP\s+([^:]+):?\s*(.*)$/.exec(raw);
    if (m) return m[2] ? `${m[1].trim()} \xB7 ${m[2].trim()}` : m[1].trim();
    if (raw) return raw;
    return lang === "zh" ? "\u539F\u59CB\u811A\u672C" : "Raw script";
  }
  function eventOutcome(evt) {
    if (evt.denied === "paused") return "denied-paused";
    if (evt.denied === "blocked") return "denied-blocked";
    if (evt.denied) return "denied";
    if (evt.ok && evt.emptyResult) return "empty";
    return evt.ok ? "ok" : "error";
  }
  function parseToolPayload(result) {
    if (result && Array.isArray(result.content) && result.content[0] && typeof result.content[0].text === "string") {
      try {
        return JSON.parse(result.content[0].text);
      } catch (e) {
        return result;
      }
    }
    return result;
  }
  async function revertToPreviousCheckpoint(mcp, { branchBeforeRevert = true } = {}) {
    if (!mcp || typeof mcp.callTool !== "function") {
      throw new Error("MCP client is unavailable");
    }
    const listResult = await mcp.callTool("ae_checkpoint", { action: "list", limit: 1 });
    const listed = parseToolPayload(listResult);
    if (listResult && listResult.isError || listed && listed.ok === false) {
      throw new Error(listed && listed.error || "Checkpoint list failed");
    }
    const checkpoints = listed && Array.isArray(listed.checkpoints) ? listed.checkpoints : [];
    const checkpoint = checkpoints[0] || null;
    const checkpointId = checkpoint && (checkpoint.id || checkpoint.checkpoint_id);
    if (!checkpointId) {
      throw new Error("No checkpoint available to revert");
    }
    const revertResult = await mcp.callTool("ae_revert", {
      checkpoint_id: checkpointId,
      branch_before_revert: branchBeforeRevert
    });
    const reverted = parseToolPayload(revertResult);
    if (revertResult && revertResult.isError || reverted && reverted.ok === false) {
      throw new Error(reverted && reverted.error || "Checkpoint revert failed");
    }
    return reverted;
  }
  function filterEvents(events, { mode, query }) {
    let out = events;
    if (mode === "failed") out = out.filter((e) => eventOutcome(e) !== "ok");
    const q = (query || "").trim().toLowerCase();
    if (q) {
      out = out.filter((e) => [e.undoGroup, e.client, e.error].some((s) => s && String(s).toLowerCase().includes(q)));
    }
    return out;
  }

  // src/screens/ActivityScreen.jsx
  var import_jsx_runtime21 = __toESM(require_jsx_runtime(), 1);
  var A = {
    zh: {
      search: "\u641C\u7D22\u64CD\u4F5C\u2026",
      allResults: "\u5168\u90E8",
      errF: "\u5931\u8D25",
      empty: "\u6682\u65E0\u6D3B\u52A8",
      emptyCap: "\u6240\u6709\u5BA2\u6237\u7AEF\u5BF9\u5DE5\u7A0B\u7684\u6BCF\u4E00\u6B21\u64CD\u4F5C\u90FD\u4F1A\u8BB0\u5F55\u5728\u8FD9\u91CC\u3002",
      clear: "\u6E05\u7A7A",
      undoCheckpoint: "\u64A4\u9500\u5230\u4E0A\u4E00\u68C0\u67E5\u70B9",
      undoingCheckpoint: "\u64A4\u9500\u4E2D\u2026",
      undoCheckpointTitle: "\u6062\u590D\u6700\u8FD1\u4E00\u6B21\u4FDD\u5B58\u7684 MCP \u68C0\u67E5\u70B9",
      emptyResult: "\u65E0\u8FD4\u56DE\u503C"
    },
    en: {
      search: "Search actions\u2026",
      allResults: "All",
      errF: "Failed",
      empty: "No activity yet",
      emptyCap: "Every operation from every client is logged here.",
      clear: "Clear",
      undoCheckpoint: "Undo to previous checkpoint",
      undoingCheckpoint: "Undoing\u2026",
      undoCheckpointTitle: "Restore the most recent saved MCP checkpoint",
      emptyResult: "No return value"
    }
  };
  function rowResult(evt) {
    const outcome = eventOutcome(evt);
    if (outcome === "ok") return "success";
    if (outcome === "empty") return "empty";
    if (outcome.indexOf("denied") === 0) return "denied";
    return "error";
  }
  function eventDetails(evt) {
    return {
      client: evt.client,
      undoGroup: evt.undoGroup,
      durationMs: evt.durationMs,
      emptyResult: evt.emptyResult,
      error: evt.error
    };
  }
  function ActivityScreen({
    events = [],
    lang = "zh",
    onClear,
    onUndoCheckpoint,
    emptyTitle,
    emptyCaption
  }) {
    const t = A[lang] || A.zh;
    const [q, setQ] = import_react23.default.useState("");
    const [res, setRes] = import_react23.default.useState("all");
    const [undoing, setUndoing] = import_react23.default.useState(false);
    const rows = filterEvents(events, { mode: res, query: q });
    const empty = events.length === 0;
    const undoCheckpoint = async () => {
      if (!onUndoCheckpoint || undoing) return;
      setUndoing(true);
      try {
        await onUndoCheckpoint();
      } finally {
        setUndoing(false);
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { style: { flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }, children: empty ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(EmptyState, { icon: "list", title: emptyTitle || t.empty, caption: emptyCaption || t.emptyCap, style: { flex: 1 } }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_react23.default.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { style: { display: "flex", borderBottom: "1px solid var(--border-subtle)" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
          FilterBar,
          {
            query: q,
            onQuery: setQ,
            searchPlaceholder: t.search,
            style: { flex: 1, borderBottom: 0 },
            filters: [
              {
                value: res,
                onChange: setRes,
                width: 76,
                options: [
                  { value: "all", label: t.allResults },
                  { value: "failed", label: t.errF }
                ]
              }
            ]
          }
        ),
        onClear ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "var(--space-1)", padding: "var(--space-2) var(--space-2) var(--space-2) 0" }, children: [
          onUndoCheckpoint ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Button, { size: "sm", variant: "secondary", icon: "undo-2", onClick: undoCheckpoint, disabled: undoing, title: t.undoCheckpointTitle, children: undoing ? t.undoingCheckpoint : t.undoCheckpoint }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Button, { size: "sm", variant: "ghost", icon: "trash-2", onClick: onClear, title: t.clear, children: t.clear })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { style: { flex: 1, minHeight: 0, overflow: "auto" }, children: rows.length ? rows.map((evt) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
        ActivityRow,
        {
          time: new Date(evt.ts).toLocaleTimeString(),
          source: evt.client,
          verb: eventTitle(evt, lang),
          target: eventOutcome(evt) === "empty" ? t.emptyResult : evt.error || "",
          result: rowResult(evt),
          resultTitle: eventOutcome(evt) === "empty" ? t.emptyResult : void 0,
          params: eventDetails(evt)
        },
        evt.id
      )) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(EmptyState, { icon: "list", title: emptyTitle || t.empty, caption: emptyCaption || t.emptyCap, style: { flex: 1 } }) })
    ] }) });
  }

  // src/screens/WizardScreen.jsx
  init_cep_runtime_inject();
  var import_react25 = __toESM(require_react(), 1);

  // src/components/core/Spinner.jsx
  init_cep_runtime_inject();
  var import_react24 = __toESM(require_react(), 1);
  var import_jsx_runtime22 = __toESM(require_jsx_runtime(), 1);
  function Spinner({ size = 12, style }) {
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
      "span",
      {
        role: "progressbar",
        "aria-label": "loading",
        style: {
          width: size,
          height: size,
          flex: "none",
          display: "inline-block",
          border: "1.5px solid var(--gray-7)",
          borderTopColor: "var(--text-secondary)",
          borderRadius: "50%",
          animation: "ds-spin 0.8s linear infinite",
          ...style
        }
      }
    );
  }

  // src/lib/externalClientPrompt.js
  init_cep_runtime_inject();
  var PROMPTS = {
    zh: ({ url, shimPath }) => `\u8BF7\u4E3A\u6B63\u5728\u63A5\u6536\u5E76\u6267\u884C\u6B64\u63D0\u793A\u8BCD\u7684\u5F53\u524D\u5BA2\u6237\u7AEF\u914D\u7F6E ae-mcp\u3002\u5F53\u524D\u5BA2\u6237\u7AEF\u5C31\u662F\u76EE\u6807\uFF0C\u4E0D\u8981\u9ED8\u8BA4\u9009\u62E9 Claude Code\uFF0C\u4E5F\u4E0D\u8981\u914D\u7F6E\u5176\u5B83\u5BA2\u6237\u7AEF\u3002ae-mcp \u9762\u677F\u5DF2\u7ECF\u5728\u8FD9\u53F0\u673A\u5668\u4E0A\u8FD0\u884C\uFF0CMCP \u670D\u52A1\u5730\u5740\u662F ${url}\u3002

\u64CD\u4F5C\u524D\u5148\u53EA\u8BFB\u68C0\u67E5\u672C\u673A ae-mcp \u6269\u5C55\u3001\u5BF9\u5E94\u5E73\u53F0\u539F\u751F\u63D2\u4EF6\u7684\u6587\u4EF6\u548C\u7248\u672C\uFF0C\u4EE5\u53CA\u5F53\u524D\u5BA2\u6237\u7AEF\u5DF2\u6709\u7684 MCP \u6CE8\u518C\u53CA\u5B9E\u9645\u8FDE\u63A5\u72B6\u6001\uFF1B\u4E0D\u8981\u4EC5\u51ED\u6587\u4EF6\u6216\u914D\u7F6E\u6761\u76EE\u5B58\u5728\u5C31\u8BA4\u5B9A\u53EF\u7528\u3002\u5BF9\u7167\u5B98\u65B9\u6700\u65B0\u7A33\u5B9A\u53D1\u5E03\u7684\u672C\u5E73\u53F0\u53EF\u7528\u8D44\u4EA7\uFF1A\u5BA2\u6237\u7AEF\u5DF2\u6B63\u786E\u6CE8\u518C\u5C31\u4FDD\u7559\u914D\u7F6E\uFF0C\u53EA\u8865\u88C5\u7F3A\u5931\u6216\u635F\u574F\u7684\u6587\u4EF6\uFF1B\u6587\u4EF6\u5B8C\u6574\u4E14\u7248\u672C\u9002\u7528\u5C31\u53EA\u8865\u914D\u7F3A\u5931\u6216\u9519\u8BEF\u7684\u5BA2\u6237\u7AEF\u6CE8\u518C\uFF1B\u4E24\u8005\u90FD\u5DF2\u5C31\u7EEA\u4E14\u4E3A\u6700\u65B0\u7248\u5C31\u76F4\u63A5\u9A8C\u8BC1\uFF0C\u4E0D\u91CD\u590D\u5B89\u88C5\u3002\u53D1\u73B0\u53EF\u7528\u65B0\u7248\u65F6\u5347\u7EA7\u5DF2\u6709\u7EC4\u4EF6\uFF0C\u4FDD\u7559\u7528\u6237\u8BBE\u7F6E\u53CA\u5176\u5B83 MCP \u914D\u7F6E\uFF0C\u4E0D\u964D\u7EA7\uFF1B\u65E0\u6CD5\u786E\u8BA4\u7248\u672C\u6216\u7F3A\u5C11\u672C\u5E73\u53F0\u8D44\u4EA7\u65F6\u8BF4\u660E\u60C5\u51B5\uFF0C\u4E0D\u76F2\u76EE\u8986\u76D6\u3002

\u5148\u786E\u5B9A\u5F53\u524D\u5BA2\u6237\u7AEF\u5B9E\u9645\u652F\u6301\u7684\u914D\u7F6E\u65B9\u5F0F\u4E0E\u4F4D\u7F6E\uFF1B\u53EA\u6709\u786E\u5B9E\u65E0\u6CD5\u8BC6\u522B\u76EE\u6807\u5BA2\u6237\u7AEF\u65F6\u624D\u8BE2\u95EE\u6211\uFF0C\u4E0D\u8981\u9759\u9ED8\u56DE\u9000\u5230 Claude Code\u3002\u9700\u8981\u914D\u7F6E\u65F6\u6309\u5F53\u524D\u5BA2\u6237\u7AEF\u80FD\u529B\u4E8C\u9009\u4E00\uFF1A
- \u652F\u6301 Streamable HTTP\uFF1A\u628A\u4E0A\u9762\u8FD9\u4E2A\u5730\u5740\u52A0\u6210\u540D\u4E3A ae \u7684\u670D\u52A1\u5668\u3002
- \u53EA\u652F\u6301 stdio\uFF1A\u7528\u7CFB\u7EDF Node\uFF0818 \u4EE5\u4E0A\uFF09\u6267\u884C ${shimPath}\uFF0C\u5E76\u8BBE\u7F6E\u73AF\u5883\u53D8\u91CF AE_MCP_HTTP_URL=${url}\uFF1B\u6309\u5F53\u524D\u5BA2\u6237\u7AEF\u683C\u5F0F\u5206\u522B\u586B\u5199 command\u3001args \u548C env\uFF0C\u8DEF\u5F84\u4F5C\u4E3A\u72EC\u7ACB\u53C2\u6570\u3002

\u4FDD\u7559\u5DF2\u6709\u7684\u5176\u5B83 MCP \u914D\u7F6E\uFF1B\u652F\u6301\u4F5C\u7528\u57DF\u65F6\u4F18\u5148\u7528\u6237\u7EA7\u3002\u65E0\u6CD5\u81EA\u52A8\u4FEE\u6539\u65F6\uFF0C\u7ED9\u51FA\u5F53\u524D\u5BA2\u6237\u7AEF\u51C6\u786E\u7684\u624B\u52A8\u6B65\u9AA4\uFF0C\u4E0D\u8981\u6539\u4E3A\u914D\u7F6E\u53E6\u4E00\u4E2A\u5BA2\u6237\u7AEF\u3002\u53EA\u56DE\u663E ae \u6761\u76EE\u7684\u914D\u7F6E\uFF0C\u4E0D\u8981\u8F93\u51FA\u5176\u5B83\u914D\u7F6E\u4E2D\u7684\u5BC6\u94A5\u3002

\u914D\u7F6E\u540E\u6309\u5F53\u524D\u5BA2\u6237\u7AEF\u8981\u6C42\u5237\u65B0\u3001\u91CD\u8FDE\u6216\u65B0\u5EFA\u4F1A\u8BDD\uFF0C\u518D\u8C03\u7528 ae_status \u9A8C\u8BC1\uFF1B\u5982\u679C\u9700\u8981\u6211\u64CD\u4F5C\uFF0C\u8BF4\u660E\u5177\u4F53\u6B65\u9AA4\u53CA\u9A8C\u8BC1\u5C1A\u672A\u5B8C\u6210\u3002ae-mcp \u9762\u677F\u5FC5\u987B\u4FDD\u6301\u6253\u5F00\uFF0C\u5173\u6389\u6216\u91CD\u8F7D\u9762\u677F\u4E4B\u540E\u5BA2\u6237\u7AEF\u9700\u8981\u91CD\u8FDE\u3002`,
    en: ({ url, shimPath }) => `Configure ae-mcp for the current client receiving and executing this prompt. This current client is the target: do not default to Claude Code or configure another client. The ae-mcp panel is already running on this machine and serves MCP at ${url}.

Before making changes, inspect the local ae-mcp extension and platform-native plug-in files and versions, plus this client's existing MCP registration and actual connection, read-only. Existence alone does not prove readiness. Compare with the latest official stable release assets available for this platform: keep a correct client registration and install only missing or damaged files; when files are complete and their versions suitable, only add or repair client registration; when both are ready and current, verify without reinstalling. Upgrade existing components when a newer version is available, preserving user settings and other MCP configuration; do not downgrade. If versions cannot be established or platform assets are unavailable, explain rather than blindly overwrite.

First identify this client's supported configuration method and location. Ask me only if the target client truly cannot be identified; never silently fall back to Claude Code. When configuration is needed, choose by this client's capabilities:
- Streamable HTTP: add that URL as a server named ae.
- stdio only: run ${shimPath} with system Node 18 or newer and set AE_MCP_HTTP_URL=${url}; use this client's command, args, and env format, with the path as a separate argument.

Preserve all other MCP configuration; prefer user scope when supported. If automatic editing is unavailable, give precise manual steps for this client rather than configuring another client. Show only the ae entry, without secrets from other configuration.

Refresh, reconnect, or start a new session as this client requires, then call ae_status to verify. If I must act first, explain the exact steps and that verification is still pending. The ae-mcp panel must stay open; clients need to reconnect after it closes or reloads.`
  };
  function externalClientSetupPrompt({
    lang = "zh",
    port = 11488,
    extensionRoot = "<extension root>"
  } = {}) {
    const url = `http://127.0.0.1:${port}/mcp`;
    const shimPath = String(extensionRoot).replace(/[\\/]+$/, "") + "/host/stdio-shim.js";
    const renderPrompt = PROMPTS[lang] || PROMPTS.zh;
    return renderPrompt({ url, shimPath });
  }

  // src/lib/wizardSteps.js
  init_cep_runtime_inject();
  var HOST_STEPS = ["host"];
  var OPTIONAL_CLIENT_STEPS = ["node"];
  var LOG_TAIL = 4096;
  var ALL_STEPS = [...HOST_STEPS, ...OPTIONAL_CLIENT_STEPS];
  function emptyState() {
    return { status: "idle", version: "", path: "", source: "", logTail: "" };
  }
  function initialStepStates() {
    return ALL_STEPS.reduce((acc, id) => {
      acc[id] = emptyState();
      return acc;
    }, {});
  }
  function appendTail(current, text) {
    return (String(current || "") + String(text || "")).slice(-LOG_TAIL);
  }
  function patchStep(state, id, patch) {
    return {
      ...state,
      [id]: {
        ...state[id] || emptyState(),
        ...patch
      }
    };
  }
  function stepReducer(state, action) {
    if (!action || !action.id) return state;
    const current = state[action.id] || emptyState();
    switch (action.type) {
      case "detect-start":
        return patchStep(state, action.id, { status: "checking" });
      case "detect-result":
        return patchStep(state, action.id, {
          status: action.ok ? "ok" : "missing",
          version: action.ok ? action.version || "" : "",
          logTail: action.detail || current.logTail,
          path: action.ok ? action.path || "" : "",
          source: action.ok ? action.source || "" : ""
        });
      case "run-start":
        return patchStep(state, action.id, { status: "running", logTail: "" });
      case "run-chunk":
        return patchStep(state, action.id, {
          logTail: appendTail(current.logTail, action.text)
        });
      case "run-done":
        return patchStep(state, action.id, {
          status: action.ok ? "checking" : "fail",
          logTail: appendTail(current.logTail, action.output)
        });
      default:
        return state;
    }
  }

  // src/screens/WizardScreen.jsx
  var import_jsx_runtime23 = __toESM(require_jsx_runtime(), 1);
  var W = {
    zh: {
      stepOf: (n) => `\u7B2C ${n} \u6B65 / \u5171 2 \u6B65`,
      back: "\u4E0A\u4E00\u6B65",
      next: "\u4E0B\u4E00\u6B65",
      start: "\u5F00\u59CB\u4F7F\u7528",
      skip: "\u8DF3\u8FC7\u5411\u5BFC",
      t1: "\u68C0\u67E5\u9762\u677F\u5BBF\u4E3B",
      b1: "\u9762\u677F\u5185\u7684 CEP \u5BBF\u4E3B\u76F4\u63A5\u63D0\u4F9B MCP \u4E0E After Effects \u6267\u884C\u80FD\u529B\u3002",
      langLabel: "\u754C\u9762\u8BED\u8A00 \xB7 Language",
      t2: "\u8FDE\u63A5\u5916\u90E8\u5BA2\u6237\u7AEF",
      b2: "\u590D\u5236\u4E0B\u9762\u8FD9\u6BB5\u8BDD\uFF0C\u7C98\u7ED9\u4F60\u6B63\u5728\u4F7F\u7528\u7684 AI \u5BA2\u6237\u7AEF\uFF0C\u8BA9\u5B83\u81EA\u5DF1\u5B8C\u6210\u63A5\u5165\u3002",
      copy: "\u590D\u5236",
      recheck: "\u590D\u68C0",
      install: "\u5B89\u88C5",
      copyLog: "\u590D\u5236\u65E5\u5FD7",
      optionalNode: "\u7CFB\u7EDF Node\uFF08stdio \u5BA2\u6237\u7AEF\u53EF\u9009\uFF09",
      optionalNodeHint: "\u53EA\u6709 Claude Desktop \u8FD9\u7C7B\u53EA\u652F\u6301 stdio \u7684\u5BA2\u6237\u7AEF\u624D\u9700\u8981\u3002",
      pathHint: "\u52A0\u5165\u540E\u53EF\u5728\u4F60\u81EA\u5DF1\u7684\u7EC8\u7AEF\u4F7F\u7528\uFF1B\u9762\u677F\u4F7F\u7528\u5DF2\u68C0\u6D4B\u5230\u7684\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u4E0D\u4F9D\u8D56\u7CFB\u7EDF PATH\u3002",
      addToPath: "\u52A0\u5165\u7CFB\u7EDF PATH\uFF08\u53EF\u9009\uFF0C\u65B9\u4FBF\u4F60\u5728\u81EA\u5DF1\u7684\u7EC8\u7AEF\u91CC\u4F7F\u7528\uFF09",
      panelOpenNote: "\u9762\u677F\u5F00\u7740\u624D\u80FD\u8FDE\u63A5\uFF1B\u5173\u95ED\u6216\u91CD\u8F7D\u9762\u677F\u540E\u5BA2\u6237\u7AEF\u9700\u8981\u91CD\u8FDE\u3002",
      directUrl: "\u6216\u76F4\u63A5\u4F7F\u7528\u8FD9\u4E2A\u5730\u5740"
    },
    en: {
      stepOf: (n) => `Step ${n} of 2`,
      back: "Back",
      next: "Next",
      start: "Start using",
      skip: "Skip setup",
      t1: "Check the panel host",
      b1: "The CEP host serves MCP and After Effects execution directly.",
      langLabel: "\u754C\u9762\u8BED\u8A00 \xB7 Language",
      t2: "Connect an external client",
      b2: "Copy the prompt below and paste it into the AI client you use so it can set up the connection.",
      copy: "Copy",
      recheck: "Re-check",
      install: "Install",
      copyLog: "Copy log",
      optionalNode: "System Node (optional for stdio clients)",
      optionalNodeHint: "Only stdio-only clients such as Claude Desktop need this step.",
      pathHint: "Add it to use this CLI in your own terminal; the panel uses the detected absolute path and does not require PATH.",
      addToPath: "Add to user PATH (optional, for your terminal)",
      panelOpenNote: "The panel must stay open. Clients reconnect after it closes or reloads.",
      directUrl: "Or use this address directly"
    }
  };
  var EMPTY_STEPS = initialStepStates();
  var STEP_LABELS = {
    host: "CEP host /health",
    node: "Node.js 18+"
  };
  function copyText2(text) {
    const clipboard = globalThis.navigator && globalThis.navigator.clipboard;
    if (clipboard && clipboard.writeText) clipboard.writeText(text || "").catch(() => {
    });
  }
  function CodeBlock({ code, copyLabel, onCopy, wrap = false }) {
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
      "div",
      {
        style: {
          position: "relative",
          background: "var(--gray-0)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-md)"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
            "pre",
            {
              style: {
                margin: 0,
                padding: "10px 36px 10px 12px",
                font: "400 11px/1.7 var(--font-mono)",
                color: "var(--text-primary)",
                overflow: "auto",
                maxHeight: wrap ? 260 : 150,
                whiteSpace: wrap ? "pre-wrap" : "pre",
                overflowWrap: wrap ? "anywhere" : "normal"
              },
              children: code
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
            IconButton,
            {
              icon: "copy",
              title: copyLabel,
              variant: "secondary",
              onClick: onCopy,
              style: { position: "absolute", top: 6, right: 6, background: "var(--bg-panel)" }
            }
          )
        ]
      }
    );
  }
  function CheckRow({ label, state, t, onDetect, onInstall, commandPreview: commandPreview2, hint, pathEntry, onAddToPath }) {
    const status = state && state.status ? state.status : "idle";
    const busy = status === "checking" || status === "running";
    const problem = status === "missing" || status === "fail";
    const icon = status === "ok" ? "check" : problem ? "triangle-alert" : "circle";
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
      "div",
      {
        style: {
          display: "flex",
          gap: 8,
          padding: "9px 10px",
          border: "1px solid var(--border-default)",
          borderRadius: "var(--radius-md)",
          background: "var(--bg-panel)"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
            "span",
            {
              style: {
                width: 18,
                height: 18,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                color: status === "ok" ? "var(--ok)" : problem ? "var(--warn)" : "var(--text-tertiary)"
              },
              children: busy ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Spinner, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon2, { name: icon, size: 15, strokeWidth: 2 })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 5 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { style: { font: "500 12px/1.35 var(--font-ui)", color: "var(--text-primary)" }, children: label }),
              status === "ok" && state.version ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { style: { font: "400 10px/1.35 var(--font-mono)", color: "var(--text-tertiary)" }, children: state.version }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { style: { flex: 1 } }),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                IconButton,
                {
                  icon: "rotate-cw",
                  title: t.recheck,
                  variant: "secondary",
                  size: "sm",
                  disabled: busy,
                  onClick: onDetect
                }
              )
            ] }),
            hint ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { font: "400 10px/1.45 var(--font-ui)", color: "var(--text-tertiary)" }, children: hint }) : null,
            problem && state.logTail ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { font: "400 10px/1.45 var(--font-mono)", color: "var(--text-tertiary)" }, children: state.logTail }) : null,
            problem && onInstall && commandPreview2 ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                "code",
                {
                  style: {
                    padding: "6px 8px",
                    background: "var(--gray-0)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-sm)",
                    font: "400 10px/1.55 var(--font-mono)"
                  },
                  children: commandPreview2
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Button, { variant: "secondary", size: "sm", onClick: onInstall, children: t.install })
            ] }) : null,
            pathEntry && onAddToPath ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Button, { variant: "secondary", size: "sm", onClick: onAddToPath, children: t.addToPath }) }) : null
          ] })
        ]
      }
    );
  }
  function WizardScreen({
    step = 1,
    lang = "zh",
    onLangChange,
    extensionRoot = "<extension root>",
    mcpReady = true,
    port = 11488,
    onNext,
    onBack,
    onCopy,
    onDone,
    onSkip,
    stepStates = EMPTY_STEPS,
    onDetect,
    onInstall,
    commandPreviews = {},
    pathOffers = {},
    onAddToPath
  }) {
    const t = W[lang] || W.zh;
    const promptText = mcpReady ? externalClientSetupPrompt({
      lang,
      port,
      extensionRoot
    }) : "";
    const mcpUrl = `http://127.0.0.1:${port}/mcp`;
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
      "div",
      {
        style: {
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          padding: "var(--space-6) var(--space-5) var(--space-5)"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { display: "flex", gap: 5 }, children: [1, 2].map((number) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
              "span",
              {
                style: {
                  width: number === step ? 14 : 5,
                  height: 5,
                  borderRadius: 3,
                  background: number === step ? "var(--gray-11)" : number < step ? "var(--gray-9)" : "var(--gray-6)"
                }
              },
              number
            )) }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { style: { font: "400 10px/1 var(--font-mono)", color: "var(--text-tertiary)" }, children: t.stepOf(step) }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { style: { flex: 1 } }),
            onSkip && step < 2 ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Button, { variant: "ghost", size: "sm", onClick: onSkip, children: t.skip }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
            "div",
            {
              style: {
                flex: 1,
                minHeight: 0,
                overflow: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-3)",
                paddingTop: "var(--space-6)"
              },
              children: [
                step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_react25.default.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { font: "600 20px/1.35 var(--font-ui)" }, children: t.t1 }),
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { font: "400 12px/1.55 var(--font-ui)", color: "var(--text-secondary)" }, children: t.b1 }),
                  HOST_STEPS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                    CheckRow,
                    {
                      label: STEP_LABELS[id],
                      state: stepStates[id] || EMPTY_STEPS[id],
                      t,
                      onDetect: () => onDetect && onDetect(id),
                      hint: pathOffers[id] ? t.pathHint : "",
                      commandPreview: commandPreviews[id] || "",
                      onInstall: () => onInstall && onInstall(id),
                      pathEntry: pathOffers[id],
                      onAddToPath: () => onAddToPath && onAddToPath(id)
                    },
                    id
                  )),
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                      "div",
                      {
                        style: {
                          font: "500 11px/1.35 var(--font-ui)",
                          color: "var(--text-secondary)",
                          marginBottom: 6
                        },
                        children: t.langLabel
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                      Segmented,
                      {
                        full: true,
                        value: lang,
                        onChange: onLangChange,
                        options: [
                          { value: "zh", label: "\u4E2D\u6587" },
                          { value: "en", label: "English" }
                        ]
                      }
                    )
                  ] })
                ] }) : null,
                step === 2 ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_react25.default.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { font: "600 20px/1.35 var(--font-ui)" }, children: t.t2 }),
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { font: "400 12px/1.55 var(--font-ui)", color: "var(--text-secondary)" }, children: t.b2 }),
                  promptText ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_react25.default.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                      CodeBlock,
                      {
                        wrap: true,
                        code: promptText,
                        copyLabel: t.copy,
                        onCopy: () => onCopy ? onCopy(promptText) : copyText2(promptText)
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { font: "400 10px/1.45 var(--font-ui)", color: "var(--text-tertiary)" }, children: t.directUrl }),
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                      CodeBlock,
                      {
                        code: mcpUrl,
                        copyLabel: t.copy,
                        onCopy: () => onCopy ? onCopy(mcpUrl) : copyText2(mcpUrl)
                      }
                    )
                  ] }) : null,
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { style: { font: "400 10px/1.45 var(--font-ui)", color: "var(--text-tertiary)" }, children: t.panelOpenNote }),
                  OPTIONAL_CLIENT_STEPS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                    CheckRow,
                    {
                      label: t.optionalNode,
                      state: stepStates[id] || EMPTY_STEPS[id],
                      t,
                      hint: pathOffers[id] ? `${t.optionalNodeHint} ${t.pathHint}` : t.optionalNodeHint,
                      commandPreview: commandPreviews[id] || "",
                      onDetect: () => onDetect && onDetect(id),
                      onInstall: () => onInstall && onInstall(id),
                      pathEntry: pathOffers[id],
                      onAddToPath: () => onAddToPath && onAddToPath(id)
                    },
                    id
                  ))
                ] }) : null
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { style: { display: "flex", gap: "var(--space-15)", paddingTop: "var(--space-3)" }, children: [
            step > 1 ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Button, { variant: "ghost", size: "lg", onClick: onBack, children: t.back }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { style: { flex: 1 } }),
            step < 2 ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Button, { variant: "primary", size: "lg", onClick: onNext, children: t.next }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Button, { variant: "primary", size: "lg", onClick: onDone, children: t.start })
          ] })
        ]
      }
    );
  }

  // src/screens/ConnectionDrawer.jsx
  init_cep_runtime_inject();
  var import_react28 = __toESM(require_react(), 1);

  // src/components/shell/DiagnosticItem.jsx
  init_cep_runtime_inject();
  var import_react26 = __toESM(require_react(), 1);
  var import_jsx_runtime24 = __toESM(require_jsx_runtime(), 1);
  var GLYPHS = {
    pass: { icon: "check", color: "var(--ok)" },
    fail: { icon: "x", color: "var(--error)" },
    pending: { icon: "circle", color: "var(--text-disabled)" }
  };
  function DiagnosticItem({ label, status = "pending", detail, actionLabel, onAction, style }) {
    const g = GLYPHS[status];
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { style: { padding: "var(--space-1) 0", ...style }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "var(--space-2)", minHeight: 22 }, children: [
        status === "running" ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Spinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Icon2, { name: g.icon, size: 12, strokeWidth: 2.5, color: g.color }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
          "span",
          {
            style: {
              flex: 1,
              minWidth: 0,
              font: `var(--weight-regular) var(--text-body)/var(--leading-tight) var(--font-ui)`,
              color: status === "pending" ? "var(--text-tertiary)" : "var(--text-primary)"
            },
            children: label
          }
        )
      ] }),
      status === "fail" && detail ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "flex-start",
            gap: "var(--space-2)",
            margin: "2px 0 2px 20px",
            padding: "var(--space-15) var(--space-2)",
            background: "var(--error-bg)",
            border: "1px solid var(--error-border)",
            borderRadius: "var(--radius-sm)"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { style: { flex: 1, minWidth: 0, font: `var(--weight-regular) var(--text-caption)/var(--leading-normal) var(--font-ui)`, color: "var(--text-secondary)" }, children: detail }),
            actionLabel ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Button, { size: "sm", variant: "secondary", onClick: onAction, style: { flex: "none" }, children: actionLabel }) : null
          ]
        }
      ) : null
    ] });
  }

  // src/components/shell/Drawer.jsx
  init_cep_runtime_inject();
  var import_react27 = __toESM(require_react(), 1);
  var import_jsx_runtime25 = __toESM(require_jsx_runtime(), 1);
  function Drawer({ open = false, title, onClose, children, closeTitle = "\u5173\u95ED Close", style }) {
    if (!open) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { style: { position: "absolute", inset: 0, zIndex: 30 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        "div",
        {
          onClick: onClose,
          style: { position: "absolute", inset: 0, background: "var(--scrim)", animation: "ds-fade var(--dur-slow) var(--ease-out)" }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
        "div",
        {
          role: "dialog",
          "aria-label": typeof title === "string" ? title : void 0,
          style: {
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            maxHeight: "85%",
            display: "flex",
            flexDirection: "column",
            background: "var(--bg-overlay)",
            borderBottom: "1px solid var(--border-strong)",
            borderRadius: "0 0 var(--radius-lg) var(--radius-lg)",
            boxShadow: "var(--shadow-overlay)",
            animation: "ds-fade-down var(--dur-slow) var(--ease-out)",
            ...style
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-2)",
                  padding: "var(--space-2) var(--space-2) var(--space-2) var(--space-3)",
                  borderBottom: "1px solid var(--border-subtle)"
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { style: { flex: 1, minWidth: 0, font: `var(--weight-semibold) var(--text-heading)/1 var(--font-ui)`, color: "var(--text-primary)" }, children: title }),
                  /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(IconButton, { icon: "x", title: closeTitle, onClick: onClose })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { style: { overflow: "auto", padding: "var(--space-3)" }, children })
          ]
        }
      )
    ] });
  }

  // src/screens/ConnectionDrawer.jsx
  var import_jsx_runtime26 = __toESM(require_jsx_runtime(), 1);
  var D = {
    zh: {
      title: "\u8FDE\u63A5",
      status: "\u72B6\u6001",
      connected: "\u5DF2\u8FDE\u63A5",
      waiting: "\u7B49\u5F85\u5BA2\u6237\u7AEF",
      port: "\u7AEF\u53E3",
      token: "Token",
      ver: "\u7248\u672C",
      recent: "\u6700\u8FD1\u6D3B\u52A8",
      copyConfig: "\u590D\u5236\u914D\u7F6E",
      restart: "\u91CD\u542F\u670D\u52A1",
      retry: "\u91CD\u8BD5\u8FDE\u63A5",
      diagnose: "\u8FD0\u884C\u8BCA\u65AD",
      regen: "\u91CD\u65B0\u751F\u6210 Token",
      rerun: "\u91CD\u65B0\u8FD0\u884C",
      close: "\u5173\u95ED",
      copyReport: "\u590D\u5236\u8BCA\u65AD\u62A5\u544A",
      mismatch: "\u7248\u672C\u4E0D\u4E00\u81F4",
      tokenLocal: "\u672C\u673A\u6587\u4EF6",
      noRecent: "\u6682\u65E0\u5BA2\u6237\u7AEF\u6D3B\u52A8",
      checks: {
        "host-listening": "Host \u76D1\u542C",
        "token-file": "Token \u6587\u4EF6",
        "mcp-session": "MCP \u4F1A\u8BDD",
        "ae-project": "AE \u5DE5\u7A0B",
        "extendscript-ping": "ExtendScript Ping"
      }
    },
    en: {
      title: "Connection",
      status: "Status",
      connected: "Connected",
      waiting: "Waiting for client",
      port: "Port",
      token: "Token",
      ver: "Version",
      recent: "Recent activity",
      copyConfig: "Copy config",
      restart: "Restart service",
      retry: "Retry connection",
      diagnose: "Run diagnostics",
      regen: "Regenerate token",
      rerun: "Run again",
      close: "Close",
      copyReport: "Copy diagnostic report",
      mismatch: "Version mismatch",
      tokenLocal: "Local file",
      noRecent: "No client activity yet",
      checks: {
        "host-listening": "Host listening",
        "token-file": "Token file",
        "mcp-session": "MCP session",
        "ae-project": "AE project",
        "extendscript-ping": "ExtendScript ping"
      }
    }
  };
  function KV({ k, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 8, minHeight: 24 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { style: { width: 72, flex: "none", font: "400 11px/1.35 var(--font-ui)", color: "var(--text-tertiary)" }, children: k }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { style: { flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 6, font: "400 11px/1.35 var(--font-mono)", color: "var(--text-primary)" }, children })
    ] });
  }
  function formatTime(ts) {
    if (!ts) return "-";
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  function callCopy(handler) {
    if (!handler) return;
    const value = handler();
    if (typeof value === "string") copyText(value).catch(() => {
    });
    else if (value && typeof value.then === "function") value.then((text) => {
      if (typeof text === "string") copyText(text).catch(() => {
      });
    }).catch(() => {
    });
  }
  function ConnectionDrawerBody({ lang = "zh", info = {}, panelVersion = package_default.version, statusLabel: statusLabel2, copyReady = true, connecting = false, onCopyConfig, onRestart, onDiagnose }) {
    const t = D[lang] || D.zh;
    const connected = !!info.lastClientSeenAt;
    const hostVersion = info.hostVersion || "-";
    const mismatch = info.hostVersion && info.hostVersion !== panelVersion;
    const recent = info.lastClientSeenAt ? [{ time: formatTime(info.lastClientSeenAt), text: lang === "zh" ? "\u5916\u90E8 MCP \u5BA2\u6237\u7AEF" : "External MCP client" }] : [];
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: "var(--space-2)" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(KV, { k: t.status, children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(StatusDot, { status: connected ? "connected" : "waiting", size: 7 }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { style: { fontFamily: "var(--font-ui)" }, children: statusLabel2 || (connected ? t.connected : t.waiting) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(KV, { k: t.port, children: [
        info.port || "-",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(IconButton, { icon: "copy", title: t.copyConfig, disabled: !copyReady, onClick: () => callCopy(onCopyConfig), style: { width: 20, height: 20 } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(KV, { k: t.token, children: info.tokenLabel || t.tokenLocal }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(KV, { k: t.ver, children: [
        "v",
        panelVersion,
        " \xB7 host ",
        hostVersion,
        mismatch ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Badge, { status: "warn", children: t.mismatch }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { style: { font: "500 11px/1.35 var(--font-ui)", color: "var(--text-secondary)", marginTop: 4 }, children: t.recent }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { style: { background: "var(--bg-well)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", padding: "2px 8px" }, children: (recent.length ? recent : [{ time: "-", text: t.noRecent }]).map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { style: { display: "flex", gap: 8, alignItems: "center", minHeight: 22, font: "400 10px/1.35 var(--font-ui)", color: "var(--text-secondary)" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { style: { fontFamily: "var(--font-mono)", color: "var(--text-tertiary)" }, children: r.time }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { style: { flex: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: r.text })
      ] }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { style: { display: "flex", gap: 6, marginTop: 4, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Button, { variant: "secondary", size: "sm", icon: "copy", disabled: !copyReady, onClick: () => callCopy(onCopyConfig), children: t.copyConfig }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Button, { variant: "secondary", size: "sm", icon: "rotate-cw", disabled: connecting, onClick: onRestart, children: copyReady ? t.restart : t.retry }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Button, { variant: "secondary", size: "sm", icon: "stethoscope", onClick: onDiagnose, children: t.diagnose })
      ] })
    ] });
  }
  function DiagnosticsBody({ lang = "zh", diagnostics = [], onRerun }) {
    const t = D[lang] || D.zh;
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { style: { display: "flex", flexDirection: "column" }, children: [
      diagnostics.map((c) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
        DiagnosticItem,
        {
          label: t.checks[c.id] || c.id,
          status: c.ok ? "pass" : "fail",
          detail: c.ok ? c.detail : [c.detail, c.fixHint && c.fixHint[lang]].filter(Boolean).join(" \xB7 ")
        },
        c.id
      )),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { style: { display: "flex", justifyContent: "flex-end", gap: 6, paddingTop: "var(--space-2)" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Button, { variant: "secondary", size: "sm", icon: "copy", onClick: () => copyText(JSON.stringify(diagnostics, null, 2)).catch(() => {
        }), children: t.copyReport }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Button, { variant: "secondary", size: "sm", icon: "rotate-cw", onClick: onRerun, children: t.rerun })
      ] })
    ] });
  }
  function ConnectionDrawer({ open = false, onClose, info = {}, copyReady = true, connecting = false, onCopyConfig, onRestart, onDiagnose, diagnostics = [], lang = "zh" }) {
    const diagList = Array.isArray(diagnostics) ? diagnostics : [];
    const t = D[lang] || D.zh;
    const panelVersion = info.panelVersion || package_default.version;
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Drawer, { open, title: t.title, onClose, closeTitle: t.close, children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
        ConnectionDrawerBody,
        {
          lang,
          info,
          panelVersion,
          copyReady,
          connecting,
          onCopyConfig,
          onRestart,
          onDiagnose
        }
      ),
      diagList.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { style: { marginTop: "var(--space-3)", paddingTop: "var(--space-2)", borderTop: "1px solid var(--border-subtle)" }, children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DiagnosticsBody, { lang, diagnostics: diagList, onRerun: onDiagnose }) }) : null
    ] });
  }

  // src/screens/ToolsScreen.jsx
  init_cep_runtime_inject();
  var import_react30 = __toESM(require_react(), 1);

  // src/components/forms/Textarea.jsx
  init_cep_runtime_inject();
  var import_react29 = __toESM(require_react(), 1);
  var import_jsx_runtime27 = __toESM(require_jsx_runtime(), 1);
  function Textarea({
    value,
    onChange,
    placeholder,
    mono = false,
    disabled = false,
    error = false,
    rows = 5,
    style
  }) {
    const [focused, setFocused] = import_react29.default.useState(false);
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
      "textarea",
      {
        className: "ds-focusable",
        value,
        placeholder,
        disabled,
        rows,
        onChange: (event) => onChange && onChange(event.target.value),
        onFocus: () => setFocused(true),
        onBlur: () => setFocused(false),
        style: {
          display: "block",
          width: "100%",
          minWidth: 0,
          boxSizing: "border-box",
          resize: "vertical",
          padding: "7px 8px",
          background: "var(--bg-well)",
          color: error ? "var(--error)" : "var(--text-primary)",
          border: `1px solid ${error ? "var(--error-border)" : focused ? "var(--border-strong)" : "var(--border-default)"}`,
          borderRadius: "var(--radius-md)",
          boxShadow: focused ? "0 0 0 1px var(--focus-ring)" : "none",
          outline: "none",
          opacity: disabled ? 0.45 : 1,
          font: `var(--weight-regular) ${mono ? "var(--text-caption)" : "var(--text-body)"}/var(--leading-normal) ${mono ? "var(--font-mono)" : "var(--font-ui)"}`,
          transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
          ...style
        }
      }
    );
  }

  // src/lib/toolLibrary.js
  init_cep_runtime_inject();
  function isObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function tokenFromPlatform(platform) {
    const tokenPath2 = platform.paths.join([platform.paths.configRoot, "auth-token"]);
    return String(platform.fs.readFileSync(tokenPath2, "utf8")).trim();
  }
  async function responseJson(response) {
    if (!response || typeof response.json !== "function") return {};
    try {
      return await response.json();
    } catch {
      return {};
    }
  }
  function parseToolLibraryImport(text) {
    let value;
    try {
      value = JSON.parse(String(text || ""));
    } catch {
      throw new Error("Import JSON is invalid.");
    }
    if (!isObject(value)) throw new Error("Import JSON must be an object.");
    return value;
  }
  function splitToolLibraryItems(payload) {
    const candidates = Array.isArray(payload == null ? void 0 : payload.candidates) ? payload.candidates : [];
    const artifacts = Array.isArray(payload == null ? void 0 : payload.artifacts) ? payload.artifacts : [];
    return {
      candidates: candidates.filter((item) => (item == null ? void 0 : item.status) === "candidate"),
      artifacts: artifacts.filter((item) => ["saved", "pinned", "archived", "deprecated"].includes(item == null ? void 0 : item.status))
    };
  }
  var TOOL_LIBRARY_GROUPS = ["pinned", "saved", "candidate", "archived"];
  function mergeToolLibraryItems(indexedItems, payload) {
    const managed = splitToolLibraryItems(payload);
    const byId = /* @__PURE__ */ new Map();
    for (const item of [...Array.isArray(indexedItems) ? indexedItems : [], ...managed.candidates, ...managed.artifacts]) {
      if (item && item.id) byId.set(item.id, item);
    }
    return [...byId.values()];
  }
  function groupToolLibraryItems(items) {
    const grouped = new Map(TOOL_LIBRARY_GROUPS.map((status) => [status, []]));
    for (const item of Array.isArray(items) ? items : []) {
      const group = (item == null ? void 0 : item.status) === "deprecated" ? "archived" : item == null ? void 0 : item.status;
      if (grouped.has(group)) grouped.get(group).push(item);
    }
    return TOOL_LIBRARY_GROUPS.map((status) => ({ status, items: grouped.get(status) })).filter((group) => group.items.length > 0);
  }
  function filterToolLibraryItems(items, query) {
    const needle = String(query || "").trim().toLowerCase();
    if (!needle) return Array.isArray(items) ? items : [];
    return (Array.isArray(items) ? items : []).filter((item) => [item == null ? void 0 : item.id, item == null ? void 0 : item.name, item == null ? void 0 : item.description, item == null ? void 0 : item.kind, item == null ? void 0 : item.status].filter(Boolean).join(" ").toLowerCase().includes(needle));
  }
  function toolLibraryActions(status) {
    if (status === "candidate") return ["promote", "delete"];
    if (status === "saved") return ["pin", "archive", "export"];
    if (status === "pinned") return ["restore", "archive", "export"];
    if (status === "archived") return ["restore", "delete"];
    return [];
  }
  function executeToolLibraryAction(api, action, id) {
    const methods = {
      promote: "promote",
      pin: "pin",
      archive: "archive",
      restore: "restore",
      delete: "remove",
      export: "exportArtifact"
    };
    const method = methods[action];
    if (!method || !api || typeof api[method] !== "function") {
      throw new Error("Unsupported tool library action.");
    }
    return api[method](id);
  }
  function createToolLibraryApi({ port = 11488, platform, fetchImpl } = {}) {
    const adapter = platform || createPlatformAdapter();
    const fetcher = fetchImpl || globalThis.fetch;
    const hostPort = Number(port) || 11488;
    if (typeof fetcher !== "function") throw new Error("Fetch is unavailable.");
    const request = async (pathname, method = "GET", body) => {
      const token = tokenFromPlatform(adapter);
      if (!token) throw new Error("Host access token is unavailable.");
      const response = await fetcher("http://127.0.0.1:" + hostPort + pathname, {
        method,
        headers: {
          "content-type": "application/json",
          "x-ae-mcp-token": token,
          "x-ae-mcp-client": "panel-tool-library/internal"
        },
        ...body === void 0 ? {} : { body: JSON.stringify(body) }
      });
      const payload = await responseJson(response);
      if (!response || response.ok === false || payload.ok === false) {
        const error = new Error(payload.error || "Tool library request failed.");
        error.existingId = payload.existingId || null;
        throw error;
      }
      return payload;
    };
    return {
      list: () => request("/tool-library"),
      promote: (id) => request("/tool-library/promote", "POST", { id }),
      pin: (id) => request("/tool-library/pin", "POST", { id }),
      archive: (id) => request("/tool-library/archive", "POST", { id }),
      restore: (id) => request("/tool-library/restore", "POST", { id }),
      remove: (id) => request("/tool-library/" + encodeURIComponent(id), "DELETE"),
      clearCandidates: () => request("/tool-library/clear-candidates", "POST", {}),
      exportArtifact: (id) => request("/tool-library/export", "POST", { id }),
      importArtifact: (wire) => request("/tool-library/import", "POST", { wire })
    };
  }

  // src/screens/ToolsScreen.jsx
  var import_jsx_runtime28 = __toESM(require_jsx_runtime(), 1);
  var TEXT = {
    zh: {
      title: "\u5DE5\u5177\u5E93",
      tools: "\u5DE5\u5177",
      skills: "\u6280\u80FD",
      searchTools: "\u641C\u7D22\u5DE5\u5177\u2026",
      searchSkills: "\u7B5B\u9009\u6280\u80FD\u2026",
      empty: "\u6CA1\u6709\u5339\u914D\u9879",
      select: "\u9009\u62E9\u4E00\u4E2A\u6761\u76EE",
      selectCap: "\u5148\u4ECE\u5DE6\u4FA7\u9009\u62E9\uFF0C\u518D\u67E5\u770B\u8BE6\u60C5\u6216\u8FD0\u884C\u3002",
      args: "\u53C2\u6570\uFF08JSON\uFF09",
      argsTab: "\u53C2\u6570",
      cancel: "\u53D6\u6D88",
      run: "\u8FD0\u884C",
      render: "\u6E32\u67D3\u5E76\u590D\u5236",
      result: "\u7ED3\u679C",
      refresh: "\u5237\u65B0",
      content: "\u5185\u5BB9",
      invalidArgs: "\u53C2\u6570\u5FC5\u987B\u662F JSON \u5BF9\u8C61\u3002",
      signed: "\u5DF2\u9A8C\u8BC1",
      user: "\u7528\u6237\u5DE5\u5177",
      prompt: "\u63D0\u793A\u6280\u80FD",
      import: "\u5BFC\u5165",
      importHint: "\u7C98\u8D34\u5BFC\u51FA\u7684 JSON\uFF0C\u6216\u9009\u62E9\u672C\u5730 .json \u6587\u4EF6\u3002",
      selectFile: "\u9009\u62E9 .json \u6587\u4EF6",
      importJson: "\u5BFC\u5165 JSON",
      clearCandidates: "\u6E05\u7A7A\u5019\u9009",
      candidates: "\u5019\u9009",
      saved: "\u5DF2\u4FDD\u5B58",
      pinned: "\u5DF2\u7F6E\u9876",
      archived: "\u5DF2\u5F52\u6863",
      deprecated: "\u5DF2\u5F52\u6863\uFF08\u5F03\u7528\uFF09",
      candidate: "\u5019\u9009",
      status: "\u72B6\u6001",
      promote: "\u6C89\u6DC0",
      pin: "\u7F6E\u9876",
      unpin: "\u53D6\u6D88\u7F6E\u9876",
      archive: "\u5F52\u6863",
      restore: "\u6062\u590D\u4E3A\u5DF2\u4FDD\u5B58",
      delete: "\u5220\u9664",
      export: "\u5BFC\u51FA",
      exportPath: "\u5BFC\u51FA\u6587\u4EF6",
      copyPath: "\u590D\u5236\u8DEF\u5F84",
      copied: "\u8DEF\u5F84\u5DF2\u590D\u5236",
      imported: "\u5BFC\u5165\u6210\u529F",
      cleared: (count) => `\u5DF2\u6E05\u7A7A ${count} \u4E2A\u5019\u9009\u5DE5\u4EF6`,
      completed: (action) => `${action}\u6210\u529F`,
      duplicate: (id) => `\u76F8\u540C\u5185\u5BB9\u5DF2\u5B58\u5728\uFF1A${id}`
    },
    en: {
      title: "Tool Library",
      tools: "Tools",
      skills: "Skills",
      searchTools: "Search tools\u2026",
      searchSkills: "Filter skills\u2026",
      empty: "No matching items",
      select: "Select an item",
      selectCap: "Choose an item on the left to inspect or run it.",
      args: "Arguments (JSON)",
      argsTab: "Args",
      cancel: "Cancel",
      run: "Run",
      render: "Render & copy",
      result: "Result",
      refresh: "Refresh",
      content: "Content",
      invalidArgs: "Arguments must be a JSON object.",
      signed: "Verified",
      user: "User tool",
      prompt: "Prompt skill",
      import: "Import",
      importHint: "Paste exported JSON or select a local .json file.",
      selectFile: "Choose .json file",
      importJson: "Import JSON",
      clearCandidates: "Clear candidates",
      candidates: "Candidates",
      saved: "Saved",
      pinned: "Pinned",
      archived: "Archived",
      deprecated: "Archived (deprecated)",
      candidate: "Candidate",
      status: "Status",
      promote: "Promote",
      pin: "Pin",
      unpin: "Unpin",
      archive: "Archive",
      restore: "Restore saved",
      delete: "Delete",
      export: "Export",
      exportPath: "Exported file",
      copyPath: "Copy path",
      copied: "Path copied",
      imported: "Import complete",
      cleared: (count) => `Cleared ${count} candidate artifacts`,
      completed: (action) => `${action} complete`,
      duplicate: (id) => `Identical content already exists: ${id}`
    }
  };
  var STATUS_BADGE = {
    pinned: "accent",
    saved: "ok",
    candidate: "warn",
    archived: "neutral",
    deprecated: "neutral"
  };
  function objectArgs(text) {
    const value = JSON.parse(text || "{}");
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new TypeError("object required");
    }
    return value;
  }
  function defaultArgs(schema) {
    const result = {};
    const properties = schema && schema.properties && typeof schema.properties === "object" ? schema.properties : {};
    for (const [name, definition] of Object.entries(properties)) {
      if (definition && definition.default !== void 0) result[name] = definition.default;
    }
    return result;
  }
  function itemId(mode, item) {
    return mode === "skills" ? "skill:" + item.name : item.id;
  }
  function statusLabel(t, status) {
    return t[status] || status;
  }
  function statusBadgeStatus(status) {
    return STATUS_BADGE[status] || "neutral";
  }
  function ItemRow({ mode, item, selected, onSelect, t }) {
    const id = itemId(mode, item);
    const status = mode === "tools" ? item.status : "";
    const archived = status === "archived" || status === "deprecated";
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
      "button",
      {
        type: "button",
        className: "ds-focusable",
        onClick: () => onSelect(item),
        style: {
          width: "100%",
          minHeight: 48,
          padding: "7px 9px",
          textAlign: "left",
          background: selected ? "var(--bg-selected)" : "transparent",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-md)",
          color: "var(--text-primary)",
          cursor: "pointer",
          opacity: archived ? 0.65 : 1
        },
        "data-item-id": id,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("span", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "span",
              {
                style: {
                  flex: 1,
                  minWidth: 0,
                  font: "500 12px/1.35 var(--font-ui)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap"
                },
                children: item.name || item.id
              }
            ),
            status ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Badge, { status: statusBadgeStatus(status), children: statusLabel(t, status) }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            "span",
            {
              style: {
                display: "block",
                marginTop: 2,
                font: "400 10px/1.35 var(--font-ui)",
                color: "var(--text-tertiary)",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap"
              },
              children: item.description || item.kind || ""
            }
          )
        ]
      }
    );
  }
  function LibraryActionButtons({ artifact, t, onAction, disabled }) {
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "tools-library-actions", children: toolLibraryActions(artifact.status).map((action) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
      Button,
      {
        variant: action === "delete" ? "danger" : "secondary",
        size: "sm",
        disabled,
        onClick: () => onAction(action),
        children: action === "restore" && artifact.status === "pinned" ? t.unpin : t[action]
      },
      action
    )) });
  }
  function Feedback({ feedback, t, onCopy }) {
    if (!feedback) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
      "div",
      {
        role: feedback.type === "error" ? "alert" : "status",
        className: "tools-feedback",
        style: { color: feedback.type === "error" ? "var(--error)" : "var(--text-secondary)" },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: feedback.message }),
          feedback.path ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Button, { size: "sm", variant: "ghost", onClick: onCopy, children: t.copyPath }) : null
        ]
      }
    );
  }
  function ToolsScreen({ api, lang = "zh", port = 11488 }) {
    const t = TEXT[lang] || TEXT.zh;
    const [mode, setMode] = import_react30.default.useState("tools");
    const [query, setQuery] = import_react30.default.useState("");
    const [items, setItems] = import_react30.default.useState([]);
    const [libraryRows, setLibraryRows] = import_react30.default.useState({ candidates: [], artifacts: [] });
    const [selectedId, setSelectedId] = import_react30.default.useState("");
    const [detail, setDetail] = import_react30.default.useState(null);
    const [argsText, setArgsText] = import_react30.default.useState("{}");
    const [result, setResult] = import_react30.default.useState(null);
    const [busy, setBusy] = import_react30.default.useState(false);
    const [error, setError] = import_react30.default.useState("");
    const [feedback, setFeedback] = import_react30.default.useState(null);
    const [showImport, setShowImport] = import_react30.default.useState(false);
    const [importText, setImportText] = import_react30.default.useState("");
    const [pane, setPane] = import_react30.default.useState("content");
    const loadSequence = import_react30.default.useRef(0);
    const selectSequence = import_react30.default.useRef(0);
    const fileInputRef = import_react30.default.useRef(null);
    const requestLibrary = import_react30.default.useCallback(async (operation) => {
      const libraryApi = createToolLibraryApi({ port });
      return operation(libraryApi);
    }, [port]);
    const load = import_react30.default.useCallback(async () => {
      if (!api) return;
      const sequence = loadSequence.current + 1;
      loadSequence.current = sequence;
      setError("");
      try {
        if (mode === "skills") {
          const payload2 = await api.listSkills({ includeTemplates: true });
          const needle = query.trim().toLowerCase();
          const skills = (payload2.skills || []).filter((skill) => {
            const text = [skill.name, skill.description].join(" ").toLowerCase();
            return !needle || text.includes(needle);
          });
          if (sequence === loadSequence.current) setItems(skills);
          return;
        }
        const toolPromise = query.trim() ? api.search({ query, limit: 100 }) : api.index({ limit: 100 });
        const [toolResult, libraryResult] = await Promise.allSettled([
          toolPromise,
          requestLibrary((libraryApi) => libraryApi.list())
        ]);
        if (sequence !== loadSequence.current) return;
        if (toolResult.status === "rejected") throw toolResult.reason;
        const payload = toolResult.value || {};
        const management = libraryResult.status === "fulfilled" ? splitToolLibraryItems(libraryResult.value) : { candidates: [], artifacts: [] };
        setLibraryRows(management);
        setItems(filterToolLibraryItems(
          mergeToolLibraryItems(payload.artifacts || [], libraryResult.status === "fulfilled" ? libraryResult.value : {}),
          query
        ));
        if (libraryResult.status === "rejected") {
          setFeedback({
            type: "error",
            message: libraryResult.reason && libraryResult.reason.message || String(libraryResult.reason)
          });
        }
      } catch (cause) {
        if (sequence === loadSequence.current) setError(cause.message || String(cause));
      }
    }, [api, mode, query, requestLibrary]);
    import_react30.default.useEffect(() => {
      const timer = setTimeout(load, 120);
      return () => clearTimeout(timer);
    }, [load]);
    import_react30.default.useEffect(() => {
      if (result || error) setPane("result");
    }, [result, error]);
    const changeMode = (next) => {
      setMode(next);
      setSelectedId("");
      setDetail(null);
      setResult(null);
      setArgsText("{}");
    };
    const select = async (item) => {
      const id = itemId(mode, item);
      const sequence = selectSequence.current + 1;
      selectSequence.current = sequence;
      setSelectedId(id);
      setResult(null);
      setError("");
      setPane("content");
      try {
        const value = mode === "skills" ? item : (await api.inspect(item.id)).artifact;
        if (sequence !== selectSequence.current) return;
        setDetail({ mode, value });
        const schema = mode === "skills" ? value.args_schema : value.argsSchema;
        setArgsText(JSON.stringify(defaultArgs(schema), null, 2));
      } catch (cause) {
        if (sequence === selectSequence.current) setError(cause.message || String(cause));
      }
    };
    const invoke = async (action) => {
      if (!detail || busy) return;
      setBusy(true);
      setError("");
      try {
        const args = objectArgs(argsText);
        const value = detail.value;
        let output;
        if (detail.mode === "skills") {
          output = action === "render" ? await api.renderSkill(value.name, args) : await api.executeSkill(value.name, args);
        } else {
          output = await api.executeTool(value.id, args);
        }
        if (action === "render") await copyText(output.rendered || "");
        setResult(output);
      } catch (cause) {
        setError(cause instanceof SyntaxError ? t.invalidArgs : cause.message || String(cause));
      } finally {
        setPane("result");
        setBusy(false);
      }
    };
    const runLibraryAction = async (action) => {
      const artifact = detail && detail.mode === "tools" ? detail.value : null;
      if (!artifact || busy) return;
      setBusy(true);
      setError("");
      try {
        const response = await requestLibrary((libraryApi) => executeToolLibraryAction(libraryApi, action, artifact.id));
        if (action === "export") {
          setFeedback({ type: "success", message: t.exportPath + ": " + response.path, path: response.path });
        } else {
          if (action === "delete") {
            setSelectedId("");
            setDetail(null);
            setResult(null);
          } else if (response.artifact) {
            setDetail({ mode: "tools", value: response.artifact });
          }
          await load();
          setFeedback({ type: "success", message: t.completed(t[action]) });
        }
      } catch (cause) {
        setFeedback({
          type: "error",
          message: cause.existingId ? t.duplicate(cause.existingId) : cause.message || String(cause)
        });
      } finally {
        setBusy(false);
      }
    };
    const clearCandidates = async () => {
      if (busy || !libraryRows.candidates.length) return;
      setBusy(true);
      setError("");
      try {
        const result2 = await requestLibrary((libraryApi) => libraryApi.clearCandidates());
        if (detail && detail.mode === "tools" && detail.value.status === "candidate") {
          setSelectedId("");
          setDetail(null);
        }
        await load();
        setFeedback({ type: "success", message: t.cleared(result2.count || 0) });
      } catch (cause) {
        setFeedback({ type: "error", message: cause.message || String(cause) });
      } finally {
        setBusy(false);
      }
    };
    const importArtifact = async () => {
      setBusy(true);
      setError("");
      try {
        const wire = parseToolLibraryImport(importText);
        await requestLibrary((libraryApi) => libraryApi.importArtifact(wire));
        setImportText("");
        await load();
        setFeedback({ type: "success", message: t.imported });
      } catch (cause) {
        setFeedback({
          type: "error",
          message: cause.existingId ? t.duplicate(cause.existingId) : cause.message || String(cause)
        });
      } finally {
        setBusy(false);
      }
    };
    const chooseFile = async (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        parseToolLibraryImport(text);
        setImportText(text);
        setFeedback(null);
      } catch (cause) {
        setFeedback({ type: "error", message: cause.message || String(cause) });
      } finally {
        event.target.value = "";
      }
    };
    const selected = detail && detail.value;
    const selectedContent = selected && (detail.mode === "skills" ? selected.template : selected.content);
    const canExecuteSkill = detail && detail.mode === "skills" && selected.template_type === "jsx";
    const canExecuteTool = detail && detail.mode === "tools" && !["candidate", "archived", "deprecated"].includes(selected.status);
    const groups = mode === "tools" ? groupToolLibraryItems(items) : [];
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "tools-screen", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("header", { className: "tools-header", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "tools-header__title", title: t.title, children: t.title }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "tools-header__actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Button, { size: "sm", variant: "ghost", onClick: load, disabled: busy, children: t.refresh }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Button, { size: "sm", variant: "ghost", onClick: () => setShowImport(!showImport), disabled: busy, children: t.import }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Button, { size: "sm", variant: "danger", onClick: clearCandidates, disabled: busy || !libraryRows.candidates.length, children: t.clearCandidates })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "tools-filters", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
          Segmented,
          {
            value: mode,
            onChange: changeMode,
            options: [
              { value: "tools", label: t.tools },
              { value: "skills", label: t.skills }
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
          Input,
          {
            value: query,
            onChange: setQuery,
            placeholder: mode === "skills" ? t.searchSkills : t.searchTools
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
        Feedback,
        {
          feedback,
          t,
          onCopy: () => copyText(feedback.path).then(
            () => setFeedback({ type: "success", message: t.copied }),
            (cause) => setFeedback({ type: "error", message: cause.message || String(cause) })
          )
        }
      ),
      error && !selected ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "tools-error", role: "alert", children: error }) : null,
      showImport ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "tools-import-view", "aria-label": t.import, children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "tools-text-area", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { children: t.importHint }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("label", { children: [
            t.importJson,
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Textarea, { mono: true, value: importText, onChange: setImportText, rows: 4 })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "tools-import__actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("input", { ref: fileInputRef, type: "file", accept: "application/json,.json", onChange: chooseFile, style: { display: "none" } }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Button, { size: "sm", disabled: busy, onClick: () => fileInputRef.current && fileInputRef.current.click(), children: t.selectFile }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Button, { size: "sm", disabled: busy || !importText.trim(), onClick: importArtifact, children: t.importJson }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Button, { size: "sm", disabled: busy, onClick: () => setShowImport(false), children: t.cancel })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_react30.default.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
          "select",
          {
            className: "tools-selector ds-focusable",
            "aria-label": t.select,
            value: selectedId,
            onChange: (event) => {
              const item = items.find((entry) => itemId(mode, entry) === event.target.value);
              if (item) select(item);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("option", { value: "", disabled: true, children: t.select }),
              selectedId && !items.some((item) => itemId(mode, item) === selectedId) ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("option", { value: selectedId, children: (selected == null ? void 0 : selected.name) || selectedId }) : null,
              items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("option", { value: itemId(mode, item), children: [
                mode === "tools" ? statusLabel(t, item.status) + " \xB7 " : "",
                item.name || item.id
              ] }, itemId(mode, item)))
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "tools-split", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("section", { className: "tools-list", "aria-label": mode === "skills" ? t.skills : t.tools, children: mode === "tools" && groups.length ? groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_react30.default.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { style: { margin: "4px 2px 2px", color: "var(--text-tertiary)", font: "600 10px/1.35 var(--font-ui)", textTransform: "uppercase" }, children: statusLabel(t, group.status) }),
            group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              ItemRow,
              {
                mode,
                item,
                selected: itemId(mode, item) === selectedId,
                onSelect: select,
                t
              },
              itemId(mode, item)
            ))
          ] }, group.status)) : mode === "skills" && items.length ? items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            ItemRow,
            {
              mode,
              item,
              selected: itemId(mode, item) === selectedId,
              onSelect: select,
              t
            },
            itemId(mode, item)
          )) : /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(EmptyState, { icon: "box", title: t.empty, compact: true }) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("section", { className: "tools-detail", children: !selected ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(EmptyState, { icon: "box", title: t.select, caption: t.selectCap }) : /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_react30.default.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "tools-detail__heading", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { title: selected.name, children: selected.name }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Badge, { status: detail.mode === "tools" ? statusBadgeStatus(selected.status) : selected.verified ? "ok" : "neutral", children: detail.mode === "tools" ? statusLabel(t, selected.status) : selected.verified ? t.signed : t.prompt })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "tools-detail__tabs", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Segmented, { value: pane, onChange: setPane, options: [
              { value: "content", label: t.content },
              { value: "args", label: t.argsTab },
              { value: "result", label: t.result }
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("section", { className: "tools-text-area", "aria-label": t[pane], children: pane === "content" ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_react30.default.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h3", { children: selected.name }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { children: selected.description }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("pre", { className: "tools-content", children: selectedContent || "\u2014" })
            ] }) : pane === "args" ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("label", { className: "tools-args", children: [
              t.args,
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                Textarea,
                {
                  mono: true,
                  value: argsText,
                  onChange: setArgsText,
                  rows: 4,
                  style: { flex: 1, minHeight: 0, resize: "none" },
                  disabled: detail.mode === "tools" && !canExecuteTool
                }
              )
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_react30.default.Fragment, { children: [
              error ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "tools-result-error", role: "alert", children: error }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("pre", { className: "tools-content", children: result ? JSON.stringify(result, null, 2) : "\u2014" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("footer", { className: "tools-detail__actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "tools-runner__actions", children: [
                detail.mode === "skills" ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Button, { size: "sm", variant: "secondary", onClick: () => invoke("render"), disabled: busy, children: t.render }) : null,
                canExecuteTool || canExecuteSkill ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Button, { size: "sm", variant: "primary", onClick: () => invoke("execute"), disabled: busy, children: t.run }) : null
              ] }),
              detail.mode === "tools" ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(LibraryActionButtons, { artifact: selected, t, onAction: runLibraryAction, disabled: busy }) : null
            ] })
          ] }) })
        ] })
      ] })
    ] });
  }

  // src/components/tools/ToolApprovalDialog.jsx
  init_cep_runtime_inject();
  var import_react31 = __toESM(require_react(), 1);
  var import_jsx_runtime29 = __toESM(require_jsx_runtime(), 1);
  var L = {
    zh: {
      title: "\u6279\u51C6\u5DE5\u5177\u6267\u884C\uFF1F",
      once: "\u4EC5\u672C\u6B21\u5141\u8BB8",
      session: "\u672C\u4F1A\u8BDD\u5141\u8BB8",
      deny: "\u62D2\u7EDD",
      artifact: "\u5DE5\u5177",
      operation: "\u64CD\u4F5C",
      risk: "\u98CE\u9669",
      args: "\u53C2\u6570",
      target: "\u76EE\u6807"
    },
    en: {
      title: "Approve tool execution?",
      once: "Allow once",
      session: "Allow for session",
      deny: "Deny",
      artifact: "Artifact",
      operation: "Operation",
      risk: "Risk",
      args: "Arguments",
      target: "Target"
    }
  };
  function ToolApprovalDialog({ record, lang = "zh", onResolve }) {
    if (!record) return null;
    const t = L[lang] || L.zh;
    const plan = record.plan || {};
    const resolve = (decision) => onResolve && onResolve({ id: record.id, decision });
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "tools-modal", role: "presentation", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "tools-modal__scrim", onClick: () => resolve("deny") }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "tools-approval", role: "alertdialog", "aria-label": t.title, children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "tools-approval__heading", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: t.title }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Badge, { status: plan.risk === "destructive" || plan.risk === "external" ? "error" : "warn", children: plan.risk })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("dl", { className: "tools-kv", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dt", { children: t.artifact }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dd", { children: plan.artifactId || "-" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dt", { children: t.operation }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dd", { children: plan.operation || "-" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dt", { children: t.risk }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dd", { children: plan.risk || "-" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dt", { children: t.args }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("pre", { children: JSON.stringify(plan.normalizedArgs || {}, null, 2) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dt", { children: t.target }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("pre", { children: JSON.stringify(plan.target || {}, null, 2) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "tools-approval__actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Button, { variant: "ghost", onClick: () => resolve("deny"), children: t.deny }),
          record.policy && record.policy.allowSession ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Button, { variant: "secondary", onClick: () => resolve("session"), children: t.session }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Button, { variant: "primary", onClick: () => resolve("once"), children: t.once })
        ] })
      ] })
    ] });
  }

  // src/components/tools/QuestionFormDialog.jsx
  init_cep_runtime_inject();
  var import_react33 = __toESM(require_react(), 1);

  // src/components/chat/QuestionCard.jsx
  init_cep_runtime_inject();
  var import_react32 = __toESM(require_react(), 1);

  // src/lib/questionForm.js
  init_cep_runtime_inject();
  function asText(value) {
    return typeof value === "string" ? value : "";
  }
  function normalizedOptions(options) {
    if (!Array.isArray(options)) return [];
    return options.map((option) => {
      if (typeof option === "string") return { label: option, description: "" };
      if (!option || typeof option !== "object") return null;
      const label = asText(option.label) || asText(option.value);
      if (!label) return null;
      return { label, description: asText(option.description) };
    }).filter(Boolean);
  }
  function fieldQuestion(name, prop, required, index) {
    const schema = prop && typeof prop === "object" ? prop : {};
    const prompt = asText(schema.title) || asText(schema.description) || name;
    const base = {
      id: `q${index}`,
      key: name,
      prompt,
      header: "",
      multiSelect: false,
      allowCustom: false,
      required
    };
    if (Array.isArray(schema.enum)) {
      const options = normalizedOptions(schema.enum.map((value) => ({ label: value })));
      if (!options.length || options.length !== schema.enum.length) return null;
      return { ...base, options };
    }
    if (schema.type === "array") {
      const itemEnum = schema.items && Array.isArray(schema.items.enum) ? schema.items.enum : null;
      if (!itemEnum) return null;
      const options = normalizedOptions(itemEnum.map((value) => ({ label: value })));
      if (!options.length || options.length !== itemEnum.length) return null;
      return { ...base, options, multiSelect: true };
    }
    if (schema.type === "string" || schema.type === void 0) {
      return { ...base, options: [] };
    }
    return null;
  }
  function questionsFromElicitationSchema(message, requestedSchema) {
    const schema = requestedSchema && typeof requestedSchema === "object" ? requestedSchema : {};
    const props = schema.properties && typeof schema.properties === "object" ? schema.properties : {};
    const required = new Set(Array.isArray(schema.required) ? schema.required : []);
    const names = Object.keys(props);
    if (!names.length) {
      return { ok: false, reason: "empty-schema" };
    }
    const questions = [];
    for (let index = 0; index < names.length; index += 1) {
      const name = names[index];
      const question = fieldQuestion(name, props[name], required.has(name), index);
      if (!question) {
        return { ok: false, reason: `unsupported-field:${name}` };
      }
      questions.push(question);
    }
    if (questions.length === 1 && !questions[0].prompt) {
      questions[0].prompt = asText(message);
    }
    return { ok: true, questions };
  }
  function valueForQuestion(question, values) {
    const raw = values && typeof values === "object" ? values[question.id] : void 0;
    if (question.multiSelect) {
      const list = Array.isArray(raw) ? raw : typeof raw === "string" && raw ? [raw] : [];
      return list.map((item) => asText(item).trim()).filter(Boolean);
    }
    return asText(Array.isArray(raw) ? raw[0] : raw).trim();
  }
  function validateQuestionAnswers(questions, values) {
    const errors = {};
    for (const question of questions) {
      const value = valueForQuestion(question, values);
      const empty = question.multiSelect ? value.length === 0 : value === "";
      if (question.required && empty) {
        errors[question.id] = "required";
        continue;
      }
      if (empty || !question.options.length || question.allowCustom) continue;
      const labels = new Set(question.options.map((option) => option.label));
      const chosen = question.multiSelect ? value : [value];
      if (chosen.some((item) => !labels.has(item))) {
        errors[question.id] = "invalid-option";
      }
    }
    return { ok: Object.keys(errors).length === 0, errors };
  }
  function contentForElicitation(questions, values) {
    const content = {};
    for (const question of questions) {
      const value = valueForQuestion(question, values);
      const empty = question.multiSelect ? value.length === 0 : value === "";
      if (empty && !question.required) continue;
      content[question.key] = value;
    }
    return content;
  }

  // src/components/chat/QuestionCard.jsx
  var import_jsx_runtime30 = __toESM(require_jsx_runtime(), 1);
  var L2 = {
    zh: {
      needs: "\u9700\u8981\u56DE\u7B54",
      submit: "\u63D0\u4EA4",
      cancel: "\u53D6\u6D88",
      other: "\u5176\u4ED6\uFF08\u81EA\u5B9A\u4E49\uFF09",
      otherPlaceholder: "\u8F93\u5165\u81EA\u5B9A\u4E49\u56DE\u7B54\u2026",
      textPlaceholder: "\u8F93\u5165\u56DE\u7B54\u2026",
      required: "\u6B64\u9879\u5FC5\u586B",
      invalidOption: "\u8BF7\u9009\u62E9\u5217\u8868\u4E2D\u7684\u9009\u9879",
      multiHint: "\u53EF\u591A\u9009",
      answered: "\u5DF2\u56DE\u7B54",
      cancelled: "\u5DF2\u53D6\u6D88"
    },
    en: {
      needs: "Answer required",
      submit: "Submit",
      cancel: "Cancel",
      other: "Other (custom)",
      otherPlaceholder: "Type a custom answer\u2026",
      textPlaceholder: "Type an answer\u2026",
      required: "This question is required",
      invalidOption: "Pick an option from the list",
      multiHint: "Multiple answers allowed",
      answered: "Answered",
      cancelled: "Cancelled"
    }
  };
  var OTHER_KEY = "__ae_mcp_other__";
  function OptionRow({ selected, multiSelect, label, description, onToggle }) {
    const [hover, setHover] = import_react32.default.useState(false);
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
      "button",
      {
        type: "button",
        className: "ds-focusable",
        role: multiSelect ? "checkbox" : "radio",
        "aria-checked": selected,
        onClick: onToggle,
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => setHover(false),
        style: {
          display: "flex",
          alignItems: "flex-start",
          gap: "var(--space-15)",
          width: "100%",
          textAlign: "left",
          padding: "5px 8px",
          background: selected ? "var(--bg-well)" : hover ? "var(--bg-well)" : "transparent",
          border: `1px solid ${selected ? "var(--accent)" : "var(--border-subtle)"}`,
          borderRadius: "var(--radius-md)",
          cursor: "pointer",
          color: "var(--text-primary)",
          font: `var(--weight-regular) var(--text-body)/var(--leading-tight) var(--font-ui)`
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
            "span",
            {
              "aria-hidden": true,
              style: {
                width: 12,
                height: 12,
                flex: "none",
                marginTop: 2,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: `1px solid ${selected ? "var(--accent)" : "var(--border-strong)"}`,
                borderRadius: multiSelect ? 3 : "50%",
                background: selected ? "var(--accent)" : "transparent",
                color: "var(--text-on-solid)"
              },
              children: selected ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon2, { name: "check", size: 9, strokeWidth: 3 }) : null
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("span", { style: { minWidth: 0 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { style: { display: "block", whiteSpace: "pre-wrap", overflowWrap: "break-word" }, children: label }),
            description ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
              "span",
              {
                style: {
                  display: "block",
                  marginTop: 1,
                  color: "var(--text-tertiary)",
                  font: `var(--weight-regular) var(--text-caption)/var(--leading-normal) var(--font-ui)`,
                  whiteSpace: "pre-wrap",
                  overflowWrap: "break-word"
                },
                children: description
              }
            ) : null
          ] })
        ]
      }
    );
  }
  function textInputStyle(hasError) {
    return {
      width: "100%",
      padding: "4px 8px",
      background: "var(--bg-well)",
      border: `1px solid ${hasError ? "var(--error-border)" : "var(--border-default)"}`,
      borderRadius: "var(--radius-md)",
      outline: "none",
      resize: "vertical",
      color: "var(--text-primary)",
      font: `var(--weight-regular) var(--text-body)/var(--leading-normal) var(--font-ui)`
    };
  }
  function QuestionField({ question, t, selection, customText, error, onSelect, onCustomText }) {
    const selected = Array.isArray(selection) ? selection : selection ? [selection] : [];
    const customActive = selected.includes(OTHER_KEY);
    const freeText = !question.options.length;
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { style: { font: `var(--weight-semibold) var(--text-body)/var(--leading-tight) var(--font-ui)`, color: "var(--text-primary)", whiteSpace: "pre-wrap", overflowWrap: "break-word" }, children: [
        question.prompt || question.header || question.key,
        question.multiSelect ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { style: { marginLeft: 6, color: "var(--text-tertiary)", font: `var(--weight-regular) var(--text-caption)/1 var(--font-ui)` }, children: t.multiHint }) : null
      ] }),
      freeText ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
        "textarea",
        {
          rows: 2,
          className: "ds-focusable",
          value: customText,
          placeholder: t.textPlaceholder,
          onChange: (event) => onCustomText(event.target.value),
          style: textInputStyle(Boolean(error))
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 3 }, role: question.multiSelect ? "group" : "radiogroup", children: [
        question.options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          OptionRow,
          {
            multiSelect: question.multiSelect,
            selected: selected.includes(option.label),
            label: option.label,
            description: option.description,
            onToggle: () => onSelect(option.label)
          },
          option.label
        )),
        question.allowCustom ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          OptionRow,
          {
            multiSelect: question.multiSelect,
            selected: customActive,
            label: t.other,
            description: "",
            onToggle: () => onSelect(OTHER_KEY)
          }
        ) : null,
        question.allowCustom && customActive ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          "textarea",
          {
            rows: 1,
            className: "ds-focusable",
            value: customText,
            placeholder: t.otherPlaceholder,
            onChange: (event) => onCustomText(event.target.value),
            style: textInputStyle(Boolean(error))
          }
        ) : null
      ] }),
      error ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { style: { color: "var(--error)", font: `var(--weight-regular) var(--text-caption)/1 var(--font-ui)` }, children: error === "invalid-option" ? t.invalidOption : t.required }) : null
    ] });
  }
  function collectQuestionValues(questions, selections, customTexts) {
    const values = {};
    for (const question of questions) {
      const selection = selections[question.id];
      const selected = Array.isArray(selection) ? selection : selection ? [selection] : [];
      const custom = (customTexts[question.id] || "").trim();
      if (!question.options.length) {
        values[question.id] = question.multiSelect ? custom ? [custom] : [] : custom;
        continue;
      }
      const labels = selected.filter((item) => item !== OTHER_KEY);
      const withCustom = selected.includes(OTHER_KEY) && custom ? labels.concat(custom) : labels;
      values[question.id] = question.multiSelect ? withCustom : withCustom[0] || "";
    }
    return values;
  }
  function QuestionCard({
    title,
    questions = [],
    lang = "zh",
    state = "pending",
    answers,
    onSubmit,
    onCancel,
    style
  }) {
    const t = L2[lang] || L2.zh;
    const [selections, setSelections] = import_react32.default.useState({});
    const [customTexts, setCustomTexts] = import_react32.default.useState({});
    const [errors, setErrors] = import_react32.default.useState({});
    const select = (question, label) => {
      setSelections((current) => {
        const previous = current[question.id];
        if (!question.multiSelect) {
          return { ...current, [question.id]: previous === label ? "" : label };
        }
        const list = Array.isArray(previous) ? previous : previous ? [previous] : [];
        const next = list.includes(label) ? list.filter((item) => item !== label) : list.concat(label);
        return { ...current, [question.id]: next };
      });
      setErrors((current) => ({ ...current, [question.id]: void 0 }));
    };
    const setCustom = (question, text) => {
      setCustomTexts((current) => ({ ...current, [question.id]: text }));
      setErrors((current) => ({ ...current, [question.id]: void 0 }));
    };
    const submit = () => {
      const values = collectQuestionValues(questions, selections, customTexts);
      const checked = validateQuestionAnswers(questions, values);
      if (!checked.ok) {
        setErrors(checked.errors);
        return;
      }
      if (onSubmit) onSubmit(values);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
      "div",
      {
        style: {
          background: "var(--bg-raised)",
          border: "1px solid var(--border-strong)",
          borderLeft: "2px solid var(--accent)",
          borderRadius: "var(--radius-md)",
          overflow: "hidden",
          ...style
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { style: { padding: "var(--space-2)", display: "flex", flexDirection: "column", gap: "var(--space-15)" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { style: { display: "flex", alignItems: "center", gap: "var(--space-15)" }, children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Badge, { status: "warn", icon: "message-square", children: t.needs }) }),
            title ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { style: { font: `var(--weight-regular) var(--text-caption)/var(--leading-normal) var(--font-ui)`, color: "var(--text-secondary)", whiteSpace: "pre-wrap", overflowWrap: "break-word" }, children: title }) : null,
            state === "pending" ? questions.map((question) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
              QuestionField,
              {
                question,
                t,
                selection: selections[question.id],
                customText: customTexts[question.id] || "",
                error: errors[question.id],
                onSelect: (label) => select(question, label),
                onCustomText: (text) => setCustom(question, text)
              },
              question.id
            )) : null
          ] }),
          state === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { style: { padding: "0 var(--space-2) var(--space-2)", display: "flex", gap: "var(--space-15)" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Button, { variant: "primary", full: true, onClick: submit, children: t.submit }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Button, { variant: "secondary", full: true, onClick: onCancel, children: t.cancel })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "flex-start",
                gap: "var(--space-15)",
                padding: "var(--space-15) var(--space-2)",
                borderTop: "1px solid var(--border-subtle)",
                font: `var(--weight-medium) var(--text-caption)/var(--leading-normal) var(--font-ui)`,
                color: state === "answered" ? "var(--ok)" : "var(--text-tertiary)"
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon2, { name: state === "answered" ? "check" : "x", size: 12, strokeWidth: 2.5, style: { marginTop: 1 } }),
                /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("span", { style: { minWidth: 0, whiteSpace: "pre-wrap", overflowWrap: "break-word" }, children: [
                  state === "answered" ? t.answered : t.cancelled,
                  state === "answered" && answers && Object.keys(answers).length ? ": " + Object.values(answers).join(" \xB7 ") : ""
                ] })
              ]
            }
          )
        ]
      }
    );
  }

  // src/components/tools/QuestionFormDialog.jsx
  var import_jsx_runtime31 = __toESM(require_jsx_runtime(), 1);
  function QuestionFormDialog({ record, lang = "zh", onResolve }) {
    if (!record) return null;
    const presentation = record.presentation;
    if (!presentation || presentation.kind !== "question-form") return null;
    const questions = Array.isArray(presentation.questions) ? presentation.questions : [];
    const resolve = (result) => onResolve && onResolve({ id: record.id, ...result });
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "tools-modal", role: "presentation", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "tools-modal__scrim", onClick: () => resolve({ action: "cancel", content: {} }) }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "tools-approval", role: "dialog", "aria-label": presentation.title || "", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        QuestionCard,
        {
          lang,
          title: presentation.title,
          questions,
          onSubmit: (values) => resolve({
            action: "accept",
            content: contentForElicitation(questions, values)
          }),
          onCancel: () => resolve({ action: "cancel", content: {} })
        }
      ) })
    ] });
  }

  // src/lib/panelFileDrop.js
  init_cep_runtime_inject();
  function isFileTransfer(dataTransfer) {
    return Array.from((dataTransfer == null ? void 0 : dataTransfer.types) || []).includes("Files");
  }
  function createPanelFileDropGuard({ target } = {}) {
    function handleDragOver(event) {
      if (!isFileTransfer(event.dataTransfer)) return;
      event.preventDefault();
      try {
        event.dataTransfer.dropEffect = "none";
      } catch (e) {
      }
    }
    function handleDrop(event) {
      if (!isFileTransfer(event.dataTransfer)) return;
      event.preventDefault();
    }
    if (target && typeof target.addEventListener === "function") {
      target.addEventListener("dragover", handleDragOver);
      target.addEventListener("drop", handleDrop);
    }
    return {
      handleDragOver,
      handleDrop,
      dispose() {
        if (target && typeof target.removeEventListener === "function") {
          target.removeEventListener("dragover", handleDragOver);
          target.removeEventListener("drop", handleDrop);
        }
      }
    };
  }

  // src/cep/mcpClient.js
  init_cep_runtime_inject();
  var MCP_PROTOCOL_VERSION = "2025-06-18";
  var PANEL_VERSION = "0.11.3";
  function defaultFetch() {
    if (globalThis.window && globalThis.window.fetch) {
      return globalThis.window.fetch.bind(globalThis.window);
    }
    if (globalThis.fetch) return globalThis.fetch.bind(globalThis);
    throw new Error("fetch is unavailable");
  }
  function loadHostServer(extensionRoot) {
    const requireImpl = globalThis.window && globalThis.window.cep_node && globalThis.window.cep_node.require;
    const root = String(extensionRoot || "").replace(/[\\/]+$/, "");
    if (typeof requireImpl !== "function" || !root) return null;
    try {
      return requireImpl(root + "/host/server.js");
    } catch (error) {
      return null;
    }
  }
  function rpcError(response) {
    const detail = response && response.error;
    const error = new Error(detail && detail.message ? detail.message : "MCP request failed");
    if (detail && detail.code !== void 0) error.code = detail.code;
    if (detail && detail.data !== void 0) error.data = detail.data;
    return error;
  }
  function resultFor(response) {
    if (!response || typeof response !== "object") return null;
    if (response.error) throw rpcError(response);
    return response.result === void 0 ? null : response.result;
  }
  async function responseBody(response) {
    if (!response) return null;
    if (typeof response.text === "function") {
      const text = await response.text();
      return text ? JSON.parse(text) : null;
    }
    if (typeof response.json === "function") return response.json();
    return null;
  }
  function requestHeaders(values) {
    const normalized = {};
    for (const [name, value] of Object.entries(values)) {
      if (value !== void 0 && value !== null && value !== "") {
        normalized[name.toLowerCase()] = String(value);
      }
    }
    return {
      values: normalized,
      get(name) {
        return normalized[String(name || "").toLowerCase()];
      }
    };
  }
  function createMcpClient({
    getHost,
    getConversation = () => null,
    getPort,
    port = 11488,
    fetchImpl,
    extRoot,
    packageVersion = PANEL_VERSION
  } = {}) {
    let status = "idle";
    let lastError = null;
    let tools = null;
    let serverInstructions = "";
    let serverInfo = null;
    let sessionId = "";
    let nextId = 1;
    let transport = null;
    let startPromise = null;
    let stopped = false;
    function resolveHost() {
      return typeof getHost === "function" ? getHost() : loadHostServer(extRoot);
    }
    function mountedMcp() {
      const host = resolveHost();
      const mounted = host && host.mcp;
      return mounted && typeof mounted.dispatch === "function" ? mounted : null;
    }
    function currentConversation() {
      return typeof getConversation === "function" ? getConversation() : null;
    }
    function currentPort() {
      const value = typeof getPort === "function" ? getPort() : port;
      return Number(value) || 11488;
    }
    function rootUrl() {
      return `http://127.0.0.1:${currentPort()}/mcp`;
    }
    function currentState() {
      return {
        status,
        error: lastError,
        tools,
        transport: transport ? transport.kind : null
      };
    }
    function message(method, params) {
      const value = { jsonrpc: "2.0", id: nextId++, method };
      if (params !== void 0) value.params = params;
      return value;
    }
    function notification(method, params) {
      const value = { jsonrpc: "2.0", method };
      if (params !== void 0) value.params = params;
      return value;
    }
    async function dispatchInProcess(payload) {
      const headers = requestHeaders({
        "mcp-session-id": sessionId,
        "mcp-protocol-version": MCP_PROTOCOL_VERSION
      });
      const request = {
        get: headers.get,
        headers: headers.values,
        socket: { localPort: currentPort() }
      };
      const conversation = currentConversation();
      const output = await transport.mounted.dispatch(request, payload, conversation);
      if (output && output.session && output.session.id) sessionId = output.session.id;
      return output ? output.response : null;
    }
    async function dispatchHttp(payload, method = "POST") {
      const headers = {
        accept: "application/json, text/event-stream",
        "content-type": "application/json",
        "mcp-protocol-version": MCP_PROTOCOL_VERSION
      };
      if (sessionId) headers["mcp-session-id"] = sessionId;
      const response = await transport.fetcher(transport.url, {
        method,
        headers,
        ...method === "POST" ? { body: JSON.stringify(payload) } : {}
      });
      if (response && response.headers && typeof response.headers.get === "function") {
        sessionId = response.headers.get("mcp-session-id") || sessionId;
      }
      if (response && response.ok === false) {
        const error = new Error("MCP HTTP request failed with status " + response.status);
        error.status = response.status;
        throw error;
      }
      return responseBody(response);
    }
    function dispatch(payload) {
      return transport.kind === "in-process" ? dispatchInProcess(payload) : dispatchHttp(payload);
    }
    function connectionMatches() {
      if (!transport) return false;
      if (transport.kind === "in-process") {
        const conversation = currentConversation();
        const conversationId = conversation && conversation.id ? conversation.id : null;
        return mountedMcp() === transport.mounted && conversationId === transport.conversationId;
      }
      return rootUrl() === transport.url;
    }
    function clearConnection() {
      var _a, _b;
      if (transport && sessionId) {
        if (transport.kind === "in-process") {
          try {
            (_b = (_a = transport.mounted.sessions) == null ? void 0 : _a.delete) == null ? void 0 : _b.call(_a, sessionId);
          } catch (error) {
          }
        } else {
          dispatchHttp(null, "DELETE").catch(() => {
          });
        }
      }
      transport = null;
      sessionId = "";
      tools = null;
      serverInstructions = "";
      serverInfo = null;
      startPromise = null;
    }
    async function start() {
      if (status === "ready" && connectionMatches()) return currentState();
      if (status === "ready") clearConnection();
      if (startPromise) return startPromise;
      stopped = false;
      status = "starting";
      lastError = null;
      startPromise = (async () => {
        const mounted = mountedMcp();
        if (mounted) {
          const conversation = currentConversation();
          transport = {
            kind: "in-process",
            mounted,
            conversationId: conversation && conversation.id ? conversation.id : null
          };
        } else {
          transport = {
            kind: "http",
            url: rootUrl(),
            fetcher: fetchImpl || defaultFetch()
          };
        }
        const initialized = resultFor(await dispatch(message("initialize", {
          protocolVersion: MCP_PROTOCOL_VERSION,
          clientInfo: { name: "ae-mcp-panel", version: packageVersion },
          capabilities: {}
        })));
        serverInstructions = initialized && initialized.instructions || "";
        serverInfo = initialized && initialized.serverInfo ? { ...initialized.serverInfo } : null;
        await dispatch(notification("notifications/initialized"));
        const listed = resultFor(await dispatch(message("tools/list", {})));
        tools = listed && Array.isArray(listed.tools) ? listed.tools : [];
        status = "ready";
        return currentState();
      })();
      try {
        return await startPromise;
      } catch (error) {
        clearConnection();
        status = "error";
        lastError = error;
        throw error;
      } finally {
        startPromise = null;
      }
    }
    async function listTools() {
      await start();
      return tools || [];
    }
    async function callTool(name, args = {}) {
      await start();
      try {
        return resultFor(await dispatch(message("tools/call", { name, arguments: args })));
      } catch (error) {
        clearConnection();
        status = "error";
        lastError = error;
        throw error;
      }
    }
    function stop() {
      stopped = true;
      clearConnection();
      status = "stopped";
      lastError = null;
    }
    return {
      start,
      listTools,
      callTool,
      stop,
      state: currentState,
      getServerInstructions: () => serverInstructions,
      getServerInfo: () => serverInfo,
      isStopped: () => stopped
    };
  }

  // src/cep/toolsApi.js
  init_cep_runtime_inject();
  function parseMcpPayload(result) {
    const text = Array.isArray(result && result.content) ? result.content.filter((entry) => entry && entry.type === "text").map((entry) => String(entry.text || "")).join("") : "";
    let payload;
    try {
      payload = JSON.parse(text);
    } catch (cause) {
      const error = new Error("Invalid Tool Library response");
      error.cause = cause;
      throw error;
    }
    if (result && result.isError) {
      const error = new Error(payload && payload.error || "Tool Library request failed");
      error.code = payload && payload.error;
      error.payload = payload;
      throw error;
    }
    return payload;
  }
  function searchArgs(input = {}) {
    const result = {};
    if (typeof input.query === "string" && input.query.trim()) result.query = input.query.trim();
    if (Number.isInteger(input.offset) && input.offset >= 0) result.offset = input.offset;
    if (Number.isInteger(input.limit) && input.limit > 0) result.limit = input.limit;
    return result;
  }
  function createToolsApi(mcp) {
    const call = async (name, args = {}) => parseMcpPayload(await mcp.callTool(name, args));
    return {
      index: (args = {}) => call("ae_toolSearch", searchArgs(args)),
      search: (args = {}) => call("ae_toolSearch", searchArgs(args)),
      inspect: (name) => call("ae_toolSearch", { name }),
      executeTool: (name, args = {}) => call("ae_toolUse", { name, args }),
      listSkills: (options = {}) => call("ae_skillUse", {
        include_templates: options.includeTemplates === true
      }),
      renderSkill: (name, args = {}) => call("ae_skillUse", {
        name,
        args,
        execute: false
      }),
      executeSkill: (name, args = {}) => call("ae_skillUse", {
        name,
        args,
        execute: true
      })
    };
  }

  // src/cep/toolFileDialogs.js
  init_cep_runtime_inject();
  function selectedValue(result) {
    if (!result || Number(result.err || 0) !== 0) return null;
    const data = result.data;
    if (Array.isArray(data)) return data.length === 1 ? data[0] : null;
    return data || null;
  }
  function chooseWorkDirectory(cepFs, { title = "Choose work directory", initialPath = "" } = {}) {
    if (typeof (cepFs == null ? void 0 : cepFs.showOpenDialog) !== "function") throw new Error("CEP folder dialog is unavailable");
    const result = cepFs.showOpenDialog(false, true, title, initialPath, []);
    if (Number((result == null ? void 0 : result.err) || 0) !== 0) throw new Error("CEP folder dialog failed: " + result.err);
    const selected = selectedValue(result);
    return selected ? normalizeCepSystemPath(selected) : null;
  }

  // src/lib/panelUpdates.js
  init_cep_runtime_inject();

  // src/lib/versionUpdates.js
  init_cep_runtime_inject();
  var UPDATE_CACHE_MS = 864e5;
  function compareVersions2(left, right) {
    const parse = (value) => /^(?:v)?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:\+[\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*)?$/.exec(String(value || "").trim());
    const a = parse(left), b = parse(right);
    if (!a || !b || [...a.slice(1), ...b.slice(1)].some((n) => !Number.isSafeInteger(Number(n)))) return null;
    for (let i = 1; i <= 3; i += 1) {
      if (Number(a[i]) !== Number(b[i])) return Math.sign(Number(a[i]) - Number(b[i]));
    }
    return 0;
  }
  function createVersionChecker({
    requestJson,
    url,
    headers,
    parseRelease,
    now = Date.now,
    timeoutMs = 8e3,
    readCache = () => null,
    writeCache = () => {
    },
    validEntry = () => true
  }) {
    let entry;
    try {
      entry = readCache();
    } catch {
    }
    const usable = (value) => value && Number.isFinite(value.checkedAt) && now() >= value.checkedAt && now() - value.checkedAt < UPDATE_CACHE_MS && compareVersions2(value.latest, value.latest) === 0 && validEntry(value);
    let pending;
    async function refresh() {
      let timer;
      try {
        const result = await Promise.race([
          requestJson({ url, headers, timeoutMs }),
          new Promise((_, reject) => {
            timer = setTimeout(() => reject(Object.assign(new Error("timeout"), { code: "ETIMEDOUT" })), timeoutMs);
          })
        ]);
        if (!result.ok) return { reason: [403, 429].includes(result.status) ? "limited" : "network" };
        const release = parseRelease(result.json);
        if (!release || compareVersions2(release.latest, release.latest) !== 0) return { reason: "release" };
        entry = { ...release, checkedAt: now() };
        try {
          writeCache(entry);
        } catch {
        }
        return entry;
      } catch (error) {
        return { reason: (error == null ? void 0 : error.code) === "ETIMEDOUT" ? "timeout" : "network" };
      } finally {
        clearTimeout(timer);
      }
    }
    return async (current, { force = false } = {}) => {
      let value = entry;
      if (pending || force || !usable(entry)) {
        if (!pending) pending = refresh().finally(() => {
          pending = null;
        });
        value = await pending;
      }
      if (value.reason) return { status: "unknown", current, reason: value.reason };
      const comparison = compareVersions2(current, value.latest);
      return {
        ...value,
        current,
        status: comparison === null ? "unknown" : comparison < 0 ? "update" : "current",
        ...comparison === null ? { reason: "version" } : {}
      };
    };
  }

  // src/lib/panelUpdates.js
  var PANEL_UPDATE_CACHE = "ae-mcp.panel-release-cache";
  var PANEL_UPDATE_DISMISSED = "ae-mcp.panel-release-dismissed";
  var PANEL_RELEASE_API = "https://api.github.com/repos/JUNKDOGE-JOE/after-effects-mcp/releases/latest";
  var releasePage = (tag) => `${REPO_URL}/releases/tag/${encodeURIComponent(tag)}`;
  function createPanelUpdateChecker({ readPref: readPref2, writePref: writePref2, ...options }) {
    return createVersionChecker({
      ...options,
      url: PANEL_RELEASE_API,
      headers: { Accept: "application/vnd.github+json", "User-Agent": "ae-mcp-panel" },
      readCache: () => JSON.parse(readPref2(PANEL_UPDATE_CACHE, "null")),
      writeCache: (value) => writePref2(PANEL_UPDATE_CACHE, JSON.stringify(value)),
      validEntry: (value) => value.url === releasePage(value.latest),
      parseRelease: (release) => (release == null ? void 0 : release.draft) === false && (release == null ? void 0 : release.prerelease) === false ? { latest: release.tag_name, url: releasePage(release.tag_name) } : null
    });
  }
  function showPanelUpdate(update, dismissed) {
    return (update == null ? void 0 : update.status) === "update" && compareVersions2(update.latest, dismissed) !== 0;
  }

  // src/cep/useActivity.js
  init_cep_runtime_inject();
  var import_react34 = __toESM(require_react(), 1);
  function useActivity(getHost) {
    const [events, setEvents] = import_react34.default.useState([]);
    import_react34.default.useEffect(() => {
      let unsub = null;
      let retry = null;
      let disposed = false;
      const attach = () => {
        if (disposed) return;
        const host = getHost && getHost();
        const act = host && host.activity;
        if (!act) {
          retry = setTimeout(attach, 2e3);
          return;
        }
        setEvents(act.list());
        unsub = act.subscribe((e) => setEvents((xs) => [...xs.slice(-499), e]));
      };
      attach();
      return () => {
        disposed = true;
        if (unsub) unsub();
        if (retry) clearTimeout(retry);
      };
    }, [getHost]);
    const clear = import_react34.default.useCallback(() => setEvents([]), []);
    return { events, clear };
  }

  // src/cep/firstRun.js
  init_cep_runtime_inject();
  var WIZARD_DONE_KEY = "ae_mcp_wizard_done";
  function isWizardDone(storage) {
    try {
      return storage.getItem(WIZARD_DONE_KEY) === "1";
    } catch (e) {
      return false;
    }
  }
  function markWizardDone(storage) {
    try {
      storage.setItem(WIZARD_DONE_KEY, "1");
    } catch (e) {
    }
  }
  function clearWizardDone(storage) {
    try {
      storage.removeItem(WIZARD_DONE_KEY);
    } catch (e) {
    }
  }

  // src/app/wizardWiring.js
  init_cep_runtime_inject();
  var import_react35 = __toESM(require_react(), 1);

  // src/cep/wizardActions.js
  init_cep_runtime_inject();
  var OUTPUT_TAIL = 8192;
  var TOOL_IDS = {
    node: "node"
  };
  async function detectHost({ port = 11488, fetchImpl } = {}) {
    const fetcher = fetchImpl || globalThis.fetch;
    if (typeof fetcher !== "function") return { ok: false, detail: "fetch unavailable" };
    try {
      const response = await fetcher("http://127.0.0.1:" + port + "/health");
      const body = response && typeof response.json === "function" ? await response.json() : {};
      const ok = response && response.ok !== false && body.ok === true;
      return {
        ok,
        version: ok ? "Host " + (body.pluginVersion || "ready") : "",
        detail: ok ? "127.0.0.1:" + (body.port || port) : "Host did not return ok"
      };
    } catch (error) {
      return { ok: false, detail: error.message || String(error) };
    }
  }
  async function detectTool(id, options = {}) {
    if (id === "host") return detectHost(options);
    const adapter = options.platform || createPlatformAdapter();
    const executableId = TOOL_IDS[id];
    if (!executableId) return { ok: false, detail: "unsupported tool id" };
    const resolveOptions = { minimumVersion: "18.0.0" };
    const resolved = await adapter.resolveExecutable(executableId, resolveOptions);
    if (!resolved.ok) {
      return { ok: false, detail: resolved.code, resolution: resolved };
    }
    return {
      ok: true,
      version: resolved.version || resolved.path,
      path: resolved.path,
      source: resolved.source
    };
  }
  function buildInstallCommands({ platform } = {}) {
    const adapter = platform || createPlatformAdapter();
    const commands = typeof adapter.legacyWizardInstallCommands === "function" ? adapter.legacyWizardInstallCommands({
      panelVersion: "",
      repoRoot: "",
      repo: ""
    }) : {};
    const result = {};
    for (const id of ["node"]) {
      if (commands == null ? void 0 : commands[id]) result[id] = commands[id];
    }
    return result;
  }
  async function runAction({
    file,
    executableId,
    args,
    platform,
    env,
    onChunk
  }) {
    const adapter = platform || createPlatformAdapter();
    if (!executableId || typeof executableId !== "string") {
      return {
        ok: false,
        code: -1,
        output: "Installer command is missing a platform executable id: " + String(file || "")
      };
    }
    const executable = await adapter.resolveExecutable(
      executableId,
      env === void 0 ? {} : { env }
    );
    if (!executable.ok) {
      return {
        ok: false,
        code: -1,
        output: executableId + " resolution failed: " + executable.code
      };
    }
    return new Promise((resolve) => {
      var _a, _b, _c, _d, _e, _f;
      let output = "";
      let spawnError = null;
      const push = (chunk) => {
        const text = String(chunk || "");
        output = (output + text).slice(-OUTPUT_TAIL);
        if (onChunk) onChunk(text);
      };
      let child;
      try {
        const spawnOptions = { windowsHide: true };
        if (env !== void 0) spawnOptions.env = env;
        child = adapter.spawn(executable, args || [], spawnOptions);
      } catch (error) {
        resolve({ ok: false, code: -1, output: String(error && error.message || error) });
        return;
      }
      (_b = (_a = child.stdout) == null ? void 0 : _a.on) == null ? void 0 : _b.call(_a, "data", push);
      (_d = (_c = child.stderr) == null ? void 0 : _c.on) == null ? void 0 : _d.call(_c, "data", push);
      (_e = child.on) == null ? void 0 : _e.call(child, "error", (error) => {
        spawnError = error;
        push(String(error && error.message || error));
      });
      (_f = child.on) == null ? void 0 : _f.call(child, "close", (code) => {
        resolve({
          ok: !spawnError && code === 0,
          code: spawnError ? -1 : code,
          output
        });
      });
    });
  }
  function commandPreview({ file, args } = {}) {
    if (!file) return "";
    return [file, ...(args || []).map((value) => /\s/.test(value) ? `"${value}"` : value)].join(" ");
  }

  // src/app/wizardWiring.js
  function useWizardWiring({
    port = 11488,
    fetchImpl,
    platform
  } = {}) {
    const [stepStates, dispatch] = import_react35.default.useReducer(stepReducer, null, initialStepStates);
    const [pathOffers, setPathOffers] = import_react35.default.useState({});
    const commands = import_react35.default.useMemo(
      () => buildInstallCommands({ platform }),
      [platform]
    );
    const commandPreviews = import_react35.default.useMemo(() => ({
      node: commandPreview(commands.node)
    }), [commands]);
    const updatePathOffer = import_react35.default.useCallback(async (id, result) => {
      var _a;
      if (!(platform == null ? void 0 : platform.canManageUserPath) || !result.ok || !result.path) {
        setPathOffers((current) => {
          if (!current[id]) return current;
          const next = { ...current };
          delete next[id];
          return next;
        });
        return;
      }
      const directory = ((_a = platform.paths) == null ? void 0 : _a.dirname) ? platform.paths.dirname(result.path) : String(result.path).replace(/[\\/][^\\/]*$/, "");
      try {
        const userPath = await platform.readUserPath();
        setPathOffers((current) => {
          const next = { ...current };
          if (platform.userPathIncludes(userPath.value, directory)) delete next[id];
          else next[id] = { directory };
          return next;
        });
      } catch {
        setPathOffers((current) => {
          if (!current[id]) return current;
          const next = { ...current };
          delete next[id];
          return next;
        });
      }
    }, [platform]);
    const detect = import_react35.default.useCallback(async (id) => {
      dispatch({ type: "detect-start", id });
      const result = await detectTool(id, {
        platform,
        port,
        fetchImpl
      });
      dispatch({
        type: "detect-result",
        id,
        ok: result.ok,
        version: result.version || "",
        detail: result.detail || "",
        path: result.path || "",
        source: result.source || ""
      });
      await updatePathOffer(id, result);
      return result;
    }, [fetchImpl, platform, port, updatePathOffer]);
    const install = import_react35.default.useCallback(async (id) => {
      const command = commands[id];
      if (!command) return { ok: false, output: "No install command configured for " + id };
      dispatch({ type: "run-start", id });
      const result = await runAction({
        ...command,
        platform,
        onChunk: (text) => dispatch({ type: "run-chunk", id, text })
      });
      dispatch({ type: "run-done", id, ok: result.ok, output: result.output });
      await detect(id);
      return result;
    }, [commands, detect, platform]);
    const addToPath = import_react35.default.useCallback(async (id) => {
      const offer = pathOffers[id];
      if (!offer) return { changed: false };
      const result = await platform.addUserPathEntry(offer.directory);
      if (result.changed) {
        setPathOffers((current) => {
          const next = { ...current };
          delete next[id];
          return next;
        });
        await detect(id);
      }
      return result;
    }, [detect, pathOffers, platform]);
    const bootDetectRef = import_react35.default.useRef(false);
    import_react35.default.useEffect(() => {
      if (bootDetectRef.current) return;
      bootDetectRef.current = true;
      [...HOST_STEPS, ...OPTIONAL_CLIENT_STEPS].forEach((id) => {
        detect(id);
      });
    }, [detect]);
    return {
      stepStates,
      props: {
        stepStates,
        commandPreviews,
        onDetect: detect,
        onInstall: install,
        pathOffers,
        onAddToPath: addToPath
      }
    };
  }

  // src/cep/diagnostics.js
  init_cep_runtime_inject();
  var HINTS = {
    "host-listening": {
      zh: "\u786E\u8BA4 ae-mcp \u9762\u677F\u5DF2\u6253\u5F00\uFF1B\u5982\u7AEF\u53E3\u88AB\u5360\u7528\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u91CC\u6362\u7AEF\u53E3\u5E76\u91CD\u542F\u5BBF\u4E3B\u3002",
      en: "Keep the ae-mcp panel open. If the port is busy, change it in Settings and restart the host."
    },
    "token-file": {
      zh: "\u91CD\u542F After Effects \u9762\u677F\u4EE5\u91CD\u65B0\u751F\u6210 ~/.ae-mcp/auth-token\u3002",
      en: "Restart the After Effects panel to regenerate ~/.ae-mcp/auth-token."
    },
    "mcp-session": {
      zh: "\u4ECE\u5916\u90E8\u5BA2\u6237\u7AEF\u53D1\u8D77\u4E00\u6B21 MCP \u8BF7\u6C42\uFF1B\u5BA2\u6237\u7AEF\u5E94\u8FDE\u63A5\u5BBF\u4E3B /mcp URL\u3002",
      en: "Send an MCP request from an external client connected to the host /mcp URL."
    },
    "ae-project": {
      zh: "\u786E\u8BA4 After Effects \u5141\u8BB8\u811A\u672C\u8BBF\u95EE\uFF0C\u5E76\u4FDD\u6301\u9762\u677F\u5BBF\u4E3B\u8FD0\u884C\u3002",
      en: "Confirm After Effects allows script access and keep the panel host running."
    },
    "extendscript-ping": {
      zh: "\u91CD\u542F\u9762\u677F\u5BBF\u4E3B\uFF1B\u5982\u679C\u4ECD\u5931\u8D25\uFF0C\u8BF7\u91CD\u542F After Effects \u540E\u518D\u8BD5\u3002",
      en: "Restart the panel host. If it still fails, restart After Effects and try again."
    }
  };
  function tokenPath(platform) {
    return platform.paths.join([platform.paths.configRoot, "auth-token"]);
  }
  async function readJson(response) {
    if (response && response.json) return response.json();
    return {};
  }
  function tokenHeaders(token) {
    return {
      "content-type": "application/json",
      "x-ae-mcp-token": token,
      "x-ae-mcp-client": "panel-diagnostics/internal"
    };
  }
  async function execCode(fetchImpl, port, token, code) {
    const response = await fetchImpl("http://127.0.0.1:" + port + "/exec", {
      method: "POST",
      headers: tokenHeaders(token),
      body: JSON.stringify({ code })
    });
    return { response, body: await readJson(response) };
  }
  function recentMcpSession(getHost) {
    const host = getHost && getHost();
    const sessions = host && typeof host.getMcpSessions === "function" ? host.getMcpSessions() : [];
    const latest = sessions.reduce((value, session) => Math.max(value, Number(session.lastActivityAt) || 0), 0);
    const age = latest ? Date.now() - latest : Infinity;
    if (!latest || age >= 10 * 60 * 1e3) {
      return { ok: true, detail: "No recent MCP session" };
    }
    return {
      ok: true,
      detail: "Last MCP session activity " + Math.round(age / 1e3) + "s ago"
    };
  }
  async function runDiagnostics({
    getHost,
    port,
    fs,
    fetchImpl,
    platform
  }) {
    const adapter = platform || createPlatformAdapter();
    const fileSystem = fs || adapter.fs;
    const fetcher = fetchImpl || globalThis.fetch;
    const items = [];
    let token = "";
    try {
      const response = await fetcher("http://127.0.0.1:" + port + "/health");
      const body = await readJson(response);
      const ok = response && response.ok !== false && body.ok === true;
      items.push({
        id: "host-listening",
        ok,
        detail: ok ? "Host v" + (body.pluginVersion || "unknown") + " on port " + (body.port || port) : "Host did not return ok",
        fixHint: HINTS["host-listening"]
      });
    } catch (error) {
      items.push({
        id: "host-listening",
        ok: false,
        detail: error.message,
        fixHint: HINTS["host-listening"]
      });
    }
    try {
      const file = tokenPath(adapter);
      const exists = fileSystem && fileSystem.existsSync && fileSystem.existsSync(file);
      token = exists && fileSystem.readFileSync ? String(fileSystem.readFileSync(file, "utf8")).trim() : "";
      items.push({
        id: "token-file",
        ok: exists && token.length === 64,
        detail: exists ? "Token length " + token.length : "Token file missing",
        fixHint: HINTS["token-file"]
      });
    } catch (error) {
      items.push({
        id: "token-file",
        ok: false,
        detail: error.message,
        fixHint: HINTS["token-file"]
      });
    }
    try {
      items.push({
        id: "mcp-session",
        ...recentMcpSession(getHost),
        fixHint: HINTS["mcp-session"]
      });
    } catch (error) {
      items.push({
        id: "mcp-session",
        ok: false,
        detail: error.message,
        fixHint: HINTS["mcp-session"]
      });
    }
    try {
      const code = 'app.project && app.project.file ? app.project.file.name : (app.project ? "unsaved" : "none")';
      const { response, body } = await execCode(fetcher, port, token, code);
      const ok = response && response.ok !== false && body.ok !== false;
      const project = body.result || "none";
      items.push({
        id: "ae-project",
        ok,
        detail: project === "unsaved" ? "Project unsaved" : "Project " + project,
        fixHint: HINTS["ae-project"]
      });
    } catch (error) {
      items.push({
        id: "ae-project",
        ok: false,
        detail: error.message,
        fixHint: HINTS["ae-project"]
      });
    }
    try {
      const { response, body } = await execCode(fetcher, port, token, '"pong"');
      const ok = response && response.ok !== false && body.ok !== false && body.result === "pong";
      items.push({
        id: "extendscript-ping",
        ok,
        detail: ok ? "pong" : "Unexpected result: " + String(body.result || body.error || ""),
        fixHint: HINTS["extendscript-ping"]
      });
    } catch (error) {
      items.push({
        id: "extendscript-ping",
        ok: false,
        detail: error.message,
        fixHint: HINTS["extendscript-ping"]
      });
    }
    return items;
  }

  // src/lib/wizardCopy.js
  init_cep_runtime_inject();
  function copyWizardConfig(copyText3, fallbackConfig, selectedConfig) {
    const text = selectedConfig || fallbackConfig || "";
    return copyText3 ? copyText3(text) : void 0;
  }

  // src/cep/hostBridge.js
  init_cep_runtime_inject();
  function normalizeCepPath(value, platform) {
    return normalizeCepSystemPath(value, platform);
  }
  function isValidPort(p) {
    return isFinite(p) && p >= 1024 && p <= 65535;
  }
  var DEFAULT_PORT = 11488;
  var PORT_STORAGE_KEY = "ae_mcp_panel_port";
  function loadSavedPort(storage) {
    try {
      const p = parseInt(storage.getItem(PORT_STORAGE_KEY), 10);
      if (isValidPort(p)) return p;
    } catch (e) {
    }
    return null;
  }
  function savePort(storage, port) {
    try {
      storage.setItem(PORT_STORAGE_KEY, String(port));
    } catch (e) {
    }
  }
  function getCepRequire() {
    if (globalThis.window && globalThis.window.cep_node && globalThis.window.cep_node.require) {
      return globalThis.window.cep_node.require;
    }
    if (globalThis.window && globalThis.window.require) return globalThis.window.require;
    if (globalThis.require) return globalThis.require;
    throw new Error("CEP Node require is unavailable");
  }
  function loadBundledHostDependencies({ cepRequire: cepRequire3, adapter, extensionRoot }) {
    if (typeof cepRequire3 !== "function") throw new TypeError("CEP Node require is unavailable");
    if (!adapter || !["macos-arm64", "windows-x64"].includes(adapter.id)) {
      throw new TypeError("A supported platform adapter is required");
    }
    if (!adapter.paths || typeof adapter.paths.join !== "function") {
      throw new TypeError("A native platform path catalog is required");
    }
    const nativePath = adapter.paths;
    if (typeof nativePath.resolve !== "function" || typeof nativePath.dirname !== "function" || typeof nativePath.isAbsolute !== "function" || typeof nativePath.contains !== "function" || typeof nativePath.same !== "function") {
      throw new TypeError("A complete native platform path catalog is required");
    }
    const moduleApi = cepRequire3("module");
    if (!moduleApi || typeof moduleApi.createRequire !== "function") {
      throw new Error("CEP Node module.createRequire is unavailable");
    }
    const fs = adapter.fs || cepRequire3("fs");
    if (!fs || typeof fs.existsSync !== "function" || typeof fs.lstatSync !== "function" || typeof fs.realpathSync !== "function" || typeof fs.statSync !== "function" || typeof fs.readFileSync !== "function") {
      throw new Error("CEP Node filesystem is unavailable");
    }
    const unavailable2 = (cause) => {
      if ((cause == null ? void 0 : cause.code) === "HOST_RUNTIME_DEPENDENCIES_UNAVAILABLE") return cause;
      const error = new Error("host runtime dependencies are unavailable");
      error.code = "HOST_RUNTIME_DEPENDENCIES_UNAVAILABLE";
      error.cause = cause;
      return error;
    };
    const pathInside = (root, candidate) => {
      return nativePath.contains(root, candidate);
    };
    const ordinaryAnchor = (candidate) => {
      var _a;
      let info;
      try {
        info = fs.lstatSync(candidate);
      } catch (error) {
        if (error && (error.code === "ENOENT" || error.code === "ENOTDIR")) return false;
        throw error;
      }
      if (!info.isFile() || ((_a = info.isSymbolicLink) == null ? void 0 : _a.call(info))) {
        throw new Error("selected host package anchor is not an ordinary file");
      }
      return true;
    };
    const samePath = (left, right) => nativePath.same(left, right);
    try {
      const packageAnchor = adapter.paths.join([extensionRoot, "host", "package.json"]);
      if (!ordinaryAnchor(packageAnchor)) throw new Error("bundled host package anchor is missing");
      const hostRoot = nativePath.dirname(packageAnchor);
      const lexicalExtensionRoot = nativePath.resolve([extensionRoot]);
      const realExtensionRoot = nativePath.resolve([fs.realpathSync(extensionRoot)]);
      const lexicalHostRoot = nativePath.resolve([hostRoot]);
      const realHostRoot = nativePath.resolve([fs.realpathSync(hostRoot)]);
      const realAnchor = fs.realpathSync(packageAnchor);
      if (!pathInside(lexicalExtensionRoot, lexicalHostRoot) || !pathInside(realExtensionRoot, realHostRoot) || !pathInside(realHostRoot, realAnchor)) {
        throw new Error("selected host root escaped the extension");
      }
      const lexicalExpressRoot = nativePath.resolve([hostRoot, "node_modules", "express"]);
      const realExpressRoot = nativePath.resolve([fs.realpathSync(lexicalExpressRoot)]);
      if (!pathInside(lexicalHostRoot, lexicalExpressRoot) || !pathInside(realHostRoot, realExpressRoot)) {
        throw new Error("Express package root escaped the selected host root");
      }
      const expressPackage = nativePath.resolve([lexicalExpressRoot, "package.json"]);
      if (!ordinaryAnchor(expressPackage)) throw new Error("Express package manifest is missing");
      const realExpressPackage = nativePath.resolve([fs.realpathSync(expressPackage)]);
      if (!pathInside(lexicalExpressRoot, expressPackage) || !pathInside(realExpressRoot, realExpressPackage)) {
        throw new Error("Express package manifest escaped its exact package root");
      }
      const expressMetadata = JSON.parse(String(fs.readFileSync(expressPackage, "utf8")));
      const mainEntry = expressMetadata.main === void 0 ? "index.js" : expressMetadata.main;
      if (typeof mainEntry !== "string" || !mainEntry.trim() || mainEntry.includes("\0")) {
        throw new Error("Express package main is invalid");
      }
      const lexicalExpressEntry = nativePath.resolve([lexicalExpressRoot, mainEntry]);
      if (!pathInside(lexicalExpressRoot, lexicalExpressEntry) || !ordinaryAnchor(lexicalExpressEntry)) {
        throw new Error("Express entry escaped its exact package root");
      }
      const realExpressEntry = nativePath.resolve([fs.realpathSync(lexicalExpressEntry)]);
      if (!pathInside(realExpressRoot, realExpressEntry)) {
        throw new Error("Express entry real path escaped its exact package root");
      }
      const builtins = new Set((moduleApi.builtinModules || []).map((name) => String(name).replace(/^node:/, "")));
      const isBuiltin = (request) => {
        const name = String(request || "").replace(/^node:/, "");
        return typeof moduleApi.isBuiltin === "function" ? moduleApi.isBuiltin(request) : builtins.has(name);
      };
      const validateResolvedFile = (resolved) => {
        if (isBuiltin(resolved)) return resolved;
        if (typeof resolved !== "string" || !nativePath.isAbsolute(resolved)) {
          throw new Error("non-builtin dependency did not resolve to an absolute file");
        }
        const lexicalResolved = nativePath.resolve([resolved]);
        if (!pathInside(lexicalHostRoot, lexicalResolved) && !pathInside(realHostRoot, lexicalResolved)) {
          throw new Error("dependency resolution escaped the selected host root");
        }
        const realResolved = nativePath.resolve([fs.realpathSync(lexicalResolved)]);
        if (!pathInside(realHostRoot, realResolved)) {
          throw new Error("dependency real path escaped the selected host root");
        }
        if (!fs.statSync(realResolved).isFile()) throw new Error("dependency is not a regular file");
        return resolved;
      };
      const originalResolveFilename = moduleApi._resolveFilename;
      if (typeof originalResolveFilename !== "function") {
        throw new Error("CEP Node module resolver hook is unavailable");
      }
      moduleApi._resolveFilename = function fencedResolveFilename(request) {
        const resolved = originalResolveFilename.apply(this, arguments);
        if (!isBuiltin(request) && !isBuiltin(resolved)) validateResolvedFile(resolved);
        return resolved;
      };
      try {
        const anchoredRequire = moduleApi.createRequire(packageAnchor);
        if (typeof anchoredRequire.resolve !== "function") throw new Error("anchored require.resolve is unavailable");
        const resolvedExpressEntry = validateResolvedFile(anchoredRequire.resolve("express"));
        const resolvedExpressPackage = validateResolvedFile(anchoredRequire.resolve("express/package.json"));
        if (!samePath(fs.realpathSync(resolvedExpressEntry), realExpressEntry) || !samePath(fs.realpathSync(resolvedExpressPackage), realExpressPackage)) {
          throw new Error("Express package did not resolve from selected host node_modules");
        }
        const express = anchoredRequire(lexicalExpressEntry);
        if (typeof express !== "function") throw new TypeError("Bundled Express export is invalid");
        return Object.freeze({ express });
      } finally {
        moduleApi._resolveFilename = originalResolveFilename;
      }
    } catch (cause) {
      throw unavailable2(cause);
    }
  }
  function nativeAegpRuntime(platformId) {
    return platformId === "macos-arm64" ? { platform: "darwin", arch: "arm64" } : { platform: "win32", arch: "x64" };
  }
  function resolveHostInstance({ env = {}, readTicket, createId, extensionRoot, paths }) {
    const ticketPath = env.AE_MCP_LAUNCH_TICKET;
    let ticket = null;
    if (ticketPath) {
      ticket = readTicket(ticketPath);
      if ((ticket == null ? void 0 : ticket.version) !== 1 || ticket.instanceId !== env.AE_MCP_INSTANCE_ID || !paths.same(ticket.workDir, env.AE_MCP_WORK_DIR) || ticket.role !== env.AE_MCP_INSTANCE_ROLE || !Number.isSafeInteger(ticket.pid) || ticket.pid <= 1) {
        throw new Error("AE launch ticket does not match this panel environment");
      }
    }
    const workDir = (ticket == null ? void 0 : ticket.workDir) || env.AE_MCP_WORK_DIR || null;
    if (workDir && !paths.isAbsolute(workDir)) throw new Error("Instance workDir must be absolute");
    return {
      instanceId: (ticket == null ? void 0 : ticket.instanceId) || env.AE_MCP_INSTANCE_ID || createId(),
      role: (ticket == null ? void 0 : ticket.role) || env.AE_MCP_INSTANCE_ROLE || "primary",
      workDir,
      aePid: (ticket == null ? void 0 : ticket.pid) || null,
      projectPath: (ticket == null ? void 0 : ticket.projectPath) || null,
      extensionRoot,
      bootstrapStatusPath: (ticket == null ? void 0 : ticket.bootstrapStatusPath) || null
    };
  }
  function resolveWorkDirectory({ directory, projectPath, platform }) {
    const candidates = directory ? [directory] : [projectPath && platform.paths.dirname(projectPath), platform.paths.home];
    for (const candidate of candidates.filter(Boolean)) {
      try {
        if (!platform.paths.isAbsolute(candidate) || !platform.fs.statSync(candidate).isDirectory()) continue;
        platform.fs.accessSync(candidate, 2);
        return platform.paths.resolve([candidate]);
      } catch {
      }
    }
    throw new Error("Choose an existing, writable absolute directory.");
  }
  function createHostController({
    cs: cs2,
    onStatus,
    onLog,
    platform,
    requireImpl,
    addBeforeUnload,
    extensionRoot,
    environment,
    createInstanceId,
    waitForPidRetry = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  }) {
    const adapter = platform || createPlatformAdapter();
    let host = null;
    let beforeUnloadInstalled = false;
    let lifecycleGeneration = 0;
    let instance = null;
    let starting = false;
    let closed = false;
    const workDirectories = /* @__PURE__ */ new Map();
    let workDirectoryInitialized = false;
    function updateWorkDirectory(projectPath, directory) {
      const key = projectPath ? adapter.paths.resolve([projectPath]) : "";
      const projectKey = adapter.id === "windows-x64" ? key.toLowerCase() : key;
      if (!workDirectoryInitialized && instance.workDir) workDirectories.set(projectKey, instance.workDir);
      const explicit = directory === void 0 ? workDirectories.get(projectKey) : directory;
      const workDir = resolveWorkDirectory({ directory: explicit, projectPath, platform: adapter });
      if (directory !== void 0) {
        if (directory) workDirectories.set(projectKey, workDir);
        else workDirectories.delete(projectKey);
      }
      workDirectoryInitialized = true;
      instance.workDir = workDir;
      host.configureInstance({ workDir });
      return workDir;
    }
    async function refreshWorkDirectory(directory) {
      var _a;
      const current = host;
      const reply = await current.executeJsx({
        code: '(function(){return app.project.file ? app.project.file.fsName : "";}())',
        nativeProjectGraphEffect: "preserve",
        client: "panel/work-directory",
        timeoutMs: 1e4
      });
      if (host !== current || !((_a = reply == null ? void 0 : reply.payload) == null ? void 0 : _a.ok)) throw new Error("Could not read the current AE project.");
      return updateWorkDirectory(reply.payload.result || null, directory);
    }
    function writeBootstrapStatus(state) {
      if (!(instance == null ? void 0 : instance.bootstrapStatusPath)) return;
      try {
        adapter.fs.writeFileSync(instance.bootstrapStatusPath, JSON.stringify({
          instanceId: instance.instanceId,
          state
        }), "utf8");
      } catch {
      }
    }
    function disposeLifecycle(hostInstance) {
      try {
        if (hostInstance && typeof hostInstance.stop === "function") hostInstance.stop();
      } catch {
      }
    }
    async function start(port) {
      var _a;
      if (starting || closed) return;
      starting = true;
      const generation = lifecycleGeneration += 1;
      onStatus("starting", port);
      const priorHost = host;
      host = null;
      if (priorHost) disposeLifecycle(priorHost);
      try {
        const cepRequire3 = requireImpl || getCepRequire();
        const extRoot = normalizeCepPath(extensionRoot || cs2.getSystemPath("extension"), adapter);
        if (!instance) {
          const env = environment || cepRequire3("process").env || {};
          instance = resolveHostInstance({
            env,
            readTicket: (file) => JSON.parse(String(adapter.fs.readFileSync(file, "utf8"))),
            createId: createInstanceId || (() => cepRequire3("crypto").randomBytes(16).toString("hex")),
            extensionRoot: extRoot,
            paths: adapter.paths
          });
        }
        if (instance.role === "worker") {
          starting = false;
          onStatus("disabled", null, "Read workers do not start the panel host");
          return;
        }
        writeBootstrapStatus("panel-loading");
        const hostPath = adapter.paths.join([extRoot, "host", "server.js"]);
        onLog("host: " + hostPath);
        const runtimeDependencies = loadBundledHostDependencies({
          cepRequire: cepRequire3,
          adapter,
          extensionRoot: extRoot
        });
        const nextHost = cepRequire3(hostPath);
        if (!nextHost || typeof nextHost.setRuntimeDependencies !== "function") {
          throw new Error("Host runtime dependency binding is unavailable");
        }
        nextHost.setRuntimeDependencies(runtimeDependencies);
        if (nextHost.setNativeAegpRuntime) {
          nextHost.setNativeAegpRuntime(nativeAegpRuntime(adapter.id));
        }
        nextHost.setCSInterface(cs2);
        if (typeof nextHost.configureInstance === "function") nextHost.configureInstance(instance);
        host = nextHost;
        if (!beforeUnloadInstalled) {
          const installBeforeUnload = addBeforeUnload || ((handler) => window.addEventListener("beforeunload", handler));
          installBeforeUnload(() => {
            var _a2;
            lifecycleGeneration += 1;
            starting = false;
            closed = true;
            const closingHost = host;
            host = null;
            writeBootstrapStatus("intentional-disconnect");
            (_a2 = closingHost == null ? void 0 : closingHost.markIntentionalDisconnect) == null ? void 0 : _a2.call(closingHost, "panel-closed");
            disposeLifecycle(closingHost);
          });
          beforeUnloadInstalled = true;
        }
        if (!instance.aePid && typeof adapter.resolveAeHostPid === "function") {
          const delays = [250, 750];
          for (let attempt = 0; attempt < 3; attempt += 1) {
            const aePid = await adapter.resolveAeHostPid({ cepPid: adapter.pid, timeoutMs: 4e3 });
            if (generation !== lifecycleGeneration || host !== nextHost) return;
            if (Number.isSafeInteger(aePid) && aePid > 1) {
              instance.aePid = aePid;
              break;
            }
            if (attempt < delays.length) {
              onLog("Identifying the After Effects process again (" + (attempt + 2) + "/3)");
              await waitForPidRetry(delays[attempt]);
              if (generation !== lifecycleGeneration || host !== nextHost) return;
            }
          }
          instance.nativeUnavailable = instance.aePid ? null : {
            code: "AE_HOST_PID_UNVERIFIED",
            message: "AE_HOST_PID_UNVERIFIED: Could not identify After Effects after 3 attempts. Keep AE and this panel open; use Retry connection to try again. Do not start a replacement AE."
          };
          (_a = nextHost.configureInstance) == null ? void 0 : _a.call(nextHost, instance);
          if (!instance.aePid) throw Object.assign(new Error(instance.nativeUnavailable.message), { code: instance.nativeUnavailable.code });
        }
        nextHost.start(port, (err, info) => {
          var _a2, _b, _c;
          if (generation !== lifecycleGeneration || host !== nextHost) return;
          starting = false;
          if (err) onStatus("error", port, err.message);
          else {
            try {
              updateWorkDirectory(((_a2 = nextHost.getInstanceInfo) == null ? void 0 : _a2.call(nextHost).projectPath) || instance.projectPath);
            } catch (error) {
              onStatus("error", (_b = info == null ? void 0 : info.port) != null ? _b : port, error.message);
              return;
            }
            writeBootstrapStatus("host-started");
            onStatus("ok", (_c = info == null ? void 0 : info.port) != null ? _c : port);
          }
        });
      } catch (e) {
        if (generation !== lifecycleGeneration) return;
        starting = false;
        const failedHost = host;
        host = null;
        disposeLifecycle(failedHost);
        if (generation === lifecycleGeneration) onStatus("error", port, e.message);
      }
    }
    function restart(port) {
      if (starting || closed) return;
      if (!host) return start(port);
      if (host && host.restart) {
        const generation = lifecycleGeneration;
        const restartingHost = host;
        onStatus("starting", port);
        restartingHost.restart(port, (err, info) => {
          var _a;
          if (generation !== lifecycleGeneration || host !== restartingHost) return;
          if (err) onStatus("error", port, err.message);
          else onStatus("ok", (_a = info == null ? void 0 : info.port) != null ? _a : port);
        });
      }
    }
    return { start, restart, refreshWorkDirectory, getHost: () => host, getInstance: () => instance };
  }

  // src/lib/logExport.js
  init_cep_runtime_inject();

  // src/lib/credentialTextRedaction.js
  init_cep_runtime_inject();

  // src/lib/exactSecretRedaction.js
  init_cep_runtime_inject();
  function normalizedSecrets(values) {
    const variants = [];
    for (const value of values || []) {
      if (typeof value !== "string" || !value) continue;
      variants.push(value);
      try {
        const encoded = JSON.stringify(value);
        if ((encoded == null ? void 0 : encoded.startsWith('"')) && encoded.endsWith('"')) variants.push(encoded.slice(1, -1));
      } catch {
      }
    }
    return Array.from(new Set(variants.filter(Boolean))).sort((a, b) => b.length - a.length);
  }
  var MAX_DECODE_CHARS = 1024 * 1024;
  var MAX_DECODE_LAYERS = 3;
  var MAX_STRUCTURE_CHARS = 16 * 1024 * 1024;
  function decodePercentRuns(value) {
    return String(value).replace(/(?:%[0-9a-f]{2})+/gi, (run) => {
      try {
        return decodeURIComponent(run);
      } catch {
        return run;
      }
    });
  }
  function decodeUnicodeEscapes(value) {
    return String(value).replace(/\\u([0-9a-f]{4})/gi, (_match, hex) => String.fromCharCode(Number.parseInt(hex, 16)));
  }
  function decodedTextLayers(value) {
    let current = String(value);
    const layers = [current];
    for (let layer = 0; layer < MAX_DECODE_LAYERS; layer += 1) {
      if (!current.includes("%") && !/\\u[0-9a-f]{4}/i.test(current)) break;
      if (current.length > MAX_DECODE_CHARS) return null;
      const decoded = decodeUnicodeEscapes(decodePercentRuns(current));
      if (decoded === current) break;
      layers.push(decoded);
      current = decoded;
    }
    return layers;
  }
  function redactText(value, values = []) {
    let text = String(value == null ? "" : value);
    const secrets = normalizedSecrets(values);
    if (!secrets.length) return text;
    const marker = secrets.some((secret) => "[redacted]".includes(secret)) ? "" : "[redacted]";
    const decodedLayers = decodedTextLayers(text);
    if (decodedLayers === null) return marker;
    if (decodedLayers.slice(1).some((layer) => secrets.some((secret) => layer.includes(secret)))) {
      return marker;
    }
    const maximumPasses = Math.max(1, secrets.length * 4 + 8);
    for (let pass = 0; pass < maximumPasses; pass += 1) {
      let changed = false;
      for (const secret of secrets) {
        if (!text.includes(secret)) continue;
        text = text.split(secret).join(marker);
        changed = true;
      }
      if (!changed) return text;
    }
    return secrets.some((secret) => text.includes(secret)) ? "" : text;
  }

  // src/lib/credentialTextRedaction.js
  var SENSITIVE_SEGMENTS = /* @__PURE__ */ new Set([
    "api-key",
    "apikey",
    "auth",
    "authentication",
    "authorization",
    "cookie",
    "credential",
    "credentials",
    "key",
    "oauth",
    "passwd",
    "password",
    "secret",
    "session",
    "signature",
    "token"
  ]);
  var STRONG_SENSITIVE_FRAGMENTS = [
    "apikey",
    "auth",
    "cookie",
    "credential",
    "oauth",
    "passwd",
    "password",
    "secret",
    "session",
    "signature",
    "token"
  ];
  var KEY_SUFFIX_PREFIXES = /* @__PURE__ */ new Set([
    "api",
    "access",
    "client",
    "credential",
    "private",
    "provider",
    "public",
    "secret",
    "x"
  ]);
  var SECRET_REFERENCE = /aemcp-secret:\/\/provider\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/[a-z0-9_-]+\/v1/gi;
  var HEADER_LINE = /^([ \t]*)([!#$%&'*+.^_`|~0-9A-Za-z-]+)([ \t]*:[ \t]*)([^\r\n]+)$/gm;
  var QUOTED_PAIR = /(["'])([A-Za-z][A-Za-z0-9_.-]*)\1(\s*:\s*)(["'])([^"'\r\n]+)\4/g;
  var ASSIGNMENT = /(^|[\s?&,;])([A-Za-z][A-Za-z0-9_.-]*)(\s*=\s*)([^\s&,;]+)/gm;
  var INLINE_HEADER = /(^|[\s{,;])([!#$%&'*+.^_`|~0-9A-Za-z-]+)(\s*:\s*)((?:Bearer|Basic)\s+[^\s,;}]+|[^\s,;}]+)/gim;
  var PRIVATE_KEY = /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----[\s\S]*?-----END (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/g;
  var JWT = /(?<![A-Za-z0-9_-])[A-Za-z0-9_-]{16,}\.[A-Za-z0-9_-]{16,}\.[A-Za-z0-9_-]{8,}(?![A-Za-z0-9_-])/g;
  var PREFIXED_KEY = /(?<![A-Za-z0-9_-])sk-[A-Za-z0-9_-]{8,}(?![A-Za-z0-9_-])/g;
  var JSON_KEY = /"((?:\\.|[^"\\])*)"\s*:/g;
  var SENSITIVE_ASSIGNMENT_START = /(^|[^A-Za-z0-9_.-])(["']?)([A-Za-z][A-Za-z0-9_.-]*)(\2)([ \t]*[:=][ \t]*)/g;
  var MARKER = "[redacted]";
  function isSensitiveCredentialName(value) {
    const raw = String(value || "").trim();
    if (!raw) return false;
    const separated = raw.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
    const segments = separated.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    if (segments.some((segment) => SENSITIVE_SEGMENTS.has(segment))) return true;
    const compact = raw.toLowerCase().replace(/[^a-z0-9]+/g, "");
    if (STRONG_SENSITIVE_FRAGMENTS.some((fragment) => compact.includes(fragment))) return true;
    if (!compact.endsWith("key")) return false;
    const prefix = compact.slice(0, -3);
    return KEY_SUFFIX_PREFIXES.has(prefix) || Array.from(KEY_SUFFIX_PREFIXES).some((candidate) => prefix.endsWith(candidate));
  }
  function quotedValueEnd(text, start) {
    const quote = text[start];
    let escaped = false;
    for (let index = start + 1; index < text.length; index += 1) {
      const character = text[index];
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) return index + 1;
    }
    return -1;
  }
  function jsonContainerEnd(text, start) {
    const stack = [text[start]];
    let stringQuote = null;
    let escaped = false;
    for (let index = start + 1; index < text.length; index += 1) {
      const character = text[index];
      if (stringQuote) {
        if (escaped) escaped = false;
        else if (character === "\\") escaped = true;
        else if (character === stringQuote) stringQuote = null;
        continue;
      }
      if (character === '"' || character === "'" || character === "`") {
        stringQuote = character;
        continue;
      }
      if (character === "{" || character === "[") stack.push(character);
      if (character !== "}" && character !== "]") continue;
      const opening = stack.pop();
      if (opening === "{" && character !== "}" || opening === "[" && character !== "]") return -1;
      if (!stack.length) return index + 1;
    }
    return -1;
  }
  function jsonValueEnd(text, start) {
    if (start >= text.length) return -1;
    if (text[start] === '"') return quotedValueEnd(text, start);
    if (text[start] === "{" || text[start] === "[") return jsonContainerEnd(text, start);
    let end = start;
    while (end < text.length && !/[\s,}\]]/.test(text[end])) end += 1;
    return end > start ? end : -1;
  }
  function redactSensitiveJsonValues(value) {
    let text = String(value == null ? "" : value);
    let offset = 0;
    while (offset < text.length) {
      JSON_KEY.lastIndex = offset;
      const match = JSON_KEY.exec(text);
      if (!match) break;
      let name = "";
      try {
        name = JSON.parse(`"${match[1]}"`);
      } catch {
        name = "";
      }
      if (!isSensitiveCredentialName(name)) {
        offset = JSON_KEY.lastIndex;
        continue;
      }
      let start = JSON_KEY.lastIndex;
      while (start < text.length && /\s/.test(text[start])) start += 1;
      const end = jsonValueEnd(text, start);
      if (end < 0) {
        offset = JSON_KEY.lastIndex;
        continue;
      }
      const replacement = JSON.stringify(MARKER);
      text = text.slice(0, start) + replacement + text.slice(end);
      offset = start + replacement.length;
    }
    return text;
  }
  function redactSensitiveLineSuffixes(value) {
    const text = String(value == null ? "" : value);
    SENSITIVE_ASSIGNMENT_START.lastIndex = 0;
    let match;
    while ((match = SENSITIVE_ASSIGNMENT_START.exec(text)) !== null) {
      if (!isSensitiveCredentialName(match[3])) continue;
      return text.slice(0, match.index) + match[1] + match[2] + match[3] + match[4] + match[5] + MARKER;
    }
    return text;
  }
  function redactCredentialText(value, exactSecrets = []) {
    let text = redactText(value, exactSecrets);
    text = redactSensitiveJsonValues(text);
    text = redactSensitiveLineSuffixes(text);
    text = text.replace(SECRET_REFERENCE, "[secret-reference-redacted]");
    text = text.replace(PRIVATE_KEY, MARKER);
    text = text.replace(HEADER_LINE, (match, prefix, name, separator, headerValue) => isSensitiveCredentialName(name) && headerValue.trim() ? prefix + name + separator + MARKER : match);
    text = text.replace(QUOTED_PAIR, (match, quote, name, separator) => isSensitiveCredentialName(name) ? quote + name + quote + separator + quote + MARKER + quote : match);
    text = text.replace(ASSIGNMENT, (match, prefix, name, separator) => isSensitiveCredentialName(name) ? prefix + name + separator + MARKER : match);
    text = text.replace(INLINE_HEADER, (match, prefix, name, separator) => isSensitiveCredentialName(name) ? prefix + name + separator + MARKER : match);
    text = text.replace(PREFIXED_KEY, MARKER);
    return text.replace(JWT, MARKER);
  }

  // src/lib/logExport.js
  function redactSecrets(text, exactSecrets = []) {
    return redactCredentialText(String(text != null ? text : ""), exactSecrets);
  }
  function scalar(value) {
    if (value === void 0 || value === null || value === "") return "-";
    if (typeof value === "object") {
      try {
        return JSON.stringify(value);
      } catch (error) {
        return "[unserializable]";
      }
    }
    const text = String(value);
    return /\s/.test(text) ? JSON.stringify(text) : text;
  }
  function iso(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "-" : date.toISOString();
  }
  function unavailable(reason) {
    return "(unavailable: " + String(reason || "source unavailable") + ")";
  }
  function formatObject(value) {
    if (!value || typeof value !== "object") return "-";
    return Object.entries(value).map(([key, item]) => key + "=" + scalar(item)).join(" ") || "-";
  }
  function appendRedacted(lines, value, exactSecrets) {
    lines.push(redactSecrets(value, exactSecrets));
  }
  function formatActivity(event) {
    if (!event || typeof event !== "object") return "-";
    return [
      "#" + scalar(event.id),
      iso(event.ts),
      "client=" + scalar(event.client),
      "engine=" + scalar(event.engine),
      "ok=" + scalar(event.ok),
      event.denied !== void 0 ? "denied=" + scalar(event.denied) : null,
      event.disposition !== void 0 ? "disposition=" + scalar(event.disposition) : null,
      event.error !== void 0 ? "error=" + scalar(event.error) : null,
      event.durationMs !== void 0 ? "durationMs=" + scalar(event.durationMs) : null,
      event.undoGroup !== void 0 ? "undoGroup=" + scalar(event.undoGroup) : null,
      event.tool !== void 0 ? "tool=" + scalar(event.tool) : null,
      event.transport !== void 0 ? "transport=" + scalar(event.transport) : null,
      event.scriptChars !== void 0 ? "scriptChars=" + scalar(event.scriptChars) : null,
      event.scriptHead !== void 0 ? "scriptHead=" + scalar(event.scriptHead) : null,
      event.hinted !== void 0 ? "hinted=" + scalar(event.hinted) : null,
      event.hintIndex !== void 0 ? "hintIndex=" + scalar(event.hintIndex) : null
    ].filter(Boolean).join(" ");
  }
  function redactedField(value, exactSecrets) {
    return redactCredentialText(
      String(value != null ? value : "").replace(/https?:\/\/\S+/gi, "[redacted-url]"),
      exactSecrets
    );
  }
  function redactedExtraValue(key, value, exactSecrets) {
    let encoded;
    try {
      encoded = JSON.stringify({ [key]: value });
    } catch {
      return "[unserializable]";
    }
    const redacted = redactCredentialText(
      encoded.replace(/https?:\/\/[^"\\\s]+/gi, "[redacted-url]"),
      exactSecrets
    );
    try {
      const parsed = JSON.parse(redacted);
      return Object.prototype.hasOwnProperty.call(parsed, key) ? parsed[key] : "[redacted]";
    } catch {
      return "[redacted]";
    }
  }
  function formatHostLog(event, exactSecrets = []) {
    if (!event || typeof event !== "object") return "-";
    const known = /* @__PURE__ */ new Set(["id", "ts", "pid", "level", "source", "message"]);
    const extra = {};
    for (const [key, value] of Object.entries(event)) {
      if (!known.has(key)) extra[key] = redactedExtraValue(key, value, exactSecrets);
    }
    const suffix = Object.keys(extra).length ? " " + JSON.stringify(extra) : "";
    return [
      iso(event.ts),
      "pid=" + scalar(redactedField(event.pid, exactSecrets)),
      scalar(redactedField(event.level, exactSecrets)),
      scalar(redactedField(event.source, exactSecrets)),
      scalar(redactedField(event.message, exactSecrets)) + suffix
    ].join(" ");
  }
  function section(lines, title, producer, exactSecrets, alreadyRedacted = false) {
    lines.push(title);
    try {
      const value = producer();
      if (Array.isArray(value)) {
        if (!value.length) appendRedacted(lines, "(empty)", exactSecrets);
        else if (alreadyRedacted) value.forEach((item) => lines.push(String(item)));
        else value.forEach((item) => appendRedacted(lines, item, exactSecrets));
      } else if (alreadyRedacted) lines.push(String(value));
      else appendRedacted(lines, value, exactSecrets);
    } catch (error) {
      appendRedacted(lines, unavailable((error == null ? void 0 : error.message) || String(error)), exactSecrets);
    }
    lines.push("");
  }
  function parseKeyValueTokens(text) {
    const fields = {};
    const token = /(\w+)=(?:"((?:\\.|[^"])*)"|(\S+))/g;
    let match;
    while (match = token.exec(text)) {
      if (match[2] !== void 0) {
        try {
          fields[match[1]] = JSON.parse('"' + match[2] + '"');
        } catch {
          fields[match[1]] = match[2];
        }
      } else fields[match[1]] = match[3];
    }
    return fields;
  }
  function parsePreviewFrameBranch(line) {
    const match = /previewFrame\.branch\b(.*)$/.exec(String(line || ""));
    if (!match) return null;
    const fields = parseKeyValueTokens(match[1]);
    if (!fields.source || !fields.method || fields.ok === void 0) return null;
    return { ...fields, ok: fields.ok === "true" };
  }
  function summarizePreviewFrameBranches(text = "") {
    const branches = [];
    for (const line of String(text || "").split(/\r?\n/)) {
      const branch = parsePreviewFrameBranch(line);
      if (branch) branches.push({ ...branch, raw: line });
    }
    const viewer = /* @__PURE__ */ new Map();
    let comp = 0;
    let failed = 0;
    const fallbackReasons = /* @__PURE__ */ new Map();
    for (const branch of branches) {
      if (branch.source === "comp" && branch.method === "saveFrameToPng") comp += 1;
      if (branch.source === "viewer") viewer.set(branch.method, (viewer.get(branch.method) || 0) + 1);
      if (!branch.ok) failed += 1;
      if (branch.fallbackReason && branch.fallbackReason !== "-") {
        fallbackReasons.set(branch.fallbackReason, (fallbackReasons.get(branch.fallbackReason) || 0) + 1);
      }
    }
    const counts = ["comp/saveFrameToPng=" + comp];
    for (const [method, count] of viewer) counts.push("viewer/" + method + "=" + count);
    counts.push("failed=" + failed);
    return {
      branches,
      summary: counts.join("  "),
      fallbackReasons: [...fallbackReasons.entries()].map(([reason, count]) => ({ reason, count })),
      recent: branches.slice(-20).map((branch) => branch.raw)
    };
  }
  function buildLogExport({
    panelLogs = [],
    hostInfo = {},
    hostActivity,
    hostLogMemory,
    hostLogDisk,
    diagnostics,
    diagnosticsError,
    version = "",
    now = /* @__PURE__ */ new Date(),
    exactSecrets = []
  } = {}) {
    const lines = [];
    appendRedacted(lines, "# ae-mcp diagnostics bundle", exactSecrets);
    const header = [
      ["exported-at", now.toISOString()],
      ["panel-version", version || "-"],
      ["host-version", hostInfo.hostVersion || "-"],
      ["ae-app", formatObject(hostInfo.aeApp)],
      ["cep", hostInfo.cepVersion || "-"],
      ["os", formatObject(hostInfo.os)],
      ["host-node", hostInfo.hostNode || "-"],
      ["chromium-ua", hostInfo.chromiumUa || "-"],
      ["plugin-port", hostInfo.pluginPort || "-"],
      ["logs-dir", hostInfo.logsDir || "-"],
      ["log-level", hostInfo.logLevel || "-"]
    ];
    for (const [key, value] of header) appendRedacted(lines, key + ": " + value, exactSecrets);
    lines.push("");
    section(lines, "## diagnostics", () => {
      if (diagnosticsError) return unavailable(diagnosticsError);
      if (!Array.isArray(diagnostics)) return unavailable("diagnostics were not collected");
      return diagnostics.map((item) => [(item == null ? void 0 : item.id) || "-", (item == null ? void 0 : item.ok) === true ? "ok=true" : "ok=false", (item == null ? void 0 : item.detail) || "-"].join(" "));
    }, exactSecrets);
    section(lines, "## host activity (last N)", () => {
      if (!Array.isArray(hostActivity)) return unavailable("host activity is unavailable");
      return hostActivity.slice(-500).map(formatActivity);
    }, exactSecrets);
    section(lines, "## host log (memory, last 500)", () => {
      if (!Array.isArray(hostLogMemory)) return unavailable("host memory log is unavailable");
      return hostLogMemory.slice(-500).map((event) => formatHostLog(event, exactSecrets));
    }, exactSecrets, true);
    section(lines, "## host log (disk tail, 2 days, last 500)", () => {
      if (!Array.isArray(hostLogDisk)) return unavailable("host disk log is unavailable");
      return hostLogDisk.slice(-500).map((event) => formatHostLog(event, exactSecrets));
    }, exactSecrets, true);
    section(lines, "## panel log (" + panelLogs.length + ")", () => panelLogs.map(String), exactSecrets);
    section(lines, "## previewFrame branches", () => {
      const previewSource = [hostLogMemory, hostLogDisk].filter(Array.isArray).flat().map((event) => formatHostLog(event, exactSecrets)).join("\n");
      const summary = summarizePreviewFrameBranches(previewSource);
      const result = ["summary: " + summary.summary];
      result.push("fallbackReason counts:");
      if (!summary.fallbackReasons.length) result.push("(none)");
      else summary.fallbackReasons.forEach((item) => result.push(item.reason + "=" + item.count));
      result.push("recent events:");
      result.push(...summary.recent.length ? summary.recent : ["(none)"]);
      return result;
    }, exactSecrets);
    return lines.join("\n") + "\n";
  }
  function exportFileName(now = /* @__PURE__ */ new Date()) {
    return "export-" + now.toISOString().replace(/[:.]/g, "-") + ".txt";
  }
  function keepLogLine(level, message) {
    if (level !== "error") return true;
    return /error|failed|exception/i.test(String(message || ""));
  }

  // src/cep/logExportFs.js
  init_cep_runtime_inject();
  function writeLogExport({ text, fileName, platform, fsImpl }) {
    const adapter = platform || createPlatformAdapter();
    const fs = fsImpl || adapter.fs;
    const dir = adapter.paths.logsRoot;
    const safeName = String(fileName || "");
    if (!safeName || adapter.paths.basename(safeName) !== safeName || safeName === "." || safeName === "..") {
      throw new Error("Log export file name must be a single safe path component");
    }
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const file = adapter.paths.join([dir, safeName]);
    fs.writeFileSync(file, text, "utf8");
    return file;
  }
  function revealLogExport(filePath, platform) {
    const adapter = platform || createPlatformAdapter();
    return adapter.revealFile(filePath);
  }
  function revealInExplorer(filePath, _unused, onError) {
    const result = revealLogExport(filePath);
    result.catch((error) => {
      if (onError) onError(error);
    });
    return result;
  }

  // src/lib/elicitationCoordinator.js
  init_cep_runtime_inject();

  // ../shared/tool-approval.mjs
  init_cep_runtime_inject();
  var PLAN_SCHEMA_KEY = "x-ae-mcp-plan";
  var HASH_PATTERN = /^[0-9a-f]{64}$/;
  var OPERATIONS = /* @__PURE__ */ new Set(["render", "execute", "apply"]);
  var RISKS = /* @__PURE__ */ new Set(["read", "write", "destructive", "external"]);
  function isPlainObject(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
  }
  function cloneJson(value, seen = /* @__PURE__ */ new Set()) {
    if (value === null || typeof value === "string" || typeof value === "boolean") return value;
    if (typeof value === "number") {
      if (!Number.isFinite(value)) throw new TypeError("Plan values must be finite JSON");
      return value;
    }
    if (typeof value !== "object" || seen.has(value)) throw new TypeError("Plan values must be acyclic JSON");
    seen.add(value);
    let result;
    if (Array.isArray(value)) {
      result = value.map((item) => cloneJson(item, seen));
    } else {
      if (!isPlainObject(value)) throw new TypeError("Plan values must be plain JSON objects");
      result = {};
      for (const [key, item] of Object.entries(value)) {
        Object.defineProperty(result, key, {
          value: cloneJson(item, seen),
          enumerable: true,
          configurable: true,
          writable: true
        });
      }
    }
    seen.delete(value);
    return result;
  }
  function deepFreeze(value) {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    for (const item of Object.values(value)) deepFreeze(item);
    return Object.freeze(value);
  }
  function canonicalize(value) {
    if (Array.isArray(value)) return value.map(canonicalize);
    if (!isPlainObject(value)) return value;
    return Object.fromEntries(
      Object.keys(value).sort().map((key) => [key, canonicalize(value[key])])
    );
  }
  function rotateRight(value, count) {
    return value >>> count | value << 32 - count;
  }
  function sha256Text(text) {
    const source = String(text);
    const bytes = typeof TextEncoder === "function" ? new TextEncoder().encode(source) : Uint8Array.from(unescape(encodeURIComponent(source)), (character) => character.charCodeAt(0));
    const bitLength = bytes.length * 8;
    const paddedLength = Math.ceil((bytes.length + 9) / 64) * 64;
    const padded = new Uint8Array(paddedLength);
    padded.set(bytes);
    padded[bytes.length] = 128;
    const view = new DataView(padded.buffer);
    view.setUint32(paddedLength - 8, Math.floor(bitLength / 4294967296));
    view.setUint32(paddedLength - 4, bitLength >>> 0);
    const constants = [
      1116352408,
      1899447441,
      3049323471,
      3921009573,
      961987163,
      1508970993,
      2453635748,
      2870763221,
      3624381080,
      310598401,
      607225278,
      1426881987,
      1925078388,
      2162078206,
      2614888103,
      3248222580,
      3835390401,
      4022224774,
      264347078,
      604807628,
      770255983,
      1249150122,
      1555081692,
      1996064986,
      2554220882,
      2821834349,
      2952996808,
      3210313671,
      3336571891,
      3584528711,
      113926993,
      338241895,
      666307205,
      773529912,
      1294757372,
      1396182291,
      1695183700,
      1986661051,
      2177026350,
      2456956037,
      2730485921,
      2820302411,
      3259730800,
      3345764771,
      3516065817,
      3600352804,
      4094571909,
      275423344,
      430227734,
      506948616,
      659060556,
      883997877,
      958139571,
      1322822218,
      1537002063,
      1747873779,
      1955562222,
      2024104815,
      2227730452,
      2361852424,
      2428436474,
      2756734187,
      3204031479,
      3329325298
    ];
    const hash = [
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ];
    const words = new Uint32Array(64);
    for (let offset = 0; offset < paddedLength; offset += 64) {
      for (let index = 0; index < 16; index += 1) words[index] = view.getUint32(offset + index * 4);
      for (let index = 16; index < 64; index += 1) {
        const x = words[index - 15];
        const y = words[index - 2];
        const s0 = rotateRight(x, 7) ^ rotateRight(x, 18) ^ x >>> 3;
        const s1 = rotateRight(y, 17) ^ rotateRight(y, 19) ^ y >>> 10;
        words[index] = words[index - 16] + s0 + words[index - 7] + s1 >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = hash;
      for (let index = 0; index < 64; index += 1) {
        const s1 = rotateRight(e, 6) ^ rotateRight(e, 11) ^ rotateRight(e, 25);
        const choose = e & f ^ ~e & g;
        const temporary1 = h + s1 + choose + constants[index] + words[index] >>> 0;
        const s0 = rotateRight(a, 2) ^ rotateRight(a, 13) ^ rotateRight(a, 22);
        const majority = a & b ^ a & c ^ b & c;
        const temporary2 = s0 + majority >>> 0;
        h = g;
        g = f;
        f = e;
        e = d + temporary1 >>> 0;
        d = c;
        c = b;
        b = a;
        a = temporary1 + temporary2 >>> 0;
      }
      hash[0] = hash[0] + a >>> 0;
      hash[1] = hash[1] + b >>> 0;
      hash[2] = hash[2] + c >>> 0;
      hash[3] = hash[3] + d >>> 0;
      hash[4] = hash[4] + e >>> 0;
      hash[5] = hash[5] + f >>> 0;
      hash[6] = hash[6] + g >>> 0;
      hash[7] = hash[7] + h >>> 0;
    }
    return hash.map((word) => word.toString(16).padStart(8, "0")).join("");
  }
  function extractToolPlan(requestedSchema, now = Date.now()) {
    if (!isPlainObject(requestedSchema)) return null;
    let raw;
    try {
      raw = requestedSchema[PLAN_SCHEMA_KEY];
    } catch {
      return null;
    }
    if (!isPlainObject(raw)) return null;
    try {
      const current = typeof now === "function" ? now() : now;
      if (typeof raw.artifactId !== "string" || !raw.artifactId.trim()) return null;
      if (!HASH_PATTERN.test(raw.contentHash) || !HASH_PATTERN.test(raw.planHash)) return null;
      if (!OPERATIONS.has(raw.operation) || !RISKS.has(raw.risk)) return null;
      if (!isPlainObject(raw.normalizedArgs) || !isPlainObject(raw.target)) return null;
      if (!Number.isSafeInteger(raw.expiresAt) || !Number.isFinite(current) || raw.expiresAt <= current) return null;
      return deepFreeze(cloneJson(raw));
    } catch {
      return null;
    }
  }
  function planSessionKey(plan) {
    const payload = {
      artifactId: plan.artifactId,
      contentHash: plan.contentHash,
      operation: plan.operation,
      normalizedTarget: cloneJson(plan.target)
    };
    return sha256Text(JSON.stringify(canonicalize(payload)));
  }
  function decideToolPlan({ tier, plan, sessionAllowed = false }) {
    const risk = plan && plan.risk;
    if (!RISKS.has(risk)) {
      return { decision: "deny", risk: "unknown", allowSession: false, sessionKey: null };
    }
    if (!["readonly", "manual", "auto", "none"].includes(tier)) {
      return { decision: "deny", risk, allowSession: false, sessionKey: null };
    }
    const high = risk === "destructive" || risk === "external";
    if (risk === "read") {
      return { decision: "allow", risk, allowSession: false, sessionKey: null };
    }
    if (tier === "readonly") {
      return { decision: "deny", risk, allowSession: false, sessionKey: null };
    }
    if (sessionAllowed && risk === "write") {
      return {
        decision: "allow",
        risk,
        allowSession: true,
        sessionKey: planSessionKey(plan)
      };
    }
    if (high) {
      return { decision: "ask", risk, allowSession: false, sessionKey: null };
    }
    if (tier === "manual") {
      return {
        decision: "ask",
        risk,
        allowSession: true,
        sessionKey: planSessionKey(plan)
      };
    }
    return { decision: "allow", risk, allowSession: false, sessionKey: null };
  }
  function approvalResult(decision, policy = {}) {
    if (decision === "once" || decision === "allow") {
      return { action: "accept", content: { decision: "once" } };
    }
    if (decision === "session" && policy.allowSession === true) {
      return { action: "accept", content: { decision: "session" } };
    }
    return { action: "decline", content: {} };
  }

  // src/lib/elicitationCoordinator.js
  function isPlainObject2(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
  }
  function cloneVisible(value, seen = /* @__PURE__ */ new Set()) {
    if (value === null || typeof value === "string" || typeof value === "boolean") return value;
    if (typeof value === "number") return Number.isFinite(value) ? value : null;
    if (typeof value !== "object" || seen.has(value)) return void 0;
    seen.add(value);
    let result;
    if (Array.isArray(value)) {
      result = value.map((item) => cloneVisible(item, seen)).filter((item) => item !== void 0);
    } else {
      result = {};
      for (const [key, item] of Object.entries(value)) {
        const cloned = cloneVisible(item, seen);
        if (cloned !== void 0) {
          Object.defineProperty(result, key, {
            value: cloned,
            enumerable: true,
            configurable: true,
            writable: true
          });
        }
      }
    }
    seen.delete(value);
    return result;
  }
  function freezeVisible(value) {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    for (const item of Object.values(value)) freezeVisible(item);
    return Object.freeze(value);
  }
  function cancelResult() {
    return { action: "cancel", content: {} };
  }
  function declineResult() {
    return { action: "decline", content: {} };
  }
  function unavailableResult() {
    return { action: "unavailable", content: {} };
  }
  function normalizeDirectResult(value) {
    if (!isPlainObject2(value) || !["accept", "decline", "cancel"].includes(value.action)) return null;
    const content = isPlainObject2(value.content) ? cloneVisible(value.content) : {};
    return { action: value.action, content };
  }
  function decisionResult(decision, policy) {
    if (decision === "abort" || decision === "cancel") return cancelResult();
    if (decision === "deny" || decision === "decline") return declineResult();
    if (decision === "allow-session") return approvalResult("session", policy);
    return approvalResult(decision, policy);
  }
  function createElicitationCoordinator({
    resolveApproval,
    presentGenericForm,
    now = () => Date.now()
  } = {}) {
    const entries = [];
    const listeners = /* @__PURE__ */ new Set();
    const disposeController = new AbortController();
    let classificationTail = Promise.resolve();
    let sequence = 0;
    let disposed = false;
    function snapshot() {
      return entries.length ? entries[0].record : null;
    }
    function publish() {
      const current = snapshot();
      for (const listener of [...listeners]) {
        try {
          listener(current);
        } catch {
        }
      }
    }
    function removeEntry(entry, result) {
      const index = entries.indexOf(entry);
      if (index < 0) return false;
      entries.splice(index, 1);
      if (entry.signal && entry.abortHandler) {
        entry.signal.removeEventListener("abort", entry.abortHandler);
      }
      if (entry.externalSignal && entry.forwardAbort) {
        entry.externalSignal.removeEventListener("abort", entry.forwardAbort);
      }
      entry.resolve(result);
      if (index === 0) activateHead();
      return true;
    }
    function activateHead() {
      const entry = entries[0];
      if (!entry) {
        publish();
        return;
      }
      if (entry.activated) return;
      entry.activated = true;
      publish();
      if (entries[0] !== entry) return;
      if (entry.plan || typeof presentGenericForm !== "function") return;
      Promise.resolve().then(() => presentGenericForm(entry.record.request, {
        ...entry.record.context,
        signal: entry.signal
      })).then(
        (value) => {
          var _a;
          if (!entries.includes(entry) || ((_a = entry.signal) == null ? void 0 : _a.aborted)) return;
          const direct = normalizeDirectResult(value);
          if (direct) {
            removeEntry(entry, direct);
            return;
          }
          entry.record = freezeVisible({
            ...entry.record,
            presentation: cloneVisible(value)
          });
          if (entries[0] === entry) publish();
        },
        () => {
          if (entries.includes(entry)) removeEntry(entry, declineResult());
        }
      );
    }
    function enqueue(request, context, plan, policy) {
      var _a;
      if (disposed || ((_a = context == null ? void 0 : context.signal) == null ? void 0 : _a.aborted)) return Promise.resolve(cancelResult());
      sequence += 1;
      const contextView = { ...context };
      delete contextView.signal;
      const record = freezeVisible({
        id: `elicitation-${sequence}`,
        request: cloneVisible(request) || {},
        context: cloneVisible(contextView) || {},
        plan,
        policy: cloneVisible(policy),
        presentation: void 0
      });
      return new Promise((resolve) => {
        const controller = new AbortController();
        const entry = {
          record,
          policy: policy || {},
          resolve,
          signal: controller.signal,
          controller,
          externalSignal: (context == null ? void 0 : context.signal) || null,
          forwardAbort: null,
          abortHandler: null,
          plan,
          activated: false
        };
        entry.abortHandler = () => removeEntry(entry, cancelResult());
        entry.signal.addEventListener("abort", entry.abortHandler, { once: true });
        if (entry.externalSignal) {
          entry.forwardAbort = () => controller.abort();
          entry.externalSignal.addEventListener("abort", entry.forwardAbort, { once: true });
        }
        const wasEmpty = entries.length === 0;
        entries.push(entry);
        if (wasEmpty) activateHead();
      });
    }
    async function invoke(strategy, request, context, plan) {
      if (typeof strategy !== "function") return { aborted: false, value: null };
      const controller = new AbortController();
      const sources = [context == null ? void 0 : context.signal, disposeController.signal].filter(Boolean);
      const forwardAbort = () => controller.abort();
      for (const source of sources) source.addEventListener("abort", forwardAbort, { once: true });
      if (sources.some((source) => source.aborted)) controller.abort();
      const signal = controller.signal;
      if (signal.aborted) {
        for (const source of sources) source.removeEventListener("abort", forwardAbort);
        return { aborted: true, value: null };
      }
      const aborted = new Promise((resolve) => {
        signal.addEventListener(
          "abort",
          () => resolve({ aborted: true, value: null }),
          { once: true }
        );
      });
      const called = Promise.resolve().then(() => strategy(request, { ...context, signal, plan })).then(
        (value) => ({ aborted: false, value }),
        (error) => ({ aborted: false, error })
      );
      const outcome = await Promise.race([called, aborted]);
      for (const source of sources) source.removeEventListener("abort", forwardAbort);
      return outcome;
    }
    async function handle(request, context = {}) {
      var _a, _b;
      const predecessor = classificationTail;
      let releaseClassification;
      classificationTail = new Promise((resolve) => {
        releaseClassification = resolve;
      });
      await predecessor;
      let released = false;
      const release = () => {
        if (released) return;
        released = true;
        releaseClassification();
      };
      try {
        if (disposed || ((_a = context == null ? void 0 : context.signal) == null ? void 0 : _a.aborted)) return cancelResult();
        const requestedSchema = isPlainObject2(request) ? request.requestedSchema : null;
        const hasPlanMarker = isPlainObject2(requestedSchema) && Object.prototype.hasOwnProperty.call(requestedSchema, PLAN_SCHEMA_KEY);
        const plan = hasPlanMarker ? extractToolPlan(requestedSchema, now) : null;
        if (hasPlanMarker && !plan) return declineResult();
        if (!plan) {
          if (typeof presentGenericForm !== "function") return declineResult();
          const pending = enqueue(request, context, null, null);
          release();
          return await pending;
        }
        const outcome = await invoke(resolveApproval, request, context, plan);
        if (outcome.aborted || ((_b = context == null ? void 0 : context.signal) == null ? void 0 : _b.aborted)) return cancelResult();
        if (outcome.error) return (context == null ? void 0 : context.hostApproval) ? unavailableResult() : declineResult();
        const direct = normalizeDirectResult(outcome.value);
        if (direct) {
          if (plan && direct.action === "accept") {
            return approvalResult(direct.content.decision, { allowSession: false });
          }
          return direct;
        }
        if (plan && isPlainObject2(outcome.value)) {
          if (outcome.value.decision === "allow") return approvalResult("once", outcome.value);
          if (outcome.value.decision === "deny") return declineResult();
          if (outcome.value.decision !== "ask") return declineResult();
          const policy = (context == null ? void 0 : context.hostApproval) ? { ...outcome.value, allowSession: false } : outcome.value;
          const pending = enqueue(request, context, plan, policy);
          release();
          return await pending;
        }
        return declineResult();
      } finally {
        release();
      }
    }
    function subscribe(listener) {
      if (typeof listener !== "function" || disposed) return () => {
      };
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
    function resolveVisible(result) {
      var _a, _b;
      if (!entries.length || !isPlainObject2(result)) return false;
      const entry = entries[0];
      const suppliedId = (_b = (_a = result.id) != null ? _a : result.requestId) != null ? _b : result.elicitationId;
      if (suppliedId === void 0 || suppliedId !== entry.record.id) return false;
      let direct = normalizeDirectResult(result);
      if (direct && entry.record.plan && direct.action === "accept") {
        direct = approvalResult(direct.content.decision, entry.policy);
      }
      const response = direct || decisionResult(result.decision, entry.policy);
      return removeEntry(entry, response);
    }
    function cancelAll() {
      const pending = entries.splice(0);
      for (const entry of pending) {
        if (entry.signal && entry.abortHandler) {
          entry.signal.removeEventListener("abort", entry.abortHandler);
        }
        if (entry.externalSignal && entry.forwardAbort) {
          entry.externalSignal.removeEventListener("abort", entry.forwardAbort);
        }
        entry.controller.abort();
        entry.resolve(cancelResult());
      }
      publish();
    }
    function dispose() {
      if (disposed) return;
      disposed = true;
      disposeController.abort();
      const pending = entries.splice(0);
      listeners.clear();
      for (const entry of pending) {
        if (entry.signal && entry.abortHandler) {
          entry.signal.removeEventListener("abort", entry.abortHandler);
        }
        if (entry.externalSignal && entry.forwardAbort) {
          entry.externalSignal.removeEventListener("abort", entry.forwardAbort);
        }
        entry.controller.abort();
        entry.resolve(cancelResult());
      }
    }
    return { handle, snapshot, subscribe, resolveVisible, cancelAll, dispose };
  }

  // src/lib/hostConversation.js
  init_cep_runtime_inject();
  function conversationApi(getHost) {
    const host = typeof getHost === "function" ? getHost() : null;
    const conversations = host && host.mcp && host.mcp.conversations;
    if (!conversations) return null;
    return conversations;
  }
  function rebindError(id) {
    const error = new Error(`CEP host conversation ${id || "unknown"} could not be rebound after the host API changed`);
    error.code = "CEP_HOST_CONVERSATION_REBIND_FAILED";
    return error;
  }
  function createHostConversation({ getHost, getWorkContext } = {}) {
    let current = null;
    let currentApi = null;
    let activeTurn = null;
    function turnHeldError() {
      return Object.assign(new Error("The current turn has not confirmed completion."), { code: "TURN_STILL_ACTIVE" });
    }
    async function startTurn(turnId) {
      if (activeTurn) throw turnHeldError();
      const api = conversationApi(getHost);
      if (!current || typeof (api == null ? void 0 : api.startTurn) !== "function") throw rebindError(current == null ? void 0 : current.id);
      bindCurrent(api);
      const turn = { conversationId: current.id, turnId, api };
      activeTurn = turn;
      try {
        const conversation = await api.startTurn(turn.conversationId, turnId);
        if (!conversation) throw rebindError(turn.conversationId);
        current = conversation;
        return turn;
      } catch (error) {
        if (activeTurn === turn) activeTurn = null;
        throw error;
      }
    }
    async function endTurn(turn) {
      if (!turn || activeTurn !== turn) return false;
      if (!turn.ending) {
        turn.ending = Promise.resolve().then(() => turn.api.endTurn(turn.conversationId, turn.turnId)).then((ended) => {
          if (!ended) throw turnHeldError();
          if (activeTurn === turn) activeTurn = null;
          return true;
        }).catch((error) => {
          turn.ending = null;
          throw error;
        });
      }
      return turn.ending;
    }
    function bindCurrent(conversations) {
      if (!current) return null;
      if (currentApi === conversations) return current;
      if (!conversations || typeof conversations.getById !== "function") throw rebindError(current.id);
      const rebound = conversations.getById(current.id);
      if (!rebound) throw rebindError(current.id);
      current = rebound;
      currentApi = conversations;
      return current;
    }
    function ensureConversation({ label, approvalTier, expertGuidance, workDir } = {}) {
      const conversations = conversationApi(getHost);
      if (!conversations) {
        if (current) throw rebindError(current.id);
        current = null;
        currentApi = null;
        return null;
      }
      if (current) return bindCurrent(conversations);
      if (typeof conversations.create !== "function") return null;
      current = null;
      currentApi = conversations;
      const supplied = getWorkContext == null ? void 0 : getWorkContext();
      const workContext = workDir === void 0 ? supplied : { ...supplied, workDir };
      current = conversations.create({
        label,
        ...workContext ? { workDir: workContext.workDir, instanceId: workContext.instanceId } : {},
        policy: {
          approvalTier,
          expertGuidance: expertGuidance !== false
        }
      }) || null;
      if (!current) currentApi = null;
      return current;
    }
    function updatePolicy(patch = {}) {
      if (!current) return null;
      const conversations = conversationApi(getHost);
      if (!conversations || typeof conversations.update !== "function") throw rebindError(current.id);
      bindCurrent(conversations);
      const updated = conversations.update(current.id, patch);
      if (!updated) throw rebindError(current.id);
      current = updated;
      return current;
    }
    function closeConversation() {
      if (!current) return false;
      if (activeTurn) throw turnHeldError();
      const closing = current;
      const conversations = conversationApi(getHost);
      if (!conversations || typeof conversations.close !== "function") throw rebindError(closing.id);
      bindCurrent(conversations);
      const closed = conversations.close(closing.id);
      if (!closed) throw rebindError(closing.id);
      current = null;
      currentApi = null;
      return true;
    }
    function currentPath() {
      return current && current.path ? current.path : null;
    }
    function currentId() {
      return current && current.id ? current.id : null;
    }
    function currentConversation() {
      return current;
    }
    return {
      ensureConversation,
      updatePolicy,
      closeConversation,
      currentPath,
      currentId,
      currentConversation,
      startTurn,
      endTurn,
      currentTurn: () => activeTurn
    };
  }

  // src/lib/hostApprovalBridge.js
  init_cep_runtime_inject();
  function fallbackPlan(item) {
    const source = String(item && item.id || "host-approval");
    const hex = Array.from(source).map((character) => character.charCodeAt(0).toString(16)).join("");
    const digest = (hex + "0".repeat(64)).slice(0, 64);
    const risk = String(item && item.risk || "") === "destructive" ? "destructive" : String(item && item.risk || "") === "read-only" ? "read" : "write";
    const summary = item && item.summary && typeof item.summary === "object" ? item.summary : {};
    return {
      artifactId: `host-${String(item && item.tool || "unknown")}`,
      contentHash: digest,
      planHash: digest,
      operation: "execute",
      risk,
      normalizedArgs: {
        code: typeof summary.code === "string" ? summary.code : "",
        undo_group_name: summary.undo_group_name === void 0 ? null : summary.undo_group_name,
        checkpoint_label: summary.checkpoint_label === void 0 ? null : summary.checkpoint_label
      },
      target: { tool: String(item && item.tool || "unknown") },
      expiresAt: Date.now() + 10 * 60 * 1e3
    };
  }
  function summaryLines(summary) {
    const value = summary && typeof summary === "object" ? summary : {};
    const retry = value.recoveryId ? `Retry: ${value.recoveryId} (${value.retryMode === "continue" ? "continue" : `restore checkpoint ${value.restoreCheckpointId || "unavailable"}`})` : "";
    return [
      value.code ? `Code: ${String(value.code).slice(0, 200)}` : "",
      value.undo_group_name ? `Undo group: ${value.undo_group_name}` : "",
      value.checkpoint_label ? `Checkpoint: ${value.checkpoint_label}` : "",
      retry
    ].filter(Boolean);
  }
  function approvalRequestFor(item) {
    const tool = String(item && item.tool || "unknown");
    const risk = String(item && item.risk || "unknown");
    const lines = [
      `Approve After Effects tool action ${tool} (${risk})?`,
      ...summaryLines(item && item.summary)
    ];
    return {
      method: "elicitation/create",
      message: lines.join("\n"),
      requestedSchema: Object.freeze({
        type: "object",
        [PLAN_SCHEMA_KEY]: item && item.plan ? item.plan : fallbackPlan(item)
      })
    };
  }
  function removeListener(emitter, listener) {
    if (typeof emitter.off === "function") emitter.off("request", listener);
    else if (typeof emitter.removeListener === "function") emitter.removeListener("request", listener);
  }
  function createHostApprovalBridge() {
    let binding = null;
    function detach() {
      if (!binding) return;
      const prior = binding;
      binding = null;
      removeListener(prior.approvals, prior.listener);
      for (const controller of prior.controllers) controller.abort();
      prior.controllers.clear();
    }
    function attach({ approvals, coordinator, resolveConversationContext } = {}) {
      if (!approvals || typeof approvals.on !== "function" || !coordinator || typeof coordinator.handle !== "function" || typeof resolveConversationContext !== "function") {
        detach();
        return detach;
      }
      if (binding && binding.approvals === approvals && binding.coordinator === coordinator && binding.resolveConversationContext === resolveConversationContext) return detach;
      detach();
      const controllers = /* @__PURE__ */ new Set();
      const nextBinding = {
        approvals,
        coordinator,
        resolveConversationContext,
        controllers,
        listener: null
      };
      const listener = (item) => {
        const context = resolveConversationContext(item && item.conversationId, item);
        if (!context) return;
        const controller = new AbortController();
        controllers.add(controller);
        controller.signal.addEventListener("abort", () => {
          approvals.resolve(item.id, "cancel");
        }, { once: true });
        Promise.resolve(coordinator.handle(approvalRequestFor(item), {
          ...context,
          hostApproval: true,
          conversationId: item.conversationId,
          approvalId: item.id,
          signal: controller.signal
        })).then((result) => {
          if (binding !== nextBinding || controller.signal.aborted) return;
          const decision = result && result.action === "accept" ? "accept" : result && result.action === "cancel" ? "cancel" : result && result.action === "decline" ? "decline" : "unavailable";
          approvals.resolve(item.id, decision);
        }, () => {
          if (binding === nextBinding && !controller.signal.aborted) {
            approvals.resolve(item.id, "unavailable");
          }
        }).finally(() => controllers.delete(controller));
      };
      nextBinding.listener = listener;
      binding = nextBinding;
      approvals.on("request", listener);
      return detach;
    }
    return { attach, detach };
  }

  // src/app/App.jsx
  var import_jsx_runtime32 = __toESM(require_jsx_runtime(), 1);
  var T = {
    zh: {
      connected: "\u670D\u52A1\u8FD0\u884C\u4E2D",
      starting: "\u6B63\u5728\u542F\u52A8...",
      error: "\u670D\u52A1\u6545\u969C",
      paused: "\u5DF2\u6682\u505C \u2014 AI \u64CD\u4F5C\u5DF2\u88AB\u62E6\u622A",
      pauseAll: "\u6682\u505C\u6240\u6709 AI \u64CD\u4F5C",
      resume: "\u6062\u590D",
      activity: "\u6D3B\u52A8",
      tools: "\u5DE5\u5177",
      settings: "\u8BBE\u7F6E",
      actEmptyT: "\u8FD8\u6CA1\u6709\u64CD\u4F5C\u8BB0\u5F55",
      actEmptyB: "AI \u5BA2\u6237\u7AEF\u6267\u884C\u7684\u6BCF\u4E2A AE \u64CD\u4F5C\u90FD\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",
      regenTitle: "\u91CD\u65B0\u751F\u6210\u8BBF\u95EE Token\uFF1F",
      regenBody: "\u6240\u6709\u5DF2\u8FDE\u63A5\u7684 AI \u5BA2\u6237\u7AEF\u4F1A\u7ACB\u5373\u5931\u53BB\u8BBF\u95EE\u6743\u9650\uFF0C\u9700\u8981\u91CD\u542F\u5B83\u4EEC\u624D\u80FD\u91CD\u65B0\u8FDE\u63A5\u3002",
      regenConfirm: "\u91CD\u65B0\u751F\u6210",
      approvalSyncError: "\u5BA1\u6279\u6863\u4F4D\u672A\u540C\u6B65\uFF0C\u8BF7\u91CD\u8F7D\u9762\u677F\u540E\u518D\u64CD\u4F5C",
      cancel: "\u53D6\u6D88"
    },
    en: {
      connected: "Service running",
      starting: "Starting...",
      error: "Service error",
      paused: "Paused \u2014 AI actions are blocked",
      pauseAll: "Pause all AI actions",
      resume: "Resume",
      activity: "Activity",
      tools: "Tools",
      settings: "Settings",
      actEmptyT: "No activity yet",
      actEmptyB: "Every AE operation by an AI client will appear here.",
      regenTitle: "Regenerate access token?",
      regenBody: "Every connected AI client loses access immediately and must be restarted to reconnect.",
      regenConfirm: "Regenerate",
      approvalSyncError: "Approval mode is not synced. Reload the panel before continuing.",
      cancel: "Cancel"
    }
  };
  var pkgVersion = package_default.version;
  var PANEL_CONVERSATION = { label: "panel", approvalTier: "manual" };
  function readPref(key, fallback) {
    try {
      const v = window.localStorage.getItem(key);
      return v || fallback;
    } catch (e) {
      return fallback;
    }
  }
  function writePref(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
    }
  }
  function cepRequire2(mod) {
    if (window.cep_node && window.cep_node.require) return window.cep_node.require(mod);
    if (window.require) return window.require(mod);
    return null;
  }
  function Shell({ cs: cs2 }) {
    const { lang, setLang } = useLang();
    const t = T[lang];
    const [tab, setTab] = import_react36.default.useState("activity");
    const [status, setStatus] = import_react36.default.useState({ state: "starting", port: DEFAULT_PORT, error: null });
    const [workDir, setWorkDir] = import_react36.default.useState("");
    const [workDirError, setWorkDirError] = import_react36.default.useState("");
    const [paused, setPaused] = import_react36.default.useState(false);
    const [logs, setLogs] = import_react36.default.useState([]);
    const panelLogRef = import_react36.default.useRef(null);
    const ctrl = import_react36.default.useRef(null);
    const getHost = import_react36.default.useCallback(() => ctrl.current ? ctrl.current.getHost() : null, []);
    const hostConversation = import_react36.default.useMemo(() => createHostConversation({
      getHost,
      getWorkContext: () => {
        var _a, _b;
        return (_b = (_a = getHost()) == null ? void 0 : _a.getInstanceInfo) == null ? void 0 : _b.call(_a);
      }
    }), [getHost]);
    const hostApprovalBridge = import_react36.default.useMemo(() => createHostApprovalBridge(), []);
    const [hostConversationError, setHostConversationError] = import_react36.default.useState("");
    const runHostConversationSync = import_react36.default.useCallback((operation) => {
      var _a;
      try {
        const value = operation();
        setHostConversationError("");
        return value;
      } catch (error) {
        const message = (error == null ? void 0 : error.message) || String(error);
        setHostConversationError(message);
        (_a = panelLogRef.current) == null ? void 0 : _a.call(panelLogRef, `Host conversation sync failed: ${message}`);
        return null;
      }
    }, []);
    const [wizardDone, setWizardDone] = import_react36.default.useState(() => isWizardDone(window.localStorage));
    const [wizStep, setWizStep] = import_react36.default.useState(1);
    const [drawerOpen, setDrawerOpen] = import_react36.default.useState(false);
    const [connInfo, setConnInfo] = import_react36.default.useState(null);
    const [diagnostics, setDiagnostics] = import_react36.default.useState(null);
    const { events, clear } = useActivity(getHost);
    const [clients, setClients] = import_react36.default.useState([]);
    const [mcpSessions, setMcpSessions] = import_react36.default.useState([]);
    const [confirmRegen, setConfirmRegen] = import_react36.default.useState(false);
    const [tokenEpoch, setTokenEpoch] = import_react36.default.useState(0);
    const platform = import_react36.default.useMemo(() => createPlatformAdapter(), []);
    const [logLevel, setLogLevel] = import_react36.default.useState(() => readPref("ae_mcp_log_level", "info"));
    const logLevelRef = import_react36.default.useRef(logLevel);
    logLevelRef.current = logLevel;
    const elicitationCoordinator = import_react36.default.useMemo(() => createElicitationCoordinator({
      resolveApproval: (_request, { plan }) => decideToolPlan({
        tier: PANEL_CONVERSATION.approvalTier,
        plan
      }),
      // Generic MCP elicitation reaches the visible question form (#219); only
      // schemas the form cannot faithfully render are declined. Permission tier
      // is deliberately not consulted: automatic modes never answer questions.
      presentGenericForm: (request) => {
        const built = questionsFromElicitationSchema(
          request && request.message,
          request && request.requestedSchema
        );
        if (!built.ok) return { action: "decline", content: {} };
        return {
          kind: "question-form",
          title: request && request.message || "",
          questions: built.questions
        };
      }
    }), []);
    const [toolApproval, setToolApproval] = import_react36.default.useState(() => elicitationCoordinator.snapshot());
    import_react36.default.useEffect(() => elicitationCoordinator.subscribe(setToolApproval), [elicitationCoordinator]);
    import_react36.default.useEffect(() => () => {
      elicitationCoordinator.dispose();
    }, [elicitationCoordinator]);
    import_react36.default.useEffect(() => {
      const guard = createPanelFileDropGuard({ target: window });
      return guard.dispose;
    }, []);
    import_react36.default.useEffect(() => {
      if (status.state !== "ok") return;
      runHostConversationSync(() => hostConversation.ensureConversation(PANEL_CONVERSATION));
    }, [hostConversation, runHostConversationSync, status.state]);
    const resolveHostConversationContext = import_react36.default.useCallback((conversationId) => {
      const current = hostConversation.currentConversation();
      if (!current || current.id !== conversationId) return null;
      return {
        conversationId,
        conversationLabel: current.label || PANEL_CONVERSATION.label
      };
    }, [hostConversation]);
    import_react36.default.useEffect(() => {
      if (status.state !== "ok") {
        hostApprovalBridge.detach();
        return void 0;
      }
      const host = getHost();
      const approvals = host && host.mcp && host.mcp.approvals;
      hostApprovalBridge.attach({
        approvals,
        coordinator: elicitationCoordinator,
        resolveConversationContext: resolveHostConversationContext
      });
      return () => hostApprovalBridge.detach();
    }, [elicitationCoordinator, getHost, hostApprovalBridge, resolveHostConversationContext, status.state]);
    const checkPanelUpdate = import_react36.default.useMemo(() => createPanelUpdateChecker({ requestJson: platform.requestJson, readPref, writePref }), [platform]);
    const [panelUpdate, setPanelUpdate] = import_react36.default.useState({ status: "checking" });
    const [panelRecheck, setPanelRecheck] = import_react36.default.useState(0);
    const [dismissedRelease, setDismissedRelease] = import_react36.default.useState(() => readPref(PANEL_UPDATE_DISMISSED, ""));
    import_react36.default.useEffect(() => {
      let alive = true;
      setPanelUpdate({ status: "checking" });
      checkPanelUpdate(pkgVersion, { force: panelRecheck > 0 }).then((result) => {
        if (alive) setPanelUpdate(result);
      });
      return () => {
        alive = false;
      };
    }, [checkPanelUpdate, panelRecheck]);
    const openPanelRelease = () => openExternal(panelUpdate.url, { onFailure: () => {
      setTab("settings");
      setPanelUpdate((value) => ({ ...value, openFailed: true }));
    } });
    const extRoot = import_react36.default.useMemo(() => readCepSystemPath({ cs: cs2, platform }), [cs2, platform]);
    const hostPortRef = import_react36.default.useRef(status.port);
    hostPortRef.current = status.port;
    const mcp = import_react36.default.useMemo(() => createMcpClient({
      extRoot,
      getHost,
      getPort: () => hostPortRef.current,
      getConversation: () => hostConversation.ensureConversation(PANEL_CONVERSATION)
    }), [extRoot, getHost, hostConversation]);
    const toolsApi = import_react36.default.useMemo(() => createToolsApi(mcp), [mcp]);
    import_react36.default.useEffect(() => () => mcp.stop(), [mcp]);
    const applyWorkDirectory = async (directory) => {
      try {
        setWorkDir(await ctrl.current.refreshWorkDirectory(directory));
        setWorkDirError("");
        runHostConversationSync(() => {
          hostConversation.closeConversation();
          return hostConversation.ensureConversation(PANEL_CONVERSATION);
        });
      } catch (error) {
        setWorkDirError(error.message || String(error));
      }
    };
    const pushLog = import_react36.default.useCallback((m) => {
      const message = String(m != null ? m : "");
      const host = getHost();
      try {
        if (host && host.hostLog && typeof host.hostLog.record === "function") {
          const level = /error|failed|exception/i.test(message) ? "error" : /warn|timeout|unavailable/i.test(message) ? "warn" : "info";
          host.hostLog.record({ source: "panel", level, message });
        }
      } catch (error) {
      }
      if (!keepLogLine(logLevelRef.current, message)) return;
      setLogs((xs) => [...xs.slice(-199), `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] ${message}`]);
    }, [getHost]);
    panelLogRef.current = pushLog;
    const exportLogs = import_react36.default.useCallback(async () => {
      var _a;
      try {
        const host = getHost();
        let diagnosticItems;
        let diagnosticsError = null;
        try {
          diagnosticItems = await runDiagnostics({
            getHost,
            port: status.port,
            fs: cepRequire2("fs"),
            fetchImpl: window.fetch.bind(window),
            platform
          });
        } catch (error) {
          diagnosticsError = (error == null ? void 0 : error.message) || String(error);
        }
        const safeValue = (read, fallback = void 0) => {
          try {
            return read();
          } catch (error) {
            return fallback;
          }
        };
        const connection = host && typeof host.getConnectionInfo === "function" ? safeValue(() => host.getConnectionInfo(), {}) : connInfo || {};
        const hostLog = host && host.hostLog;
        const hostLogStats = hostLog && typeof hostLog.stats === "function" ? safeValue(() => hostLog.stats(), {}) || {} : {};
        const logsDir = hostLogStats.dir || platform.paths.logsRoot;
        const processApi = ((_a = window.cep_node) == null ? void 0 : _a.process) || globalThis.process || {};
        let aeApp = {};
        try {
          const env = cs2.getHostEnvironment ? cs2.getHostEnvironment() || {} : {};
          for (const key of ["appName", "appId", "appVersion", "appLocale", "appUILocale", "isAppOnline"]) {
            if (env[key] !== void 0) aeApp[key] = env[key];
          }
        } catch (error) {
          aeApp = {};
        }
        let cepVersion = "-";
        try {
          const apiVersion = cs2.getCurrentApiVersion ? cs2.getCurrentApiVersion() : null;
          const parts = [apiVersion == null ? void 0 : apiVersion.major, apiVersion == null ? void 0 : apiVersion.minor, apiVersion == null ? void 0 : apiVersion.micro];
          if (parts.every((part) => part !== void 0 && part !== null && part !== "")) cepVersion = parts.join(".");
        } catch (error) {
        }
        const osInfo = { platform: platform.id || "-" };
        const text = buildLogExport({
          panelLogs: logs,
          hostInfo: {
            hostVersion: connection.hostVersion || "-",
            aeApp,
            cepVersion,
            os: osInfo,
            hostNode: hostLogStats.nodeVersion || processApi.version || "-",
            chromiumUa: navigator.userAgent || "-",
            pluginPort: connection.port || status.port,
            logsDir,
            logLevel: logLevelRef.current
          },
          hostActivity: host && host.activity && typeof host.activity.list === "function" ? safeValue(() => host.activity.list()) : void 0,
          hostLogMemory: hostLog && typeof hostLog.tail === "function" ? safeValue(() => hostLog.tail(500)) : void 0,
          hostLogDisk: hostLog && typeof hostLog.readFileTail === "function" ? safeValue(() => hostLog.readFileTail({ days: 2, lines: 500 })) : void 0,
          diagnostics: diagnosticItems,
          diagnosticsError,
          version: pkgVersion
        });
        const file = writeLogExport({ text, fileName: exportFileName() });
        revealInExplorer(file, void 0, (err) => pushLog("Log export reveal failed: " + (err && err.message ? err.message : String(err))));
        pushLog("Log exported: " + file);
      } catch (e) {
        pushLog("Log export failed: " + (e && e.message ? e.message : String(e)));
      }
    }, [
      logs,
      connInfo,
      pushLog,
      getHost,
      platform,
      status.port,
      cs2
    ]);
    const undoToPreviousCheckpoint = import_react36.default.useCallback(async () => {
      try {
        await revertToPreviousCheckpoint(mcp);
        pushLog("Reverted to previous checkpoint");
      } catch (e) {
        pushLog("Checkpoint revert failed: " + (e && e.message ? e.message : String(e)));
      }
    }, [mcp, pushLog]);
    import_react36.default.useEffect(() => {
      const port = loadSavedPort(window.localStorage) || DEFAULT_PORT;
      ctrl.current = createHostController({
        cs: cs2,
        platform,
        extensionRoot: extRoot,
        onStatus: (state, p, error) => {
          var _a, _b, _c;
          setStatus({ state, port: p, error: error || null });
          if (state === "ok") {
            setWorkDir(((_c = (_b = (_a = ctrl.current) == null ? void 0 : _a.getHost()) == null ? void 0 : _b.getInstanceInfo) == null ? void 0 : _c.call(_b).workDir) || "");
            savePort(window.localStorage, p);
            pushLog("Host ready on 127.0.0.1:" + p);
          }
          if (state === "error") pushLog("Error: " + (error || "unknown"));
        },
        onLog: pushLog
      });
      ctrl.current.start(port);
    }, [cs2, extRoot, platform, pushLog]);
    import_react36.default.useEffect(() => {
      if (!drawerOpen) return void 0;
      const update = () => {
        const h = getHost();
        if (h && h.getConnectionInfo) setConnInfo(h.getConnectionInfo());
      };
      update();
      const i = setInterval(update, 3e3);
      return () => clearInterval(i);
    }, [drawerOpen, getHost]);
    import_react36.default.useEffect(() => {
      if (tab !== "settings") return void 0;
      const update = () => {
        const h = getHost();
        if (h && h.getClients) setClients(h.getClients());
        if (h && h.getMcpSessions) setMcpSessions(h.getMcpSessions());
        if (h && h.getConnectionInfo) setConnInfo(h.getConnectionInfo());
      };
      update();
      const i = setInterval(update, 4e3);
      return () => clearInterval(i);
    }, [tab, getHost]);
    const runDiag = import_react36.default.useCallback(async () => {
      setDiagnostics("running");
      try {
        const items = await runDiagnostics({
          getHost,
          port: status.port,
          fs: cepRequire2("fs"),
          fetchImpl: window.fetch.bind(window),
          platform
        });
        setDiagnostics(items);
      } catch (e) {
        setDiagnostics([{ id: "host-listening", ok: false, detail: String(e && e.message), fixHint: { zh: "\u8BCA\u65AD\u6267\u884C\u5931\u8D25\uFF0C\u91CD\u542F\u9762\u677F\u540E\u91CD\u8BD5\u3002", en: "Diagnostics failed to run; reload the panel and retry." } }]);
      }
    }, [getHost, platform, status.port]);
    const togglePause = () => {
      const host = getHost();
      if (!host || typeof host.setPaused !== "function") {
        pushLog("Pause unavailable: host not running");
        return;
      }
      const next = !paused;
      host.setPaused(next);
      setPaused(next);
      pushLog(next ? "Paused: /exec is blocked" : "Resumed");
    };
    const applyPort = (p) => {
      const port = parseInt(p, 10);
      if (!isValidPort(port)) {
        setStatus((s) => ({ ...s, state: "error", error: "Invalid port" }));
        pushLog("Invalid port");
        return;
      }
      hostConversation.closeConversation();
      if (ctrl.current) ctrl.current.restart(port);
    };
    const finishWizard = () => {
      markWizardDone(window.localStorage);
      setWizardDone(true);
    };
    const externalMcpReady = status.state === "ok";
    const mcpConfigStr = externalMcpReady ? JSON.stringify(httpConfigFor("claude-desktop", status.port, extRoot), null, 2) : "";
    const wizard = useWizardWiring({
      lang,
      platform,
      port: status.port,
      fetchImpl: window.fetch.bind(window)
    });
    if (!wizardDone) {
      return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        WizardScreen,
        {
          step: wizStep,
          lang,
          onLangChange: setLang,
          extensionRoot: extRoot,
          mcpReady: externalMcpReady,
          port: status.port,
          onNext: () => setWizStep((s) => Math.min(2, s + 1)),
          onBack: () => setWizStep((s) => Math.max(1, s - 1)),
          onCopy: (text) => copyWizardConfig(copyText, mcpConfigStr, text),
          onDone: finishWizard,
          onSkip: finishWizard,
          ...wizard.props
        }
      );
    }
    const statusForBar = hostConversationError ? "error" : paused ? "paused" : status.state === "ok" ? "connected" : status.state === "starting" ? "waiting" : "error";
    const tabs = [
      { id: "activity", icon: "list-checks", label: t.activity },
      { id: "tools", icon: "wrench", label: t.tools },
      { id: "settings", icon: "settings", label: t.settings }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_react36.default.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        StatusBar,
        {
          status: statusForBar,
          label: hostConversationError ? `${t.error} \xB7 ${t.approvalSyncError}` : paused ? t.paused : status.state === "ok" ? `${t.connected} \xB7 127.0.0.1:${status.port}` : status.state === "error" ? `${t.error} \xB7 ${status.error || ""}` : t.starting,
          onStatusClick: () => {
            setDrawerOpen(true);
          },
          onTogglePause: togglePause,
          onSettings: () => setTab("settings"),
          pauseTitle: t.pauseAll,
          resumeTitle: t.resume,
          settingsTitle: t.settings
        }
      ),
      showPanelUpdate(panelUpdate, dismissedRelease) ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        PanelUpdateBanner,
        {
          update: panelUpdate,
          lang,
          onOpen: openPanelRelease,
          onDismiss: () => {
            writePref(PANEL_UPDATE_DISMISSED, panelUpdate.latest);
            setDismissedRelease(panelUpdate.latest);
          }
        }
      ) : null,
      /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { style: { flex: 1, minHeight: 0, display: "flex", flexDirection: "column", position: "relative" }, children: [
        tab === "activity" ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
          ActivityScreen,
          {
            events,
            lang,
            onClear: clear,
            onUndoCheckpoint: undoToPreviousCheckpoint,
            emptyTitle: t.actEmptyT,
            emptyCaption: t.actEmptyB
          }
        ) : null,
        tab === "tools" ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
          ToolsScreen,
          {
            api: toolsApi,
            lang,
            port: status.port
          }
        ) : null,
        tab === "settings" ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
          SettingsScreen,
          {
            lang,
            onLangChange: setLang,
            port: status.port,
            onApplyPort: applyPort,
            workDir,
            workDirError,
            onApplyWorkDir: (value) => applyWorkDirectory(String(value || "").trim()),
            onResetWorkDir: () => applyWorkDirectory(null),
            onBrowseWorkDir: () => {
              var _a;
              try {
                const directory = chooseWorkDirectory((_a = window.cep) == null ? void 0 : _a.fs, {
                  title: lang === "zh" ? "\u9009\u62E9\u5DE5\u4F5C\u76EE\u5F55" : "Choose work directory",
                  initialPath: workDir
                });
                if (directory) applyWorkDirectory(directory);
              } catch (error) {
                setWorkDirError(error.message || String(error));
              }
            },
            mcpConfig: mcpConfigStr,
            mcpReady: externalMcpReady,
            logs,
            clients,
            mcpSessions,
            extensionRoot: extRoot,
            onBlockClient: (label, v) => {
              const h = getHost();
              if (h && h.setClientBlocked) {
                h.setClientBlocked(label, v);
                if (h.getClients) setClients(h.getClients());
                pushLog((v ? "Blocked client: " : "Unblocked client: ") + label);
              }
            },
            onBlockMcpClient: (name, v) => {
              const h = getHost();
              if (h && h.setClientBlocked) {
                h.setClientBlocked(name, v);
                if (h.getMcpSessions) setMcpSessions(h.getMcpSessions());
                pushLog((v ? "Blocked MCP client: " : "Unblocked MCP client: ") + name);
              }
            },
            onRegenToken: () => setConfirmRegen(true),
            hostVersion: connInfo && connInfo.hostVersion || "-",
            panelUpdate,
            onCheckPanelUpdate: () => setPanelRecheck((value) => value + 1),
            onOpenPanelRelease: openPanelRelease,
            logLevel,
            onLogLevel: (v) => {
              setLogLevel(v);
              writePref("ae_mcp_log_level", v);
            },
            onExportLogs: exportLogs,
            onRerunWizard: () => {
              clearWizardDone(window.localStorage);
              setWizStep(1);
              setWizardDone(false);
            }
          },
          tokenEpoch
        ) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(TabBar, { tabs, active: tab, onChange: setTab }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        ConnectionDrawer,
        {
          open: drawerOpen,
          onClose: () => setDrawerOpen(false),
          lang,
          info: connInfo || {},
          diagnostics: Array.isArray(diagnostics) ? diagnostics : [],
          copyReady: externalMcpReady,
          connecting: status.state === "starting",
          onDiagnose: runDiag,
          onCopyConfig: () => copyText(mcpConfigStr),
          onRestart: () => applyPort(status.port)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        ConfirmDialog,
        {
          open: confirmRegen,
          danger: true,
          title: t.regenTitle,
          body: t.regenBody,
          confirmLabel: t.regenConfirm,
          cancelLabel: t.cancel,
          onCancel: () => setConfirmRegen(false),
          onConfirm: () => {
            const h = getHost();
            if (h && h.regenerateToken) {
              h.regenerateToken((err) => {
                pushLog(err ? "Token regeneration failed: " + err.message : "Token regenerated");
              });
            }
            setConfirmRegen(false);
            setTokenEpoch((n) => n + 1);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        ToolApprovalDialog,
        {
          record: toolApproval && toolApproval.plan ? toolApproval : null,
          lang,
          onResolve: (result) => elicitationCoordinator.resolveVisible(result)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        QuestionFormDialog,
        {
          record: toolApproval && !toolApproval.plan ? toolApproval : null,
          lang,
          onResolve: (result) => elicitationCoordinator.resolveVisible(result)
        }
      )
    ] });
  }
  function App({ cs: cs2 }) {
    const readWorker = import_react36.default.useMemo(() => {
      try {
        return createPlatformAdapter().completeSpawnEnv().AE_MCP_INSTANCE_ROLE === "worker";
      } catch {
        return false;
      }
    }, []);
    if (readWorker) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(LangProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Shell, { cs: cs2 }) });
  }

  // src/main.jsx
  var import_jsx_runtime33 = __toESM(require_jsx_runtime(), 1);
  var cs = new window.CSInterface();
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime33.jsx)(App, { cs }));
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/defaultAttributes.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/createLucideIcon.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/archive-restore.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/archive.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/arrow-up.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/book-open.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/box.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/brain.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/check.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-down.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-right.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-alert.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-slash.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/copy.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/download.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/external-link.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/eye-off.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/eye.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/file-text.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/github.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/globe.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/history.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/info.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/list-checks.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/list.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/message-square.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/pause.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/pencil.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/play.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/plug.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/plus.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/rotate-cw.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/search.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/send.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/settings.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/shield-alert.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/shield.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/sparkles.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/square.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/stethoscope.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/trash-2.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/triangle-alert.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/undo-2.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/wrench.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/x.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/zap.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.453.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
