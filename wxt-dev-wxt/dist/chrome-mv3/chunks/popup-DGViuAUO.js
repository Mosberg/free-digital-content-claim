(function () {
  const c = document.createElement("link").relList;
  if (c && c.supports && c.supports("modulepreload")) return;
  for (const h of document.querySelectorAll('link[rel="modulepreload"]')) o(h);
  new MutationObserver((h) => {
    for (const m of h)
      if (m.type === "childList")
        for (const y of m.addedNodes)
          y.tagName === "LINK" && y.rel === "modulepreload" && o(y);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(h) {
    const m = {};
    return (
      h.integrity && (m.integrity = h.integrity),
      h.referrerPolicy && (m.referrerPolicy = h.referrerPolicy),
      h.crossOrigin === "use-credentials"
        ? (m.credentials = "include")
        : h.crossOrigin === "anonymous"
          ? (m.credentials = "omit")
          : (m.credentials = "same-origin"),
      m
    );
  }
  function o(h) {
    if (h.ep) return;
    h.ep = !0;
    const m = r(h);
    fetch(h.href, m);
  }
})();
try {
} catch (i) {
  console.error("[wxt] Failed to initialize plugins", i);
}
function jh(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default")
    ? i.default
    : i;
}
var ro = { exports: {} },
  $l = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var nh;
function rv() {
  if (nh) return $l;
  nh = 1;
  var i = Symbol.for("react.transitional.element"),
    c = Symbol.for("react.fragment");
  function r(o, h, m) {
    var y = null;
    if (
      (m !== void 0 && (y = "" + m),
      h.key !== void 0 && (y = "" + h.key),
      "key" in h)
    ) {
      m = {};
      for (var A in h) A !== "key" && (m[A] = h[A]);
    } else m = h;
    return (
      (h = m.ref),
      { $$typeof: i, type: o, key: y, ref: h !== void 0 ? h : null, props: m }
    );
  }
  return (($l.Fragment = c), ($l.jsx = r), ($l.jsxs = r), $l);
}
var lh;
function fv() {
  return (lh || ((lh = 1), (ro.exports = rv())), ro.exports);
}
var f = fv(),
  fo = { exports: {} },
  ie = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ih;
function dv() {
  if (ih) return ie;
  ih = 1;
  var i = Symbol.for("react.transitional.element"),
    c = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    h = Symbol.for("react.profiler"),
    m = Symbol.for("react.consumer"),
    y = Symbol.for("react.context"),
    A = Symbol.for("react.forward_ref"),
    _ = Symbol.for("react.suspense"),
    b = Symbol.for("react.memo"),
    L = Symbol.for("react.lazy"),
    U = Symbol.for("react.activity"),
    q = Symbol.iterator;
  function V(v) {
    return v === null || typeof v != "object"
      ? null
      : ((v = (q && v[q]) || v["@@iterator"]),
        typeof v == "function" ? v : null);
  }
  var F = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    z = Object.assign,
    k = {};
  function R(v, x, Q) {
    ((this.props = v),
      (this.context = x),
      (this.refs = k),
      (this.updater = Q || F));
  }
  ((R.prototype.isReactComponent = {}),
    (R.prototype.setState = function (v, x) {
      if (typeof v != "object" && typeof v != "function" && v != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, v, x, "setState");
    }),
    (R.prototype.forceUpdate = function (v) {
      this.updater.enqueueForceUpdate(this, v, "forceUpdate");
    }));
  function Y() {}
  Y.prototype = R.prototype;
  function H(v, x, Q) {
    ((this.props = v),
      (this.context = x),
      (this.refs = k),
      (this.updater = Q || F));
  }
  var J = (H.prototype = new Y());
  ((J.constructor = H), z(J, R.prototype), (J.isPureReactComponent = !0));
  var fe = Array.isArray;
  function W() {}
  var ae = { H: null, A: null, T: null, S: null },
    ue = Object.prototype.hasOwnProperty;
  function je(v, x, Q) {
    var I = Q.ref;
    return {
      $$typeof: i,
      type: v,
      key: x,
      ref: I !== void 0 ? I : null,
      props: Q,
    };
  }
  function Ue(v, x) {
    return je(v.type, x, v.props);
  }
  function $e(v) {
    return typeof v == "object" && v !== null && v.$$typeof === i;
  }
  function X(v) {
    var x = { "=": "=0", ":": "=2" };
    return (
      "$" +
      v.replace(/[=:]/g, function (Q) {
        return x[Q];
      })
    );
  }
  var be = /\/+/g;
  function He(v, x) {
    return typeof v == "object" && v !== null && v.key != null
      ? X("" + v.key)
      : x.toString(36);
  }
  function Ke(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (
          (typeof v.status == "string"
            ? v.then(W, W)
            : ((v.status = "pending"),
              v.then(
                function (x) {
                  v.status === "pending" &&
                    ((v.status = "fulfilled"), (v.value = x));
                },
                function (x) {
                  v.status === "pending" &&
                    ((v.status = "rejected"), (v.reason = x));
                },
              )),
          v.status)
        ) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function M(v, x, Q, I, ce) {
    var de = typeof v;
    (de === "undefined" || de === "boolean") && (v = null);
    var Te = !1;
    if (v === null) Te = !0;
    else
      switch (de) {
        case "bigint":
        case "string":
        case "number":
          Te = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case i:
            case c:
              Te = !0;
              break;
            case L:
              return ((Te = v._init), M(Te(v._payload), x, Q, I, ce));
          }
      }
    if (Te)
      return (
        (ce = ce(v)),
        (Te = I === "" ? "." + He(v, 0) : I),
        fe(ce)
          ? ((Q = ""),
            Te != null && (Q = Te.replace(be, "$&/") + "/"),
            M(ce, x, Q, "", function (nl) {
              return nl;
            }))
          : ce != null &&
            ($e(ce) &&
              (ce = Ue(
                ce,
                Q +
                  (ce.key == null || (v && v.key === ce.key)
                    ? ""
                    : ("" + ce.key).replace(be, "$&/") + "/") +
                  Te,
              )),
            x.push(ce)),
        1
      );
    Te = 0;
    var ut = I === "" ? "." : I + ":";
    if (fe(v))
      for (var ke = 0; ke < v.length; ke++)
        ((I = v[ke]), (de = ut + He(I, ke)), (Te += M(I, x, Q, de, ce)));
    else if (((ke = V(v)), typeof ke == "function"))
      for (v = ke.call(v), ke = 0; !(I = v.next()).done; )
        ((I = I.value), (de = ut + He(I, ke++)), (Te += M(I, x, Q, de, ce)));
    else if (de === "object") {
      if (typeof v.then == "function") return M(Ke(v), x, Q, I, ce);
      throw (
        (x = String(v)),
        Error(
          "Objects are not valid as a React child (found: " +
            (x === "[object Object]"
              ? "object with keys {" + Object.keys(v).join(", ") + "}"
              : x) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return Te;
  }
  function B(v, x, Q) {
    if (v == null) return v;
    var I = [],
      ce = 0;
    return (
      M(v, I, "", "", function (de) {
        return x.call(Q, de, ce++);
      }),
      I
    );
  }
  function P(v) {
    if (v._status === -1) {
      var x = v._result;
      ((x = x()),
        x.then(
          function (Q) {
            (v._status === 0 || v._status === -1) &&
              ((v._status = 1), (v._result = Q));
          },
          function (Q) {
            (v._status === 0 || v._status === -1) &&
              ((v._status = 2), (v._result = Q));
          },
        ),
        v._status === -1 && ((v._status = 0), (v._result = x)));
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var le =
      typeof reportError == "function"
        ? reportError
        : function (v) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var x = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof v == "object" &&
                  v !== null &&
                  typeof v.message == "string"
                    ? String(v.message)
                    : String(v),
                error: v,
              });
              if (!window.dispatchEvent(x)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", v);
              return;
            }
            console.error(v);
          },
    _e = {
      map: B,
      forEach: function (v, x, Q) {
        B(
          v,
          function () {
            x.apply(this, arguments);
          },
          Q,
        );
      },
      count: function (v) {
        var x = 0;
        return (
          B(v, function () {
            x++;
          }),
          x
        );
      },
      toArray: function (v) {
        return (
          B(v, function (x) {
            return x;
          }) || []
        );
      },
      only: function (v) {
        if (!$e(v))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return v;
      },
    };
  return (
    (ie.Activity = U),
    (ie.Children = _e),
    (ie.Component = R),
    (ie.Fragment = r),
    (ie.Profiler = h),
    (ie.PureComponent = H),
    (ie.StrictMode = o),
    (ie.Suspense = _),
    (ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ae),
    (ie.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (v) {
        return ae.H.useMemoCache(v);
      },
    }),
    (ie.cache = function (v) {
      return function () {
        return v.apply(null, arguments);
      };
    }),
    (ie.cacheSignal = function () {
      return null;
    }),
    (ie.cloneElement = function (v, x, Q) {
      if (v == null)
        throw Error(
          "The argument must be a React element, but you passed " + v + ".",
        );
      var I = z({}, v.props),
        ce = v.key;
      if (x != null)
        for (de in (x.key !== void 0 && (ce = "" + x.key), x))
          !ue.call(x, de) ||
            de === "key" ||
            de === "__self" ||
            de === "__source" ||
            (de === "ref" && x.ref === void 0) ||
            (I[de] = x[de]);
      var de = arguments.length - 2;
      if (de === 1) I.children = Q;
      else if (1 < de) {
        for (var Te = Array(de), ut = 0; ut < de; ut++)
          Te[ut] = arguments[ut + 2];
        I.children = Te;
      }
      return je(v.type, ce, I);
    }),
    (ie.createContext = function (v) {
      return (
        (v = {
          $$typeof: y,
          _currentValue: v,
          _currentValue2: v,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (v.Provider = v),
        (v.Consumer = { $$typeof: m, _context: v }),
        v
      );
    }),
    (ie.createElement = function (v, x, Q) {
      var I,
        ce = {},
        de = null;
      if (x != null)
        for (I in (x.key !== void 0 && (de = "" + x.key), x))
          ue.call(x, I) &&
            I !== "key" &&
            I !== "__self" &&
            I !== "__source" &&
            (ce[I] = x[I]);
      var Te = arguments.length - 2;
      if (Te === 1) ce.children = Q;
      else if (1 < Te) {
        for (var ut = Array(Te), ke = 0; ke < Te; ke++)
          ut[ke] = arguments[ke + 2];
        ce.children = ut;
      }
      if (v && v.defaultProps)
        for (I in ((Te = v.defaultProps), Te))
          ce[I] === void 0 && (ce[I] = Te[I]);
      return je(v, de, ce);
    }),
    (ie.createRef = function () {
      return { current: null };
    }),
    (ie.forwardRef = function (v) {
      return { $$typeof: A, render: v };
    }),
    (ie.isValidElement = $e),
    (ie.lazy = function (v) {
      return { $$typeof: L, _payload: { _status: -1, _result: v }, _init: P };
    }),
    (ie.memo = function (v, x) {
      return { $$typeof: b, type: v, compare: x === void 0 ? null : x };
    }),
    (ie.startTransition = function (v) {
      var x = ae.T,
        Q = {};
      ae.T = Q;
      try {
        var I = v(),
          ce = ae.S;
        (ce !== null && ce(Q, I),
          typeof I == "object" &&
            I !== null &&
            typeof I.then == "function" &&
            I.then(W, le));
      } catch (de) {
        le(de);
      } finally {
        (x !== null && Q.types !== null && (x.types = Q.types), (ae.T = x));
      }
    }),
    (ie.unstable_useCacheRefresh = function () {
      return ae.H.useCacheRefresh();
    }),
    (ie.use = function (v) {
      return ae.H.use(v);
    }),
    (ie.useActionState = function (v, x, Q) {
      return ae.H.useActionState(v, x, Q);
    }),
    (ie.useCallback = function (v, x) {
      return ae.H.useCallback(v, x);
    }),
    (ie.useContext = function (v) {
      return ae.H.useContext(v);
    }),
    (ie.useDebugValue = function () {}),
    (ie.useDeferredValue = function (v, x) {
      return ae.H.useDeferredValue(v, x);
    }),
    (ie.useEffect = function (v, x) {
      return ae.H.useEffect(v, x);
    }),
    (ie.useEffectEvent = function (v) {
      return ae.H.useEffectEvent(v);
    }),
    (ie.useId = function () {
      return ae.H.useId();
    }),
    (ie.useImperativeHandle = function (v, x, Q) {
      return ae.H.useImperativeHandle(v, x, Q);
    }),
    (ie.useInsertionEffect = function (v, x) {
      return ae.H.useInsertionEffect(v, x);
    }),
    (ie.useLayoutEffect = function (v, x) {
      return ae.H.useLayoutEffect(v, x);
    }),
    (ie.useMemo = function (v, x) {
      return ae.H.useMemo(v, x);
    }),
    (ie.useOptimistic = function (v, x) {
      return ae.H.useOptimistic(v, x);
    }),
    (ie.useReducer = function (v, x, Q) {
      return ae.H.useReducer(v, x, Q);
    }),
    (ie.useRef = function (v) {
      return ae.H.useRef(v);
    }),
    (ie.useState = function (v) {
      return ae.H.useState(v);
    }),
    (ie.useSyncExternalStore = function (v, x, Q) {
      return ae.H.useSyncExternalStore(v, x, Q);
    }),
    (ie.useTransition = function () {
      return ae.H.useTransition();
    }),
    (ie.version = "19.2.0"),
    ie
  );
}
var uh;
function Yo() {
  return (uh || ((uh = 1), (fo.exports = dv())), fo.exports);
}
var te = Yo();
const mv = jh(te);
var mo = { exports: {} },
  Wl = {},
  ho = { exports: {} },
  go = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ch;
function hv() {
  return (
    ch ||
      ((ch = 1),
      (function (i) {
        function c(M, B) {
          var P = M.length;
          M.push(B);
          e: for (; 0 < P; ) {
            var le = (P - 1) >>> 1,
              _e = M[le];
            if (0 < h(_e, B)) ((M[le] = B), (M[P] = _e), (P = le));
            else break e;
          }
        }
        function r(M) {
          return M.length === 0 ? null : M[0];
        }
        function o(M) {
          if (M.length === 0) return null;
          var B = M[0],
            P = M.pop();
          if (P !== B) {
            M[0] = P;
            e: for (var le = 0, _e = M.length, v = _e >>> 1; le < v; ) {
              var x = 2 * (le + 1) - 1,
                Q = M[x],
                I = x + 1,
                ce = M[I];
              if (0 > h(Q, P))
                I < _e && 0 > h(ce, Q)
                  ? ((M[le] = ce), (M[I] = P), (le = I))
                  : ((M[le] = Q), (M[x] = P), (le = x));
              else if (I < _e && 0 > h(ce, P))
                ((M[le] = ce), (M[I] = P), (le = I));
              else break e;
            }
          }
          return B;
        }
        function h(M, B) {
          var P = M.sortIndex - B.sortIndex;
          return P !== 0 ? P : M.id - B.id;
        }
        if (
          ((i.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var m = performance;
          i.unstable_now = function () {
            return m.now();
          };
        } else {
          var y = Date,
            A = y.now();
          i.unstable_now = function () {
            return y.now() - A;
          };
        }
        var _ = [],
          b = [],
          L = 1,
          U = null,
          q = 3,
          V = !1,
          F = !1,
          z = !1,
          k = !1,
          R = typeof setTimeout == "function" ? setTimeout : null,
          Y = typeof clearTimeout == "function" ? clearTimeout : null,
          H = typeof setImmediate < "u" ? setImmediate : null;
        function J(M) {
          for (var B = r(b); B !== null; ) {
            if (B.callback === null) o(b);
            else if (B.startTime <= M)
              (o(b), (B.sortIndex = B.expirationTime), c(_, B));
            else break;
            B = r(b);
          }
        }
        function fe(M) {
          if (((z = !1), J(M), !F))
            if (r(_) !== null) ((F = !0), W || ((W = !0), X()));
            else {
              var B = r(b);
              B !== null && Ke(fe, B.startTime - M);
            }
        }
        var W = !1,
          ae = -1,
          ue = 5,
          je = -1;
        function Ue() {
          return k ? !0 : !(i.unstable_now() - je < ue);
        }
        function $e() {
          if (((k = !1), W)) {
            var M = i.unstable_now();
            je = M;
            var B = !0;
            try {
              e: {
                ((F = !1), z && ((z = !1), Y(ae), (ae = -1)), (V = !0));
                var P = q;
                try {
                  t: {
                    for (
                      J(M), U = r(_);
                      U !== null && !(U.expirationTime > M && Ue());
                    ) {
                      var le = U.callback;
                      if (typeof le == "function") {
                        ((U.callback = null), (q = U.priorityLevel));
                        var _e = le(U.expirationTime <= M);
                        if (((M = i.unstable_now()), typeof _e == "function")) {
                          ((U.callback = _e), J(M), (B = !0));
                          break t;
                        }
                        (U === r(_) && o(_), J(M));
                      } else o(_);
                      U = r(_);
                    }
                    if (U !== null) B = !0;
                    else {
                      var v = r(b);
                      (v !== null && Ke(fe, v.startTime - M), (B = !1));
                    }
                  }
                  break e;
                } finally {
                  ((U = null), (q = P), (V = !1));
                }
                B = void 0;
              }
            } finally {
              B ? X() : (W = !1);
            }
          }
        }
        var X;
        if (typeof H == "function")
          X = function () {
            H($e);
          };
        else if (typeof MessageChannel < "u") {
          var be = new MessageChannel(),
            He = be.port2;
          ((be.port1.onmessage = $e),
            (X = function () {
              He.postMessage(null);
            }));
        } else
          X = function () {
            R($e, 0);
          };
        function Ke(M, B) {
          ae = R(function () {
            M(i.unstable_now());
          }, B);
        }
        ((i.unstable_IdlePriority = 5),
          (i.unstable_ImmediatePriority = 1),
          (i.unstable_LowPriority = 4),
          (i.unstable_NormalPriority = 3),
          (i.unstable_Profiling = null),
          (i.unstable_UserBlockingPriority = 2),
          (i.unstable_cancelCallback = function (M) {
            M.callback = null;
          }),
          (i.unstable_forceFrameRate = function (M) {
            0 > M || 125 < M
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (ue = 0 < M ? Math.floor(1e3 / M) : 5);
          }),
          (i.unstable_getCurrentPriorityLevel = function () {
            return q;
          }),
          (i.unstable_next = function (M) {
            switch (q) {
              case 1:
              case 2:
              case 3:
                var B = 3;
                break;
              default:
                B = q;
            }
            var P = q;
            q = B;
            try {
              return M();
            } finally {
              q = P;
            }
          }),
          (i.unstable_requestPaint = function () {
            k = !0;
          }),
          (i.unstable_runWithPriority = function (M, B) {
            switch (M) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                M = 3;
            }
            var P = q;
            q = M;
            try {
              return B();
            } finally {
              q = P;
            }
          }),
          (i.unstable_scheduleCallback = function (M, B, P) {
            var le = i.unstable_now();
            switch (
              (typeof P == "object" && P !== null
                ? ((P = P.delay),
                  (P = typeof P == "number" && 0 < P ? le + P : le))
                : (P = le),
              M)
            ) {
              case 1:
                var _e = -1;
                break;
              case 2:
                _e = 250;
                break;
              case 5:
                _e = 1073741823;
                break;
              case 4:
                _e = 1e4;
                break;
              default:
                _e = 5e3;
            }
            return (
              (_e = P + _e),
              (M = {
                id: L++,
                callback: B,
                priorityLevel: M,
                startTime: P,
                expirationTime: _e,
                sortIndex: -1,
              }),
              P > le
                ? ((M.sortIndex = P),
                  c(b, M),
                  r(_) === null &&
                    M === r(b) &&
                    (z ? (Y(ae), (ae = -1)) : (z = !0), Ke(fe, P - le)))
                : ((M.sortIndex = _e),
                  c(_, M),
                  F || V || ((F = !0), W || ((W = !0), X()))),
              M
            );
          }),
          (i.unstable_shouldYield = Ue),
          (i.unstable_wrapCallback = function (M) {
            var B = q;
            return function () {
              var P = q;
              q = B;
              try {
                return M.apply(this, arguments);
              } finally {
                q = P;
              }
            };
          }));
      })(go)),
    go
  );
}
var sh;
function gv() {
  return (sh || ((sh = 1), (ho.exports = hv())), ho.exports);
}
var yo = { exports: {} },
  it = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var oh;
function yv() {
  if (oh) return it;
  oh = 1;
  var i = Yo();
  function c(_) {
    var b = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var L = 2; L < arguments.length; L++)
        b += "&args[]=" + encodeURIComponent(arguments[L]);
    }
    return (
      "Minified React error #" +
      _ +
      "; visit " +
      b +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function r() {}
  var o = {
      d: {
        f: r,
        r: function () {
          throw Error(c(522));
        },
        D: r,
        C: r,
        L: r,
        m: r,
        X: r,
        S: r,
        M: r,
      },
      p: 0,
      findDOMNode: null,
    },
    h = Symbol.for("react.portal");
  function m(_, b, L) {
    var U =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: U == null ? null : "" + U,
      children: _,
      containerInfo: b,
      implementation: L,
    };
  }
  var y = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function A(_, b) {
    if (_ === "font") return "";
    if (typeof b == "string") return b === "use-credentials" ? b : "";
  }
  return (
    (it.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    (it.createPortal = function (_, b) {
      var L =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!b || (b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11))
        throw Error(c(299));
      return m(_, b, null, L);
    }),
    (it.flushSync = function (_) {
      var b = y.T,
        L = o.p;
      try {
        if (((y.T = null), (o.p = 2), _)) return _();
      } finally {
        ((y.T = b), (o.p = L), o.d.f());
      }
    }),
    (it.preconnect = function (_, b) {
      typeof _ == "string" &&
        (b
          ? ((b = b.crossOrigin),
            (b =
              typeof b == "string"
                ? b === "use-credentials"
                  ? b
                  : ""
                : void 0))
          : (b = null),
        o.d.C(_, b));
    }),
    (it.prefetchDNS = function (_) {
      typeof _ == "string" && o.d.D(_);
    }),
    (it.preinit = function (_, b) {
      if (typeof _ == "string" && b && typeof b.as == "string") {
        var L = b.as,
          U = A(L, b.crossOrigin),
          q = typeof b.integrity == "string" ? b.integrity : void 0,
          V = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
        L === "style"
          ? o.d.S(_, typeof b.precedence == "string" ? b.precedence : void 0, {
              crossOrigin: U,
              integrity: q,
              fetchPriority: V,
            })
          : L === "script" &&
            o.d.X(_, {
              crossOrigin: U,
              integrity: q,
              fetchPriority: V,
              nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            });
      }
    }),
    (it.preinitModule = function (_, b) {
      if (typeof _ == "string")
        if (typeof b == "object" && b !== null) {
          if (b.as == null || b.as === "script") {
            var L = A(b.as, b.crossOrigin);
            o.d.M(_, {
              crossOrigin: L,
              integrity: typeof b.integrity == "string" ? b.integrity : void 0,
              nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            });
          }
        } else b == null && o.d.M(_);
    }),
    (it.preload = function (_, b) {
      if (
        typeof _ == "string" &&
        typeof b == "object" &&
        b !== null &&
        typeof b.as == "string"
      ) {
        var L = b.as,
          U = A(L, b.crossOrigin);
        o.d.L(_, L, {
          crossOrigin: U,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          type: typeof b.type == "string" ? b.type : void 0,
          fetchPriority:
            typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
          referrerPolicy:
            typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
          imageSrcSet:
            typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
          imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
          media: typeof b.media == "string" ? b.media : void 0,
        });
      }
    }),
    (it.preloadModule = function (_, b) {
      if (typeof _ == "string")
        if (b) {
          var L = A(b.as, b.crossOrigin);
          o.d.m(_, {
            as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
            crossOrigin: L,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          });
        } else o.d.m(_);
    }),
    (it.requestFormReset = function (_) {
      o.d.r(_);
    }),
    (it.unstable_batchedUpdates = function (_, b) {
      return _(b);
    }),
    (it.useFormState = function (_, b, L) {
      return y.H.useFormState(_, b, L);
    }),
    (it.useFormStatus = function () {
      return y.H.useHostTransitionStatus();
    }),
    (it.version = "19.2.0"),
    it
  );
}
var rh;
function pv() {
  if (rh) return yo.exports;
  rh = 1;
  function i() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (c) {
        console.error(c);
      }
  }
  return (i(), (yo.exports = yv()), yo.exports);
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var fh;
function vv() {
  if (fh) return Wl;
  fh = 1;
  var i = gv(),
    c = Yo(),
    r = pv();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function h(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function m(e) {
    var t = e,
      a = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (a = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function y(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function A(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function _(e) {
    if (m(e) !== e) throw Error(o(188));
  }
  function b(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = m(e)), t === null)) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var a = e, n = t; ; ) {
      var l = a.return;
      if (l === null) break;
      var u = l.alternate;
      if (u === null) {
        if (((n = l.return), n !== null)) {
          a = n;
          continue;
        }
        break;
      }
      if (l.child === u.child) {
        for (u = l.child; u; ) {
          if (u === a) return (_(l), e);
          if (u === n) return (_(l), t);
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== n.return) ((a = l), (n = u));
      else {
        for (var s = !1, d = l.child; d; ) {
          if (d === a) {
            ((s = !0), (a = l), (n = u));
            break;
          }
          if (d === n) {
            ((s = !0), (n = l), (a = u));
            break;
          }
          d = d.sibling;
        }
        if (!s) {
          for (d = u.child; d; ) {
            if (d === a) {
              ((s = !0), (a = u), (n = l));
              break;
            }
            if (d === n) {
              ((s = !0), (n = u), (a = l));
              break;
            }
            d = d.sibling;
          }
          if (!s) throw Error(o(189));
        }
      }
      if (a.alternate !== n) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? e : t;
  }
  function L(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (((t = L(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var U = Object.assign,
    q = Symbol.for("react.element"),
    V = Symbol.for("react.transitional.element"),
    F = Symbol.for("react.portal"),
    z = Symbol.for("react.fragment"),
    k = Symbol.for("react.strict_mode"),
    R = Symbol.for("react.profiler"),
    Y = Symbol.for("react.consumer"),
    H = Symbol.for("react.context"),
    J = Symbol.for("react.forward_ref"),
    fe = Symbol.for("react.suspense"),
    W = Symbol.for("react.suspense_list"),
    ae = Symbol.for("react.memo"),
    ue = Symbol.for("react.lazy"),
    je = Symbol.for("react.activity"),
    Ue = Symbol.for("react.memo_cache_sentinel"),
    $e = Symbol.iterator;
  function X(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = ($e && e[$e]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function He(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case z:
        return "Fragment";
      case R:
        return "Profiler";
      case k:
        return "StrictMode";
      case fe:
        return "Suspense";
      case W:
        return "SuspenseList";
      case je:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case F:
          return "Portal";
        case H:
          return e.displayName || "Context";
        case Y:
          return (e._context.displayName || "Context") + ".Consumer";
        case J:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case ae:
          return (
            (t = e.displayName || null),
            t !== null ? t : He(e.type) || "Memo"
          );
        case ue:
          ((t = e._payload), (e = e._init));
          try {
            return He(e(t));
          } catch {}
      }
    return null;
  }
  var Ke = Array.isArray,
    M = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    B = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    P = { pending: !1, data: null, method: null, action: null },
    le = [],
    _e = -1;
  function v(e) {
    return { current: e };
  }
  function x(e) {
    0 > _e || ((e.current = le[_e]), (le[_e] = null), _e--);
  }
  function Q(e, t) {
    (_e++, (le[_e] = e.current), (e.current = t));
  }
  var I = v(null),
    ce = v(null),
    de = v(null),
    Te = v(null);
  function ut(e, t) {
    switch ((Q(de, t), Q(ce, e), Q(I, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Om(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = Om(t)), (e = Nm(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (x(I), Q(I, e));
  }
  function ke() {
    (x(I), x(ce), x(de));
  }
  function nl(e) {
    e.memoizedState !== null && Q(Te, e);
    var t = I.current,
      a = Nm(t, e.type);
    t !== a && (Q(ce, e), Q(I, a));
  }
  function si(e) {
    (ce.current === e && (x(I), x(ce)),
      Te.current === e && (x(Te), (Vl._currentValue = P)));
  }
  var Vu, tr;
  function Xa(e) {
    if (Vu === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        ((Vu = (t && t[1]) || ""),
          (tr =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Vu +
      e +
      tr
    );
  }
  var Zu = !1;
  function Ju(e, t) {
    if (!e || Zu) return "";
    Zu = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var w = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(w.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(w, []);
                } catch (N) {
                  var O = N;
                }
                Reflect.construct(e, [], w);
              } else {
                try {
                  w.call();
                } catch (N) {
                  O = N;
                }
                e.call(w.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (N) {
                O = N;
              }
              (w = e()) &&
                typeof w.catch == "function" &&
                w.catch(function () {});
            }
          } catch (N) {
            if (N && O && typeof N.stack == "string") return [N.stack, O.stack];
          }
          return [null, null];
        },
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name",
      );
      l &&
        l.configurable &&
        Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = n.DetermineComponentFrameRoot(),
        s = u[0],
        d = u[1];
      if (s && d) {
        var g = s.split(`
`),
          C = d.split(`
`);
        for (
          l = n = 0;
          n < g.length && !g[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; l < C.length && !C[l].includes("DetermineComponentFrameRoot"); )
          l++;
        if (n === g.length || l === C.length)
          for (
            n = g.length - 1, l = C.length - 1;
            1 <= n && 0 <= l && g[n] !== C[l];
          )
            l--;
        for (; 1 <= n && 0 <= l; n--, l--)
          if (g[n] !== C[l]) {
            if (n !== 1 || l !== 1)
              do
                if ((n--, l--, 0 > l || g[n] !== C[l])) {
                  var G =
                    `
` + g[n].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      G.includes("<anonymous>") &&
                      (G = G.replace("<anonymous>", e.displayName)),
                    G
                  );
                }
              while (1 <= n && 0 <= l);
            break;
          }
      }
    } finally {
      ((Zu = !1), (Error.prepareStackTrace = a));
    }
    return (a = e ? e.displayName || e.name : "") ? Xa(a) : "";
  }
  function Bg(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Xa(e.type);
      case 16:
        return Xa("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? Xa("Suspense Fallback")
          : Xa("Suspense");
      case 19:
        return Xa("SuspenseList");
      case 0:
      case 15:
        return Ju(e.type, !1);
      case 11:
        return Ju(e.type.render, !1);
      case 1:
        return Ju(e.type, !0);
      case 31:
        return Xa("Activity");
      default:
        return "";
    }
  }
  function ar(e) {
    try {
      var t = "",
        a = null;
      do ((t += Bg(e, a)), (a = e), (e = e.return));
      while (e);
      return t;
    } catch (n) {
      return (
        `
Error generating stack: ` +
        n.message +
        `
` +
        n.stack
      );
    }
  }
  var Iu = Object.prototype.hasOwnProperty,
    $u = i.unstable_scheduleCallback,
    Wu = i.unstable_cancelCallback,
    Kg = i.unstable_shouldYield,
    qg = i.unstable_requestPaint,
    yt = i.unstable_now,
    Xg = i.unstable_getCurrentPriorityLevel,
    nr = i.unstable_ImmediatePriority,
    lr = i.unstable_UserBlockingPriority,
    oi = i.unstable_NormalPriority,
    Qg = i.unstable_LowPriority,
    ir = i.unstable_IdlePriority,
    Vg = i.log,
    Zg = i.unstable_setDisableYieldValue,
    ll = null,
    pt = null;
  function pa(e) {
    if (
      (typeof Vg == "function" && Zg(e),
      pt && typeof pt.setStrictMode == "function")
    )
      try {
        pt.setStrictMode(ll, e);
      } catch {}
  }
  var vt = Math.clz32 ? Math.clz32 : $g,
    Jg = Math.log,
    Ig = Math.LN2;
  function $g(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Jg(e) / Ig) | 0)) | 0);
  }
  var ri = 256,
    fi = 262144,
    di = 4194304;
  function Qa(e) {
    var t = e & 42;
    if (t !== 0) return t;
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
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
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
        return e;
    }
  }
  function mi(e, t, a) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var l = 0,
      u = e.suspendedLanes,
      s = e.pingedLanes;
    e = e.warmLanes;
    var d = n & 134217727;
    return (
      d !== 0
        ? ((n = d & ~u),
          n !== 0
            ? (l = Qa(n))
            : ((s &= d),
              s !== 0
                ? (l = Qa(s))
                : a || ((a = d & ~e), a !== 0 && (l = Qa(a)))))
        : ((d = n & ~u),
          d !== 0
            ? (l = Qa(d))
            : s !== 0
              ? (l = Qa(s))
              : a || ((a = n & ~e), a !== 0 && (l = Qa(a)))),
      l === 0
        ? 0
        : t !== 0 &&
            t !== l &&
            (t & u) === 0 &&
            ((u = l & -l),
            (a = t & -t),
            u >= a || (u === 32 && (a & 4194048) !== 0))
          ? t
          : l
    );
  }
  function il(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Wg(e, t) {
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
        return -1;
    }
  }
  function ur() {
    var e = di;
    return ((di <<= 1), (di & 62914560) === 0 && (di = 4194304), e);
  }
  function Fu(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function ul(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function Fg(e, t, a, n, l, u) {
    var s = e.pendingLanes;
    ((e.pendingLanes = a),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= a),
      (e.entangledLanes &= a),
      (e.errorRecoveryDisabledLanes &= a),
      (e.shellSuspendCounter = 0));
    var d = e.entanglements,
      g = e.expirationTimes,
      C = e.hiddenUpdates;
    for (a = s & ~a; 0 < a; ) {
      var G = 31 - vt(a),
        w = 1 << G;
      ((d[G] = 0), (g[G] = -1));
      var O = C[G];
      if (O !== null)
        for (C[G] = null, G = 0; G < O.length; G++) {
          var N = O[G];
          N !== null && (N.lane &= -536870913);
        }
      a &= ~w;
    }
    (n !== 0 && cr(e, n, 0),
      u !== 0 && l === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(s & ~t)));
  }
  function cr(e, t, a) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var n = 31 - vt(t);
    ((e.entangledLanes |= t),
      (e.entanglements[n] = e.entanglements[n] | 1073741824 | (a & 261930)));
  }
  function sr(e, t) {
    var a = (e.entangledLanes |= t);
    for (e = e.entanglements; a; ) {
      var n = 31 - vt(a),
        l = 1 << n;
      ((l & t) | (e[n] & t) && (e[n] |= t), (a &= ~l));
    }
  }
  function or(e, t) {
    var a = t & -t;
    return (
      (a = (a & 42) !== 0 ? 1 : Pu(a)),
      (a & (e.suspendedLanes | t)) !== 0 ? 0 : a
    );
  }
  function Pu(e) {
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
        e = 0;
    }
    return e;
  }
  function ec(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function rr() {
    var e = B.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : $m(e.type));
  }
  function fr(e, t) {
    var a = B.p;
    try {
      return ((B.p = e), t());
    } finally {
      B.p = a;
    }
  }
  var va = Math.random().toString(36).slice(2),
    Pe = "__reactFiber$" + va,
    st = "__reactProps$" + va,
    hn = "__reactContainer$" + va,
    tc = "__reactEvents$" + va,
    Pg = "__reactListeners$" + va,
    ey = "__reactHandles$" + va,
    dr = "__reactResources$" + va,
    cl = "__reactMarker$" + va;
  function ac(e) {
    (delete e[Pe], delete e[st], delete e[tc], delete e[Pg], delete e[ey]);
  }
  function gn(e) {
    var t = e[Pe];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if ((t = a[hn] || a[Pe])) {
        if (
          ((a = t.alternate),
          t.child !== null || (a !== null && a.child !== null))
        )
          for (e = zm(e); e !== null; ) {
            if ((a = e[Pe])) return a;
            e = zm(e);
          }
        return t;
      }
      ((e = a), (a = e.parentNode));
    }
    return null;
  }
  function yn(e) {
    if ((e = e[Pe] || e[hn])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function sl(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function pn(e) {
    var t = e[dr];
    return (
      t ||
        (t = e[dr] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function We(e) {
    e[cl] = !0;
  }
  var mr = new Set(),
    hr = {};
  function Va(e, t) {
    (vn(e, t), vn(e + "Capture", t));
  }
  function vn(e, t) {
    for (hr[e] = t, e = 0; e < t.length; e++) mr.add(t[e]);
  }
  var ty = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    gr = {},
    yr = {};
  function ay(e) {
    return Iu.call(yr, e)
      ? !0
      : Iu.call(gr, e)
        ? !1
        : ty.test(e)
          ? (yr[e] = !0)
          : ((gr[e] = !0), !1);
  }
  function hi(e, t, a) {
    if (ay(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var n = t.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function gi(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function Wt(e, t, a, n) {
    if (n === null) e.removeAttribute(a);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + n);
    }
  }
  function Nt(e) {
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
        return "";
    }
  }
  function pr(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function ny(e, t, a) {
    var n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var l = n.get,
        u = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return l.call(this);
          },
          set: function (s) {
            ((a = "" + s), u.call(this, s));
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (s) {
            a = "" + s;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function nc(e) {
    if (!e._valueTracker) {
      var t = pr(e) ? "checked" : "value";
      e._valueTracker = ny(e, t, "" + e[t]);
    }
  }
  function vr(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(),
      n = "";
    return (
      e && (n = pr(e) ? (e.checked ? "true" : "false") : e.value),
      (e = n),
      e !== a ? (t.setValue(e), !0) : !1
    );
  }
  function yi(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var ly = /[\n"\\]/g;
  function Mt(e) {
    return e.replace(ly, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function lc(e, t, a, n, l, u, s, d) {
    ((e.name = ""),
      s != null &&
      typeof s != "function" &&
      typeof s != "symbol" &&
      typeof s != "boolean"
        ? (e.type = s)
        : e.removeAttribute("type"),
      t != null
        ? s === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + Nt(t))
          : e.value !== "" + Nt(t) && (e.value = "" + Nt(t))
        : (s !== "submit" && s !== "reset") || e.removeAttribute("value"),
      t != null
        ? ic(e, s, Nt(t))
        : a != null
          ? ic(e, s, Nt(a))
          : n != null && e.removeAttribute("value"),
      l == null && u != null && (e.defaultChecked = !!u),
      l != null &&
        (e.checked = l && typeof l != "function" && typeof l != "symbol"),
      d != null &&
      typeof d != "function" &&
      typeof d != "symbol" &&
      typeof d != "boolean"
        ? (e.name = "" + Nt(d))
        : e.removeAttribute("name"));
  }
  function br(e, t, a, n, l, u, s, d) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (e.type = u),
      t != null || a != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || t != null)) {
        nc(e);
        return;
      }
      ((a = a != null ? "" + Nt(a) : ""),
        (t = t != null ? "" + Nt(t) : a),
        d || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((n = n ?? l),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (e.checked = d ? e.checked : !!n),
      (e.defaultChecked = !!n),
      s != null &&
        typeof s != "function" &&
        typeof s != "symbol" &&
        typeof s != "boolean" &&
        (e.name = s),
      nc(e));
  }
  function ic(e, t, a) {
    (t === "number" && yi(e.ownerDocument) === e) ||
      e.defaultValue === "" + a ||
      (e.defaultValue = "" + a);
  }
  function bn(e, t, a, n) {
    if (((e = e.options), t)) {
      t = {};
      for (var l = 0; l < a.length; l++) t["$" + a[l]] = !0;
      for (a = 0; a < e.length; a++)
        ((l = t.hasOwnProperty("$" + e[a].value)),
          e[a].selected !== l && (e[a].selected = l),
          l && n && (e[a].defaultSelected = !0));
    } else {
      for (a = "" + Nt(a), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === a) {
          ((e[l].selected = !0), n && (e[l].defaultSelected = !0));
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Sr(e, t, a) {
    if (
      t != null &&
      ((t = "" + Nt(t)), t !== e.value && (e.value = t), a == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Nt(a) : "";
  }
  function Er(e, t, a, n) {
    if (t == null) {
      if (n != null) {
        if (a != null) throw Error(o(92));
        if (Ke(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        a = n;
      }
      (a == null && (a = ""), (t = a));
    }
    ((a = Nt(t)),
      (e.defaultValue = a),
      (n = e.textContent),
      n === a && n !== "" && n !== null && (e.value = n),
      nc(e));
  }
  function Sn(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var iy = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Ar(e, t, a) {
    var n = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? n
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : n
        ? e.setProperty(t, a)
        : typeof a != "number" || a === 0 || iy.has(t)
          ? t === "float"
            ? (e.cssFloat = a)
            : (e[t] = ("" + a).trim())
          : (e[t] = a + "px");
  }
  function _r(e, t, a) {
    if (t != null && typeof t != "object") throw Error(o(62));
    if (((e = e.style), a != null)) {
      for (var n in a)
        !a.hasOwnProperty(n) ||
          (t != null && t.hasOwnProperty(n)) ||
          (n.indexOf("--") === 0
            ? e.setProperty(n, "")
            : n === "float"
              ? (e.cssFloat = "")
              : (e[n] = ""));
      for (var l in t)
        ((n = t[l]), t.hasOwnProperty(l) && a[l] !== n && Ar(e, l, n));
    } else for (var u in t) t.hasOwnProperty(u) && Ar(e, u, t[u]);
  }
  function uc(e) {
    if (e.indexOf("-") === -1) return !1;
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
        return !0;
    }
  }
  var uy = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    cy =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function pi(e) {
    return cy.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function Ft() {}
  var cc = null;
  function sc(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var En = null,
    An = null;
  function Tr(e) {
    var t = yn(e);
    if (t && (e = t.stateNode)) {
      var a = e[st] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (lc(
              e,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
            ),
            (t = a.name),
            a.type === "radio" && t != null)
          ) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                'input[name="' + Mt("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < a.length;
              t++
            ) {
              var n = a[t];
              if (n !== e && n.form === e.form) {
                var l = n[st] || null;
                if (!l) throw Error(o(90));
                lc(
                  n,
                  l.value,
                  l.defaultValue,
                  l.defaultValue,
                  l.checked,
                  l.defaultChecked,
                  l.type,
                  l.name,
                );
              }
            }
            for (t = 0; t < a.length; t++)
              ((n = a[t]), n.form === e.form && vr(n));
          }
          break e;
        case "textarea":
          Sr(e, a.value, a.defaultValue);
          break e;
        case "select":
          ((t = a.value), t != null && bn(e, !!a.multiple, t, !1));
      }
    }
  }
  var oc = !1;
  function Cr(e, t, a) {
    if (oc) return e(t, a);
    oc = !0;
    try {
      var n = e(t);
      return n;
    } finally {
      if (
        ((oc = !1),
        (En !== null || An !== null) &&
          (lu(), En && ((t = En), (e = An), (An = En = null), Tr(t), e)))
      )
        for (t = 0; t < e.length; t++) Tr(e[t]);
    }
  }
  function ol(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var n = a[st] || null;
    if (n === null) return null;
    a = n[t];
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
        ((n = !n.disabled) ||
          ((e = e.type),
          (n = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !n));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function") throw Error(o(231, t, typeof a));
    return a;
  }
  var Pt = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    rc = !1;
  if (Pt)
    try {
      var rl = {};
      (Object.defineProperty(rl, "passive", {
        get: function () {
          rc = !0;
        },
      }),
        window.addEventListener("test", rl, rl),
        window.removeEventListener("test", rl, rl));
    } catch {
      rc = !1;
    }
  var ba = null,
    fc = null,
    vi = null;
  function Or() {
    if (vi) return vi;
    var e,
      t = fc,
      a = t.length,
      n,
      l = "value" in ba ? ba.value : ba.textContent,
      u = l.length;
    for (e = 0; e < a && t[e] === l[e]; e++);
    var s = a - e;
    for (n = 1; n <= s && t[a - n] === l[u - n]; n++);
    return (vi = l.slice(e, 1 < n ? 1 - n : void 0));
  }
  function bi(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Si() {
    return !0;
  }
  function Nr() {
    return !1;
  }
  function ot(e) {
    function t(a, n, l, u, s) {
      ((this._reactName = a),
        (this._targetInst = l),
        (this.type = n),
        (this.nativeEvent = u),
        (this.target = s),
        (this.currentTarget = null));
      for (var d in e)
        e.hasOwnProperty(d) && ((a = e[d]), (this[d] = a ? a(u) : u[d]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? Si
          : Nr),
        (this.isPropagationStopped = Nr),
        this
      );
    }
    return (
      U(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = Si));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = Si));
        },
        persist: function () {},
        isPersistent: Si,
      }),
      t
    );
  }
  var Za = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Ei = ot(Za),
    fl = U({}, Za, { view: 0, detail: 0 }),
    sy = ot(fl),
    dc,
    mc,
    dl,
    Ai = U({}, fl, {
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
      getModifierState: gc,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== dl &&
              (dl && e.type === "mousemove"
                ? ((dc = e.screenX - dl.screenX), (mc = e.screenY - dl.screenY))
                : (mc = dc = 0),
              (dl = e)),
            dc);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : mc;
      },
    }),
    Mr = ot(Ai),
    oy = U({}, Ai, { dataTransfer: 0 }),
    ry = ot(oy),
    fy = U({}, fl, { relatedTarget: 0 }),
    hc = ot(fy),
    dy = U({}, Za, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    my = ot(dy),
    hy = U({}, Za, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    gy = ot(hy),
    yy = U({}, Za, { data: 0 }),
    Gr = ot(yy),
    py = {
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
      MozPrintableKey: "Unidentified",
    },
    vy = {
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
      224: "Meta",
    },
    by = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Sy(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = by[e])
        ? !!t[e]
        : !1;
  }
  function gc() {
    return Sy;
  }
  var Ey = U({}, fl, {
      key: function (e) {
        if (e.key) {
          var t = py[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = bi(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? vy[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: gc,
      charCode: function (e) {
        return e.type === "keypress" ? bi(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? bi(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    Ay = ot(Ey),
    _y = U({}, Ai, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Dr = ot(_y),
    Ty = U({}, fl, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: gc,
    }),
    Cy = ot(Ty),
    Oy = U({}, Za, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Ny = ot(Oy),
    My = U({}, Ai, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Gy = ot(My),
    Dy = U({}, Za, { newState: 0, oldState: 0 }),
    jy = ot(Dy),
    Ry = [9, 13, 27, 32],
    yc = Pt && "CompositionEvent" in window,
    ml = null;
  Pt && "documentMode" in document && (ml = document.documentMode);
  var wy = Pt && "TextEvent" in window && !ml,
    jr = Pt && (!yc || (ml && 8 < ml && 11 >= ml)),
    Rr = " ",
    wr = !1;
  function zr(e, t) {
    switch (e) {
      case "keyup":
        return Ry.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function xr(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var _n = !1;
  function zy(e, t) {
    switch (e) {
      case "compositionend":
        return xr(t);
      case "keypress":
        return t.which !== 32 ? null : ((wr = !0), Rr);
      case "textInput":
        return ((e = t.data), e === Rr && wr ? null : e);
      default:
        return null;
    }
  }
  function xy(e, t) {
    if (_n)
      return e === "compositionend" || (!yc && zr(e, t))
        ? ((e = Or()), (vi = fc = ba = null), (_n = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return jr && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Ly = {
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
    week: !0,
  };
  function Lr(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ly[e.type] : t === "textarea";
  }
  function Ur(e, t, a, n) {
    (En ? (An ? An.push(n) : (An = [n])) : (En = n),
      (t = fu(t, "onChange")),
      0 < t.length &&
        ((a = new Ei("onChange", "change", null, a, n)),
        e.push({ event: a, listeners: t })));
  }
  var hl = null,
    gl = null;
  function Uy(e) {
    Sm(e, 0);
  }
  function _i(e) {
    var t = sl(e);
    if (vr(t)) return e;
  }
  function Hr(e, t) {
    if (e === "change") return t;
  }
  var kr = !1;
  if (Pt) {
    var pc;
    if (Pt) {
      var vc = "oninput" in document;
      if (!vc) {
        var Yr = document.createElement("div");
        (Yr.setAttribute("oninput", "return;"),
          (vc = typeof Yr.oninput == "function"));
      }
      pc = vc;
    } else pc = !1;
    kr = pc && (!document.documentMode || 9 < document.documentMode);
  }
  function Br() {
    hl && (hl.detachEvent("onpropertychange", Kr), (gl = hl = null));
  }
  function Kr(e) {
    if (e.propertyName === "value" && _i(gl)) {
      var t = [];
      (Ur(t, gl, e, sc(e)), Cr(Uy, t));
    }
  }
  function Hy(e, t, a) {
    e === "focusin"
      ? (Br(), (hl = t), (gl = a), hl.attachEvent("onpropertychange", Kr))
      : e === "focusout" && Br();
  }
  function ky(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return _i(gl);
  }
  function Yy(e, t) {
    if (e === "click") return _i(t);
  }
  function By(e, t) {
    if (e === "input" || e === "change") return _i(t);
  }
  function Ky(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var bt = typeof Object.is == "function" ? Object.is : Ky;
  function yl(e, t) {
    if (bt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var a = Object.keys(e),
      n = Object.keys(t);
    if (a.length !== n.length) return !1;
    for (n = 0; n < a.length; n++) {
      var l = a[n];
      if (!Iu.call(t, l) || !bt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function qr(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Xr(e, t) {
    var a = qr(e);
    e = 0;
    for (var n; a; ) {
      if (a.nodeType === 3) {
        if (((n = e + a.textContent.length), e <= t && n >= t))
          return { node: a, offset: t - e };
        e = n;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = qr(a);
    }
  }
  function Qr(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Qr(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function Vr(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = yi(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = yi(e.document);
    }
    return t;
  }
  function bc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var qy = Pt && "documentMode" in document && 11 >= document.documentMode,
    Tn = null,
    Sc = null,
    pl = null,
    Ec = !1;
  function Zr(e, t, a) {
    var n =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Ec ||
      Tn == null ||
      Tn !== yi(n) ||
      ((n = Tn),
      "selectionStart" in n && bc(n)
        ? (n = { start: n.selectionStart, end: n.selectionEnd })
        : ((n = (
            (n.ownerDocument && n.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset,
          })),
      (pl && yl(pl, n)) ||
        ((pl = n),
        (n = fu(Sc, "onSelect")),
        0 < n.length &&
          ((t = new Ei("onSelect", "select", null, t, a)),
          e.push({ event: t, listeners: n }),
          (t.target = Tn))));
  }
  function Ja(e, t) {
    var a = {};
    return (
      (a[e.toLowerCase()] = t.toLowerCase()),
      (a["Webkit" + e] = "webkit" + t),
      (a["Moz" + e] = "moz" + t),
      a
    );
  }
  var Cn = {
      animationend: Ja("Animation", "AnimationEnd"),
      animationiteration: Ja("Animation", "AnimationIteration"),
      animationstart: Ja("Animation", "AnimationStart"),
      transitionrun: Ja("Transition", "TransitionRun"),
      transitionstart: Ja("Transition", "TransitionStart"),
      transitioncancel: Ja("Transition", "TransitionCancel"),
      transitionend: Ja("Transition", "TransitionEnd"),
    },
    Ac = {},
    Jr = {};
  Pt &&
    ((Jr = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Cn.animationend.animation,
      delete Cn.animationiteration.animation,
      delete Cn.animationstart.animation),
    "TransitionEvent" in window || delete Cn.transitionend.transition);
  function Ia(e) {
    if (Ac[e]) return Ac[e];
    if (!Cn[e]) return e;
    var t = Cn[e],
      a;
    for (a in t) if (t.hasOwnProperty(a) && a in Jr) return (Ac[e] = t[a]);
    return e;
  }
  var Ir = Ia("animationend"),
    $r = Ia("animationiteration"),
    Wr = Ia("animationstart"),
    Xy = Ia("transitionrun"),
    Qy = Ia("transitionstart"),
    Vy = Ia("transitioncancel"),
    Fr = Ia("transitionend"),
    Pr = new Map(),
    _c =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  _c.push("scrollEnd");
  function Ht(e, t) {
    (Pr.set(e, t), Va(t, [e]));
  }
  var Ti =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    Gt = [],
    On = 0,
    Tc = 0;
  function Ci() {
    for (var e = On, t = (Tc = On = 0); t < e; ) {
      var a = Gt[t];
      Gt[t++] = null;
      var n = Gt[t];
      Gt[t++] = null;
      var l = Gt[t];
      Gt[t++] = null;
      var u = Gt[t];
      if (((Gt[t++] = null), n !== null && l !== null)) {
        var s = n.pending;
        (s === null ? (l.next = l) : ((l.next = s.next), (s.next = l)),
          (n.pending = l));
      }
      u !== 0 && ef(a, l, u);
    }
  }
  function Oi(e, t, a, n) {
    ((Gt[On++] = e),
      (Gt[On++] = t),
      (Gt[On++] = a),
      (Gt[On++] = n),
      (Tc |= n),
      (e.lanes |= n),
      (e = e.alternate),
      e !== null && (e.lanes |= n));
  }
  function Cc(e, t, a, n) {
    return (Oi(e, t, a, n), Ni(e));
  }
  function $a(e, t) {
    return (Oi(e, null, null, t), Ni(e));
  }
  function ef(e, t, a) {
    e.lanes |= a;
    var n = e.alternate;
    n !== null && (n.lanes |= a);
    for (var l = !1, u = e.return; u !== null; )
      ((u.childLanes |= a),
        (n = u.alternate),
        n !== null && (n.childLanes |= a),
        u.tag === 22 &&
          ((e = u.stateNode), e === null || e._visibility & 1 || (l = !0)),
        (e = u),
        (u = u.return));
    return e.tag === 3
      ? ((u = e.stateNode),
        l &&
          t !== null &&
          ((l = 31 - vt(a)),
          (e = u.hiddenUpdates),
          (n = e[l]),
          n === null ? (e[l] = [t]) : n.push(t),
          (t.lane = a | 536870912)),
        u)
      : null;
  }
  function Ni(e) {
    if (50 < kl) throw ((kl = 0), (zs = null), Error(o(185)));
    for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var Nn = {};
  function Zy(e, t, a, n) {
    ((this.tag = e),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = n),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function St(e, t, a, n) {
    return new Zy(e, t, a, n);
  }
  function Oc(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function ea(e, t) {
    var a = e.alternate;
    return (
      a === null
        ? ((a = St(e.tag, t, e.key, e.mode)),
          (a.elementType = e.elementType),
          (a.type = e.type),
          (a.stateNode = e.stateNode),
          (a.alternate = e),
          (e.alternate = a))
        : ((a.pendingProps = t),
          (a.type = e.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = e.flags & 65011712),
      (a.childLanes = e.childLanes),
      (a.lanes = e.lanes),
      (a.child = e.child),
      (a.memoizedProps = e.memoizedProps),
      (a.memoizedState = e.memoizedState),
      (a.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (a.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (a.sibling = e.sibling),
      (a.index = e.index),
      (a.ref = e.ref),
      (a.refCleanup = e.refCleanup),
      a
    );
  }
  function tf(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return (
      a === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = a.childLanes),
          (e.lanes = a.lanes),
          (e.child = a.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = a.memoizedProps),
          (e.memoizedState = a.memoizedState),
          (e.updateQueue = a.updateQueue),
          (e.type = a.type),
          (t = a.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function Mi(e, t, a, n, l, u) {
    var s = 0;
    if (((n = e), typeof e == "function")) Oc(e) && (s = 1);
    else if (typeof e == "string")
      s = Fp(e, a, I.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (e) {
        case je:
          return (
            (e = St(31, a, t, l)),
            (e.elementType = je),
            (e.lanes = u),
            e
          );
        case z:
          return Wa(a.children, l, u, t);
        case k:
          ((s = 8), (l |= 24));
          break;
        case R:
          return (
            (e = St(12, a, t, l | 2)),
            (e.elementType = R),
            (e.lanes = u),
            e
          );
        case fe:
          return (
            (e = St(13, a, t, l)),
            (e.elementType = fe),
            (e.lanes = u),
            e
          );
        case W:
          return ((e = St(19, a, t, l)), (e.elementType = W), (e.lanes = u), e);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case H:
                s = 10;
                break e;
              case Y:
                s = 9;
                break e;
              case J:
                s = 11;
                break e;
              case ae:
                s = 14;
                break e;
              case ue:
                ((s = 16), (n = null));
                break e;
            }
          ((s = 29),
            (a = Error(o(130, e === null ? "null" : typeof e, ""))),
            (n = null));
      }
    return (
      (t = St(s, a, t, l)),
      (t.elementType = e),
      (t.type = n),
      (t.lanes = u),
      t
    );
  }
  function Wa(e, t, a, n) {
    return ((e = St(7, e, n, t)), (e.lanes = a), e);
  }
  function Nc(e, t, a) {
    return ((e = St(6, e, null, t)), (e.lanes = a), e);
  }
  function af(e) {
    var t = St(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function Mc(e, t, a) {
    return (
      (t = St(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = a),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var nf = new WeakMap();
  function Dt(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = nf.get(e);
      return a !== void 0
        ? a
        : ((t = { value: e, source: t, stack: ar(t) }), nf.set(e, t), t);
    }
    return { value: e, source: t, stack: ar(t) };
  }
  var Mn = [],
    Gn = 0,
    Gi = null,
    vl = 0,
    jt = [],
    Rt = 0,
    Sa = null,
    Kt = 1,
    qt = "";
  function ta(e, t) {
    ((Mn[Gn++] = vl), (Mn[Gn++] = Gi), (Gi = e), (vl = t));
  }
  function lf(e, t, a) {
    ((jt[Rt++] = Kt), (jt[Rt++] = qt), (jt[Rt++] = Sa), (Sa = e));
    var n = Kt;
    e = qt;
    var l = 32 - vt(n) - 1;
    ((n &= ~(1 << l)), (a += 1));
    var u = 32 - vt(t) + l;
    if (30 < u) {
      var s = l - (l % 5);
      ((u = (n & ((1 << s) - 1)).toString(32)),
        (n >>= s),
        (l -= s),
        (Kt = (1 << (32 - vt(t) + l)) | (a << l) | n),
        (qt = u + e));
    } else ((Kt = (1 << u) | (a << l) | n), (qt = e));
  }
  function Gc(e) {
    e.return !== null && (ta(e, 1), lf(e, 1, 0));
  }
  function Dc(e) {
    for (; e === Gi; )
      ((Gi = Mn[--Gn]), (Mn[Gn] = null), (vl = Mn[--Gn]), (Mn[Gn] = null));
    for (; e === Sa; )
      ((Sa = jt[--Rt]),
        (jt[Rt] = null),
        (qt = jt[--Rt]),
        (jt[Rt] = null),
        (Kt = jt[--Rt]),
        (jt[Rt] = null));
  }
  function uf(e, t) {
    ((jt[Rt++] = Kt),
      (jt[Rt++] = qt),
      (jt[Rt++] = Sa),
      (Kt = t.id),
      (qt = t.overflow),
      (Sa = e));
  }
  var et = null,
    Re = null,
    ve = !1,
    Ea = null,
    wt = !1,
    jc = Error(o(519));
  function Aa(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (bl(Dt(t, e)), jc);
  }
  function cf(e) {
    var t = e.stateNode,
      a = e.type,
      n = e.memoizedProps;
    switch (((t[Pe] = e), (t[st] = n), a)) {
      case "dialog":
        (he("cancel", t), he("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        he("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Bl.length; a++) he(Bl[a], t);
        break;
      case "source":
        he("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (he("error", t), he("load", t));
        break;
      case "details":
        he("toggle", t);
        break;
      case "input":
        (he("invalid", t),
          br(
            t,
            n.value,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name,
            !0,
          ));
        break;
      case "select":
        he("invalid", t);
        break;
      case "textarea":
        (he("invalid", t), Er(t, n.value, n.defaultValue, n.children));
    }
    ((a = n.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      t.textContent === "" + a ||
      n.suppressHydrationWarning === !0 ||
      Tm(t.textContent, a)
        ? (n.popover != null && (he("beforetoggle", t), he("toggle", t)),
          n.onScroll != null && he("scroll", t),
          n.onScrollEnd != null && he("scrollend", t),
          n.onClick != null && (t.onclick = Ft),
          (t = !0))
        : (t = !1),
      t || Aa(e, !0));
  }
  function sf(e) {
    for (et = e.return; et; )
      switch (et.tag) {
        case 5:
        case 31:
        case 13:
          wt = !1;
          return;
        case 27:
        case 3:
          wt = !0;
          return;
        default:
          et = et.return;
      }
  }
  function Dn(e) {
    if (e !== et) return !1;
    if (!ve) return (sf(e), (ve = !0), !1);
    var t = e.tag,
      a;
    if (
      ((a = t !== 3 && t !== 27) &&
        ((a = t === 5) &&
          ((a = e.type),
          (a =
            !(a !== "form" && a !== "button") || Is(e.type, e.memoizedProps))),
        (a = !a)),
      a && Re && Aa(e),
      sf(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      Re = wm(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      Re = wm(e);
    } else
      t === 27
        ? ((t = Re), La(e.type) ? ((e = eo), (eo = null), (Re = e)) : (Re = t))
        : (Re = et ? xt(e.stateNode.nextSibling) : null);
    return !0;
  }
  function Fa() {
    ((Re = et = null), (ve = !1));
  }
  function Rc() {
    var e = Ea;
    return (
      e !== null &&
        (mt === null ? (mt = e) : mt.push.apply(mt, e), (Ea = null)),
      e
    );
  }
  function bl(e) {
    Ea === null ? (Ea = [e]) : Ea.push(e);
  }
  var wc = v(null),
    Pa = null,
    aa = null;
  function _a(e, t, a) {
    (Q(wc, t._currentValue), (t._currentValue = a));
  }
  function na(e) {
    ((e._currentValue = wc.current), x(wc));
  }
  function zc(e, t, a) {
    for (; e !== null; ) {
      var n = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), n !== null && (n.childLanes |= t))
          : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t),
        e === a)
      )
        break;
      e = e.return;
    }
  }
  function xc(e, t, a, n) {
    var l = e.child;
    for (l !== null && (l.return = e); l !== null; ) {
      var u = l.dependencies;
      if (u !== null) {
        var s = l.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var d = u;
          u = l;
          for (var g = 0; g < t.length; g++)
            if (d.context === t[g]) {
              ((u.lanes |= a),
                (d = u.alternate),
                d !== null && (d.lanes |= a),
                zc(u.return, a, e),
                n || (s = null));
              break e;
            }
          u = d.next;
        }
      } else if (l.tag === 18) {
        if (((s = l.return), s === null)) throw Error(o(341));
        ((s.lanes |= a),
          (u = s.alternate),
          u !== null && (u.lanes |= a),
          zc(s, a, e),
          (s = null));
      } else s = l.child;
      if (s !== null) s.return = l;
      else
        for (s = l; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (((l = s.sibling), l !== null)) {
            ((l.return = s.return), (s = l));
            break;
          }
          s = s.return;
        }
      l = s;
    }
  }
  function jn(e, t, a, n) {
    e = null;
    for (var l = t, u = !1; l !== null; ) {
      if (!u) {
        if ((l.flags & 524288) !== 0) u = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var s = l.alternate;
        if (s === null) throw Error(o(387));
        if (((s = s.memoizedProps), s !== null)) {
          var d = l.type;
          bt(l.pendingProps.value, s.value) ||
            (e !== null ? e.push(d) : (e = [d]));
        }
      } else if (l === Te.current) {
        if (((s = l.alternate), s === null)) throw Error(o(387));
        s.memoizedState.memoizedState !== l.memoizedState.memoizedState &&
          (e !== null ? e.push(Vl) : (e = [Vl]));
      }
      l = l.return;
    }
    (e !== null && xc(t, e, a, n), (t.flags |= 262144));
  }
  function Di(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!bt(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function en(e) {
    ((Pa = e),
      (aa = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function tt(e) {
    return of(Pa, e);
  }
  function ji(e, t) {
    return (Pa === null && en(e), of(e, t));
  }
  function of(e, t) {
    var a = t._currentValue;
    if (((t = { context: t, memoizedValue: a, next: null }), aa === null)) {
      if (e === null) throw Error(o(308));
      ((aa = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else aa = aa.next = t;
    return a;
  }
  var Jy =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (a, n) {
                  e.push(n);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (a) {
                  return a();
                }));
            };
          },
    Iy = i.unstable_scheduleCallback,
    $y = i.unstable_NormalPriority,
    qe = {
      $$typeof: H,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Lc() {
    return { controller: new Jy(), data: new Map(), refCount: 0 };
  }
  function Sl(e) {
    (e.refCount--,
      e.refCount === 0 &&
        Iy($y, function () {
          e.controller.abort();
        }));
  }
  var El = null,
    Uc = 0,
    Rn = 0,
    wn = null;
  function Wy(e, t) {
    if (El === null) {
      var a = (El = []);
      ((Uc = 0),
        (Rn = Ys()),
        (wn = {
          status: "pending",
          value: void 0,
          then: function (n) {
            a.push(n);
          },
        }));
    }
    return (Uc++, t.then(rf, rf), t);
  }
  function rf() {
    if (--Uc === 0 && El !== null) {
      wn !== null && (wn.status = "fulfilled");
      var e = El;
      ((El = null), (Rn = 0), (wn = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Fy(e, t) {
    var a = [],
      n = {
        status: "pending",
        value: null,
        reason: null,
        then: function (l) {
          a.push(l);
        },
      };
    return (
      e.then(
        function () {
          ((n.status = "fulfilled"), (n.value = t));
          for (var l = 0; l < a.length; l++) (0, a[l])(t);
        },
        function (l) {
          for (n.status = "rejected", n.reason = l, l = 0; l < a.length; l++)
            (0, a[l])(void 0);
        },
      ),
      n
    );
  }
  var ff = M.S;
  M.S = function (e, t) {
    ((Jd = yt()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        Wy(e, t),
      ff !== null && ff(e, t));
  };
  var tn = v(null);
  function Hc() {
    var e = tn.current;
    return e !== null ? e : De.pooledCache;
  }
  function Ri(e, t) {
    t === null ? Q(tn, tn.current) : Q(tn, t.pool);
  }
  function df() {
    var e = Hc();
    return e === null ? null : { parent: qe._currentValue, pool: e };
  }
  var zn = Error(o(460)),
    kc = Error(o(474)),
    wi = Error(o(542)),
    zi = { then: function () {} };
  function mf(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function hf(e, t, a) {
    switch (
      ((a = e[a]),
      a === void 0 ? e.push(t) : a !== t && (t.then(Ft, Ft), (t = a)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), yf(e), e);
      default:
        if (typeof t.status == "string") t.then(Ft, Ft);
        else {
          if (((e = De), e !== null && 100 < e.shellSuspendCounter))
            throw Error(o(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (n) {
                if (t.status === "pending") {
                  var l = t;
                  ((l.status = "fulfilled"), (l.value = n));
                }
              },
              function (n) {
                if (t.status === "pending") {
                  var l = t;
                  ((l.status = "rejected"), (l.reason = n));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), yf(e), e);
        }
        throw ((nn = t), zn);
    }
  }
  function an(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function"
        ? ((nn = a), zn)
        : a;
    }
  }
  var nn = null;
  function gf() {
    if (nn === null) throw Error(o(459));
    var e = nn;
    return ((nn = null), e);
  }
  function yf(e) {
    if (e === zn || e === wi) throw Error(o(483));
  }
  var xn = null,
    Al = 0;
  function xi(e) {
    var t = Al;
    return ((Al += 1), xn === null && (xn = []), hf(xn, e, t));
  }
  function _l(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function Li(e, t) {
    throw t.$$typeof === q
      ? Error(o(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          o(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function pf(e) {
    function t(E, p) {
      if (e) {
        var T = E.deletions;
        T === null ? ((E.deletions = [p]), (E.flags |= 16)) : T.push(p);
      }
    }
    function a(E, p) {
      if (!e) return null;
      for (; p !== null; ) (t(E, p), (p = p.sibling));
      return null;
    }
    function n(E) {
      for (var p = new Map(); E !== null; )
        (E.key !== null ? p.set(E.key, E) : p.set(E.index, E), (E = E.sibling));
      return p;
    }
    function l(E, p) {
      return ((E = ea(E, p)), (E.index = 0), (E.sibling = null), E);
    }
    function u(E, p, T) {
      return (
        (E.index = T),
        e
          ? ((T = E.alternate),
            T !== null
              ? ((T = T.index), T < p ? ((E.flags |= 67108866), p) : T)
              : ((E.flags |= 67108866), p))
          : ((E.flags |= 1048576), p)
      );
    }
    function s(E) {
      return (e && E.alternate === null && (E.flags |= 67108866), E);
    }
    function d(E, p, T, j) {
      return p === null || p.tag !== 6
        ? ((p = Nc(T, E.mode, j)), (p.return = E), p)
        : ((p = l(p, T)), (p.return = E), p);
    }
    function g(E, p, T, j) {
      var ee = T.type;
      return ee === z
        ? G(E, p, T.props.children, j, T.key)
        : p !== null &&
            (p.elementType === ee ||
              (typeof ee == "object" &&
                ee !== null &&
                ee.$$typeof === ue &&
                an(ee) === p.type))
          ? ((p = l(p, T.props)), _l(p, T), (p.return = E), p)
          : ((p = Mi(T.type, T.key, T.props, null, E.mode, j)),
            _l(p, T),
            (p.return = E),
            p);
    }
    function C(E, p, T, j) {
      return p === null ||
        p.tag !== 4 ||
        p.stateNode.containerInfo !== T.containerInfo ||
        p.stateNode.implementation !== T.implementation
        ? ((p = Mc(T, E.mode, j)), (p.return = E), p)
        : ((p = l(p, T.children || [])), (p.return = E), p);
    }
    function G(E, p, T, j, ee) {
      return p === null || p.tag !== 7
        ? ((p = Wa(T, E.mode, j, ee)), (p.return = E), p)
        : ((p = l(p, T)), (p.return = E), p);
    }
    function w(E, p, T) {
      if (
        (typeof p == "string" && p !== "") ||
        typeof p == "number" ||
        typeof p == "bigint"
      )
        return ((p = Nc("" + p, E.mode, T)), (p.return = E), p);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case V:
            return (
              (T = Mi(p.type, p.key, p.props, null, E.mode, T)),
              _l(T, p),
              (T.return = E),
              T
            );
          case F:
            return ((p = Mc(p, E.mode, T)), (p.return = E), p);
          case ue:
            return ((p = an(p)), w(E, p, T));
        }
        if (Ke(p) || X(p))
          return ((p = Wa(p, E.mode, T, null)), (p.return = E), p);
        if (typeof p.then == "function") return w(E, xi(p), T);
        if (p.$$typeof === H) return w(E, ji(E, p), T);
        Li(E, p);
      }
      return null;
    }
    function O(E, p, T, j) {
      var ee = p !== null ? p.key : null;
      if (
        (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
      )
        return ee !== null ? null : d(E, p, "" + T, j);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case V:
            return T.key === ee ? g(E, p, T, j) : null;
          case F:
            return T.key === ee ? C(E, p, T, j) : null;
          case ue:
            return ((T = an(T)), O(E, p, T, j));
        }
        if (Ke(T) || X(T)) return ee !== null ? null : G(E, p, T, j, null);
        if (typeof T.then == "function") return O(E, p, xi(T), j);
        if (T.$$typeof === H) return O(E, p, ji(E, T), j);
        Li(E, T);
      }
      return null;
    }
    function N(E, p, T, j, ee) {
      if (
        (typeof j == "string" && j !== "") ||
        typeof j == "number" ||
        typeof j == "bigint"
      )
        return ((E = E.get(T) || null), d(p, E, "" + j, ee));
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case V:
            return (
              (E = E.get(j.key === null ? T : j.key) || null),
              g(p, E, j, ee)
            );
          case F:
            return (
              (E = E.get(j.key === null ? T : j.key) || null),
              C(p, E, j, ee)
            );
          case ue:
            return ((j = an(j)), N(E, p, T, j, ee));
        }
        if (Ke(j) || X(j))
          return ((E = E.get(T) || null), G(p, E, j, ee, null));
        if (typeof j.then == "function") return N(E, p, T, xi(j), ee);
        if (j.$$typeof === H) return N(E, p, T, ji(p, j), ee);
        Li(p, j);
      }
      return null;
    }
    function Z(E, p, T, j) {
      for (
        var ee = null, Se = null, $ = p, oe = (p = 0), pe = null;
        $ !== null && oe < T.length;
        oe++
      ) {
        $.index > oe ? ((pe = $), ($ = null)) : (pe = $.sibling);
        var Ee = O(E, $, T[oe], j);
        if (Ee === null) {
          $ === null && ($ = pe);
          break;
        }
        (e && $ && Ee.alternate === null && t(E, $),
          (p = u(Ee, p, oe)),
          Se === null ? (ee = Ee) : (Se.sibling = Ee),
          (Se = Ee),
          ($ = pe));
      }
      if (oe === T.length) return (a(E, $), ve && ta(E, oe), ee);
      if ($ === null) {
        for (; oe < T.length; oe++)
          (($ = w(E, T[oe], j)),
            $ !== null &&
              ((p = u($, p, oe)),
              Se === null ? (ee = $) : (Se.sibling = $),
              (Se = $)));
        return (ve && ta(E, oe), ee);
      }
      for ($ = n($); oe < T.length; oe++)
        ((pe = N($, E, oe, T[oe], j)),
          pe !== null &&
            (e &&
              pe.alternate !== null &&
              $.delete(pe.key === null ? oe : pe.key),
            (p = u(pe, p, oe)),
            Se === null ? (ee = pe) : (Se.sibling = pe),
            (Se = pe)));
      return (
        e &&
          $.forEach(function (Ba) {
            return t(E, Ba);
          }),
        ve && ta(E, oe),
        ee
      );
    }
    function ne(E, p, T, j) {
      if (T == null) throw Error(o(151));
      for (
        var ee = null, Se = null, $ = p, oe = (p = 0), pe = null, Ee = T.next();
        $ !== null && !Ee.done;
        oe++, Ee = T.next()
      ) {
        $.index > oe ? ((pe = $), ($ = null)) : (pe = $.sibling);
        var Ba = O(E, $, Ee.value, j);
        if (Ba === null) {
          $ === null && ($ = pe);
          break;
        }
        (e && $ && Ba.alternate === null && t(E, $),
          (p = u(Ba, p, oe)),
          Se === null ? (ee = Ba) : (Se.sibling = Ba),
          (Se = Ba),
          ($ = pe));
      }
      if (Ee.done) return (a(E, $), ve && ta(E, oe), ee);
      if ($ === null) {
        for (; !Ee.done; oe++, Ee = T.next())
          ((Ee = w(E, Ee.value, j)),
            Ee !== null &&
              ((p = u(Ee, p, oe)),
              Se === null ? (ee = Ee) : (Se.sibling = Ee),
              (Se = Ee)));
        return (ve && ta(E, oe), ee);
      }
      for ($ = n($); !Ee.done; oe++, Ee = T.next())
        ((Ee = N($, E, oe, Ee.value, j)),
          Ee !== null &&
            (e &&
              Ee.alternate !== null &&
              $.delete(Ee.key === null ? oe : Ee.key),
            (p = u(Ee, p, oe)),
            Se === null ? (ee = Ee) : (Se.sibling = Ee),
            (Se = Ee)));
      return (
        e &&
          $.forEach(function (ov) {
            return t(E, ov);
          }),
        ve && ta(E, oe),
        ee
      );
    }
    function Ge(E, p, T, j) {
      if (
        (typeof T == "object" &&
          T !== null &&
          T.type === z &&
          T.key === null &&
          (T = T.props.children),
        typeof T == "object" && T !== null)
      ) {
        switch (T.$$typeof) {
          case V:
            e: {
              for (var ee = T.key; p !== null; ) {
                if (p.key === ee) {
                  if (((ee = T.type), ee === z)) {
                    if (p.tag === 7) {
                      (a(E, p.sibling),
                        (j = l(p, T.props.children)),
                        (j.return = E),
                        (E = j));
                      break e;
                    }
                  } else if (
                    p.elementType === ee ||
                    (typeof ee == "object" &&
                      ee !== null &&
                      ee.$$typeof === ue &&
                      an(ee) === p.type)
                  ) {
                    (a(E, p.sibling),
                      (j = l(p, T.props)),
                      _l(j, T),
                      (j.return = E),
                      (E = j));
                    break e;
                  }
                  a(E, p);
                  break;
                } else t(E, p);
                p = p.sibling;
              }
              T.type === z
                ? ((j = Wa(T.props.children, E.mode, j, T.key)),
                  (j.return = E),
                  (E = j))
                : ((j = Mi(T.type, T.key, T.props, null, E.mode, j)),
                  _l(j, T),
                  (j.return = E),
                  (E = j));
            }
            return s(E);
          case F:
            e: {
              for (ee = T.key; p !== null; ) {
                if (p.key === ee)
                  if (
                    p.tag === 4 &&
                    p.stateNode.containerInfo === T.containerInfo &&
                    p.stateNode.implementation === T.implementation
                  ) {
                    (a(E, p.sibling),
                      (j = l(p, T.children || [])),
                      (j.return = E),
                      (E = j));
                    break e;
                  } else {
                    a(E, p);
                    break;
                  }
                else t(E, p);
                p = p.sibling;
              }
              ((j = Mc(T, E.mode, j)), (j.return = E), (E = j));
            }
            return s(E);
          case ue:
            return ((T = an(T)), Ge(E, p, T, j));
        }
        if (Ke(T)) return Z(E, p, T, j);
        if (X(T)) {
          if (((ee = X(T)), typeof ee != "function")) throw Error(o(150));
          return ((T = ee.call(T)), ne(E, p, T, j));
        }
        if (typeof T.then == "function") return Ge(E, p, xi(T), j);
        if (T.$$typeof === H) return Ge(E, p, ji(E, T), j);
        Li(E, T);
      }
      return (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
        ? ((T = "" + T),
          p !== null && p.tag === 6
            ? (a(E, p.sibling), (j = l(p, T)), (j.return = E), (E = j))
            : (a(E, p), (j = Nc(T, E.mode, j)), (j.return = E), (E = j)),
          s(E))
        : a(E, p);
    }
    return function (E, p, T, j) {
      try {
        Al = 0;
        var ee = Ge(E, p, T, j);
        return ((xn = null), ee);
      } catch ($) {
        if ($ === zn || $ === wi) throw $;
        var Se = St(29, $, null, E.mode);
        return ((Se.lanes = j), (Se.return = E), Se);
      }
    };
  }
  var ln = pf(!0),
    vf = pf(!1),
    Ta = !1;
  function Yc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Bc(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function Ca(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Oa(e, t, a) {
    var n = e.updateQueue;
    if (n === null) return null;
    if (((n = n.shared), (Ae & 2) !== 0)) {
      var l = n.pending;
      return (
        l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
        (n.pending = t),
        (t = Ni(e)),
        ef(e, null, a),
        t
      );
    }
    return (Oi(e, n, t, a), Ni(e));
  }
  function Tl(e, t, a) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (a & 4194048) !== 0))
    ) {
      var n = t.lanes;
      ((n &= e.pendingLanes), (a |= n), (t.lanes = a), sr(e, a));
    }
  }
  function Kc(e, t) {
    var a = e.updateQueue,
      n = e.alternate;
    if (n !== null && ((n = n.updateQueue), a === n)) {
      var l = null,
        u = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var s = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          };
          (u === null ? (l = u = s) : (u = u.next = s), (a = a.next));
        } while (a !== null);
        u === null ? (l = u = t) : (u = u.next = t);
      } else l = u = t;
      ((a = {
        baseState: n.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: u,
        shared: n.shared,
        callbacks: n.callbacks,
      }),
        (e.updateQueue = a));
      return;
    }
    ((e = a.lastBaseUpdate),
      e === null ? (a.firstBaseUpdate = t) : (e.next = t),
      (a.lastBaseUpdate = t));
  }
  var qc = !1;
  function Cl() {
    if (qc) {
      var e = wn;
      if (e !== null) throw e;
    }
  }
  function Ol(e, t, a, n) {
    qc = !1;
    var l = e.updateQueue;
    Ta = !1;
    var u = l.firstBaseUpdate,
      s = l.lastBaseUpdate,
      d = l.shared.pending;
    if (d !== null) {
      l.shared.pending = null;
      var g = d,
        C = g.next;
      ((g.next = null), s === null ? (u = C) : (s.next = C), (s = g));
      var G = e.alternate;
      G !== null &&
        ((G = G.updateQueue),
        (d = G.lastBaseUpdate),
        d !== s &&
          (d === null ? (G.firstBaseUpdate = C) : (d.next = C),
          (G.lastBaseUpdate = g)));
    }
    if (u !== null) {
      var w = l.baseState;
      ((s = 0), (G = C = g = null), (d = u));
      do {
        var O = d.lane & -536870913,
          N = O !== d.lane;
        if (N ? (ye & O) === O : (n & O) === O) {
          (O !== 0 && O === Rn && (qc = !0),
            G !== null &&
              (G = G.next =
                {
                  lane: 0,
                  tag: d.tag,
                  payload: d.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var Z = e,
              ne = d;
            O = t;
            var Ge = a;
            switch (ne.tag) {
              case 1:
                if (((Z = ne.payload), typeof Z == "function")) {
                  w = Z.call(Ge, w, O);
                  break e;
                }
                w = Z;
                break e;
              case 3:
                Z.flags = (Z.flags & -65537) | 128;
              case 0:
                if (
                  ((Z = ne.payload),
                  (O = typeof Z == "function" ? Z.call(Ge, w, O) : Z),
                  O == null)
                )
                  break e;
                w = U({}, w, O);
                break e;
              case 2:
                Ta = !0;
            }
          }
          ((O = d.callback),
            O !== null &&
              ((e.flags |= 64),
              N && (e.flags |= 8192),
              (N = l.callbacks),
              N === null ? (l.callbacks = [O]) : N.push(O)));
        } else
          ((N = {
            lane: O,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null,
          }),
            G === null ? ((C = G = N), (g = w)) : (G = G.next = N),
            (s |= O));
        if (((d = d.next), d === null)) {
          if (((d = l.shared.pending), d === null)) break;
          ((N = d),
            (d = N.next),
            (N.next = null),
            (l.lastBaseUpdate = N),
            (l.shared.pending = null));
        }
      } while (!0);
      (G === null && (g = w),
        (l.baseState = g),
        (l.firstBaseUpdate = C),
        (l.lastBaseUpdate = G),
        u === null && (l.shared.lanes = 0),
        (ja |= s),
        (e.lanes = s),
        (e.memoizedState = w));
    }
  }
  function bf(e, t) {
    if (typeof e != "function") throw Error(o(191, e));
    e.call(t);
  }
  function Sf(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++) bf(a[e], t);
  }
  var Ln = v(null),
    Ui = v(0);
  function Ef(e, t) {
    ((e = da), Q(Ui, e), Q(Ln, t), (da = e | t.baseLanes));
  }
  function Xc() {
    (Q(Ui, da), Q(Ln, Ln.current));
  }
  function Qc() {
    ((da = Ui.current), x(Ln), x(Ui));
  }
  var Et = v(null),
    zt = null;
  function Na(e) {
    var t = e.alternate;
    (Q(Ye, Ye.current & 1),
      Q(Et, e),
      zt === null &&
        (t === null || Ln.current !== null || t.memoizedState !== null) &&
        (zt = e));
  }
  function Vc(e) {
    (Q(Ye, Ye.current), Q(Et, e), zt === null && (zt = e));
  }
  function Af(e) {
    e.tag === 22
      ? (Q(Ye, Ye.current), Q(Et, e), zt === null && (zt = e))
      : Ma();
  }
  function Ma() {
    (Q(Ye, Ye.current), Q(Et, Et.current));
  }
  function At(e) {
    (x(Et), zt === e && (zt = null), x(Ye));
  }
  var Ye = v(0);
  function Hi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && ((a = a.dehydrated), a === null || Fs(a) || Ps(a)))
          return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var la = 0,
    se = null,
    Ne = null,
    Xe = null,
    ki = !1,
    Un = !1,
    un = !1,
    Yi = 0,
    Nl = 0,
    Hn = null,
    Py = 0;
  function xe() {
    throw Error(o(321));
  }
  function Zc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!bt(e[a], t[a])) return !1;
    return !0;
  }
  function Jc(e, t, a, n, l, u) {
    return (
      (la = u),
      (se = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (M.H = e === null || e.memoizedState === null ? id : os),
      (un = !1),
      (u = a(n, l)),
      (un = !1),
      Un && (u = Tf(t, a, n, l)),
      _f(e),
      u
    );
  }
  function _f(e) {
    M.H = Dl;
    var t = Ne !== null && Ne.next !== null;
    if (((la = 0), (Xe = Ne = se = null), (ki = !1), (Nl = 0), (Hn = null), t))
      throw Error(o(300));
    e === null ||
      Qe ||
      ((e = e.dependencies), e !== null && Di(e) && (Qe = !0));
  }
  function Tf(e, t, a, n) {
    se = e;
    var l = 0;
    do {
      if ((Un && (Hn = null), (Nl = 0), (Un = !1), 25 <= l))
        throw Error(o(301));
      if (((l += 1), (Xe = Ne = null), e.updateQueue != null)) {
        var u = e.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((M.H = ud), (u = t(a, n)));
    } while (Un);
    return u;
  }
  function ep() {
    var e = M.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? Ml(t) : t),
      (e = e.useState()[0]),
      (Ne !== null ? Ne.memoizedState : null) !== e && (se.flags |= 1024),
      t
    );
  }
  function Ic() {
    var e = Yi !== 0;
    return ((Yi = 0), e);
  }
  function $c(e, t, a) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~a));
  }
  function Wc(e) {
    if (ki) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      ki = !1;
    }
    ((la = 0), (Xe = Ne = se = null), (Un = !1), (Nl = Yi = 0), (Hn = null));
  }
  function ct() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Xe === null ? (se.memoizedState = Xe = e) : (Xe = Xe.next = e), Xe);
  }
  function Be() {
    if (Ne === null) {
      var e = se.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ne.next;
    var t = Xe === null ? se.memoizedState : Xe.next;
    if (t !== null) ((Xe = t), (Ne = e));
    else {
      if (e === null)
        throw se.alternate === null ? Error(o(467)) : Error(o(310));
      ((Ne = e),
        (e = {
          memoizedState: Ne.memoizedState,
          baseState: Ne.baseState,
          baseQueue: Ne.baseQueue,
          queue: Ne.queue,
          next: null,
        }),
        Xe === null ? (se.memoizedState = Xe = e) : (Xe = Xe.next = e));
    }
    return Xe;
  }
  function Bi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ml(e) {
    var t = Nl;
    return (
      (Nl += 1),
      Hn === null && (Hn = []),
      (e = hf(Hn, e, t)),
      (t = se),
      (Xe === null ? t.memoizedState : Xe.next) === null &&
        ((t = t.alternate),
        (M.H = t === null || t.memoizedState === null ? id : os)),
      e
    );
  }
  function Ki(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ml(e);
      if (e.$$typeof === H) return tt(e);
    }
    throw Error(o(438, String(e)));
  }
  function Fc(e) {
    var t = null,
      a = se.updateQueue;
    if ((a !== null && (t = a.memoCache), t == null)) {
      var n = se.alternate;
      n !== null &&
        ((n = n.updateQueue),
        n !== null &&
          ((n = n.memoCache),
          n != null &&
            (t = {
              data: n.data.map(function (l) {
                return l.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      a === null && ((a = Bi()), (se.updateQueue = a)),
      (a.memoCache = t),
      (a = t.data[t.index]),
      a === void 0)
    )
      for (a = t.data[t.index] = Array(e), n = 0; n < e; n++) a[n] = Ue;
    return (t.index++, a);
  }
  function ia(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function qi(e) {
    var t = Be();
    return Pc(t, Ne, e);
  }
  function Pc(e, t, a) {
    var n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = a;
    var l = e.baseQueue,
      u = n.pending;
    if (u !== null) {
      if (l !== null) {
        var s = l.next;
        ((l.next = u.next), (u.next = s));
      }
      ((t.baseQueue = l = u), (n.pending = null));
    }
    if (((u = e.baseState), l === null)) e.memoizedState = u;
    else {
      t = l.next;
      var d = (s = null),
        g = null,
        C = t,
        G = !1;
      do {
        var w = C.lane & -536870913;
        if (w !== C.lane ? (ye & w) === w : (la & w) === w) {
          var O = C.revertLane;
          if (O === 0)
            (g !== null &&
              (g = g.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: C.action,
                  hasEagerState: C.hasEagerState,
                  eagerState: C.eagerState,
                  next: null,
                }),
              w === Rn && (G = !0));
          else if ((la & O) === O) {
            ((C = C.next), O === Rn && (G = !0));
            continue;
          } else
            ((w = {
              lane: 0,
              revertLane: C.revertLane,
              gesture: null,
              action: C.action,
              hasEagerState: C.hasEagerState,
              eagerState: C.eagerState,
              next: null,
            }),
              g === null ? ((d = g = w), (s = u)) : (g = g.next = w),
              (se.lanes |= O),
              (ja |= O));
          ((w = C.action),
            un && a(u, w),
            (u = C.hasEagerState ? C.eagerState : a(u, w)));
        } else
          ((O = {
            lane: w,
            revertLane: C.revertLane,
            gesture: C.gesture,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null,
          }),
            g === null ? ((d = g = O), (s = u)) : (g = g.next = O),
            (se.lanes |= w),
            (ja |= w));
        C = C.next;
      } while (C !== null && C !== t);
      if (
        (g === null ? (s = u) : (g.next = d),
        !bt(u, e.memoizedState) && ((Qe = !0), G && ((a = wn), a !== null)))
      )
        throw a;
      ((e.memoizedState = u),
        (e.baseState = s),
        (e.baseQueue = g),
        (n.lastRenderedState = u));
    }
    return (l === null && (n.lanes = 0), [e.memoizedState, n.dispatch]);
  }
  function es(e) {
    var t = Be(),
      a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var n = a.dispatch,
      l = a.pending,
      u = t.memoizedState;
    if (l !== null) {
      a.pending = null;
      var s = (l = l.next);
      do ((u = e(u, s.action)), (s = s.next));
      while (s !== l);
      (bt(u, t.memoizedState) || (Qe = !0),
        (t.memoizedState = u),
        t.baseQueue === null && (t.baseState = u),
        (a.lastRenderedState = u));
    }
    return [u, n];
  }
  function Cf(e, t, a) {
    var n = se,
      l = Be(),
      u = ve;
    if (u) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = t();
    var s = !bt((Ne || l).memoizedState, a);
    if (
      (s && ((l.memoizedState = a), (Qe = !0)),
      (l = l.queue),
      ns(Mf.bind(null, n, l, e), [e]),
      l.getSnapshot !== t || s || (Xe !== null && Xe.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        kn(9, { destroy: void 0 }, Nf.bind(null, n, l, a, t), null),
        De === null)
      )
        throw Error(o(349));
      u || (la & 127) !== 0 || Of(n, t, a);
    }
    return a;
  }
  function Of(e, t, a) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: a }),
      (t = se.updateQueue),
      t === null
        ? ((t = Bi()), (se.updateQueue = t), (t.stores = [e]))
        : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e)));
  }
  function Nf(e, t, a, n) {
    ((t.value = a), (t.getSnapshot = n), Gf(t) && Df(e));
  }
  function Mf(e, t, a) {
    return a(function () {
      Gf(t) && Df(e);
    });
  }
  function Gf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !bt(e, a);
    } catch {
      return !0;
    }
  }
  function Df(e) {
    var t = $a(e, 2);
    t !== null && ht(t, e, 2);
  }
  function ts(e) {
    var t = ct();
    if (typeof e == "function") {
      var a = e;
      if (((e = a()), un)) {
        pa(!0);
        try {
          a();
        } finally {
          pa(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ia,
        lastRenderedState: e,
      }),
      t
    );
  }
  function jf(e, t, a, n) {
    return ((e.baseState = a), Pc(e, Ne, typeof n == "function" ? n : ia));
  }
  function tp(e, t, a, n, l) {
    if (Vi(e)) throw Error(o(485));
    if (((e = t.action), e !== null)) {
      var u = {
        payload: l,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (s) {
          u.listeners.push(s);
        },
      };
      (M.T !== null ? a(!0) : (u.isTransition = !1),
        n(u),
        (a = t.pending),
        a === null
          ? ((u.next = t.pending = u), Rf(t, u))
          : ((u.next = a.next), (t.pending = a.next = u)));
    }
  }
  function Rf(e, t) {
    var a = t.action,
      n = t.payload,
      l = e.state;
    if (t.isTransition) {
      var u = M.T,
        s = {};
      M.T = s;
      try {
        var d = a(l, n),
          g = M.S;
        (g !== null && g(s, d), wf(e, t, d));
      } catch (C) {
        as(e, t, C);
      } finally {
        (u !== null && s.types !== null && (u.types = s.types), (M.T = u));
      }
    } else
      try {
        ((u = a(l, n)), wf(e, t, u));
      } catch (C) {
        as(e, t, C);
      }
  }
  function wf(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (n) {
            zf(e, t, n);
          },
          function (n) {
            return as(e, t, n);
          },
        )
      : zf(e, t, a);
  }
  function zf(e, t, a) {
    ((t.status = "fulfilled"),
      (t.value = a),
      xf(t),
      (e.state = a),
      (t = e.pending),
      t !== null &&
        ((a = t.next),
        a === t ? (e.pending = null) : ((a = a.next), (t.next = a), Rf(e, a))));
  }
  function as(e, t, a) {
    var n = e.pending;
    if (((e.pending = null), n !== null)) {
      n = n.next;
      do ((t.status = "rejected"), (t.reason = a), xf(t), (t = t.next));
      while (t !== n);
    }
    e.action = null;
  }
  function xf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Lf(e, t) {
    return t;
  }
  function Uf(e, t) {
    if (ve) {
      var a = De.formState;
      if (a !== null) {
        e: {
          var n = se;
          if (ve) {
            if (Re) {
              t: {
                for (var l = Re, u = wt; l.nodeType !== 8; ) {
                  if (!u) {
                    l = null;
                    break t;
                  }
                  if (((l = xt(l.nextSibling)), l === null)) {
                    l = null;
                    break t;
                  }
                }
                ((u = l.data), (l = u === "F!" || u === "F" ? l : null));
              }
              if (l) {
                ((Re = xt(l.nextSibling)), (n = l.data === "F!"));
                break e;
              }
            }
            Aa(n);
          }
          n = !1;
        }
        n && (t = a[0]);
      }
    }
    return (
      (a = ct()),
      (a.memoizedState = a.baseState = t),
      (n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Lf,
        lastRenderedState: t,
      }),
      (a.queue = n),
      (a = ad.bind(null, se, n)),
      (n.dispatch = a),
      (n = ts(!1)),
      (u = ss.bind(null, se, !1, n.queue)),
      (n = ct()),
      (l = { state: t, dispatch: null, action: e, pending: null }),
      (n.queue = l),
      (a = tp.bind(null, se, l, u, a)),
      (l.dispatch = a),
      (n.memoizedState = e),
      [t, a, !1]
    );
  }
  function Hf(e) {
    var t = Be();
    return kf(t, Ne, e);
  }
  function kf(e, t, a) {
    if (
      ((t = Pc(e, t, Lf)[0]),
      (e = qi(ia)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var n = Ml(t);
      } catch (s) {
        throw s === zn ? wi : s;
      }
    else n = t;
    t = Be();
    var l = t.queue,
      u = l.dispatch;
    return (
      a !== t.memoizedState &&
        ((se.flags |= 2048),
        kn(9, { destroy: void 0 }, ap.bind(null, l, a), null)),
      [n, u, e]
    );
  }
  function ap(e, t) {
    e.action = t;
  }
  function Yf(e) {
    var t = Be(),
      a = Ne;
    if (a !== null) return kf(t, a, e);
    (Be(), (t = t.memoizedState), (a = Be()));
    var n = a.queue.dispatch;
    return ((a.memoizedState = e), [t, n, !1]);
  }
  function kn(e, t, a, n) {
    return (
      (e = { tag: e, create: a, deps: n, inst: t, next: null }),
      (t = se.updateQueue),
      t === null && ((t = Bi()), (se.updateQueue = t)),
      (a = t.lastEffect),
      a === null
        ? (t.lastEffect = e.next = e)
        : ((n = a.next), (a.next = e), (e.next = n), (t.lastEffect = e)),
      e
    );
  }
  function Bf() {
    return Be().memoizedState;
  }
  function Xi(e, t, a, n) {
    var l = ct();
    ((se.flags |= e),
      (l.memoizedState = kn(
        1 | t,
        { destroy: void 0 },
        a,
        n === void 0 ? null : n,
      )));
  }
  function Qi(e, t, a, n) {
    var l = Be();
    n = n === void 0 ? null : n;
    var u = l.memoizedState.inst;
    Ne !== null && n !== null && Zc(n, Ne.memoizedState.deps)
      ? (l.memoizedState = kn(t, u, a, n))
      : ((se.flags |= e), (l.memoizedState = kn(1 | t, u, a, n)));
  }
  function Kf(e, t) {
    Xi(8390656, 8, e, t);
  }
  function ns(e, t) {
    Qi(2048, 8, e, t);
  }
  function np(e) {
    se.flags |= 4;
    var t = se.updateQueue;
    if (t === null) ((t = Bi()), (se.updateQueue = t), (t.events = [e]));
    else {
      var a = t.events;
      a === null ? (t.events = [e]) : a.push(e);
    }
  }
  function qf(e) {
    var t = Be().memoizedState;
    return (
      np({ ref: t, nextImpl: e }),
      function () {
        if ((Ae & 2) !== 0) throw Error(o(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function Xf(e, t) {
    return Qi(4, 2, e, t);
  }
  function Qf(e, t) {
    return Qi(4, 4, e, t);
  }
  function Vf(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function () {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Zf(e, t, a) {
    ((a = a != null ? a.concat([e]) : null), Qi(4, 4, Vf.bind(null, t, e), a));
  }
  function ls() {}
  function Jf(e, t) {
    var a = Be();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    return t !== null && Zc(t, n[1]) ? n[0] : ((a.memoizedState = [e, t]), e);
  }
  function If(e, t) {
    var a = Be();
    t = t === void 0 ? null : t;
    var n = a.memoizedState;
    if (t !== null && Zc(t, n[1])) return n[0];
    if (((n = e()), un)) {
      pa(!0);
      try {
        e();
      } finally {
        pa(!1);
      }
    }
    return ((a.memoizedState = [n, t]), n);
  }
  function is(e, t, a) {
    return a === void 0 || ((la & 1073741824) !== 0 && (ye & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = a), (e = $d()), (se.lanes |= e), (ja |= e), a);
  }
  function $f(e, t, a, n) {
    return bt(a, t)
      ? a
      : Ln.current !== null
        ? ((e = is(e, a, n)), bt(e, t) || (Qe = !0), e)
        : (la & 42) === 0 || ((la & 1073741824) !== 0 && (ye & 261930) === 0)
          ? ((Qe = !0), (e.memoizedState = a))
          : ((e = $d()), (se.lanes |= e), (ja |= e), t);
  }
  function Wf(e, t, a, n, l) {
    var u = B.p;
    B.p = u !== 0 && 8 > u ? u : 8;
    var s = M.T,
      d = {};
    ((M.T = d), ss(e, !1, t, a));
    try {
      var g = l(),
        C = M.S;
      if (
        (C !== null && C(d, g),
        g !== null && typeof g == "object" && typeof g.then == "function")
      ) {
        var G = Fy(g, n);
        Gl(e, t, G, Ct(e));
      } else Gl(e, t, n, Ct(e));
    } catch (w) {
      Gl(e, t, { then: function () {}, status: "rejected", reason: w }, Ct());
    } finally {
      ((B.p = u),
        s !== null && d.types !== null && (s.types = d.types),
        (M.T = s));
    }
  }
  function lp() {}
  function us(e, t, a, n) {
    if (e.tag !== 5) throw Error(o(476));
    var l = Ff(e).queue;
    Wf(
      e,
      l,
      t,
      P,
      a === null
        ? lp
        : function () {
            return (Pf(e), a(n));
          },
    );
  }
  function Ff(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: P,
      baseState: P,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ia,
        lastRenderedState: P,
      },
      next: null,
    };
    var a = {};
    return (
      (t.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ia,
          lastRenderedState: a,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function Pf(e) {
    var t = Ff(e);
    (t.next === null && (t = e.alternate.memoizedState),
      Gl(e, t.next.queue, {}, Ct()));
  }
  function cs() {
    return tt(Vl);
  }
  function ed() {
    return Be().memoizedState;
  }
  function td() {
    return Be().memoizedState;
  }
  function ip(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = Ct();
          e = Ca(a);
          var n = Oa(t, e, a);
          (n !== null && (ht(n, t, a), Tl(n, t, a)),
            (t = { cache: Lc() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function up(e, t, a) {
    var n = Ct();
    ((a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Vi(e)
        ? nd(t, a)
        : ((a = Cc(e, t, a, n)), a !== null && (ht(a, e, n), ld(a, t, n))));
  }
  function ad(e, t, a) {
    var n = Ct();
    Gl(e, t, a, n);
  }
  function Gl(e, t, a, n) {
    var l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Vi(e)) nd(t, l);
    else {
      var u = e.alternate;
      if (
        e.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = t.lastRenderedReducer), u !== null)
      )
        try {
          var s = t.lastRenderedState,
            d = u(s, a);
          if (((l.hasEagerState = !0), (l.eagerState = d), bt(d, s)))
            return (Oi(e, t, l, 0), De === null && Ci(), !1);
        } catch {}
      if (((a = Cc(e, t, l, n)), a !== null))
        return (ht(a, e, n), ld(a, t, n), !0);
    }
    return !1;
  }
  function ss(e, t, a, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: Ys(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Vi(e))
    ) {
      if (t) throw Error(o(479));
    } else ((t = Cc(e, a, n, 2)), t !== null && ht(t, e, 2));
  }
  function Vi(e) {
    var t = e.alternate;
    return e === se || (t !== null && t === se);
  }
  function nd(e, t) {
    Un = ki = !0;
    var a = e.pending;
    (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
      (e.pending = t));
  }
  function ld(e, t, a) {
    if ((a & 4194048) !== 0) {
      var n = t.lanes;
      ((n &= e.pendingLanes), (a |= n), (t.lanes = a), sr(e, a));
    }
  }
  var Dl = {
    readContext: tt,
    use: Ki,
    useCallback: xe,
    useContext: xe,
    useEffect: xe,
    useImperativeHandle: xe,
    useLayoutEffect: xe,
    useInsertionEffect: xe,
    useMemo: xe,
    useReducer: xe,
    useRef: xe,
    useState: xe,
    useDebugValue: xe,
    useDeferredValue: xe,
    useTransition: xe,
    useSyncExternalStore: xe,
    useId: xe,
    useHostTransitionStatus: xe,
    useFormState: xe,
    useActionState: xe,
    useOptimistic: xe,
    useMemoCache: xe,
    useCacheRefresh: xe,
  };
  Dl.useEffectEvent = xe;
  var id = {
      readContext: tt,
      use: Ki,
      useCallback: function (e, t) {
        return ((ct().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: tt,
      useEffect: Kf,
      useImperativeHandle: function (e, t, a) {
        ((a = a != null ? a.concat([e]) : null),
          Xi(4194308, 4, Vf.bind(null, t, e), a));
      },
      useLayoutEffect: function (e, t) {
        return Xi(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Xi(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var a = ct();
        t = t === void 0 ? null : t;
        var n = e();
        if (un) {
          pa(!0);
          try {
            e();
          } finally {
            pa(!1);
          }
        }
        return ((a.memoizedState = [n, t]), n);
      },
      useReducer: function (e, t, a) {
        var n = ct();
        if (a !== void 0) {
          var l = a(t);
          if (un) {
            pa(!0);
            try {
              a(t);
            } finally {
              pa(!1);
            }
          }
        } else l = t;
        return (
          (n.memoizedState = n.baseState = l),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: l,
          }),
          (n.queue = e),
          (e = e.dispatch = up.bind(null, se, e)),
          [n.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = ct();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = ts(e);
        var t = e.queue,
          a = ad.bind(null, se, t);
        return ((t.dispatch = a), [e.memoizedState, a]);
      },
      useDebugValue: ls,
      useDeferredValue: function (e, t) {
        var a = ct();
        return is(a, e, t);
      },
      useTransition: function () {
        var e = ts(!1);
        return (
          (e = Wf.bind(null, se, e.queue, !0, !1)),
          (ct().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, a) {
        var n = se,
          l = ct();
        if (ve) {
          if (a === void 0) throw Error(o(407));
          a = a();
        } else {
          if (((a = t()), De === null)) throw Error(o(349));
          (ye & 127) !== 0 || Of(n, t, a);
        }
        l.memoizedState = a;
        var u = { value: a, getSnapshot: t };
        return (
          (l.queue = u),
          Kf(Mf.bind(null, n, u, e), [e]),
          (n.flags |= 2048),
          kn(9, { destroy: void 0 }, Nf.bind(null, n, u, a, t), null),
          a
        );
      },
      useId: function () {
        var e = ct(),
          t = De.identifierPrefix;
        if (ve) {
          var a = qt,
            n = Kt;
          ((a = (n & ~(1 << (32 - vt(n) - 1))).toString(32) + a),
            (t = "_" + t + "R_" + a),
            (a = Yi++),
            0 < a && (t += "H" + a.toString(32)),
            (t += "_"));
        } else ((a = Py++), (t = "_" + t + "r_" + a.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: cs,
      useFormState: Uf,
      useActionState: Uf,
      useOptimistic: function (e) {
        var t = ct();
        t.memoizedState = t.baseState = e;
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = a),
          (t = ss.bind(null, se, !0, a)),
          (a.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: Fc,
      useCacheRefresh: function () {
        return (ct().memoizedState = ip.bind(null, se));
      },
      useEffectEvent: function (e) {
        var t = ct(),
          a = { impl: e };
        return (
          (t.memoizedState = a),
          function () {
            if ((Ae & 2) !== 0) throw Error(o(440));
            return a.impl.apply(void 0, arguments);
          }
        );
      },
    },
    os = {
      readContext: tt,
      use: Ki,
      useCallback: Jf,
      useContext: tt,
      useEffect: ns,
      useImperativeHandle: Zf,
      useInsertionEffect: Xf,
      useLayoutEffect: Qf,
      useMemo: If,
      useReducer: qi,
      useRef: Bf,
      useState: function () {
        return qi(ia);
      },
      useDebugValue: ls,
      useDeferredValue: function (e, t) {
        var a = Be();
        return $f(a, Ne.memoizedState, e, t);
      },
      useTransition: function () {
        var e = qi(ia)[0],
          t = Be().memoizedState;
        return [typeof e == "boolean" ? e : Ml(e), t];
      },
      useSyncExternalStore: Cf,
      useId: ed,
      useHostTransitionStatus: cs,
      useFormState: Hf,
      useActionState: Hf,
      useOptimistic: function (e, t) {
        var a = Be();
        return jf(a, Ne, e, t);
      },
      useMemoCache: Fc,
      useCacheRefresh: td,
    };
  os.useEffectEvent = qf;
  var ud = {
    readContext: tt,
    use: Ki,
    useCallback: Jf,
    useContext: tt,
    useEffect: ns,
    useImperativeHandle: Zf,
    useInsertionEffect: Xf,
    useLayoutEffect: Qf,
    useMemo: If,
    useReducer: es,
    useRef: Bf,
    useState: function () {
      return es(ia);
    },
    useDebugValue: ls,
    useDeferredValue: function (e, t) {
      var a = Be();
      return Ne === null ? is(a, e, t) : $f(a, Ne.memoizedState, e, t);
    },
    useTransition: function () {
      var e = es(ia)[0],
        t = Be().memoizedState;
      return [typeof e == "boolean" ? e : Ml(e), t];
    },
    useSyncExternalStore: Cf,
    useId: ed,
    useHostTransitionStatus: cs,
    useFormState: Yf,
    useActionState: Yf,
    useOptimistic: function (e, t) {
      var a = Be();
      return Ne !== null
        ? jf(a, Ne, e, t)
        : ((a.baseState = e), [e, a.queue.dispatch]);
    },
    useMemoCache: Fc,
    useCacheRefresh: td,
  };
  ud.useEffectEvent = qf;
  function rs(e, t, a, n) {
    ((t = e.memoizedState),
      (a = a(n, t)),
      (a = a == null ? t : U({}, t, a)),
      (e.memoizedState = a),
      e.lanes === 0 && (e.updateQueue.baseState = a));
  }
  var fs = {
    enqueueSetState: function (e, t, a) {
      e = e._reactInternals;
      var n = Ct(),
        l = Ca(n);
      ((l.payload = t),
        a != null && (l.callback = a),
        (t = Oa(e, l, n)),
        t !== null && (ht(t, e, n), Tl(t, e, n)));
    },
    enqueueReplaceState: function (e, t, a) {
      e = e._reactInternals;
      var n = Ct(),
        l = Ca(n);
      ((l.tag = 1),
        (l.payload = t),
        a != null && (l.callback = a),
        (t = Oa(e, l, n)),
        t !== null && (ht(t, e, n), Tl(t, e, n)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var a = Ct(),
        n = Ca(a);
      ((n.tag = 2),
        t != null && (n.callback = t),
        (t = Oa(e, n, a)),
        t !== null && (ht(t, e, a), Tl(t, e, a)));
    },
  };
  function cd(e, t, a, n, l, u, s) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(n, u, s)
        : t.prototype && t.prototype.isPureReactComponent
          ? !yl(a, n) || !yl(l, u)
          : !0
    );
  }
  function sd(e, t, a, n) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(a, n),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(a, n),
      t.state !== e && fs.enqueueReplaceState(t, t.state, null));
  }
  function cn(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var n in t) n !== "ref" && (a[n] = t[n]);
    }
    if ((e = e.defaultProps)) {
      a === t && (a = U({}, a));
      for (var l in e) a[l] === void 0 && (a[l] = e[l]);
    }
    return a;
  }
  function od(e) {
    Ti(e);
  }
  function rd(e) {
    console.error(e);
  }
  function fd(e) {
    Ti(e);
  }
  function Zi(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function dd(e, t, a) {
    try {
      var n = e.onCaughtError;
      n(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  function ds(e, t, a) {
    return (
      (a = Ca(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        Zi(e, t);
      }),
      a
    );
  }
  function md(e) {
    return ((e = Ca(e)), (e.tag = 3), e);
  }
  function hd(e, t, a, n) {
    var l = a.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var u = n.value;
      ((e.payload = function () {
        return l(u);
      }),
        (e.callback = function () {
          dd(t, a, n);
        }));
    }
    var s = a.stateNode;
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (e.callback = function () {
        (dd(t, a, n),
          typeof l != "function" &&
            (Ra === null ? (Ra = new Set([this])) : Ra.add(this)));
        var d = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: d !== null ? d : "",
        });
      });
  }
  function cp(e, t, a, n, l) {
    if (
      ((a.flags |= 32768),
      n !== null && typeof n == "object" && typeof n.then == "function")
    ) {
      if (
        ((t = a.alternate),
        t !== null && jn(t, a, l, !0),
        (a = Et.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 31:
          case 13:
            return (
              zt === null ? iu() : a.alternate === null && Le === 0 && (Le = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = l),
              n === zi
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null ? (a.updateQueue = new Set([n])) : t.add(n),
                  Us(e, n, l)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              n === zi
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([n]),
                      }),
                      (a.updateQueue = t))
                    : ((a = t.retryQueue),
                      a === null ? (t.retryQueue = new Set([n])) : a.add(n)),
                  Us(e, n, l)),
              !1
            );
        }
        throw Error(o(435, a.tag));
      }
      return (Us(e, n, l), iu(), !1);
    }
    if (ve)
      return (
        (t = Et.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = l),
            n !== jc && ((e = Error(o(422), { cause: n })), bl(Dt(e, a))))
          : (n !== jc && ((t = Error(o(423), { cause: n })), bl(Dt(t, a))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (l &= -l),
            (e.lanes |= l),
            (n = Dt(n, a)),
            (l = ds(e.stateNode, n, l)),
            Kc(e, l),
            Le !== 4 && (Le = 2)),
        !1
      );
    var u = Error(o(520), { cause: n });
    if (
      ((u = Dt(u, a)),
      Hl === null ? (Hl = [u]) : Hl.push(u),
      Le !== 4 && (Le = 2),
      t === null)
    )
      return !0;
    ((n = Dt(n, a)), (a = t));
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (e = l & -l),
            (a.lanes |= e),
            (e = ds(a.stateNode, n, e)),
            Kc(a, e),
            !1
          );
        case 1:
          if (
            ((t = a.type),
            (u = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (Ra === null || !Ra.has(u)))))
          )
            return (
              (a.flags |= 65536),
              (l &= -l),
              (a.lanes |= l),
              (l = md(l)),
              hd(l, e, a, n),
              Kc(a, l),
              !1
            );
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var ms = Error(o(461)),
    Qe = !1;
  function at(e, t, a, n) {
    t.child = e === null ? vf(t, null, a, n) : ln(t, e.child, a, n);
  }
  function gd(e, t, a, n, l) {
    a = a.render;
    var u = t.ref;
    if ("ref" in n) {
      var s = {};
      for (var d in n) d !== "ref" && (s[d] = n[d]);
    } else s = n;
    return (
      en(t),
      (n = Jc(e, t, a, s, u, l)),
      (d = Ic()),
      e !== null && !Qe
        ? ($c(e, t, l), ua(e, t, l))
        : (ve && d && Gc(t), (t.flags |= 1), at(e, t, n, l), t.child)
    );
  }
  function yd(e, t, a, n, l) {
    if (e === null) {
      var u = a.type;
      return typeof u == "function" &&
        !Oc(u) &&
        u.defaultProps === void 0 &&
        a.compare === null
        ? ((t.tag = 15), (t.type = u), pd(e, t, u, n, l))
        : ((e = Mi(a.type, null, n, t, t.mode, l)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((u = e.child), !Es(e, l))) {
      var s = u.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : yl), a(s, n) && e.ref === t.ref)
      )
        return ua(e, t, l);
    }
    return (
      (t.flags |= 1),
      (e = ea(u, n)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function pd(e, t, a, n, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (yl(u, n) && e.ref === t.ref)
        if (((Qe = !1), (t.pendingProps = n = u), Es(e, l)))
          (e.flags & 131072) !== 0 && (Qe = !0);
        else return ((t.lanes = e.lanes), ua(e, t, l));
    }
    return hs(e, t, a, n, l);
  }
  function vd(e, t, a, n) {
    var l = n.children,
      u = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      n.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((u = u !== null ? u.baseLanes | a : a), e !== null)) {
          for (n = t.child = e.child, l = 0; n !== null; )
            ((l = l | n.lanes | n.childLanes), (n = n.sibling));
          n = l & ~u;
        } else ((n = 0), (t.child = null));
        return bd(e, t, u, a, n);
      }
      if ((a & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && Ri(t, u !== null ? u.cachePool : null),
          u !== null ? Ef(t, u) : Xc(),
          Af(t));
      else
        return (
          (n = t.lanes = 536870912),
          bd(e, t, u !== null ? u.baseLanes | a : a, a, n)
        );
    } else
      u !== null
        ? (Ri(t, u.cachePool), Ef(t, u), Ma(), (t.memoizedState = null))
        : (e !== null && Ri(t, null), Xc(), Ma());
    return (at(e, t, l, a), t.child);
  }
  function jl(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function bd(e, t, a, n, l) {
    var u = Hc();
    return (
      (u = u === null ? null : { parent: qe._currentValue, pool: u }),
      (t.memoizedState = { baseLanes: a, cachePool: u }),
      e !== null && Ri(t, null),
      Xc(),
      Af(t),
      e !== null && jn(e, t, n, !0),
      (t.childLanes = l),
      null
    );
  }
  function Ji(e, t) {
    return (
      (t = $i({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function Sd(e, t, a) {
    return (
      ln(t, e.child, null, a),
      (e = Ji(t, t.pendingProps)),
      (e.flags |= 2),
      At(t),
      (t.memoizedState = null),
      e
    );
  }
  function sp(e, t, a) {
    var n = t.pendingProps,
      l = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (ve) {
        if (n.mode === "hidden")
          return ((e = Ji(t, n)), (t.lanes = 536870912), jl(null, e));
        if (
          (Vc(t),
          (e = Re)
            ? ((e = Rm(e, wt)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Sa !== null ? { id: Kt, overflow: qt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = af(e)),
                (a.return = t),
                (t.child = a),
                (et = t),
                (Re = null)))
            : (e = null),
          e === null)
        )
          throw Aa(t);
        return ((t.lanes = 536870912), null);
      }
      return Ji(t, n);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var s = u.dehydrated;
      if ((Vc(t), l))
        if (t.flags & 256) ((t.flags &= -257), (t = Sd(e, t, a)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(o(558));
      else if (
        (Qe || jn(e, t, a, !1), (l = (a & e.childLanes) !== 0), Qe || l)
      ) {
        if (
          ((n = De),
          n !== null && ((s = or(n, a)), s !== 0 && s !== u.retryLane))
        )
          throw ((u.retryLane = s), $a(e, s), ht(n, e, s), ms);
        (iu(), (t = Sd(e, t, a)));
      } else
        ((e = u.treeContext),
          (Re = xt(s.nextSibling)),
          (et = t),
          (ve = !0),
          (Ea = null),
          (wt = !1),
          e !== null && uf(t, e),
          (t = Ji(t, n)),
          (t.flags |= 4096));
      return t;
    }
    return (
      (e = ea(e.child, { mode: n.mode, children: n.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function Ii(e, t) {
    var a = t.ref;
    if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(o(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function hs(e, t, a, n, l) {
    return (
      en(t),
      (a = Jc(e, t, a, n, void 0, l)),
      (n = Ic()),
      e !== null && !Qe
        ? ($c(e, t, l), ua(e, t, l))
        : (ve && n && Gc(t), (t.flags |= 1), at(e, t, a, l), t.child)
    );
  }
  function Ed(e, t, a, n, l, u) {
    return (
      en(t),
      (t.updateQueue = null),
      (a = Tf(t, n, a, l)),
      _f(e),
      (n = Ic()),
      e !== null && !Qe
        ? ($c(e, t, u), ua(e, t, u))
        : (ve && n && Gc(t), (t.flags |= 1), at(e, t, a, u), t.child)
    );
  }
  function Ad(e, t, a, n, l) {
    if ((en(t), t.stateNode === null)) {
      var u = Nn,
        s = a.contextType;
      (typeof s == "object" && s !== null && (u = tt(s)),
        (u = new a(n, u)),
        (t.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = fs),
        (t.stateNode = u),
        (u._reactInternals = t),
        (u = t.stateNode),
        (u.props = n),
        (u.state = t.memoizedState),
        (u.refs = {}),
        Yc(t),
        (s = a.contextType),
        (u.context = typeof s == "object" && s !== null ? tt(s) : Nn),
        (u.state = t.memoizedState),
        (s = a.getDerivedStateFromProps),
        typeof s == "function" && (rs(t, a, s, n), (u.state = t.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((s = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          s !== u.state && fs.enqueueReplaceState(u, u.state, null),
          Ol(t, n, u, l),
          Cl(),
          (u.state = t.memoizedState)),
        typeof u.componentDidMount == "function" && (t.flags |= 4194308),
        (n = !0));
    } else if (e === null) {
      u = t.stateNode;
      var d = t.memoizedProps,
        g = cn(a, d);
      u.props = g;
      var C = u.context,
        G = a.contextType;
      ((s = Nn), typeof G == "object" && G !== null && (s = tt(G)));
      var w = a.getDerivedStateFromProps;
      ((G =
        typeof w == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (d = t.pendingProps !== d),
        G ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((d || C !== s) && sd(t, u, n, s)),
        (Ta = !1));
      var O = t.memoizedState;
      ((u.state = O),
        Ol(t, n, u, l),
        Cl(),
        (C = t.memoizedState),
        d || O !== C || Ta
          ? (typeof w == "function" && (rs(t, a, w, n), (C = t.memoizedState)),
            (g = Ta || cd(t, a, g, n, O, C, s))
              ? (G ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = n),
                (t.memoizedState = C)),
            (u.props = n),
            (u.state = C),
            (u.context = s),
            (n = g))
          : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
            (n = !1)));
    } else {
      ((u = t.stateNode),
        Bc(e, t),
        (s = t.memoizedProps),
        (G = cn(a, s)),
        (u.props = G),
        (w = t.pendingProps),
        (O = u.context),
        (C = a.contextType),
        (g = Nn),
        typeof C == "object" && C !== null && (g = tt(C)),
        (d = a.getDerivedStateFromProps),
        (C =
          typeof d == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((s !== w || O !== g) && sd(t, u, n, g)),
        (Ta = !1),
        (O = t.memoizedState),
        (u.state = O),
        Ol(t, n, u, l),
        Cl());
      var N = t.memoizedState;
      s !== w ||
      O !== N ||
      Ta ||
      (e !== null && e.dependencies !== null && Di(e.dependencies))
        ? (typeof d == "function" && (rs(t, a, d, n), (N = t.memoizedState)),
          (G =
            Ta ||
            cd(t, a, G, n, O, N, g) ||
            (e !== null && e.dependencies !== null && Di(e.dependencies)))
            ? (C ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(n, N, g),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(n, N, g)),
              typeof u.componentDidUpdate == "function" && (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (s === e.memoizedProps && O === e.memoizedState) ||
                (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (s === e.memoizedProps && O === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = n),
              (t.memoizedState = N)),
          (u.props = n),
          (u.state = N),
          (u.context = g),
          (n = G))
        : (typeof u.componentDidUpdate != "function" ||
            (s === e.memoizedProps && O === e.memoizedState) ||
            (t.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (s === e.memoizedProps && O === e.memoizedState) ||
            (t.flags |= 1024),
          (n = !1));
    }
    return (
      (u = n),
      Ii(e, t),
      (n = (t.flags & 128) !== 0),
      u || n
        ? ((u = t.stateNode),
          (a =
            n && typeof a.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (t.flags |= 1),
          e !== null && n
            ? ((t.child = ln(t, e.child, null, l)),
              (t.child = ln(t, null, a, l)))
            : at(e, t, a, l),
          (t.memoizedState = u.state),
          (e = t.child))
        : (e = ua(e, t, l)),
      e
    );
  }
  function _d(e, t, a, n) {
    return (Fa(), (t.flags |= 256), at(e, t, a, n), t.child);
  }
  var gs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function ys(e) {
    return { baseLanes: e, cachePool: df() };
  }
  function ps(e, t, a) {
    return ((e = e !== null ? e.childLanes & ~a : 0), t && (e |= Tt), e);
  }
  function Td(e, t, a) {
    var n = t.pendingProps,
      l = !1,
      u = (t.flags & 128) !== 0,
      s;
    if (
      ((s = u) ||
        (s =
          e !== null && e.memoizedState === null ? !1 : (Ye.current & 2) !== 0),
      s && ((l = !0), (t.flags &= -129)),
      (s = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (ve) {
        if (
          (l ? Na(t) : Ma(),
          (e = Re)
            ? ((e = Rm(e, wt)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Sa !== null ? { id: Kt, overflow: qt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = af(e)),
                (a.return = t),
                (t.child = a),
                (et = t),
                (Re = null)))
            : (e = null),
          e === null)
        )
          throw Aa(t);
        return (Ps(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      var d = n.children;
      return (
        (n = n.fallback),
        l
          ? (Ma(),
            (l = t.mode),
            (d = $i({ mode: "hidden", children: d }, l)),
            (n = Wa(n, l, a, null)),
            (d.return = t),
            (n.return = t),
            (d.sibling = n),
            (t.child = d),
            (n = t.child),
            (n.memoizedState = ys(a)),
            (n.childLanes = ps(e, s, a)),
            (t.memoizedState = gs),
            jl(null, n))
          : (Na(t), vs(t, d))
      );
    }
    var g = e.memoizedState;
    if (g !== null && ((d = g.dehydrated), d !== null)) {
      if (u)
        t.flags & 256
          ? (Na(t), (t.flags &= -257), (t = bs(e, t, a)))
          : t.memoizedState !== null
            ? (Ma(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (Ma(),
              (d = n.fallback),
              (l = t.mode),
              (n = $i({ mode: "visible", children: n.children }, l)),
              (d = Wa(d, l, a, null)),
              (d.flags |= 2),
              (n.return = t),
              (d.return = t),
              (n.sibling = d),
              (t.child = n),
              ln(t, e.child, null, a),
              (n = t.child),
              (n.memoizedState = ys(a)),
              (n.childLanes = ps(e, s, a)),
              (t.memoizedState = gs),
              (t = jl(null, n)));
      else if ((Na(t), Ps(d))) {
        if (((s = d.nextSibling && d.nextSibling.dataset), s)) var C = s.dgst;
        ((s = C),
          (n = Error(o(419))),
          (n.stack = ""),
          (n.digest = s),
          bl({ value: n, source: null, stack: null }),
          (t = bs(e, t, a)));
      } else if (
        (Qe || jn(e, t, a, !1), (s = (a & e.childLanes) !== 0), Qe || s)
      ) {
        if (
          ((s = De),
          s !== null && ((n = or(s, a)), n !== 0 && n !== g.retryLane))
        )
          throw ((g.retryLane = n), $a(e, n), ht(s, e, n), ms);
        (Fs(d) || iu(), (t = bs(e, t, a)));
      } else
        Fs(d)
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = g.treeContext),
            (Re = xt(d.nextSibling)),
            (et = t),
            (ve = !0),
            (Ea = null),
            (wt = !1),
            e !== null && uf(t, e),
            (t = vs(t, n.children)),
            (t.flags |= 4096));
      return t;
    }
    return l
      ? (Ma(),
        (d = n.fallback),
        (l = t.mode),
        (g = e.child),
        (C = g.sibling),
        (n = ea(g, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = g.subtreeFlags & 65011712),
        C !== null ? (d = ea(C, d)) : ((d = Wa(d, l, a, null)), (d.flags |= 2)),
        (d.return = t),
        (n.return = t),
        (n.sibling = d),
        (t.child = n),
        jl(null, n),
        (n = t.child),
        (d = e.child.memoizedState),
        d === null
          ? (d = ys(a))
          : ((l = d.cachePool),
            l !== null
              ? ((g = qe._currentValue),
                (l = l.parent !== g ? { parent: g, pool: g } : l))
              : (l = df()),
            (d = { baseLanes: d.baseLanes | a, cachePool: l })),
        (n.memoizedState = d),
        (n.childLanes = ps(e, s, a)),
        (t.memoizedState = gs),
        jl(e.child, n))
      : (Na(t),
        (a = e.child),
        (e = a.sibling),
        (a = ea(a, { mode: "visible", children: n.children })),
        (a.return = t),
        (a.sibling = null),
        e !== null &&
          ((s = t.deletions),
          s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
        (t.child = a),
        (t.memoizedState = null),
        a);
  }
  function vs(e, t) {
    return (
      (t = $i({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function $i(e, t) {
    return ((e = St(22, e, null, t)), (e.lanes = 0), e);
  }
  function bs(e, t, a) {
    return (
      ln(t, e.child, null, a),
      (e = vs(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function Cd(e, t, a) {
    e.lanes |= t;
    var n = e.alternate;
    (n !== null && (n.lanes |= t), zc(e.return, t, a));
  }
  function Ss(e, t, a, n, l, u) {
    var s = e.memoizedState;
    s === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: a,
          tailMode: l,
          treeForkCount: u,
        })
      : ((s.isBackwards = t),
        (s.rendering = null),
        (s.renderingStartTime = 0),
        (s.last = n),
        (s.tail = a),
        (s.tailMode = l),
        (s.treeForkCount = u));
  }
  function Od(e, t, a) {
    var n = t.pendingProps,
      l = n.revealOrder,
      u = n.tail;
    n = n.children;
    var s = Ye.current,
      d = (s & 2) !== 0;
    if (
      (d ? ((s = (s & 1) | 2), (t.flags |= 128)) : (s &= 1),
      Q(Ye, s),
      at(e, t, n, a),
      (n = ve ? vl : 0),
      !d && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Cd(e, a, t);
        else if (e.tag === 19) Cd(e, a, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (l) {
      case "forwards":
        for (a = t.child, l = null; a !== null; )
          ((e = a.alternate),
            e !== null && Hi(e) === null && (l = a),
            (a = a.sibling));
        ((a = l),
          a === null
            ? ((l = t.child), (t.child = null))
            : ((l = a.sibling), (a.sibling = null)),
          Ss(t, !1, l, a, u, n));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, l = t.child, t.child = null; l !== null; ) {
          if (((e = l.alternate), e !== null && Hi(e) === null)) {
            t.child = l;
            break;
          }
          ((e = l.sibling), (l.sibling = a), (a = l), (l = e));
        }
        Ss(t, !0, a, null, u, n);
        break;
      case "together":
        Ss(t, !1, null, null, void 0, n);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ua(e, t, a) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (ja |= t.lanes),
      (a & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((jn(e, t, a, !1), (a & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (
        e = t.child, a = ea(e, e.pendingProps), t.child = a, a.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (a = a.sibling = ea(e, e.pendingProps)),
          (a.return = t));
      a.sibling = null;
    }
    return t.child;
  }
  function Es(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && Di(e)));
  }
  function op(e, t, a) {
    switch (t.tag) {
      case 3:
        (ut(t, t.stateNode.containerInfo),
          _a(t, qe, e.memoizedState.cache),
          Fa());
        break;
      case 27:
      case 5:
        nl(t);
        break;
      case 4:
        ut(t, t.stateNode.containerInfo);
        break;
      case 10:
        _a(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), Vc(t), null);
        break;
      case 13:
        var n = t.memoizedState;
        if (n !== null)
          return n.dehydrated !== null
            ? (Na(t), (t.flags |= 128), null)
            : (a & t.child.childLanes) !== 0
              ? Td(e, t, a)
              : (Na(t), (e = ua(e, t, a)), e !== null ? e.sibling : null);
        Na(t);
        break;
      case 19:
        var l = (e.flags & 128) !== 0;
        if (
          ((n = (a & t.childLanes) !== 0),
          n || (jn(e, t, a, !1), (n = (a & t.childLanes) !== 0)),
          l)
        ) {
          if (n) return Od(e, t, a);
          t.flags |= 128;
        }
        if (
          ((l = t.memoizedState),
          l !== null &&
            ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
          Q(Ye, Ye.current),
          n)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), vd(e, t, a, t.pendingProps));
      case 24:
        _a(t, qe, e.memoizedState.cache);
    }
    return ua(e, t, a);
  }
  function Nd(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) Qe = !0;
      else {
        if (!Es(e, a) && (t.flags & 128) === 0) return ((Qe = !1), op(e, t, a));
        Qe = (e.flags & 131072) !== 0;
      }
    else ((Qe = !1), ve && (t.flags & 1048576) !== 0 && lf(t, vl, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var n = t.pendingProps;
          if (((e = an(t.elementType)), (t.type = e), typeof e == "function"))
            Oc(e)
              ? ((n = cn(e, n)), (t.tag = 1), (t = Ad(null, t, e, n, a)))
              : ((t.tag = 0), (t = hs(null, t, e, n, a)));
          else {
            if (e != null) {
              var l = e.$$typeof;
              if (l === J) {
                ((t.tag = 11), (t = gd(null, t, e, n, a)));
                break e;
              } else if (l === ae) {
                ((t.tag = 14), (t = yd(null, t, e, n, a)));
                break e;
              }
            }
            throw ((t = He(e) || e), Error(o(306, t, "")));
          }
        }
        return t;
      case 0:
        return hs(e, t, t.type, t.pendingProps, a);
      case 1:
        return ((n = t.type), (l = cn(n, t.pendingProps)), Ad(e, t, n, l, a));
      case 3:
        e: {
          if ((ut(t, t.stateNode.containerInfo), e === null))
            throw Error(o(387));
          n = t.pendingProps;
          var u = t.memoizedState;
          ((l = u.element), Bc(e, t), Ol(t, n, null, a));
          var s = t.memoizedState;
          if (
            ((n = s.cache),
            _a(t, qe, n),
            n !== u.cache && xc(t, [qe], a, !0),
            Cl(),
            (n = s.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: n, isDehydrated: !1, cache: s.cache }),
              (t.updateQueue.baseState = u),
              (t.memoizedState = u),
              t.flags & 256)
            ) {
              t = _d(e, t, n, a);
              break e;
            } else if (n !== l) {
              ((l = Dt(Error(o(424)), t)), bl(l), (t = _d(e, t, n, a)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9
                    ? (e = e.body)
                    : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  Re = xt(e.firstChild),
                  et = t,
                  ve = !0,
                  Ea = null,
                  wt = !0,
                  a = vf(t, null, n, a),
                  t.child = a;
                a;
              )
                ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
          else {
            if ((Fa(), n === l)) {
              t = ua(e, t, a);
              break e;
            }
            at(e, t, n, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          Ii(e, t),
          e === null
            ? (a = Hm(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = a)
              : ve ||
                ((a = t.type),
                (e = t.pendingProps),
                (n = du(de.current).createElement(a)),
                (n[Pe] = t),
                (n[st] = e),
                nt(n, a, e),
                We(n),
                (t.stateNode = n))
            : (t.memoizedState = Hm(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          nl(t),
          e === null &&
            ve &&
            ((n = t.stateNode = xm(t.type, t.pendingProps, de.current)),
            (et = t),
            (wt = !0),
            (l = Re),
            La(t.type) ? ((eo = l), (Re = xt(n.firstChild))) : (Re = l)),
          at(e, t, t.pendingProps.children, a),
          Ii(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            ve &&
            ((l = n = Re) &&
              ((n = kp(n, t.type, t.pendingProps, wt)),
              n !== null
                ? ((t.stateNode = n),
                  (et = t),
                  (Re = xt(n.firstChild)),
                  (wt = !1),
                  (l = !0))
                : (l = !1)),
            l || Aa(t)),
          nl(t),
          (l = t.type),
          (u = t.pendingProps),
          (s = e !== null ? e.memoizedProps : null),
          (n = u.children),
          Is(l, u) ? (n = null) : s !== null && Is(l, s) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((l = Jc(e, t, ep, null, null, a)), (Vl._currentValue = l)),
          Ii(e, t),
          at(e, t, n, a),
          t.child
        );
      case 6:
        return (
          e === null &&
            ve &&
            ((e = a = Re) &&
              ((a = Yp(a, t.pendingProps, wt)),
              a !== null
                ? ((t.stateNode = a), (et = t), (Re = null), (e = !0))
                : (e = !1)),
            e || Aa(t)),
          null
        );
      case 13:
        return Td(e, t, a);
      case 4:
        return (
          ut(t, t.stateNode.containerInfo),
          (n = t.pendingProps),
          e === null ? (t.child = ln(t, null, n, a)) : at(e, t, n, a),
          t.child
        );
      case 11:
        return gd(e, t, t.type, t.pendingProps, a);
      case 7:
        return (at(e, t, t.pendingProps, a), t.child);
      case 8:
        return (at(e, t, t.pendingProps.children, a), t.child);
      case 12:
        return (at(e, t, t.pendingProps.children, a), t.child);
      case 10:
        return (
          (n = t.pendingProps),
          _a(t, t.type, n.value),
          at(e, t, n.children, a),
          t.child
        );
      case 9:
        return (
          (l = t.type._context),
          (n = t.pendingProps.children),
          en(t),
          (l = tt(l)),
          (n = n(l)),
          (t.flags |= 1),
          at(e, t, n, a),
          t.child
        );
      case 14:
        return yd(e, t, t.type, t.pendingProps, a);
      case 15:
        return pd(e, t, t.type, t.pendingProps, a);
      case 19:
        return Od(e, t, a);
      case 31:
        return sp(e, t, a);
      case 22:
        return vd(e, t, a, t.pendingProps);
      case 24:
        return (
          en(t),
          (n = tt(qe)),
          e === null
            ? ((l = Hc()),
              l === null &&
                ((l = De),
                (u = Lc()),
                (l.pooledCache = u),
                u.refCount++,
                u !== null && (l.pooledCacheLanes |= a),
                (l = u)),
              (t.memoizedState = { parent: n, cache: l }),
              Yc(t),
              _a(t, qe, l))
            : ((e.lanes & a) !== 0 && (Bc(e, t), Ol(t, null, null, a), Cl()),
              (l = e.memoizedState),
              (u = t.memoizedState),
              l.parent !== n
                ? ((l = { parent: n, cache: n }),
                  (t.memoizedState = l),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = l),
                  _a(t, qe, n))
                : ((n = u.cache),
                  _a(t, qe, n),
                  n !== l.cache && xc(t, [qe], a, !0))),
          at(e, t, t.pendingProps.children, a),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function ca(e) {
    e.flags |= 4;
  }
  function As(e, t, a, n, l) {
    if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
      if (((e.flags |= 16777216), (l & 335544128) === l))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (em()) e.flags |= 8192;
        else throw ((nn = zi), kc);
    } else e.flags &= -16777217;
  }
  function Md(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !qm(t)))
      if (em()) e.flags |= 8192;
      else throw ((nn = zi), kc);
  }
  function Wi(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? ur() : 536870912), (e.lanes |= t), (qn |= t)));
  }
  function Rl(e, t) {
    if (!ve)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null; )
            (t.alternate !== null && (a = t), (t = t.sibling));
          a === null ? (e.tail = null) : (a.sibling = null);
          break;
        case "collapsed":
          a = e.tail;
          for (var n = null; a !== null; )
            (a.alternate !== null && (n = a), (a = a.sibling));
          n === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (n.sibling = null);
      }
  }
  function we(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      a = 0,
      n = 0;
    if (t)
      for (var l = e.child; l !== null; )
        ((a |= l.lanes | l.childLanes),
          (n |= l.subtreeFlags & 65011712),
          (n |= l.flags & 65011712),
          (l.return = e),
          (l = l.sibling));
    else
      for (l = e.child; l !== null; )
        ((a |= l.lanes | l.childLanes),
          (n |= l.subtreeFlags),
          (n |= l.flags),
          (l.return = e),
          (l = l.sibling));
    return ((e.subtreeFlags |= n), (e.childLanes = a), t);
  }
  function rp(e, t, a) {
    var n = t.pendingProps;
    switch ((Dc(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (we(t), null);
      case 1:
        return (we(t), null);
      case 3:
        return (
          (a = t.stateNode),
          (n = null),
          e !== null && (n = e.memoizedState.cache),
          t.memoizedState.cache !== n && (t.flags |= 2048),
          na(qe),
          ke(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (e === null || e.child === null) &&
            (Dn(t)
              ? ca(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), Rc())),
          we(t),
          null
        );
      case 26:
        var l = t.type,
          u = t.memoizedState;
        return (
          e === null
            ? (ca(t),
              u !== null ? (we(t), Md(t, u)) : (we(t), As(t, l, null, n, a)))
            : u
              ? u !== e.memoizedState
                ? (ca(t), we(t), Md(t, u))
                : (we(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== n && ca(t),
                we(t),
                As(t, l, e, n, a)),
          null
        );
      case 27:
        if (
          (si(t),
          (a = de.current),
          (l = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== n && ca(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(o(166));
            return (we(t), null);
          }
          ((e = I.current),
            Dn(t) ? cf(t) : ((e = xm(l, n, a)), (t.stateNode = e), ca(t)));
        }
        return (we(t), null);
      case 5:
        if ((si(t), (l = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== n && ca(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(o(166));
            return (we(t), null);
          }
          if (((u = I.current), Dn(t))) cf(t);
          else {
            var s = du(de.current);
            switch (u) {
              case 1:
                u = s.createElementNS("http://www.w3.org/2000/svg", l);
                break;
              case 2:
                u = s.createElementNS("http://www.w3.org/1998/Math/MathML", l);
                break;
              default:
                switch (l) {
                  case "svg":
                    u = s.createElementNS("http://www.w3.org/2000/svg", l);
                    break;
                  case "math":
                    u = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l,
                    );
                    break;
                  case "script":
                    ((u = s.createElement("div")),
                      (u.innerHTML = "<script><\/script>"),
                      (u = u.removeChild(u.firstChild)));
                    break;
                  case "select":
                    ((u =
                      typeof n.is == "string"
                        ? s.createElement("select", { is: n.is })
                        : s.createElement("select")),
                      n.multiple
                        ? (u.multiple = !0)
                        : n.size && (u.size = n.size));
                    break;
                  default:
                    u =
                      typeof n.is == "string"
                        ? s.createElement(l, { is: n.is })
                        : s.createElement(l);
                }
            }
            ((u[Pe] = t), (u[st] = n));
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6) u.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                ((s.child.return = s), (s = s.child));
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === t) break e;
                s = s.return;
              }
              ((s.sibling.return = s.return), (s = s.sibling));
            }
            t.stateNode = u;
            e: switch ((nt(u, l, n), l)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break e;
              case "img":
                n = !0;
                break e;
              default:
                n = !1;
            }
            n && ca(t);
          }
        }
        return (
          we(t),
          As(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, a),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== n && ca(t);
        else {
          if (typeof n != "string" && t.stateNode === null) throw Error(o(166));
          if (((e = de.current), Dn(t))) {
            if (
              ((e = t.stateNode),
              (a = t.memoizedProps),
              (n = null),
              (l = et),
              l !== null)
            )
              switch (l.tag) {
                case 27:
                case 5:
                  n = l.memoizedProps;
              }
            ((e[Pe] = t),
              (e = !!(
                e.nodeValue === a ||
                (n !== null && n.suppressHydrationWarning === !0) ||
                Tm(e.nodeValue, a)
              )),
              e || Aa(t, !0));
          } else
            ((e = du(e).createTextNode(n)), (e[Pe] = t), (t.stateNode = e));
        }
        return (we(t), null);
      case 31:
        if (((a = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((n = Dn(t)), a !== null)) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(o(557));
              e[Pe] = t;
            } else
              (Fa(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (we(t), (e = !1));
          } else
            ((a = Rc()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = a),
              (e = !0));
          if (!e) return t.flags & 256 ? (At(t), t) : (At(t), null);
          if ((t.flags & 128) !== 0) throw Error(o(558));
        }
        return (we(t), null);
      case 13:
        if (
          ((n = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((l = Dn(t)), n !== null && n.dehydrated !== null)) {
            if (e === null) {
              if (!l) throw Error(o(318));
              if (
                ((l = t.memoizedState),
                (l = l !== null ? l.dehydrated : null),
                !l)
              )
                throw Error(o(317));
              l[Pe] = t;
            } else
              (Fa(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (we(t), (l = !1));
          } else
            ((l = Rc()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = l),
              (l = !0));
          if (!l) return t.flags & 256 ? (At(t), t) : (At(t), null);
        }
        return (
          At(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = a), t)
            : ((a = n !== null),
              (e = e !== null && e.memoizedState !== null),
              a &&
                ((n = t.child),
                (l = null),
                n.alternate !== null &&
                  n.alternate.memoizedState !== null &&
                  n.alternate.memoizedState.cachePool !== null &&
                  (l = n.alternate.memoizedState.cachePool.pool),
                (u = null),
                n.memoizedState !== null &&
                  n.memoizedState.cachePool !== null &&
                  (u = n.memoizedState.cachePool.pool),
                u !== l && (n.flags |= 2048)),
              a !== e && a && (t.child.flags |= 8192),
              Wi(t, t.updateQueue),
              we(t),
              null)
        );
      case 4:
        return (ke(), e === null && Xs(t.stateNode.containerInfo), we(t), null);
      case 10:
        return (na(t.type), we(t), null);
      case 19:
        if ((x(Ye), (n = t.memoizedState), n === null)) return (we(t), null);
        if (((l = (t.flags & 128) !== 0), (u = n.rendering), u === null))
          if (l) Rl(n, !1);
          else {
            if (Le !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((u = Hi(e)), u !== null)) {
                  for (
                    t.flags |= 128,
                      Rl(n, !1),
                      e = u.updateQueue,
                      t.updateQueue = e,
                      Wi(t, e),
                      t.subtreeFlags = 0,
                      e = a,
                      a = t.child;
                    a !== null;
                  )
                    (tf(a, e), (a = a.sibling));
                  return (
                    Q(Ye, (Ye.current & 1) | 2),
                    ve && ta(t, n.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            n.tail !== null &&
              yt() > au &&
              ((t.flags |= 128), (l = !0), Rl(n, !1), (t.lanes = 4194304));
          }
        else {
          if (!l)
            if (((e = Hi(u)), e !== null)) {
              if (
                ((t.flags |= 128),
                (l = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Wi(t, e),
                Rl(n, !0),
                n.tail === null &&
                  n.tailMode === "hidden" &&
                  !u.alternate &&
                  !ve)
              )
                return (we(t), null);
            } else
              2 * yt() - n.renderingStartTime > au &&
                a !== 536870912 &&
                ((t.flags |= 128), (l = !0), Rl(n, !1), (t.lanes = 4194304));
          n.isBackwards
            ? ((u.sibling = t.child), (t.child = u))
            : ((e = n.last),
              e !== null ? (e.sibling = u) : (t.child = u),
              (n.last = u));
        }
        return n.tail !== null
          ? ((e = n.tail),
            (n.rendering = e),
            (n.tail = e.sibling),
            (n.renderingStartTime = yt()),
            (e.sibling = null),
            (a = Ye.current),
            Q(Ye, l ? (a & 1) | 2 : a & 1),
            ve && ta(t, n.treeForkCount),
            e)
          : (we(t), null);
      case 22:
      case 23:
        return (
          At(t),
          Qc(),
          (n = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== n && (t.flags |= 8192)
            : n && (t.flags |= 8192),
          n
            ? (a & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (we(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : we(t),
          (a = t.updateQueue),
          a !== null && Wi(t, a.retryQueue),
          (a = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          (n = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (n = t.memoizedState.cachePool.pool),
          n !== a && (t.flags |= 2048),
          e !== null && x(tn),
          null
        );
      case 24:
        return (
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          na(qe),
          we(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function fp(e, t) {
    switch ((Dc(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          na(qe),
          ke(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (si(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((At(t), t.alternate === null)) throw Error(o(340));
          Fa();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (At(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(o(340));
          Fa();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (x(Ye), null);
      case 4:
        return (ke(), null);
      case 10:
        return (na(t.type), null);
      case 22:
      case 23:
        return (
          At(t),
          Qc(),
          e !== null && x(tn),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (na(qe), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Gd(e, t) {
    switch ((Dc(t), t.tag)) {
      case 3:
        (na(qe), ke());
        break;
      case 26:
      case 27:
      case 5:
        si(t);
        break;
      case 4:
        ke();
        break;
      case 31:
        t.memoizedState !== null && At(t);
        break;
      case 13:
        At(t);
        break;
      case 19:
        x(Ye);
        break;
      case 10:
        na(t.type);
        break;
      case 22:
      case 23:
        (At(t), Qc(), e !== null && x(tn));
        break;
      case 24:
        na(qe);
    }
  }
  function wl(e, t) {
    try {
      var a = t.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var l = n.next;
        a = l;
        do {
          if ((a.tag & e) === e) {
            n = void 0;
            var u = a.create,
              s = a.inst;
            ((n = u()), (s.destroy = n));
          }
          a = a.next;
        } while (a !== l);
      }
    } catch (d) {
      Oe(t, t.return, d);
    }
  }
  function Ga(e, t, a) {
    try {
      var n = t.updateQueue,
        l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var u = l.next;
        n = u;
        do {
          if ((n.tag & e) === e) {
            var s = n.inst,
              d = s.destroy;
            if (d !== void 0) {
              ((s.destroy = void 0), (l = t));
              var g = a,
                C = d;
              try {
                C();
              } catch (G) {
                Oe(l, g, G);
              }
            }
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (G) {
      Oe(t, t.return, G);
    }
  }
  function Dd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Sf(t, a);
      } catch (n) {
        Oe(e, e.return, n);
      }
    }
  }
  function jd(e, t, a) {
    ((a.props = cn(e.type, e.memoizedProps)), (a.state = e.memoizedState));
    try {
      a.componentWillUnmount();
    } catch (n) {
      Oe(e, t, n);
    }
  }
  function zl(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var n = e.stateNode;
            break;
          case 30:
            n = e.stateNode;
            break;
          default:
            n = e.stateNode;
        }
        typeof a == "function" ? (e.refCleanup = a(n)) : (a.current = n);
      }
    } catch (l) {
      Oe(e, t, l);
    }
  }
  function Xt(e, t) {
    var a = e.ref,
      n = e.refCleanup;
    if (a !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (l) {
          Oe(e, t, l);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (l) {
          Oe(e, t, l);
        }
      else a.current = null;
  }
  function Rd(e) {
    var t = e.type,
      a = e.memoizedProps,
      n = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && n.focus();
          break e;
        case "img":
          a.src ? (n.src = a.src) : a.srcSet && (n.srcset = a.srcSet);
      }
    } catch (l) {
      Oe(e, e.return, l);
    }
  }
  function _s(e, t, a) {
    try {
      var n = e.stateNode;
      (wp(n, e.type, a, t), (n[st] = t));
    } catch (l) {
      Oe(e, e.return, l);
    }
  }
  function wd(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && La(e.type)) ||
      e.tag === 4
    );
  }
  function Ts(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || wd(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && La(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Cs(e, t, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((e = e.stateNode),
        t
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
            ).insertBefore(e, t)
          : ((t =
              a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
            t.appendChild(e),
            (a = a._reactRootContainer),
            a != null || t.onclick !== null || (t.onclick = Ft)));
    else if (
      n !== 4 &&
      (n === 27 && La(e.type) && ((a = e.stateNode), (t = null)),
      (e = e.child),
      e !== null)
    )
      for (Cs(e, t, a), e = e.sibling; e !== null; )
        (Cs(e, t, a), (e = e.sibling));
  }
  function Fi(e, t, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((e = e.stateNode), t ? a.insertBefore(e, t) : a.appendChild(e));
    else if (
      n !== 4 &&
      (n === 27 && La(e.type) && (a = e.stateNode), (e = e.child), e !== null)
    )
      for (Fi(e, t, a), e = e.sibling; e !== null; )
        (Fi(e, t, a), (e = e.sibling));
  }
  function zd(e) {
    var t = e.stateNode,
      a = e.memoizedProps;
    try {
      for (var n = e.type, l = t.attributes; l.length; )
        t.removeAttributeNode(l[0]);
      (nt(t, n, a), (t[Pe] = e), (t[st] = a));
    } catch (u) {
      Oe(e, e.return, u);
    }
  }
  var sa = !1,
    Ve = !1,
    Os = !1,
    xd = typeof WeakSet == "function" ? WeakSet : Set,
    Fe = null;
  function dp(e, t) {
    if (((e = e.containerInfo), (Zs = bu), (e = Vr(e)), bc(e))) {
      if ("selectionStart" in e)
        var a = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var l = n.anchorOffset,
              u = n.focusNode;
            n = n.focusOffset;
            try {
              (a.nodeType, u.nodeType);
            } catch {
              a = null;
              break e;
            }
            var s = 0,
              d = -1,
              g = -1,
              C = 0,
              G = 0,
              w = e,
              O = null;
            t: for (;;) {
              for (
                var N;
                w !== a || (l !== 0 && w.nodeType !== 3) || (d = s + l),
                  w !== u || (n !== 0 && w.nodeType !== 3) || (g = s + n),
                  w.nodeType === 3 && (s += w.nodeValue.length),
                  (N = w.firstChild) !== null;
              )
                ((O = w), (w = N));
              for (;;) {
                if (w === e) break t;
                if (
                  (O === a && ++C === l && (d = s),
                  O === u && ++G === n && (g = s),
                  (N = w.nextSibling) !== null)
                )
                  break;
                ((w = O), (O = w.parentNode));
              }
              w = N;
            }
            a = d === -1 || g === -1 ? null : { start: d, end: g };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      Js = { focusedElem: e, selectionRange: a }, bu = !1, Fe = t;
      Fe !== null;
    )
      if (
        ((t = Fe), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
      )
        ((e.return = t), (Fe = e));
      else
        for (; Fe !== null; ) {
          switch (((t = Fe), (u = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              if (
                (e & 4) !== 0 &&
                ((e = t.updateQueue),
                (e = e !== null ? e.events : null),
                e !== null)
              )
                for (a = 0; a < e.length; a++)
                  ((l = e[a]), (l.ref.impl = l.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && u !== null) {
                ((e = void 0),
                  (a = t),
                  (l = u.memoizedProps),
                  (u = u.memoizedState),
                  (n = a.stateNode));
                try {
                  var Z = cn(a.type, l);
                  ((e = n.getSnapshotBeforeUpdate(Z, u)),
                    (n.__reactInternalSnapshotBeforeUpdate = e));
                } catch (ne) {
                  Oe(a, a.return, ne);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (a = e.nodeType), a === 9)
                )
                  Ws(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Ws(e);
                      break;
                    default:
                      e.textContent = "";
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
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (Fe = e));
            break;
          }
          Fe = t.return;
        }
  }
  function Ld(e, t, a) {
    var n = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        (ra(e, a), n & 4 && wl(5, a));
        break;
      case 1:
        if ((ra(e, a), n & 4))
          if (((e = a.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (s) {
              Oe(a, a.return, s);
            }
          else {
            var l = cn(a.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(l, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (s) {
              Oe(a, a.return, s);
            }
          }
        (n & 64 && Dd(a), n & 512 && zl(a, a.return));
        break;
      case 3:
        if ((ra(e, a), n & 64 && ((e = a.updateQueue), e !== null))) {
          if (((t = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            Sf(e, t);
          } catch (s) {
            Oe(a, a.return, s);
          }
        }
        break;
      case 27:
        t === null && n & 4 && zd(a);
      case 26:
      case 5:
        (ra(e, a), t === null && n & 4 && Rd(a), n & 512 && zl(a, a.return));
        break;
      case 12:
        ra(e, a);
        break;
      case 31:
        (ra(e, a), n & 4 && kd(e, a));
        break;
      case 13:
        (ra(e, a),
          n & 4 && Yd(e, a),
          n & 64 &&
            ((e = a.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((a = Ep.bind(null, a)), Bp(e, a)))));
        break;
      case 22:
        if (((n = a.memoizedState !== null || sa), !n)) {
          ((t = (t !== null && t.memoizedState !== null) || Ve), (l = sa));
          var u = Ve;
          ((sa = n),
            (Ve = t) && !u ? fa(e, a, (a.subtreeFlags & 8772) !== 0) : ra(e, a),
            (sa = l),
            (Ve = u));
        }
        break;
      case 30:
        break;
      default:
        ra(e, a);
    }
  }
  function Ud(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), Ud(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && ac(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var ze = null,
    rt = !1;
  function oa(e, t, a) {
    for (a = a.child; a !== null; ) (Hd(e, t, a), (a = a.sibling));
  }
  function Hd(e, t, a) {
    if (pt && typeof pt.onCommitFiberUnmount == "function")
      try {
        pt.onCommitFiberUnmount(ll, a);
      } catch {}
    switch (a.tag) {
      case 26:
        (Ve || Xt(a, t),
          oa(e, t, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a)));
        break;
      case 27:
        Ve || Xt(a, t);
        var n = ze,
          l = rt;
        (La(a.type) && ((ze = a.stateNode), (rt = !1)),
          oa(e, t, a),
          ql(a.stateNode),
          (ze = n),
          (rt = l));
        break;
      case 5:
        Ve || Xt(a, t);
      case 6:
        if (
          ((n = ze),
          (l = rt),
          (ze = null),
          oa(e, t, a),
          (ze = n),
          (rt = l),
          ze !== null)
        )
          if (rt)
            try {
              (ze.nodeType === 9
                ? ze.body
                : ze.nodeName === "HTML"
                  ? ze.ownerDocument.body
                  : ze
              ).removeChild(a.stateNode);
            } catch (u) {
              Oe(a, t, u);
            }
          else
            try {
              ze.removeChild(a.stateNode);
            } catch (u) {
              Oe(a, t, u);
            }
        break;
      case 18:
        ze !== null &&
          (rt
            ? ((e = ze),
              Dm(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                a.stateNode,
              ),
              Wn(e))
            : Dm(ze, a.stateNode));
        break;
      case 4:
        ((n = ze),
          (l = rt),
          (ze = a.stateNode.containerInfo),
          (rt = !0),
          oa(e, t, a),
          (ze = n),
          (rt = l));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Ga(2, a, t), Ve || Ga(4, a, t), oa(e, t, a));
        break;
      case 1:
        (Ve ||
          (Xt(a, t),
          (n = a.stateNode),
          typeof n.componentWillUnmount == "function" && jd(a, t, n)),
          oa(e, t, a));
        break;
      case 21:
        oa(e, t, a);
        break;
      case 22:
        ((Ve = (n = Ve) || a.memoizedState !== null), oa(e, t, a), (Ve = n));
        break;
      default:
        oa(e, t, a);
    }
  }
  function kd(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        Wn(e);
      } catch (a) {
        Oe(t, t.return, a);
      }
    }
  }
  function Yd(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        Wn(e);
      } catch (a) {
        Oe(t, t.return, a);
      }
  }
  function mp(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new xd()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new xd()),
          t
        );
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Pi(e, t) {
    var a = mp(e);
    t.forEach(function (n) {
      if (!a.has(n)) {
        a.add(n);
        var l = Ap.bind(null, e, n);
        n.then(l, l);
      }
    });
  }
  function ft(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var l = a[n],
          u = e,
          s = t,
          d = s;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 27:
              if (La(d.type)) {
                ((ze = d.stateNode), (rt = !1));
                break e;
              }
              break;
            case 5:
              ((ze = d.stateNode), (rt = !1));
              break e;
            case 3:
            case 4:
              ((ze = d.stateNode.containerInfo), (rt = !0));
              break e;
          }
          d = d.return;
        }
        if (ze === null) throw Error(o(160));
        (Hd(u, s, l),
          (ze = null),
          (rt = !1),
          (u = l.alternate),
          u !== null && (u.return = null),
          (l.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; ) (Bd(t, e), (t = t.sibling));
  }
  var kt = null;
  function Bd(e, t) {
    var a = e.alternate,
      n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (ft(t, e),
          dt(e),
          n & 4 && (Ga(3, e, e.return), wl(3, e), Ga(5, e, e.return)));
        break;
      case 1:
        (ft(t, e),
          dt(e),
          n & 512 && (Ve || a === null || Xt(a, a.return)),
          n & 64 &&
            sa &&
            ((e = e.updateQueue),
            e !== null &&
              ((n = e.callbacks),
              n !== null &&
                ((a = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = a === null ? n : a.concat(n))))));
        break;
      case 26:
        var l = kt;
        if (
          (ft(t, e),
          dt(e),
          n & 512 && (Ve || a === null || Xt(a, a.return)),
          n & 4)
        ) {
          var u = a !== null ? a.memoizedState : null;
          if (((n = e.memoizedState), a === null))
            if (n === null)
              if (e.stateNode === null) {
                e: {
                  ((n = e.type),
                    (a = e.memoizedProps),
                    (l = l.ownerDocument || l));
                  t: switch (n) {
                    case "title":
                      ((u = l.getElementsByTagName("title")[0]),
                        (!u ||
                          u[cl] ||
                          u[Pe] ||
                          u.namespaceURI === "http://www.w3.org/2000/svg" ||
                          u.hasAttribute("itemprop")) &&
                          ((u = l.createElement(n)),
                          l.head.insertBefore(
                            u,
                            l.querySelector("head > title"),
                          )),
                        nt(u, n, a),
                        (u[Pe] = e),
                        We(u),
                        (n = u));
                      break e;
                    case "link":
                      var s = Bm("link", "href", l).get(n + (a.href || ""));
                      if (s) {
                        for (var d = 0; d < s.length; d++)
                          if (
                            ((u = s[d]),
                            u.getAttribute("href") ===
                              (a.href == null || a.href === ""
                                ? null
                                : a.href) &&
                              u.getAttribute("rel") ===
                                (a.rel == null ? null : a.rel) &&
                              u.getAttribute("title") ===
                                (a.title == null ? null : a.title) &&
                              u.getAttribute("crossorigin") ===
                                (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            s.splice(d, 1);
                            break t;
                          }
                      }
                      ((u = l.createElement(n)),
                        nt(u, n, a),
                        l.head.appendChild(u));
                      break;
                    case "meta":
                      if (
                        (s = Bm("meta", "content", l).get(
                          n + (a.content || ""),
                        ))
                      ) {
                        for (d = 0; d < s.length; d++)
                          if (
                            ((u = s[d]),
                            u.getAttribute("content") ===
                              (a.content == null ? null : "" + a.content) &&
                              u.getAttribute("name") ===
                                (a.name == null ? null : a.name) &&
                              u.getAttribute("property") ===
                                (a.property == null ? null : a.property) &&
                              u.getAttribute("http-equiv") ===
                                (a.httpEquiv == null ? null : a.httpEquiv) &&
                              u.getAttribute("charset") ===
                                (a.charSet == null ? null : a.charSet))
                          ) {
                            s.splice(d, 1);
                            break t;
                          }
                      }
                      ((u = l.createElement(n)),
                        nt(u, n, a),
                        l.head.appendChild(u));
                      break;
                    default:
                      throw Error(o(468, n));
                  }
                  ((u[Pe] = e), We(u), (n = u));
                }
                e.stateNode = n;
              } else Km(l, e.type, e.stateNode);
            else e.stateNode = Ym(l, n, e.memoizedProps);
          else
            u !== n
              ? (u === null
                  ? a.stateNode !== null &&
                    ((a = a.stateNode), a.parentNode.removeChild(a))
                  : u.count--,
                n === null
                  ? Km(l, e.type, e.stateNode)
                  : Ym(l, n, e.memoizedProps))
              : n === null &&
                e.stateNode !== null &&
                _s(e, e.memoizedProps, a.memoizedProps);
        }
        break;
      case 27:
        (ft(t, e),
          dt(e),
          n & 512 && (Ve || a === null || Xt(a, a.return)),
          a !== null && n & 4 && _s(e, e.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          (ft(t, e),
          dt(e),
          n & 512 && (Ve || a === null || Xt(a, a.return)),
          e.flags & 32)
        ) {
          l = e.stateNode;
          try {
            Sn(l, "");
          } catch (Z) {
            Oe(e, e.return, Z);
          }
        }
        (n & 4 &&
          e.stateNode != null &&
          ((l = e.memoizedProps), _s(e, l, a !== null ? a.memoizedProps : l)),
          n & 1024 && (Os = !0));
        break;
      case 6:
        if ((ft(t, e), dt(e), n & 4)) {
          if (e.stateNode === null) throw Error(o(162));
          ((n = e.memoizedProps), (a = e.stateNode));
          try {
            a.nodeValue = n;
          } catch (Z) {
            Oe(e, e.return, Z);
          }
        }
        break;
      case 3:
        if (
          ((gu = null),
          (l = kt),
          (kt = mu(t.containerInfo)),
          ft(t, e),
          (kt = l),
          dt(e),
          n & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            Wn(t.containerInfo);
          } catch (Z) {
            Oe(e, e.return, Z);
          }
        Os && ((Os = !1), Kd(e));
        break;
      case 4:
        ((n = kt),
          (kt = mu(e.stateNode.containerInfo)),
          ft(t, e),
          dt(e),
          (kt = n));
        break;
      case 12:
        (ft(t, e), dt(e));
        break;
      case 31:
        (ft(t, e),
          dt(e),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), Pi(e, n))));
        break;
      case 13:
        (ft(t, e),
          dt(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (tu = yt()),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), Pi(e, n))));
        break;
      case 22:
        l = e.memoizedState !== null;
        var g = a !== null && a.memoizedState !== null,
          C = sa,
          G = Ve;
        if (
          ((sa = C || l),
          (Ve = G || g),
          ft(t, e),
          (Ve = G),
          (sa = C),
          dt(e),
          n & 8192)
        )
          e: for (
            t = e.stateNode,
              t._visibility = l ? t._visibility & -2 : t._visibility | 1,
              l && (a === null || g || sa || Ve || sn(e)),
              a = null,
              t = e;
            ;
          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                g = a = t;
                try {
                  if (((u = g.stateNode), l))
                    ((s = u.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"));
                  else {
                    d = g.stateNode;
                    var w = g.memoizedProps.style,
                      O =
                        w != null && w.hasOwnProperty("display")
                          ? w.display
                          : null;
                    d.style.display =
                      O == null || typeof O == "boolean" ? "" : ("" + O).trim();
                  }
                } catch (Z) {
                  Oe(g, g.return, Z);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                g = t;
                try {
                  g.stateNode.nodeValue = l ? "" : g.memoizedProps;
                } catch (Z) {
                  Oe(g, g.return, Z);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                g = t;
                try {
                  var N = g.stateNode;
                  l ? jm(N, !0) : jm(g.stateNode, !1);
                } catch (Z) {
                  Oe(g, g.return, Z);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              (a === t && (a = null), (t = t.return));
            }
            (a === t && (a = null),
              (t.sibling.return = t.return),
              (t = t.sibling));
          }
        n & 4 &&
          ((n = e.updateQueue),
          n !== null &&
            ((a = n.retryQueue),
            a !== null && ((n.retryQueue = null), Pi(e, a))));
        break;
      case 19:
        (ft(t, e),
          dt(e),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), Pi(e, n))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (ft(t, e), dt(e));
    }
  }
  function dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, n = e.return; n !== null; ) {
          if (wd(n)) {
            a = n;
            break;
          }
          n = n.return;
        }
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var l = a.stateNode,
              u = Ts(e);
            Fi(e, u, l);
            break;
          case 5:
            var s = a.stateNode;
            a.flags & 32 && (Sn(s, ""), (a.flags &= -33));
            var d = Ts(e);
            Fi(e, d, s);
            break;
          case 3:
          case 4:
            var g = a.stateNode.containerInfo,
              C = Ts(e);
            Cs(e, C, g);
            break;
          default:
            throw Error(o(161));
        }
      } catch (G) {
        Oe(e, e.return, G);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Kd(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        (Kd(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling));
      }
  }
  function ra(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; ) (Ld(e, t.alternate, t), (t = t.sibling));
  }
  function sn(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Ga(4, t, t.return), sn(t));
          break;
        case 1:
          Xt(t, t.return);
          var a = t.stateNode;
          (typeof a.componentWillUnmount == "function" && jd(t, t.return, a),
            sn(t));
          break;
        case 27:
          ql(t.stateNode);
        case 26:
        case 5:
          (Xt(t, t.return), sn(t));
          break;
        case 22:
          t.memoizedState === null && sn(t);
          break;
        case 30:
          sn(t);
          break;
        default:
          sn(t);
      }
      e = e.sibling;
    }
  }
  function fa(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var n = t.alternate,
        l = e,
        u = t,
        s = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          (fa(l, u, a), wl(4, u));
          break;
        case 1:
          if (
            (fa(l, u, a),
            (n = u),
            (l = n.stateNode),
            typeof l.componentDidMount == "function")
          )
            try {
              l.componentDidMount();
            } catch (C) {
              Oe(n, n.return, C);
            }
          if (((n = u), (l = n.updateQueue), l !== null)) {
            var d = n.stateNode;
            try {
              var g = l.shared.hiddenCallbacks;
              if (g !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < g.length; l++)
                  bf(g[l], d);
            } catch (C) {
              Oe(n, n.return, C);
            }
          }
          (a && s & 64 && Dd(u), zl(u, u.return));
          break;
        case 27:
          zd(u);
        case 26:
        case 5:
          (fa(l, u, a), a && n === null && s & 4 && Rd(u), zl(u, u.return));
          break;
        case 12:
          fa(l, u, a);
          break;
        case 31:
          (fa(l, u, a), a && s & 4 && kd(l, u));
          break;
        case 13:
          (fa(l, u, a), a && s & 4 && Yd(l, u));
          break;
        case 22:
          (u.memoizedState === null && fa(l, u, a), zl(u, u.return));
          break;
        case 30:
          break;
        default:
          fa(l, u, a);
      }
      t = t.sibling;
    }
  }
  function Ns(e, t) {
    var a = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (a = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== a && (e != null && e.refCount++, a != null && Sl(a)));
  }
  function Ms(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && Sl(e)));
  }
  function Yt(e, t, a, n) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) (qd(e, t, a, n), (t = t.sibling));
  }
  function qd(e, t, a, n) {
    var l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Yt(e, t, a, n), l & 2048 && wl(9, t));
        break;
      case 1:
        Yt(e, t, a, n);
        break;
      case 3:
        (Yt(e, t, a, n),
          l & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && Sl(e))));
        break;
      case 12:
        if (l & 2048) {
          (Yt(e, t, a, n), (e = t.stateNode));
          try {
            var u = t.memoizedProps,
              s = u.id,
              d = u.onPostCommit;
            typeof d == "function" &&
              d(
                s,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0,
              );
          } catch (g) {
            Oe(t, t.return, g);
          }
        } else Yt(e, t, a, n);
        break;
      case 31:
        Yt(e, t, a, n);
        break;
      case 13:
        Yt(e, t, a, n);
        break;
      case 23:
        break;
      case 22:
        ((u = t.stateNode),
          (s = t.alternate),
          t.memoizedState !== null
            ? u._visibility & 2
              ? Yt(e, t, a, n)
              : xl(e, t)
            : u._visibility & 2
              ? Yt(e, t, a, n)
              : ((u._visibility |= 2),
                Yn(e, t, a, n, (t.subtreeFlags & 10256) !== 0 || !1)),
          l & 2048 && Ns(s, t));
        break;
      case 24:
        (Yt(e, t, a, n), l & 2048 && Ms(t.alternate, t));
        break;
      default:
        Yt(e, t, a, n);
    }
  }
  function Yn(e, t, a, n, l) {
    for (
      l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var u = e,
        s = t,
        d = a,
        g = n,
        C = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          (Yn(u, s, d, g, l), wl(8, s));
          break;
        case 23:
          break;
        case 22:
          var G = s.stateNode;
          (s.memoizedState !== null
            ? G._visibility & 2
              ? Yn(u, s, d, g, l)
              : xl(u, s)
            : ((G._visibility |= 2), Yn(u, s, d, g, l)),
            l && C & 2048 && Ns(s.alternate, s));
          break;
        case 24:
          (Yn(u, s, d, g, l), l && C & 2048 && Ms(s.alternate, s));
          break;
        default:
          Yn(u, s, d, g, l);
      }
      t = t.sibling;
    }
  }
  function xl(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e,
          n = t,
          l = n.flags;
        switch (n.tag) {
          case 22:
            (xl(a, n), l & 2048 && Ns(n.alternate, n));
            break;
          case 24:
            (xl(a, n), l & 2048 && Ms(n.alternate, n));
            break;
          default:
            xl(a, n);
        }
        t = t.sibling;
      }
  }
  var Ll = 8192;
  function Bn(e, t, a) {
    if (e.subtreeFlags & Ll)
      for (e = e.child; e !== null; ) (Xd(e, t, a), (e = e.sibling));
  }
  function Xd(e, t, a) {
    switch (e.tag) {
      case 26:
        (Bn(e, t, a),
          e.flags & Ll &&
            e.memoizedState !== null &&
            Pp(a, kt, e.memoizedState, e.memoizedProps));
        break;
      case 5:
        Bn(e, t, a);
        break;
      case 3:
      case 4:
        var n = kt;
        ((kt = mu(e.stateNode.containerInfo)), Bn(e, t, a), (kt = n));
        break;
      case 22:
        e.memoizedState === null &&
          ((n = e.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = Ll), (Ll = 16777216), Bn(e, t, a), (Ll = n))
            : Bn(e, t, a));
        break;
      default:
        Bn(e, t, a);
    }
  }
  function Qd(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function Ul(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          ((Fe = n), Zd(n, e));
        }
      Qd(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) (Vd(e), (e = e.sibling));
  }
  function Vd(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Ul(e), e.flags & 2048 && Ga(9, e, e.return));
        break;
      case 3:
        Ul(e);
        break;
      case 12:
        Ul(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), eu(e))
          : Ul(e);
        break;
      default:
        Ul(e);
    }
  }
  function eu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          ((Fe = n), Zd(n, e));
        }
      Qd(e);
    }
    for (e = e.child; e !== null; ) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (Ga(8, t, t.return), eu(t));
          break;
        case 22:
          ((a = t.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), eu(t)));
          break;
        default:
          eu(t);
      }
      e = e.sibling;
    }
  }
  function Zd(e, t) {
    for (; Fe !== null; ) {
      var a = Fe;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ga(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var n = a.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Sl(a.memoizedState.cache);
      }
      if (((n = a.child), n !== null)) ((n.return = a), (Fe = n));
      else
        e: for (a = e; Fe !== null; ) {
          n = Fe;
          var l = n.sibling,
            u = n.return;
          if ((Ud(n), n === a)) {
            Fe = null;
            break e;
          }
          if (l !== null) {
            ((l.return = u), (Fe = l));
            break e;
          }
          Fe = u;
        }
    }
  }
  var hp = {
      getCacheForType: function (e) {
        var t = tt(qe),
          a = t.data.get(e);
        return (a === void 0 && ((a = e()), t.data.set(e, a)), a);
      },
      cacheSignal: function () {
        return tt(qe).controller.signal;
      },
    },
    gp = typeof WeakMap == "function" ? WeakMap : Map,
    Ae = 0,
    De = null,
    me = null,
    ye = 0,
    Ce = 0,
    _t = null,
    Da = !1,
    Kn = !1,
    Gs = !1,
    da = 0,
    Le = 0,
    ja = 0,
    on = 0,
    Ds = 0,
    Tt = 0,
    qn = 0,
    Hl = null,
    mt = null,
    js = !1,
    tu = 0,
    Jd = 0,
    au = 1 / 0,
    nu = null,
    Ra = null,
    Je = 0,
    wa = null,
    Xn = null,
    ma = 0,
    Rs = 0,
    ws = null,
    Id = null,
    kl = 0,
    zs = null;
  function Ct() {
    return (Ae & 2) !== 0 && ye !== 0 ? ye & -ye : M.T !== null ? Ys() : rr();
  }
  function $d() {
    if (Tt === 0)
      if ((ye & 536870912) === 0 || ve) {
        var e = fi;
        ((fi <<= 1), (fi & 3932160) === 0 && (fi = 262144), (Tt = e));
      } else Tt = 536870912;
    return ((e = Et.current), e !== null && (e.flags |= 32), Tt);
  }
  function ht(e, t, a) {
    (((e === De && (Ce === 2 || Ce === 9)) || e.cancelPendingCommit !== null) &&
      (Qn(e, 0), za(e, ye, Tt, !1)),
      ul(e, a),
      ((Ae & 2) === 0 || e !== De) &&
        (e === De &&
          ((Ae & 2) === 0 && (on |= a), Le === 4 && za(e, ye, Tt, !1)),
        Qt(e)));
  }
  function Wd(e, t, a) {
    if ((Ae & 6) !== 0) throw Error(o(327));
    var n = (!a && (t & 127) === 0 && (t & e.expiredLanes) === 0) || il(e, t),
      l = n ? vp(e, t) : Ls(e, t, !0),
      u = n;
    do {
      if (l === 0) {
        Kn && !n && za(e, t, 0, !1);
        break;
      } else {
        if (((a = e.current.alternate), u && !yp(a))) {
          ((l = Ls(e, t, !1)), (u = !1));
          continue;
        }
        if (l === 2) {
          if (((u = t), e.errorRecoveryDisabledLanes & u)) var s = 0;
          else
            ((s = e.pendingLanes & -536870913),
              (s = s !== 0 ? s : s & 536870912 ? 536870912 : 0));
          if (s !== 0) {
            t = s;
            e: {
              var d = e;
              l = Hl;
              var g = d.current.memoizedState.isDehydrated;
              if ((g && (Qn(d, s).flags |= 256), (s = Ls(d, s, !1)), s !== 2)) {
                if (Gs && !g) {
                  ((d.errorRecoveryDisabledLanes |= u), (on |= u), (l = 4));
                  break e;
                }
                ((u = mt),
                  (mt = l),
                  u !== null &&
                    (mt === null ? (mt = u) : mt.push.apply(mt, u)));
              }
              l = s;
            }
            if (((u = !1), l !== 2)) continue;
          }
        }
        if (l === 1) {
          (Qn(e, 0), za(e, t, 0, !0));
          break;
        }
        e: {
          switch (((n = e), (u = l), u)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              za(n, t, Tt, !Da);
              break e;
            case 2:
              mt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && ((l = tu + 300 - yt()), 10 < l)) {
            if ((za(n, t, Tt, !Da), mi(n, 0, !0) !== 0)) break e;
            ((ma = t),
              (n.timeoutHandle = Mm(
                Fd.bind(
                  null,
                  n,
                  a,
                  mt,
                  nu,
                  js,
                  t,
                  Tt,
                  on,
                  qn,
                  Da,
                  u,
                  "Throttled",
                  -0,
                  0,
                ),
                l,
              )));
            break e;
          }
          Fd(n, a, mt, nu, js, t, Tt, on, qn, Da, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    Qt(e);
  }
  function Fd(e, t, a, n, l, u, s, d, g, C, G, w, O, N) {
    if (
      ((e.timeoutHandle = -1),
      (w = t.subtreeFlags),
      w & 8192 || (w & 16785408) === 16785408)
    ) {
      ((w = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Ft,
      }),
        Xd(t, u, w));
      var Z =
        (u & 62914560) === u ? tu - yt() : (u & 4194048) === u ? Jd - yt() : 0;
      if (((Z = ev(w, Z)), Z !== null)) {
        ((ma = u),
          (e.cancelPendingCommit = Z(
            um.bind(null, e, t, u, a, n, l, s, d, g, G, w, null, O, N),
          )),
          za(e, u, s, !C));
        return;
      }
    }
    um(e, t, u, a, n, l, s, d, g);
  }
  function yp(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        t.flags & 16384 &&
        ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var n = 0; n < a.length; n++) {
          var l = a[n],
            u = l.getSnapshot;
          l = l.value;
          try {
            if (!bt(u(), l)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
        ((a.return = t), (t = a));
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function za(e, t, a, n) {
    ((t &= ~Ds),
      (t &= ~on),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      n && (e.warmLanes |= t),
      (n = e.expirationTimes));
    for (var l = t; 0 < l; ) {
      var u = 31 - vt(l),
        s = 1 << u;
      ((n[u] = -1), (l &= ~s));
    }
    a !== 0 && cr(e, a, t);
  }
  function lu() {
    return (Ae & 6) === 0 ? (Yl(0), !1) : !0;
  }
  function xs() {
    if (me !== null) {
      if (Ce === 0) var e = me.return;
      else ((e = me), (aa = Pa = null), Wc(e), (xn = null), (Al = 0), (e = me));
      for (; e !== null; ) (Gd(e.alternate, e), (e = e.return));
      me = null;
    }
  }
  function Qn(e, t) {
    var a = e.timeoutHandle;
    (a !== -1 && ((e.timeoutHandle = -1), Lp(a)),
      (a = e.cancelPendingCommit),
      a !== null && ((e.cancelPendingCommit = null), a()),
      (ma = 0),
      xs(),
      (De = e),
      (me = a = ea(e.current, null)),
      (ye = t),
      (Ce = 0),
      (_t = null),
      (Da = !1),
      (Kn = il(e, t)),
      (Gs = !1),
      (qn = Tt = Ds = on = ja = Le = 0),
      (mt = Hl = null),
      (js = !1),
      (t & 8) !== 0 && (t |= t & 32));
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var l = 31 - vt(n),
          u = 1 << l;
        ((t |= e[l]), (n &= ~u));
      }
    return ((da = t), Ci(), a);
  }
  function Pd(e, t) {
    ((se = null),
      (M.H = Dl),
      t === zn || t === wi
        ? ((t = gf()), (Ce = 3))
        : t === kc
          ? ((t = gf()), (Ce = 4))
          : (Ce =
              t === ms
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (_t = t),
      me === null && ((Le = 1), Zi(e, Dt(t, e.current))));
  }
  function em() {
    var e = Et.current;
    return e === null
      ? !0
      : (ye & 4194048) === ye
        ? zt === null
        : (ye & 62914560) === ye || (ye & 536870912) !== 0
          ? e === zt
          : !1;
  }
  function tm() {
    var e = M.H;
    return ((M.H = Dl), e === null ? Dl : e);
  }
  function am() {
    var e = M.A;
    return ((M.A = hp), e);
  }
  function iu() {
    ((Le = 4),
      Da || ((ye & 4194048) !== ye && Et.current !== null) || (Kn = !0),
      ((ja & 134217727) === 0 && (on & 134217727) === 0) ||
        De === null ||
        za(De, ye, Tt, !1));
  }
  function Ls(e, t, a) {
    var n = Ae;
    Ae |= 2;
    var l = tm(),
      u = am();
    ((De !== e || ye !== t) && ((nu = null), Qn(e, t)), (t = !1));
    var s = Le;
    e: do
      try {
        if (Ce !== 0 && me !== null) {
          var d = me,
            g = _t;
          switch (Ce) {
            case 8:
              (xs(), (s = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Et.current === null && (t = !0);
              var C = Ce;
              if (((Ce = 0), (_t = null), Vn(e, d, g, C), a && Kn)) {
                s = 0;
                break e;
              }
              break;
            default:
              ((C = Ce), (Ce = 0), (_t = null), Vn(e, d, g, C));
          }
        }
        (pp(), (s = Le));
        break;
      } catch (G) {
        Pd(e, G);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (aa = Pa = null),
      (Ae = n),
      (M.H = l),
      (M.A = u),
      me === null && ((De = null), (ye = 0), Ci()),
      s
    );
  }
  function pp() {
    for (; me !== null; ) nm(me);
  }
  function vp(e, t) {
    var a = Ae;
    Ae |= 2;
    var n = tm(),
      l = am();
    De !== e || ye !== t
      ? ((nu = null), (au = yt() + 500), Qn(e, t))
      : (Kn = il(e, t));
    e: do
      try {
        if (Ce !== 0 && me !== null) {
          t = me;
          var u = _t;
          t: switch (Ce) {
            case 1:
              ((Ce = 0), (_t = null), Vn(e, t, u, 1));
              break;
            case 2:
            case 9:
              if (mf(u)) {
                ((Ce = 0), (_t = null), lm(t));
                break;
              }
              ((t = function () {
                ((Ce !== 2 && Ce !== 9) || De !== e || (Ce = 7), Qt(e));
              }),
                u.then(t, t));
              break e;
            case 3:
              Ce = 7;
              break e;
            case 4:
              Ce = 5;
              break e;
            case 7:
              mf(u)
                ? ((Ce = 0), (_t = null), lm(t))
                : ((Ce = 0), (_t = null), Vn(e, t, u, 7));
              break;
            case 5:
              var s = null;
              switch (me.tag) {
                case 26:
                  s = me.memoizedState;
                case 5:
                case 27:
                  var d = me;
                  if (s ? qm(s) : d.stateNode.complete) {
                    ((Ce = 0), (_t = null));
                    var g = d.sibling;
                    if (g !== null) me = g;
                    else {
                      var C = d.return;
                      C !== null ? ((me = C), uu(C)) : (me = null);
                    }
                    break t;
                  }
              }
              ((Ce = 0), (_t = null), Vn(e, t, u, 5));
              break;
            case 6:
              ((Ce = 0), (_t = null), Vn(e, t, u, 6));
              break;
            case 8:
              (xs(), (Le = 6));
              break e;
            default:
              throw Error(o(462));
          }
        }
        bp();
        break;
      } catch (G) {
        Pd(e, G);
      }
    while (!0);
    return (
      (aa = Pa = null),
      (M.H = n),
      (M.A = l),
      (Ae = a),
      me !== null ? 0 : ((De = null), (ye = 0), Ci(), Le)
    );
  }
  function bp() {
    for (; me !== null && !Kg(); ) nm(me);
  }
  function nm(e) {
    var t = Nd(e.alternate, e, da);
    ((e.memoizedProps = e.pendingProps), t === null ? uu(e) : (me = t));
  }
  function lm(e) {
    var t = e,
      a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Ed(a, t, t.pendingProps, t.type, void 0, ye);
        break;
      case 11:
        t = Ed(a, t, t.pendingProps, t.type.render, t.ref, ye);
        break;
      case 5:
        Wc(t);
      default:
        (Gd(a, t), (t = me = tf(t, da)), (t = Nd(a, t, da)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? uu(e) : (me = t));
  }
  function Vn(e, t, a, n) {
    ((aa = Pa = null), Wc(t), (xn = null), (Al = 0));
    var l = t.return;
    try {
      if (cp(e, l, t, a, ye)) {
        ((Le = 1), Zi(e, Dt(a, e.current)), (me = null));
        return;
      }
    } catch (u) {
      if (l !== null) throw ((me = l), u);
      ((Le = 1), Zi(e, Dt(a, e.current)), (me = null));
      return;
    }
    t.flags & 32768
      ? (ve || n === 1
          ? (e = !0)
          : Kn || (ye & 536870912) !== 0
            ? (e = !1)
            : ((Da = e = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = Et.current),
                n !== null && n.tag === 13 && (n.flags |= 16384))),
        im(t, e))
      : uu(t);
  }
  function uu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        im(t, Da);
        return;
      }
      e = t.return;
      var a = rp(t.alternate, t, da);
      if (a !== null) {
        me = a;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        me = t;
        return;
      }
      me = t = e;
    } while (t !== null);
    Le === 0 && (Le = 5);
  }
  function im(e, t) {
    do {
      var a = fp(e.alternate, e);
      if (a !== null) {
        ((a.flags &= 32767), (me = a));
        return;
      }
      if (
        ((a = e.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        me = e;
        return;
      }
      me = e = a;
    } while (e !== null);
    ((Le = 6), (me = null));
  }
  function um(e, t, a, n, l, u, s, d, g) {
    e.cancelPendingCommit = null;
    do cu();
    while (Je !== 0);
    if ((Ae & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (
        ((u = t.lanes | t.childLanes),
        (u |= Tc),
        Fg(e, a, u, s, d, g),
        e === De && ((me = De = null), (ye = 0)),
        (Xn = t),
        (wa = e),
        (ma = a),
        (Rs = u),
        (ws = l),
        (Id = n),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            _p(oi, function () {
              return (fm(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (n = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || n)
      ) {
        ((n = M.T), (M.T = null), (l = B.p), (B.p = 2), (s = Ae), (Ae |= 4));
        try {
          dp(e, t, a);
        } finally {
          ((Ae = s), (B.p = l), (M.T = n));
        }
      }
      ((Je = 1), cm(), sm(), om());
    }
  }
  function cm() {
    if (Je === 1) {
      Je = 0;
      var e = wa,
        t = Xn,
        a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        ((a = M.T), (M.T = null));
        var n = B.p;
        B.p = 2;
        var l = Ae;
        Ae |= 4;
        try {
          Bd(t, e);
          var u = Js,
            s = Vr(e.containerInfo),
            d = u.focusedElem,
            g = u.selectionRange;
          if (
            s !== d &&
            d &&
            d.ownerDocument &&
            Qr(d.ownerDocument.documentElement, d)
          ) {
            if (g !== null && bc(d)) {
              var C = g.start,
                G = g.end;
              if ((G === void 0 && (G = C), "selectionStart" in d))
                ((d.selectionStart = C),
                  (d.selectionEnd = Math.min(G, d.value.length)));
              else {
                var w = d.ownerDocument || document,
                  O = (w && w.defaultView) || window;
                if (O.getSelection) {
                  var N = O.getSelection(),
                    Z = d.textContent.length,
                    ne = Math.min(g.start, Z),
                    Ge = g.end === void 0 ? ne : Math.min(g.end, Z);
                  !N.extend && ne > Ge && ((s = Ge), (Ge = ne), (ne = s));
                  var E = Xr(d, ne),
                    p = Xr(d, Ge);
                  if (
                    E &&
                    p &&
                    (N.rangeCount !== 1 ||
                      N.anchorNode !== E.node ||
                      N.anchorOffset !== E.offset ||
                      N.focusNode !== p.node ||
                      N.focusOffset !== p.offset)
                  ) {
                    var T = w.createRange();
                    (T.setStart(E.node, E.offset),
                      N.removeAllRanges(),
                      ne > Ge
                        ? (N.addRange(T), N.extend(p.node, p.offset))
                        : (T.setEnd(p.node, p.offset), N.addRange(T)));
                  }
                }
              }
            }
            for (w = [], N = d; (N = N.parentNode); )
              N.nodeType === 1 &&
                w.push({ element: N, left: N.scrollLeft, top: N.scrollTop });
            for (
              typeof d.focus == "function" && d.focus(), d = 0;
              d < w.length;
              d++
            ) {
              var j = w[d];
              ((j.element.scrollLeft = j.left), (j.element.scrollTop = j.top));
            }
          }
          ((bu = !!Zs), (Js = Zs = null));
        } finally {
          ((Ae = l), (B.p = n), (M.T = a));
        }
      }
      ((e.current = t), (Je = 2));
    }
  }
  function sm() {
    if (Je === 2) {
      Je = 0;
      var e = wa,
        t = Xn,
        a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        ((a = M.T), (M.T = null));
        var n = B.p;
        B.p = 2;
        var l = Ae;
        Ae |= 4;
        try {
          Ld(e, t.alternate, t);
        } finally {
          ((Ae = l), (B.p = n), (M.T = a));
        }
      }
      Je = 3;
    }
  }
  function om() {
    if (Je === 4 || Je === 3) {
      ((Je = 0), qg());
      var e = wa,
        t = Xn,
        a = ma,
        n = Id;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (Je = 5)
        : ((Je = 0), (Xn = wa = null), rm(e, e.pendingLanes));
      var l = e.pendingLanes;
      if (
        (l === 0 && (Ra = null),
        ec(a),
        (t = t.stateNode),
        pt && typeof pt.onCommitFiberRoot == "function")
      )
        try {
          pt.onCommitFiberRoot(ll, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((t = M.T), (l = B.p), (B.p = 2), (M.T = null));
        try {
          for (var u = e.onRecoverableError, s = 0; s < n.length; s++) {
            var d = n[s];
            u(d.value, { componentStack: d.stack });
          }
        } finally {
          ((M.T = t), (B.p = l));
        }
      }
      ((ma & 3) !== 0 && cu(),
        Qt(e),
        (l = e.pendingLanes),
        (a & 261930) !== 0 && (l & 42) !== 0
          ? e === zs
            ? kl++
            : ((kl = 0), (zs = e))
          : (kl = 0),
        Yl(0));
    }
  }
  function rm(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), Sl(t)));
  }
  function cu() {
    return (cm(), sm(), om(), fm());
  }
  function fm() {
    if (Je !== 5) return !1;
    var e = wa,
      t = Rs;
    Rs = 0;
    var a = ec(ma),
      n = M.T,
      l = B.p;
    try {
      ((B.p = 32 > a ? 32 : a), (M.T = null), (a = ws), (ws = null));
      var u = wa,
        s = ma;
      if (((Je = 0), (Xn = wa = null), (ma = 0), (Ae & 6) !== 0))
        throw Error(o(331));
      var d = Ae;
      if (
        ((Ae |= 4),
        Vd(u.current),
        qd(u, u.current, s, a),
        (Ae = d),
        Yl(0, !1),
        pt && typeof pt.onPostCommitFiberRoot == "function")
      )
        try {
          pt.onPostCommitFiberRoot(ll, u);
        } catch {}
      return !0;
    } finally {
      ((B.p = l), (M.T = n), rm(e, t));
    }
  }
  function dm(e, t, a) {
    ((t = Dt(a, t)),
      (t = ds(e.stateNode, t, 2)),
      (e = Oa(e, t, 2)),
      e !== null && (ul(e, 2), Qt(e)));
  }
  function Oe(e, t, a) {
    if (e.tag === 3) dm(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          dm(t, e, a);
          break;
        } else if (t.tag === 1) {
          var n = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (Ra === null || !Ra.has(n)))
          ) {
            ((e = Dt(a, e)),
              (a = md(2)),
              (n = Oa(t, a, 2)),
              n !== null && (hd(a, n, t, e), ul(n, 2), Qt(n)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Us(e, t, a) {
    var n = e.pingCache;
    if (n === null) {
      n = e.pingCache = new gp();
      var l = new Set();
      n.set(t, l);
    } else ((l = n.get(t)), l === void 0 && ((l = new Set()), n.set(t, l)));
    l.has(a) ||
      ((Gs = !0), l.add(a), (e = Sp.bind(null, e, t, a)), t.then(e, e));
  }
  function Sp(e, t, a) {
    var n = e.pingCache;
    (n !== null && n.delete(t),
      (e.pingedLanes |= e.suspendedLanes & a),
      (e.warmLanes &= ~a),
      De === e &&
        (ye & a) === a &&
        (Le === 4 || (Le === 3 && (ye & 62914560) === ye && 300 > yt() - tu)
          ? (Ae & 2) === 0 && Qn(e, 0)
          : (Ds |= a),
        qn === ye && (qn = 0)),
      Qt(e));
  }
  function mm(e, t) {
    (t === 0 && (t = ur()), (e = $a(e, t)), e !== null && (ul(e, t), Qt(e)));
  }
  function Ep(e) {
    var t = e.memoizedState,
      a = 0;
    (t !== null && (a = t.retryLane), mm(e, a));
  }
  function Ap(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var n = e.stateNode,
          l = e.memoizedState;
        l !== null && (a = l.retryLane);
        break;
      case 19:
        n = e.stateNode;
        break;
      case 22:
        n = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    (n !== null && n.delete(t), mm(e, a));
  }
  function _p(e, t) {
    return $u(e, t);
  }
  var su = null,
    Zn = null,
    Hs = !1,
    ou = !1,
    ks = !1,
    xa = 0;
  function Qt(e) {
    (e !== Zn &&
      e.next === null &&
      (Zn === null ? (su = Zn = e) : (Zn = Zn.next = e)),
      (ou = !0),
      Hs || ((Hs = !0), Cp()));
  }
  function Yl(e, t) {
    if (!ks && ou) {
      ks = !0;
      do
        for (var a = !1, n = su; n !== null; ) {
          if (e !== 0) {
            var l = n.pendingLanes;
            if (l === 0) var u = 0;
            else {
              var s = n.suspendedLanes,
                d = n.pingedLanes;
              ((u = (1 << (31 - vt(42 | e) + 1)) - 1),
                (u &= l & ~(s & ~d)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((a = !0), pm(n, u));
          } else
            ((u = ye),
              (u = mi(
                n,
                n === De ? u : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || il(n, u) || ((a = !0), pm(n, u)));
          n = n.next;
        }
      while (a);
      ks = !1;
    }
  }
  function Tp() {
    hm();
  }
  function hm() {
    ou = Hs = !1;
    var e = 0;
    xa !== 0 && xp() && (e = xa);
    for (var t = yt(), a = null, n = su; n !== null; ) {
      var l = n.next,
        u = gm(n, t);
      (u === 0
        ? ((n.next = null),
          a === null ? (su = l) : (a.next = l),
          l === null && (Zn = a))
        : ((a = n), (e !== 0 || (u & 3) !== 0) && (ou = !0)),
        (n = l));
    }
    ((Je !== 0 && Je !== 5) || Yl(e), xa !== 0 && (xa = 0));
  }
  function gm(e, t) {
    for (
      var a = e.suspendedLanes,
        n = e.pingedLanes,
        l = e.expirationTimes,
        u = e.pendingLanes & -62914561;
      0 < u;
    ) {
      var s = 31 - vt(u),
        d = 1 << s,
        g = l[s];
      (g === -1
        ? ((d & a) === 0 || (d & n) !== 0) && (l[s] = Wg(d, t))
        : g <= t && (e.expiredLanes |= d),
        (u &= ~d));
    }
    if (
      ((t = De),
      (a = ye),
      (a = mi(
        e,
        e === t ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (n = e.callbackNode),
      a === 0 ||
        (e === t && (Ce === 2 || Ce === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        n !== null && n !== null && Wu(n),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((a & 3) === 0 || il(e, a)) {
      if (((t = a & -a), t === e.callbackPriority)) return t;
      switch ((n !== null && Wu(n), ec(a))) {
        case 2:
        case 8:
          a = lr;
          break;
        case 32:
          a = oi;
          break;
        case 268435456:
          a = ir;
          break;
        default:
          a = oi;
      }
      return (
        (n = ym.bind(null, e)),
        (a = $u(a, n)),
        (e.callbackPriority = t),
        (e.callbackNode = a),
        t
      );
    }
    return (
      n !== null && n !== null && Wu(n),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function ym(e, t) {
    if (Je !== 0 && Je !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var a = e.callbackNode;
    if (cu() && e.callbackNode !== a) return null;
    var n = ye;
    return (
      (n = mi(
        e,
        e === De ? n : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      n === 0
        ? null
        : (Wd(e, n, t),
          gm(e, yt()),
          e.callbackNode != null && e.callbackNode === a
            ? ym.bind(null, e)
            : null)
    );
  }
  function pm(e, t) {
    if (cu()) return null;
    Wd(e, t, !0);
  }
  function Cp() {
    Up(function () {
      (Ae & 6) !== 0 ? $u(nr, Tp) : hm();
    });
  }
  function Ys() {
    if (xa === 0) {
      var e = Rn;
      (e === 0 && ((e = ri), (ri <<= 1), (ri & 261888) === 0 && (ri = 256)),
        (xa = e));
    }
    return xa;
  }
  function vm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : pi("" + e);
  }
  function bm(e, t) {
    var a = t.ownerDocument.createElement("input");
    return (
      (a.name = t.name),
      (a.value = t.value),
      e.id && a.setAttribute("form", e.id),
      t.parentNode.insertBefore(a, t),
      (e = new FormData(e)),
      a.parentNode.removeChild(a),
      e
    );
  }
  function Op(e, t, a, n, l) {
    if (t === "submit" && a && a.stateNode === l) {
      var u = vm((l[st] || null).action),
        s = n.submitter;
      s &&
        ((t = (t = s[st] || null)
          ? vm(t.formAction)
          : s.getAttribute("formAction")),
        t !== null && ((u = t), (s = null)));
      var d = new Ei("action", "action", null, n, l);
      e.push({
        event: d,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (xa !== 0) {
                  var g = s ? bm(l, s) : new FormData(l);
                  us(
                    a,
                    { pending: !0, data: g, method: l.method, action: u },
                    null,
                    g,
                  );
                }
              } else
                typeof u == "function" &&
                  (d.preventDefault(),
                  (g = s ? bm(l, s) : new FormData(l)),
                  us(
                    a,
                    { pending: !0, data: g, method: l.method, action: u },
                    u,
                    g,
                  ));
            },
            currentTarget: l,
          },
        ],
      });
    }
  }
  for (var Bs = 0; Bs < _c.length; Bs++) {
    var Ks = _c[Bs],
      Np = Ks.toLowerCase(),
      Mp = Ks[0].toUpperCase() + Ks.slice(1);
    Ht(Np, "on" + Mp);
  }
  (Ht(Ir, "onAnimationEnd"),
    Ht($r, "onAnimationIteration"),
    Ht(Wr, "onAnimationStart"),
    Ht("dblclick", "onDoubleClick"),
    Ht("focusin", "onFocus"),
    Ht("focusout", "onBlur"),
    Ht(Xy, "onTransitionRun"),
    Ht(Qy, "onTransitionStart"),
    Ht(Vy, "onTransitionCancel"),
    Ht(Fr, "onTransitionEnd"),
    vn("onMouseEnter", ["mouseout", "mouseover"]),
    vn("onMouseLeave", ["mouseout", "mouseover"]),
    vn("onPointerEnter", ["pointerout", "pointerover"]),
    vn("onPointerLeave", ["pointerout", "pointerover"]),
    Va(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Va(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Va("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Va(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Va(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Va(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Bl =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Gp = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Bl),
    );
  function Sm(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var n = e[a],
        l = n.event;
      n = n.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var s = n.length - 1; 0 <= s; s--) {
            var d = n[s],
              g = d.instance,
              C = d.currentTarget;
            if (((d = d.listener), g !== u && l.isPropagationStopped()))
              break e;
            ((u = d), (l.currentTarget = C));
            try {
              u(l);
            } catch (G) {
              Ti(G);
            }
            ((l.currentTarget = null), (u = g));
          }
        else
          for (s = 0; s < n.length; s++) {
            if (
              ((d = n[s]),
              (g = d.instance),
              (C = d.currentTarget),
              (d = d.listener),
              g !== u && l.isPropagationStopped())
            )
              break e;
            ((u = d), (l.currentTarget = C));
            try {
              u(l);
            } catch (G) {
              Ti(G);
            }
            ((l.currentTarget = null), (u = g));
          }
      }
    }
  }
  function he(e, t) {
    var a = t[tc];
    a === void 0 && (a = t[tc] = new Set());
    var n = e + "__bubble";
    a.has(n) || (Em(t, e, 2, !1), a.add(n));
  }
  function qs(e, t, a) {
    var n = 0;
    (t && (n |= 4), Em(a, e, n, t));
  }
  var ru = "_reactListening" + Math.random().toString(36).slice(2);
  function Xs(e) {
    if (!e[ru]) {
      ((e[ru] = !0),
        mr.forEach(function (a) {
          a !== "selectionchange" && (Gp.has(a) || qs(a, !1, e), qs(a, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ru] || ((t[ru] = !0), qs("selectionchange", !1, t));
    }
  }
  function Em(e, t, a, n) {
    switch ($m(t)) {
      case 2:
        var l = nv;
        break;
      case 8:
        l = lv;
        break;
      default:
        l = io;
    }
    ((a = l.bind(null, t, a, e)),
      (l = void 0),
      !rc ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (l = !0),
      n
        ? l !== void 0
          ? e.addEventListener(t, a, { capture: !0, passive: l })
          : e.addEventListener(t, a, !0)
        : l !== void 0
          ? e.addEventListener(t, a, { passive: l })
          : e.addEventListener(t, a, !1));
  }
  function Qs(e, t, a, n, l) {
    var u = n;
    if ((t & 1) === 0 && (t & 2) === 0 && n !== null)
      e: for (;;) {
        if (n === null) return;
        var s = n.tag;
        if (s === 3 || s === 4) {
          var d = n.stateNode.containerInfo;
          if (d === l) break;
          if (s === 4)
            for (s = n.return; s !== null; ) {
              var g = s.tag;
              if ((g === 3 || g === 4) && s.stateNode.containerInfo === l)
                return;
              s = s.return;
            }
          for (; d !== null; ) {
            if (((s = gn(d)), s === null)) return;
            if (((g = s.tag), g === 5 || g === 6 || g === 26 || g === 27)) {
              n = u = s;
              continue e;
            }
            d = d.parentNode;
          }
        }
        n = n.return;
      }
    Cr(function () {
      var C = u,
        G = sc(a),
        w = [];
      e: {
        var O = Pr.get(e);
        if (O !== void 0) {
          var N = Ei,
            Z = e;
          switch (e) {
            case "keypress":
              if (bi(a) === 0) break e;
            case "keydown":
            case "keyup":
              N = Ay;
              break;
            case "focusin":
              ((Z = "focus"), (N = hc));
              break;
            case "focusout":
              ((Z = "blur"), (N = hc));
              break;
            case "beforeblur":
            case "afterblur":
              N = hc;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              N = Mr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = ry;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = Cy;
              break;
            case Ir:
            case $r:
            case Wr:
              N = my;
              break;
            case Fr:
              N = Ny;
              break;
            case "scroll":
            case "scrollend":
              N = sy;
              break;
            case "wheel":
              N = Gy;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = gy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = Dr;
              break;
            case "toggle":
            case "beforetoggle":
              N = jy;
          }
          var ne = (t & 4) !== 0,
            Ge = !ne && (e === "scroll" || e === "scrollend"),
            E = ne ? (O !== null ? O + "Capture" : null) : O;
          ne = [];
          for (var p = C, T; p !== null; ) {
            var j = p;
            if (
              ((T = j.stateNode),
              (j = j.tag),
              (j !== 5 && j !== 26 && j !== 27) ||
                T === null ||
                E === null ||
                ((j = ol(p, E)), j != null && ne.push(Kl(p, j, T))),
              Ge)
            )
              break;
            p = p.return;
          }
          0 < ne.length &&
            ((O = new N(O, Z, null, a, G)),
            w.push({ event: O, listeners: ne }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((O = e === "mouseover" || e === "pointerover"),
            (N = e === "mouseout" || e === "pointerout"),
            O &&
              a !== cc &&
              (Z = a.relatedTarget || a.fromElement) &&
              (gn(Z) || Z[hn]))
          )
            break e;
          if (
            (N || O) &&
            ((O =
              G.window === G
                ? G
                : (O = G.ownerDocument)
                  ? O.defaultView || O.parentWindow
                  : window),
            N
              ? ((Z = a.relatedTarget || a.toElement),
                (N = C),
                (Z = Z ? gn(Z) : null),
                Z !== null &&
                  ((Ge = m(Z)),
                  (ne = Z.tag),
                  Z !== Ge || (ne !== 5 && ne !== 27 && ne !== 6)) &&
                  (Z = null))
              : ((N = null), (Z = C)),
            N !== Z)
          ) {
            if (
              ((ne = Mr),
              (j = "onMouseLeave"),
              (E = "onMouseEnter"),
              (p = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((ne = Dr),
                (j = "onPointerLeave"),
                (E = "onPointerEnter"),
                (p = "pointer")),
              (Ge = N == null ? O : sl(N)),
              (T = Z == null ? O : sl(Z)),
              (O = new ne(j, p + "leave", N, a, G)),
              (O.target = Ge),
              (O.relatedTarget = T),
              (j = null),
              gn(G) === C &&
                ((ne = new ne(E, p + "enter", Z, a, G)),
                (ne.target = T),
                (ne.relatedTarget = Ge),
                (j = ne)),
              (Ge = j),
              N && Z)
            )
              t: {
                for (ne = Dp, E = N, p = Z, T = 0, j = E; j; j = ne(j)) T++;
                j = 0;
                for (var ee = p; ee; ee = ne(ee)) j++;
                for (; 0 < T - j; ) ((E = ne(E)), T--);
                for (; 0 < j - T; ) ((p = ne(p)), j--);
                for (; T--; ) {
                  if (E === p || (p !== null && E === p.alternate)) {
                    ne = E;
                    break t;
                  }
                  ((E = ne(E)), (p = ne(p)));
                }
                ne = null;
              }
            else ne = null;
            (N !== null && Am(w, O, N, ne, !1),
              Z !== null && Ge !== null && Am(w, Ge, Z, ne, !0));
          }
        }
        e: {
          if (
            ((O = C ? sl(C) : window),
            (N = O.nodeName && O.nodeName.toLowerCase()),
            N === "select" || (N === "input" && O.type === "file"))
          )
            var Se = Hr;
          else if (Lr(O))
            if (kr) Se = By;
            else {
              Se = ky;
              var $ = Hy;
            }
          else
            ((N = O.nodeName),
              !N ||
              N.toLowerCase() !== "input" ||
              (O.type !== "checkbox" && O.type !== "radio")
                ? C && uc(C.elementType) && (Se = Hr)
                : (Se = Yy));
          if (Se && (Se = Se(e, C))) {
            Ur(w, Se, a, G);
            break e;
          }
          ($ && $(e, O, C),
            e === "focusout" &&
              C &&
              O.type === "number" &&
              C.memoizedProps.value != null &&
              ic(O, "number", O.value));
        }
        switch ((($ = C ? sl(C) : window), e)) {
          case "focusin":
            (Lr($) || $.contentEditable === "true") &&
              ((Tn = $), (Sc = C), (pl = null));
            break;
          case "focusout":
            pl = Sc = Tn = null;
            break;
          case "mousedown":
            Ec = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Ec = !1), Zr(w, a, G));
            break;
          case "selectionchange":
            if (qy) break;
          case "keydown":
          case "keyup":
            Zr(w, a, G);
        }
        var oe;
        if (yc)
          e: {
            switch (e) {
              case "compositionstart":
                var pe = "onCompositionStart";
                break e;
              case "compositionend":
                pe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                pe = "onCompositionUpdate";
                break e;
            }
            pe = void 0;
          }
        else
          _n
            ? zr(e, a) && (pe = "onCompositionEnd")
            : e === "keydown" &&
              a.keyCode === 229 &&
              (pe = "onCompositionStart");
        (pe &&
          (jr &&
            a.locale !== "ko" &&
            (_n || pe !== "onCompositionStart"
              ? pe === "onCompositionEnd" && _n && (oe = Or())
              : ((ba = G),
                (fc = "value" in ba ? ba.value : ba.textContent),
                (_n = !0))),
          ($ = fu(C, pe)),
          0 < $.length &&
            ((pe = new Gr(pe, e, null, a, G)),
            w.push({ event: pe, listeners: $ }),
            oe
              ? (pe.data = oe)
              : ((oe = xr(a)), oe !== null && (pe.data = oe)))),
          (oe = wy ? zy(e, a) : xy(e, a)) &&
            ((pe = fu(C, "onBeforeInput")),
            0 < pe.length &&
              (($ = new Gr("onBeforeInput", "beforeinput", null, a, G)),
              w.push({ event: $, listeners: pe }),
              ($.data = oe))),
          Op(w, e, C, a, G));
      }
      Sm(w, t);
    });
  }
  function Kl(e, t, a) {
    return { instance: e, listener: t, currentTarget: a };
  }
  function fu(e, t) {
    for (var a = t + "Capture", n = []; e !== null; ) {
      var l = e,
        u = l.stateNode;
      if (
        ((l = l.tag),
        (l !== 5 && l !== 26 && l !== 27) ||
          u === null ||
          ((l = ol(e, a)),
          l != null && n.unshift(Kl(e, l, u)),
          (l = ol(e, t)),
          l != null && n.push(Kl(e, l, u))),
        e.tag === 3)
      )
        return n;
      e = e.return;
    }
    return [];
  }
  function Dp(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Am(e, t, a, n, l) {
    for (var u = t._reactName, s = []; a !== null && a !== n; ) {
      var d = a,
        g = d.alternate,
        C = d.stateNode;
      if (((d = d.tag), g !== null && g === n)) break;
      ((d !== 5 && d !== 26 && d !== 27) ||
        C === null ||
        ((g = C),
        l
          ? ((C = ol(a, u)), C != null && s.unshift(Kl(a, C, g)))
          : l || ((C = ol(a, u)), C != null && s.push(Kl(a, C, g)))),
        (a = a.return));
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var jp = /\r\n?/g,
    Rp = /\u0000|\uFFFD/g;
  function _m(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        jp,
        `
`,
      )
      .replace(Rp, "");
  }
  function Tm(e, t) {
    return ((t = _m(t)), _m(e) === t);
  }
  function Me(e, t, a, n, l, u) {
    switch (a) {
      case "children":
        typeof n == "string"
          ? t === "body" || (t === "textarea" && n === "") || Sn(e, n)
          : (typeof n == "number" || typeof n == "bigint") &&
            t !== "body" &&
            Sn(e, "" + n);
        break;
      case "className":
        gi(e, "class", n);
        break;
      case "tabIndex":
        gi(e, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        gi(e, a, n);
        break;
      case "style":
        _r(e, n, u);
        break;
      case "data":
        if (t !== "object") {
          gi(e, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "symbol" ||
          typeof n == "boolean"
        ) {
          e.removeAttribute(a);
          break;
        }
        ((n = pi("" + n)), e.setAttribute(a, n));
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof u == "function" &&
            (a === "formAction"
              ? (t !== "input" && Me(e, t, "name", l.name, l, null),
                Me(e, t, "formEncType", l.formEncType, l, null),
                Me(e, t, "formMethod", l.formMethod, l, null),
                Me(e, t, "formTarget", l.formTarget, l, null))
              : (Me(e, t, "encType", l.encType, l, null),
                Me(e, t, "method", l.method, l, null),
                Me(e, t, "target", l.target, l, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(a);
          break;
        }
        ((n = pi("" + n)), e.setAttribute(a, n));
        break;
      case "onClick":
        n != null && (e.onclick = Ft);
        break;
      case "onScroll":
        n != null && he("scroll", e);
        break;
      case "onScrollEnd":
        n != null && he("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(o(61));
          if (((a = n.__html), a != null)) {
            if (l.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        e.muted = n && typeof n != "function" && typeof n != "symbol";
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
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "boolean" ||
          typeof n == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((a = pi("" + n)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(a, "" + n)
          : e.removeAttribute(a);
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
        n && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(a, "")
          : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        n === !0
          ? e.setAttribute(a, "")
          : n !== !1 &&
              n != null &&
              typeof n != "function" &&
              typeof n != "symbol"
            ? e.setAttribute(a, n)
            : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        !isNaN(n) &&
        1 <= n
          ? e.setAttribute(a, n)
          : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n)
          ? e.removeAttribute(a)
          : e.setAttribute(a, n);
        break;
      case "popover":
        (he("beforetoggle", e), he("toggle", e), hi(e, "popover", n));
        break;
      case "xlinkActuate":
        Wt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        Wt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        Wt(e, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        Wt(e, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        Wt(e, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        Wt(e, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        hi(e, "is", n);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) ||
          (a[0] !== "o" && a[0] !== "O") ||
          (a[1] !== "n" && a[1] !== "N")) &&
          ((a = uy.get(a) || a), hi(e, a, n));
    }
  }
  function Vs(e, t, a, n, l, u) {
    switch (a) {
      case "style":
        _r(e, n, u);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(o(61));
          if (((a = n.__html), a != null)) {
            if (l.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof n == "string"
          ? Sn(e, n)
          : (typeof n == "number" || typeof n == "bigint") && Sn(e, "" + n);
        break;
      case "onScroll":
        n != null && he("scroll", e);
        break;
      case "onScrollEnd":
        n != null && he("scrollend", e);
        break;
      case "onClick":
        n != null && (e.onclick = Ft);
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
        if (!hr.hasOwnProperty(a))
          e: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((l = a.endsWith("Capture")),
              (t = a.slice(2, l ? a.length - 7 : void 0)),
              (u = e[st] || null),
              (u = u != null ? u[a] : null),
              typeof u == "function" && e.removeEventListener(t, u, l),
              typeof n == "function")
            ) {
              (typeof u != "function" &&
                u !== null &&
                (a in e
                  ? (e[a] = null)
                  : e.hasAttribute(a) && e.removeAttribute(a)),
                e.addEventListener(t, n, l));
              break e;
            }
            a in e
              ? (e[a] = n)
              : n === !0
                ? e.setAttribute(a, "")
                : hi(e, a, n);
          }
    }
  }
  function nt(e, t, a) {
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
        (he("error", e), he("load", e));
        var n = !1,
          l = !1,
          u;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var s = a[u];
            if (s != null)
              switch (u) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  l = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Me(e, t, u, s, a, null);
              }
          }
        (l && Me(e, t, "srcSet", a.srcSet, a, null),
          n && Me(e, t, "src", a.src, a, null));
        return;
      case "input":
        he("invalid", e);
        var d = (u = s = l = null),
          g = null,
          C = null;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var G = a[n];
            if (G != null)
              switch (n) {
                case "name":
                  l = G;
                  break;
                case "type":
                  s = G;
                  break;
                case "checked":
                  g = G;
                  break;
                case "defaultChecked":
                  C = G;
                  break;
                case "value":
                  u = G;
                  break;
                case "defaultValue":
                  d = G;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (G != null) throw Error(o(137, t));
                  break;
                default:
                  Me(e, t, n, G, a, null);
              }
          }
        br(e, u, d, g, C, s, l, !1);
        return;
      case "select":
        (he("invalid", e), (n = s = u = null));
        for (l in a)
          if (a.hasOwnProperty(l) && ((d = a[l]), d != null))
            switch (l) {
              case "value":
                u = d;
                break;
              case "defaultValue":
                s = d;
                break;
              case "multiple":
                n = d;
              default:
                Me(e, t, l, d, a, null);
            }
        ((t = u),
          (a = s),
          (e.multiple = !!n),
          t != null ? bn(e, !!n, t, !1) : a != null && bn(e, !!n, a, !0));
        return;
      case "textarea":
        (he("invalid", e), (u = l = n = null));
        for (s in a)
          if (a.hasOwnProperty(s) && ((d = a[s]), d != null))
            switch (s) {
              case "value":
                n = d;
                break;
              case "defaultValue":
                l = d;
                break;
              case "children":
                u = d;
                break;
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(o(91));
                break;
              default:
                Me(e, t, s, d, a, null);
            }
        Er(e, n, l, u);
        return;
      case "option":
        for (g in a)
          a.hasOwnProperty(g) &&
            ((n = a[g]), n != null) &&
            (g === "selected"
              ? (e.selected =
                  n && typeof n != "function" && typeof n != "symbol")
              : Me(e, t, g, n, a, null));
        return;
      case "dialog":
        (he("beforetoggle", e),
          he("toggle", e),
          he("cancel", e),
          he("close", e));
        break;
      case "iframe":
      case "object":
        he("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Bl.length; n++) he(Bl[n], e);
        break;
      case "image":
        (he("error", e), he("load", e));
        break;
      case "details":
        he("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (he("error", e), he("load", e));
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
        for (C in a)
          if (a.hasOwnProperty(C) && ((n = a[C]), n != null))
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Me(e, t, C, n, a, null);
            }
        return;
      default:
        if (uc(t)) {
          for (G in a)
            a.hasOwnProperty(G) &&
              ((n = a[G]), n !== void 0 && Vs(e, t, G, n, a, void 0));
          return;
        }
    }
    for (d in a)
      a.hasOwnProperty(d) && ((n = a[d]), n != null && Me(e, t, d, n, a, null));
  }
  function wp(e, t, a, n) {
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
        var l = null,
          u = null,
          s = null,
          d = null,
          g = null,
          C = null,
          G = null;
        for (N in a) {
          var w = a[N];
          if (a.hasOwnProperty(N) && w != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                g = w;
              default:
                n.hasOwnProperty(N) || Me(e, t, N, null, n, w);
            }
        }
        for (var O in n) {
          var N = n[O];
          if (((w = a[O]), n.hasOwnProperty(O) && (N != null || w != null)))
            switch (O) {
              case "type":
                u = N;
                break;
              case "name":
                l = N;
                break;
              case "checked":
                C = N;
                break;
              case "defaultChecked":
                G = N;
                break;
              case "value":
                s = N;
                break;
              case "defaultValue":
                d = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null) throw Error(o(137, t));
                break;
              default:
                N !== w && Me(e, t, O, N, n, w);
            }
        }
        lc(e, s, d, g, C, G, u, l);
        return;
      case "select":
        N = s = d = O = null;
        for (u in a)
          if (((g = a[u]), a.hasOwnProperty(u) && g != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                N = g;
              default:
                n.hasOwnProperty(u) || Me(e, t, u, null, n, g);
            }
        for (l in n)
          if (
            ((u = n[l]),
            (g = a[l]),
            n.hasOwnProperty(l) && (u != null || g != null))
          )
            switch (l) {
              case "value":
                O = u;
                break;
              case "defaultValue":
                d = u;
                break;
              case "multiple":
                s = u;
              default:
                u !== g && Me(e, t, l, u, n, g);
            }
        ((t = d),
          (a = s),
          (n = N),
          O != null
            ? bn(e, !!a, O, !1)
            : !!n != !!a &&
              (t != null ? bn(e, !!a, t, !0) : bn(e, !!a, a ? [] : "", !1)));
        return;
      case "textarea":
        N = O = null;
        for (d in a)
          if (
            ((l = a[d]),
            a.hasOwnProperty(d) && l != null && !n.hasOwnProperty(d))
          )
            switch (d) {
              case "value":
                break;
              case "children":
                break;
              default:
                Me(e, t, d, null, n, l);
            }
        for (s in n)
          if (
            ((l = n[s]),
            (u = a[s]),
            n.hasOwnProperty(s) && (l != null || u != null))
          )
            switch (s) {
              case "value":
                O = l;
                break;
              case "defaultValue":
                N = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(o(91));
                break;
              default:
                l !== u && Me(e, t, s, l, n, u);
            }
        Sr(e, O, N);
        return;
      case "option":
        for (var Z in a)
          ((O = a[Z]),
            a.hasOwnProperty(Z) &&
              O != null &&
              !n.hasOwnProperty(Z) &&
              (Z === "selected" ? (e.selected = !1) : Me(e, t, Z, null, n, O)));
        for (g in n)
          ((O = n[g]),
            (N = a[g]),
            n.hasOwnProperty(g) &&
              O !== N &&
              (O != null || N != null) &&
              (g === "selected"
                ? (e.selected =
                    O && typeof O != "function" && typeof O != "symbol")
                : Me(e, t, g, O, n, N)));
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
        for (var ne in a)
          ((O = a[ne]),
            a.hasOwnProperty(ne) &&
              O != null &&
              !n.hasOwnProperty(ne) &&
              Me(e, t, ne, null, n, O));
        for (C in n)
          if (
            ((O = n[C]),
            (N = a[C]),
            n.hasOwnProperty(C) && O !== N && (O != null || N != null))
          )
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null) throw Error(o(137, t));
                break;
              default:
                Me(e, t, C, O, n, N);
            }
        return;
      default:
        if (uc(t)) {
          for (var Ge in a)
            ((O = a[Ge]),
              a.hasOwnProperty(Ge) &&
                O !== void 0 &&
                !n.hasOwnProperty(Ge) &&
                Vs(e, t, Ge, void 0, n, O));
          for (G in n)
            ((O = n[G]),
              (N = a[G]),
              !n.hasOwnProperty(G) ||
                O === N ||
                (O === void 0 && N === void 0) ||
                Vs(e, t, G, O, n, N));
          return;
        }
    }
    for (var E in a)
      ((O = a[E]),
        a.hasOwnProperty(E) &&
          O != null &&
          !n.hasOwnProperty(E) &&
          Me(e, t, E, null, n, O));
    for (w in n)
      ((O = n[w]),
        (N = a[w]),
        !n.hasOwnProperty(w) ||
          O === N ||
          (O == null && N == null) ||
          Me(e, t, w, O, n, N));
  }
  function Cm(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function zp() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, a = performance.getEntriesByType("resource"), n = 0;
        n < a.length;
        n++
      ) {
        var l = a[n],
          u = l.transferSize,
          s = l.initiatorType,
          d = l.duration;
        if (u && d && Cm(s)) {
          for (s = 0, d = l.responseEnd, n += 1; n < a.length; n++) {
            var g = a[n],
              C = g.startTime;
            if (C > d) break;
            var G = g.transferSize,
              w = g.initiatorType;
            G &&
              Cm(w) &&
              ((g = g.responseEnd), (s += G * (g < d ? 1 : (d - C) / (g - C))));
          }
          if ((--n, (t += (8 * (u + s)) / (l.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var Zs = null,
    Js = null;
  function du(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Om(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Nm(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Is(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var $s = null;
  function xp() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === $s
        ? !1
        : (($s = e), !0)
      : (($s = null), !1);
  }
  var Mm = typeof setTimeout == "function" ? setTimeout : void 0,
    Lp = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Gm = typeof Promise == "function" ? Promise : void 0,
    Up =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Gm < "u"
          ? function (e) {
              return Gm.resolve(null).then(e).catch(Hp);
            }
          : Mm;
  function Hp(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function La(e) {
    return e === "head";
  }
  function Dm(e, t) {
    var a = t,
      n = 0;
    do {
      var l = a.nextSibling;
      if ((e.removeChild(a), l && l.nodeType === 8))
        if (((a = l.data), a === "/$" || a === "/&")) {
          if (n === 0) {
            (e.removeChild(l), Wn(t));
            return;
          }
          n--;
        } else if (
          a === "$" ||
          a === "$?" ||
          a === "$~" ||
          a === "$!" ||
          a === "&"
        )
          n++;
        else if (a === "html") ql(e.ownerDocument.documentElement);
        else if (a === "head") {
          ((a = e.ownerDocument.head), ql(a));
          for (var u = a.firstChild; u; ) {
            var s = u.nextSibling,
              d = u.nodeName;
            (u[cl] ||
              d === "SCRIPT" ||
              d === "STYLE" ||
              (d === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              a.removeChild(u),
              (u = s));
          }
        } else a === "body" && ql(e.ownerDocument.body);
      a = l;
    } while (a);
    Wn(t);
  }
  function jm(e, t) {
    var a = e;
    e = 0;
    do {
      var n = a.nextSibling;
      if (
        (a.nodeType === 1
          ? t
            ? ((a._stashedDisplay = a.style.display),
              (a.style.display = "none"))
            : ((a.style.display = a._stashedDisplay || ""),
              a.getAttribute("style") === "" && a.removeAttribute("style"))
          : a.nodeType === 3 &&
            (t
              ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
              : (a.nodeValue = a._stashedText || "")),
        n && n.nodeType === 8)
      )
        if (((a = n.data), a === "/$")) {
          if (e === 0) break;
          e--;
        } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || e++;
      a = n;
    } while (a);
  }
  function Ws(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (((t = t.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Ws(a), ac(a));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function kp(e, t, a, n) {
    for (; e.nodeType === 1; ) {
      var l = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!n && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (n) {
        if (!e[cl])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((u = e.getAttribute("rel")),
                u === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== l.rel ||
                e.getAttribute("href") !==
                  (l.href == null || l.href === "" ? null : l.href) ||
                e.getAttribute("crossorigin") !==
                  (l.crossOrigin == null ? null : l.crossOrigin) ||
                e.getAttribute("title") !== (l.title == null ? null : l.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((u = e.getAttribute("src")),
                (u !== (l.src == null ? null : l.src) ||
                  e.getAttribute("type") !== (l.type == null ? null : l.type) ||
                  e.getAttribute("crossorigin") !==
                    (l.crossOrigin == null ? null : l.crossOrigin)) &&
                  u &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = l.name == null ? null : "" + l.name;
        if (l.type === "hidden" && e.getAttribute("name") === u) return e;
      } else return e;
      if (((e = xt(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function Yp(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !a) ||
        ((e = xt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Rm(e, t) {
    for (; e.nodeType !== 8; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = xt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Fs(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Ps(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function Bp(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading") t();
    else {
      var n = function () {
        (t(), a.removeEventListener("DOMContentLoaded", n));
      };
      (a.addEventListener("DOMContentLoaded", n), (e._reactRetry = n));
    }
  }
  function xt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var eo = null;
  function wm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0) return xt(e.nextSibling);
          t--;
        } else
          (a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function zm(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else (a !== "/$" && a !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function xm(e, t, a) {
    switch (((t = du(a)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(o(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(o(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function ql(e) {
    for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
    ac(e);
  }
  var Lt = new Map(),
    Lm = new Set();
  function mu(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument;
  }
  var ha = B.d;
  B.d = { f: Kp, r: qp, D: Xp, C: Qp, L: Vp, m: Zp, X: Ip, S: Jp, M: $p };
  function Kp() {
    var e = ha.f(),
      t = lu();
    return e || t;
  }
  function qp(e) {
    var t = yn(e);
    t !== null && t.tag === 5 && t.type === "form" ? Pf(t) : ha.r(e);
  }
  var Jn = typeof document > "u" ? null : document;
  function Um(e, t, a) {
    var n = Jn;
    if (n && typeof t == "string" && t) {
      var l = Mt(t);
      ((l = 'link[rel="' + e + '"][href="' + l + '"]'),
        typeof a == "string" && (l += '[crossorigin="' + a + '"]'),
        Lm.has(l) ||
          (Lm.add(l),
          (e = { rel: e, crossOrigin: a, href: t }),
          n.querySelector(l) === null &&
            ((t = n.createElement("link")),
            nt(t, "link", e),
            We(t),
            n.head.appendChild(t))));
    }
  }
  function Xp(e) {
    (ha.D(e), Um("dns-prefetch", e, null));
  }
  function Qp(e, t) {
    (ha.C(e, t), Um("preconnect", e, t));
  }
  function Vp(e, t, a) {
    ha.L(e, t, a);
    var n = Jn;
    if (n && e && t) {
      var l = 'link[rel="preload"][as="' + Mt(t) + '"]';
      t === "image" && a && a.imageSrcSet
        ? ((l += '[imagesrcset="' + Mt(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" &&
            (l += '[imagesizes="' + Mt(a.imageSizes) + '"]'))
        : (l += '[href="' + Mt(e) + '"]');
      var u = l;
      switch (t) {
        case "style":
          u = In(e);
          break;
        case "script":
          u = $n(e);
      }
      Lt.has(u) ||
        ((e = U(
          {
            rel: "preload",
            href: t === "image" && a && a.imageSrcSet ? void 0 : e,
            as: t,
          },
          a,
        )),
        Lt.set(u, e),
        n.querySelector(l) !== null ||
          (t === "style" && n.querySelector(Xl(u))) ||
          (t === "script" && n.querySelector(Ql(u))) ||
          ((t = n.createElement("link")),
          nt(t, "link", e),
          We(t),
          n.head.appendChild(t)));
    }
  }
  function Zp(e, t) {
    ha.m(e, t);
    var a = Jn;
    if (a && e) {
      var n = t && typeof t.as == "string" ? t.as : "script",
        l =
          'link[rel="modulepreload"][as="' + Mt(n) + '"][href="' + Mt(e) + '"]',
        u = l;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = $n(e);
      }
      if (
        !Lt.has(u) &&
        ((e = U({ rel: "modulepreload", href: e }, t)),
        Lt.set(u, e),
        a.querySelector(l) === null)
      ) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Ql(u))) return;
        }
        ((n = a.createElement("link")),
          nt(n, "link", e),
          We(n),
          a.head.appendChild(n));
      }
    }
  }
  function Jp(e, t, a) {
    ha.S(e, t, a);
    var n = Jn;
    if (n && e) {
      var l = pn(n).hoistableStyles,
        u = In(e);
      t = t || "default";
      var s = l.get(u);
      if (!s) {
        var d = { loading: 0, preload: null };
        if ((s = n.querySelector(Xl(u)))) d.loading = 5;
        else {
          ((e = U({ rel: "stylesheet", href: e, "data-precedence": t }, a)),
            (a = Lt.get(u)) && to(e, a));
          var g = (s = n.createElement("link"));
          (We(g),
            nt(g, "link", e),
            (g._p = new Promise(function (C, G) {
              ((g.onload = C), (g.onerror = G));
            })),
            g.addEventListener("load", function () {
              d.loading |= 1;
            }),
            g.addEventListener("error", function () {
              d.loading |= 2;
            }),
            (d.loading |= 4),
            hu(s, t, n));
        }
        ((s = { type: "stylesheet", instance: s, count: 1, state: d }),
          l.set(u, s));
      }
    }
  }
  function Ip(e, t) {
    ha.X(e, t);
    var a = Jn;
    if (a && e) {
      var n = pn(a).hoistableScripts,
        l = $n(e),
        u = n.get(l);
      u ||
        ((u = a.querySelector(Ql(l))),
        u ||
          ((e = U({ src: e, async: !0 }, t)),
          (t = Lt.get(l)) && ao(e, t),
          (u = a.createElement("script")),
          We(u),
          nt(u, "link", e),
          a.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        n.set(l, u));
    }
  }
  function $p(e, t) {
    ha.M(e, t);
    var a = Jn;
    if (a && e) {
      var n = pn(a).hoistableScripts,
        l = $n(e),
        u = n.get(l);
      u ||
        ((u = a.querySelector(Ql(l))),
        u ||
          ((e = U({ src: e, async: !0, type: "module" }, t)),
          (t = Lt.get(l)) && ao(e, t),
          (u = a.createElement("script")),
          We(u),
          nt(u, "link", e),
          a.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        n.set(l, u));
    }
  }
  function Hm(e, t, a, n) {
    var l = (l = de.current) ? mu(l) : null;
    if (!l) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((t = In(a.href)),
            (a = pn(l).hoistableStyles),
            (n = a.get(t)),
            n ||
              ((n = { type: "style", instance: null, count: 0, state: null }),
              a.set(t, n)),
            n)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          a.rel === "stylesheet" &&
          typeof a.href == "string" &&
          typeof a.precedence == "string"
        ) {
          e = In(a.href);
          var u = pn(l).hoistableStyles,
            s = u.get(e);
          if (
            (s ||
              ((l = l.ownerDocument || l),
              (s = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(e, s),
              (u = l.querySelector(Xl(e))) &&
                !u._p &&
                ((s.instance = u), (s.state.loading = 5)),
              Lt.has(e) ||
                ((a = {
                  rel: "preload",
                  as: "style",
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy,
                }),
                Lt.set(e, a),
                u || Wp(l, e, a, s.state))),
            t && n === null)
          )
            throw Error(o(528, ""));
          return s;
        }
        if (t && n !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return (
          (t = a.async),
          (a = a.src),
          typeof a == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = $n(a)),
              (a = pn(l).hoistableScripts),
              (n = a.get(t)),
              n ||
                ((n = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                a.set(t, n)),
              n)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(o(444, e));
    }
  }
  function In(e) {
    return 'href="' + Mt(e) + '"';
  }
  function Xl(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function km(e) {
    return U({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function Wp(e, t, a, n) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (n.loading = 1)
      : ((t = e.createElement("link")),
        (n.preload = t),
        t.addEventListener("load", function () {
          return (n.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (n.loading |= 2);
        }),
        nt(t, "link", a),
        We(t),
        e.head.appendChild(t));
  }
  function $n(e) {
    return '[src="' + Mt(e) + '"]';
  }
  function Ql(e) {
    return "script[async]" + e;
  }
  function Ym(e, t, a) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var n = e.querySelector('style[data-href~="' + Mt(a.href) + '"]');
          if (n) return ((t.instance = n), We(n), n);
          var l = U({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (e.ownerDocument || e).createElement("style")),
            We(n),
            nt(n, "style", l),
            hu(n, a.precedence, e),
            (t.instance = n)
          );
        case "stylesheet":
          l = In(a.href);
          var u = e.querySelector(Xl(l));
          if (u) return ((t.state.loading |= 4), (t.instance = u), We(u), u);
          ((n = km(a)),
            (l = Lt.get(l)) && to(n, l),
            (u = (e.ownerDocument || e).createElement("link")),
            We(u));
          var s = u;
          return (
            (s._p = new Promise(function (d, g) {
              ((s.onload = d), (s.onerror = g));
            })),
            nt(u, "link", n),
            (t.state.loading |= 4),
            hu(u, a.precedence, e),
            (t.instance = u)
          );
        case "script":
          return (
            (u = $n(a.src)),
            (l = e.querySelector(Ql(u)))
              ? ((t.instance = l), We(l), l)
              : ((n = a),
                (l = Lt.get(u)) && ((n = U({}, a)), ao(n, l)),
                (e = e.ownerDocument || e),
                (l = e.createElement("script")),
                We(l),
                nt(l, "link", n),
                e.head.appendChild(l),
                (t.instance = l))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((n = t.instance), (t.state.loading |= 4), hu(n, a.precedence, e));
    return t.instance;
  }
  function hu(e, t, a) {
    for (
      var n = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        l = n.length ? n[n.length - 1] : null,
        u = l,
        s = 0;
      s < n.length;
      s++
    ) {
      var d = n[s];
      if (d.dataset.precedence === t) u = d;
      else if (u !== l) break;
    }
    u
      ? u.parentNode.insertBefore(e, u.nextSibling)
      : ((t = a.nodeType === 9 ? a.head : a), t.insertBefore(e, t.firstChild));
  }
  function to(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function ao(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var gu = null;
  function Bm(e, t, a) {
    if (gu === null) {
      var n = new Map(),
        l = (gu = new Map());
      l.set(a, n);
    } else ((l = gu), (n = l.get(a)), n || ((n = new Map()), l.set(a, n)));
    if (n.has(e)) return n;
    for (
      n.set(e, null), a = a.getElementsByTagName(e), l = 0;
      l < a.length;
      l++
    ) {
      var u = a[l];
      if (
        !(
          u[cl] ||
          u[Pe] ||
          (e === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var s = u.getAttribute(t) || "";
        s = e + s;
        var d = n.get(s);
        d ? d.push(u) : n.set(s, [u]);
      }
    }
    return n;
  }
  function Km(e, t, a) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        a,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function Fp(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function qm(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Pp(e, t, a, n) {
    if (
      a.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (a.state.loading & 4) === 0
    ) {
      if (a.instance === null) {
        var l = In(n.href),
          u = t.querySelector(Xl(l));
        if (u) {
          ((t = u._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = yu.bind(e)), t.then(e, e)),
            (a.state.loading |= 4),
            (a.instance = u),
            We(u));
          return;
        }
        ((u = t.ownerDocument || t),
          (n = km(n)),
          (l = Lt.get(l)) && to(n, l),
          (u = u.createElement("link")),
          We(u));
        var s = u;
        ((s._p = new Promise(function (d, g) {
          ((s.onload = d), (s.onerror = g));
        })),
          nt(u, "link", n),
          (a.instance = u));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(a, t),
        (t = a.state.preload) &&
          (a.state.loading & 3) === 0 &&
          (e.count++,
          (a = yu.bind(e)),
          t.addEventListener("load", a),
          t.addEventListener("error", a)));
    }
  }
  var no = 0;
  function ev(e, t) {
    return (
      e.stylesheets && e.count === 0 && vu(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (a) {
            var n = setTimeout(function () {
              if ((e.stylesheets && vu(e, e.stylesheets), e.unsuspend)) {
                var u = e.unsuspend;
                ((e.unsuspend = null), u());
              }
            }, 6e4 + t);
            0 < e.imgBytes && no === 0 && (no = 62500 * zp());
            var l = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && vu(e, e.stylesheets), e.unsuspend))
                ) {
                  var u = e.unsuspend;
                  ((e.unsuspend = null), u());
                }
              },
              (e.imgBytes > no ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = a),
              function () {
                ((e.unsuspend = null), clearTimeout(n), clearTimeout(l));
              }
            );
          }
        : null
    );
  }
  function yu() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) vu(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        ((this.unsuspend = null), e());
      }
    }
  }
  var pu = null;
  function vu(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (pu = new Map()),
        t.forEach(tv, e),
        (pu = null),
        yu.call(e)));
  }
  function tv(e, t) {
    if (!(t.state.loading & 4)) {
      var a = pu.get(e);
      if (a) var n = a.get(null);
      else {
        ((a = new Map()), pu.set(e, a));
        for (
          var l = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            u = 0;
          u < l.length;
          u++
        ) {
          var s = l[u];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") &&
            (a.set(s.dataset.precedence, s), (n = s));
        }
        n && a.set(null, n);
      }
      ((l = t.instance),
        (s = l.getAttribute("data-precedence")),
        (u = a.get(s) || n),
        u === n && a.set(null, l),
        a.set(s, l),
        this.count++,
        (n = yu.bind(this)),
        l.addEventListener("load", n),
        l.addEventListener("error", n),
        u
          ? u.parentNode.insertBefore(l, u.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(l, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var Vl = {
    $$typeof: H,
    Provider: null,
    Consumer: null,
    _currentValue: P,
    _currentValue2: P,
    _threadCount: 0,
  };
  function av(e, t, a, n, l, u, s, d, g) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Fu(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Fu(0)),
      (this.hiddenUpdates = Fu(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = l),
      (this.onCaughtError = u),
      (this.onRecoverableError = s),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = g),
      (this.incompleteTransitions = new Map()));
  }
  function Xm(e, t, a, n, l, u, s, d, g, C, G, w) {
    return (
      (e = new av(e, t, a, s, g, C, G, w, d)),
      (t = 1),
      u === !0 && (t |= 24),
      (u = St(3, null, null, t)),
      (e.current = u),
      (u.stateNode = e),
      (t = Lc()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (u.memoizedState = { element: n, isDehydrated: a, cache: t }),
      Yc(u),
      e
    );
  }
  function Qm(e) {
    return e ? ((e = Nn), e) : Nn;
  }
  function Vm(e, t, a, n, l, u) {
    ((l = Qm(l)),
      n.context === null ? (n.context = l) : (n.pendingContext = l),
      (n = Ca(t)),
      (n.payload = { element: a }),
      (u = u === void 0 ? null : u),
      u !== null && (n.callback = u),
      (a = Oa(e, n, t)),
      a !== null && (ht(a, e, t), Tl(a, e, t)));
  }
  function Zm(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function lo(e, t) {
    (Zm(e, t), (e = e.alternate) && Zm(e, t));
  }
  function Jm(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = $a(e, 67108864);
      (t !== null && ht(t, e, 67108864), lo(e, 67108864));
    }
  }
  function Im(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ct();
      t = Pu(t);
      var a = $a(e, t);
      (a !== null && ht(a, e, t), lo(e, t));
    }
  }
  var bu = !0;
  function nv(e, t, a, n) {
    var l = M.T;
    M.T = null;
    var u = B.p;
    try {
      ((B.p = 2), io(e, t, a, n));
    } finally {
      ((B.p = u), (M.T = l));
    }
  }
  function lv(e, t, a, n) {
    var l = M.T;
    M.T = null;
    var u = B.p;
    try {
      ((B.p = 8), io(e, t, a, n));
    } finally {
      ((B.p = u), (M.T = l));
    }
  }
  function io(e, t, a, n) {
    if (bu) {
      var l = uo(n);
      if (l === null) (Qs(e, t, n, Su, a), Wm(e, n));
      else if (uv(l, e, t, a, n)) n.stopPropagation();
      else if ((Wm(e, n), t & 4 && -1 < iv.indexOf(e))) {
        for (; l !== null; ) {
          var u = yn(l);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var s = Qa(u.pendingLanes);
                  if (s !== 0) {
                    var d = u;
                    for (d.pendingLanes |= 2, d.entangledLanes |= 2; s; ) {
                      var g = 1 << (31 - vt(s));
                      ((d.entanglements[1] |= g), (s &= ~g));
                    }
                    (Qt(u), (Ae & 6) === 0 && ((au = yt() + 500), Yl(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((d = $a(u, 2)), d !== null && ht(d, u, 2), lu(), lo(u, 2));
            }
          if (((u = uo(n)), u === null && Qs(e, t, n, Su, a), u === l)) break;
          l = u;
        }
        l !== null && n.stopPropagation();
      } else Qs(e, t, n, null, a);
    }
  }
  function uo(e) {
    return ((e = sc(e)), co(e));
  }
  var Su = null;
  function co(e) {
    if (((Su = null), (e = gn(e)), e !== null)) {
      var t = m(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (((e = y(t)), e !== null)) return e;
          e = null;
        } else if (a === 31) {
          if (((e = A(t)), e !== null)) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((Su = e), null);
  }
  function $m(e) {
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
        switch (Xg()) {
          case nr:
            return 2;
          case lr:
            return 8;
          case oi:
          case Qg:
            return 32;
          case ir:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var so = !1,
    Ua = null,
    Ha = null,
    ka = null,
    Zl = new Map(),
    Jl = new Map(),
    Ya = [],
    iv =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function Wm(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ua = null;
        break;
      case "dragenter":
      case "dragleave":
        Ha = null;
        break;
      case "mouseover":
      case "mouseout":
        ka = null;
        break;
      case "pointerover":
      case "pointerout":
        Zl.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Jl.delete(t.pointerId);
    }
  }
  function Il(e, t, a, n, l, u) {
    return e === null || e.nativeEvent !== u
      ? ((e = {
          blockedOn: t,
          domEventName: a,
          eventSystemFlags: n,
          nativeEvent: u,
          targetContainers: [l],
        }),
        t !== null && ((t = yn(t)), t !== null && Jm(t)),
        e)
      : ((e.eventSystemFlags |= n),
        (t = e.targetContainers),
        l !== null && t.indexOf(l) === -1 && t.push(l),
        e);
  }
  function uv(e, t, a, n, l) {
    switch (t) {
      case "focusin":
        return ((Ua = Il(Ua, e, t, a, n, l)), !0);
      case "dragenter":
        return ((Ha = Il(Ha, e, t, a, n, l)), !0);
      case "mouseover":
        return ((ka = Il(ka, e, t, a, n, l)), !0);
      case "pointerover":
        var u = l.pointerId;
        return (Zl.set(u, Il(Zl.get(u) || null, e, t, a, n, l)), !0);
      case "gotpointercapture":
        return (
          (u = l.pointerId),
          Jl.set(u, Il(Jl.get(u) || null, e, t, a, n, l)),
          !0
        );
    }
    return !1;
  }
  function Fm(e) {
    var t = gn(e.target);
    if (t !== null) {
      var a = m(t);
      if (a !== null) {
        if (((t = a.tag), t === 13)) {
          if (((t = y(a)), t !== null)) {
            ((e.blockedOn = t),
              fr(e.priority, function () {
                Im(a);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = A(a)), t !== null)) {
            ((e.blockedOn = t),
              fr(e.priority, function () {
                Im(a);
              }));
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Eu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = uo(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var n = new a.constructor(a.type, a);
        ((cc = n), a.target.dispatchEvent(n), (cc = null));
      } else return ((t = yn(a)), t !== null && Jm(t), (e.blockedOn = a), !1);
      t.shift();
    }
    return !0;
  }
  function Pm(e, t, a) {
    Eu(e) && a.delete(t);
  }
  function cv() {
    ((so = !1),
      Ua !== null && Eu(Ua) && (Ua = null),
      Ha !== null && Eu(Ha) && (Ha = null),
      ka !== null && Eu(ka) && (ka = null),
      Zl.forEach(Pm),
      Jl.forEach(Pm));
  }
  function Au(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      so ||
        ((so = !0),
        i.unstable_scheduleCallback(i.unstable_NormalPriority, cv)));
  }
  var _u = null;
  function eh(e) {
    _u !== e &&
      ((_u = e),
      i.unstable_scheduleCallback(i.unstable_NormalPriority, function () {
        _u === e && (_u = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t],
            n = e[t + 1],
            l = e[t + 2];
          if (typeof n != "function") {
            if (co(n || a) === null) continue;
            break;
          }
          var u = yn(a);
          u !== null &&
            (e.splice(t, 3),
            (t -= 3),
            us(u, { pending: !0, data: l, method: a.method, action: n }, n, l));
        }
      }));
  }
  function Wn(e) {
    function t(g) {
      return Au(g, e);
    }
    (Ua !== null && Au(Ua, e),
      Ha !== null && Au(Ha, e),
      ka !== null && Au(ka, e),
      Zl.forEach(t),
      Jl.forEach(t));
    for (var a = 0; a < Ya.length; a++) {
      var n = Ya[a];
      n.blockedOn === e && (n.blockedOn = null);
    }
    for (; 0 < Ya.length && ((a = Ya[0]), a.blockedOn === null); )
      (Fm(a), a.blockedOn === null && Ya.shift());
    if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
      for (n = 0; n < a.length; n += 3) {
        var l = a[n],
          u = a[n + 1],
          s = l[st] || null;
        if (typeof u == "function") s || eh(a);
        else if (s) {
          var d = null;
          if (u && u.hasAttribute("formAction")) {
            if (((l = u), (s = u[st] || null))) d = s.formAction;
            else if (co(l) !== null) continue;
          } else d = s.action;
          (typeof d == "function" ? (a[n + 1] = d) : (a.splice(n, 3), (n -= 3)),
            eh(a));
        }
      }
  }
  function th() {
    function e(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (s) {
              return (l = s);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (l !== null && (l(), (l = null)), n || setTimeout(a, 20));
    }
    function a() {
      if (!n && !navigation.transition) {
        var u = navigation.currentEntry;
        u &&
          u.url != null &&
          navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var n = !1,
        l = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(a, 100),
        function () {
          ((n = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            l !== null && (l(), (l = null)));
        }
      );
    }
  }
  function oo(e) {
    this._internalRoot = e;
  }
  ((Tu.prototype.render = oo.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(o(409));
      var a = t.current,
        n = Ct();
      Vm(a, n, e, t, null, null);
    }),
    (Tu.prototype.unmount = oo.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (Vm(e.current, 2, null, e, null, null), lu(), (t[hn] = null));
        }
      }));
  function Tu(e) {
    this._internalRoot = e;
  }
  Tu.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = rr();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Ya.length && t !== 0 && t < Ya[a].priority; a++);
      (Ya.splice(a, 0, e), a === 0 && Fm(e));
    }
  };
  var ah = c.version;
  if (ah !== "19.2.0") throw Error(o(527, ah, "19.2.0"));
  B.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(o(188))
        : ((e = Object.keys(e).join(",")), Error(o(268, e)));
    return (
      (e = b(t)),
      (e = e !== null ? L(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var sv = {
    bundleType: 0,
    version: "19.2.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: M,
    reconcilerVersion: "19.2.0",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Cu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Cu.isDisabled && Cu.supportsFiber)
      try {
        ((ll = Cu.inject(sv)), (pt = Cu));
      } catch {}
  }
  return (
    (Wl.createRoot = function (e, t) {
      if (!h(e)) throw Error(o(299));
      var a = !1,
        n = "",
        l = od,
        u = rd,
        s = fd;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (n = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (l = t.onUncaughtError),
          t.onCaughtError !== void 0 && (u = t.onCaughtError),
          t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
        (t = Xm(e, 1, !1, null, null, a, n, null, l, u, s, th)),
        (e[hn] = t.current),
        Xs(e),
        new oo(t)
      );
    }),
    (Wl.hydrateRoot = function (e, t, a) {
      if (!h(e)) throw Error(o(299));
      var n = !1,
        l = "",
        u = od,
        s = rd,
        d = fd,
        g = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (n = !0),
          a.identifierPrefix !== void 0 && (l = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (u = a.onUncaughtError),
          a.onCaughtError !== void 0 && (s = a.onCaughtError),
          a.onRecoverableError !== void 0 && (d = a.onRecoverableError),
          a.formState !== void 0 && (g = a.formState)),
        (t = Xm(e, 1, !0, t, a ?? null, n, l, g, u, s, d, th)),
        (t.context = Qm(null)),
        (a = t.current),
        (n = Ct()),
        (n = Pu(n)),
        (l = Ca(n)),
        (l.callback = null),
        Oa(a, l, n),
        (a = n),
        (t.current.lanes = a),
        ul(t, a),
        Qt(t),
        (e[hn] = t.current),
        Xs(e),
        new Tu(t)
      );
    }),
    (Wl.version = "19.2.0"),
    Wl
  );
}
var dh;
function bv() {
  if (dh) return mo.exports;
  dh = 1;
  function i() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (c) {
        console.error(c);
      }
  }
  return (i(), (mo.exports = vv()), mo.exports);
}
var Sv = bv();
const Ev = jh(Sv),
  ei = globalThis.browser?.runtime?.id ? globalThis.browser : globalThis.chrome,
  re = ei;
var mh = Object.prototype.hasOwnProperty;
function To(i, c) {
  var r, o;
  if (i === c) return !0;
  if (i && c && (r = i.constructor) === c.constructor) {
    if (r === Date) return i.getTime() === c.getTime();
    if (r === RegExp) return i.toString() === c.toString();
    if (r === Array) {
      if ((o = i.length) === c.length) for (; o-- && To(i[o], c[o]); );
      return o === -1;
    }
    if (!r || typeof i == "object") {
      o = 0;
      for (r in i)
        if (
          (mh.call(i, r) && ++o && !mh.call(c, r)) ||
          !(r in c) ||
          !To(i[r], c[r])
        )
          return !1;
      return Object.keys(c).length === o;
    }
  }
  return i !== i && c !== c;
}
const Av = new Error("request for lock canceled");
var _v = function (i, c, r, o) {
  function h(m) {
    return m instanceof r
      ? m
      : new r(function (y) {
          y(m);
        });
  }
  return new (r || (r = Promise))(function (m, y) {
    function A(L) {
      try {
        b(o.next(L));
      } catch (U) {
        y(U);
      }
    }
    function _(L) {
      try {
        b(o.throw(L));
      } catch (U) {
        y(U);
      }
    }
    function b(L) {
      L.done ? m(L.value) : h(L.value).then(A, _);
    }
    b((o = o.apply(i, c || [])).next());
  });
};
class Tv {
  constructor(c, r = Av) {
    ((this._value = c),
      (this._cancelError = r),
      (this._queue = []),
      (this._weightedWaiters = []));
  }
  acquire(c = 1, r = 0) {
    if (c <= 0) throw new Error(`invalid weight ${c}: must be positive`);
    return new Promise((o, h) => {
      const m = { resolve: o, reject: h, weight: c, priority: r },
        y = Rh(this._queue, (A) => r <= A.priority);
      y === -1 && c <= this._value
        ? this._dispatchItem(m)
        : this._queue.splice(y + 1, 0, m);
    });
  }
  runExclusive(c) {
    return _v(this, arguments, void 0, function* (r, o = 1, h = 0) {
      const [m, y] = yield this.acquire(o, h);
      try {
        return yield r(m);
      } finally {
        y();
      }
    });
  }
  waitForUnlock(c = 1, r = 0) {
    if (c <= 0) throw new Error(`invalid weight ${c}: must be positive`);
    return this._couldLockImmediately(c, r)
      ? Promise.resolve()
      : new Promise((o) => {
          (this._weightedWaiters[c - 1] || (this._weightedWaiters[c - 1] = []),
            Cv(this._weightedWaiters[c - 1], { resolve: o, priority: r }));
        });
  }
  isLocked() {
    return this._value <= 0;
  }
  getValue() {
    return this._value;
  }
  setValue(c) {
    ((this._value = c), this._dispatchQueue());
  }
  release(c = 1) {
    if (c <= 0) throw new Error(`invalid weight ${c}: must be positive`);
    ((this._value += c), this._dispatchQueue());
  }
  cancel() {
    (this._queue.forEach((c) => c.reject(this._cancelError)),
      (this._queue = []));
  }
  _dispatchQueue() {
    for (
      this._drainUnlockWaiters();
      this._queue.length > 0 && this._queue[0].weight <= this._value;
    )
      (this._dispatchItem(this._queue.shift()), this._drainUnlockWaiters());
  }
  _dispatchItem(c) {
    const r = this._value;
    ((this._value -= c.weight), c.resolve([r, this._newReleaser(c.weight)]));
  }
  _newReleaser(c) {
    let r = !1;
    return () => {
      r || ((r = !0), this.release(c));
    };
  }
  _drainUnlockWaiters() {
    if (this._queue.length === 0)
      for (let c = this._value; c > 0; c--) {
        const r = this._weightedWaiters[c - 1];
        r &&
          (r.forEach((o) => o.resolve()), (this._weightedWaiters[c - 1] = []));
      }
    else {
      const c = this._queue[0].priority;
      for (let r = this._value; r > 0; r--) {
        const o = this._weightedWaiters[r - 1];
        if (!o) continue;
        const h = o.findIndex((m) => m.priority <= c);
        (h === -1 ? o : o.splice(0, h)).forEach((m) => m.resolve());
      }
    }
  }
  _couldLockImmediately(c, r) {
    return (
      (this._queue.length === 0 || this._queue[0].priority < r) &&
      c <= this._value
    );
  }
}
function Cv(i, c) {
  const r = Rh(i, (o) => c.priority <= o.priority);
  i.splice(r + 1, 0, c);
}
function Rh(i, c) {
  for (let r = i.length - 1; r >= 0; r--) if (c(i[r])) return r;
  return -1;
}
var Ov = function (i, c, r, o) {
  function h(m) {
    return m instanceof r
      ? m
      : new r(function (y) {
          y(m);
        });
  }
  return new (r || (r = Promise))(function (m, y) {
    function A(L) {
      try {
        b(o.next(L));
      } catch (U) {
        y(U);
      }
    }
    function _(L) {
      try {
        b(o.throw(L));
      } catch (U) {
        y(U);
      }
    }
    function b(L) {
      L.done ? m(L.value) : h(L.value).then(A, _);
    }
    b((o = o.apply(i, c || [])).next());
  });
};
class Nv {
  constructor(c) {
    this._semaphore = new Tv(1, c);
  }
  acquire() {
    return Ov(this, arguments, void 0, function* (c = 0) {
      const [, r] = yield this._semaphore.acquire(1, c);
      return r;
    });
  }
  runExclusive(c, r = 0) {
    return this._semaphore.runExclusive(() => c(), 1, r);
  }
  isLocked() {
    return this._semaphore.isLocked();
  }
  waitForUnlock(c = 0) {
    return this._semaphore.waitForUnlock(1, c);
  }
  release() {
    this._semaphore.isLocked() && this._semaphore.release();
  }
  cancel() {
    return this._semaphore.cancel();
  }
}
const ga = Mv();
function Mv() {
  const i = {
      local: Ou("local"),
      session: Ou("session"),
      sync: Ou("sync"),
      managed: Ou("managed"),
    },
    c = (z) => {
      const k = i[z];
      if (k == null) {
        const R = Object.keys(i).join(", ");
        throw Error(`Invalid area "${z}". Options: ${R}`);
      }
      return k;
    },
    r = (z) => {
      const k = z.indexOf(":"),
        R = z.substring(0, k),
        Y = z.substring(k + 1);
      if (Y == null)
        throw Error(
          `Storage key should be in the form of "area:key", but received "${z}"`,
        );
      return { driverArea: R, driverKey: Y, driver: c(R) };
    },
    o = (z) => z + "$",
    h = (z, k) => {
      const R = { ...z };
      return (
        Object.entries(k).forEach(([Y, H]) => {
          H == null ? delete R[Y] : (R[Y] = H);
        }),
        R
      );
    },
    m = (z, k) => z ?? k ?? null,
    y = (z) => (typeof z == "object" && !Array.isArray(z) ? z : {}),
    A = async (z, k, R) => {
      const Y = await z.getItem(k);
      return m(Y, R?.fallback ?? R?.defaultValue);
    },
    _ = async (z, k) => {
      const R = o(k),
        Y = await z.getItem(R);
      return y(Y);
    },
    b = async (z, k, R) => {
      await z.setItem(k, R ?? null);
    },
    L = async (z, k, R) => {
      const Y = o(k),
        H = y(await z.getItem(Y));
      await z.setItem(Y, h(H, R));
    },
    U = async (z, k, R) => {
      if ((await z.removeItem(k), R?.removeMeta)) {
        const Y = o(k);
        await z.removeItem(Y);
      }
    },
    q = async (z, k, R) => {
      const Y = o(k);
      if (R == null) await z.removeItem(Y);
      else {
        const H = y(await z.getItem(Y));
        ([R].flat().forEach((J) => delete H[J]), await z.setItem(Y, H));
      }
    },
    V = (z, k, R) => z.watch(k, R);
  return {
    getItem: async (z, k) => {
      const { driver: R, driverKey: Y } = r(z);
      return await A(R, Y, k);
    },
    getItems: async (z) => {
      const k = new Map(),
        R = new Map(),
        Y = [];
      z.forEach((J) => {
        let fe, W;
        (typeof J == "string"
          ? (fe = J)
          : "getValue" in J
            ? ((fe = J.key), (W = { fallback: J.fallback }))
            : ((fe = J.key), (W = J.options)),
          Y.push(fe));
        const { driverArea: ae, driverKey: ue } = r(fe),
          je = k.get(ae) ?? [];
        (k.set(ae, je.concat(ue)), R.set(fe, W));
      });
      const H = new Map();
      return (
        await Promise.all(
          Array.from(k.entries()).map(async ([J, fe]) => {
            (await i[J].getItems(fe)).forEach((ae) => {
              const ue = `${J}:${ae.key}`,
                je = R.get(ue),
                Ue = m(ae.value, je?.fallback ?? je?.defaultValue);
              H.set(ue, Ue);
            });
          }),
        ),
        Y.map((J) => ({ key: J, value: H.get(J) }))
      );
    },
    getMeta: async (z) => {
      const { driver: k, driverKey: R } = r(z);
      return await _(k, R);
    },
    getMetas: async (z) => {
      const k = z.map((H) => {
          const J = typeof H == "string" ? H : H.key,
            { driverArea: fe, driverKey: W } = r(J);
          return { key: J, driverArea: fe, driverKey: W, driverMetaKey: o(W) };
        }),
        R = k.reduce(
          (H, J) => ((H[J.driverArea] ??= []), H[J.driverArea].push(J), H),
          {},
        ),
        Y = {};
      return (
        await Promise.all(
          Object.entries(R).map(async ([H, J]) => {
            const fe = await ei.storage[H].get(J.map((W) => W.driverMetaKey));
            J.forEach((W) => {
              Y[W.key] = fe[W.driverMetaKey] ?? {};
            });
          }),
        ),
        k.map((H) => ({ key: H.key, meta: Y[H.key] }))
      );
    },
    setItem: async (z, k) => {
      const { driver: R, driverKey: Y } = r(z);
      await b(R, Y, k);
    },
    setItems: async (z) => {
      const k = {};
      (z.forEach((R) => {
        const { driverArea: Y, driverKey: H } = r(
          "key" in R ? R.key : R.item.key,
        );
        ((k[Y] ??= []), k[Y].push({ key: H, value: R.value }));
      }),
        await Promise.all(
          Object.entries(k).map(async ([R, Y]) => {
            await c(R).setItems(Y);
          }),
        ));
    },
    setMeta: async (z, k) => {
      const { driver: R, driverKey: Y } = r(z);
      await L(R, Y, k);
    },
    setMetas: async (z) => {
      const k = {};
      (z.forEach((R) => {
        const { driverArea: Y, driverKey: H } = r(
          "key" in R ? R.key : R.item.key,
        );
        ((k[Y] ??= []), k[Y].push({ key: H, properties: R.meta }));
      }),
        await Promise.all(
          Object.entries(k).map(async ([R, Y]) => {
            const H = c(R),
              J = Y.map(({ key: ue }) => o(ue)),
              fe = await H.getItems(J),
              W = Object.fromEntries(
                fe.map(({ key: ue, value: je }) => [ue, y(je)]),
              ),
              ae = Y.map(({ key: ue, properties: je }) => {
                const Ue = o(ue);
                return { key: Ue, value: h(W[Ue] ?? {}, je) };
              });
            await H.setItems(ae);
          }),
        ));
    },
    removeItem: async (z, k) => {
      const { driver: R, driverKey: Y } = r(z);
      await U(R, Y, k);
    },
    removeItems: async (z) => {
      const k = {};
      (z.forEach((R) => {
        let Y, H;
        typeof R == "string"
          ? (Y = R)
          : "getValue" in R
            ? (Y = R.key)
            : "item" in R
              ? ((Y = R.item.key), (H = R.options))
              : ((Y = R.key), (H = R.options));
        const { driverArea: J, driverKey: fe } = r(Y);
        ((k[J] ??= []), k[J].push(fe), H?.removeMeta && k[J].push(o(fe)));
      }),
        await Promise.all(
          Object.entries(k).map(async ([R, Y]) => {
            await c(R).removeItems(Y);
          }),
        ));
    },
    clear: async (z) => {
      await c(z).clear();
    },
    removeMeta: async (z, k) => {
      const { driver: R, driverKey: Y } = r(z);
      await q(R, Y, k);
    },
    snapshot: async (z, k) => {
      const Y = await c(z).snapshot();
      return (
        k?.excludeKeys?.forEach((H) => {
          (delete Y[H], delete Y[o(H)]);
        }),
        Y
      );
    },
    restoreSnapshot: async (z, k) => {
      await c(z).restoreSnapshot(k);
    },
    watch: (z, k) => {
      const { driver: R, driverKey: Y } = r(z);
      return V(R, Y, k);
    },
    unwatch() {
      Object.values(i).forEach((z) => {
        z.unwatch();
      });
    },
    defineItem: (z, k) => {
      const { driver: R, driverKey: Y } = r(z),
        {
          version: H = 1,
          migrations: J = {},
          onMigrationComplete: fe,
          debug: W = !1,
        } = k ?? {};
      if (H < 1)
        throw Error(
          "Storage item version cannot be less than 1. Initial versions should be set to 1, not 0.",
        );
      const ae = async () => {
          const X = o(Y),
            [{ value: be }, { value: He }] = await R.getItems([Y, X]);
          if (be == null) return;
          const Ke = He?.v ?? 1;
          if (Ke > H)
            throw Error(
              `Version downgrade detected (v${Ke} -> v${H}) for "${z}"`,
            );
          if (Ke === H) return;
          W === !0 &&
            console.debug(
              `[@wxt-dev/storage] Running storage migration for ${z}: v${Ke} -> v${H}`,
            );
          const M = Array.from({ length: H - Ke }, (P, le) => Ke + le + 1);
          let B = be;
          for (const P of M)
            try {
              ((B = (await J?.[P]?.(B)) ?? B),
                W === !0 &&
                  console.debug(
                    `[@wxt-dev/storage] Storage migration processed for version: v${P}`,
                  ));
            } catch (le) {
              throw new Gv(z, P, { cause: le });
            }
          (await R.setItems([
            { key: Y, value: B },
            { key: X, value: { ...He, v: H } },
          ]),
            W === !0 &&
              console.debug(
                `[@wxt-dev/storage] Storage migration completed for ${z} v${H}`,
                { migratedValue: B },
              ),
            fe?.(B, H));
        },
        ue =
          k?.migrations == null
            ? Promise.resolve()
            : ae().catch((X) => {
                console.error(
                  `[@wxt-dev/storage] Migration failed for ${z}`,
                  X,
                );
              }),
        je = new Nv(),
        Ue = () => k?.fallback ?? k?.defaultValue ?? null,
        $e = () =>
          je.runExclusive(async () => {
            const X = await R.getItem(Y);
            if (X != null || k?.init == null) return X;
            const be = await k.init();
            return (await R.setItem(Y, be), be);
          });
      return (
        ue.then($e),
        {
          key: z,
          get defaultValue() {
            return Ue();
          },
          get fallback() {
            return Ue();
          },
          getValue: async () => (
            await ue,
            k?.init ? await $e() : await A(R, Y, k)
          ),
          getMeta: async () => (await ue, await _(R, Y)),
          setValue: async (X) => (await ue, await b(R, Y, X)),
          setMeta: async (X) => (await ue, await L(R, Y, X)),
          removeValue: async (X) => (await ue, await U(R, Y, X)),
          removeMeta: async (X) => (await ue, await q(R, Y, X)),
          watch: (X) => V(R, Y, (be, He) => X(be ?? Ue(), He ?? Ue())),
          migrate: ae,
        }
      );
    },
  };
}
function Ou(i) {
  const c = () => {
      if (ei.runtime == null)
        throw Error(
          [
            "'wxt/storage' must be loaded in a web extension environment",
            `
 - If thrown during a build, see https://github.com/wxt-dev/wxt/issues/371`,
            ` - If thrown during tests, mock 'wxt/browser' correctly. See https://wxt.dev/guide/go-further/testing.html
`,
          ].join(`
`),
        );
      if (ei.storage == null)
        throw Error(
          "You must add the 'storage' permission to your manifest to use 'wxt/storage'",
        );
      const o = ei.storage[i];
      if (o == null) throw Error(`"browser.storage.${i}" is undefined`);
      return o;
    },
    r = new Set();
  return {
    getItem: async (o) => (await c().get(o))[o],
    getItems: async (o) => {
      const h = await c().get(o);
      return o.map((m) => ({ key: m, value: h[m] ?? null }));
    },
    setItem: async (o, h) => {
      h == null ? await c().remove(o) : await c().set({ [o]: h });
    },
    setItems: async (o) => {
      const h = o.reduce((m, { key: y, value: A }) => ((m[y] = A), m), {});
      await c().set(h);
    },
    removeItem: async (o) => {
      await c().remove(o);
    },
    removeItems: async (o) => {
      await c().remove(o);
    },
    clear: async () => {
      await c().clear();
    },
    snapshot: async () => await c().get(),
    restoreSnapshot: async (o) => {
      await c().set(o);
    },
    watch(o, h) {
      const m = (y) => {
        const A = y[o];
        A != null &&
          (To(A.newValue, A.oldValue) ||
            h(A.newValue ?? null, A.oldValue ?? null));
      };
      return (
        c().onChanged.addListener(m),
        r.add(m),
        () => {
          (c().onChanged.removeListener(m), r.delete(m));
        }
      );
    },
    unwatch() {
      (r.forEach((o) => {
        c().onChanged.removeListener(o);
      }),
        r.clear());
    },
  };
}
class Gv extends Error {
  constructor(c, r, o) {
    (super(`v${r} migration failed for "${c}"`, o),
      (this.key = c),
      (this.version = r));
  }
}
var dn = ((i) => (
  (i.LOCAL = "local"),
  (i.SESSION = "session"),
  (i.SYNC = "sync"),
  (i.MANAGED = "managed"),
  i
))(dn || {});
function ge(i, c, r = dn.LOCAL) {
  const o = `${r}:${i}`,
    [h, m] = te.useState(c),
    y = te.useRef(h),
    A = te.useRef(c),
    _ = te.useRef(0),
    b = te.useRef([]);
  te.useEffect(() => {
    const U = (F) => {
        ((y.current = F), m(F));
      },
      q = ++_.current,
      V = ga.watch(o, (F) => {
        const z = b.current.indexOf(JSON.stringify(F ?? null));
        if (z !== -1) {
          b.current = b.current.slice(z + 1);
          return;
        }
        ((b.current = []), (_.current += 1), U(F ?? A.current));
      });
    return (
      ga.getItem(o).then(
        (F) => {
          _.current === q && U(F ?? A.current);
        },
        (F) => console.error(`Reading ${o} failed:`, F),
      ),
      V
    );
  }, [o]);
  const L = te.useCallback(
    (U) => {
      const q = typeof U == "function" ? U(y.current) : U;
      ((_.current += 1),
        (b.current = [...b.current, JSON.stringify(q ?? null)]),
        (y.current = q),
        m(q),
        ga.setItem(o, q).catch((V) => console.error(`Saving ${o} failed:`, V)));
    },
    [o],
  );
  return [h, L];
}
function K(i, c = dn.LOCAL) {
  const r = `${c}:${i}`,
    [o, h] = te.useState(null);
  return (
    te.useEffect(() => {
      let m = !1,
        y = !0;
      const A = ga.watch(r, (_) => {
        ((m = !0), h(_ ?? null));
      });
      return (
        ga.getItem(r).then(
          (_) => {
            y && !m && h(_ ?? null);
          },
          (_) => console.error(`Reading ${r} failed:`, _),
        ),
        () => {
          ((y = !1), A());
        }
      );
    }, [r]),
    o
  );
}
async function gt(i, c = dn.LOCAL) {
  const r = `${c}:${i}`;
  return await ga.getItem(r);
}
async function Ut(i, c, r = dn.LOCAL) {
  const o = `${r}:${i}`;
  await ga.setItem(o, c);
}
async function Bo(i, c = dn.LOCAL) {
  const r = Object.entries(i).map(([o, h]) => ({ key: `${c}:${o}`, value: h }));
  await ga.setItems(r);
}
async function li(i, c = dn.LOCAL) {
  const r = i.map((h) => `${c}:${h}`);
  return (await ga.getItems(r)).reduce((h, m) => {
    const y = m.key.split(":")[1];
    return ((h[y] = m.value), h);
  }, {});
}
function Dv(i) {
  return i.action ?? i.browserAction;
}
function jv() {
  const i = Dv(re);
  return (
    i ||
      console.warn(
        "[badge] no action/browserAction namespace available; skipping badge update",
      ),
    i
  );
}
async function Rv(i) {
  await jv()?.setBadgeText({ text: i });
}
function Co(i) {
  if (!i) return null;
  const c = new Date(i);
  return Number.isFinite(c.getTime()) && c.getTime() > 0 ? c : null;
}
function wv(i, c) {
  const r = Co(i.endDate);
  return r !== null && r.getTime() <= c.getTime();
}
function wh(i, c = new Date()) {
  return i.filter((r) => !wv(r, c));
}
var D = ((i) => (
  (i.Steam = "Steam"),
  (i.Epic = "Epic Games"),
  (i.Fab = "Fab"),
  (i.GOG = "GOG"),
  (i.IndieGala = "IndieGala"),
  (i.PrimeGaming = "Prime Gaming"),
  i
))(D || {});
const Nu = new Map();
function Ko(i, c) {
  const o = (Nu.get(i) ?? Promise.resolve()).then(async () => {
      const m = await gt(i),
        y = await c(m);
      return (y !== m && (await Ut(i, y)), y);
    }),
    h = o.catch(() => {});
  return (
    Nu.set(i, h),
    h.then(() => {
      Nu.get(i) === h && Nu.delete(i);
    }),
    o
  );
}
function zh(i) {
  return i.replace(/\s+/g, " ").trim().toLowerCase();
}
function Vt(i) {
  return new Set(i.map(zh));
}
function po(i) {
  return i.map(zh);
}
(Vt([
  "Get",
  "اقتناء",
  "Holen",
  "Obtener",
  "Obtenir",
  "Ottieni",
  "入手",
  "받기",
  "Zdobądź",
  "Obter",
  "Получить",
  "ดาวน์โหลด",
  "Al",
  "获取",
  "獲取",
  "取得",
]),
  Vt([
    "In Library",
    "في المكتبة",
    "In der Bibliothek",
    "In Bibliothek",
    "En la biblioteca",
    "En biblioteca",
    "Dans la bibliothèque",
    "Nella libreria",
    "ライブラリに所有",
    "라이브러리에 있음",
    "W bibliotece",
    "Na Biblioteca",
    "В библиотеке",
    "ในไลบรารี",
    "Kütüphanede",
    "已在库中",
    "在收藏庫中",
  ]),
  Vt([
    "Loading",
    "جارٍ التحميل",
    "Wird geladen",
    "Cargando",
    "Chargement",
    "Caricamento in corso",
    "ロード中",
    "불러오는 중",
    "Ładowanie",
    "Carregando",
    "Загрузка",
    "กำลังโหลด",
    "Yükleniyor",
    "正在载入",
    "正在載入",
  ]),
  Vt([
    "Buy Now",
    "اشترِ الآن",
    "Jetzt kaufen",
    "Comprar ahora",
    "Cómpralo ya",
    "Acheter",
    "Compra ora",
    "今すぐ購入",
    "지금 구매",
    "Kup teraz",
    "Compre agora",
    "Купить сейчас",
    "ซื้อเลยตอนนี้",
    "Hemen Kap",
    "立即购买",
    "立即購買",
  ]),
  po([
    "not supported",
    "not compatible",
    "الجهاز غير مدعوم",
    "هذا المنتج غير متوافق مع جهازك الحالي",
    "Gerät wird nicht unterstützt",
    "Dieses Produkt ist mit deinem aktuellen Gerät nicht kompatibel",
    "Dispositivo no compatible",
    "Este producto no es compatible con tu dispositivo actual",
    "Appareil non compatible",
    "Ce produit n'est pas compatible avec votre appareil",
    "Dispositivo non supportato",
    "Questo prodotto non è compatibile col dispositivo che stai utilizzando",
    "デバイスはサポートされていません",
    "この製品はご利用のデバイスに対応していません",
    "지원되지 않는 기기",
    "이 제품은 해당 기기와 호환되지 않습니다",
    "Urządzenie nie jest obsługiwane",
    "Ten produkt nie jest kompatybilny z używanym przez Ciebie urządzeniem",
    "Dispositivo incompatível",
    "Este produto não é compatível com seu dispositivo atual",
    "Устройство не поддерживается",
    "Этот продукт несовместим с вашим текущим устройством",
    "อุปกรณ์ไม่รองรับ",
    "อุปกรณ์ปัจจุบันของคุณไม่รองรับผลิตภัณฑ์นี้",
    "Cihaz desteklenmiyor",
    "Bu ürün mevcut cihazınla uyumlu değil",
    "设备不受支持",
    "此产品与您当前的设备不兼容",
    "裝置不支援",
    "此產品與你目前的裝置不相容",
  ]),
  Vt([
    "Continue",
    "متابعة",
    "Weiter",
    "Continuar",
    "Continuer",
    "Continua",
    "続ける",
    "계속",
    "Kontynuuj",
    "Продолжить",
    "ดำเนินการต่อ",
    "Devam Et",
    "继续",
    "繼續",
  ]),
  Vt([
    "Add to Library",
    "أضف إلى المكتبة",
    "Zur Bibliothek hinzufügen",
    "Añadir a la biblioteca",
    "Agregar a la biblioteca",
    "Ajouter à la bibliothèque",
    "Aggiungi alla libreria",
    "ライブラリに追加",
    "라이브러리에 추가",
    "Dodaj do biblioteki",
    "Adicionar à Biblioteca",
    "Добавить в библиотеку",
    "เพิ่มไปยังไลบรารี",
    "Kütüphaneye Ekle",
    "添加到库",
    "新增至收藏庫",
    "加入資料庫",
  ]),
  Vt([
    "place order",
    "place your order",
    "complete order",
    "pay now",
    "purchase",
    "complete purchase",
    "confirm purchase",
  ]),
  Vt(["i accept"]),
  Vt(["total", "order total", "total:", "order total:"]),
  po([
    "thanks for your order",
    "it's all yours",
    "it’s all yours",
    "has been added to your library",
  ]),
  po([
    "unavailable in your platform or region",
    "unavailable in your region",
    "هذا المحتوى غير متوفر حاليًا لمنصتك أو في منطقتك",
    "Dieser Inhalt ist für deine Plattform oder in deiner Region derzeit nicht verfügbar",
    "Este contenido no se encuentra actualmente disponible en tu plataforma o región",
    "Este contenido no está disponible actualmente en tu plataforma o región",
    "Ce contenu est actuellement indisponible sur votre plateforme ou dans votre région",
    "Questo contenuto non è attualmente disponibile sulla tua piattaforma o nella tua regione",
    "このコンテンツはお客様のプラットフォームまたは地域では現在ご利用になれません",
    "본 게임의 대한민국 출시 절차를 확인 또는 준비 중입니다",
    "Produkt jest obecnie niedostępny na Twojej platformie lub w Twoim regionie",
    "Este conteúdo está indisponível no momento em sua plataforma ou região",
    "Этот контент в настоящее время недоступен на вашей платформе или в вашем регионе",
    "ขณะนี้เนื้อหานี้ไม่พร้อมให้บริการบนแพลตฟอร์มหรือในภูมิภาคของคุณ",
    "Bu içerik şu anda platformunda veya bölgende mevcut değil",
    "当前在您所在平台或地区不可用",
    "此內容目前並未在你所使用的平台或你所在的地區中開放",
  ]),
  Vt([
    "This content is currently unavailable.",
    "هذا المحتوى غير متوفر حاليًا.",
    "Dieser Inhalt ist derzeit nicht verfügbar.",
    "Este contenido no se encuentra actualmente disponible.",
    "Este contenido no está disponible en este momento.",
    "Ce contenu est actuellement indisponible.",
    "Questo contenuto non è attualmente disponibile.",
    "このコンテンツは現在ご利用になれません。",
    "이 콘텐츠는 현재 이용할 수 없습니다.",
    "Zawartość jest obecnie niedostępna.",
    "Este conteúdo está indisponível no momento.",
    "Этот контент в настоящее время недоступен.",
    "เนื้อหานี้ไม่พร้อมใช้งานในขณะนี้",
    "Bu içerik şu anda mevcut değil.",
    "此内容当前不可用。",
    "此內容目前無法使用。",
  ]));
function xh(i) {
  return typeof i == "number"
    ? i
    : Array.isArray(i)
      ? i.reduce((c, r) => c + (typeof r == "number" ? r : 0), 0)
      : 0;
}
const hh = {
  [D.Epic]: "epicHealth",
  [D.Steam]: "steamHealth",
  [D.Fab]: "fabHealth",
  [D.GOG]: "gogHealth",
  [D.IndieGala]: "indieGalaHealth",
  [D.PrimeGaming]: "primeGamingHealth",
};
function zu(i, c = "check") {
  return c === "check" ? hh[i] : hh[i].replace(/Health$/, "ClaimHealth");
}
const zv = 1200 * 60 * 1e3,
  xv = 7200 * 1e3,
  Lv = 7200 * 1e3;
function qo(i) {
  const c = i?.lastError;
  if (!c) return null;
  const r = i?.lastOkAt;
  return r && r >= c.at ? null : c;
}
function Oo(i) {
  const c = qo(i);
  return !c || Lh(c, i) || kv(c, i?.lastOkAt ?? null) ? null : c;
}
function Lh(i, c) {
  const r = c?.dismissedAt;
  return !!r && !Number.isNaN(Date.parse(r)) && i.at <= r;
}
function Uv(i) {
  const c = qo(i);
  return c && Lh(c, i) ? c : null;
}
function Hv(i) {
  return i.problem === "network"
    ? "network"
    : i.problem !== "changed"
      ? null
      : i.detailKey === "healthEpicGetButtonMissing"
        ? "missingButton"
        : !i.detailKey && i.since
          ? "oddAnswer"
          : null;
}
function kv(i, c) {
  const r = Hv(i);
  if (r === null || (r !== "missingButton" && !c)) return !1;
  const o = Date.parse(i.at) - Date.parse(i.since ?? i.at);
  return r === "network" ? o < zv : o >= 0 && o < (r === "oddAnswer" ? Lv : xv);
}
const Xo = [
  "luna.amazon.fr",
  "luna.amazon.de",
  "luna.amazon.co.uk",
  "luna.amazon.it",
  "luna.amazon.es",
  "luna.amazon.ca",
  "luna.amazon.nl",
  "luna.amazon.com.be",
  "luna.amazon.pl",
  "luna.amazon.se",
];
function Uh(i) {
  return typeof i == "string" && Xo.includes(i);
}
const Yv = Xo.reduce((i, c) => ({ ...i, [c]: [`https://${c}/*`] }), {}),
  rn = {
    gog: ["https://www.gog.com/*"],
    indieGala: [
      "https://freebies.indiegala.com/*",
      "https://www.indiegala.com/*",
    ],
    primeGaming: ["https://gaming.amazon.com/*", "https://luna.amazon.com/*"],
    microsoft: [
      "https://account.microsoft.com/*",
      "https://www.microsoft.com/store/purchase/buynowui/*",
    ],
    legacyGames: [
      "https://legacygames.com/*",
      "https://promo.legacygames.com/*",
    ],
    epicStore: ["https://store.epicgames.com/*"],
    epicMobile: ["https://egs-platform-service.store.epicgames.com/*"],
    steamApi: ["https://api.steampowered.com/*"],
    fab: ["https://www.fab.com/*"],
    itchIo: ["https://itch.io/*", "https://*.itch.io/*"],
    gamerPower: ["https://gamerpower.com/*", "https://www.gamerpower.com/*"],
    indieGameBundles: [
      "https://indiegamebundles.com/*",
      "https://www.indiegamebundles.com/*",
    ],
    kenney: ["https://kenney.nl/*", "https://www.kenney.nl/*"],
    polyHavenApi: ["https://api.polyhaven.com/*"],
    ...Yv,
  };
[...new Set(Object.values(rn).flat())];
const Bv = ["epicStore"];
new Set(Bv.flatMap((i) => rn[i]));
const Yu = {
  gogCheck: ["gog"],
  indieGalaCheck: ["indieGala"],
  indieGalaWheelCheck: ["indieGala"],
  primeGamingCheck: ["primeGaming"],
  primeGamingClaimEpic: ["primeGaming"],
  primeGamingClaimAmazonGames: ["primeGaming"],
  primeGamingClaimGog: ["primeGaming", "gog"],
  primeGamingClaimWindows: ["primeGaming", "microsoft"],
  primeGamingClaimLegacy: ["primeGaming", "legacyGames"],
  epicSalesCheck: ["epicStore"],
  epicAndroidCheck: ["epicMobile"],
  epicIosCheck: ["epicMobile"],
  fabCheck: ["fab"],
  itchIoDiscovery: ["itchIo"],
  itchIoDiscoveryEnabled: ["itchIo"],
  gamerPowerDiscovery: ["gamerPower"],
  gamerPowerDiscoveryEnabled: ["gamerPower"],
  indieGameBundlesDiscovery: ["indieGameBundles"],
  indieGameBundlesDiscoveryEnabled: ["indieGameBundles"],
  kenneyAssetsDiscovery: ["kenney"],
  kenneyAssetsDiscoveryEnabled: ["kenney"],
  polyHavenDiscovery: ["polyHavenApi"],
  polyHavenDiscoveryEnabled: ["polyHavenApi"],
  skipAiDisclosed: ["steamApi"],
};
function mn(i, c) {
  return Yu[i].every((r) => c.has(r));
}
function Kv(i) {
  return [...new Set(i.flatMap((c) => rn[c]))];
}
function Hh(i) {
  return kh(i).map((c) => c.replace(/^[a-z]+:\/\//, "").split("/")[0]);
}
const qv = [
  ...new Set(
    Object.values(Yu)
      .filter((i) => i.includes("primeGaming"))
      .flat(),
  ),
];
function kh(i) {
  const c = Yu[i];
  return Kv(c.includes("primeGaming") ? qv : c);
}
async function Yh(i) {
  const c = Object.keys(rn),
    r = await Promise.all(c.map((o) => i.contains({ origins: [...rn[o]] })));
  return new Set(c.filter((o, h) => r[h]));
}
const Xv = "pendingAccessRequest",
  Qv = { indieGalaCheck: ["indieGalaWheelCheck"] };
function Vv(i, c, r, o, h, m = new Set()) {
  if (!c) return (r(!1), Promise.resolve("off"));
  if (m === null) return Promise.resolve("notReady");
  if (mn(i, m)) return (r(!0), Promise.resolve("granted"));
  let y;
  try {
    y = o.request({ origins: kh(i) });
  } catch (A) {
    y = Promise.reject(A);
  }
  return (
    h({ toggle: i, requestedAt: new Date().toISOString() }),
    y.then(
      (A) => (A && r(!0), h(null), A ? "granted" : "denied"),
      (A) => (
        console.error(`Requesting host access for ${i} failed:`, A),
        h(null),
        "failed"
      ),
    )
  );
}
(D.Epic + "",
  D.Steam + "",
  D.GOG + "",
  D.IndieGala + "",
  D.PrimeGaming + "",
  [...Xo]);
function Zv(i) {
  if (typeof i != "string") return !1;
  try {
    return new URL(i).protocol === "https:";
  } catch {
    return !1;
  }
}
const Qo = "pendingRedemptions";
function ti(i) {
  return i.code || i.redeemUrl;
}
const Jv = 2e3;
async function Iv(i, c = Jv) {
  let r;
  const o = new Promise((h, m) => {
    r = setTimeout(
      () => m(new Error(`clipboard write timed out after ${c}ms`)),
      c,
    );
  });
  try {
    return (await Promise.race([navigator.clipboard.writeText(i), o]), !0);
  } catch (h) {
    return (console.warn("[clipboard] copy failed:", h), !1);
  } finally {
    clearTimeout(r);
  }
}
function $v(i, c) {
  return [...i.filter((r) => ti(r) !== ti(c)), c];
}
function Wv(i, c) {
  return !c || !i.some((r) => ti(r) === c) ? i : i.filter((r) => ti(r) !== c);
}
async function Fv(i) {
  try {
    return (await Ko(Qo, (c) => $v(c ?? [], i)), !0);
  } catch (c) {
    return (
      console.error(
        "[pendingRedemptions] failed to persist a pending redemption:",
        c,
      ),
      !1
    );
  }
}
async function Pv(i) {
  try {
    return (await Ko(Qo, (c) => c && Wv(c, i)), !0);
  } catch (c) {
    return (
      console.error(
        "[pendingRedemptions] failed to remove a pending redemption:",
        c,
      ),
      !1
    );
  }
}
async function e0(i) {
  try {
    if (
      (await re.runtime.sendMessage({
        target: "background",
        action: "pendingRedemption",
        data: i,
      })) === !0
    )
      return;
  } catch (c) {
    console.warn("[pendingRedemptions] the background didn't answer:", c);
  }
  "add" in i ? await Fv(i.add) : await Pv(i.remove);
}
async function t0(i) {
  i && (await e0({ remove: i }));
}
const a0 = "badgeSeenCounter";
async function n0() {
  (await Ut(a0, xh(await gt("counter"))), await Rv(""));
}
function l0() {
  return !1;
}
(D.Epic + "", [...rn.epicStore], D.Steam + "");
function S(i, c) {
  return re.i18n.getMessage(i, c);
}
function ii() {
  return S("catalogLocale").replace(/_/g, "-");
}
function i0(i) {
  i.documentElement.lang = ii();
}
const u0 = new Set([
  "ar",
  "arc",
  "ckb",
  "dv",
  "fa",
  "he",
  "ks",
  "ku",
  "ps",
  "sd",
  "ug",
  "ur",
  "yi",
]);
function c0(i) {
  return u0.has(No(i));
}
function s0(i) {
  i.documentElement.dir = c0(ii()) ? "rtl" : "ltr";
}
const No = (i) => i.split(/[-_]/)[0].toLowerCase();
function Jt() {
  const i = ii(),
    c = re.i18n.getUILanguage();
  return No(c) === No(i) ? c.replace("_", "-") : i;
}
function ui(i, c, r = [String(c)]) {
  const o = new Intl.PluralRules(ii()).select(c);
  if (o === "one") return S(`${i}_one`, r);
  if (o !== "other") {
    const h = S(`${i}_${o}`, r);
    if (h) return h;
  }
  return S(`${i}_other`, r);
}
const xu = "";
function Bh(i) {
  const c = i.indexOf(xu);
  return c === -1 ? [i, ""] : [i.slice(0, c), i.slice(c + xu.length)];
}
const o0 = "claimProgress";
function r0(i) {
  if (typeof i != "object" || i === null) return null;
  const { current: c, total: r } = i;
  return typeof c != "number" ||
    typeof r != "number" ||
    !Number.isInteger(c) ||
    !Number.isInteger(r) ||
    r < 2 ||
    c < 1 ||
    c > r
    ? null
    : { current: c, total: r };
}
const f0 = "epicNextClaimAt";
function d0(i, c) {
  return typeof i == "number" && Number.isFinite(i) && i > c ? i : null;
}
const Vo = [
  { threshold: 90, labelKey: "steamRatingVeryPositive" },
  { threshold: 80, labelKey: "steamRatingVeryPositive" },
  { threshold: 70, labelKey: "steamRatingMostlyPositive" },
  { threshold: 60, labelKey: "steamRatingMixed" },
  { threshold: 50, labelKey: "steamRatingMixed" },
  { threshold: 40, labelKey: "steamRatingMixed" },
  { threshold: 20, labelKey: "steamRatingMostlyNegative" },
];
function m0(i) {
  if (i === null) return "";
  const c = Vo.find((r) => r.threshold === i);
  return c ? S(c.labelKey) : "";
}
function h0(i) {
  return i !== null && !Vo.some((c) => c.threshold === i);
}
function g0(i, c) {
  return c === null ? !0 : i === null ? !1 : i >= c;
}
const Zt = "skipAiDisclosed",
  Fn = "skipMature",
  fn = "skipTags",
  Pn = "steamMinPositivePercent",
  y0 = [Zt, Fn, fn, Pn],
  Bu = [
    { key: "horror", steamTagId: 1667, labelKey: "skipTagHorror" },
    { key: "anime", steamTagId: 4085, labelKey: "skipTagAnime" },
    { key: "visualNovel", steamTagId: 3799, labelKey: "skipTagVisualNovel" },
    { key: "datingSim", steamTagId: 9551, labelKey: "skipTagDatingSim" },
    { key: "earlyAccess", steamTagId: 493, labelKey: "skipTagEarlyAccess" },
    { key: "casual", steamTagId: 597, labelKey: "skipTagCasual" },
    { key: "puzzle", steamTagId: 1664, labelKey: "skipTagPuzzle" },
    { key: "simulation", steamTagId: 599, labelKey: "skipTagSimulation" },
    { key: "strategy", steamTagId: 9, labelKey: "skipTagStrategy" },
    { key: "sports", steamTagId: 701, labelKey: "skipTagSports" },
    { key: "racing", steamTagId: 699, labelKey: "skipTagRacing" },
    { key: "shooter", steamTagId: 1774, labelKey: "skipTagShooter" },
    { key: "survival", steamTagId: 1662, labelKey: "skipTagSurvival" },
    { key: "mmo", steamTagId: 128, labelKey: "skipTagMmo" },
  ],
  p0 = new Set([1, 2, 3, 4, 5]);
function v0(i) {
  return Bu.some((c) => c.key === i);
}
function Ku(i, c) {
  const r = Array.isArray(i[fn]) ? i[fn].filter(v0) : [],
    o = i[Pn];
  return {
    aiDisclosed: i[Zt] === !0 && c,
    mature: i[Fn] === !0,
    minPositivePercent: typeof o == "number" && Number.isFinite(o) ? o : null,
    tags: [...new Set(r)],
  };
}
function b0(i) {
  return (
    i.aiDisclosed ||
    i.mature ||
    i.minPositivePercent !== null ||
    i.tags.length > 0
  );
}
function S0(i, c) {
  return i === D.Steam ? Bu.find((r) => r.key === c)?.steamTagId : void 0;
}
function Mo(i, c) {
  const r = i.traits;
  if (!r || i.claimed === !0) return null;
  if (c.aiDisclosed && r.aiDisclosure === !0) return { rule: "ai" };
  if (c.mature && (r.contentDescriptorIds ?? []).some((m) => p0.has(m)))
    return { rule: "mature" };
  if (
    c.minPositivePercent !== null &&
    r.positivePercent !== void 0 &&
    !g0(r.positivePercent, c.minPositivePercent)
  )
    return { rule: "rating" };
  const o = r.tagIds ?? [],
    h = c.tags.find((m) => {
      const y = S0(i.platform, m);
      return y !== void 0 && o.includes(y);
    });
  return h ? { rule: "tag", tag: h } : null;
}
function E0(i) {
  switch (i.rule) {
    case "ai":
      return "AI disclosure";
    case "mature":
      return "mature content";
    case "rating":
      return "rating";
    case "tag":
      return `tag ${i.tag}`;
  }
}
const ai = [D.Epic, D.Fab, D.PrimeGaming, D.Steam, D.GOG, D.IndieGala],
  A0 = {
    [D.Epic]: "Epic",
    [D.PrimeGaming]: "Prime",
    "Epic Games Store": "Epic",
    "Amazon Games App": "Amazon Games",
  };
function Go(i) {
  return A0[i] ?? i;
}
function Kh(i) {
  return ai.filter((c) => i.some((r) => r.platform === c));
}
const qh = "visiblePlatforms",
  _0 = "claimedVisiblePlatforms";
function T0(i) {
  return Array.isArray(i) ? i.filter((c) => ai.includes(c)) : ai;
}
function ci(i, c) {
  return c.includes(i.platform);
}
function Xh(i, c) {
  return i.length > 1 || i.some((r) => !c.includes(r));
}
function C0(i) {
  return [
    ...i.filter((c) => c.claimed !== !0),
    ...i.filter((c) => c.claimed === !0),
  ];
}
function O0(i, c, r = !1) {
  return (
    !r &&
    i === D.Epic &&
    (c === "captcha" || c === "action" || c === "unfinished")
  );
}
function N0(i, c) {
  return c
    ? S("headerClaimingProgress", [String(c.current), String(c.total)])
    : S(i ? "checkNowButtonBusy" : "headerClaimingStatus");
}
function M0(i, c) {
  const r = d0(i, c.getTime());
  if (r === null) return null;
  const o = Math.ceil((r - c.getTime()) / 1e3),
    h = `${Math.floor(o / 60)}:${String(o % 60).padStart(2, "0")}`;
  return S("headerNextEpicGame", [h]);
}
function G0(i, c) {
  return S(
    i
      ? c
        ? "checkNowButtonBusy"
        : "checkNowButton"
      : c
        ? "claimNowButtonBusy"
        : "claimNowButton",
  );
}
function D0(i, c) {
  return i === !0
    ? c
      ? "accountWarning"
      : "signedIn"
    : i === !1
      ? "signedOut"
      : "unchecked";
}
function j0(i) {
  return ui("headerClaimedCount", i);
}
function R0(i) {
  switch (i.rule) {
    case "ai":
      return S("skipReasonAi");
    case "mature":
      return S("skipReasonMature");
    case "rating":
      return S("skipReasonRating");
    case "tag": {
      const c = Bu.find((r) => r.key === i.tag);
      return c ? S(c.labelKey) : i.tag;
    }
  }
}
function w0(i) {
  return S("gameSkipped", R0(i));
}
function Qh(i) {
  const c = Go(i.platform);
  return i.store ? `${c} → ${Go(i.store)}` : c;
}
function Pl(i, c, r) {
  const o = i.getFullYear() !== c.getFullYear();
  return i.toLocaleDateString(r, {
    month: "short",
    day: "numeric",
    ...(o ? { year: "numeric" } : {}),
  });
}
function z0(i, c = new Date(), r = Jt()) {
  const o = Co(i.startDate),
    h = Co(i.endDate);
  return i.future
    ? o
      ? h
        ? S("gameDateRange", [Pl(o, c, r), Pl(h, c, r)])
        : S("gameFreeFrom", Pl(o, c, r))
      : null
    : h
      ? S("gameFreeUntil", Pl(h, c, r))
      : null;
}
function x0(i, c = new Date(), r = Jt()) {
  return Pl(new Date(i.claimedAt), c, r);
}
const L0 = {
  network: "healthNetwork",
  changed: "healthChanged",
  captcha: "healthCaptcha",
  action: "healthAction",
  unfinished: "healthUnfinished",
  notFree: "healthNotFree",
};
function Do(i) {
  return S(L0[i]);
}
function U0(i, c = Jt()) {
  const r = (i.detailKey && S(i.detailKey)) || i.detail || Do(i.problem),
    o = new Date(i.at).toLocaleString(c);
  return S("healthTooltip", [r, o]);
}
const H0 = {
    network: "healthNetworkHelp",
    changed: "healthChangedHelp",
    captcha: "healthCaptchaHelp",
    action: "healthActionHelp",
    unfinished: "healthUnfinishedHelp",
    notFree: "healthNotFreeHelp",
  },
  k0 = {
    action: "healthActionHelpListOnly",
    unfinished: "healthUnfinishedHelpListOnly",
  };
function Y0(i, c, r = !1, o) {
  if (c === D.Fab && i === "action" && o === "healthFabTerms")
    return S(r ? "healthFabTermsHelpListOnly" : "healthFabTermsHelp");
  if (c === D.Fab && i === "action")
    return S(r ? "healthFabActionHelpListOnly" : "healthFabActionHelp");
  if (c === D.PrimeGaming && i === "action" && o === "healthPrimeLinkAccount")
    return S("healthPrimeLinkHelp");
  if ((c === D.Fab || c === D.PrimeGaming) && i === "unfinished" && !r)
    return S("healthFabUnfinishedHelp", c);
  const h = (r && k0[i]) || H0[i];
  return S(h, c);
}
function B0(i) {
  return (i.reasonKey && S(i.reasonKey)) || i.reason || void 0;
}
function K0(i, c, r = Jt()) {
  if (typeof i != "string") return null;
  const o = new Date(i);
  if (Number.isNaN(o.getTime())) return null;
  if (o.getTime() <= c.getTime()) return S("welcomeFirstClaimSoon");
  const h = o.toLocaleTimeString(r, { hour: "2-digit", minute: "2-digit" });
  return o.toDateString() === c.toDateString()
    ? S("welcomeFirstClaimAt", h)
    : S("welcomeFirstClaimTomorrow", h);
}
const Vh = 6e4;
function Zh(i, c, r) {
  return c.getTime() - i.getTime() < Vh
    ? S("lastCheckJustNow")
    : i.toDateString() === c.toDateString()
      ? S(
          "lastCheckToday",
          i.toLocaleTimeString(r, { hour: "2-digit", minute: "2-digit" }),
        )
      : S(
          "lastCheckEarlier",
          i.toLocaleString(r, {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
        );
}
function Jh(i) {
  if (typeof i != "string") return null;
  const c = new Date(i);
  return Number.isNaN(c.getTime()) ? null : c;
}
function q0(i, c, r, o = Jt()) {
  const h = Jh(i);
  if (!h) return null;
  const m = c > 0 ? ui("newGamesCount", c) : S("newGamesNone");
  return S("lastCheckSummary", [Zh(h, r, o), m]);
}
function X0(i, c, r) {
  return i.kind === "browserStart"
    ? S("nextCheckBrowserStart")
    : i.at.getTime() - c.getTime() < Vh
      ? S("nextCheckSoon")
      : i.at.toDateString() === c.toDateString()
        ? S(
            "nextCheckToday",
            i.at.toLocaleTimeString(r, { hour: "2-digit", minute: "2-digit" }),
          )
        : S(
            "nextCheckLater",
            i.at.toLocaleString(r, {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            }),
          );
}
function Q0(i, c, r, o = Jt()) {
  const h = Jh(i);
  if (!h) return null;
  const m = Zh(h, r, o);
  return c ? S("checkTimesSummary", [m, X0(c, r, o)]) : m;
}
const V0 = {
  warning: "M8 2.5 14.5 13.5h-13ZM8 6.5v3.2M8 11.6v.1",
  heart:
    "M8 13.5S2.5 10.2 2.5 6.3A2.9 2.9 0 0 1 8 5a2.9 2.9 0 0 1 5.5 1.3c0 3.9-5.5 7.2-5.5 7.2Z",
  close: "M4 4l8 8M12 4l-8 8",
  info: "M8 1.8a6.2 6.2 0 1 0 0 12.4A6.2 6.2 0 0 0 8 1.8ZM8 7.3v3.9M8 4.9v.1",
  chevron: "M6 3.5 10.5 8 6 12.5",
  show: "M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8ZM8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  hide: "M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8ZM8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM2.5 13.5l11-11",
};
function It({ name: i, className: c }) {
  return f.jsx("svg", {
    className: c,
    width: 12,
    height: 12,
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false",
    children: f.jsx("path", { d: V0[i] }),
  });
}
function Lu({ isHidden: i, onClick: c, titleId: r }) {
  const o = S(i ? "gameUnhideButton" : "gameHideButton");
  return f.jsx("button", {
    type: "button",
    className: "game-hide",
    onClick: c,
    "aria-label": o,
    title: o,
    "aria-describedby": r,
    children: f.jsx(It, { name: i ? "show" : "hide" }),
  });
}
const Z0 = "cdn1.epicgames.com",
  J0 = 320;
function Ih(i) {
  let c;
  try {
    c = new URL(i);
  } catch {
    return i;
  }
  return c.hostname !== Z0 || c.searchParams.has("resize")
    ? i
    : (c.searchParams.set("resize", "1"),
      c.searchParams.set("w", String(J0)),
      c.searchParams.set("quality", "medium"),
      c.toString());
}
const Mu = "/icon/128.png";
function $h({ img: i }) {
  const c = i && i !== Mu ? [...new Set([Ih(i), i]), Mu] : [Mu],
    [r, o] = te.useState(0),
    [h, m] = te.useState(!1),
    y = te.useRef(null),
    A = c[Math.min(r, c.length - 1)],
    _ = A === Mu;
  te.useEffect(() => {
    const L = y.current;
    L?.complete && L.naturalWidth > 0 && m(!0);
  }, [A]);
  const b = [_ && "is-fallback", !h && "is-loading"].filter(Boolean).join(" ");
  return f.jsx("img", {
    ref: y,
    className: b || void 0,
    src: A,
    alt: "",
    decoding: "async",
    onLoad: () => m(!0),
    onError: () => {
      _ || o(r + 1);
    },
  });
}
function I0(i) {
  return S(i.platform === D.PrimeGaming ? "gameClaimedPrime" : "gameInLibrary");
}
function gh({
  game: i,
  isNew: c = !1,
  canOpen: r = !1,
  canClaim: o = !1,
  skipped: h = null,
  isRunning: m = !1,
  onHide: y,
  onUnhide: A,
}) {
  const _ = te.useId(),
    b = z0(i),
    [L, U] = te.useState(!1);
  function q() {
    (U(!0),
      re.runtime
        .sendMessage({
          target: "background",
          action: "claimListedGame",
          data: { platform: i.platform, link: i.link },
        })
        .catch((V) => {
          (console.error("Asking to claim a game failed:", V), U(!1));
        }));
  }
  return f.jsxs("div", {
    className: `game-card${i.future ? " future" : ""}${i.claimed ? " claimed" : ""}`,
    children: [
      f.jsx($h, { img: i.img }, i.img),
      f.jsxs("div", {
        className: "game-body",
        children: [
          f.jsxs("div", {
            className: "game-row",
            children: [
              f.jsx("p", {
                className: "game-title",
                id: _,
                children: f.jsx("a", {
                  className: "game-link",
                  href: i.link,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  translate: "no",
                  dir: "auto",
                  children: i.title,
                }),
              }),
              y && f.jsx(Lu, { isHidden: !1, onClick: y, titleId: _ }),
              A && f.jsx(Lu, { isHidden: !0, onClick: A, titleId: _ }),
            ],
          }),
          f.jsxs("div", {
            className: "game-row game-foot",
            children: [
              f.jsxs("div", {
                className: "game-meta",
                children: [
                  f.jsxs("p", {
                    children: [
                      c &&
                        f.jsx("span", {
                          className: "game-new",
                          children: S("gameNewTag"),
                        }),
                      f.jsx("span", {
                        className: "game-store",
                        translate: "no",
                        children: Qh(i),
                      }),
                    ],
                  }),
                  b && f.jsx("p", { children: b }),
                ],
              }),
              f.jsxs("div", {
                className: "game-state",
                children: [
                  i.claimed &&
                    f.jsx("span", {
                      className: "game-claimed",
                      children: I0(i),
                    }),
                  r &&
                    f.jsx("a", {
                      className: "btn btn-secondary game-action",
                      href: i.link,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-describedby": _,
                      children: S("gameOpenButton"),
                    }),
                  o &&
                    f.jsx("button", {
                      type: "button",
                      className: "btn btn-secondary game-action",
                      onClick: q,
                      disabled: L || m,
                      "aria-describedby": _,
                      children: S(L ? "gameClaimStarted" : "gameClaimButton"),
                    }),
                ],
              }),
            ],
          }),
          h && f.jsx("p", { className: "game-skipped", children: w0(h) }),
        ],
      }),
    ],
  });
}
const $0 = {
    [D.Fab]: "fabCheck",
    [D.GOG]: "gogCheck",
    [D.IndieGala]: "indieGalaCheck",
    [D.PrimeGaming]: "primeGamingCheck",
  },
  W0 = [
    "steamCheck",
    "epicCheck",
    "fabCheck",
    "gogCheck",
    "indieGalaCheck",
    "primeGamingCheck",
  ];
(D.Steam, D.Epic, D.Fab, D.GOG, D.IndieGala, D.PrimeGaming);
function F0(i) {
  return {
    claimSteam: i.steamCheck !== !1,
    claimEpic: i.epicCheck !== !1,
    claimFab: i.epicCheck !== !1 && i.fabCheck === !0,
    claimGog: i.gogCheck === !0,
    claimIndieGala: i.indieGalaCheck === !0,
    claimPrimeGaming: i.primeGamingCheck === !0,
  };
}
function Wh(i) {
  const c = F0(i);
  return {
    [D.Steam]: c.claimSteam,
    [D.Epic]: c.claimEpic,
    [D.Fab]: c.claimFab,
    [D.GOG]: c.claimGog,
    [D.IndieGala]: c.claimIndieGala,
    [D.PrimeGaming]: c.claimPrimeGaming,
  };
}
function Zo(i, c) {
  const r = Wh(i);
  return Object.keys(r).filter((o) => {
    const h = $0[o];
    return r[o] && (!h || mn(h, c));
  });
}
function P0(i, c, r) {
  const o = Qv[i] ?? [],
    h = Zo(c, r),
    m = [
      ...(h.includes(D.Epic) ? ["primeGamingClaimEpic"] : []),
      ...(h.includes(D.GOG) ? ["primeGamingClaimGog"] : []),
    ];
  return [...o, ...m];
}
function eb(i, c) {
  return i.filter((r) => c[r] === !1);
}
const $t = "listOnly";
function qa(i) {
  return i === !0;
}
const Fh = "cardClaimAt",
  tb = 1440 * 6e4;
function Ph(i, c, r, o) {
  if (!i) return !0;
  if (!c || typeof c != "object") return !1;
  const h = c[r],
    m = o.getTime() - (typeof h == "string" ? Date.parse(h) : NaN);
  return m >= 0 && m <= tb;
}
const ab = {
    [D.Epic]: "epicGames",
    [D.Steam]: "steamGames",
    [D.Fab]: "fabGames",
    [D.GOG]: "gogGames",
    [D.IndieGala]: "indieGalaGames",
  },
  nb = Object.keys(ab);
function eg(i) {
  return nb.some((c) => c === i);
}
function lb(i, c) {
  return new Set(Zo(i, c).filter(eg));
}
function ib(i, c) {
  return c && !i.future && i.claimed !== !0;
}
function ub(i, c) {
  return !i.future && i.claimed !== !0 && eg(i.platform) && c.has(i.platform);
}
function tg() {
  const i = K("isClaiming") === !0,
    c = qa(K($t));
  return f.jsx("button", {
    type: "button",
    className: "btn btn-secondary claim-now",
    onClick: r,
    disabled: i,
    children: G0(c, i),
  });
  function r() {
    o({ action: "claim", target: "background" });
  }
  function o(h) {
    re.runtime.sendMessage(h);
  }
}
function qu({ text: i }) {
  return f.jsxs("span", {
    className: "info-tip",
    children: [
      f.jsx("button", {
        type: "button",
        className: "info-tip__button",
        "aria-label": i,
        children: f.jsx(It, { name: "info" }),
      }),
      f.jsx("span", {
        className: "info-tip__text",
        "aria-hidden": "true",
        children: i,
      }),
    ],
  });
}
function jo({
  title: i,
  tip: c,
  isOpen: r,
  onToggle: o,
  as: h = "div",
  children: m,
}) {
  return f.jsxs("section", {
    className: "folded-section",
    children: [
      f.jsxs("span", {
        className: "section-title",
        children: [
          f.jsx("h2", {
            className: "section-heading",
            children: f.jsxs("button", {
              type: "button",
              className: "section-toggle",
              "aria-expanded": r,
              onClick: o,
              children: [
                f.jsx(It, { name: "chevron", className: "fold-icon" }),
                i,
              ],
            }),
          }),
          c && f.jsx(qu, { text: c }),
        ],
      }),
      r && f.jsx(h, { className: "game-list", children: m }),
    ],
  });
}
function ag({ platforms: i, visiblePlatforms: c, onChange: r, totals: o }) {
  function h(m) {
    const y = c.includes(m);
    r(y ? c.filter((A) => A !== m) : [...c, m]);
  }
  return f.jsx("div", {
    className: "platform-filter",
    role: "group",
    "aria-label": S("platformFilterLabel"),
    children: i.map((m) => {
      const y = c.includes(m);
      return f.jsxs(
        "button",
        {
          type: "button",
          className: `chip${y ? " active" : ""}`,
          "aria-pressed": y,
          onClick: () => h(m),
          children: [
            f.jsx("span", { translate: "no", children: Go(m) }),
            o?.has(m) &&
              f.jsxs("span", {
                className: "chip-total",
                children: [" ", o.get(m)],
              }),
          ],
        },
        m,
      );
    }),
  });
}
const cb = new Set();
function ya() {
  const [i, c] = te.useState(null),
    r = i ?? cb,
    [o, h] = te.useState(null);
  return (
    te.useEffect(() => {
      let m = !0;
      const y = () => {
        Yh(re.permissions)
          .then((A) => {
            m && c(A);
          })
          .catch((A) =>
            console.error("Reading optional host access failed:", A),
          );
      };
      return (
        y(),
        re.permissions.onAdded.addListener(y),
        re.permissions.onRemoved.addListener(y),
        () => {
          ((m = !1),
            re.permissions.onAdded.removeListener(y),
            re.permissions.onRemoved.removeListener(y));
        }
      );
    }, []),
    {
      granted: r,
      isOn: (m, y) => y && mn(m, r),
      hasGroup: (m) => r.has(m),
      requestGroup: (m) => {
        re.permissions
          .request({ origins: [...rn[m]] })
          .catch((y) => console.error(`Requesting ${m} access failed:`, y));
      },
      failedToggle: o,
      setWithAccess: (m, y, A) => {
        const _ = Vv(
          m,
          y,
          A,
          re.permissions,
          (b) => {
            Ut(Xv, b);
          },
          i,
        );
        (h(null), _.then((b) => h(b === "failed" ? m : null)));
      },
    }
  );
}
function sb() {
  const i = K("steamCheck"),
    c = K("epicCheck"),
    r = K("fabCheck"),
    o = K("gogCheck"),
    h = K("indieGalaCheck"),
    { granted: m } = ya(),
    y = lb(
      {
        steamCheck: i,
        epicCheck: c,
        fabCheck: r,
        gogCheck: o,
        indieGalaCheck: h,
      },
      m,
    );
  return (A) => ub(A, y);
}
function Jo() {
  const i = K("steamCheck"),
    c = K("epicCheck"),
    r = K("fabCheck"),
    o = K("gogCheck"),
    h = K("indieGalaCheck"),
    m = K("primeGamingCheck"),
    { granted: y } = ya();
  return Zo(
    {
      steamCheck: i,
      epicCheck: c,
      fabCheck: r,
      gogCheck: o,
      indieGalaCheck: h,
      primeGamingCheck: m,
    },
    y,
  );
}
const lt = {
    Epic: "primeGamingClaimEpic",
    GOG: "primeGamingClaimGog",
    Windows: "primeGamingClaimWindows",
    AmazonGames: "primeGamingClaimAmazonGames",
    Legacy: "primeGamingClaimLegacy",
  },
  Fl = { Epic: !1, GOG: !1, Windows: !1, AmazonGames: !0, Legacy: !1 },
  ob = "https://luna.amazon.com/claims/home",
  rb = "https://luna.amazon.com/claims",
  ng = "primeGamingRegionalHost";
function fb(i) {
  return i ? `${rb}/${i}` : ob;
}
const lg = "epicClaimed",
  ig = "epicUnavailable";
function db(i) {
  try {
    const c = new URL(i).pathname.match(/\/(p|bundle)\/([^/]+)/);
    return c ? `${c[1]}/${c[2]}` : null;
  } catch {
    return null;
  }
}
function ug(i, c, r = []) {
  if (c.length === 0 && r.length === 0) return i;
  const o = new Set(c),
    h = new Set(r);
  return i.map((m) => {
    const y = db(m.link);
    return y === null
      ? m
      : o.has(y)
        ? { ...m, claimed: !0 }
        : h.has(y)
          ? { ...m, unavailable: !0 }
          : m;
  });
}
function mb(i) {
  return i.filter(
    (c) => !(c.platform === D.Epic && c.unavailable === !0 && c.claimed !== !0),
  );
}
function yh(i) {
  return Array.isArray(i) ? i.filter((c) => typeof c == "string") : [];
}
const cg = "fabLicense";
function Ro(i) {
  return i === "personal" ? "personal" : "professional";
}
const hb = "https://www.fab.com/limited-time-free",
  sg = "https://www.fab.com/login",
  Io = "fabGames",
  gb = "fabClaimAttempts";
function yb() {
  const i = Jo(),
    c = K("steamGames") ?? [],
    r = K("epicGames") ?? [],
    o = K(lg),
    h = K(ig),
    m = mb(ug(r, o ?? [], h ?? [])),
    y = K(Io) ?? [],
    A = K("gogGames") ?? [],
    _ = K("indieGalaGames") ?? [],
    b = K("primeGamingGames") ?? [];
  return wh([...m, ...y, ...b, ...c, ...A, ..._]).filter((L) => ci(L, i));
}
function pb() {
  const i = Jo();
  return wh(K("futureGames") ?? []).filter((c) => ci(c, i));
}
const vo = "seenGames",
  vb = "lastCheckAt";
function ph(i) {
  return `${i.platform}|${i.link}|${i.title}`;
}
function bb(i, c) {
  const r = Array.isArray(i) ? i.filter((h) => typeof h == "string") : [],
    o = [...new Set(c)].filter((h) => !r.includes(h));
  return o.length === 0 && (!Array.isArray(i) || r.length === i.length)
    ? null
    : [...r, ...o].slice(-300);
}
var Bt = ((i) => (
  (i.BROWSER_START = "browser_start"),
  (i.HOURLY = "hourly"),
  (i.EVERY_6_HOURS = "every_6_hours"),
  (i.EVERY_12_HOURS = "every_12_hours"),
  (i.DAILY = "daily"),
  i
))(Bt || {});
const Sb = {
    browser_start: "frequencyBrowserStart",
    hourly: "frequencyHourly",
    every_6_hours: "frequencyEvery6Hours",
    every_12_hours: "frequencyEvery12Hours",
    daily: "frequencyDaily",
  },
  Eb = {
    browser_start: 0,
    hourly: 60,
    every_6_hours: 360,
    every_12_hours: 720,
    daily: 1440,
  };
function og(i, c) {
  return !!i && new Date(i).toDateString() !== new Date(c).toDateString();
}
function Ab(i, c, r) {
  return og(i, c.toISOString()) ? r === null || c.getHours() >= r : !1;
}
const _b = 5;
function Tb(i, c, r) {
  switch (i.frequency) {
    case Bt.DAILY:
      return Ab(c, r, i.claimHour);
    case Bt.BROWSER_START:
      return og(c, r.toISOString());
    default:
      return (
        (r.getTime() - new Date(c).getTime()) / 6e4 >= Eb[i.frequency] - _b
      );
  }
}
const rg = "epicUnlock";
function $o(i) {
  return i !== !1;
}
const fg = "checkFreeGames",
  dg = "retryAfterOffline";
function mg(i) {
  return typeof i == "number" && Number.isInteger(i) && i >= 0 && i <= 23
    ? i
    : null;
}
const Cb = "firstClaim",
  Uu = "firstClaimAt";
function Ob(i, c, r) {
  if (i || typeof c != "string") return !1;
  const o = new Date(c).getTime();
  return !Number.isNaN(o) && r.getTime() < o;
}
const Nb = 11520 * 60 * 1e3;
function Mb(i) {
  const { frequency: c, claimHour: r, lastOpened: o, alarms: h, now: m } = i;
  if (!$o(i.active)) return null;
  if (Ob(o, i.firstClaimAt, m))
    return { kind: "at", at: new Date(i.firstClaimAt) };
  const y = m.getTime(),
    A = (L) =>
      h.find((U) => U.name === L && U.scheduledTime > y)?.scheduledTime,
    b = [...[dg, rg].flatMap((L) => A(L) ?? [])];
  if (c === Bt.BROWSER_START) {
    if (b.length === 0) return { kind: "browserStart" };
  } else {
    const L = h.find((V) => V.name === fg),
      U = (L?.periodInMinutes ?? 0) * 6e4,
      q = { frequency: c, claimHour: r };
    for (
      let V = L?.scheduledTime;
      V !== void 0 && V <= y + Nb;
      V = U > 0 ? V + U : void 0
    )
      if (V > y && (!o || Tb(q, o, new Date(V)))) {
        b.push(V);
        break;
      }
  }
  return b.length > 0 ? { kind: "at", at: new Date(Math.min(...b)) } : null;
}
const Gb = 1e3;
function Db(i) {
  const c = K("active"),
    r = K("claimFrequency") ?? Bt.DAILY,
    o = mg(K("claimHour")),
    h = K("lastOpened"),
    m = K(Uu),
    [y, A] = te.useState([]),
    _ = i.getTime();
  return (
    te.useEffect(() => {
      let b = !0;
      const L = () =>
        re.alarms.getAll().then(
          (q) => {
            b && A(q);
          },
          () => {
            b && A([]);
          },
        );
      L();
      const U = setTimeout(L, Gb);
      return () => {
        ((b = !1), clearTimeout(U));
      };
    }, [c, r, o, h, m, _]),
    Mb({
      active: c,
      frequency: r,
      claimHour: o,
      lastOpened: h,
      firstClaimAt: m,
      alarms: y,
      now: i,
    })
  );
}
const jb = 3e4;
function hg({ newCount: i, className: c, showNext: r }) {
  const o = K(vb),
    [h, m] = te.useState(() => new Date());
  te.useEffect(() => {
    const _ = setInterval(() => m(new Date()), jb);
    return () => clearInterval(_);
  }, []);
  const y = Db(h),
    A = r ? Q0(o, y, h) : q0(o, i, h);
  return A
    ? f.jsx("p", {
        className: `last-check${c ? ` ${c}` : ""}`,
        role: "status",
        children: A,
      })
    : null;
}
function Rb() {
  const i = K(Zt),
    c = K(Fn),
    r = K(fn),
    o = K(Pn),
    { granted: h } = ya();
  return Ku({ [Zt]: i, [Fn]: c, [fn]: r, [Pn]: o }, mn(Zt, h));
}
const gg = "hiddenGames",
  wb = Object.values(D);
function zb(i) {
  const c = i;
  return (
    typeof c?.platform == "string" &&
    wb.includes(c.platform) &&
    typeof c.link == "string" &&
    typeof c.title == "string"
  );
}
function yg(i) {
  return Array.isArray(i) ? i.filter(zb) : [];
}
function pg(i, c) {
  return i.platform !== c.platform
    ? !1
    : !i.link || !c.link
      ? i.title === c.title
      : i.link === c.link &&
        (c.platform !== D.PrimeGaming || i.title === c.title);
}
function ni(i, c) {
  return c.some((r) => pg(r, i));
}
function wo(i, c, r) {
  return i.filter((o) => ci(o, c) && !ni(o, r));
}
function xb(i, c) {
  return ni(c, i)
    ? [...i]
    : [
        ...i,
        { platform: c.platform, link: c.link ?? "", title: c.title },
      ].slice(-2e3);
}
function Lb(i, c) {
  return i.filter((r) => !pg(r, c));
}
function vh(i) {
  return Ko(gg, (c) => i(yg(c))).then(
    () => {},
    (c) => console.error("Saving hidden games failed:", c),
  );
}
function Wo() {
  return {
    hidden: yg(K(gg)),
    hide: (c) => vh((r) => xb(r, c)),
    unhide: (c) => vh((r) => Lb(r, c)),
  };
}
const bh = (i) => `${i.platform}|${i.store ?? ""}|${i.link}|${i.title}`;
function Ub({ freeGames: i, newGames: c }) {
  const r = pb(),
    [o, h] = ge("showFutureGames", !0),
    [m, y] = ge(qh, ai),
    A = Kh([...i, ...r]),
    { hidden: _, hide: b, unhide: L } = Wo(),
    [U, q] = te.useState(!1),
    V = C0(wo(i, m, _)),
    F = wo(r, m, _),
    z = [...i, ...r].filter((W) => ci(W, m) && ni(W, _)),
    k = Rb(),
    R = sb(),
    Y = qa(K($t)),
    H = K("isClaiming") === !0,
    J = (W, ae) =>
      f.jsx(
        gh,
        {
          game: W,
          isNew: c.isNew(W),
          canOpen: ib(W, Y),
          canClaim: R(W),
          skipped: Mo(W, k),
          isRunning: H,
          onHide: ae,
        },
        bh(W),
      ),
    fe = (W) =>
      f.jsx(gh, { game: W, skipped: Mo(W, k), onUnhide: () => L(W) }, bh(W));
  return f.jsxs("div", {
    className: "tab-content",
    children: [
      f.jsx(hg, { newCount: c.count }),
      i.length === 0 && r.length === 0
        ? f.jsxs("div", {
            className: "empty-state",
            children: [
              f.jsx("p", { children: S("gamesEmpty") }),
              f.jsx(tg, {}),
            ],
          })
        : f.jsxs(f.Fragment, {
            children: [
              Xh(A, m) &&
                f.jsx("div", {
                  className: "filter-bar",
                  children: f.jsx(ag, {
                    platforms: A,
                    visiblePlatforms: m,
                    onChange: y,
                  }),
                }),
              V.length === 0 &&
                F.length === 0 &&
                z.length === 0 &&
                f.jsx("p", {
                  className: "empty-state",
                  children: S("gamesFilterEmpty"),
                }),
              V.length > 0 &&
                f.jsx("div", {
                  className: "game-list",
                  children: V.map((W) => J(W, () => b(W))),
                }),
              F.length > 0 &&
                f.jsx(jo, {
                  title: S("comingNextTitle", String(F.length)),
                  isOpen: o,
                  onToggle: () => h(!o),
                  children: F.map((W) => J(W)),
                }),
              z.length > 0 &&
                f.jsx(jo, {
                  title: S("hiddenTitle", String(z.length)),
                  tip: S("hiddenTip"),
                  isOpen: U,
                  onToggle: () => q(!U),
                  children: z.map(fe),
                }),
            ],
          }),
    ],
  });
}
var Ze = ((i) => (
  (i.MAIN = "main"),
  (i.DISCOVERY = "discovery"),
  (i.FREE_GAMES = "free-games"),
  (i.CLAIMED = "claimed"),
  i
))(Ze || {});
function Hb() {
  const [i, c] = ge("active", !0),
    r = qa(K($t));
  async function o(m) {
    c(m);
    try {
      await Ut("active", m);
    } catch (y) {
      console.error("Saving the auto-claim state failed:", y);
    }
    h({ action: "updateActive", target: "background" });
  }
  function h(m) {
    re.runtime.sendMessage(m);
  }
  return f.jsxs("div", {
    className: "setting-row",
    children: [
      f.jsxs("div", {
        className: "switch-label",
        children: [
          f.jsxs("label", {
            className: "setting-label",
            children: [
              f.jsx("input", {
                type: "checkbox",
                role: "switch",
                className: "switch",
                checked: i,
                onChange: (m) => {
                  o(m.target.checked);
                },
              }),
              S(r ? "autoCheckSwitch" : "autoClaimSwitch"),
            ],
          }),
          !i &&
            f.jsx("span", {
              className: "setting-note",
              "aria-hidden": "true",
              children: S("autoClaimPaused"),
            }),
        ],
      }),
      f.jsx(tg, {}),
    ],
  });
}
function kb() {
  const [i, c] = ge($t, !1);
  return f.jsx("div", {
    className: "switch-row",
    children: f.jsxs("label", {
      className: "setting-label",
      children: [
        f.jsx("input", {
          type: "checkbox",
          role: "switch",
          className: "switch",
          checked: i,
          onChange: (r) => c(r.target.checked),
        }),
        S("listOnlySwitch"),
      ],
    }),
  });
}
const Yb = "notifyNewGames",
  vg = "notifications",
  Bb = "pendingNotificationsRequest";
function Kb(i, c, r, o, h) {
  if (!i) return (c(!1), Promise.resolve("off"));
  if (h === null) return Promise.resolve("notReady");
  if (h) return (c(!0), Promise.resolve("granted"));
  let m;
  try {
    m = r.request({ permissions: [vg] });
  } catch (y) {
    m = Promise.reject(y);
  }
  return (
    o({ requestedAt: new Date().toISOString() }),
    m.then(
      (y) => (y && c(!0), o(null), y ? "granted" : "denied"),
      (y) => (
        console.error("Requesting the notifications permission failed:", y),
        o(null),
        "failed"
      ),
    )
  );
}
function qb() {
  const [i, c] = te.useState(null);
  return (
    te.useEffect(() => {
      let r = !0;
      const o = () => {
        re.permissions
          .contains({ permissions: [vg] })
          .then((h) => {
            r && c(h);
          })
          .catch((h) =>
            console.error("Reading the notifications permission failed:", h),
          );
      };
      return (
        o(),
        re.permissions.onAdded.addListener(o),
        re.permissions.onRemoved.addListener(o),
        () => {
          ((r = !1),
            re.permissions.onAdded.removeListener(o),
            re.permissions.onRemoved.removeListener(o));
        }
      );
    }, []),
    i
  );
}
const Xb = (i) => i.split("-")[0].toLowerCase();
function Ka(i, c = !1) {
  if (c) return i;
  const r = ii();
  if (!r || Xb(r) === "en") return i;
  const o = new URL(i);
  return (o.searchParams.set("lang", r), o.toString());
}
const Qb = "https://svitspindler.com/free-games";
function Vb() {
  return f.jsx("p", {
    className: "switch-hint",
    children: f.jsx("a", {
      href: Ka(Qb),
      className: "free-games-link",
      target: "_blank",
      rel: "noopener noreferrer",
      children: S("freeGamesPageLink"),
    }),
  });
}
function Zb() {
  return f.jsx(Jb, {});
}
function Jb() {
  const [i, c] = ge(Yb, !1),
    r = qb(),
    [o, h] = te.useState(!1);
  function m(y) {
    const A = Kb(
      y,
      c,
      re.permissions,
      (_) => {
        Ut(Bb, _);
      },
      r,
    );
    (h(!1), A.then((_) => h(_ === "failed")));
  }
  return f.jsxs("div", {
    className: "switch-row",
    children: [
      f.jsxs("label", {
        className: "setting-label",
        children: [
          f.jsx("input", {
            type: "checkbox",
            role: "switch",
            className: "switch",
            checked: i && r === !0,
            onChange: (y) => m(y.target.checked),
          }),
          S("notifyNewGamesSwitch"),
        ],
      }),
      f.jsx(Vb, {}),
      o &&
        f.jsx("p", {
          className: "hint hint-warn switch-hint",
          role: "alert",
          children: S("notificationsRequestFailed"),
        }),
    ],
  });
}
const bo = "any",
  Ib = Array.from({ length: 24 }, (i, c) => c);
function $b(i) {
  return new Date(2e3, 0, 1, i).toLocaleTimeString(Jt(), {
    hour: "numeric",
    minute: "2-digit",
  });
}
function Wb(i, c) {
  return c && i !== Bt.BROWSER_START;
}
function Fb({
  value: i,
  onChange: c,
  claimHour: r,
  onClaimHourChange: o,
  isEpicOn: h,
}) {
  return f.jsxs("div", {
    className: "schedule-row",
    children: [
      f.jsxs("span", {
        className: "schedule-pair",
        children: [
          f.jsx("label", {
            htmlFor: "frequency-select",
            children: S("scheduleCheckLabel"),
          }),
          f.jsx("select", {
            id: "frequency-select",
            value: i,
            onChange: (m) => c(m.target.value),
            title: Wb(i, h) ? S("scheduleFrequencyTooltip") : void 0,
            children: Object.values(Bt).map((m) =>
              f.jsx("option", { value: m, children: S(Sb[m]) }, m),
            ),
          }),
        ],
      }),
      i === Bt.DAILY &&
        f.jsxs("span", {
          className: "schedule-pair",
          children: [
            f.jsx("label", {
              htmlFor: "claim-hour-select",
              children: S("scheduleAtLabel"),
            }),
            f.jsxs("select", {
              id: "claim-hour-select",
              value: r ?? bo,
              onChange: (m) =>
                o(m.target.value === bo ? null : Number(m.target.value)),
              title: S("scheduleHourTooltip"),
              children: [
                f.jsx("option", { value: bo, children: S("scheduleAnyTime") }),
                Ib.map((m) =>
                  f.jsx("option", { value: m, children: $b(m) }, m),
                ),
              ],
            }),
          ],
        }),
    ],
  });
}
function Ie({
  checked: i,
  onChange: c,
  name: r,
  id: o,
  trailing: h,
  isName: m = !1,
}) {
  const y = o ?? `${r}-checkbox`;
  return f.jsxs("span", {
    className: "check-row",
    children: [
      f.jsx("input", { type: "checkbox", id: y, checked: i, onChange: c }),
      f.jsx("label", { htmlFor: y, translate: m ? "no" : void 0, children: r }),
      h,
    ],
  });
}
const Sh = "__custom";
function Pb({ value: i, onChange: c }) {
  const r = h0(i);
  function o(h) {
    const m = h.target.value;
    c(m === "" ? null : Number(m));
  }
  return f.jsxs("div", {
    className: "sub-row",
    children: [
      f.jsx("label", {
        htmlFor: "steam-review-threshold",
        children: S("steamMinRatingLabel"),
      }),
      f.jsxs("select", {
        id: "steam-review-threshold",
        value: r ? Sh : i === null ? "" : String(i),
        onChange: o,
        title: S("steamMinRatingTooltip"),
        children: [
          f.jsx("option", { value: "", children: S("steamMinRatingAny") }),
          Vo.map((h) =>
            f.jsx(
              "option",
              {
                value: h.threshold,
                children: S("steamMinRatingOption", [
                  String(h.threshold),
                  m0(h.threshold),
                ]),
              },
              h.threshold,
            ),
          ),
          r &&
            f.jsx("option", {
              value: Sh,
              disabled: !0,
              children: S("steamMinRatingCustom", String(i)),
            }),
        ],
      }),
    ],
  });
}
function eS() {
  const [i, c] = ge(Zt, !1),
    [r, o] = ge(Fn, !1),
    [h, m] = ge(fn, []),
    [y, A] = ge(Pn, null),
    _ = ya(),
    b = _.isOn(Zt, i),
    L = Ku({ [Fn]: r, [fn]: h, [Pn]: y }, !1),
    U = b || b0(L);
  function q(V, F) {
    m(F ? [...L.tags, V] : L.tags.filter((z) => z !== V));
  }
  return f.jsxs("details", {
    className: "skip-rules",
    children: [
      f.jsxs("summary", {
        children: [
          f.jsx(It, { name: "chevron", className: "fold-icon" }),
          f.jsx("span", { children: S("skipRulesTitle") }),
          f.jsx("span", {
            className: "skip-rules-state",
            children: S(U ? "skipRulesOn" : "skipRulesOff"),
          }),
          f.jsx(qu, { text: S("skipRulesTip") }),
        ],
      }),
      f.jsxs("div", {
        className: "skip-rules-body",
        children: [
          f.jsx(Ie, {
            name: S("skipAiDisclosed"),
            id: "skip-ai",
            checked: b,
            onChange: (V) => _.setWithAccess(Zt, V.target.checked, c),
          }),
          _.failedToggle &&
            f.jsx("p", {
              className: "hint hint-warn",
              role: "alert",
              children: S("accessRequestFailed", Hh(_.failedToggle).join(", ")),
            }),
          f.jsx(Ie, {
            name: S("skipMature"),
            id: "skip-mature",
            checked: r,
            onChange: (V) => o(V.target.checked),
          }),
          f.jsx(Pb, { value: y, onChange: A }),
          f.jsxs("fieldset", {
            className: "skip-tags",
            children: [
              f.jsx("legend", { children: S("skipTagsLabel") }),
              f.jsx("div", {
                className: "option-grid",
                children: Bu.map((V) =>
                  f.jsx(
                    Ie,
                    {
                      name: S(V.labelKey),
                      id: `skip-tag-${V.key}`,
                      checked: L.tags.includes(V.key),
                      onChange: (F) => q(V.key, F.target.checked),
                    },
                    V.key,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const Ot = {
    [D.Epic]: "epicLoggedIn",
    [D.Steam]: "steamLoggedIn",
    [D.Fab]: "fabLoggedIn",
    [D.GOG]: "gogLoggedIn",
    [D.IndieGala]: "indieGalaLoggedIn",
    [D.PrimeGaming]: "primeGamingLoggedIn",
  },
  tS = "primeGamingHasPrime",
  aS = "loginLinkOpened";
function bg(i, c = new Date()) {
  Ut(aS, { platform: i, at: c.toISOString() }).catch((r) =>
    console.error("Saving the Log in link's time failed:", r),
  );
}
function el({ state: i, loginUrl: c, platform: r, accountWarning: o }) {
  const h = D0(i, !!o),
    m = Ph(qa(K($t)), K(Fh), r, new Date());
  if (h === "accountWarning" && o)
    return f.jsx("span", {
      className: "login-status account-warning",
      title: o.title,
      children: o.label,
    });
  if (h === "signedIn")
    return f.jsx("span", {
      className: "login-status logged-in",
      title: S("loginLoggedInTooltip"),
      children: S("loginLoggedIn"),
    });
  const y = h === "signedOut";
  return f.jsx("a", {
    className: `login-status ${y && m ? "logged-out" : "unchecked"}`,
    href: c,
    target: "_blank",
    rel: "noopener noreferrer",
    onClick: () => bg(r),
    title: S(y ? "loginSignedOutTooltip" : "loginUncheckedTooltip"),
    children: S("loginLogIn"),
  });
}
const nS = "activityLog";
Promise.resolve();
async function lS() {
  const i = await gt(nS);
  return Array.isArray(i) ? i.filter(uS) : [];
}
function iS(i, c) {
  const r = [];
  let o = 0;
  for (const h of [...i].reverse()) {
    const m = `  ${h.at} ${h.text}`;
    if (o + m.length + 1 > c) break;
    (r.push(m), (o += m.length + 1));
  }
  return r;
}
function uS(i) {
  const c = i;
  return typeof c?.at == "string" && typeof c.text == "string";
}
const cS = "steamClaimAttempts",
  zo = "epicSignOuts",
  sS = 336 * 60 * 6e4,
  oS = "https://svitspindler.com/free-game-claimer#epic-sign-in",
  rS = 2;
function Sg(i, c) {
  if (!Array.isArray(i)) return [];
  const r = c.getTime() - sS;
  return i
    .map((o) => (typeof o == "string" ? Date.parse(o) : NaN))
    .filter((o) => !Number.isNaN(o) && o > r && o <= c.getTime());
}
function fS(i, c) {
  return Sg(i, c).length;
}
function dS(i, c) {
  return (
    new Set(Sg(i, c).map((o) => new Date(o).toISOString().slice(0, 10))).size >=
    rS
  );
}
const Eg = "https://github.com/spin311/epic-free-games-claim/issues/new",
  Ag = "problem-report.yml",
  mS = {
    network: "Can't reach store",
    changed: "Store changed",
    captcha: "Needs captcha",
    action: "Needs user action",
    unfinished: "Claim unfinished",
    notFree: "Not free at checkout",
  },
  hS = {
    [D.Steam]: "steamCheck",
    [D.Epic]: "epicCheck",
    [D.Fab]: "fabCheck",
    [D.GOG]: "gogCheck",
    [D.IndieGala]: "indieGalaCheck",
    [D.PrimeGaming]: "primeGamingCheck",
  },
  gS = {
    [D.Steam]: { games: "steamGames", attempts: cS },
    [D.Epic]: { games: "epicGames", attempts: "epicClaimAttempts" },
    [D.Fab]: { games: Io, attempts: gb },
    [D.GOG]: { games: "gogGames" },
    [D.IndieGala]: {
      games: "indieGalaGames",
      attempts: "indieGalaClaimAttempts",
    },
    [D.PrimeGaming]: {
      games: "primeGamingGames",
      attempts: "primeGamingClaimAttempts",
    },
  },
  yS = 440,
  _g = 4e3,
  pS = 8e3,
  vS = 6,
  bS = 40,
  Eh = "Recent activity (newest first):";
function Hu(i, c) {
  return i.length > c ? `${i.slice(0, c - 1)}…` : i;
}
function SS(i, c) {
  const r = new URL(Eg);
  (r.searchParams.set("template", Ag),
    c &&
      (r.searchParams.set("title", Tg(c)),
      r.searchParams.set("store", c.platform)));
  let o = Hu(i, _g);
  for (
    r.searchParams.set("diagnostics", o);
    r.href.length > pS && o.length > 1;
  )
    ((o = Hu(o, Math.floor(o.length * 0.9))),
      r.searchParams.set("diagnostics", o));
  return r.href;
}
function Tg(i) {
  return `[${i.platform}] ${mS[i.problem]}`;
}
function ES() {
  const i = new URL(Eg);
  return (i.searchParams.set("template", Ag), i.href);
}
function AS(i, c) {
  return c
    ? `${Tg(c)}
${i}`
    : i;
}
function Gu(i) {
  if (!i || (!i.lastOkAt && !i.lastError)) return "no record";
  const c = i.lastOkAt ? `last OK ${i.lastOkAt}` : "never OK",
    r = Oo(i);
  if (r) return `${So(r)} (${c})`;
  const o = i.lastOkAt ? `OK (last ${i.lastOkAt})` : c,
    h = Uv(i);
  if (h)
    return `${o}; set aside at ${i.dismissedAt} (${_S(i.dismissedWhy)}): ${So(h)}`;
  const m = qo(i);
  return m ? `${o}; not shown yet: ${So(m)}` : o;
}
const Ah = {
  dismissed: "dismissed",
  gameGone: "game no longer listed",
  update: "update",
  storeOff: "store off",
};
function _S(i) {
  const c = typeof i == "string" ? Ah[i] : void 0;
  return typeof c == "string" ? c : Ah.dismissed;
}
function So(i) {
  const c = Hu(TS(i), yS),
    r = i.since && i.since !== i.at ? `, failing since ${i.since}` : "";
  return `${i.problem} at ${i.at}${r}${c ? `: ${c}` : ""}`;
}
function TS(i) {
  return i.detailKey && i.detail
    ? `${i.detailKey} (${i.detail})`
    : (i.detailKey ?? i.detail);
}
function Du(i, c, r) {
  return c ? (i in Yu && !mn(i, r) ? "on, no site access" : "on") : "off";
}
function CS(i) {
  return i === !0 ? "logged in" : i === !1 ? "logged out" : "login unknown";
}
async function OS(i, c, r) {
  const o = hS[i],
    [h, m, y, A] = await Promise.all([
      li([...W0]),
      gt(Ot[i]),
      gt(zu(i, "check")),
      gt(zu(i, "claim")),
    ]),
    _ = Du(o, Wh(h)[i], c);
  if (_ === "off")
    return [`${i}: off`, `  check: ${Gu(y)}`, `  claim: ${Gu(A)}`].join(`
`);
  const b = await NS(i, c);
  return [
    `${i}: ${_}, ${CS(m)}${b}`,
    `  check: ${Gu(y)}`,
    `  claim: ${Gu(A)}`,
    `  games: ${await GS(i, r)}`,
  ].join(`
`);
}
async function NS(i, c) {
  return i === D.Epic
    ? `; ${await MS(c)}`
    : i === D.Fab
      ? `; licence ${Ro(await gt(cg))}`
      : "";
}
async function MS(i) {
  const c = await li([
      "epicSalesCheck",
      "epicAndroidCheck",
      "epicIosCheck",
      zo,
    ]),
    r = fS(c[zo], new Date());
  return [
    `-100% sales ${Du("epicSalesCheck", c.epicSalesCheck !== !1, i)}`,
    `Android ${Du("epicAndroidCheck", c.epicAndroidCheck === !0, i)}`,
    `iOS ${Du("epicIosCheck", c.epicIosCheck === !0, i)}`,
    ...(r > 0
      ? [
          `signed out after a sign-in ${r} ${r === 1 ? "time" : "times"} in 14 days`,
        ]
      : []),
  ].join("; ");
}
async function GS(i, c) {
  const r = gS[i],
    [o, h] = await Promise.all([
      gt(r.games),
      r.attempts ? gt(r.attempts) : Promise.resolve(null),
    ]),
    m = (Array.isArray(o) ? o : []).filter(jS).filter((L) => !L.future),
    y = await DS(i, m);
  if (y.length === 0) return "none listed";
  const A = h && typeof h == "object" ? h : {},
    _ = y.slice(0, vS).map((L) => {
      const U = A[L.link],
        q = Mo(L, c),
        V = L.claimed
          ? "claimed"
          : L.unavailable
            ? "not available here"
            : q
              ? `skipped: ${E0(q)}`
              : typeof U == "string"
                ? `tried ${U}`
                : "not tried";
      return `${Hu(L.title, bS)}: ${V}`;
    }),
    b = y.length - _.length;
  return b > 0 ? `${_.join("; ")}; and ${b} more` : _.join("; ");
}
async function DS(i, c) {
  if (i !== D.Epic) return c;
  const [r, o] = await Promise.all([gt(lg), gt(ig)]);
  return ug(c, yh(r), yh(o));
}
function jS(i) {
  const c = i;
  return typeof c?.title == "string" && typeof c.link == "string";
}
function RS(i, c) {
  const r = Ku(i, !0);
  return `Skip rules: ${[...(r.aiDisclosed ? [`AI disclosure${mn(Zt, c) ? "" : " (no site access)"}`] : []), ...(r.mature ? ["mature content"] : []), ...(r.minPositivePercent !== null ? [`min rating ${r.minPositivePercent}%`] : []), ...(r.tags.length > 0 ? [`tags ${r.tags.join(", ")}`] : [])].join("; ") || "none"}`;
}
async function wS() {
  const {
      active: i,
      claimFrequency: c,
      claimHour: r,
      lastOpened: o,
      [Uu]: h,
      [$t]: m,
    } = await li([
      "active",
      "claimFrequency",
      "claimHour",
      "lastOpened",
      Uu,
      $t,
    ]),
    y = typeof c == "string" && c ? c : Bt.DAILY,
    A = y === Bt.DAILY ? mg(r) : null,
    _ = A === null ? y : `${y} at ${String(A).padStart(2, "0")}:00`;
  return `Schedule: ${[`${$o(i) ? "on" : "off"}, ${_}${qa(m) ? ", list only" : ""}`, `last run ${o || "never"}`, ...(h ? [`first claim at ${h}`] : []), ...(await zS())].join("; ")}`;
}
async function zS() {
  try {
    const [i, c, r, o] = await Promise.all([
        re.alarms.get(fg),
        re.alarms.get(dg),
        re.alarms.get(Cb),
        re.alarms.get(rg),
      ]),
      h = (m) => new Date(m.scheduledTime).toISOString();
    return [
      `next check ${i ? h(i) : "none"}`,
      ...(c ? [`offline retry ${h(c)}`] : []),
      ...(r ? [`first claim alarm ${h(r)}`] : []),
      ...(o ? [`unlock check ${h(o)}`] : []),
    ];
  } catch (i) {
    return [`next check unknown (${Og(i)})`];
  }
}
async function xS(i = re.permissions) {
  const c = await Yh(i),
    r = await li([...y0]),
    o = Ku(r, mn(Zt, c)),
    h = await Promise.all(Object.values(D).map((_) => OS(_, c, o))),
    m = [
      `Extension: ${re.runtime.getManifest().version}`,
      `Browser: ${navigator.userAgent}`,
      `Language: ${re.i18n.getUILanguage()}`,
      await wS(),
      `Site access: ${[...c].sort().join(", ") || "none"}`,
      RS(r, c),
      ...h,
    ].join(`
`),
    y = _g - m.length - Eh.length - 2,
    A = iS(await lS(), y);
  return A.length > 0
    ? [m, Eh, ...A].join(`
`)
    : m;
}
let Eo = !1;
async function Cg(i, c = !1) {
  if (!Eo) {
    Eo = !0;
    try {
      const r = await LS();
      c && (await Iv(AS(r, i)));
      const o = c ? ES() : SS(r, i);
      await US(o);
    } finally {
      Eo = !1;
    }
  }
}
async function LS() {
  try {
    return await xS();
  } catch (i) {
    return `Diagnostics unavailable: ${Og(i)}`;
  }
}
async function US(i) {
  try {
    await re.tabs.create({ url: i });
  } catch (c) {
    (console.error("[report] Could not open the report tab:", c),
      window.open(i, "_blank", "noopener"));
  }
}
function Og(i) {
  return i instanceof Error ? i.message : String(i);
}
function tl({ platform: i }) {
  const c = K(zu(i, "check")),
    r = K(zu(i, "claim")),
    o = K("isClaiming") === !0,
    h = qa(K($t)),
    m = te.useRef(null),
    y = te.useRef(!1),
    A = HS(Oo(c), Oo(r));
  if (!A) return null;
  const _ = O0(i, A.problem, h),
    b = A.detailKey === "healthFabTerms",
    L = A.detailKey === "healthPrimeLinkAccount" ? fb(A.game) : null,
    U = () => m.current?.close(),
    q = (R) => {
      y.current = R.target === R.currentTarget;
    },
    V = (R) => {
      y.current && R.target === R.currentTarget && U();
    },
    F = () => {
      (re.runtime
        .sendMessage({ target: "background", action: "retryEpicClaim" })
        .catch((R) =>
          console.error("Asking for Epic's claim again failed:", R),
        ),
        U());
    },
    z = () => {
      (re.runtime
        .sendMessage({
          target: "background",
          action: "dismissHealthWarning",
          data: { platform: i, at: A.at },
        })
        .catch((R) => console.error("Dismissing the warning failed:", R)),
        U());
    },
    k = () => {
      Cg({ platform: i, problem: A.problem });
    };
  return f.jsxs(f.Fragment, {
    children: [
      f.jsxs("button", {
        type: "button",
        className: "health-status",
        title: S("healthOpenDetails"),
        "aria-haspopup": "dialog",
        onClick: () => m.current?.showModal(),
        children: [f.jsx(It, { name: "warning" }), " ", Do(A.problem)],
      }),
      f.jsx("dialog", {
        ref: m,
        className: "health-dialog",
        "aria-labelledby": `health-title-${i}`,
        onPointerDown: q,
        onClick: V,
        children: f.jsxs("div", {
          className: "health-dialog__body",
          children: [
            f.jsxs("div", {
              className: "health-dialog__header",
              children: [
                f.jsxs("h2", {
                  id: `health-title-${i}`,
                  className: "health-dialog__title",
                  children: [i, ": ", Do(A.problem)],
                }),
                f.jsx("button", {
                  type: "button",
                  className: "health-dialog__close",
                  onClick: U,
                  "aria-label": S("dialogClose"),
                  title: S("dialogClose"),
                  children: f.jsx(It, { name: "close" }),
                }),
              ],
            }),
            f.jsx("p", {
              className: "health-dialog__help",
              children: Y0(A.problem, i, h, A.detailKey),
            }),
            f.jsx("p", { className: "health-dialog__detail", children: U0(A) }),
            f.jsxs("div", {
              className: "health-dialog__actions",
              children: [
                _
                  ? f.jsx("button", {
                      type: "button",
                      className: "btn btn-primary",
                      onClick: F,
                      disabled: o,
                      children: S("healthRetry"),
                    })
                  : b
                    ? f.jsx("a", {
                        className: "btn btn-primary",
                        href: hb,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: S("healthOpenFab"),
                      })
                    : L
                      ? f.jsx("a", {
                          className: "btn btn-primary",
                          href: L,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: S("gameOpenButton"),
                        })
                      : f.jsx("button", {
                          type: "button",
                          className: "btn btn-primary",
                          onClick: k,
                          children: S("reportProblem"),
                        }),
                f.jsx("button", {
                  type: "button",
                  className: "btn btn-secondary",
                  onClick: z,
                  children: S("healthDismiss"),
                }),
              ],
            }),
            (_ || b || L) &&
              f.jsxs("p", {
                className: "health-dialog__report",
                children: [
                  S("healthReportIfRepeats"),
                  " ",
                  f.jsx("button", {
                    type: "button",
                    className: "link-button",
                    onClick: k,
                    children: S("healthReportIt"),
                  }),
                ],
              }),
          ],
        }),
      }),
    ],
  });
}
function HS(i, c) {
  return !i || !c ? (i ?? c) : i.at >= c.at ? i : c;
}
const Ng =
    "https://www.epicgames.com/id/login?redirectUrl=https%3A%2F%2Fstore.epicgames.com%2Fen-US%2F",
  Mg = "https://store.steampowered.com/login/",
  Gg = "https://www.gog.com/en",
  Dg = "https://www.indiegala.com/login";
function jg(i) {
  return Uh(i) ? `https://${i}/claims/home` : "https://gaming.amazon.com/home";
}
function kS(i, c) {
  switch (i) {
    case D.Epic:
      return Ng;
    case D.Steam:
      return Mg;
    case D.Fab:
      return sg;
    case D.GOG:
      return Gg;
    case D.IndieGala:
      return Dg;
    case D.PrimeGaming:
      return jg(c);
  }
}
function YS() {
  const [i, c] = ge("steamCheck", !0),
    r = K(Ot[D.Steam]);
  return f.jsxs("div", {
    className: "platform-group",
    children: [
      f.jsx(Ie, {
        isName: !0,
        name: "Steam",
        checked: i,
        onChange: (o) => c(o.target.checked),
        trailing:
          i &&
          f.jsxs(f.Fragment, {
            children: [
              f.jsx(tl, { platform: D.Steam }),
              f.jsx(el, { state: r, loginUrl: Mg, platform: D.Steam }),
            ],
          }),
      }),
      i && f.jsx("div", { className: "sub-options", children: f.jsx(eS, {}) }),
    ],
  });
}
function BS() {
  const [i, c] = ge("epicCheck", !0),
    [r, o] = ge("epicSalesCheck", !0),
    [h, m] = ge("epicAndroidCheck", !1),
    [y, A] = ge("epicIosCheck", !1),
    [_, b] = ge("fabCheck", !1),
    [L, U] = ge(cg, "professional"),
    q = K(Ot[D.Fab]),
    V = K(Ot[D.Epic]),
    F = ya(),
    z = F.isOn("epicSalesCheck", r),
    k = F.isOn("epicAndroidCheck", h),
    R = F.isOn("epicIosCheck", y),
    Y = F.isOn("fabCheck", _);
  return f.jsxs("div", {
    className: "platform-group",
    children: [
      f.jsx(Ie, {
        isName: !0,
        name: "Epic Games",
        checked: i,
        onChange: (H) => c(H.target.checked),
        trailing:
          i &&
          f.jsxs(f.Fragment, {
            children: [
              f.jsx(tl, { platform: D.Epic }),
              f.jsx(el, { state: V, loginUrl: Ng, platform: D.Epic }),
            ],
          }),
      }),
      i &&
        f.jsxs("div", {
          className: "sub-options",
          children: [
            f.jsx(Ie, {
              name: S("epicSales"),
              id: "epic-sales",
              checked: z,
              onChange: (H) =>
                F.setWithAccess("epicSalesCheck", H.target.checked, o),
            }),
            f.jsx(Ie, {
              name: S("epicAndroid"),
              id: "epic-android",
              checked: k,
              onChange: (H) =>
                F.setWithAccess("epicAndroidCheck", H.target.checked, m),
            }),
            f.jsx(Ie, {
              name: S("epicIos"),
              id: "epic-ios",
              checked: R,
              onChange: (H) =>
                F.setWithAccess("epicIosCheck", H.target.checked, A),
            }),
            f.jsx(Ie, {
              name: S("fabAssets"),
              id: "fab-assets",
              checked: Y,
              onChange: (H) => F.setWithAccess("fabCheck", H.target.checked, b),
              trailing:
                Y &&
                f.jsxs(f.Fragment, {
                  children: [
                    f.jsx(tl, { platform: D.Fab }),
                    f.jsx(el, { state: q, loginUrl: sg, platform: D.Fab }),
                  ],
                }),
            }),
            Y &&
              f.jsxs("div", {
                className: "sub-row",
                children: [
                  f.jsx("label", {
                    htmlFor: "fab-license",
                    children: S("fabLicense"),
                  }),
                  f.jsxs("select", {
                    id: "fab-license",
                    value: Ro(L),
                    onChange: (H) => U(Ro(H.target.value)),
                    children: [
                      f.jsx("option", {
                        value: "professional",
                        children: S("fabLicenseProfessional"),
                      }),
                      f.jsx("option", {
                        value: "personal",
                        children: S("fabLicensePersonal"),
                      }),
                    ],
                  }),
                ],
              }),
            F.failedToggle &&
              f.jsx("p", {
                className: "hint hint-warn",
                role: "alert",
                children: S(
                  "accessRequestFailed",
                  Hh(F.failedToggle).join(", "),
                ),
              }),
          ],
        }),
    ],
  });
}
function KS() {
  const [i, c] = ge("gogCheck", !1),
    r = K(Ot[D.GOG]),
    o = ya(),
    h = o.isOn("gogCheck", i);
  return f.jsx("div", {
    className: "platform-group",
    children: f.jsx(Ie, {
      isName: !0,
      name: "GOG",
      checked: h,
      onChange: (m) => o.setWithAccess("gogCheck", m.target.checked, c),
      trailing:
        h &&
        f.jsxs(f.Fragment, {
          children: [
            f.jsx(tl, { platform: D.GOG }),
            f.jsx(el, { state: r, loginUrl: Gg, platform: D.GOG }),
          ],
        }),
    }),
  });
}
const qS = /\/app\/(\d+)/;
function XS(i) {
  try {
    const c = new URL(i).pathname.match(qS);
    return c ? Number(c[1]) : null;
  } catch {
    return null;
  }
}
const QS = "claimHistory",
  VS = Object.values(D),
  ZS = /^[a-z]{2}(-[a-z0-9]{2,4})?$/;
function JS(i) {
  return typeof i == "string" && VS.includes(i);
}
function IS(i) {
  try {
    const { host: c, pathname: r } = new URL(i),
      o = r.toLowerCase().split("/").filter(Boolean),
      m = o.length > 1 && ZS.test(o[0]) ? o.slice(1) : o;
    return `${c.toLowerCase()}/${m.slice(0, 2).join("/")}`;
  } catch {
    return null;
  }
}
function $S(i) {
  if (typeof i != "object" || i === null) return !1;
  const c = i;
  return (
    typeof c.title == "string" &&
    JS(c.platform) &&
    typeof c.claimedAt == "string" &&
    !Number.isNaN(Date.parse(c.claimedAt))
  );
}
function WS(i) {
  return Array.isArray(i) ? i.filter($S) : [];
}
function FS(i, c) {
  return i.reduce((r, o) => {
    const h = new Date(o.claimedAt),
      m = `${h.getFullYear()}-${h.getMonth()}`,
      y = r.at(-1);
    if (y?.key === m)
      return [...r.slice(0, -1), { ...y, records: [...y.records, o] }];
    const A = h.toLocaleDateString(c, { month: "long", year: "numeric" });
    return [...r, { key: m, label: A, records: [o] }];
  }, []);
}
function PS(i) {
  return i.reduce(
    (c, r) => new Map(c).set(r.platform, (c.get(r.platform) ?? 0) + 1),
    new Map(),
  );
}
function e1(i) {
  const c = /^[=+\-@\t\r]/.test(i) ? `'${i}` : i;
  return /[",\r\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c;
}
function t1(i) {
  return [
    "date,platform,store,title,link",
    ...i.map((r) =>
      [
        r.claimedAt.slice(0, 10),
        r.platform,
        r.store ?? "",
        r.title,
        r.link ?? "",
      ]
        .map(e1)
        .join(","),
    ),
  ].join(`\r
`);
}
const a1 = 20;
function _h(i) {
  return i
    .normalize("NFD")
    .replace(new RegExp("\\p{Diacritic}", "gu"), "")
    .toLocaleLowerCase();
}
function n1(i, c) {
  const r = _h(c.trim());
  return r === "" || _h(i).includes(r);
}
(D.Epic + "",
  D.Steam + "",
  D.Fab + "",
  D.GOG + "",
  D.IndieGala + "",
  D.PrimeGaming + "");
(D.Steam + "", D.GOG + "");
const l1 = "indieGalaLastSteamKey";
function i1() {
  const [i, c] = ge("indieGalaCheck", !1),
    [r, o] = ge("indieGalaWheelCheck", !1),
    [h] = ge("indieGalaWheelLastPrize", null),
    m = K(l1),
    y = K(Ot[D.IndieGala]),
    A = ya(),
    _ = A.isOn("indieGalaCheck", i),
    b = A.isOn("indieGalaWheelCheck", r);
  function L(U) {
    A.setWithAccess("indieGalaCheck", U, (q) => {
      (c(q), q && o(!0));
    });
  }
  return f.jsxs("div", {
    className: "platform-group",
    children: [
      f.jsx(Ie, {
        isName: !0,
        name: "IndieGala",
        checked: _,
        onChange: (U) => L(U.target.checked),
        trailing:
          _ &&
          f.jsxs(f.Fragment, {
            children: [
              f.jsx(tl, { platform: D.IndieGala }),
              f.jsx(el, { state: y, loginUrl: Dg, platform: D.IndieGala }),
            ],
          }),
      }),
      _ &&
        f.jsxs("div", {
          className: "sub-options",
          children: [
            f.jsx(Ie, {
              name: S("indieGalaWheel"),
              id: "indiegala-wheel",
              checked: b,
              onChange: (U) =>
                A.setWithAccess("indieGalaWheelCheck", U.target.checked, o),
            }),
            h &&
              f.jsx("p", {
                className: "hint",
                children: S("indieGalaLastPrize", [
                  h.label,
                  new Date(h.wonAt).toLocaleDateString(Jt()),
                ]),
              }),
            m &&
              f.jsx("p", {
                className: "hint",
                children: S(
                  m.outcome === "owned"
                    ? "indieGalaSteamKeyOwned"
                    : "indieGalaSteamKeyActivated",
                  [m.title, new Date(m.at).toLocaleDateString(Jt())],
                ),
              }),
          ],
        }),
    ],
  });
}
const u1 = "primeGamingLegacyEmail",
  c1 = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function s1(i) {
  if (typeof i != "string") return null;
  const c = i.trim();
  return c1.test(c) ? c : null;
}
function o1() {
  const [i, c] = ge("primeGamingCheck", !1),
    [r, o] = ge(lt.Epic, Fl.Epic),
    [h, m] = ge(lt.GOG, Fl.GOG),
    [y, A] = ge(lt.Windows, Fl.Windows),
    [_, b] = ge(lt.AmazonGames, Fl.AmazonGames),
    [L, U] = ge(lt.Legacy, Fl.Legacy),
    q = ya(),
    V = q.isOn("primeGamingCheck", i),
    F = q.isOn(lt.Epic, r),
    z = q.isOn(lt.GOG, h),
    k = q.isOn(lt.Windows, y),
    R = q.isOn(lt.AmazonGames, _),
    Y = q.isOn(lt.Legacy, L),
    H = !(F || z || k || R || Y),
    [J, fe] = ge(u1, ""),
    W = J.trim() !== "" && s1(J) === null,
    ae = K(Ot[D.PrimeGaming]),
    [ue] = ge(tS, null),
    je = K("epicCheck"),
    Ue = K("gogCheck"),
    $e = { [lt.Epic]: o, [lt.GOG]: m };
  function X(le) {
    q.setWithAccess("primeGamingCheck", le, (_e) => {
      if ((c(_e), !!_e))
        for (const v of P0(
          "primeGamingCheck",
          { epicCheck: je, gogCheck: Ue },
          q.granted,
        ))
          $e[v]?.(!0);
    });
  }
  const be = K(ng),
    He = Uh(be) && !q.hasGroup(be) ? be : null,
    Ke = jg(be),
    M =
      ue === !1
        ? {
            label: S("primeNoMembership"),
            title: S("primeNoMembershipTooltip"),
          }
        : null,
    [B, P] = He ? Bh(S("primeRegionalAccess", [He, xu])) : ["", ""];
  return f.jsxs("div", {
    className: "platform-group",
    children: [
      f.jsx(Ie, {
        isName: !0,
        name: "Prime Gaming",
        checked: V,
        onChange: (le) => X(le.target.checked),
        trailing:
          V &&
          f.jsxs(f.Fragment, {
            children: [
              f.jsx(tl, { platform: D.PrimeGaming }),
              f.jsx(el, {
                state: ae,
                loginUrl: Ke,
                platform: D.PrimeGaming,
                accountWarning: M,
              }),
            ],
          }),
      }),
      V &&
        He &&
        f.jsxs("p", {
          className: "hint regional-access",
          children: [
            B,
            f.jsx("button", {
              type: "button",
              className: "link-button",
              onClick: () => q.requestGroup(He),
              children: S("primeRegionalAccessButton"),
            }),
            P,
          ],
        }),
      V &&
        f.jsxs("div", {
          className: "sub-options",
          children: [
            f.jsx("p", {
              className: "hint",
              children: S("primeClaimOffersFor"),
            }),
            f.jsxs("div", {
              className: "option-grid",
              children: [
                f.jsx(Ie, {
                  isName: !0,
                  name: "Amazon Games",
                  id: "prime-amazon-games",
                  checked: R,
                  onChange: (le) =>
                    q.setWithAccess(lt.AmazonGames, le.target.checked, b),
                }),
                f.jsx(Ie, {
                  isName: !0,
                  name: "Epic",
                  id: "prime-epic",
                  checked: F,
                  onChange: (le) =>
                    q.setWithAccess(lt.Epic, le.target.checked, o),
                }),
                f.jsx(Ie, {
                  isName: !0,
                  name: "GOG",
                  id: "prime-gog",
                  checked: z,
                  onChange: (le) =>
                    q.setWithAccess(lt.GOG, le.target.checked, m),
                }),
                f.jsx(Ie, {
                  isName: !0,
                  name: "Microsoft Store",
                  id: "prime-microsoft",
                  checked: k,
                  onChange: (le) =>
                    q.setWithAccess(lt.Windows, le.target.checked, A),
                }),
                f.jsx(Ie, {
                  isName: !0,
                  name: "Legacy Games",
                  id: "prime-legacy",
                  checked: Y,
                  onChange: (le) =>
                    q.setWithAccess(lt.Legacy, le.target.checked, U),
                }),
              ],
            }),
            H &&
              f.jsx("p", {
                className: "hint hint-warn",
                children: S("primePickAtLeastOne"),
              }),
            Y &&
              f.jsxs("div", {
                className: "legacy-email",
                children: [
                  f.jsxs("span", {
                    className: "legacy-email-label",
                    children: [
                      f.jsx("label", {
                        htmlFor: "legacy-games-email",
                        children: S("legacyEmailLabel"),
                      }),
                      f.jsx(qu, { text: S("legacyEmailHint") }),
                    ],
                  }),
                  f.jsx("input", {
                    id: "legacy-games-email",
                    type: "email",
                    autoComplete: "email",
                    placeholder: S("legacyEmailPlaceholder"),
                    value: J,
                    "aria-invalid": W,
                    onChange: (le) => fe(le.target.value),
                  }),
                  W &&
                    f.jsx("p", {
                      className: "hint",
                      children: S("legacyEmailInvalid"),
                    }),
                ],
              }),
          ],
        }),
    ],
  });
}
function r1({ newGamesCount: i }) {
  const [c, r] = ge("claimFrequency", Bt.DAILY),
    [o, h] = ge("claimHour", null),
    m = K("epicCheck") !== !1;
  async function y(b) {
    (r(b),
      await Ut("claimFrequency", b),
      _({ action: "updateFrequency", target: "background" }));
  }
  async function A(b) {
    (h(b),
      await Ut("claimHour", b),
      _({ action: "updateFrequency", target: "background" }));
  }
  function _(b) {
    re.runtime.sendMessage(b);
  }
  return f.jsxs("div", {
    className: "tab-content",
    children: [
      f.jsxs("section", {
        className: "group",
        children: [
          f.jsx(Hb, {}),
          f.jsx(hg, { newCount: i, className: "switch-hint", showNext: !0 }),
          f.jsx(kb, {}),
          f.jsx(Zb, {}),
          f.jsx(Fb, {
            value: c,
            onChange: y,
            claimHour: o,
            onClaimHourChange: A,
            isEpicOn: m,
          }),
        ],
      }),
      f.jsxs("section", {
        className: "group",
        "aria-label": S("storesLabel"),
        children: [
          f.jsx(YS, {}),
          f.jsx(BS, {}),
          f.jsx(KS, {}),
          f.jsx(i1, {}),
          f.jsx(o1, {}),
        ],
      }),
    ],
  });
}
const f1 = [
  {
    id: "itch.io",
    name: "itch.io",
    category: "game",
    capability: "discover",
    hosts: ["itch.io"],
    allowSubdomains: !0,
    enabledStorageKey: "itchIoDiscoveryEnabled",
    accessToggle: "itchIoDiscoveryEnabled",
    cacheStorageKey: "itchIoGamesDiscoveryCache",
    cacheTtlMs: 360 * 60 * 1e3,
  },
  {
    id: "itch.io-assets",
    name: "itch.io assets",
    category: "asset",
    capability: "discover",
    hosts: ["itch.io"],
    allowSubdomains: !0,
    enabledStorageKey: "itchIoDiscoveryEnabled",
    accessToggle: "itchIoDiscoveryEnabled",
    cacheStorageKey: "itchIoAssetsDiscoveryCache",
    cacheTtlMs: 360 * 60 * 1e3,
  },
  {
    id: "gamerpower",
    name: "GamerPower",
    category: "game",
    capability: "discover",
    hosts: ["gamerpower.com", "www.gamerpower.com"],
    enabledStorageKey: "gamerPowerDiscoveryEnabled",
    accessToggle: "gamerPowerDiscoveryEnabled",
    cacheStorageKey: "gamerPowerDiscoveryCache",
    cacheTtlMs: 1800 * 1e3,
  },
  {
    id: "indie-game-bundles",
    name: "Indie Game Bundles",
    category: "game",
    capability: "discover",
    hosts: ["indiegamebundles.com", "www.indiegamebundles.com"],
    enabledStorageKey: "indieGameBundlesDiscoveryEnabled",
    accessToggle: "indieGameBundlesDiscoveryEnabled",
    cacheStorageKey: "indieGameBundlesDiscoveryCache",
    cacheTtlMs: 3600 * 1e3,
  },
  {
    id: "kenney-assets",
    name: "Kenney assets",
    category: "asset",
    capability: "discover",
    hosts: ["kenney.nl", "www.kenney.nl"],
    enabledStorageKey: "kenneyAssetsDiscoveryEnabled",
    accessToggle: "kenneyAssetsDiscoveryEnabled",
    cacheStorageKey: "kenneyAssetsDiscoveryCache",
    cacheTtlMs: 360 * 60 * 1e3,
  },
  {
    id: "poly-haven",
    name: "Poly Haven",
    category: "asset",
    capability: "discover",
    hosts: ["polyhaven.com", "www.polyhaven.com"],
    enabledStorageKey: "polyHavenDiscoveryEnabled",
    accessToggle: "polyHavenDiscoveryEnabled",
    cacheStorageKey: "polyHavenDiscoveryCache",
    cacheTtlMs: 360 * 60 * 1e3,
  },
];
function Fo(i) {
  return f1.find((c) => c.id === i);
}
function Rg(i, c) {
  if (typeof c != "string") return !1;
  const r = Fo(i);
  if (!r) return !1;
  try {
    const o = new URL(c);
    return (
      o.protocol === "https:" &&
      r.hosts.some(
        (h) =>
          o.hostname === h ||
          (r.allowSubdomains === !0 && o.hostname.endsWith(`.${h}`)),
      )
    );
  } catch {
    return !1;
  }
}
const d1 = new Set(["free-to-keep", "free-to-play", "unknown"]);
function m1(i, c, r, o) {
  const h = r.trim().toLocaleLowerCase();
  return i.filter((m) => {
    const y = Fo(m.providerId);
    return !y ||
      y.category !== c ||
      !o.has(m.providerId) ||
      !Rg(m.providerId, m.sourceUrl) ||
      !d1.has(m.kind)
      ? !1
      : h
        ? [
            m.title,
            m.description,
            y.name,
            m.assetCategory,
            m.licenseName,
            m.sourceUrl,
            ...(m.platforms ?? []),
            ...(m.tags ?? []),
          ].some((A) => A?.toLocaleLowerCase().includes(h))
        : !0;
  });
}
const h1 = [
  {
    enabledKey: "itchIoDiscoveryEnabled",
    legacySettingKey: "itchIoDiscovery",
    caches: [
      {
        legacyKey: "itchIoDiscovery",
        cacheKey: "itchIoGamesDiscoveryCache",
        providerId: "itch.io",
      },
      {
        legacyKey: "itchIoAssetsDiscovery",
        cacheKey: "itchIoAssetsDiscoveryCache",
        providerId: "itch.io-assets",
      },
    ],
  },
  {
    enabledKey: "gamerPowerDiscoveryEnabled",
    legacySettingKey: "gamerPowerDiscovery",
    caches: [
      {
        legacyKey: "gamerPowerDiscovery",
        cacheKey: "gamerPowerDiscoveryCache",
        providerId: "gamerpower",
      },
    ],
  },
  {
    enabledKey: "indieGameBundlesDiscoveryEnabled",
    legacySettingKey: "indieGameBundlesDiscovery",
    caches: [
      {
        legacyKey: "indieGameBundlesDiscovery",
        cacheKey: "indieGameBundlesDiscoveryCache",
        providerId: "indie-game-bundles",
      },
    ],
  },
  {
    enabledKey: "kenneyAssetsDiscoveryEnabled",
    legacySettingKey: "kenneyAssetsDiscovery",
    caches: [
      {
        legacyKey: "kenneyAssetsDiscovery",
        cacheKey: "kenneyAssetsDiscoveryCache",
        providerId: "kenney-assets",
      },
    ],
  },
  {
    enabledKey: "polyHavenDiscoveryEnabled",
    legacySettingKey: "polyHavenDiscovery",
    caches: [
      {
        legacyKey: "polyHavenDiscovery",
        cacheKey: "polyHavenDiscoveryCache",
        providerId: "poly-haven",
      },
    ],
  },
];
function g1(i) {
  return typeof i == "object" && i !== null && !Array.isArray(i);
}
function Ao(i, c) {
  return (
    g1(i) &&
    i.providerId === c &&
    typeof i.checkedAt == "string" &&
    Number.isFinite(Date.parse(i.checkedAt)) &&
    Array.isArray(i.items)
  );
}
async function y1(i) {
  for (const c of h1) {
    const [r, o] = await Promise.all([
      i.get(c.enabledKey),
      i.get(c.legacySettingKey),
    ]);
    if (typeof r != "boolean") {
      const h = c.caches.some(
        (m) => m.legacyKey === c.legacySettingKey && Ao(o, m.providerId),
      );
      await i.set(c.enabledKey, typeof o == "boolean" ? o : h);
    }
    await Promise.all(
      c.caches.map(async (h) => {
        const [m, y] = await Promise.all([
          i.get(h.cacheKey),
          h.legacyKey === c.legacySettingKey
            ? Promise.resolve(o)
            : i.get(h.legacyKey),
        ]);
        !Ao(m, h.providerId) &&
          Ao(y, h.providerId) &&
          (await i.set(h.cacheKey, y));
      }),
    );
  }
}
const p1 = "itchIoGamesDiscoveryCache",
  v1 = "itchIoAssetsDiscoveryCache",
  b1 = "gamerPowerDiscoveryCache",
  S1 = "indieGameBundlesDiscoveryCache",
  E1 = "kenneyAssetsDiscoveryCache",
  A1 = "polyHavenDiscoveryCache";
function _1({
  label: i,
  accessToggle: c,
  checked: r,
  setEnabled: o,
  providerIds: h,
  refreshErrorLabel: m,
  requestAccess: y,
}) {
  const A = h.join(",");
  return (
    te.useEffect(() => {
      r &&
        re.runtime
          .sendMessage({
            target: "background",
            action: "refreshProviders",
            data: { providerIds: A.split(",") },
          })
          .catch((_) => console.error(`Refreshing ${m} discovery failed:`, _));
    }, [r, A, m]),
    f.jsx(Ie, {
      id: `discovery-${c}`,
      isName: !0,
      name: i,
      checked: r,
      onChange: (_) => y(c, _.target.checked, o),
    })
  );
}
function T1() {
  const [i, c] = te.useState(""),
    [r, o] = te.useState("game"),
    [h, m] = te.useState(!1),
    [y, A] = te.useState(!1),
    [_, b] = ge("itchIoDiscoveryEnabled", !1),
    [L, U] = ge("gamerPowerDiscoveryEnabled", !1),
    [q, V] = ge("indieGameBundlesDiscoveryEnabled", !1),
    [F, z] = ge("kenneyAssetsDiscoveryEnabled", !1),
    [k, R] = ge("polyHavenDiscoveryEnabled", !1),
    Y = K(p1),
    H = K(v1),
    J = K(b1),
    fe = K(S1),
    W = K(E1),
    ae = K(A1),
    ue = ya();
  te.useEffect(() => {
    let X = !0;
    return (
      y1({ get: (be) => gt(be), set: (be, He) => Ut(be, He) })
        .then(() => {
          X && m(!0);
        })
        .catch((be) => {
          (console.error("Migrating provider discovery settings failed:", be),
            X && (A(!0), m(!0)));
        }),
      () => {
        X = !1;
      }
    );
  }, []);
  const je = [
      {
        label: "itch.io",
        accessToggle: "itchIoDiscoveryEnabled",
        checked: h && ue.isOn("itchIoDiscoveryEnabled", _),
        setEnabled: b,
        providerIds: ["itch.io", "itch.io-assets"],
        refreshErrorLabel: "itch.io",
      },
      {
        label: "GamerPower",
        accessToggle: "gamerPowerDiscoveryEnabled",
        checked: h && ue.isOn("gamerPowerDiscoveryEnabled", L),
        setEnabled: U,
        providerIds: ["gamerpower"],
        refreshErrorLabel: "GamerPower",
      },
      {
        label: "Indie Game Bundles",
        accessToggle: "indieGameBundlesDiscoveryEnabled",
        checked: h && ue.isOn("indieGameBundlesDiscoveryEnabled", q),
        setEnabled: V,
        providerIds: ["indie-game-bundles"],
        refreshErrorLabel: "Indie Game Bundles",
      },
      {
        label: "Kenney",
        accessToggle: "kenneyAssetsDiscoveryEnabled",
        checked: h && ue.isOn("kenneyAssetsDiscoveryEnabled", F),
        setEnabled: z,
        providerIds: ["kenney-assets"],
        refreshErrorLabel: "Kenney",
      },
      {
        label: "Poly Haven",
        accessToggle: "polyHavenDiscoveryEnabled",
        checked: h && ue.isOn("polyHavenDiscoveryEnabled", k),
        setEnabled: R,
        providerIds: ["poly-haven"],
        refreshErrorLabel: "Poly Haven",
      },
    ],
    Ue = te.useMemo(
      () => new Set(je.filter((X) => X.checked).flatMap((X) => X.providerIds)),
      [_, L, q, F, k, ue.granted, h],
    ),
    $e = te.useMemo(
      () =>
        m1(
          [
            ...(Y?.items ?? []),
            ...(H?.items ?? []),
            ...(J?.items ?? []),
            ...(fe?.items ?? []),
            ...(W?.items ?? []),
            ...(ae?.items ?? []),
          ],
          r,
          i,
          Ue,
        ).sort((X, be) => X.title.localeCompare(be.title)),
      [Y, H, J, fe, W, ae, r, i, Ue],
    );
  return f.jsxs("div", {
    className: "tab-content discovery-view",
    children: [
      y &&
        f.jsx("p", {
          className: "discovery-unverified",
          role: "alert",
          children: S("discoveryStorageError"),
        }),
      f.jsxs("section", {
        className: "group discovery-sources",
        "aria-label": S("discoverySources"),
        children: [
          f.jsx("h2", { children: S("discoverySources") }),
          f.jsx("div", {
            className: "discovery-source-list",
            children: je.map((X) =>
              f.jsx(
                _1,
                { ...X, requestAccess: ue.setWithAccess },
                X.accessToggle,
              ),
            ),
          }),
        ],
      }),
      f.jsxs("section", {
        className: "group",
        children: [
          f.jsx("h2", { children: S("discoveryTab") }),
          f.jsx("input", {
            className: "discovery-search",
            type: "search",
            value: i,
            onChange: (X) => c(X.target.value),
            placeholder: S("discoverySearch"),
            "aria-label": S("discoverySearch"),
          }),
          f.jsxs("div", {
            className: "discovery-categories",
            role: "group",
            "aria-label": S("discoveryCategories"),
            children: [
              f.jsx("button", {
                type: "button",
                className: r === "game" ? "active" : "",
                "aria-pressed": r === "game",
                onClick: () => o("game"),
                children: S("discoveryGames"),
              }),
              f.jsx("button", {
                type: "button",
                className: r === "asset" ? "active" : "",
                "aria-pressed": r === "asset",
                onClick: () => o("asset"),
                children: S("discoveryAssets"),
              }),
            ],
          }),
          $e.length === 0
            ? f.jsx("p", {
                className: "discovery-empty",
                children: S("discoveryNoResults"),
              })
            : f.jsx("ul", {
                className: "discovery-results",
                children: $e.map((X) => {
                  const be =
                    X.licenseUrl && Rg(X.providerId, X.licenseUrl)
                      ? X.licenseUrl
                      : void 0;
                  return f.jsxs(
                    "li",
                    {
                      className: "discovery-item",
                      children: [
                        f.jsxs("div", {
                          className: "discovery-item-heading",
                          children: [
                            f.jsx("a", {
                              href: X.sourceUrl,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              translate: "no",
                              children: X.title,
                            }),
                            f.jsx("span", {
                              className: "discovery-provider",
                              translate: "no",
                              children: Fo(X.providerId)?.name,
                            }),
                          ],
                        }),
                        X.description &&
                          f.jsx("p", { children: X.description }),
                        !!X.platforms?.length &&
                          f.jsx("p", { children: X.platforms.join(", ") }),
                        !!X.tags?.length &&
                          f.jsx("p", { children: X.tags.join(", ") }),
                        r === "game" &&
                          X.kind === "unknown" &&
                          f.jsx("p", {
                            className: "discovery-unverified",
                            children: S("discoveryOfferUnknown"),
                          }),
                        r === "asset" &&
                          !be &&
                          f.jsx("p", {
                            className: "discovery-unverified",
                            children: S("discoveryLicenseUnknown"),
                          }),
                        (X.publishedAt || X.deadline || be) &&
                          f.jsxs("div", {
                            className: "discovery-item-meta",
                            children: [
                              X.publishedAt &&
                                f.jsx("span", { children: X.publishedAt }),
                              X.deadline &&
                                f.jsx("span", { children: X.deadline }),
                              be &&
                                f.jsx("a", {
                                  href: be,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  children:
                                    X.licenseName ??
                                    S("discoveryLicenseDetails"),
                                }),
                            ],
                          }),
                      ],
                    },
                    `${X.providerId}:${X.id}`,
                  );
                }),
              }),
        ],
      }),
    ],
  });
}
const C1 = "claimed-games.csv";
function O1(i) {
  const c = URL.createObjectURL(
      new Blob(["\uFEFF" + t1(i)], { type: "text/csv;charset=utf-8" }),
    ),
    r = document.createElement("a");
  ((r.href = c),
    (r.download = C1),
    document.body.append(r),
    r.click(),
    r.remove(),
    setTimeout(() => URL.revokeObjectURL(c), 1e4));
}
function Th({ record: i, onHide: c, onUnhide: r }) {
  const o = te.useId();
  return f.jsxs("li", {
    className: "game-card claimed-card",
    children: [
      f.jsx($h, { img: i.img ?? "" }),
      f.jsxs("div", {
        className: "game-body",
        children: [
          f.jsxs("div", {
            className: "game-row",
            children: [
              f.jsx("p", {
                className: "game-title",
                id: o,
                translate: "no",
                children: i.link
                  ? f.jsx("a", {
                      className: "game-link",
                      href: i.link,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      dir: "auto",
                      children: i.title,
                    })
                  : f.jsx("span", { dir: "auto", children: i.title }),
              }),
              c && f.jsx(Lu, { isHidden: !1, onClick: c, titleId: o }),
              r && f.jsx(Lu, { isHidden: !0, onClick: r, titleId: o }),
            ],
          }),
          f.jsxs("div", {
            className: "game-row game-foot game-meta",
            children: [
              f.jsx("span", {
                className: "game-store",
                translate: "no",
                children: Qh(i),
              }),
              f.jsx("span", { children: x0(i) }),
            ],
          }),
        ],
      }),
    ],
  });
}
const Ch = (i, c) =>
  `${i.claimedAt}|${i.platform}|${i.store ?? ""}|${i.title}|${c}`;
function N1() {
  const i = WS(K(QS)),
    c = xh(K("counter")),
    [r, o] = ge(_0, ai),
    [h, m] = te.useState(""),
    y = i.length >= a1,
    A = Kh(i),
    { hidden: _, hide: b, unhide: L } = Wo(),
    [U, q] = te.useState(!1),
    V = i.filter((H) => ci(H, r) && (!y || n1(H.title, h))),
    F = V.filter((H) => !ni(H, _)),
    z = V.filter((H) => ni(H, _)),
    k = y && h.trim() !== "" && V.length === 0,
    R = !k && i.length > 0 && V.length === 0,
    Y = c > i.length;
  return f.jsxs("div", {
    className: "tab-content",
    children: [
      i.length === 0 &&
        f.jsx("p", { className: "empty-state", children: S("claimedEmpty") }),
      y &&
        f.jsx("input", {
          type: "search",
          className: "claimed-search",
          placeholder: S("claimedSearchLabel"),
          "aria-label": S("claimedSearchLabel"),
          value: h,
          onChange: (H) => m(H.target.value),
        }),
      Xh(A, r) &&
        f.jsx("div", {
          className: "filter-bar",
          children: f.jsx(ag, {
            platforms: A,
            visiblePlatforms: r,
            onChange: o,
            totals: PS(i),
          }),
        }),
      k &&
        f.jsx("p", {
          className: "empty-state",
          children: S("claimedSearchEmpty"),
        }),
      R &&
        f.jsx("p", {
          className: "empty-state",
          children: S("gamesFilterEmpty"),
        }),
      FS(F, Jt()).map((H) =>
        f.jsxs(
          "section",
          {
            className: "claimed-month",
            "aria-label": H.label,
            children: [
              f.jsx("h2", { className: "section-heading", children: H.label }),
              f.jsx("ul", {
                className: "game-list",
                children: H.records.map((J, fe) =>
                  f.jsx(Th, { record: J, onHide: () => b(J) }, Ch(J, fe)),
                ),
              }),
            ],
          },
          H.key,
        ),
      ),
      z.length > 0 &&
        f.jsx(jo, {
          title: S("hiddenTitle", String(z.length)),
          tip: S("hiddenTip"),
          as: "ul",
          isOpen: U,
          onToggle: () => q(!U),
          children: z.map((H, J) =>
            f.jsx(Th, { record: H, onUnhide: () => L(H) }, Ch(H, J)),
          ),
        }),
      (Y || i.length > 0) &&
        f.jsxs("div", {
          className: "claimed-footer",
          children: [
            Y &&
              f.jsx("p", {
                className: "hint",
                children: S("claimedOlderNote"),
              }),
            i.length > 0 &&
              f.jsx("button", {
                type: "button",
                className: "link-button",
                onClick: () => O1(i),
                children: S("claimedExport"),
              }),
          ],
        }),
    ],
  });
}
function M1() {
  return f.jsxs("footer", {
    className: "app-footer",
    children: [
      f.jsx("a", {
        href: "https://github.com/spin311/epic-free-games-claim",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "GitHub",
      }),
      f.jsx("button", {
        type: "button",
        className: "link-button",
        onClick: () => {
          Cg();
        },
        children: S("reportProblemFooter"),
      }),
      f.jsx("a", {
        href: Ka("https://svitspindler.com/contact"),
        target: "_blank",
        rel: "noopener noreferrer",
        children: S("footerContact"),
      }),
    ],
  });
}
const G1 =
    "https://svitspindler.com/donate?src=epic-free-games-claim-popup#how-to-donate",
  D1 = 1e3;
function j1(i) {
  const [, c] = te.useState(0);
  te.useEffect(() => {
    if (!i) return;
    const r = setInterval(() => c((o) => o + 1), D1);
    return () => clearInterval(r);
  }, [i]);
}
function R1({ isReady: i, showSponsor: c, onOpenClaimed: r }) {
  const o = K("counter") ?? 0,
    h = K("isClaiming") === !0,
    m = qa(K($t)),
    y = r0(K(o0)),
    A = K(f0),
    _ = M0(A, new Date());
  return (
    j1(_ !== null),
    f.jsxs("header", {
      className: "app-header",
      children: [
        f.jsx("img", { className: "app-logo", src: "/icon/48.png", alt: "" }),
        f.jsxs("div", {
          className: "app-title",
          children: [
            f.jsx("h1", { children: "Free Digital Content Claimer" }),
            f.jsxs("p", {
              children: [
                i &&
                  f.jsx("button", {
                    type: "button",
                    className: "header-claimed",
                    onClick: r,
                    children: j0(o),
                  }),
                _
                  ? f.jsxs("span", {
                      className: "app-claiming",
                      children: [
                        _,
                        " ",
                        f.jsx(qu, { text: S("headerNextEpicGameTip") }),
                      ],
                    })
                  : h &&
                    f.jsx("span", {
                      className: "app-claiming",
                      children: N0(m, y),
                    }),
              ],
            }),
          ],
        }),
        c &&
          f.jsxs("a", {
            href: Ka(G1),
            className: "sponsor-button",
            target: "_blank",
            rel: "noopener noreferrer",
            title: S("sponsorPillTooltip"),
            children: [f.jsx(It, { name: "heart" }), " ", S("sponsorPill")],
          }),
      ],
    })
  );
}
const xo = "reviewPrompt",
  Lo = "reviewPromptAnsweredAt",
  w1 = 3,
  Oh = "mndghaafpgiinfecbbbcppppiblmjepk",
  Nh = "gbalfnahflaihgdommibmfopogdgcnjn",
  Mh = "kdpjfdliondhdcphmnbeipkjfeikdoej",
  z1 =
    "https://addons.mozilla.org/firefox/addon/free-game-claime-steam-epic/reviews/",
  x1 = new Map([
    [
      Oh,
      `https://chromewebstore.google.com/detail/free-game-claimer-for-ste/${Oh}/reviews`,
    ],
    [
      Nh,
      `https://microsoftedge.microsoft.com/addons/detail/free-game-claimer/${Nh}`,
    ],
    [Mh, `https://addons.opera.com/extensions/details/app_id/${Mh}`],
  ]);
function wg({ isFirefox: i, extensionId: c }) {
  return i ? z1 : (x1.get(c) ?? null);
}
function L1(i) {
  return i === "rated" || i === "dismissed";
}
function U1(i, c, r) {
  return L1(c) || !Number.isFinite(i) || i < w1 ? !1 : wg(r) !== null;
}
async function Uo(i, c = Date.now()) {
  await Bo({ [xo]: i, [Lo]: c });
}
async function H1(i, c) {
  try {
    await Uo("rated");
  } catch (r) {
    console.error("Could not store the review answer", r);
  }
  await c(i);
}
const k1 = "https://github.com/spin311/epic-free-games-claim/issues/new";
function Y1({ claimedCount: i, onAnswered: c }) {
  const r = () => {
      (c(), Uo("dismissed"));
    },
    o = () => {
      const h = wg({ isFirefox: !1, extensionId: re.runtime.id });
      (c(), h ? H1(h, (m) => re.tabs.create({ url: m })) : Uo("rated"));
    };
  return f.jsxs("section", {
    className: "prompt-card",
    "aria-labelledby": "review-prompt-title",
    children: [
      f.jsx("h2", {
        id: "review-prompt-title",
        children: S("reviewPromptTitle"),
      }),
      f.jsx("p", { children: ui("reviewPromptBody", i) }),
      f.jsxs("div", {
        className: "prompt-actions",
        children: [
          f.jsx("button", {
            type: "button",
            className: "btn btn-primary",
            onClick: o,
            children: S("reviewPromptRate"),
          }),
          f.jsx("button", {
            type: "button",
            className: "btn btn-quiet",
            onClick: r,
            children: S("promptNotNow"),
          }),
          f.jsx("a", {
            href: k1,
            className: "prompt-link",
            target: "_blank",
            rel: "noopener noreferrer",
            children: S("reviewPromptReport"),
          }),
        ],
      }),
    ],
  });
}
const Xu = "4.4",
  Ho = "whatsNewSeen",
  B1 = "https://svitspindler.com/free-game-claimer#whats-new";
function K1(i) {
  return i !== Xu;
}
async function q1() {
  await Ut(Ho, Xu);
}
function X1() {
  return S("whatsNewTitle", Xu);
}
function Q1() {
  return [
    S("whatsNewFabAssets", S("fabAssets")),
    S("whatsNewHideGames"),
    S("whatsNewDismiss"),
  ];
}
const ju = "sponsorPrompt",
  Ru = "sponsorPromptAnsweredAt",
  ku = "sponsorPromptClaimed",
  wu = "promptFirstShown",
  zg = `whatsNew@${Xu}`,
  al = 1440 * 60 * 1e3,
  xg = 10,
  V1 = 7 * al,
  Lg = 14 * al,
  Z1 = 120 * al,
  J1 = 180 * al,
  I1 = 20,
  $1 = 30 * al,
  W1 = 3 * al,
  F1 =
    "https://svitspindler.com/donate?src=epic-free-games-claim-milestone#how-to-donate",
  Gh =
    "https://svitspindler.com/donate?src=epic-free-games-claim-whats-new#how-to-donate";
function Ug(i) {
  return i === "clicked" || i === "dismissed";
}
function Qu(i, c) {
  return typeof i == "number" && i <= c;
}
function Po(i, c, r) {
  const o = typeof i == "object" && i !== null ? i[c] : void 0;
  return Qu(o, r) ? o : null;
}
function _o(i, c, r, o = W1) {
  const h = Po(i, c, r);
  return h !== null && r - h >= o;
}
function P1({
  claimedCount: i,
  sponsorAnswer: c,
  sponsorAnsweredAt: r,
  sponsorClaimed: o,
  firstShown: h,
  now: m,
}) {
  if (!Number.isFinite(i) || i < xg) return !1;
  const y = Ug(c),
    A = Qu(r, m) ? r : null;
  if (y && A === null) return !1;
  const _ = Po(h, "sponsor", m);
  if (!y && _ === null) return !0;
  const b = y && (A ?? 0) >= (_ ?? 0);
  if (!b && m - (_ ?? 0) < Lg) return !0;
  const L = b && c === "clicked" ? J1 : Z1,
    U = Math.max(A ?? 0, _ ?? 0),
    q = typeof o == "number" ? o : 0;
  return m - U >= L && i - q >= I1;
}
function eE(i) {
  const {
    claimedCount: c,
    reviewAnswer: r,
    reviewAnsweredAt: o,
    sponsorAnsweredAt: h,
    whatsNewSeen: m,
    welcomePending: y,
    firstShown: A,
    now: _,
    env: b,
  } = i;
  if (y === !0) return "welcome";
  if (K1(m) && !_o(A, zg, _)) return "whatsNew";
  const L = P1(i);
  return U1(c, r, b) && !_o(A, "review", _, $1)
    ? L && _o(A, "review", _)
      ? "sponsor"
      : Dh(h, _)
        ? null
        : "review"
    : L && !Dh(o, _)
      ? "sponsor"
      : null;
}
function Dh(i, c) {
  return Qu(i, c) && c - i < V1;
}
function Hg(i) {
  return i >= xg;
}
function tE(i, c) {
  return i === "whatsNew" ? Hg(c) : i !== null;
}
async function aE(i, c, r, o = Date.now()) {
  if (i === null || i === "welcome") return;
  const h = i === "whatsNew" ? zg : i,
    m = Po(c, h, o),
    y = i === "sponsor" && m !== null && o - m >= Lg;
  if (m !== null && !y) return;
  const A = typeof c == "object" && c !== null ? c : {};
  await Bo({ [wu]: { ...A, [h]: o }, ...(i === "sponsor" && { [ku]: r }) });
}
async function er(i, c, r = Date.now()) {
  await Bo({ [ju]: i, [Ru]: r, [ku]: c });
}
async function nE(i, c, r, o = Date.now()) {
  !Ug(i) || Qu(c, o) || (await er(i, r, o));
}
async function kg(i, c, r = F1) {
  try {
    await er("clicked", i);
  } catch (o) {
    console.error("Could not store the sponsor answer", o);
  }
  await c(Ka(r));
}
function lE({ claimedCount: i, onAnswered: c }) {
  const r = () => {
      (c(), kg(i, (y) => re.tabs.create({ url: y })));
    },
    o = () => {
      (c(), er("dismissed", i));
    },
    [h, m] = Bh(ui("sponsorCardTitle", i, [xu]));
  return f.jsxs("section", {
    className: "prompt-card sponsor-card",
    "aria-labelledby": "sponsor-prompt-title",
    children: [
      f.jsxs("h2", {
        id: "sponsor-prompt-title",
        children: [
          h,
          f.jsx("strong", { className: "prompt-count", children: i }),
          m,
        ],
      }),
      f.jsx("p", { children: S("sponsorCardBody") }),
      f.jsxs("div", {
        className: "prompt-actions",
        children: [
          f.jsxs("button", {
            type: "button",
            className: "btn btn-sponsor",
            onClick: r,
            children: [
              f.jsx(It, { name: "heart" }),
              " ",
              S("sponsorCardButton"),
            ],
          }),
          f.jsx("button", {
            type: "button",
            className: "btn btn-quiet",
            onClick: o,
            children: S("promptNotNow"),
          }),
        ],
      }),
    ],
  });
}
const iE = "https://svitspindler.com/free-game-claimer#setup",
  ko = "welcomePending";
async function uE() {
  await Ut(ko, !1);
}
function cE({ onAnswered: i }) {
  const c = K("isClaiming") === !0,
    r = $o(K("active")),
    o = K(Uu),
    h = c
      ? S("welcomeFirstClaimRunning")
      : r
        ? K0(o, new Date())
        : S("welcomeAutoClaimOff"),
    m = () => {
      (i(),
        uE().catch((A) =>
          console.error("Could not store the welcome card as answered", A),
        ));
    },
    y = () => {
      const A = { action: "claim", target: "background" };
      (re.runtime.sendMessage(A), m());
    };
  return f.jsxs("section", {
    className: "prompt-card welcome-card",
    "aria-labelledby": "welcome-title",
    children: [
      f.jsx("h2", { id: "welcome-title", children: S("welcomeTitle") }),
      f.jsx("p", { children: S("welcomeText") }),
      h && f.jsx("p", { className: "welcome-status", children: h }),
      f.jsxs("div", {
        className: "prompt-actions",
        children: [
          f.jsx("button", {
            type: "button",
            className: "btn btn-primary",
            onClick: y,
            disabled: c,
            children: S("claimNowButton"),
          }),
          f.jsx("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: m,
            children: S("welcomeGotIt"),
          }),
          f.jsx("a", {
            href: Ka(iE),
            className: "prompt-link",
            target: "_blank",
            rel: "noopener noreferrer",
            children: S("welcomeHowItWorks"),
          }),
        ],
      }),
    ],
  });
}
function sE({ claimedCount: i, onAnswered: c }) {
  const r = () => {
      (c(),
        q1().catch((h) =>
          console.error("Could not store What's new as seen", h),
        ));
    },
    o = (h) => {
      (h.preventDefault(), kg(i, (m) => re.tabs.create({ url: m }), Gh));
    };
  return f.jsxs("section", {
    className: "prompt-card whats-new-card",
    "aria-labelledby": "whats-new-title",
    children: [
      f.jsx("h2", { id: "whats-new-title", children: X1() }),
      f.jsx("ul", {
        className: "whats-new-list",
        children: Q1().map((h) => f.jsx("li", { children: h }, h)),
      }),
      f.jsxs("div", {
        className: "prompt-actions",
        children: [
          f.jsx("button", {
            type: "button",
            className: "btn btn-primary",
            onClick: r,
            children: S("whatsNewGotIt"),
          }),
          f.jsx("a", {
            href: Ka(B1),
            className: "prompt-link",
            target: "_blank",
            rel: "noopener noreferrer",
            children: S("whatsNewReadMore"),
          }),
          Hg(i) &&
            f.jsx("a", {
              href: Ka(Gh),
              className: "prompt-link",
              target: "_blank",
              rel: "noopener noreferrer",
              onClick: o,
              children: S("sponsorPill"),
            }),
        ],
      }),
    ],
  });
}
function oE() {
  const i = Jo(),
    c = {
      [D.Steam]: K(Ot[D.Steam]),
      [D.Epic]: K(Ot[D.Epic]),
      [D.Fab]: K(Ot[D.Fab]),
      [D.GOG]: K(Ot[D.GOG]),
      [D.IndieGala]: K(Ot[D.IndieGala]),
      [D.PrimeGaming]: K(Ot[D.PrimeGaming]),
    };
  return eb(i, c);
}
function rE() {
  const i = qa(K($t)),
    c = K(Fh),
    r = new Date(),
    o = oE().filter((A) => Ph(i, c, A, r)),
    h = K(ng),
    m = K(zo);
  if (o.length === 0) return null;
  const y = dS(m, new Date());
  return f.jsx("ul", {
    className: "sign-in-notice",
    children: o.map((A) =>
      f.jsxs(
        "li",
        {
          children: [
            f.jsx(It, { name: "warning", className: "sign-in-notice__icon" }),
            f.jsxs("span", {
              children: [
                S("signedOutNotice", A),
                " ",
                f.jsx("a", {
                  href: kS(A, h),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  onClick: () => bg(A),
                  children: S("loginLogIn"),
                }),
                A === D.Epic &&
                  y &&
                  f.jsxs("span", {
                    className: "sign-in-notice__hint",
                    children: [
                      S("epicSignOutHint"),
                      " ",
                      f.jsx("a", {
                        href: Ka(oS),
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: S("epicSignOutHintLink"),
                      }),
                    ],
                  }),
              ],
            }),
          ],
        },
        A,
      ),
    ),
  });
}
function fE(i) {
  return i.platform === "IndieGala"
    ? {
        hint: S("pendingIndieGalaKeyNotRead"),
        link: S("pendingOpenOnIndieGala"),
      }
    : { hint: S("pendingAmazonCodeNotRead"), link: S("pendingOpenOnAmazon") };
}
function dE() {
  const i = K(Qo) ?? [],
    [c, r] = te.useState(null);
  if (i.length === 0) return null;
  async function o(m) {
    try {
      (await navigator.clipboard.writeText(m),
        r(m),
        setTimeout(() => r((y) => (y === m ? null : y)), 1500));
    } catch (y) {
      console.error("[popup] clipboard copy failed:", y);
    }
  }
  function h(m) {
    t0(m);
  }
  return f.jsxs("div", {
    className: "pending-redemptions",
    children: [
      f.jsx("p", {
        className: "pending-redemptions-title",
        children: S("pendingTitle"),
      }),
      i.map((m) => {
        const y = ti(m),
          A = fE(m),
          _ = B0(m);
        return f.jsxs(
          "div",
          {
            className: "pending-redemption",
            children: [
              f.jsxs("div", {
                className: "pending-redemption-info",
                children: [
                  f.jsxs("p", {
                    className: "pending-redemption-title",
                    children: [
                      f.jsx("span", {
                        className: "pending-redemption-name",
                        translate: "no",
                        dir: "auto",
                        children: m.title,
                      }),
                      f.jsxs("span", {
                        className: "pending-redemption-platform",
                        children: [" ", S("pendingStore", m.platform)],
                      }),
                    ],
                  }),
                  m.code
                    ? f.jsx("code", {
                        className: "pending-redemption-code",
                        dir: "ltr",
                        children: m.code,
                      })
                    : f.jsx("p", { className: "hint", children: A.hint }),
                  _ && f.jsx("p", { className: "hint", children: _ }),
                ],
              }),
              f.jsxs("div", {
                className: "pending-redemption-actions",
                children: [
                  m.code &&
                    f.jsx("button", {
                      type: "button",
                      onClick: () => o(m.code),
                      children:
                        c === m.code ? S("pendingCopied") : S("pendingCopy"),
                    }),
                  Zv(m.redeemUrl) &&
                    f.jsx("a", {
                      href: m.redeemUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      children: m.code
                        ? S(
                            m.platform === "Steam"
                              ? "pendingActivate"
                              : "pendingTryAgain",
                          )
                        : A.link,
                    }),
                  f.jsx("button", {
                    type: "button",
                    onClick: () => h(y),
                    "aria-label": S("pendingDismiss"),
                    children: f.jsx(It, { name: "close" }),
                  }),
                ],
              }),
            ],
          },
          y,
        );
      }),
    ],
  });
}
function mE() {
  const [i, c] = te.useState(void 0),
    [r, o] = te.useState(0);
  te.useEffect(() => {
    li(["counter", xo, Lo, ju, Ru, ku, wu, Ho, ko])
      .then((m) => {
        const y = typeof m.counter == "number" ? m.counter : 0;
        o(y);
        const A = eE({
          claimedCount: y,
          reviewAnswer: m[xo],
          reviewAnsweredAt: m[Lo],
          sponsorAnswer: m[ju],
          sponsorAnsweredAt: m[Ru],
          sponsorClaimed: m[ku],
          firstShown: m[wu],
          whatsNewSeen: m[Ho],
          welcomePending: m[ko],
          now: Date.now(),
          env: { isFirefox: !1, extensionId: re.runtime.id },
        });
        (c(A),
          Promise.all([aE(A, m[wu], y), nE(m[ju], m[Ru], y)]).catch((_) =>
            console.error("Could not store when the card was shown", _),
          ));
      })
      .catch(() => c(null));
  }, []);
  const h = te.useCallback(() => c(null), []);
  return { choice: i, claimedCount: r, answered: h };
}
function hE(i) {
  const [c, r] = te.useState(null),
    o = te.useRef(Promise.resolve()),
    h = i.filter((A) => !A.future).map(ph),
    m = h.join(`
`);
  (te.useEffect(() => {
    let A = !0;
    return (
      gt(vo).then(
        (_) => {
          A &&
            r(
              Array.isArray(_)
                ? new Set(_.filter((b) => typeof b == "string"))
                : "all",
            );
        },
        (_) => console.error("Reading the games already seen failed:", _),
      ),
      () => {
        A = !1;
      }
    );
  }, []),
    te.useEffect(() => {
      c !== null &&
        (o.current = o.current
          .then(async () => {
            const A = bb(await gt(vo), h);
            A && (await Ut(vo, A));
          })
          .catch((A) => console.error("Saving the games seen failed:", A)));
    }, [c, m]));
  const y = (A) => !A.future && c instanceof Set && !c.has(ph(A));
  return { isNew: y, count: i.filter(y).length };
}
function gE(i) {
  const c = te.useRef(new Map()),
    r = i.join(`
`);
  te.useEffect(() => {
    for (const o of i) {
      if (!/^https?:\/\//.test(o) || c.current.has(o)) continue;
      const h = new Image();
      ((h.src = o), c.current.set(o, h));
    }
  }, [r]);
}
function yE() {
  const [i, c] = ge("activeTab", Ze.MAIN),
    { choice: r, claimedCount: o, answered: h } = mE(),
    m = yb(),
    y = T0(K(qh)),
    { hidden: A } = Wo(),
    _ = hE(wo(m, y, A));
  gE(m.map((L) => Ih(L.img)));
  const b = i === Ze.MAIN ? _.count : 0;
  return (
    te.useEffect(() => {
      n0().catch((L) => console.error("Clearing the badge failed:", L));
    }, []),
    te.useEffect(() => {
      re.runtime
        .sendMessage({ target: "background", action: "recheckLogins" })
        .catch(() => {});
    }, []),
    f.jsxs("div", {
      className: "App",
      children: [
        f.jsx(R1, {
          isReady: r !== void 0,
          showSponsor: !tE(r, o),
          onOpenClaimed: () => c(Ze.CLAIMED),
        }),
        r === "welcome" && f.jsx(cE, { onAnswered: h }),
        r === "whatsNew" && f.jsx(sE, { claimedCount: o, onAnswered: h }),
        r === "review" && f.jsx(Y1, { claimedCount: o, onAnswered: h }),
        r === "sponsor" && f.jsx(lE, { claimedCount: o, onAnswered: h }),
        l0(),
        f.jsx(rE, {}),
        f.jsx(dE, {}),
        f.jsxs("nav", {
          className: "tabs",
          "aria-label": S("tabsLabel"),
          children: [
            f.jsx("button", {
              type: "button",
              onClick: () => c(Ze.MAIN),
              className: i === Ze.MAIN ? "active" : "",
              "aria-current": i === Ze.MAIN ? "page" : void 0,
              children: S("settingsTab"),
            }),
            f.jsx("button", {
              type: "button",
              onClick: () => c(Ze.DISCOVERY),
              className: i === Ze.DISCOVERY ? "active" : "",
              "aria-current": i === Ze.DISCOVERY ? "page" : void 0,
              children: S("discoveryTab"),
            }),
            f.jsxs("button", {
              type: "button",
              onClick: () => c(Ze.FREE_GAMES),
              className: i === Ze.FREE_GAMES ? "active" : "",
              "aria-current": i === Ze.FREE_GAMES ? "page" : void 0,
              "aria-label":
                b > 0
                  ? `${S("freeGamesTab")}, ${ui("newGamesCount", b)}`
                  : void 0,
              children: [
                S("freeGamesTab"),
                b > 0 && f.jsx("span", { className: "tab-count", children: b }),
              ],
            }),
            f.jsx("button", {
              type: "button",
              onClick: () => c(Ze.CLAIMED),
              className: i === Ze.CLAIMED ? "active" : "",
              "aria-current": i === Ze.CLAIMED ? "page" : void 0,
              children: S("claimedTab"),
            }),
          ],
        }),
        i === Ze.MAIN && f.jsx(r1, { newGamesCount: _.count }),
        i === Ze.DISCOVERY && f.jsx(T1, {}),
        i === Ze.FREE_GAMES && f.jsx(Ub, { freeGames: m, newGames: _ }),
        i === Ze.CLAIMED && f.jsx(N1, {}),
        f.jsx(M1, {}),
      ],
    })
  );
}
function Yg(i) {
  return /\bAndroid\b/.test(i);
}
function pE(i) {
  return /\biPhone\b/.test(i);
}
function vE(i, c, r) {
  const o = (h) => {
    if (h.defaultPrevented) return;
    const m = bE(h.target);
    m &&
      (h.preventDefault(),
      c(m).then(r, (y) => {
        console.error("Could not open the link in a tab:", y);
      }));
  };
  return (
    i.addEventListener("click", o),
    () => i.removeEventListener("click", o)
  );
}
function bE(i) {
  if (!(i instanceof Element)) return null;
  const c = i.closest("a[target='_blank']");
  return c instanceof HTMLAnchorElement && /^https?:$/.test(c.protocol)
    ? c.href
    : null;
}
i0(document);
s0(document);
(Yg(navigator.userAgent) || pE(navigator.userAgent)) &&
  document.documentElement.classList.add("phone");
Yg(navigator.userAgent) &&
  vE(
    document,
    (i) => re.tabs.create({ url: i }),
    () => window.close(),
  );
Ev.createRoot(document.getElementById("root")).render(
  f.jsx(mv.StrictMode, { children: f.jsx(yE, {}) }),
);
