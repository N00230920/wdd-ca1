var e = Object.create,
  t = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  r = Object.getOwnPropertyNames,
  i = Object.getPrototypeOf,
  a = Object.prototype.hasOwnProperty,
  o = (e, t) => () => (
    t || (e((t = { exports: {} }).exports, t, t.exports), (e = null)),
    t.exports
  ),
  s = (e, i, o, s) => {
    if ((i && typeof i == `object`) || typeof i == `function`)
      for (var c = r(i), l = 0, u = c.length, d; l < u; l++)
        ((d = c[l]),
          !a.call(e, d) &&
            d !== o &&
            t(e, d, {
              get: ((e) => i[e]).bind(null, d),
              enumerable: !(s = n(i, d)) || s.enumerable,
            }));
    return e;
  },
  c = (n, r, o) => (
    (o = n == null ? {} : e(i(n))),
    s(
      r || !n || !n.__esModule || !a.call(n, `default`)
        ? t(o, `default`, { value: n, enumerable: !0 })
        : o,
      n,
    )
  );
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var l = o((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.consumer`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.forward_ref`),
      l = Symbol.for(`react.suspense`),
      u = Symbol.for(`react.memo`),
      d = Symbol.for(`react.lazy`),
      f = Symbol.for(`react.activity`),
      p = Symbol.for(`react.view_transition`),
      m = Symbol.iterator;
    function h(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (m && e[m]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var g = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      _ = Object.assign,
      v = {};
    function y(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = v),
        (this.updater = n || g));
    }
    ((y.prototype.isReactComponent = {}),
      (y.prototype.setState = function (e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
          throw Error(
            `takes an object of state variables to update or a function which returns an object of state variables.`,
          );
        this.updater.enqueueSetState(this, e, t, `setState`);
      }),
      (y.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
      }));
    function b() {}
    b.prototype = y.prototype;
    function x(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = v),
        (this.updater = n || g));
    }
    var S = (x.prototype = new b());
    ((S.constructor = x), _(S, y.prototype), (S.isPureReactComponent = !0));
    var C = Array.isArray;
    function w() {}
    var T = { H: null, A: null, T: null, S: null },
      E = Object.prototype.hasOwnProperty;
    function D(e, n, r) {
      var i = r.ref;
      return {
        $$typeof: t,
        type: e,
        key: n,
        ref: i === void 0 ? null : i,
        props: r,
      };
    }
    function O(e, t) {
      return D(e.type, t, e.props);
    }
    function k(e) {
      return typeof e == `object` && !!e && e.$$typeof === t;
    }
    function A(e) {
      var t = { "=": `=0`, ":": `=2` };
      return (
        `$` +
        e.replace(/[=:]/g, function (e) {
          return t[e];
        })
      );
    }
    var ee = /\/+/g;
    function te(e, t) {
      return typeof e == `object` && e && e.key != null
        ? A(`` + e.key)
        : t.toString(36);
    }
    function ne(e) {
      switch (e.status) {
        case `fulfilled`:
          return e.value;
        case `rejected`:
          throw e.reason;
        default:
          switch (
            (typeof e.status == `string`
              ? e.then(w, w)
              : ((e.status = `pending`),
                e.then(
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `fulfilled`), (e.value = t));
                  },
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `rejected`), (e.reason = t));
                  },
                )),
            e.status)
          ) {
            case `fulfilled`:
              return e.value;
            case `rejected`:
              throw e.reason;
          }
      }
      throw e;
    }
    function j(e, r, i, a, o) {
      var s = typeof e;
      (s === `undefined` || s === `boolean`) && (e = null);
      var c = !1;
      if (e === null) c = !0;
      else
        switch (s) {
          case `bigint`:
          case `string`:
          case `number`:
            c = !0;
            break;
          case `object`:
            switch (e.$$typeof) {
              case t:
              case n:
                c = !0;
                break;
              case d:
                return ((c = e._init), j(c(e._payload), r, i, a, o));
            }
        }
      if (c)
        return (
          (o = o(e)),
          (c = a === `` ? `.` + te(e, 0) : a),
          C(o)
            ? ((i = ``),
              c != null && (i = c.replace(ee, `$&/`) + `/`),
              j(o, r, i, ``, function (e) {
                return e;
              }))
            : o != null &&
              (k(o) &&
                (o = O(
                  o,
                  i +
                    (o.key == null || (e && e.key === o.key)
                      ? ``
                      : (`` + o.key).replace(ee, `$&/`) + `/`) +
                    c,
                )),
              r.push(o)),
          1
        );
      c = 0;
      var l = a === `` ? `.` : a + `:`;
      if (C(e))
        for (var u = 0; u < e.length; u++)
          ((a = e[u]), (s = l + te(a, u)), (c += j(a, r, i, s, o)));
      else if (((u = h(e)), typeof u == `function`))
        for (e = u.call(e), u = 0; !(a = e.next()).done;)
          ((a = a.value), (s = l + te(a, u++)), (c += j(a, r, i, s, o)));
      else if (s === `object`) {
        if (typeof e.then == `function`) return j(ne(e), r, i, a, o);
        throw (
          (r = String(e)),
          Error(
            `Objects are not valid as a React child (found: ` +
              (r === `[object Object]`
                ? `object with keys {` + Object.keys(e).join(`, `) + `}`
                : r) +
              `). If you meant to render a collection of children, use an array instead.`,
          )
        );
      }
      return c;
    }
    function M(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return (
        j(e, r, ``, ``, function (e) {
          return t.call(n, e, i++);
        }),
        r
      );
    }
    function re(e) {
      if (e._status === -1) {
        var t = e._result,
          n = t();
        (n.then(
          function (t) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 1),
              (e._result = t),
              n.status === void 0 && ((n.status = `fulfilled`), (n.value = t)));
          },
          function (t) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 2),
              (e._result = t),
              n.status === void 0 && ((n.status = `rejected`), (n.reason = t)));
          },
        ),
          e._status === -1 && ((e._status = 0), (e._result = n)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var ie =
      typeof reportError == `function`
        ? reportError
        : function (e) {
            if (
              typeof window == `object` &&
              typeof window.ErrorEvent == `function`
            ) {
              var t = new window.ErrorEvent(`error`, {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == `object` && e && typeof e.message == `string`
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == `object` &&
              typeof process.emit == `function`
            ) {
              process.emit(`uncaughtException`, e);
              return;
            }
            console.error(e);
          };
    function N(e) {
      var t = T.T,
        n = {};
      ((n.types = t === null ? null : t.types), (T.T = n));
      try {
        var r = e(),
          i = T.S;
        (i !== null && i(n, r),
          typeof r == `object` &&
            r &&
            typeof r.then == `function` &&
            r.then(w, ie));
      } catch (e) {
        ie(e);
      } finally {
        (t !== null && n.types !== null && (t.types = n.types), (T.T = t));
      }
    }
    function ae(e) {
      var t = T.T;
      if (t !== null) {
        var n = t.types;
        n === null ? (t.types = [e]) : n.indexOf(e) === -1 && n.push(e);
      } else N(ae.bind(null, e));
    }
    var oe = {
      map: M,
      forEach: function (e, t, n) {
        M(
          e,
          function () {
            t.apply(this, arguments);
          },
          n,
        );
      },
      count: function (e) {
        var t = 0;
        return (
          M(e, function () {
            t++;
          }),
          t
        );
      },
      toArray: function (e) {
        return (
          M(e, function (e) {
            return e;
          }) || []
        );
      },
      only: function (e) {
        if (!k(e))
          throw Error(
            `React.Children.only expected to receive a single React element child.`,
          );
        return e;
      },
    };
    ((e.Activity = f),
      (e.Children = oe),
      (e.Component = y),
      (e.Fragment = r),
      (e.Profiler = a),
      (e.PureComponent = x),
      (e.StrictMode = i),
      (e.Suspense = l),
      (e.ViewTransition = p),
      (e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T),
      (e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return T.H.useMemoCache(e);
        },
      }),
      (e.addTransitionType = ae),
      (e.cache = function (e) {
        return function () {
          return e.apply(null, arguments);
        };
      }),
      (e.cacheSignal = function () {
        return null;
      }),
      (e.cloneElement = function (e, t, n) {
        if (e == null)
          throw Error(
            `The argument must be a React element, but you passed ` + e + `.`,
          );
        var r = _({}, e.props),
          i = e.key;
        if (t != null)
          for (a in (t.key !== void 0 && (i = `` + t.key), t))
            !E.call(t, a) ||
              a === `key` ||
              a === `__self` ||
              a === `__source` ||
              (a === `ref` && t.ref === void 0) ||
              (r[a] = t[a]);
        var a = arguments.length - 2;
        if (a === 1) r.children = n;
        else if (1 < a) {
          for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
          r.children = o;
        }
        return D(e.type, i, r);
      }),
      (e.createContext = function (e) {
        return (
          (e = {
            $$typeof: s,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }),
          (e.Provider = e),
          (e.Consumer = { $$typeof: o, _context: e }),
          e
        );
      }),
      (e.createElement = function (e, t, n) {
        var r,
          i = {},
          a = null;
        if (t != null)
          for (r in (t.key !== void 0 && (a = `` + t.key), t))
            E.call(t, r) &&
              r !== `key` &&
              r !== `__self` &&
              r !== `__source` &&
              (i[r] = t[r]);
        var o = arguments.length - 2;
        if (o === 1) i.children = n;
        else if (1 < o) {
          for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
          i.children = s;
        }
        if (e && e.defaultProps)
          for (r in ((o = e.defaultProps), o)) i[r] === void 0 && (i[r] = o[r]);
        return D(e, a, i);
      }),
      (e.createRef = function () {
        return { current: null };
      }),
      (e.forwardRef = function (e) {
        return { $$typeof: c, render: e };
      }),
      (e.isValidElement = k),
      (e.lazy = function (e) {
        return {
          $$typeof: d,
          _payload: { _status: -1, _result: e },
          _init: re,
        };
      }),
      (e.memo = function (e, t) {
        return { $$typeof: u, type: e, compare: t === void 0 ? null : t };
      }),
      (e.startTransition = N),
      (e.unstable_useCacheRefresh = function () {
        return T.H.useCacheRefresh();
      }),
      (e.use = function (e) {
        return T.H.use(e);
      }),
      (e.useActionState = function (e, t, n) {
        return T.H.useActionState(e, t, n);
      }),
      (e.useCallback = function (e, t) {
        return T.H.useCallback(e, t);
      }),
      (e.useContext = function (e) {
        return T.H.useContext(e);
      }),
      (e.useDebugValue = function () {}),
      (e.useDeferredValue = function (e, t) {
        return T.H.useDeferredValue(e, t);
      }),
      (e.useEffect = function (e, t) {
        return T.H.useEffect(e, t);
      }),
      (e.useEffectEvent = function (e) {
        return T.H.useEffectEvent(e);
      }),
      (e.useId = function () {
        return T.H.useId();
      }),
      (e.useImperativeHandle = function (e, t, n) {
        return T.H.useImperativeHandle(e, t, n);
      }),
      (e.useInsertionEffect = function (e, t) {
        return T.H.useInsertionEffect(e, t);
      }),
      (e.useLayoutEffect = function (e, t) {
        return T.H.useLayoutEffect(e, t);
      }),
      (e.useMemo = function (e, t) {
        return T.H.useMemo(e, t);
      }),
      (e.useOptimistic = function (e, t) {
        return T.H.useOptimistic(e, t);
      }),
      (e.useReducer = function (e, t, n) {
        return T.H.useReducer(e, t, n);
      }),
      (e.useRef = function (e) {
        return T.H.useRef(e);
      }),
      (e.useState = function (e) {
        return T.H.useState(e);
      }),
      (e.useSyncExternalStore = function (e, t, n) {
        return T.H.useSyncExternalStore(e, t, n);
      }),
      (e.useTransition = function () {
        return T.H.useTransition();
      }),
      (e.version = `19.3.0`));
  }),
  u = o((e, t) => {
    t.exports = l();
  }),
  d = o((e) => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n;) {
        var r = (n - 1) >>> 1,
          a = e[r];
        if (0 < i(a, t)) ((e[r] = t), (e[n] = a), (n = r));
        else break a;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n))
            l < a && 0 > i(u, c)
              ? ((e[r] = u), (e[l] = n), (r = l))
              : ((e[r] = c), (e[s] = n), (r = s));
          else if (l < a && 0 > i(u, n)) ((e[r] = u), (e[l] = n), (r = l));
          else break a;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (
      ((e.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var a = performance;
      e.unstable_now = function () {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function () {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      v = typeof clearTimeout == `function` ? clearTimeout : null,
      y = typeof setImmediate < `u` ? setImmediate : null;
    function b(e) {
      for (var i = n(l); i !== null;) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e)
          (r(l), (i.sortIndex = i.expirationTime), t(c, i));
        else break;
        i = n(l);
      }
    }
    function x(e) {
      if (((h = !1), b(e), !m)) {
        if (n(c) !== null) ((m = !0), S || ((S = !0), O()));
        else {
          var t = n(l);
          t !== null && ee(x, t.startTime - e);
        }
      }
    }
    var S = !1,
      C = -1,
      w = 5,
      T = -1;
    function E() {
      return g ? !0 : !(e.unstable_now() - T < w);
    }
    function D() {
      if (((g = !1), S)) {
        var t = e.unstable_now();
        T = t;
        var i = !0;
        try {
          a: {
            ((m = !1), h && ((h = !1), v(C), (C = -1)), (p = !0));
            var a = f;
            try {
              b: {
                for (
                  b(t), d = n(c);
                  d !== null && !(d.expirationTime > t && E());
                ) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    ((d.callback = null), (f = d.priorityLevel));
                    var s = o(d.expirationTime <= t);
                    if (((t = e.unstable_now()), typeof s == `function`)) {
                      ((d.callback = s), b(t), (i = !0));
                      break b;
                    }
                    (d === n(c) && r(c), b(t));
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;
                else {
                  var u = n(l);
                  (u !== null && ee(x, u.startTime - t), (i = !1));
                }
              }
              break a;
            } finally {
              ((d = null), (f = a), (p = !1));
            }
            i = void 0;
          }
        } finally {
          i ? O() : (S = !1);
        }
      }
    }
    var O;
    if (typeof y == `function`)
      O = function () {
        y(D);
      };
    else if (typeof MessageChannel < `u`) {
      var k = new MessageChannel(),
        A = k.port2;
      ((k.port1.onmessage = D),
        (O = function () {
          A.postMessage(null);
        }));
    } else
      O = function () {
        _(D, 0);
      };
    function ee(t, n) {
      C = _(function () {
        t(e.unstable_now());
      }, n);
    }
    ((e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`,
            )
          : (w = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return f;
      }),
      (e.unstable_next = function (e) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = f;
        }
        var n = f;
        f = t;
        try {
          return e();
        } finally {
          f = n;
        }
      }),
      (e.unstable_requestPaint = function () {
        g = !0;
      }),
      (e.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = f;
        f = e;
        try {
          return t();
        } finally {
          f = n;
        }
      }),
      (e.unstable_scheduleCallback = function (r, i, a) {
        var o = e.unstable_now();
        switch (
          (typeof a == `object` && a
            ? ((a = a.delay), (a = typeof a == `number` && 0 < a ? o + a : o))
            : (a = o),
          r)
        ) {
          case 1:
            var s = -1;
            break;
          case 2:
            s = 250;
            break;
          case 5:
            s = 1073741823;
            break;
          case 4:
            s = 1e4;
            break;
          default:
            s = 5e3;
        }
        return (
          (s = a + s),
          (r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1,
          }),
          a > o
            ? ((r.sortIndex = a),
              t(l, r),
              n(c) === null &&
                r === n(l) &&
                (h ? (v(C), (C = -1)) : (h = !0), ee(x, a - o)))
            : ((r.sortIndex = s),
              t(c, r),
              m || p || ((m = !0), S || ((S = !0), O()))),
          r
        );
      }),
      (e.unstable_shouldYield = E),
      (e.unstable_wrapCallback = function (e) {
        var t = f;
        return function () {
          var n = f;
          f = t;
          try {
            return e.apply(this, arguments);
          } finally {
            f = n;
          }
        };
      }));
  }),
  f = o((e, t) => {
    t.exports = d();
  }),
  p = o((e) => {
    var t = u();
    function n(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function r() {}
    var i = {
        d: {
          f: r,
          r: function () {
            throw Error(n(522));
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
      a = Symbol.for(`react.portal`),
      o = Symbol.for(`react.recoverable`),
      s = Symbol.for(`react.optimistic_key`);
    function c(e, t, n) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: a,
        key: r == null ? null : r === s ? s : `` + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function d(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    ((e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i),
      (e.browser = function (e) {
        return { $$typeof: o, _reason: e };
      }),
      (e.createPortal = function (e, t) {
        var r =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
          throw Error(n(299));
        return c(e, t, null, r);
      }),
      (e.flushSync = function (e) {
        var t = l.T,
          n = i.p;
        try {
          if (((l.T = null), (i.p = 2), e)) return e();
        } finally {
          ((l.T = t), (i.p = n), i.d.f());
        }
      }),
      (e.preconnect = function (e, t) {
        typeof e == `string` &&
          (t
            ? ((t = t.crossOrigin),
              (t =
                typeof t == `string`
                  ? t === `use-credentials`
                    ? t
                    : ``
                  : void 0))
            : (t = null),
          i.d.C(e, t));
      }),
      (e.prefetchDNS = function (e) {
        typeof e == `string` && i.d.D(e);
      }),
      (e.preinit = function (e, t) {
        if (typeof e == `string` && t && typeof t.as == `string`) {
          var n = t.as,
            r = d(n, t.crossOrigin),
            a = typeof t.integrity == `string` ? t.integrity : void 0,
            o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
          n === `style`
            ? i.d.S(
                e,
                typeof t.precedence == `string` ? t.precedence : void 0,
                { crossOrigin: r, integrity: a, fetchPriority: o },
              )
            : n === `script` &&
              i.d.X(e, {
                crossOrigin: r,
                integrity: a,
                fetchPriority: o,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
        }
      }),
      (e.preinitModule = function (e, t) {
        if (typeof e == `string`) {
          if (typeof t == `object` && t) {
            if (t.as == null || t.as === `script`) {
              var n = d(t.as, t.crossOrigin);
              i.d.M(e, {
                crossOrigin: n,
                integrity:
                  typeof t.integrity == `string` ? t.integrity : void 0,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
                fetchPriority:
                  typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
              });
            }
          } else t ?? i.d.M(e);
        }
      }),
      (e.preload = function (e, t) {
        if (
          typeof e == `string` &&
          typeof t == `object` &&
          t &&
          typeof t.as == `string`
        ) {
          var n = t.as,
            r = d(n, t.crossOrigin);
          i.d.L(e, n, {
            crossOrigin: r,
            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            nonce: typeof t.nonce == `string` ? t.nonce : void 0,
            type: typeof t.type == `string` ? t.type : void 0,
            fetchPriority:
              typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            referrerPolicy:
              typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
            imageSrcSet:
              typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
            imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
            media: typeof t.media == `string` ? t.media : void 0,
          });
        }
      }),
      (e.preloadModule = function (e, t) {
        if (typeof e == `string`) {
          if (t) {
            var n = d(t.as, t.crossOrigin);
            i.d.m(e, {
              as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
              crossOrigin: n,
              integrity: typeof t.integrity == `string` ? t.integrity : void 0,
              nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              fetchPriority:
                typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            });
          } else i.d.m(e);
        }
      }),
      (e.requestFormReset = function (e) {
        i.d.r(e);
      }),
      (e.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (e.useFormState = function (e, t, n) {
        return l.H.useFormState(e, t, n);
      }),
      (e.useFormStatus = function () {
        return l.H.useHostTransitionStatus();
      }),
      (e.version = `19.3.0`));
  }),
  m = o((e, t) => {
    function n() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = p()));
  }),
  h = o((e) => {
    var t = f(),
      n = u(),
      r = m();
    function i(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function a(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function o(e) {
      for (var t = e, n = t; n && !n.alternate;)
        ((t = n), t.flags & 4098 && (e = t.return), (n = t.return));
      for (; t.return;) t = t.return;
      return t.tag === 3 ? e : null;
    }
    function s(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function c(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function l(e) {
      if (o(e) !== e) throw Error(i(188));
    }
    function d(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = o(e)), t === null)) throw Error(i(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t; ;) {
        var a = n.return;
        if (a === null) break;
        var s = a.alternate;
        if (s === null) {
          if (((r = a.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (a.child === s.child) {
          for (s = a.child; s;) {
            if (s === n) return (l(a), e);
            if (s === r) return (l(a), t);
            s = s.sibling;
          }
          throw Error(i(188));
        }
        if (n.return !== r.return) ((n = a), (r = s));
        else {
          for (var c = !1, u = a.child; u;) {
            if (u === n) {
              ((c = !0), (n = a), (r = s));
              break;
            }
            if (u === r) {
              ((c = !0), (r = a), (n = s));
              break;
            }
            u = u.sibling;
          }
          if (!c) {
            for (u = s.child; u;) {
              if (u === n) {
                ((c = !0), (n = s), (r = a));
                break;
              }
              if (u === r) {
                ((c = !0), (r = s), (n = a));
                break;
              }
              u = u.sibling;
            }
            if (!c) throw Error(i(189));
          }
        }
        if (n.alternate !== r) throw Error(i(190));
      }
      if (n.tag !== 3) throw Error(i(188));
      return n.stateNode.current === n ? e : t;
    }
    function p(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null;) {
        if (((t = p(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    function h(e, t, n, r, i, a) {
      for (; e !== null;) {
        if (
          ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a)) ||
          ((e.tag !== 22 || e.memoizedState === null) &&
            (t || (e.tag !== 5 && e.tag !== 27)) &&
            h(e.child, t, n, r, i, a))
        )
          return !0;
        e = e.sibling;
      }
      return !1;
    }
    function g(e) {
      for (e = e.return; e !== null;) {
        if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
        e = e.return;
      }
      return null;
    }
    function _(e) {
      var t = !1;
      for (
        e = e.return;
        e !== null &&
        (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);
      )
        e = e.return;
      return t;
    }
    function v(e) {
      var t = [null, null],
        n = g(e);
      return (n === null || y(t, e, n.child, { foundSelf: !1 }), t);
    }
    function y(e, t, n, r) {
      for (; n !== null;) {
        if (n === t) r.foundSelf = !0;
        else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
          if (r.foundSelf) return ((e[1] = n), !0);
          e[0] = n;
        } else if (
          (n.tag !== 22 || n.memoizedState === null) &&
          y(e, t, n.child, r)
        )
          return !0;
        n = n.sibling;
      }
      return !1;
    }
    function b(e) {
      switch (e.tag) {
        case 5:
        case 27:
        case 6:
          return e.stateNode;
        case 3:
          return e.stateNode.containerInfo;
        default:
          throw Error(i(559));
      }
    }
    var x = null,
      S = null;
    function C(e, t, n) {
      return e === n || (e === t && ((x = e), !0));
    }
    function w(e, t, n) {
      return e === n ? ((S = e), !1) : e === t && (S !== null && (x = e), !0);
    }
    function T(e) {
      if (e === null) return null;
      do e = e === null ? null : e.return;
      while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
      return e || null;
    }
    function E(e, t, n) {
      for (var r = 0, i = e; i; i = n(i)) r++;
      i = 0;
      for (var a = t; a; a = n(a)) i++;
      for (; 0 < r - i;) ((e = n(e)), r--);
      for (; 0 < i - r;) ((t = n(t)), i--);
      for (; r--;) {
        if (e === t || (t !== null && e === t.alternate)) return e;
        ((e = n(e)), (t = n(t)));
      }
      return null;
    }
    var D = Object.assign,
      O = Symbol.for(`react.element`),
      k = Symbol.for(`react.transitional.element`),
      A = Symbol.for(`react.portal`),
      ee = Symbol.for(`react.fragment`),
      te = Symbol.for(`react.strict_mode`),
      ne = Symbol.for(`react.profiler`),
      j = Symbol.for(`react.consumer`),
      M = Symbol.for(`react.context`),
      re = Symbol.for(`react.forward_ref`),
      ie = Symbol.for(`react.suspense`),
      N = Symbol.for(`react.suspense_list`),
      ae = Symbol.for(`react.memo`),
      oe = Symbol.for(`react.lazy`),
      se = Symbol.for(`react.activity`),
      ce = Symbol.for(`react.legacy_hidden`),
      le = Symbol.for(`react.memo_cache_sentinel`),
      ue = Symbol.for(`react.view_transition`),
      P = Symbol.for(`react.recoverable`),
      de = Symbol.iterator;
    function fe(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (de && e[de]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var pe = Symbol.for(`react.client.reference`);
    function me(e) {
      if (e == null) return null;
      if (typeof e == `function`)
        return e.$$typeof === pe ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case ee:
          return `Fragment`;
        case ne:
          return `Profiler`;
        case te:
          return `StrictMode`;
        case ie:
          return `Suspense`;
        case N:
          return `SuspenseList`;
        case se:
          return `Activity`;
        case ue:
          return `ViewTransition`;
      }
      if (typeof e == `object`)
        switch (e.$$typeof) {
          case A:
            return `Portal`;
          case M:
            return e.displayName || `Context`;
          case j:
            return (e._context.displayName || `Context`) + `.Consumer`;
          case re:
            var t = e.render;
            return (
              (e = e.displayName),
              (e ||=
                ((e = t.displayName || t.name || ``),
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
              e
            );
          case ae:
            return (
              (t = e.displayName || null),
              t === null ? me(e.type) || `Memo` : t
            );
          case oe:
            ((t = e._payload), (e = e._init));
            try {
              return me(e(t));
            } catch {}
        }
      return null;
    }
    var he = Array.isArray,
      F = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      I = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ge = { pending: !1, data: null, method: null, action: null },
      _e = [],
      ve = -1;
    function ye(e) {
      return { current: e };
    }
    function be(e) {
      0 > ve || ((e.current = _e[ve]), (_e[ve] = null), ve--);
    }
    function xe(e, t) {
      (ve++, (_e[ve] = e.current), (e.current = t));
    }
    var Se = ye(null),
      Ce = ye(null),
      we = ye(null),
      Te = ye(null);
    function Ee(e, t) {
      switch ((xe(we, t), xe(Ce, e), xe(Se, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            ((t = up(t)), (e = dp(t, e)));
          else
            switch (e) {
              case `svg`:
                e = 1;
                break;
              case `math`:
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      (be(Se), xe(Se, e));
    }
    function De() {
      (be(Se), be(Ce), be(we));
    }
    function Oe(e) {
      var t = e.memoizedState;
      (t !== null && ((sh._currentValue = t.memoizedState), xe(Te, e)),
        (t = Se.current));
      var n = dp(t, e.type);
      t !== n && (xe(Ce, e), xe(Se, n));
    }
    function ke(e) {
      (Ce.current === e && (be(Se), be(Ce)),
        Te.current === e && (be(Te), (sh._currentValue = ge)));
    }
    var Ae, je;
    function Me(e) {
      if (Ae === void 0)
        try {
          throw Error();
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          ((Ae = (t && t[1]) || ``),
            (je =
              -1 <
              e.stack.indexOf(`
    at`)
                ? ` (<anonymous>)`
                : -1 < e.stack.indexOf(`@`)
                  ? `@unknown:0:0`
                  : ``));
        }
      return (
        `
` +
        Ae +
        e +
        je
      );
    }
    var Ne = !1;
    function Pe(e, t) {
      if (!e || Ne) return ``;
      Ne = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var n = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(n.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == `object` && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(n, []);
                  } catch (e) {
                    var r = e;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (e) {
                    r = e;
                  }
                  n = !1;
                  try {
                    var i = Object.getOwnPropertyDescriptor(
                      e.prototype,
                      `props`,
                    );
                    (Object.defineProperty(e.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (n = !0),
                      new e());
                  } finally {
                    n &&
                      (i === void 0
                        ? delete e.prototype.props
                        : Object.defineProperty(e.prototype, "props", i));
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  r = e;
                }
                (n = e()) &&
                  typeof n.catch == `function` &&
                  n.catch(function () {});
              }
            } catch (e) {
              if (e && r && typeof e.stack == `string`)
                return [e.stack, r.stack];
            }
            return [null, null];
          },
        };
        r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var i = Object.getOwnPropertyDescriptor(
          r.DetermineComponentFrameRoot,
          `name`,
        );
        i &&
          i.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
            value: `DetermineComponentFrameRoot`,
          });
        var a = r.DetermineComponentFrameRoot(),
          o = a[0],
          s = a[1];
        if (o && s) {
          var c = o.split(`
`),
            l = s.split(`
`);
          for (
            i = r = 0;
            r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);
          )
            r++;
          for (; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);)
            i++;
          if (r === c.length || i === l.length)
            for (
              r = c.length - 1, i = l.length - 1;
              1 <= r && 0 <= i && c[r] !== l[i];
            )
              i--;
          for (; 1 <= r && 0 <= i; r--, i--)
            if (c[r] !== l[i]) {
              if (r !== 1 || i !== 1)
                do
                  if ((r--, i--, 0 > i || c[r] !== l[i])) {
                    var u =
                      `
` + c[r].replace(` at new `, ` at `);
                    return (
                      e.displayName &&
                        u.includes(`<anonymous>`) &&
                        (u = u.replace(`<anonymous>`, e.displayName)),
                      u
                    );
                  }
                while (1 <= r && 0 <= i);
              break;
            }
        }
      } finally {
        ((Ne = !1), (Error.prepareStackTrace = n));
      }
      return (n = e ? e.displayName || e.name : ``) ? Me(n) : ``;
    }
    function Fe(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Me(e.type);
        case 16:
          return Me(`Lazy`);
        case 13:
          return e.child !== t && t !== null
            ? Me(`Suspense Fallback`)
            : Me(`Suspense`);
        case 19:
          return Me(`SuspenseList`);
        case 0:
        case 15:
          return Pe(e.type, !1);
        case 11:
          return Pe(e.type.render, !1);
        case 1:
          return Pe(e.type, !0);
        case 31:
          return Me(`Activity`);
        case 30:
          return Me(`ViewTransition`);
        default:
          return ``;
      }
    }
    function Ie(e) {
      try {
        var t = ``,
          n = null;
        do ((t += Fe(e, n)), (n = e), (e = e.return));
        while (e);
        return t;
      } catch (e) {
        return (
          `
Error generating stack: ` +
          e.message +
          `
` +
          e.stack
        );
      }
    }
    var Le = Object.prototype.hasOwnProperty,
      Re = t.unstable_scheduleCallback,
      ze = t.unstable_cancelCallback,
      Be = t.unstable_shouldYield,
      Ve = t.unstable_requestPaint,
      He = t.unstable_now,
      Ue = t.unstable_getCurrentPriorityLevel,
      We = t.unstable_ImmediatePriority,
      Ge = t.unstable_UserBlockingPriority,
      Ke = t.unstable_NormalPriority,
      qe = t.unstable_LowPriority,
      Je = t.unstable_IdlePriority,
      Ye = t.log,
      Xe = t.unstable_setDisableYieldValue,
      Ze = null,
      Qe = null;
    function $e(e) {
      if (
        (typeof Ye == `function` && Xe(e),
        Qe && typeof Qe.setStrictMode == `function`)
      )
        try {
          Qe.setStrictMode(Ze, e);
        } catch {}
    }
    var et = Math.clz32 ? Math.clz32 : rt,
      tt = Math.log,
      nt = Math.LN2;
    function rt(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((tt(e) / nt) | 0)) | 0);
    }
    var it = 256,
      at = 262144,
      ot = 4194304;
    function st(e) {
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
          return e & -e;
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
    function ct(e, t, n) {
      var r = e.pendingLanes;
      if (r === 0) return 0;
      var i = 0,
        a = e.suspendedLanes,
        o = e.pingedLanes;
      e = e.warmLanes;
      var s = r & 134217727;
      return (
        s === 0
          ? ((s = r & ~a),
            s === 0
              ? o === 0
                ? n || ((n = r & ~e), n !== 0 && (i = st(n)))
                : (i = st(o))
              : (i = st(s)))
          : ((r = s & ~a),
            r === 0
              ? ((o &= s),
                o === 0
                  ? n || ((n = s & ~e), n !== 0 && (i = st(n)))
                  : (i = st(o)))
              : (i = st(r))),
        i === 0
          ? 0
          : t !== 0 &&
              t !== i &&
              (t & a) === 0 &&
              ((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
            ? t
            : i
      );
    }
    function lt(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function ut(e, t) {
      t & 8 && (t |= t & 32);
      var n = e.entangledLanes;
      if (n !== 0)
        for (e = e.entanglements, n &= t; 0 < n;) {
          var r = 31 - et(n),
            i = 1 << r;
          ((t |= e[r]), (n &= ~i));
        }
      return t;
    }
    function dt(e, t) {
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
    function ft() {
      var e = ot;
      return ((ot <<= 1), !(ot & 62914560) && (ot = 4194304), e);
    }
    function pt(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function mt(e, t) {
      ((e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function ht(e, t, n, r, i, a) {
      var o = e.pendingLanes;
      ((e.pendingLanes = n),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= n),
        (e.entangledLanes &= n),
        (e.errorRecoveryDisabledLanes &= n),
        (e.shellSuspendCounter = 0));
      var s = e.entanglements,
        c = e.expirationTimes,
        l = e.hiddenUpdates;
      for (n = o & ~n; 0 < n;) {
        var u = 31 - et(n),
          d = 1 << u;
        ((s[u] = 0), (c[u] = -1));
        var f = l[u];
        if (f !== null)
          for (l[u] = null, u = 0; u < f.length; u++) {
            var p = f[u];
            p !== null && (p.lane &= -536870913);
          }
        n &= ~d;
      }
      (r !== 0 && gt(e, r, 0),
        a !== 0 &&
          i === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= a & ~(o & ~t)));
    }
    function gt(e, t, n) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var r = 31 - et(t);
      ((e.entangledLanes |= t),
        (e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930)));
    }
    function _t(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n;) {
        var r = 31 - et(n),
          i = 1 << r;
        ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
      }
    }
    function vt(e, t) {
      var n = t & -t;
      return (
        (n = n & 42 ? 1 : yt(n)),
        (n & (e.suspendedLanes | t)) === 0 ? n : 0
      );
    }
    function yt(e) {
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
    function bt(e) {
      return (
        (e &= -e),
        2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
      );
    }
    function xt() {
      var e = I.p;
      return e === 0 ? ((e = window.event), e === void 0 ? 32 : Ch(e.type)) : e;
    }
    function St(e, t) {
      var n = I.p;
      try {
        return ((I.p = e), t());
      } finally {
        I.p = n;
      }
    }
    var Ct = Math.random().toString(36).slice(2),
      wt = `__reactFiber$` + Ct,
      Tt = `__reactProps$` + Ct,
      Et = `__reactContainer$` + Ct,
      Dt = `__reactEvents$` + Ct,
      Ot = `__reactListeners$` + Ct,
      kt = `__reactHandles$` + Ct,
      At = `__reactResources$` + Ct,
      jt = `__reactMarker$` + Ct,
      Mt = `__reactLoad$` + Ct;
    function Nt(e) {
      (delete e[wt], delete e[Tt], delete e[Ot], delete e[kt]);
    }
    function Pt(e) {
      var t;
      if ((t = e[wt])) return t;
      for (var n = e.parentNode; n;) {
        if ((t = n[Et] || n[wt])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = fm(e); e !== null;) {
              if ((n = e[wt])) return n;
              e = fm(e);
            }
          return t;
        }
        ((e = n), (n = e.parentNode));
      }
      return null;
    }
    function Ft(e) {
      if ((e = e[wt] || e[Et])) {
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
    function It(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(i(33));
    }
    function Lt(e) {
      var t = e[At];
      return (
        (t ||= e[At] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function Rt(e) {
      e[jt] = !0;
    }
    function zt(e) {
      e[Mt] = void 0;
    }
    var Bt = new Set(),
      Vt = {};
    function Ht(e, t) {
      (Ut(e, t), Ut(e + `Capture`, t));
    }
    function Ut(e, t) {
      for (Vt[e] = t, e = 0; e < t.length; e++) Bt.add(t[e]);
    }
    var Wt = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`,
      ),
      Gt = {},
      Kt = {};
    function qt(e) {
      return Le.call(Kt, e)
        ? !0
        : Le.call(Gt, e)
          ? !1
          : Wt.test(e)
            ? (Kt[e] = !0)
            : ((Gt[e] = !0), !1);
    }
    var Jt = !1;
    function Yt() {
      var e = Jt;
      return ((Jt = !1), e);
    }
    function Xt(e, t, n) {
      if (qt(t)) {
        if (n === null) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case `undefined`:
            case `function`:
            case `symbol`:
              e.removeAttribute(t);
              return;
            case `boolean`:
              var r = t.toLowerCase().slice(0, 5);
              if (r !== `data-` && r !== `aria-`) {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, n);
        }
      }
    }
    function Zt(e, t, n) {
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, n);
      }
    }
    function Qt(e, t, n, r) {
      if (r === null) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(n);
            return;
        }
        e.setAttributeNS(t, n, r);
      }
    }
    function $t(e) {
      switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return e;
        case `object`:
          return e;
        default:
          return ``;
      }
    }
    function en(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === `input` &&
        (t === `checkbox` || t === `radio`)
      );
    }
    function tn(e, t, n) {
      var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        r !== void 0 &&
        typeof r.get == `function` &&
        typeof r.set == `function`
      ) {
        var i = r.get,
          a = r.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (e) {
              ((n = `` + e), a.call(this, e));
            },
          }),
          Object.defineProperty(e, t, { enumerable: r.enumerable }),
          {
            getValue: function () {
              return n;
            },
            setValue: function (e) {
              n = `` + e;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function nn(e) {
      if (!e._valueTracker) {
        var t = en(e) ? `checked` : `value`;
        e._valueTracker = tn(e, t, `` + e[t]);
      }
    }
    function rn(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return (
        e && (r = en(e) ? (e.checked ? `true` : `false`) : e.value),
        (e = r),
        e !== n && (t.setValue(e), !0)
      );
    }
    var an = /[\n"\\]/g;
    function on(e) {
      return e.replace(an, function (e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function sn(e, t, n, r, i, a, o, s) {
      ((e.name = ``),
        o != null &&
        typeof o != `function` &&
        typeof o != `symbol` &&
        typeof o != `boolean`
          ? (e.type = o)
          : e.removeAttribute(`type`),
        t == null
          ? (o !== `submit` && o !== `reset`) || e.removeAttribute(`value`)
          : o === `number`
            ? ((t === 0 && e.value === ``) || e.value != t) &&
              (e.value = `` + $t(t))
            : e.value !== `` + $t(t) && (e.value = `` + $t(t)),
        t == null
          ? n == null
            ? r != null && e.removeAttribute(`value`)
            : ln(e, $t(n))
          : o === `number` && e.value == t
            ? ln(e, $t(e.value))
            : ln(e, $t(t)),
        i == null && a != null && (e.defaultChecked = !!a),
        i != null &&
          (e.checked = i && typeof i != `function` && typeof i != `symbol`),
        s != null &&
        typeof s != `function` &&
        typeof s != `symbol` &&
        typeof s != `boolean`
          ? (e.name = `` + $t(s))
          : e.removeAttribute(`name`));
    }
    function cn(e, t, n, r, i, a, o, s) {
      if (
        (a != null &&
          typeof a != `function` &&
          typeof a != `symbol` &&
          typeof a != `boolean` &&
          (e.type = a),
        t != null || n != null)
      ) {
        if (!((a !== `submit` && a !== `reset`) || t != null)) {
          nn(e);
          return;
        }
        ((n = n == null ? `` : `` + $t(n)),
          (t = t == null ? n : `` + $t(t)),
          s || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((r ??= i),
        (r = typeof r != `function` && typeof r != `symbol` && !!r),
        (e.checked = s ? e.checked : !!r),
        (e.defaultChecked = !!r),
        o != null &&
          typeof o != `function` &&
          typeof o != `symbol` &&
          typeof o != `boolean` &&
          (e.name = o),
        nn(e));
    }
    function ln(e, t) {
      e.defaultValue !== `` + t && (e.defaultValue = `` + t);
    }
    function un(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          ((i = t.hasOwnProperty(`$` + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0));
      } else {
        for (n = `` + $t(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function dn(e, t, n) {
      t != null && ((t = `` + $t(t)), t !== e.value && (e.value = t), n == null)
        ? e.defaultValue !== t && (e.defaultValue = t)
        : (e.defaultValue = n == null ? `` : `` + $t(n));
    }
    function fn(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(i(92));
          if (he(r)) {
            if (1 < r.length) throw Error(i(93));
            r = r[0];
          }
          n = r;
        }
        ((n ??= ``), (t = n));
      }
      ((n = $t(t)),
        (e.defaultValue = n),
        (r = e.textContent),
        r === n && r !== `` && r !== null && (e.value = r),
        nn(e));
    }
    function pn(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var mn = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `,
      ),
    );
    function hn(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === ``
        ? r
          ? e.setProperty(t, ``)
          : t === `float`
            ? (e.cssFloat = ``)
            : (e[t] = ``)
        : r
          ? e.setProperty(t, n)
          : typeof n != `number` || n === 0 || mn.has(t)
            ? t === `float`
              ? (e.cssFloat = n)
              : (e[t] = (`` + n).trim())
            : (e[t] = n + `px`);
    }
    function gn(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(i(62));
      if (((e = e.style), n != null)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (t != null && t.hasOwnProperty(r)) ||
            (r.indexOf(`--`) === 0
              ? e.setProperty(r, ``)
              : r === `float`
                ? (e.cssFloat = ``)
                : (e[r] = ``),
            (Jt = !0));
        for (var a in t)
          ((r = t[a]),
            t.hasOwnProperty(a) && n[a] !== r && (hn(e, a, r), (Jt = !0)));
      } else for (var o in t) t.hasOwnProperty(o) && hn(e, o, t[o]);
    }
    function _n(e) {
      if (e.indexOf(`-`) === -1) return !1;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0;
      }
    }
    var vn = new Map([
        [`acceptCharset`, `accept-charset`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
        [`crossOrigin`, `crossorigin`],
        [`accentHeight`, `accent-height`],
        [`alignmentBaseline`, `alignment-baseline`],
        [`arabicForm`, `arabic-form`],
        [`baselineShift`, `baseline-shift`],
        [`capHeight`, `cap-height`],
        [`clipPath`, `clip-path`],
        [`clipRule`, `clip-rule`],
        [`colorInterpolation`, `color-interpolation`],
        [`colorInterpolationFilters`, `color-interpolation-filters`],
        [`colorProfile`, `color-profile`],
        [`colorRendering`, `color-rendering`],
        [`dominantBaseline`, `dominant-baseline`],
        [`enableBackground`, `enable-background`],
        [`fillOpacity`, `fill-opacity`],
        [`fillRule`, `fill-rule`],
        [`floodColor`, `flood-color`],
        [`floodOpacity`, `flood-opacity`],
        [`fontFamily`, `font-family`],
        [`fontSize`, `font-size`],
        [`fontSizeAdjust`, `font-size-adjust`],
        [`fontStretch`, `font-stretch`],
        [`fontStyle`, `font-style`],
        [`fontVariant`, `font-variant`],
        [`fontWeight`, `font-weight`],
        [`glyphName`, `glyph-name`],
        [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
        [`glyphOrientationVertical`, `glyph-orientation-vertical`],
        [`horizAdvX`, `horiz-adv-x`],
        [`horizOriginX`, `horiz-origin-x`],
        [`imageRendering`, `image-rendering`],
        [`letterSpacing`, `letter-spacing`],
        [`lightingColor`, `lighting-color`],
        [`markerEnd`, `marker-end`],
        [`markerMid`, `marker-mid`],
        [`markerStart`, `marker-start`],
        [`maskType`, `mask-type`],
        [`overlinePosition`, `overline-position`],
        [`overlineThickness`, `overline-thickness`],
        [`paintOrder`, `paint-order`],
        [`panose-1`, `panose-1`],
        [`pointerEvents`, `pointer-events`],
        [`renderingIntent`, `rendering-intent`],
        [`shapeRendering`, `shape-rendering`],
        [`stopColor`, `stop-color`],
        [`stopOpacity`, `stop-opacity`],
        [`strikethroughPosition`, `strikethrough-position`],
        [`strikethroughThickness`, `strikethrough-thickness`],
        [`strokeDasharray`, `stroke-dasharray`],
        [`strokeDashoffset`, `stroke-dashoffset`],
        [`strokeLinecap`, `stroke-linecap`],
        [`strokeLinejoin`, `stroke-linejoin`],
        [`strokeMiterlimit`, `stroke-miterlimit`],
        [`strokeOpacity`, `stroke-opacity`],
        [`strokeWidth`, `stroke-width`],
        [`textAnchor`, `text-anchor`],
        [`textDecoration`, `text-decoration`],
        [`textRendering`, `text-rendering`],
        [`transformOrigin`, `transform-origin`],
        [`underlinePosition`, `underline-position`],
        [`underlineThickness`, `underline-thickness`],
        [`unicodeBidi`, `unicode-bidi`],
        [`unicodeRange`, `unicode-range`],
        [`unitsPerEm`, `units-per-em`],
        [`vAlphabetic`, `v-alphabetic`],
        [`vHanging`, `v-hanging`],
        [`vIdeographic`, `v-ideographic`],
        [`vMathematical`, `v-mathematical`],
        [`vectorEffect`, `vector-effect`],
        [`vertAdvY`, `vert-adv-y`],
        [`vertOriginX`, `vert-origin-x`],
        [`vertOriginY`, `vert-origin-y`],
        [`wordSpacing`, `word-spacing`],
        [`writingMode`, `writing-mode`],
        [`xmlnsXlink`, `xmlns:xlink`],
        [`xHeight`, `x-height`],
      ]),
      yn =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function bn(e) {
      return yn.test(`` + e)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : e;
    }
    function xn() {}
    var Sn = null;
    function Cn(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var wn = null,
      Tn = null;
    function En(e) {
      var t = Ft(e);
      if (t && (e = t.stateNode)) {
        var n = e[Tt] || null;
        a: switch (((e = t.stateNode), t.type)) {
          case `input`:
            if (
              (sn(
                e,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              ),
              (t = n.name),
              n.type === `radio` && t != null)
            ) {
              for (n = e; n.parentNode;) n = n.parentNode;
              for (
                n = n.querySelectorAll(
                  `input[name="` + on(`` + t) + `"][type="radio"]`,
                ),
                  t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var a = r[Tt] || null;
                  if (!a) throw Error(i(90));
                  sn(
                    r,
                    a.value,
                    a.defaultValue,
                    a.defaultValue,
                    a.checked,
                    a.defaultChecked,
                    a.type,
                    a.name,
                  );
                }
              }
              for (t = 0; t < n.length; t++)
                ((r = n[t]), r.form === e.form && rn(r));
            }
            break a;
          case `textarea`:
            dn(e, n.value, n.defaultValue);
            break a;
          case `select`:
            ((t = n.value), t != null && un(e, !!n.multiple, t, !1));
        }
      }
    }
    var Dn = !1;
    function On(e, t, n) {
      if (Dn) return e(t, n);
      Dn = !0;
      try {
        return e(t);
      } finally {
        if (
          ((Dn = !1),
          (wn !== null || Tn !== null) &&
            (Rd(), wn && ((t = wn), (e = Tn), (Tn = wn = null), En(t), e)))
        )
          for (t = 0; t < e.length; t++) En(e[t]);
      }
    }
    function kn(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[Tt] || null;
      if (r === null) return null;
      n = r[t];
      a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          ((r = !r.disabled) ||
            ((e = e.type),
            (r =
              e !== `button` &&
              e !== `input` &&
              e !== `select` &&
              e !== `textarea`)),
            (e = !r));
          break a;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(i(231, t, typeof n));
      return n;
    }
    var An =
        typeof window < `u` &&
        window.document !== void 0 &&
        window.document.createElement !== void 0,
      jn = !1;
    if (An)
      try {
        var Mn = {};
        (Object.defineProperty(Mn, "passive", {
          get: function () {
            jn = !0;
          },
        }),
          window.addEventListener(`test`, Mn, Mn),
          window.removeEventListener(`test`, Mn, Mn));
      } catch {
        jn = !1;
      }
    var Nn = null,
      Pn = null,
      Fn = null;
    function In() {
      if (Fn) return Fn;
      var e,
        t = Pn,
        n = t.length,
        r,
        i = `value` in Nn ? Nn.value : Nn.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return (Fn = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function Ln(e) {
      var t = e.keyCode;
      return (
        `charCode` in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function Rn() {
      return !0;
    }
    function zn() {
      return !1;
    }
    function Bn(e) {
      function t(t, n, r, i, a) {
        for (var o in ((this._reactName = t),
        (this._targetInst = r),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = a),
        (this.currentTarget = null),
        e))
          e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented == null
              ? !1 === i.returnValue
              : i.defaultPrevented
          )
            ? Rn
            : zn),
          (this.isPropagationStopped = zn),
          this
        );
      }
      return (
        D(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != `unknown` && (e.returnValue = !1),
              (this.isDefaultPrevented = Rn));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
              (this.isPropagationStopped = Rn));
          },
          persist: function () {},
          isPersistent: Rn,
        }),
        t
      );
    }
    var Vn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      Hn = Bn(Vn),
      Un = D({}, Vn, { view: 0, detail: 0 }),
      Wn = Bn(Un),
      Gn,
      Kn,
      qn,
      Jn = D({}, Un, {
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
        getModifierState: ar,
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
          return `movementX` in e
            ? e.movementX
            : (e !== qn &&
                (qn && e.type === `mousemove`
                  ? ((Gn = e.screenX - qn.screenX),
                    (Kn = e.screenY - qn.screenY))
                  : (Kn = Gn = 0),
                (qn = e)),
              Gn);
        },
        movementY: function (e) {
          return `movementY` in e ? e.movementY : Kn;
        },
      }),
      Yn = Bn(Jn),
      Xn = Bn(D({}, Jn, { dataTransfer: 0 })),
      Zn = Bn(D({}, Un, { relatedTarget: 0 })),
      Qn = Bn(
        D({}, Vn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      ),
      $n = Bn(
        D({}, Vn, {
          clipboardData: function (e) {
            return `clipboardData` in e
              ? e.clipboardData
              : window.clipboardData;
          },
        }),
      ),
      er = Bn(D({}, Vn, { data: 0 })),
      tr = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`,
      },
      nr = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`,
      },
      rr = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`,
      };
    function ir(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = rr[e])
          ? !!t[e]
          : !1;
    }
    function ar() {
      return ir;
    }
    var or = Bn(
        D({}, Un, {
          key: function (e) {
            if (e.key) {
              var t = tr[e.key] || e.key;
              if (t !== `Unidentified`) return t;
            }
            return e.type === `keypress`
              ? ((e = Ln(e)), e === 13 ? `Enter` : String.fromCharCode(e))
              : e.type === `keydown` || e.type === `keyup`
                ? nr[e.keyCode] || `Unidentified`
                : ``;
          },
          code: 0,
          location: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          repeat: 0,
          locale: 0,
          getModifierState: ar,
          charCode: function (e) {
            return e.type === `keypress` ? Ln(e) : 0;
          },
          keyCode: function (e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
          },
          which: function (e) {
            return e.type === `keypress`
              ? Ln(e)
              : e.type === `keydown` || e.type === `keyup`
                ? e.keyCode
                : 0;
          },
        }),
      ),
      sr = Bn(
        D({}, Jn, {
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
      ),
      cr = Bn(D({}, Vn, { submitter: 0 })),
      lr = Bn(
        D({}, Un, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: ar,
        }),
      ),
      ur = Bn(D({}, Vn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      dr = Bn(
        D({}, Jn, {
          deltaX: function (e) {
            return `deltaX` in e
              ? e.deltaX
              : `wheelDeltaX` in e
                ? -e.wheelDeltaX
                : 0;
          },
          deltaY: function (e) {
            return `deltaY` in e
              ? e.deltaY
              : `wheelDeltaY` in e
                ? -e.wheelDeltaY
                : `wheelDelta` in e
                  ? -e.wheelDelta
                  : 0;
          },
          deltaZ: 0,
          deltaMode: 0,
        }),
      ),
      fr = Bn(D({}, Vn, { newState: 0, oldState: 0, source: 0 })),
      pr = [9, 13, 27, 32],
      mr = An && `CompositionEvent` in window,
      hr = null;
    An && `documentMode` in document && (hr = document.documentMode);
    var gr = An && `TextEvent` in window && !hr,
      _r = An && (!mr || (hr && 8 < hr && 11 >= hr)),
      vr = ` `,
      yr = !1;
    function br(e, t) {
      switch (e) {
        case `keyup`:
          return pr.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function xr(e) {
      return (
        (e = e.detail),
        typeof e == `object` && `data` in e ? e.data : null
      );
    }
    var Sr = !1;
    function Cr(e, t) {
      switch (e) {
        case `compositionend`:
          return xr(t);
        case `keypress`:
          return t.which === 32 ? ((yr = !0), vr) : null;
        case `textInput`:
          return ((e = t.data), e === vr && yr ? null : e);
        default:
          return null;
      }
    }
    function wr(e, t) {
      if (Sr)
        return e === `compositionend` || (!mr && br(e, t))
          ? ((e = In()), (Fn = Pn = Nn = null), (Sr = !1), e)
          : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case `compositionend`:
          return _r && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var Tr = {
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
    function Er(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!Tr[e.type] : t === `textarea`;
    }
    function Dr(e, t, n, r) {
      (wn ? (Tn ? Tn.push(r) : (Tn = [r])) : (wn = r),
        (t = Jf(t, `onChange`)),
        0 < t.length &&
          ((n = new Hn(`onChange`, `change`, null, n, r)),
          e.push({ event: n, listeners: t })));
    }
    var Or = null,
      kr = null;
    function Ar(e) {
      Vf(e, 0);
    }
    function jr(e) {
      if (rn(It(e))) return e;
    }
    function Mr(e, t) {
      if (e === `change`) return t;
    }
    var Nr = !1;
    if (An) {
      var Pr;
      if (An) {
        var L = `oninput` in document;
        if (!L) {
          var Fr = document.createElement(`div`);
          (Fr.setAttribute(`oninput`, `return;`),
            (L = typeof Fr.oninput == `function`));
        }
        Pr = L;
      } else Pr = !1;
      Nr = Pr && (!document.documentMode || 9 < document.documentMode);
    }
    function Ir() {
      Or && (Or.detachEvent(`onpropertychange`, Lr), (kr = Or = null));
    }
    function Lr(e) {
      if (e.propertyName === `value` && jr(kr)) {
        var t = [];
        (Dr(t, kr, e, Cn(e)), On(Ar, t));
      }
    }
    function Rr(e, t, n) {
      e === `focusin`
        ? (Ir(), (Or = t), (kr = n), Or.attachEvent(`onpropertychange`, Lr))
        : e === `focusout` && Ir();
    }
    function zr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`)
        return jr(kr);
    }
    function Br(e, t) {
      if (e === `click`) return jr(t);
    }
    function Vr(e, t) {
      if (e === `input` || e === `change`) return jr(t);
    }
    function Hr(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var Ur = typeof Object.is == `function` ? Object.is : Hr;
    function Wr(e, t) {
      if (Ur(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!Le.call(t, i) || !Ur(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Gr(e) {
      if (((e ||= typeof document < `u` ? document : void 0), e === void 0))
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function Kr(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e;
    }
    function qr(e, t) {
      var n = Kr(e);
      e = 0;
      for (var r; n;) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t))
            return { node: n, offset: t - e };
          e = r;
        }
        a: {
          for (; n;) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break a;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = Kr(n);
      }
    }
    function Jr(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? Jr(e, t.parentNode)
              : `contains` in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function Yr(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = Gr(e.document); t instanceof e.HTMLIFrameElement;) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = Gr(e.document);
      }
      return t;
    }
    function Xr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === `input` &&
          (e.type === `text` ||
            e.type === `search` ||
            e.type === `tel` ||
            e.type === `url` ||
            e.type === `password`)) ||
          t === `textarea` ||
          e.contentEditable === `true`)
      );
    }
    var Zr = An && `documentMode` in document && 11 >= document.documentMode,
      Qr = null,
      $r = null,
      ei = null,
      ti = !1;
    function ni(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      ti ||
        Qr == null ||
        Qr !== Gr(r) ||
        ((r = Qr),
        `selectionStart` in r && Xr(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (ei && Wr(ei, r)) ||
          ((ei = r),
          (r = Jf($r, `onSelect`)),
          0 < r.length &&
            ((t = new Hn(`onSelect`, `select`, null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = Qr))));
    }
    function ri(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n[`Webkit` + e] = `webkit` + t),
        (n[`Moz` + e] = `moz` + t),
        n
      );
    }
    var R = {
        animationend: ri(`Animation`, `AnimationEnd`),
        animationiteration: ri(`Animation`, `AnimationIteration`),
        animationstart: ri(`Animation`, `AnimationStart`),
        transitionrun: ri(`Transition`, `TransitionRun`),
        transitionstart: ri(`Transition`, `TransitionStart`),
        transitioncancel: ri(`Transition`, `TransitionCancel`),
        transitionend: ri(`Transition`, `TransitionEnd`),
      },
      ii = {},
      ai = {};
    An &&
      ((ai = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete R.animationend.animation,
        delete R.animationiteration.animation,
        delete R.animationstart.animation),
      `TransitionEvent` in window || delete R.transitionend.transition);
    function oi(e) {
      if (ii[e]) return ii[e];
      if (!R[e]) return e;
      var t = R[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in ai) return (ii[e] = t[n]);
      return e;
    }
    var si = oi(`animationend`),
      ci = oi(`animationiteration`),
      li = oi(`animationstart`),
      ui = oi(`transitionrun`),
      di = oi(`transitionstart`),
      fi = oi(`transitioncancel`),
      pi = oi(`transitionend`),
      mi = new Map(),
      hi =
        `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
          ` `,
        );
    hi.push(`scrollEnd`);
    function gi(e, t) {
      (mi.set(e, t), Ht(t, [e]));
    }
    var _i = 0;
    function vi(e, t) {
      if (e.name != null && e.name !== `auto`) return e.name;
      if (t.autoName !== null) return t.autoName;
      e = yd.identifierPrefix;
      var n = _i++;
      return ((e = `_` + e + `t_` + n.toString(32) + `_`), (t.autoName = e));
    }
    function yi(e) {
      if (e == null || typeof e == `string`) return e;
      var t = null,
        n = Dd;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = e[n[r]];
          if (i != null) {
            if (i === `none`) return `none`;
            t = t == null ? i : t + (` ` + i);
          }
        }
      return t ?? e.default;
    }
    function bi(e, t) {
      return (
        (e = yi(e)),
        (t = yi(t)),
        t == null ? (e === `auto` ? null : e) : t === `auto` ? null : t
      );
    }
    var xi =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      Si = [],
      Ci = 0,
      wi = 0;
    function Ti() {
      for (var e = Ci, t = (wi = Ci = 0); t < e;) {
        var n = Si[t];
        Si[t++] = null;
        var r = Si[t];
        Si[t++] = null;
        var i = Si[t];
        Si[t++] = null;
        var a = Si[t];
        if (((Si[t++] = null), r !== null && i !== null)) {
          var o = r.pending;
          (o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
            (r.pending = i));
        }
        a !== 0 && ki(n, i, a);
      }
    }
    function Ei(e, t, n, r) {
      ((Si[Ci++] = e),
        (Si[Ci++] = t),
        (Si[Ci++] = n),
        (Si[Ci++] = r),
        (wi |= r),
        (e.lanes |= r),
        (e = e.alternate),
        e !== null && (e.lanes |= r));
    }
    function Di(e, t, n, r) {
      return (Ei(e, t, n, r), Ai(e));
    }
    function Oi(e, t) {
      return (Ei(e, null, null, t), Ai(e));
    }
    function ki(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      r !== null && (r.lanes |= n);
      for (var i = !1, a = e.return; a !== null;)
        ((a.childLanes |= n),
          (r = a.alternate),
          r !== null && (r.childLanes |= n),
          a.tag === 22 &&
            ((e = a.stateNode), e === null || e._visibility & 1 || (i = !0)),
          (e = a),
          (a = a.return));
      return e.tag === 3
        ? ((a = e.stateNode),
          i &&
            t !== null &&
            ((i = 31 - et(n)),
            (e = a.hiddenUpdates),
            (r = e[i]),
            r === null ? (e[i] = [t]) : r.push(t),
            (t.lane = n | 536870912)),
          a)
        : null;
    }
    function Ai(e) {
      if (50 < Od) throw ((Od = 0), (kd = null), Error(i(185)));
      for (var t = e.return; t !== null;) ((e = t), (t = e.return));
      return e.tag === 3 ? e.stateNode : null;
    }
    var ji = {};
    function Mi(e, t, n, r) {
      ((this.tag = e),
        (this.key = n),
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
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function Ni(e, t, n, r) {
      return new Mi(e, t, n, r);
    }
    function Pi(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function Fi(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = Ni(e.tag, t, e.key, e.mode)),
            (n.elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = e.flags & 1206910976),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        (n.refCleanup = e.refCleanup),
        n
      );
    }
    function Ii(e, t) {
      e.flags &= 1206910978;
      var n = e.alternate;
      return (
        n === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = n.childLanes),
            (e.lanes = n.lanes),
            (e.child = n.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = n.memoizedProps),
            (e.memoizedState = n.memoizedState),
            (e.updateQueue = n.updateQueue),
            (e.type = n.type),
            (t = n.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function Li(e, t, n, r, a, o) {
      var s = 0;
      if (((r = e), typeof r == `function`)) Pi(r) && (s = 1);
      else if (typeof r == `string`)
        s = qm(e, n, Se.current)
          ? 26
          : e === `html` || e === `head` || e === `body`
            ? 27
            : 5;
      else
        a: switch (r) {
          case se:
            return (
              (e = Ni(31, n, t, a)),
              (e.elementType = se),
              (e.lanes = o),
              e
            );
          case ee:
            return Ri(n.children, a, o, t);
          case te:
            ((s = 8), (a |= 24));
            break;
          case ne:
            return (
              (e = Ni(12, n, t, a | 2)),
              (e.elementType = ne),
              (e.lanes = o),
              e
            );
          case ie:
            return (
              (e = Ni(13, n, t, a)),
              (e.elementType = ie),
              (e.lanes = o),
              e
            );
          case N:
            return (
              (e = Ni(19, n, t, a)),
              (e.elementType = N),
              (e.lanes = o),
              e
            );
          case ce:
          case ue:
            return (
              (e = a | 32),
              (e = Ni(30, n, t, e)),
              (e.elementType = ue),
              (e.lanes = o),
              (e.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              e
            );
          default:
            if (typeof r == `object` && r)
              switch (r.$$typeof) {
                case M:
                  s = 10;
                  break a;
                case j:
                  s = 9;
                  break a;
                case re:
                  s = 11;
                  break a;
                case ae:
                  s = 14;
                  break a;
                case oe:
                  ((s = 16), (r = null));
                  break a;
              }
            ((s = 29),
              (n = Error(i(130, e === null ? `null` : typeof e, ``))),
              (r = null));
        }
      return (
        (t = Ni(s, n, t, a)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = o),
        t
      );
    }
    function Ri(e, t, n, r) {
      return ((e = Ni(7, e, r, t)), (e.lanes = n), e);
    }
    function zi(e, t, n) {
      return ((e = Ni(6, e, null, t)), (e.lanes = n), e);
    }
    function Bi(e) {
      var t = Ni(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function Vi(e, t, n) {
      return (
        (t = Ni(4, e.children === null ? [] : e.children, e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var Hi = new WeakMap();
    function Ui(e, t) {
      if (typeof e == `object` && e) {
        var n = Hi.get(e);
        return n === void 0
          ? ((t = { value: e, source: t, stack: Ie(t) }), Hi.set(e, t), t)
          : n;
      }
      return { value: e, source: t, stack: Ie(t) };
    }
    var Wi = [],
      Gi = 0,
      Ki = null,
      qi = 0,
      Ji = [],
      Yi = 0,
      Xi = null,
      Zi = 1,
      Qi = ``;
    function $i(e, t) {
      ((Wi[Gi++] = qi), (Wi[Gi++] = Ki), (Ki = e), (qi = t));
    }
    function ea(e, t, n) {
      ((Ji[Yi++] = Zi), (Ji[Yi++] = Qi), (Ji[Yi++] = Xi), (Xi = e));
      var r = Zi;
      e = Qi;
      var i = 32 - et(r) - 1;
      ((r &= ~(1 << i)), (n += 1));
      var a = 32 - et(t) + i;
      if (30 < a) {
        var o = i - (i % 5);
        ((a = (r & ((1 << o) - 1)).toString(32)),
          (r >>= o),
          (i -= o),
          (Zi = (1 << (32 - et(t) + i)) | (n << i) | r),
          (Qi = a + e));
      } else ((Zi = (1 << a) | (n << i) | r), (Qi = e));
    }
    function ta(e) {
      e.return !== null && ($i(e, 1), ea(e, 1, 0));
    }
    function na(e) {
      for (; e === Ki;)
        ((Ki = Wi[--Gi]), (Wi[Gi] = null), (qi = Wi[--Gi]), (Wi[Gi] = null));
      for (; e === Xi;)
        ((Xi = Ji[--Yi]),
          (Ji[Yi] = null),
          (Qi = Ji[--Yi]),
          (Ji[Yi] = null),
          (Zi = Ji[--Yi]),
          (Ji[Yi] = null));
    }
    function ra(e, t) {
      ((Ji[Yi++] = Zi),
        (Ji[Yi++] = Qi),
        (Ji[Yi++] = Xi),
        (Zi = t.id),
        (Qi = t.overflow),
        (Xi = e));
    }
    var ia = null,
      z = null,
      B = !1,
      aa = null,
      oa = !1,
      sa = Error(i(519));
    function ca(e) {
      throw (
        ma(
          Ui(
            Error(
              i(
                418,
                1 < arguments.length && arguments[1] !== void 0 && arguments[1]
                  ? `text`
                  : `HTML`,
                ``,
              ),
            ),
            e,
          ),
        ),
        sa
      );
    }
    function la(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[wt] = e), (t[Tt] = r), n)) {
        case `dialog`:
          (Q(`cancel`, t), Q(`close`, t));
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          Q(`load`, t);
          break;
        case `video`:
        case `audio`:
          for (n = 0; n < zf.length; n++) Q(zf[n], t);
          break;
        case `source`:
          Q(`error`, t);
          break;
        case `img`:
        case `image`:
        case `link`:
          (Q(`error`, t), Q(`load`, t));
          break;
        case `details`:
          Q(`toggle`, t);
          break;
        case `input`:
          (Q(`invalid`, t),
            cn(
              t,
              r.value,
              r.defaultValue,
              r.checked,
              r.defaultChecked,
              r.type,
              r.name,
              !0,
            ));
          break;
        case `select`:
          Q(`invalid`, t);
          break;
        case `textarea`:
          (Q(`invalid`, t), fn(t, r.value, r.defaultValue, r.children));
      }
      ((n = r.children),
        (typeof n != `string` &&
          typeof n != `number` &&
          typeof n != `bigint`) ||
        t.textContent === `` + n ||
        !0 === r.suppressHydrationWarning ||
        ep(t.textContent, n)
          ? (r.popover != null && (Q(`beforetoggle`, t), Q(`toggle`, t)),
            r.onScroll != null && Q(`scroll`, t),
            r.onScrollEnd != null && Q(`scrollend`, t),
            r.onClick != null && (t.onclick = xn),
            (t = !0))
          : (t = !1),
        t || ca(e, !0));
    }
    function ua(e) {
      for (ia = e.return; ia;)
        switch (ia.tag) {
          case 5:
          case 31:
          case 13:
            oa = !1;
            return;
          case 27:
          case 3:
            oa = !0;
            return;
          default:
            ia = ia.return;
        }
    }
    function da(e) {
      if (e !== ia) return !1;
      if (!B) return (ua(e), (B = !0), !1);
      var t = e.tag,
        n;
      if (
        ((n = t !== 3 && t !== 27) &&
          ((n = t === 5) &&
            ((n = e.type),
            (n =
              n === `form` || n === `button` || pp(e.type, e.memoizedProps))),
          (n = !n)),
        n && z && ca(e),
        ua(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(i(317));
        z = dm(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(i(317));
        z = dm(e);
      } else
        t === 27
          ? ((t = z), Sp(e.type) ? ((e = um), (um = null), (z = e)) : (z = t))
          : (z = ia ? lm(e.stateNode.nextSibling) : null);
      return !0;
    }
    function fa() {
      ((z = ia = null), (B = !1));
    }
    function pa() {
      var e = aa;
      return (
        e !== null &&
          (dd === null ? (dd = e) : dd.push.apply(dd, e), (aa = null)),
        e
      );
    }
    function ma(e) {
      aa === null ? (aa = [e]) : aa.push(e);
    }
    var ha = ye(null),
      ga = null,
      _a = null;
    function va(e, t, n) {
      (xe(ha, t._currentValue), (t._currentValue = n));
    }
    function ya(e) {
      ((e._currentValue = ha.current), be(ha));
    }
    function ba(e, t, n) {
      for (; e !== null;) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) === t
            ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
            : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function xa(e, t, n, r) {
      var a = e.child;
      for (a !== null && (a.return = e); a !== null;) {
        var o = a.dependencies;
        if (o !== null) {
          var s = a.child;
          o = o.firstContext;
          a: for (; o !== null;) {
            var c = o;
            o = a;
            for (var l = 0; l < t.length; l++)
              if (c.context === t[l]) {
                ((o.lanes |= n),
                  (c = o.alternate),
                  c !== null && (c.lanes |= n),
                  ba(o.return, n, e),
                  r || (s = null));
                break a;
              }
            o = c.next;
          }
        } else if (a.tag === 18) {
          if (((s = a.return), s === null)) throw Error(i(341));
          ((s.lanes |= n),
            (o = s.alternate),
            o !== null && (o.lanes |= n),
            ba(s, n, e),
            (s = null));
        } else
          a.tag === 13 &&
          a.memoizedState !== null &&
          a.memoizedState.dehydrated === null
            ? ((a.lanes |= n),
              (s = a.alternate),
              s !== null && (s.lanes |= n),
              ba(a.return, n, e),
              (s = a.child),
              (s = s === null ? null : s.sibling))
            : (s = a.child);
        if (s !== null) s.return = a;
        else
          for (s = a; s !== null;) {
            if (s === e) {
              s = null;
              break;
            }
            if (((a = s.sibling), a !== null)) {
              ((a.return = s.return), (s = a));
              break;
            }
            s = s.return;
          }
        a = s;
      }
    }
    function Sa(e, t, n, r) {
      e = null;
      for (var a = t, o = !1; a !== null;) {
        if (!o) {
          if (a.flags & 524288) o = !0;
          else if (a.flags & 262144) break;
        }
        if (a.tag === 10) {
          var s = a.alternate;
          if (s === null) throw Error(i(387));
          if (((s = s.memoizedProps), s !== null)) {
            var c = a.type;
            Ur(a.pendingProps.value, s.value) ||
              (e === null ? (e = [c]) : e.push(c));
          }
        } else if (a === Te.current) {
          if (((s = a.alternate), s === null)) throw Error(i(387));
          s.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
            (e === null ? (e = [sh]) : e.push(sh));
        }
        a = a.return;
      }
      return (e !== null && xa(t, e, n, r), (t.flags |= 262144), e !== null);
    }
    function Ca(e) {
      for (e = e.firstContext; e !== null;) {
        if (!Ur(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function wa(e) {
      ((ga = e),
        (_a = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null));
    }
    function Ta(e) {
      return Da(ga, e);
    }
    function Ea(e, t) {
      return (ga === null && wa(e), Da(e, t));
    }
    function Da(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), _a === null)) {
        if (e === null) throw Error(i(308));
        ((_a = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288));
      } else _a = _a.next = t;
      return n;
    }
    var Oa =
        typeof AbortController < `u`
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (t, n) {
                    e.push(n);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (e) {
                    return e();
                  }));
              };
            },
      ka = t.unstable_scheduleCallback,
      Aa = t.unstable_NormalPriority,
      ja = {
        $$typeof: M,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function Ma() {
      return { controller: new Oa(), data: new Map(), refCount: 0 };
    }
    function Na(e) {
      (e.refCount--,
        e.refCount === 0 &&
          ka(Aa, function () {
            e.controller.abort();
          }));
    }
    function Pa(e, t) {
      if (e.pendingLanes & 4194048) {
        var n = e.transitionTypes;
        for (
          n === null && (n = e.transitionTypes = []), e = 0;
          e < t.length;
          e++
        ) {
          var r = t[e];
          n.indexOf(r) === -1 && n.push(r);
        }
      }
    }
    var Fa = null;
    function Ia(e) {
      var t = e.transitionTypes;
      return ((e.transitionTypes = null), t);
    }
    var La = null,
      Ra = 0,
      za = 0,
      Ba = null;
    function Va(e, t) {
      if (La === null) {
        var n = (La = []);
        ((Ra = 0),
          (za = Pf()),
          (Ba = {
            status: `pending`,
            value: void 0,
            then: function (e) {
              n.push(e);
            },
          }));
      }
      return (Ra++, t.then(Ha, Ha), t);
    }
    function Ha() {
      if (--Ra === 0 && ((Fa = null), La !== null)) {
        Ba !== null && (Ba.status = `fulfilled`);
        var e = La;
        ((La = null), (za = 0), (Ba = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function Ua(e, t) {
      var n = [],
        r = {
          status: `pending`,
          value: null,
          reason: null,
          then: function (e) {
            n.push(e);
          },
        };
      return (
        e.then(
          function () {
            ((r.status = `fulfilled`), (r.value = t));
            for (var e = 0; e < n.length; e++) (0, n[e])(t);
          },
          function (e) {
            for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)
              (0, n[e])(void 0);
          },
        ),
        r
      );
    }
    var Wa = F.S;
    F.S = function (e, t) {
      if (
        ((md = He()),
        typeof t == `object` && t && typeof t.then == `function` && Va(e, t),
        Fa !== null)
      )
        for (var n = bf; n !== null;) (Pa(n, Fa), (n = n.next));
      if (((n = e.types), n !== null)) {
        for (var r = bf; r !== null;) (Pa(r, n), (r = r.next));
        if (za !== 0) {
          ((r = Fa), r === null && (r = Fa = []));
          for (var i = 0; i < n.length; i++) {
            var a = n[i];
            r.indexOf(a) === -1 && r.push(a);
          }
        }
      }
      Wa !== null && Wa(e, t);
    };
    var Ga = ye(null);
    function Ka() {
      var e = Ga.current;
      return e === null ? Zu.pooledCache : e;
    }
    function qa(e, t) {
      t === null ? xe(Ga, Ga.current) : xe(Ga, t.pool);
    }
    function Ja() {
      var e = Ka();
      return e === null ? null : { parent: ja._currentValue, pool: e };
    }
    var Ya = Error(i(460)),
      Xa = Error(i(474)),
      Za = Error(i(542)),
      Qa = { then: function () {} };
    function $a(e) {
      return ((e = e.status), e === `fulfilled` || e === `rejected`);
    }
    function eo(e, t, n) {
      switch (
        ((n = e[n]),
        n === void 0 ? e.push(t) : n !== t && (t.then(xn, xn), (t = n)),
        t.status)
      ) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw (
            (e = t.reason),
            io(e),
            e === void 0 && !(`reason` in t) ? Error(i(600)) : e
          );
        default:
          if (typeof t.status == `string`) t.then(xn, xn);
          else {
            if (((e = Zu), e !== null && 100 < e.shellSuspendCounter))
              throw Error(i(482));
            ((e = t),
              (e.status = `pending`),
              e.then(
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `fulfilled`), (n.value = e));
                  }
                },
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `rejected`), (n.reason = e));
                  }
                },
              ));
          }
          switch (t.status) {
            case `fulfilled`:
              return t.value;
            case `rejected`:
              throw ((e = t.reason), io(e), e);
          }
          throw ((no = t), Ya);
      }
    }
    function to(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function`
          ? ((no = e), Ya)
          : e;
      }
    }
    var no = null;
    function ro() {
      if (no === null) throw Error(i(459));
      var e = no;
      return ((no = null), e);
    }
    function io(e) {
      if (e === Ya || e === Za) throw Error(i(483));
    }
    var ao = null,
      oo = 0;
    function so(e) {
      var t = oo;
      return ((oo += 1), ao === null && (ao = []), eo(ao, e, t));
    }
    function co(e, t) {
      ((t = t.props.ref), (e.ref = t === void 0 ? null : t));
    }
    function lo(e, t) {
      throw t.$$typeof === O
        ? Error(i(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            i(
              31,
              e === `[object Object]`
                ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                : e,
            ),
          ));
    }
    function uo(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; r !== null;) (t(n, r), (r = r.sibling));
        return null;
      }
      function r(e) {
        for (var t = new Map(); e !== null;)
          (e.key === null ? t.set(e.index, e) : t.set(e.key, e),
            (e = e.sibling));
        return t;
      }
      function a(e, t) {
        return ((e = Fi(e, t)), (e.index = 0), (e.sibling = null), e);
      }
      function o(t, n, r) {
        return (
          (t.index = r),
          e
            ? ((r = t.alternate),
              r === null
                ? ((t.flags |= 134217730), n)
                : ((r = r.index), r < n ? ((t.flags |= 2), n) : r))
            : ((t.flags |= 1048576), n)
        );
      }
      function s(t) {
        return (e && t.alternate === null && (t.flags |= 134217730), t);
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6
          ? ((t = zi(n, e.mode, r)), (t.return = e), t)
          : ((t = a(t, n)), (t.return = e), t);
      }
      function l(e, t, n, r) {
        var i = n.type;
        return i === ee
          ? ((e = d(e, t, n.props.children, r, n.key)), co(e, n), e)
          : t !== null &&
              (t.elementType === i ||
                (typeof i == `object` &&
                  i &&
                  i.$$typeof === oe &&
                  to(i) === t.type))
            ? ((t = a(t, n.props)), co(t, n), (t.return = e), t)
            : ((t = Li(n.type, n.key, n.props, null, e.mode, r)),
              co(t, n),
              (t.return = e),
              t);
      }
      function u(e, t, n, r) {
        return t === null ||
          t.tag !== 4 ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? ((t = Vi(n, e.mode, r)), (t.return = e), t)
          : ((t = a(t, n.children || [])), (t.return = e), t);
      }
      function d(e, t, n, r, i) {
        return t === null || t.tag !== 7
          ? ((t = Ri(n, e.mode, r, i)), (t.return = e), t)
          : ((t = a(t, n)), (t.return = e), t);
      }
      function f(e, t, n) {
        if (
          (typeof t == `string` && t !== ``) ||
          typeof t == `number` ||
          typeof t == `bigint`
        )
          return ((t = zi(`` + t, e.mode, n)), (t.return = e), t);
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case k:
              return (
                (n = Li(t.type, t.key, t.props, null, e.mode, n)),
                co(n, t),
                (n.return = e),
                n
              );
            case A:
              return ((t = Vi(t, e.mode, n)), (t.return = e), t);
            case oe:
              return ((t = to(t)), f(e, t, n));
          }
          if (he(t) || fe(t))
            return ((t = Ri(t, e.mode, n, null)), (t.return = e), t);
          if (typeof t.then == `function`) return f(e, so(t), n);
          if (t.$$typeof === M) return f(e, Ea(e, t), n);
          lo(e, t);
        }
        return null;
      }
      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if (
          (typeof n == `string` && n !== ``) ||
          typeof n == `number` ||
          typeof n == `bigint`
        )
          return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case k:
              return n.key === i ? l(e, t, n, r) : null;
            case A:
              return n.key === i ? u(e, t, n, r) : null;
            case oe:
              return ((n = to(n)), p(e, t, n, r));
          }
          if (he(n) || fe(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, so(n), r);
          if (n.$$typeof === M) return p(e, t, Ea(e, n), r);
          lo(e, n);
        }
        return null;
      }
      function m(e, t, n, r, i) {
        if (
          (typeof r == `string` && r !== ``) ||
          typeof r == `number` ||
          typeof r == `bigint`
        )
          return ((e = e.get(n) || null), c(t, e, `` + r, i));
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case k:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                l(t, e, r, i)
              );
            case A:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                u(t, e, r, i)
              );
            case oe:
              return ((r = to(r)), m(e, t, n, r, i));
          }
          if (he(r) || fe(r))
            return ((e = e.get(n) || null), d(t, e, r, i, null));
          if (typeof r.then == `function`) return m(e, t, n, so(r), i);
          if (r.$$typeof === M) return m(e, t, n, Ea(t, r), i);
          lo(t, r);
        }
        return null;
      }
      function h(i, a, s, c) {
        for (
          var l = null, u = null, d = a, h = (a = 0), g = null;
          d !== null && h < s.length;
          h++
        ) {
          d.index > h ? ((g = d), (d = null)) : (g = d.sibling);
          var _ = p(i, d, s[h], c);
          if (_ === null) {
            d === null && (d = g);
            break;
          }
          (e && d && _.alternate === null && t(i, d),
            (a = o(_, a, h)),
            u === null ? (l = _) : (u.sibling = _),
            (u = _),
            (d = g));
        }
        if (h === s.length) return (n(i, d), B && $i(i, h), l);
        if (d === null) {
          for (; h < s.length; h++)
            ((d = f(i, s[h], c)),
              d !== null &&
                ((a = o(d, a, h)),
                u === null ? (l = d) : (u.sibling = d),
                (u = d)));
          return (B && $i(i, h), l);
        }
        for (d = r(d); h < s.length; h++)
          ((g = m(d, i, h, s[h], c)),
            g !== null &&
              (e &&
                ((_ = g.alternate),
                _ !== null && d.delete(_.key === null ? h : _.key)),
              (a = o(g, a, h)),
              u === null ? (l = g) : (u.sibling = g),
              (u = g)));
        return (
          e &&
            d.forEach(function (e) {
              return t(i, e);
            }),
          B && $i(i, h),
          l
        );
      }
      function g(a, s, c, l) {
        if (c == null) throw Error(i(151));
        for (
          var u = null, d = null, h = s, g = (s = 0), _ = null, v = c.next();
          h !== null && !v.done;
          g++, v = c.next()
        ) {
          h.index > g ? ((_ = h), (h = null)) : (_ = h.sibling);
          var y = p(a, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break;
          }
          (e && h && y.alternate === null && t(a, h),
            (s = o(y, s, g)),
            d === null ? (u = y) : (d.sibling = y),
            (d = y),
            (h = _));
        }
        if (v.done) return (n(a, h), B && $i(a, g), u);
        if (h === null) {
          for (; !v.done; g++, v = c.next())
            ((v = f(a, v.value, l)),
              v !== null &&
                ((s = o(v, s, g)),
                d === null ? (u = v) : (d.sibling = v),
                (d = v)));
          return (B && $i(a, g), u);
        }
        for (h = r(h); !v.done; g++, v = c.next())
          ((v = m(h, a, g, v.value, l)),
            v !== null &&
              (e &&
                ((_ = v.alternate),
                _ !== null && h.delete(_.key === null ? g : _.key)),
              (s = o(v, s, g)),
              d === null ? (u = v) : (d.sibling = v),
              (d = v)));
        return (
          e &&
            h.forEach(function (e) {
              return t(a, e);
            }),
          B && $i(a, g),
          u
        );
      }
      function _(e, r, o, c) {
        if (
          (typeof o == `object` &&
            o &&
            o.type === ee &&
            o.key === null &&
            o.props.ref === void 0 &&
            (o = o.props.children),
          typeof o == `object` && o)
        ) {
          switch (o.$$typeof) {
            case k:
              a: {
                for (var l = o.key; r !== null;) {
                  if (r.key === l) {
                    if (((l = o.type), l === ee)) {
                      if (r.tag === 7) {
                        (n(e, r.sibling),
                          (c = a(r, o.props.children)),
                          co(c, o),
                          (c.return = e),
                          (e = c));
                        break a;
                      }
                    } else if (
                      r.elementType === l ||
                      (typeof l == `object` &&
                        l &&
                        l.$$typeof === oe &&
                        to(l) === r.type)
                    ) {
                      (n(e, r.sibling),
                        (c = a(r, o.props)),
                        co(c, o),
                        (c.return = e),
                        (e = c));
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  (t(e, r), (r = r.sibling));
                }
                o.type === ee
                  ? ((c = Ri(o.props.children, e.mode, c, o.key)),
                    co(c, o),
                    (c.return = e),
                    (e = c))
                  : ((c = Li(o.type, o.key, o.props, null, e.mode, c)),
                    co(c, o),
                    (c.return = e),
                    (e = c));
              }
              return s(e);
            case A:
              a: {
                for (l = o.key; r !== null;) {
                  if (r.key === l) {
                    if (
                      r.tag === 4 &&
                      r.stateNode.containerInfo === o.containerInfo &&
                      r.stateNode.implementation === o.implementation
                    ) {
                      (n(e, r.sibling),
                        (c = a(r, o.children || [])),
                        (c.return = e),
                        (e = c));
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  (t(e, r), (r = r.sibling));
                }
                ((c = Vi(o, e.mode, c)), (c.return = e), (e = c));
              }
              return s(e);
            case oe:
              return ((o = to(o)), _(e, r, o, c));
          }
          if (he(o)) return h(e, r, o, c);
          if (fe(o)) {
            if (((l = fe(o)), typeof l != `function`)) throw Error(i(150));
            return ((o = l.call(o)), g(e, r, o, c));
          }
          if (typeof o.then == `function`) return _(e, r, so(o), c);
          if (o.$$typeof === M) return _(e, r, Ea(e, o), c);
          lo(e, o);
        }
        return (typeof o == `string` && o !== ``) ||
          typeof o == `number` ||
          typeof o == `bigint`
          ? ((o = `` + o),
            r !== null && r.tag === 6
              ? (n(e, r.sibling), (c = a(r, o)), (c.return = e), (e = c))
              : (n(e, r), (c = zi(o, e.mode, c)), (c.return = e), (e = c)),
            s(e))
          : n(e, r);
      }
      return function (e, t, n, r) {
        try {
          oo = 0;
          var i = _(e, t, n, r);
          return ((ao = null), i);
        } catch (t) {
          if (t === Ya || t === Za) throw t;
          var a = Ni(29, t, null, e.mode);
          return ((a.lanes = r), (a.return = e), a);
        }
      };
    }
    var fo = uo(!0),
      po = uo(!1),
      mo = !1;
    function ho(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function go(e, t) {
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
    function _o(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function vo(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), Xu & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          (t = Ai(e)),
          ki(e, null, n),
          t
        );
      }
      return (Ei(e, r, t, n), Ai(e));
    }
    function yo(e, t, n) {
      if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), _t(e, n));
      }
    }
    function bo(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var i = null,
          a = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var o = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null,
            };
            (a === null ? (i = a = o) : (a = a.next = o), (n = n.next));
          } while (n !== null);
          a === null ? (i = a = t) : (a = a.next = t);
        } else i = a = t;
        ((n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          callbacks: r.callbacks,
        }),
          (e.updateQueue = n));
      } else
        ((e = n.lastBaseUpdate),
          e === null ? (n.firstBaseUpdate = t) : (e.next = t),
          (n.lastBaseUpdate = t));
    }
    var xo = !1;
    function So() {
      if (xo) {
        var e = Ba;
        if (e !== null) throw e;
      }
    }
    function Co(e, t, n, r) {
      xo = !1;
      var i = e.updateQueue;
      mo = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        ((c.next = null), o === null ? (a = l) : (o.next = l), (o = c));
        var u = e.alternate;
        u !== null &&
          ((u = u.updateQueue),
          (s = u.lastBaseUpdate),
          s !== o &&
            (s === null ? (u.firstBaseUpdate = l) : (s.next = l),
            (u.lastBaseUpdate = c)));
      }
      if (a !== null) {
        var d = i.baseState;
        ((o = 0), (u = l = c = null), (s = a));
        do {
          var f = s.lane & -536870913,
            p = f !== s.lane;
          if (p ? (Z & f) === f : (r & f) === f) {
            (f !== 0 && f === za && (xo = !0),
              u !== null &&
                (u = u.next =
                  {
                    lane: 0,
                    tag: s.tag,
                    payload: s.payload,
                    callback: null,
                    next: null,
                  }));
            a: {
              var m = e,
                h = s;
              f = t;
              var g = n;
              switch (h.tag) {
                case 1:
                  if (((m = h.payload), typeof m == `function`)) {
                    d = m.call(g, d, f);
                    break a;
                  }
                  d = m;
                  break a;
                case 3:
                  m.flags = (m.flags & -65537) | 128;
                case 0:
                  if (
                    ((m = h.payload),
                    (f = typeof m == `function` ? m.call(g, d, f) : m),
                    f == null)
                  )
                    break a;
                  d = D({}, d, f);
                  break a;
                case 2:
                  mo = !0;
              }
            }
            ((f = s.callback),
              f !== null &&
                ((e.flags |= 64),
                p && (e.flags |= 8192),
                (p = i.callbacks),
                p === null ? (i.callbacks = [f]) : p.push(f)));
          } else
            ((p = {
              lane: f,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            }),
              u === null ? ((l = u = p), (c = d)) : (u = u.next = p),
              (o |= f));
          if (((s = s.next), s === null)) {
            if (((s = i.shared.pending), s === null)) break;
            ((p = s),
              (s = p.next),
              (p.next = null),
              (i.lastBaseUpdate = p),
              (i.shared.pending = null));
          }
        } while (1);
        (u === null && (c = d),
          (i.baseState = c),
          (i.firstBaseUpdate = l),
          (i.lastBaseUpdate = u),
          a === null && (i.shared.lanes = 0),
          (ad |= o),
          (e.lanes = o),
          (e.memoizedState = d));
      }
    }
    function wo(e, t) {
      if (typeof e != `function`) throw Error(i(191, e));
      e.call(t);
    }
    function To(e, t) {
      var n = e.callbacks;
      if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++) wo(n[e], t);
    }
    var Eo = ye(null),
      Do = ye(0);
    function Oo(e, t) {
      ((e = rd), xe(Do, e), xe(Eo, t), (rd = e | t.baseLanes));
    }
    function ko() {
      (xe(Do, rd), xe(Eo, Eo.current));
    }
    function Ao() {
      ((rd = Do.current), be(Eo), be(Do));
    }
    var jo = ye(null),
      Mo = null;
    function No(e) {
      var t = e.alternate;
      (xe(Ro, Ro.current & 1),
        xe(jo, e),
        Mo === null &&
          (t === null || Eo.current !== null || t.memoizedState !== null) &&
          (Mo = e));
    }
    function Po(e) {
      (xe(Ro, Ro.current), xe(jo, e), Mo === null && (Mo = e));
    }
    function Fo(e) {
      e.tag === 22
        ? (xe(Ro, Ro.current), xe(jo, e), Mo === null && (Mo = e))
        : Io();
    }
    function Io() {
      (xe(Ro, Ro.current), xe(jo, jo.current));
    }
    function Lo(e) {
      (be(jo), Mo === e && (Mo = null), be(Ro));
    }
    var Ro = ye(0);
    function zo(e, t) {
      (xe(jo, jo.current), xe(Ro, t));
    }
    function Bo(e) {
      (be(Ro), be(jo), Mo === e && (Mo = null));
    }
    function Vo(e) {
      for (var t = e; t !== null;) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || om(n) || sm(n)))
            return t;
        } else if (
          t.tag === 19 &&
          t.memoizedProps.revealOrder !== `independent`
        ) {
          if (t.flags & 128) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var Ho = 0,
      V = null,
      H = null,
      Uo = null,
      Wo = !1,
      Go = !1,
      Ko = !1,
      qo = 0,
      Jo = 0,
      Yo = null,
      Xo = 0;
    function U() {
      throw Error(i(321));
    }
    function Zo(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Ur(e[n], t[n])) return !1;
      return !0;
    }
    function Qo(e, t, n, r, i, a) {
      return (
        (Ho = a),
        (V = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (F.H = e === null || e.memoizedState === null ? dc : fc),
        (Ko = !1),
        (a = n(r, i)),
        (Ko = !1),
        Go && (a = es(t, n, r, i)),
        $o(e),
        a
      );
    }
    function $o(e) {
      F.H = uc;
      var t = H !== null && H.next !== null;
      if (((Ho = 0), (Uo = H = V = null), (Wo = !1), (Jo = 0), (Yo = null), t))
        throw Error(i(300));
      e === null ||
        kc ||
        ((e = e.dependencies), e !== null && Ca(e) && (kc = !0));
    }
    function es(e, t, n, r) {
      V = e;
      var a = 0;
      do {
        if ((Go && (Yo = null), (Jo = 0), (Go = !1), 25 <= a))
          throw Error(i(301));
        if (((a += 1), (Uo = H = null), e.updateQueue != null)) {
          var o = e.updateQueue;
          ((o.lastEffect = null),
            (o.events = null),
            (o.stores = null),
            o.memoCache != null && (o.memoCache.index = 0));
        }
        ((F.H = pc), (o = t(n, r)));
      } while (Go);
      return o;
    }
    function ts() {
      var e = F.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == `function` ? is(t) : t),
        (e = e.useState()[0]),
        (H === null ? null : H.memoizedState) !== e && (V.flags |= 1024),
        t
      );
    }
    function ns() {
      var e = qo !== 0;
      return ((qo = 0), e);
    }
    function W(e, t, n) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
    }
    function G(e) {
      if (Wo) {
        for (e = e.memoizedState; e !== null;) {
          var t = e.queue;
          (t !== null && (t.pending = null), (e = e.next));
        }
        Wo = !1;
      }
      ((Ho = 0), (Uo = H = V = null), (Go = !1), (Jo = qo = 0), (Yo = null));
    }
    function rs() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        Uo === null ? (V.memoizedState = Uo = e) : (Uo = Uo.next = e),
        Uo
      );
    }
    function K() {
      if (H === null) {
        var e = V.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = H.next;
      var t = Uo === null ? V.memoizedState : Uo.next;
      if (t !== null) ((Uo = t), (H = e));
      else {
        if (e === null)
          throw V.alternate === null ? Error(i(467)) : Error(i(310));
        ((H = e),
          (e = {
            memoizedState: H.memoizedState,
            baseState: H.baseState,
            baseQueue: H.baseQueue,
            queue: H.queue,
            next: null,
          }),
          Uo === null ? (V.memoizedState = Uo = e) : (Uo = Uo.next = e));
      }
      return Uo;
    }
    function q() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function is(e) {
      var t = Jo;
      return (
        (Jo += 1),
        Yo === null && (Yo = []),
        (e = eo(Yo, e, t)),
        (t = V),
        (Uo === null ? t.memoizedState : Uo.next) === null &&
          ((t = t.alternate),
          (F.H = t === null || t.memoizedState === null ? dc : fc)),
        e
      );
    }
    function as(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return is(e);
        if (e.$$typeof === P) return;
        if (e.$$typeof === M) return Ta(e);
      }
      throw Error(i(438, String(e)));
    }
    function os(e) {
      var t = null,
        n = V.updateQueue;
      if ((n !== null && (t = n.memoCache), t == null)) {
        var r = V.alternate;
        r !== null &&
          ((r = r.updateQueue),
          r !== null &&
            ((r = r.memoCache),
            r != null &&
              (t = {
                data: r.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              })));
      }
      if (
        ((t ??= { data: [], index: 0 }),
        n === null && ((n = q()), (V.updateQueue = n)),
        (n.memoCache = t),
        (n = t.data[t.index]),
        n === void 0)
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = le;
      return (t.index++, n);
    }
    function ss(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function cs(e) {
      return ls(K(), H, e);
    }
    function ls(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(i(311));
      r.lastRenderedReducer = n;
      var a = e.baseQueue,
        o = r.pending;
      if (o !== null) {
        if (a !== null) {
          var s = a.next;
          ((a.next = o.next), (o.next = s));
        }
        ((t.baseQueue = a = o), (r.pending = null));
      }
      if (((o = e.baseState), a === null)) e.memoizedState = o;
      else {
        t = a.next;
        var c = (s = null),
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (Ho & f) === f : (Z & f) === f) {
            var p = u.revertLane;
            if (p === 0)
              (l !== null &&
                (l = l.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                f === za && (d = !0));
            else if ((Ho & p) === p) {
              ((u = u.next), p === za && (d = !0));
              continue;
            } else
              ((f = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                (V.lanes |= p),
                (ad |= p));
            ((f = u.action),
              Ko && n(o, f),
              (o = u.hasEagerState ? u.eagerState : n(o, f)));
          } else
            ((p = {
              lane: f,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
              l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
              (V.lanes |= f),
              (ad |= f));
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (s = o) : (l.next = c),
          !Ur(o, e.memoizedState) && ((kc = !0), d && ((n = Ba), n !== null)))
        )
          throw n;
        ((e.memoizedState = o),
          (e.baseState = s),
          (e.baseQueue = l),
          (r.lastRenderedState = o));
      }
      return (a === null && (r.lanes = 0), [e.memoizedState, r.dispatch]);
    }
    function us(e) {
      var t = K(),
        n = t.queue;
      if (n === null) throw Error(i(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        a = n.pending,
        o = t.memoizedState;
      if (a !== null) {
        n.pending = null;
        var s = (a = a.next);
        do ((o = e(o, s.action)), (s = s.next));
        while (s !== a);
        (Ur(o, t.memoizedState) || (kc = !0),
          (t.memoizedState = o),
          t.baseQueue === null && (t.baseState = o),
          (n.lastRenderedState = o));
      }
      return [o, r];
    }
    function ds(e, t, n) {
      var r = V,
        a = K(),
        o = B;
      if (o) {
        if (n === void 0) throw Error(i(407));
        n = n();
      } else n = t();
      var s = !Ur((H || a).memoizedState, n);
      if (
        (s && ((a.memoizedState = n), (kc = !0)),
        (a = a.queue),
        Is(ms.bind(null, r, a, e), [e]),
        (e =
          a.getSnapshot !== t ||
          s ||
          (Uo !== null && !!(Uo.memoizedState.tag & 1))),
        js(e ? 9 : 8, { destroy: void 0 }, ps.bind(null, r, a, n, t), null),
        e)
      ) {
        if (((r.flags |= 2048), Zu === null)) throw Error(i(349));
        o || Ho & 127 || fs(r, t, n);
      }
      return n;
    }
    function fs(e, t, n) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = V.updateQueue),
        t === null
          ? ((t = q()), (V.updateQueue = t), (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
    }
    function ps(e, t, n, r) {
      ((t.value = n), (t.getSnapshot = r), hs(t) && gs(e));
    }
    function ms(e, t, n) {
      return n(function () {
        hs(t) && gs(e);
      });
    }
    function hs(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Ur(e, n);
      } catch {
        return !0;
      }
    }
    function gs(e) {
      var t = Oi(e, 2);
      t !== null && Nd(t, e, 2);
    }
    function _s(e) {
      var t = rs();
      if (typeof e == `function`) {
        var n = e;
        if (((e = n()), Ko)) {
          $e(!0);
          try {
            n();
          } finally {
            $e(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ss,
          lastRenderedState: e,
        }),
        t
      );
    }
    function vs(e, t, n, r) {
      return ((e.baseState = n), ls(e, H, typeof r == `function` ? r : ss));
    }
    function ys(e, t, n, r, a) {
      if (sc(e)) throw Error(i(485));
      if (((e = t.action), e !== null)) {
        var o = {
          payload: a,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            o.listeners.push(e);
          },
        };
        (F.T === null ? (o.isTransition = !1) : n(!0),
          r(o),
          (n = t.pending),
          n === null
            ? ((o.next = t.pending = o), bs(t, o))
            : ((o.next = n.next), (t.pending = n.next = o)));
      }
    }
    function bs(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = F.T,
          o = {};
        ((o.types = a === null ? null : a.types), (F.T = o));
        try {
          var s = n(i, r),
            c = F.S;
          (c !== null && c(o, s), xs(e, t, s));
        } catch (n) {
          Cs(e, t, n);
        } finally {
          (a !== null && o.types !== null && (a.types = o.types), (F.T = a));
        }
      } else
        try {
          ((a = n(i, r)), xs(e, t, a));
        } catch (n) {
          Cs(e, t, n);
        }
    }
    function xs(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function`
        ? n.then(
            function (n) {
              Ss(e, t, n);
            },
            function (n) {
              return Cs(e, t, n);
            },
          )
        : Ss(e, t, n);
    }
    function Ss(e, t, n) {
      ((t.status = `fulfilled`),
        (t.value = n),
        ws(t),
        (e.state = n),
        (t = e.pending),
        t !== null &&
          ((n = t.next),
          n === t
            ? (e.pending = null)
            : ((n = n.next), (t.next = n), bs(e, n))));
    }
    function Cs(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), r !== null)) {
        r = r.next;
        do ((t.status = `rejected`), (t.reason = n), ws(t), (t = t.next));
        while (t !== r);
      }
      e.action = null;
    }
    function ws(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function Ts(e, t) {
      return t;
    }
    function Es(e, t) {
      if (B) {
        var n = Zu.formState;
        if (n !== null) {
          a: {
            var r = V;
            if (B) {
              if (z) {
                b: {
                  for (var i = z, a = oa; i.nodeType !== 8;)
                    if (!a || ((i = lm(i.nextSibling)), i === null)) {
                      i = null;
                      break b;
                    }
                  ((a = i.data), (i = a === `F!` || a === `F` ? i : null));
                }
                if (i) {
                  ((z = lm(i.nextSibling)), (r = i.data === `F!`));
                  break a;
                }
              }
              ca(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        (n = rs()),
        (n.memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ts,
          lastRenderedState: t,
        }),
        (n.queue = r),
        (n = ic.bind(null, V, r)),
        (r.dispatch = n),
        (r = _s(!1)),
        (a = oc.bind(null, V, !1, r.queue)),
        (r = rs()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (r.queue = i),
        (n = ys.bind(null, V, i, a, n)),
        (i.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function Ds(e) {
      return Os(K(), H, e);
    }
    function Os(e, t, n) {
      if (
        ((t = ls(e, t, Ts)[0]),
        (e = cs(ss)[0]),
        typeof t == `object` && t && typeof t.then == `function`)
      )
        try {
          var r = is(t);
        } catch (e) {
          throw e === Ya ? Za : e;
        }
      else r = t;
      t = K();
      var i = t.queue,
        a = i.dispatch;
      return (
        n !== t.memoizedState &&
          ((V.flags |= 2048),
          js(9, { destroy: void 0 }, ks.bind(null, i, n), null)),
        [r, a, e]
      );
    }
    function ks(e, t) {
      e.action = t;
    }
    function As(e) {
      var t = K(),
        n = H;
      if (n !== null) return Os(t, n, e);
      (K(), (t = t.memoizedState), (n = K()));
      var r = n.queue.dispatch;
      return ((n.memoizedState = e), [t, r, !1]);
    }
    function js(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        (t = V.updateQueue),
        t === null && ((t = q()), (V.updateQueue = t)),
        (n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function Ms() {
      return K().memoizedState;
    }
    function Ns(e, t, n, r) {
      var i = rs();
      ((V.flags |= e),
        (i.memoizedState = js(
          1 | t,
          { destroy: void 0 },
          n,
          r === void 0 ? null : r,
        )));
    }
    function Ps(e, t, n, r) {
      var i = K();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      H !== null && r !== null && Zo(r, H.memoizedState.deps)
        ? (i.memoizedState = js(t, a, n, r))
        : ((V.flags |= e), (i.memoizedState = js(1 | t, a, n, r)));
    }
    function Fs(e, t) {
      Ns(8390656, 8, e, t);
    }
    function Is(e, t) {
      Ps(2048, 8, e, t);
    }
    function Ls(e) {
      V.flags |= 4;
      var t = V.updateQueue;
      if (t === null) ((t = q()), (V.updateQueue = t), (t.events = [e]));
      else {
        var n = t.events;
        n === null ? (t.events = [e]) : n.push(e);
      }
    }
    function Rs(e) {
      var t = K().memoizedState;
      return (
        Ls({ ref: t, nextImpl: e }),
        function () {
          if (Xu & 2) throw Error(i(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function zs(e, t) {
      return Ps(4, 2, e, t);
    }
    function Bs(e, t) {
      return Ps(4, 4, e, t);
    }
    function Vs(e, t) {
      if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function () {
          typeof n == `function` ? n() : t(null);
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
    function Hs(e, t, n) {
      ((n = n == null ? null : n.concat([e])),
        Ps(4, 4, Vs.bind(null, t, e), n));
    }
    function Us() {}
    function Ws(e, t) {
      var n = K();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && Zo(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function Gs(e, t) {
      var n = K();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && Zo(t, r[1])) return r[0];
      if (((r = e()), Ko)) {
        $e(!0);
        try {
          e();
        } finally {
          $e(!1);
        }
      }
      return ((n.memoizedState = [r, t]), r);
    }
    function Ks(e, t, n) {
      return n === void 0 || (Ho & 1073741824 && !(Z & 261930))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = jd()), (V.lanes |= e), (ad |= e), n);
    }
    function qs(e, t, n, r) {
      return Ur(n, t)
        ? n
        : Eo.current === null
          ? !(Ho & 106) || (Ho & 1073741824 && !(Z & 261930))
            ? ((kc = !0), (e.memoizedState = n))
            : ((e = jd()), (V.lanes |= e), (ad |= e), t)
          : ((e = Ks(e, n, r)), Ur(e, t) || (kc = !0), e);
    }
    function Js(e, t, n, r, i) {
      var a = I.p;
      I.p = a !== 0 && 8 > a ? a : 8;
      var o = F.T,
        s = {};
      ((s.types = o === null ? null : o.types), (F.T = s), oc(e, !1, t, n));
      try {
        var c = i(),
          l = F.S;
        (l !== null && l(s, c),
          typeof c == `object` && c && typeof c.then == `function`
            ? ac(e, t, Ua(c, r), Ad(e))
            : ac(e, t, r, Ad(e)));
      } catch (n) {
        ac(e, t, { then: function () {}, status: `rejected`, reason: n }, Ad());
      } finally {
        ((I.p = a),
          o !== null && s.types !== null && (o.types = s.types),
          (F.T = o));
      }
    }
    function Ys() {}
    function Xs(e, t, n, r) {
      if (e.tag !== 5) throw Error(i(476));
      var a = Zs(e).queue;
      Js(
        e,
        a,
        t,
        ge,
        n === null
          ? Ys
          : function () {
              return (Qs(e), n(r));
            },
      );
    }
    function Zs(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: ge,
        baseState: ge,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ss,
          lastRenderedState: ge,
        },
        next: null,
      };
      var n = {};
      return (
        (t.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: ss,
            lastRenderedState: n,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function Qs(e) {
      var t = Zs(e);
      (t.next === null && (t = e.alternate.memoizedState),
        ac(e, t.next.queue, {}, Ad()));
    }
    function $s() {
      return Ta(sh);
    }
    function ec() {
      return K().memoizedState;
    }
    function tc() {
      return K().memoizedState;
    }
    function nc(e) {
      for (var t = e.return; t !== null;) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = Ad();
            e = _o(n);
            var r = vo(t, e, n);
            (r !== null && (Nd(r, t, n), yo(r, t, n)),
              (t = { cache: Ma() }),
              (e.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function rc(e, t, n) {
      var r = Ad();
      ((n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        sc(e)
          ? cc(t, n)
          : ((n = Di(e, t, n, r)), n !== null && (Nd(n, e, r), lc(n, t, r))));
    }
    function ic(e, t, n) {
      ac(e, t, n, Ad());
    }
    function ac(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (sc(e)) cc(t, i);
      else {
        var a = e.alternate;
        if (
          e.lanes === 0 &&
          (a === null || a.lanes === 0) &&
          ((a = t.lastRenderedReducer), a !== null)
        )
          try {
            var o = t.lastRenderedState,
              s = a(o, n);
            if (((i.hasEagerState = !0), (i.eagerState = s), Ur(s, o)))
              return (Ei(e, t, i, 0), Zu === null && Ti(), !1);
          } catch {}
        if (((n = Di(e, t, i, r)), n !== null))
          return (Nd(n, e, r), lc(n, t, r), !0);
      }
      return !1;
    }
    function oc(e, t, n, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: Pf(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        sc(e))
      ) {
        if (t) throw Error(i(479));
      } else ((t = Di(e, n, r, 2)), t !== null && Nd(t, e, 2));
    }
    function sc(e) {
      var t = e.alternate;
      return e === V || (t !== null && t === V);
    }
    function cc(e, t) {
      Go = Wo = !0;
      var n = e.pending;
      (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t));
    }
    function lc(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), _t(e, n));
      }
    }
    var uc = {
        readContext: Ta,
        use: as,
        useCallback: U,
        useContext: U,
        useEffect: U,
        useImperativeHandle: U,
        useLayoutEffect: U,
        useInsertionEffect: U,
        useMemo: U,
        useReducer: U,
        useRef: U,
        useState: U,
        useDebugValue: U,
        useDeferredValue: U,
        useTransition: U,
        useSyncExternalStore: U,
        useId: U,
        useHostTransitionStatus: U,
        useFormState: U,
        useActionState: U,
        useOptimistic: U,
        useMemoCache: U,
        useCacheRefresh: U,
        useEffectEvent: U,
      },
      dc = {
        readContext: Ta,
        use: as,
        useCallback: function (e, t) {
          return ((rs().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: Ta,
        useEffect: Fs,
        useImperativeHandle: function (e, t, n) {
          ((n = n == null ? null : n.concat([e])),
            Ns(4194308, 4, Vs.bind(null, t, e), n));
        },
        useLayoutEffect: function (e, t) {
          return Ns(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          Ns(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = rs();
          t = t === void 0 ? null : t;
          var r = e();
          if (Ko) {
            $e(!0);
            try {
              e();
            } finally {
              $e(!1);
            }
          }
          return ((n.memoizedState = [r, t]), r);
        },
        useReducer: function (e, t, n) {
          var r = rs();
          if (n !== void 0) {
            var i = n(t);
            if (Ko) {
              $e(!0);
              try {
                n(t);
              } finally {
                $e(!1);
              }
            }
          } else i = t;
          return (
            (r.memoizedState = r.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i,
            }),
            (r.queue = e),
            (e = e.dispatch = rc.bind(null, V, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = rs();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = _s(e);
          var t = e.queue,
            n = ic.bind(null, V, t);
          return ((t.dispatch = n), [e.memoizedState, n]);
        },
        useDebugValue: Us,
        useDeferredValue: function (e, t) {
          return Ks(rs(), e, t);
        },
        useTransition: function () {
          var e = _s(!1);
          return (
            (e = Js.bind(null, V, e.queue, !0, !1)),
            (rs().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, n) {
          var r = V,
            a = rs();
          if (B) {
            if (n === void 0) throw Error(i(407));
            n = n();
          } else {
            if (((n = t()), Zu === null)) throw Error(i(349));
            Z & 127 || fs(r, t, n);
          }
          a.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (a.queue = o),
            Fs(ms.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            js(9, { destroy: void 0 }, ps.bind(null, r, o, n, t), null),
            n
          );
        },
        useId: function () {
          var e = rs(),
            t = Zu.identifierPrefix;
          if (B) {
            var n = Qi,
              r = Zi;
            ((n = (r & ~(1 << (32 - et(r) - 1))).toString(32) + n),
              (t = `_` + t + `R_` + n),
              (n = qo++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `_`));
          } else ((n = Xo++), (t = `_` + t + `r_` + n.toString(32) + `_`));
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: $s,
        useFormState: Es,
        useActionState: Es,
        useOptimistic: function (e) {
          var t = rs();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = n),
            (t = oc.bind(null, V, !0, n)),
            (n.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: os,
        useCacheRefresh: function () {
          return (rs().memoizedState = nc.bind(null, V));
        },
        useEffectEvent: function (e) {
          var t = rs(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function () {
              if (Xu & 2) throw Error(i(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      fc = {
        readContext: Ta,
        use: as,
        useCallback: Ws,
        useContext: Ta,
        useEffect: Is,
        useImperativeHandle: Hs,
        useInsertionEffect: zs,
        useLayoutEffect: Bs,
        useMemo: Gs,
        useReducer: cs,
        useRef: Ms,
        useState: function () {
          return cs(ss);
        },
        useDebugValue: Us,
        useDeferredValue: function (e, t) {
          return qs(K(), H.memoizedState, e, t);
        },
        useTransition: function () {
          var e = cs(ss)[0],
            t = K().memoizedState;
          return [typeof e == `boolean` ? e : is(e), t];
        },
        useSyncExternalStore: ds,
        useId: ec,
        useHostTransitionStatus: $s,
        useFormState: Ds,
        useActionState: Ds,
        useOptimistic: function (e, t) {
          return vs(K(), H, e, t);
        },
        useMemoCache: os,
        useCacheRefresh: tc,
        useEffectEvent: Rs,
      },
      pc = {
        readContext: Ta,
        use: as,
        useCallback: Ws,
        useContext: Ta,
        useEffect: Is,
        useImperativeHandle: Hs,
        useInsertionEffect: zs,
        useLayoutEffect: Bs,
        useMemo: Gs,
        useReducer: us,
        useRef: Ms,
        useState: function () {
          return us(ss);
        },
        useDebugValue: Us,
        useDeferredValue: function (e, t) {
          var n = K();
          return H === null ? Ks(n, e, t) : qs(n, H.memoizedState, e, t);
        },
        useTransition: function () {
          var e = us(ss)[0],
            t = K().memoizedState;
          return [typeof e == `boolean` ? e : is(e), t];
        },
        useSyncExternalStore: ds,
        useId: ec,
        useHostTransitionStatus: $s,
        useFormState: As,
        useActionState: As,
        useOptimistic: function (e, t) {
          var n = K();
          return H === null
            ? ((n.baseState = e), [e, n.queue.dispatch])
            : vs(n, H, e, t);
        },
        useMemoCache: os,
        useCacheRefresh: tc,
        useEffectEvent: Rs,
      };
    function mc(e, t, n, r) {
      ((t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : D({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n));
    }
    var hc = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = Ad(),
          i = _o(r);
        ((i.payload = t),
          n != null && (i.callback = n),
          (t = vo(e, i, r)),
          t !== null && (Nd(t, e, r), yo(t, e, r)));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = Ad(),
          i = _o(r);
        ((i.tag = 1),
          (i.payload = t),
          n != null && (i.callback = n),
          (t = vo(e, i, r)),
          t !== null && (Nd(t, e, r), yo(t, e, r)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = Ad(),
          r = _o(n);
        ((r.tag = 2),
          t != null && (r.callback = t),
          (t = vo(e, r, n)),
          t !== null && (Nd(t, e, n), yo(t, e, n)));
      },
    };
    function gc(e, t, n, r, i, a, o) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == `function`
          ? e.shouldComponentUpdate(r, a, o)
          : t.prototype && t.prototype.isPureReactComponent
            ? !Wr(n, r) || !Wr(i, a)
            : !0
      );
    }
    function _c(e, t, n, r) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == `function` &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && hc.enqueueReplaceState(t, t.state, null));
    }
    function vc(e, t) {
      var n = t;
      if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var i in (n === t && (n = D({}, n)), e))
          n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function yc(e) {
      xi(e);
    }
    function bc(e) {
      console.error(e);
    }
    function xc(e) {
      xi(e);
    }
    function Sc(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function Cc(e, t, n) {
      try {
        var r = e.onCaughtError;
        r(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function wc(e, t, n) {
      return (
        (n = _o(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          Sc(e, t);
        }),
        n
      );
    }
    function Tc(e) {
      return ((e = _o(e)), (e.tag = 3), e);
    }
    function Ec(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        ((e.payload = function () {
          return i(a);
        }),
          (e.callback = function () {
            Cc(t, n, r);
          }));
      }
      var o = n.stateNode;
      o !== null &&
        typeof o.componentDidCatch == `function` &&
        (e.callback = function () {
          (Cc(t, n, r),
            typeof i != `function` &&
              (_d === null ? (_d = new Set([this])) : _d.add(this)));
          var e = r.stack;
          this.componentDidCatch(r.value, {
            componentStack: e === null ? `` : e,
          });
        });
    }
    function Dc(e, t, n, r, a) {
      if (
        ((n.flags |= 32768),
        typeof r == `object` && r && typeof r.then == `function`)
      ) {
        if (
          ((t = n.alternate),
          t !== null && Sa(t, n, a, !0),
          (n = jo.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
            case 19:
              return (
                Mo === null
                  ? Gd()
                  : n.alternate === null && id === 0 && (id = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = a),
                r === Qa
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                    mf(e, r, a)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                r === Qa
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([r]),
                        }),
                        (n.updateQueue = t))
                      : ((n = t.retryQueue),
                        n === null ? (t.retryQueue = new Set([r])) : n.add(r)),
                    mf(e, r, a)),
                !1
              );
          }
          throw Error(i(435, n.tag));
        }
        return (mf(e, r, a), Gd(), !1);
      }
      if (B)
        return (
          (t = jo.current),
          t === null
            ? (r !== sa && ((t = Error(i(423), { cause: r })), ma(Ui(t, n))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (a &= -a),
              (e.lanes |= a),
              (r = Ui(r, n)),
              (a = wc(e.stateNode, r, a)),
              bo(e, a),
              id !== 4 && (id = 2))
            : (!(t.flags & 65536) && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = a),
              r !== sa && ((e = Error(i(422), { cause: r })), ma(Ui(e, n)))),
          !1
        );
      var o = Error(i(520), { cause: r });
      if (
        ((o = Ui(o, n)),
        ud === null ? (ud = [o]) : ud.push(o),
        id !== 4 && (id = 2),
        t === null)
      )
        return !0;
      ((r = Ui(r, n)), (n = t));
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (e = a & -a),
              (n.lanes |= e),
              (e = wc(n.stateNode, r, e)),
              bo(n, e),
              !1
            );
          case 1:
            if (
              ((t = n.type),
              (o = n.stateNode),
              !(n.flags & 128) &&
                (typeof t.getDerivedStateFromError == `function` ||
                  (o !== null &&
                    typeof o.componentDidCatch == `function` &&
                    (_d === null || !_d.has(o)))))
            )
              return (
                (n.flags |= 65536),
                (a &= -a),
                (n.lanes |= a),
                (a = Tc(a)),
                Ec(a, e, n, r),
                bo(n, a),
                !1
              );
            break;
          case 22:
            if (n.memoizedState !== null) return ((n.flags |= 65536), !1);
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var Oc = Error(i(461)),
      kc = !1;
    function Ac(e, t, n, r) {
      t.child = e === null ? po(t, null, n, r) : fo(t, e.child, n, r);
    }
    function jc(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return (
        wa(t),
        (r = Qo(e, t, n, o, a, i)),
        (s = ns()),
        e !== null && !kc
          ? (W(e, t, i), il(e, t, i))
          : (B && s && ta(t), (t.flags |= 1), Ac(e, t, r, i), t.child)
      );
    }
    function Mc(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` &&
          !Pi(a) &&
          a.defaultProps === void 0 &&
          n.compare === null
          ? ((t.tag = 15), (t.type = a), Nc(e, t, a, r, i))
          : ((e = Li(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((a = e.child), !al(e, i))) {
        var o = a.memoizedProps;
        if (
          ((n = n.compare),
          (n = n === null ? Wr : n),
          n(o, r) && e.ref === t.ref)
        )
          return il(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = Fi(a, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function Nc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (Wr(a, r) && e.ref === t.ref) {
          if (((kc = !1), (t.pendingProps = r = a), al(e, i)))
            e.flags & 131072 && (kc = !0);
          else return ((t.lanes = e.lanes), il(e, t, i));
        }
      }
      return Vc(e, t, n, r, i);
    }
    function Pc(e, t, n, r) {
      var i = r.children,
        a = e === null ? null : e.memoizedState;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        r.mode === `hidden`)
      ) {
        if (t.flags & 128) {
          if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
            for (r = t.child = e.child, i = 0; r !== null;)
              ((i = i | r.lanes | r.childLanes), (r = r.sibling));
            r = i & ~a;
          } else ((r = 0), (t.child = null));
          return Ic(e, t, a, n, r);
        }
        if (n & 536870912)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && qa(t, a === null ? null : a.cachePool),
            a === null ? ko() : Oo(t, a),
            Fo(t));
        else
          return (
            (r = t.lanes = 536870912),
            Ic(e, t, a === null ? n : a.baseLanes | n, n, r)
          );
      } else
        a === null
          ? (e !== null && qa(t, null), ko(), Io())
          : (qa(t, a.cachePool), Oo(t, a), Io(), (t.memoizedState = null));
      return (Ac(e, t, i, n), t.child);
    }
    function Fc(e, t) {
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
    function Ic(e, t, n, r, i) {
      var a = Ka();
      return (
        (a = a === null ? null : { parent: ja._currentValue, pool: a }),
        (t.memoizedState = { baseLanes: n, cachePool: a }),
        e !== null && qa(t, null),
        ko(),
        Fo(t),
        e !== null && Sa(e, t, r, !0),
        (t.childLanes = i),
        null
      );
    }
    function Lc(e, t) {
      return (
        (t = Xc({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function Rc(e, t, n) {
      return (
        fo(t, e.child, null, n),
        (e = Lc(t, t.pendingProps)),
        (e.flags |= 2),
        Lo(t),
        (t.memoizedState = null),
        e
      );
    }
    function zc(e, t, n) {
      var r = t.pendingProps,
        a = !!(t.flags & 128);
      if (((t.flags &= -129), e === null)) {
        if (B) {
          if (r.mode === `hidden`)
            return (
              (e = Lc(t, r)),
              (t.lanes = 536870912),
              (e.memoizedState = { baseLanes: 0, cachePool: null }),
              Fc(null, e)
            );
          if (
            (Po(t),
            (e = z)
              ? ((e = am(e, oa)),
                (e = e !== null && e.data === `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Xi === null ? null : { id: Zi, overflow: Qi },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = Bi(e)),
                  (n.return = t),
                  (t.child = n),
                  (ia = t),
                  (z = null)))
              : (e = null),
            e === null)
          )
            throw ca(t);
          return ((t.lanes = 536870912), null);
        }
        return Lc(t, r);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var s = o.dehydrated;
        if ((Po(t), a)) {
          if (t.flags & 256) ((t.flags &= -257), (t = Rc(e, t, n)));
          else if (t.memoizedState !== null)
            ((t.child = e.child), (t.flags |= 128), (t = null));
          else throw Error(i(558));
        } else if (
          (kc || Sa(e, t, n, !1), (a = (n & e.childLanes) !== 0), kc || a)
        ) {
          if (Eo.current === null) {
            if (
              ((r = Zu),
              r !== null && ((s = vt(r, n)), s !== 0 && s !== o.retryLane))
            )
              throw ((o.retryLane = s), Oi(e, s), Nd(r, e, s), Oc);
            Gd();
          }
          t = Rc(e, t, n);
        } else
          ((e = o.treeContext),
            (z = lm(s.nextSibling)),
            (ia = t),
            (B = !0),
            (aa = null),
            (oa = !1),
            e !== null && ra(t, e),
            (t = Lc(t, r)),
            (t.flags |= 134221824));
        return t;
      }
      return (
        (e = Fi(e.child, { mode: r.mode, children: r.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function Bc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != `function` && typeof n != `object`) throw Error(i(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function Vc(e, t, n, r, i) {
      return (
        wa(t),
        (n = Qo(e, t, n, r, void 0, i)),
        (r = ns()),
        e !== null && !kc
          ? (W(e, t, i), il(e, t, i))
          : (B && r && ta(t), (t.flags |= 1), Ac(e, t, n, i), t.child)
      );
    }
    function Hc(e, t, n, r, i, a) {
      return (
        wa(t),
        (t.updateQueue = null),
        (n = es(t, r, n, i)),
        $o(e),
        (r = ns()),
        e !== null && !kc
          ? (W(e, t, a), il(e, t, a))
          : (B && r && ta(t), (t.flags |= 1), Ac(e, t, n, a), t.child)
      );
    }
    function Uc(e, t, n, r, i) {
      if ((wa(t), t.stateNode === null)) {
        var a = ji,
          o = n.contextType;
        (typeof o == `object` && o && (a = Ta(o)),
          (a = new n(r, a)),
          (t.memoizedState =
            a.state !== null && a.state !== void 0 ? a.state : null),
          (a.updater = hc),
          (t.stateNode = a),
          (a._reactInternals = t),
          (a = t.stateNode),
          (a.props = r),
          (a.state = t.memoizedState),
          (a.refs = {}),
          ho(t),
          (o = n.contextType),
          (a.context = typeof o == `object` && o ? Ta(o) : ji),
          (a.state = t.memoizedState),
          (o = n.getDerivedStateFromProps),
          typeof o == `function` &&
            (mc(t, n, o, r), (a.state = t.memoizedState)),
          typeof n.getDerivedStateFromProps == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function` ||
            (typeof a.UNSAFE_componentWillMount != `function` &&
              typeof a.componentWillMount != `function`) ||
            ((o = a.state),
            typeof a.componentWillMount == `function` && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == `function` &&
              a.UNSAFE_componentWillMount(),
            o !== a.state && hc.enqueueReplaceState(a, a.state, null),
            Co(t, r, a, i),
            So(),
            (a.state = t.memoizedState)),
          typeof a.componentDidMount == `function` && (t.flags |= 4194308),
          (r = !0));
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = vc(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        ((o = ji), typeof u == `object` && u && (o = Ta(u)));
        var d = n.getDerivedStateFromProps;
        ((u =
          typeof d == `function` ||
          typeof a.getSnapshotBeforeUpdate == `function`),
          (s = t.pendingProps !== s),
          u ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((s || l !== o) && _c(t, a, r, o)),
          (mo = !1));
        var f = t.memoizedState;
        ((a.state = f),
          Co(t, r, a, i),
          So(),
          (l = t.memoizedState),
          s || f !== l || mo
            ? (typeof d == `function` &&
                (mc(t, n, d, r), (l = t.memoizedState)),
              (c = mo || gc(t, n, c, r, f, l, o))
                ? (u ||
                    (typeof a.UNSAFE_componentWillMount != `function` &&
                      typeof a.componentWillMount != `function`) ||
                    (typeof a.componentWillMount == `function` &&
                      a.componentWillMount(),
                    typeof a.UNSAFE_componentWillMount == `function` &&
                      a.UNSAFE_componentWillMount()),
                  typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308))
                : (typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = l)),
              (a.props = r),
              (a.state = l),
              (a.context = o),
              (r = c))
            : (typeof a.componentDidMount == `function` && (t.flags |= 4194308),
              (r = !1)));
      } else {
        ((a = t.stateNode),
          go(e, t),
          (o = t.memoizedProps),
          (u = vc(n, o)),
          (a.props = u),
          (d = t.pendingProps),
          (f = a.context),
          (l = n.contextType),
          (c = ji),
          typeof l == `object` && l && (c = Ta(l)),
          (s = n.getDerivedStateFromProps),
          (l =
            typeof s == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function`) ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((o !== d || f !== c) && _c(t, a, r, c)),
          (mo = !1),
          (f = t.memoizedState),
          (a.state = f),
          Co(t, r, a, i),
          So());
        var p = t.memoizedState;
        o !== d ||
        f !== p ||
        mo ||
        (e !== null && e.dependencies !== null && Ca(e.dependencies))
          ? (typeof s == `function` && (mc(t, n, s, r), (p = t.memoizedState)),
            (u =
              mo ||
              gc(t, n, u, r, f, p, c) ||
              (e !== null && e.dependencies !== null && Ca(e.dependencies)))
              ? (l ||
                  (typeof a.UNSAFE_componentWillUpdate != `function` &&
                    typeof a.componentWillUpdate != `function`) ||
                  (typeof a.componentWillUpdate == `function` &&
                    a.componentWillUpdate(r, p, c),
                  typeof a.UNSAFE_componentWillUpdate == `function` &&
                    a.UNSAFE_componentWillUpdate(r, p, c)),
                typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate == `function` &&
                  (t.flags |= 1024))
              : (typeof a.componentDidUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = p)),
            (a.props = r),
            (a.state = p),
            (a.context = c),
            (r = u))
          : (typeof a.componentDidUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return (
        (a = r),
        Bc(e, t),
        (r = !!(t.flags & 128)),
        a || r
          ? ((a = t.stateNode),
            (n =
              r && typeof n.getDerivedStateFromError != `function`
                ? null
                : a.render()),
            (t.flags |= 1),
            e !== null && r
              ? ((t.child = fo(t, e.child, null, i)),
                (t.child = fo(t, null, n, i)))
              : Ac(e, t, n, i),
            (t.memoizedState = a.state),
            (e = t.child))
          : (e = il(e, t, i)),
        e
      );
    }
    function Wc(e, t, n, r) {
      return (fa(), (t.flags |= 256), Ac(e, t, n, r), t.child);
    }
    var Gc = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function Kc(e) {
      return { baseLanes: e, cachePool: Ja() };
    }
    function qc(e, t, n) {
      return ((e = e === null ? 0 : e.childLanes & ~n), t && (e |= cd), e);
    }
    function Jc(e, t, n) {
      var r = t.pendingProps,
        i = !1,
        a = !!(t.flags & 128),
        o;
      if (
        ((o = a) ||
          (o =
            e !== null && e.memoizedState === null ? !1 : !!(Ro.current & 2)),
        o && ((i = !0), (t.flags &= -129)),
        (o = !!(t.flags & 32)),
        (t.flags &= -33),
        e === null)
      ) {
        if (B) {
          if (
            (i ? No(t) : Io(),
            (e = z)
              ? ((e = am(e, oa)),
                (e = e !== null && e.data !== `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Xi === null ? null : { id: Zi, overflow: Qi },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = Bi(e)),
                  (n.return = t),
                  (t.child = n),
                  (ia = t),
                  (z = null)))
              : (e = null),
            e === null)
          )
            throw ca(t);
          return ((t.lanes = sm(e) ? 32 : 536870912), null);
        }
        return (
          (a = r.children),
          (r = r.fallback),
          i
            ? (Io(),
              (i = t.mode),
              (a = Xc({ mode: `hidden`, children: a }, i)),
              (r = Ri(r, i, n, null)),
              (a.return = t),
              (r.return = t),
              (a.sibling = r),
              (t.child = a),
              (r = t.child),
              (r.memoizedState = Kc(n)),
              (r.childLanes = qc(e, o, n)),
              (t.memoizedState = Gc),
              Fc(null, r))
            : (No(t), Yc(t, a))
        );
      }
      var s = e.memoizedState;
      if (s !== null) {
        var c = s.dehydrated;
        if (c !== null) return J(e, t, a, o, r, c, s, n);
      }
      return i
        ? (Io(),
          (i = r.fallback),
          (a = t.mode),
          (s = e.child),
          (c = s.sibling),
          (r = Fi(s, { mode: `hidden`, children: r.children })),
          (r.subtreeFlags = s.subtreeFlags & 1206910976),
          c === null
            ? ((i = Ri(i, a, n, null)), (i.flags |= 2))
            : (i = Fi(c, i)),
          (i.return = t),
          (r.return = t),
          (r.sibling = i),
          (t.child = r),
          Fc(null, r),
          (r = t.child),
          (i = e.child.memoizedState),
          i === null
            ? (i = Kc(n))
            : ((a = i.cachePool),
              a === null
                ? (a = Ja())
                : ((s = ja._currentValue),
                  (a = a.parent === s ? a : { parent: s, pool: s })),
              (i = { baseLanes: i.baseLanes | n, cachePool: a })),
          (r.memoizedState = i),
          (r.childLanes = qc(e, o, n)),
          (t.memoizedState = Gc),
          Fc(e.child, r))
        : (No(t),
          (n = e.child),
          (e = n.sibling),
          (n = Fi(n, { mode: `visible`, children: r.children })),
          (n.return = t),
          (n.sibling = null),
          e !== null &&
            ((o = t.deletions),
            o === null ? ((t.deletions = [e]), (t.flags |= 16)) : o.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function Yc(e, t) {
      return (
        (t = Xc({ mode: `visible`, children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function Xc(e, t) {
      return ((e = Ni(22, e, null, t)), (e.lanes = 0), e);
    }
    function Zc(e, t, n) {
      return (
        fo(t, e.child, null, n),
        (e = Yc(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function J(e, t, n, r, a, o, s, c) {
      if (n)
        return t.flags & 256
          ? (No(t), (t.flags &= -257), Zc(e, t, c))
          : t.memoizedState === null
            ? (Io(),
              (o = a.fallback),
              (s = t.mode),
              (a = Xc({ mode: `visible`, children: a.children }, s)),
              (o = Ri(o, s, c, null)),
              (o.flags |= 2),
              (a.return = t),
              (o.return = t),
              (a.sibling = o),
              (t.child = a),
              fo(t, e.child, null, c),
              (a = t.child),
              (a.memoizedState = Kc(c)),
              (a.childLanes = qc(e, r, c)),
              (t.memoizedState = Gc),
              Fc(null, a))
            : (Io(), (t.child = e.child), (t.flags |= 128), null);
      if ((No(t), sm(o))) {
        if (((r = o.nextSibling && o.nextSibling.dataset), r)) var l = r.dgst;
        return (
          (r = l),
          r !== `` &&
            ((a = Error(i(419))),
            (a.stack = ``),
            (a.digest = r),
            ma({ value: a, source: null, stack: null })),
          Zc(e, t, c)
        );
      }
      if ((kc || Sa(e, t, c, !1), (r = (c & e.childLanes) !== 0), kc || r)) {
        if (Eo.current !== null) return Zc(e, t, c);
        if (
          ((r = Zu),
          r !== null && ((a = vt(r, c)), a !== 0 && a !== s.retryLane))
        )
          throw ((s.retryLane = a), Oi(e, a), Nd(r, e, a), Oc);
        return (om(o) || Gd(), Zc(e, t, c));
      }
      return om(o)
        ? ((t.flags |= 192), (t.child = e.child), null)
        : ((e = s.treeContext),
          (z = lm(o.nextSibling)),
          (ia = t),
          (B = !0),
          (aa = null),
          (oa = !1),
          e !== null && ra(t, e),
          (t = Yc(t, a.children)),
          (t.flags |= 134221824),
          t);
    }
    function Qc(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      (r !== null && (r.lanes |= t), ba(e.return, t, n));
    }
    function $c(e) {
      for (var t = null; e !== null;) {
        var n = e.alternate;
        (n !== null && Vo(n) === null && (t = e), (e = e.sibling));
      }
      return t;
    }
    function el(e, t, n, r, i, a) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i,
            treeForkCount: a,
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = i),
          (o.treeForkCount = a));
    }
    function tl(e) {
      var t = e.child;
      for (e.child = null; t !== null;) {
        var n = t.sibling;
        ((t.sibling = e.child), (e.child = t), (t = n));
      }
    }
    function nl(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = Ro.current;
      if (t.flags & 128) return (zo(t, o), null);
      var s = !!(o & 2);
      if (
        (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
        zo(t, o),
        i === `backwards` && e !== null
          ? (tl(e), Ac(e, t, r, n), tl(e))
          : Ac(e, t, r, n),
        (r = B ? qi : 0),
        !s && e !== null && e.flags & 128)
      )
        a: for (e = t.child; e !== null;) {
          if (e.tag === 13) e.memoizedState !== null && Qc(e, n, t);
          else if (e.tag === 19) Qc(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break a;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) break a;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (i) {
        case `backwards`:
          ((n = $c(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null), tl(t)),
            el(t, !0, i, null, a, r));
          break;
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null;) {
            if (((e = i.alternate), e !== null && Vo(e) === null)) {
              t.child = i;
              break;
            }
            ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
          }
          el(t, !0, n, null, a, r);
          break;
        case `together`:
          el(t, !1, null, null, void 0, r);
          break;
        case `independent`:
          t.memoizedState = null;
          break;
        default:
          ((n = $c(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null)),
            el(t, !1, i, n, a, r));
      }
      return t.child;
    }
    function rl(e, t, n) {
      var r = t.pendingProps;
      return (va(t, t.type, r.value), Ac(e, t, r.children, n), t.child);
    }
    function il(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (ad |= t.lanes),
        (n & t.childLanes) === 0)
      ) {
        if (e !== null) {
          if ((Sa(e, t, n, !1), (n & t.childLanes) === 0)) return null;
        } else return null;
      }
      if (e !== null && t.child !== e.child) throw Error(i(153));
      if (t.child !== null) {
        for (
          e = t.child, n = Fi(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (n = n.sibling = Fi(e, e.pendingProps)),
            (n.return = t));
        n.sibling = null;
      }
      return t.child;
    }
    function al(e, t) {
      return (
        (e.lanes & t) !== 0 || ((e = e.dependencies), !!(e !== null && Ca(e)))
      );
    }
    function ol(e, t, n) {
      switch (t.tag) {
        case 3:
          (Ee(t, t.stateNode.containerInfo),
            va(t, ja, e.memoizedState.cache),
            fa());
          break;
        case 27:
        case 5:
          Oe(t);
          break;
        case 4:
          Ee(t, t.stateNode.containerInfo);
          break;
        case 10:
          va(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), Po(t), null);
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null) {
            if (r.dehydrated !== null) return (No(t), (t.flags |= 128), null);
            r = Sa(e, t, n, !1);
            var i = t.child.childLanes;
            return r || (n & i) !== 0
              ? Jc(e, t, n)
              : (No(t), (e = il(e, t, n)), e === null ? null : e.sibling);
          }
          No(t);
          break;
        case 19:
          if (t.flags & 128) return nl(e, t, n);
          if (
            ((i = !!(e.flags & 128)),
            (r = (n & t.childLanes) !== 0),
            (r ||= (Sa(e, t, n, !1), (n & t.childLanes) !== 0)),
            i)
          ) {
            if (r) return nl(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            zo(t, Ro.current),
            r)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), Pc(e, t, n, t.pendingProps));
        case 24:
          va(t, ja, e.memoizedState.cache);
      }
      return il(e, t, n);
    }
    function sl(e, t, n) {
      if (e !== null) {
        if (e.memoizedProps !== t.pendingProps) kc = !0;
        else {
          if (!al(e, n) && !(t.flags & 128)) return ((kc = !1), ol(e, t, n));
          kc = !!(e.flags & 131072);
        }
      } else ((kc = !1), B && t.flags & 1048576 && ea(t, qi, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          a: {
            var r = t.pendingProps;
            if (((e = to(t.elementType)), (t.type = e), typeof e == `function`))
              Pi(e)
                ? ((r = vc(e, r)), (t.tag = 1), (t = Uc(null, t, e, r, n)))
                : ((t.tag = 0), (t = Vc(null, t, e, r, n)));
            else {
              if (e != null) {
                var a = e.$$typeof;
                if (a === re) {
                  ((t.tag = 11), (t = jc(null, t, e, r, n)));
                  break a;
                }
                if (a === ae) {
                  ((t.tag = 14), (t = Mc(null, t, e, r, n)));
                  break a;
                }
                if (a === M) {
                  ((t.tag = 10), (t.type = e), (t = rl(null, t, n)));
                  break a;
                }
              }
              throw ((t = me(e) || e), Error(i(306, t, ``)));
            }
          }
          return t;
        case 0:
          return Vc(e, t, t.type, t.pendingProps, n);
        case 1:
          return ((r = t.type), (a = vc(r, t.pendingProps)), Uc(e, t, r, a, n));
        case 3:
          a: {
            if ((Ee(t, t.stateNode.containerInfo), e === null))
              throw Error(i(387));
            r = t.pendingProps;
            var o = t.memoizedState;
            ((a = o.element), go(e, t), Co(t, r, null, n));
            var s = t.memoizedState;
            if (
              ((r = s.cache),
              va(t, ja, r),
              r !== o.cache && xa(t, [ja], n, !0),
              So(),
              (r = s.element),
              o.isDehydrated)
            ) {
              if (
                ((o = { element: r, isDehydrated: !1, cache: s.cache }),
                (t.updateQueue.baseState = o),
                (t.memoizedState = o),
                t.flags & 256)
              ) {
                t = Wc(e, t, r, n);
                break a;
              }
              if (r !== a) {
                ((a = Ui(Error(i(424)), t)), ma(a), (t = Wc(e, t, r, n)));
                break a;
              }
              switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
              }
              for (
                z = lm(e.firstChild),
                  ia = t,
                  B = !0,
                  aa = null,
                  oa = !0,
                  n = po(t, null, r, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 134221824), (n = n.sibling));
            } else {
              if ((fa(), r === a)) {
                t = il(e, t, n);
                break a;
              }
              Ac(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            Bc(e, t),
            e === null
              ? (n = Nm(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : B || (t.stateNode = fp(t.type, t.pendingProps, we.current, t))
              : (t.memoizedState = Nm(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Oe(t),
            e === null &&
              B &&
              ((r = t.stateNode = hm(t.type, t.pendingProps, we.current)),
              (ia = t),
              (oa = !0),
              (a = z),
              Sp(t.type) ? ((um = a), (z = lm(r.firstChild))) : (z = a)),
            Ac(e, t, t.pendingProps.children, n),
            Bc(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              B &&
              ((a = r = z) &&
                ((r = rm(r, t.type, t.pendingProps, oa)),
                r === null
                  ? (a = !1)
                  : ((t.stateNode = r),
                    (ia = t),
                    (z = lm(r.firstChild)),
                    (oa = !1),
                    (a = !0))),
              a || ca(t)),
            Oe(t),
            (a = t.type),
            (o = t.pendingProps),
            (s = e === null ? null : e.memoizedProps),
            (r = o.children),
            pp(a, o) ? (r = null) : s !== null && pp(a, s) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((a = Qo(e, t, ts, null, null, n)), (sh._currentValue = a)),
            Bc(e, t),
            Ac(e, t, r, n),
            t.child
          );
        case 6:
          return (
            e === null &&
              B &&
              ((e = n = z) &&
                ((n = im(n, t.pendingProps, oa)),
                n === null
                  ? (e = !1)
                  : ((t.stateNode = n), (ia = t), (z = null), (e = !0))),
              e || ca(t)),
            null
          );
        case 13:
          return Jc(e, t, n);
        case 4:
          return (
            Ee(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = fo(t, null, r, n)) : Ac(e, t, r, n),
            t.child
          );
        case 11:
          return jc(e, t, t.type, t.pendingProps, n);
        case 7:
          return ((r = t.pendingProps), Bc(e, t), Ac(e, t, r, n), t.child);
        case 8:
          return (Ac(e, t, t.pendingProps.children, n), t.child);
        case 12:
          return (Ac(e, t, t.pendingProps.children, n), t.child);
        case 10:
          return rl(e, t, n);
        case 9:
          return (
            (a = t.type._context),
            (r = t.pendingProps.children),
            wa(t),
            (a = Ta(a)),
            (r = r(a)),
            (t.flags |= 1),
            Ac(e, t, r, n),
            t.child
          );
        case 14:
          return Mc(e, t, t.type, t.pendingProps, n);
        case 15:
          return Nc(e, t, t.type, t.pendingProps, n);
        case 19:
          return nl(e, t, n);
        case 31:
          return zc(e, t, n);
        case 22:
          return Pc(e, t, n, t.pendingProps);
        case 24:
          return (
            wa(t),
            (r = Ta(ja)),
            e === null
              ? ((a = Ka()),
                a === null &&
                  ((a = Zu),
                  (o = Ma()),
                  (a.pooledCache = o),
                  o.refCount++,
                  o !== null && (a.pooledCacheLanes |= n),
                  (a = o)),
                (t.memoizedState = { parent: r, cache: a }),
                ho(t),
                va(t, ja, a))
              : ((e.lanes & n) !== 0 && (go(e, t), Co(t, null, null, n), So()),
                (a = e.memoizedState),
                (o = t.memoizedState),
                a.parent === r
                  ? ((r = o.cache),
                    va(t, ja, r),
                    r !== a.cache && xa(t, [ja], n, !0))
                  : ((a = { parent: r, cache: r }),
                    (t.memoizedState = a),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = a),
                    va(t, ja, r))),
            Ac(e, t, t.pendingProps.children, n),
            t.child
          );
        case 30:
          return (
            t.stateNode === null &&
              (t.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (r = t.pendingProps),
            r.name != null && r.name !== `auto`
              ? (t.flags |= e === null ? 18882560 : 18874368)
              : B && ta(t),
            e !== null && e.memoizedProps.name !== r.name
              ? (t.flags |= 4194816)
              : Bc(e, t),
            Ac(e, t, r.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(i(156, t.tag));
    }
    function cl(e) {
      e.flags |= 4;
    }
    function ll(e, t, n, r, i) {
      var a;
      if (
        ((a = !!(e.mode & 32)) &&
          (a =
            n === null
              ? Jm(t, r)
              : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)),
        a)
      ) {
        if (((e.flags |= 16777216), (i & 335544128) === i)) {
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Hd()) e.flags |= 8192;
          else throw ((no = Qa), Xa);
        }
      } else e.flags &= -16777217;
    }
    function ul(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !Ym(t))) {
        if (Hd()) e.flags |= 8192;
        else throw ((no = Qa), Xa);
      }
    }
    function dl(e, t) {
      (t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag === 22 ? 536870912 : ft()), (e.lanes |= t), (ld |= t)));
    }
    function fl(e, t) {
      if (!B)
        switch (e.tailMode) {
          case `visible`:
            break;
          case `collapsed`:
            for (var n = e.tail, r = null; n !== null;)
              (n.alternate !== null && (r = n), (n = n.sibling));
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
            break;
          default:
            for (t = e.tail, n = null; t !== null;)
              (t.alternate !== null && (n = t), (t = t.sibling));
            n === null ? (e.tail = null) : (n.sibling = null);
        }
    }
    function pl(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null;)
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 1206910976),
            (r |= i.flags & 1206910976),
            (i.return = e),
            (i = i.sibling));
      else
        for (i = e.child; i !== null;)
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = n), t);
    }
    function ml(e, t, n) {
      var r = t.pendingProps;
      switch ((na(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (pl(t), null);
        case 1:
          return (pl(t), null);
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            e !== null && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            ya(ja),
            De(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (e === null || e.child === null) &&
              (da(t)
                ? cl(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), pa())),
            pl(t),
            null
          );
        case 26:
          var a = t.type,
            o = t.memoizedState;
          return (
            e === null
              ? (cl(t),
                o === null ? (pl(t), ll(t, a, null, r, n)) : (pl(t), ul(t, o)))
              : o
                ? o === e.memoizedState
                  ? (pl(t), (t.flags &= -16777217))
                  : (cl(t), pl(t), ul(t, o))
                : ((e = e.memoizedProps),
                  e !== r && cl(t),
                  pl(t),
                  ll(t, a, e, r, n)),
            null
          );
        case 27:
          if (
            (ke(t),
            (n = we.current),
            (a = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== r && cl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return (pl(t), (t.subtreeFlags &= -33554433), null);
            }
            ((e = Se.current),
              da(t) ? la(t, e) : ((e = hm(a, r, n)), (t.stateNode = e), cl(t)));
          }
          return (pl(t), (t.subtreeFlags &= -33554433), null);
        case 5:
          if ((ke(t), (a = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && cl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(i(166));
              return (pl(t), (t.subtreeFlags &= -33554433), null);
            }
            if (((o = Se.current), da(t))) la(t, o);
            else {
              var s = lp(we.current);
              switch (o) {
                case 1:
                  o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                  break;
                case 2:
                  o = s.createElementNS(
                    `http://www.w3.org/1998/Math/MathML`,
                    a,
                  );
                  break;
                default:
                  switch (a) {
                    case `svg`:
                      o = s.createElementNS(`http://www.w3.org/2000/svg`, a);
                      break;
                    case `math`:
                      o = s.createElementNS(
                        `http://www.w3.org/1998/Math/MathML`,
                        a,
                      );
                      break;
                    case `script`:
                      ((o = s.createElement(`div`)),
                        (o.innerHTML = `<script><\/script>`),
                        (o = o.removeChild(o.firstChild)));
                      break;
                    case `select`:
                      ((o =
                        typeof r.is == `string`
                          ? s.createElement(`select`, { is: r.is })
                          : s.createElement(`select`)),
                        r.multiple
                          ? (o.multiple = !0)
                          : r.size && (o.size = r.size));
                      break;
                    default:
                      o =
                        typeof r.is == `string`
                          ? s.createElement(a, { is: r.is })
                          : s.createElement(a);
                  }
              }
              ((o[wt] = t), (o[Tt] = r));
              a: for (s = t.child; s !== null;) {
                if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  ((s.child.return = s), (s = s.child));
                  continue;
                }
                if (s === t) break a;
                for (; s.sibling === null;) {
                  if (s.return === null || s.return === t) break a;
                  s = s.return;
                }
                ((s.sibling.return = s.return), (s = s.sibling));
              }
              t.stateNode = o;
              a: switch ((np(o, a, r), a)) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  r = !!r.autoFocus;
                  break a;
                case `img`:
                  r = !0;
                  break a;
                default:
                  r = !1;
              }
              r && cl(t);
            }
          }
          return (
            pl(t),
            (t.subtreeFlags &= -33554433),
            ll(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              n,
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && cl(t);
          else {
            if (typeof r != `string` && t.stateNode === null)
              throw Error(i(166));
            if (((e = we.current), da(t))) {
              if (
                ((e = t.stateNode),
                (n = t.memoizedProps),
                (r = null),
                (a = ia),
                a !== null)
              )
                switch (a.tag) {
                  case 27:
                  case 5:
                    r = a.memoizedProps;
                }
              ((e[wt] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (r !== null && !0 === r.suppressHydrationWarning) ||
                  ep(e.nodeValue, n)
                )),
                e || ca(t, !0));
            } else
              ((e = lp(e).createTextNode(r)), (e[wt] = t), (t.stateNode = e));
          }
          return (pl(t), null);
        case 31:
          if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((r = da(t)), n !== null)) {
              if (e === null) {
                if (!r) throw Error(i(318));
                if (
                  ((e = t.memoizedState),
                  (e = e === null ? null : e.dehydrated),
                  !e)
                )
                  throw Error(i(557));
                e[wt] = t;
              } else
                (fa(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (pl(t), (e = !1));
            } else
              ((n = pa()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = n),
                (e = !0));
            if (!e) return t.flags & 256 ? (Lo(t), t) : (Lo(t), null);
            if (t.flags & 128) throw Error(i(558));
          }
          return (pl(t), null);
        case 13:
          if (
            ((r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((a = da(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!a) throw Error(i(318));
                if (
                  ((a = t.memoizedState),
                  (a = a === null ? null : a.dehydrated),
                  !a)
                )
                  throw Error(i(317));
                a[wt] = t;
              } else
                (fa(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (pl(t), (a = !1));
            } else
              ((a = pa()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = a),
                (a = !0));
            if (!a) return t.flags & 256 ? (Lo(t), t) : (Lo(t), null);
          }
          return (
            Lo(t),
            t.flags & 128
              ? ((t.lanes = n), t)
              : ((n = r !== null),
                (e = e !== null && e.memoizedState !== null),
                n &&
                  ((r = t.child),
                  (a = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (a = r.alternate.memoizedState.cachePool.pool),
                  (o = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (o = r.memoizedState.cachePool.pool),
                  o !== a && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                dl(t, t.updateQueue),
                pl(t),
                null)
          );
        case 4:
          return (
            De(),
            e === null && Wf(t.stateNode.containerInfo),
            (t.flags |= 67108864),
            pl(t),
            null
          );
        case 10:
          return (ya(t.type), pl(t), null);
        case 19:
          if ((Bo(t), (r = t.memoizedState), r === null)) return (pl(t), null);
          if (((a = !!(t.flags & 128)), (o = r.rendering), o === null)) {
            if (a) fl(r, !1);
            else {
              if (id !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null;) {
                  if (((o = Vo(e)), o !== null)) {
                    for (
                      t.flags |= 128,
                        fl(r, !1),
                        e = o.updateQueue,
                        t.updateQueue = e,
                        dl(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      n !== null;
                    )
                      (Ii(n, e), (n = n.sibling));
                    return (
                      zo(t, (Ro.current & 1) | 2),
                      B && $i(t, r.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              r.tail !== null &&
                He() > hd &&
                ((t.flags |= 128), (a = !0), fl(r, !1), (t.lanes = 4194304));
            }
          } else {
            if (!a) {
              if (((e = Vo(o)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (a = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  dl(t, e),
                  fl(r, !0),
                  r.tail === null &&
                    r.tailMode !== `collapsed` &&
                    r.tailMode !== `visible` &&
                    !o.alternate &&
                    !B)
                )
                  return (pl(t), null);
              } else
                2 * He() - r.renderingStartTime > hd &&
                  n !== 536870912 &&
                  ((t.flags |= 128), (a = !0), fl(r, !1), (t.lanes = 4194304));
            }
            r.isBackwards
              ? ((o.sibling = t.child), (t.child = o))
              : ((e = r.last),
                e === null ? (t.child = o) : (e.sibling = o),
                (r.last = o));
          }
          if (r.tail !== null) {
            e = r.tail;
            a: {
              for (n = e; n !== null;) {
                if (n.alternate !== null) {
                  n = !1;
                  break a;
                }
                n = n.sibling;
              }
              n = !0;
            }
            return (
              (r.rendering = e),
              (r.tail = e.sibling),
              (r.renderingStartTime = He()),
              (e.sibling = null),
              (o = Ro.current),
              (o = a ? (o & 1) | 2 : o & 1),
              r.tailMode === `visible` || r.tailMode === `collapsed` || !n || B
                ? zo(t, o)
                : ((n = o), xe(jo, t), xe(Ro, n), Mo === null && (Mo = t)),
              B && $i(t, r.treeForkCount),
              e
            );
          }
          return (pl(t), null);
        case 22:
        case 23:
          return (
            Lo(t),
            Ao(),
            (r = t.memoizedState !== null),
            e === null
              ? r && (t.flags |= 8192)
              : (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r
              ? n & 536870912 &&
                !(t.flags & 128) &&
                (pl(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : pl(t),
            (n = t.updateQueue),
            n !== null && dl(t, n.retryQueue),
            (n = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
            (r = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (r = t.memoizedState.cachePool.pool),
            r !== n && (t.flags |= 2048),
            e !== null && be(Ga),
            null
          );
        case 24:
          return (
            (n = null),
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            ya(ja),
            pl(t),
            null
          );
        case 25:
          return null;
        case 30:
          return ((t.flags |= 33554432), pl(t), null);
      }
      throw Error(i(156, t.tag));
    }
    function hl(e, t) {
      switch ((na(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            ya(ja),
            De(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return (ke(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((Lo(t), t.alternate === null)) throw Error(i(340));
            fa();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (Lo(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(i(340));
            fa();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (
            Bo(t),
            (e = t.flags),
            e & 65536
              ? ((t.flags = (e & -65537) | 128),
                (e = t.memoizedState),
                e !== null && ((e.rendering = null), (e.tail = null)),
                (t.flags |= 4),
                t)
              : null
          );
        case 4:
          return (De(), null);
        case 10:
          return (ya(t.type), null);
        case 22:
        case 23:
          return (
            Lo(t),
            Ao(),
            e !== null && be(Ga),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return (ya(ja), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function gl(e, t) {
      switch ((na(t), t.tag)) {
        case 3:
          (ya(ja), De());
          break;
        case 26:
        case 27:
        case 5:
          ke(t);
          break;
        case 4:
          De();
          break;
        case 31:
          t.memoizedState !== null && Lo(t);
          break;
        case 13:
          Lo(t);
          break;
        case 19:
          Bo(t);
          break;
        case 10:
          ya(t.type);
          break;
        case 22:
        case 23:
          (Lo(t), Ao(), e !== null && be(Ga));
          break;
        case 24:
          ya(ja);
      }
    }
    function _l(e, t) {
      try {
        var n = t.updateQueue,
          r = n === null ? null : n.lastEffect;
        if (r !== null) {
          var i = r.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var a = n.create,
                o = n.inst;
              ((r = a()), (o.destroy = r));
            }
            n = n.next;
          } while (n !== i);
        }
      } catch (e) {
        pf(t, t.return, e);
      }
    }
    function vl(e, t, n) {
      try {
        var r = t.updateQueue,
          i = r === null ? null : r.lastEffect;
        if (i !== null) {
          var a = i.next;
          r = a;
          do {
            if ((r.tag & e) === e) {
              var o = r.inst,
                s = o.destroy;
              if (s !== void 0) {
                ((o.destroy = void 0), (i = t));
                var c = n,
                  l = s;
                try {
                  l();
                } catch (e) {
                  pf(i, c, e);
                }
              }
            }
            r = r.next;
          } while (r !== a);
        }
      } catch (e) {
        pf(t, t.return, e);
      }
    }
    function yl(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          To(t, n);
        } catch (t) {
          pf(e, e.return, t);
        }
      }
    }
    function bl(e, t, n) {
      ((n.props = vc(e.type, e.memoizedProps)), (n.state = e.memoizedState));
      try {
        n.componentWillUnmount();
      } catch (n) {
        pf(e, t, n);
      }
    }
    function xl(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            case 30:
              var i = e.stateNode,
                a = vi(e.memoizedProps, i);
              ((i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)),
                (r = i.ref));
              break;
            case 7:
              if (e.stateNode === null) {
                var o = new Fp(e);
                (h(e.child, !1, Qp, o, void 0, void 0), (e.stateNode = o));
              }
              r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          typeof n == `function` ? (e.refCleanup = n(r)) : (n.current = r);
        }
      } catch (n) {
        pf(e, t, n);
      }
    }
    function Sl(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (n !== null) {
        if (typeof r == `function`)
          try {
            r();
          } catch (n) {
            pf(e, t, n);
          } finally {
            ((e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null));
          }
        else if (typeof n == `function`)
          try {
            n(null);
          } catch (n) {
            pf(e, t, n);
          }
        else n.current = null;
      }
    }
    function Cl(e, t) {
      if (
        (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
        e.alternate === null &&
        t !== null
      )
        for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
    }
    function wl(e) {
      for (
        var t = e.return;
        t !== null && (Dl(t) && em(e.stateNode, t.stateNode), !El(t));
      )
        t = t.return;
    }
    function Tl(e) {
      for (
        var t = e.return;
        t !== null && (Dl(t) && tm(e.stateNode, t.stateNode), !El(t));
      )
        t = t.return;
    }
    function El(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 27;
    }
    function Dl(e) {
      return e && e.tag === 7 && e.stateNode !== null;
    }
    function Ol(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        a: switch (t) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n.autoFocus && r.focus();
            break a;
          case `img`:
            n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (t) {
        pf(e, e.return, t);
      }
    }
    function kl(e, t, n) {
      try {
        var r = e.stateNode;
        (ip(r, e.type, n, t), (r[Tt] = t));
      } catch (t) {
        pf(e, e.return, t);
      }
    }
    function Al(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && Sp(e.type)) ||
        e.tag === 4
      );
    }
    function jl(e) {
      a: for (;;) {
        for (; e.sibling === null;) {
          if (e.return === null || Al(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (
            (e.tag === 27 && Sp(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue a;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Ml(e, t, n, r) {
      var i = e.tag;
      if (i === 5 || i === 6)
        ((i = e.stateNode),
          t
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === `HTML`
                  ? n.ownerDocument.body
                  : n
              ).insertBefore(i, t)
            : ((t =
                n.nodeType === 9
                  ? n.body
                  : n.nodeName === `HTML`
                    ? n.ownerDocument.body
                    : n),
              t.appendChild(i),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = xn)),
          Cl(e, r),
          (Jt = !0));
      else if (
        i !== 4 &&
        (i === 27 &&
          (Cl(e, r), (r = null), Sp(e.type) && ((n = e.stateNode), (t = null))),
        (e = e.child),
        e !== null)
      )
        for (Ml(e, t, n, r), e = e.sibling; e !== null;)
          (Ml(e, t, n, r), (e = e.sibling));
    }
    function Nl(e, t, n, r) {
      var i = e.tag;
      if (i === 5 || i === 6)
        ((i = e.stateNode),
          t ? n.insertBefore(i, t) : n.appendChild(i),
          Cl(e, r),
          (Jt = !0));
      else if (
        i !== 4 &&
        (i === 27 && (Cl(e, r), (r = null), Sp(e.type) && (n = e.stateNode)),
        (e = e.child),
        e !== null)
      )
        for (Nl(e, t, n, r), e = e.sibling; e !== null;)
          (Nl(e, t, n, r), (e = e.sibling));
    }
    function Pl(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length;)
          t.removeAttributeNode(i[0]);
        (np(t, r, n), (t[wt] = e), (t[Tt] = n));
      } catch (t) {
        pf(e, e.return, t);
      }
    }
    var Fl = !1,
      Il = null;
    function Ll(e) {
      (e.tag === 30 || e.subtreeFlags & 33554432) && (Fl = !0);
    }
    var Rl = null;
    function zl() {
      var e = Rl;
      return ((Rl = null), e);
    }
    var Y = 0;
    function Bl(e, t, n, r, i) {
      return ((Y = 0), Vl(e.child, t, n, r, i));
    }
    function Vl(e, t, n, r, i) {
      for (var a = !1; e !== null;) {
        if (e.tag === 5) {
          var o = e.stateNode;
          if (r !== null) {
            var s = Op(o);
            (r.push(s), s.view && (a = !0));
          } else a || (Op(o).view && (a = !0));
          ((Fl = !0), Tp(o, Y === 0 ? t : t + `_` + Y, n), Y++);
        } else
          (e.tag === 22 && e.memoizedState !== null) ||
            (e.tag === 30 && i) ||
            (Vl(e.child, t, n, r, i) && (a = !0));
        e = e.sibling;
      }
      return a;
    }
    function Hl(e, t) {
      for (; e !== null;)
        (e.tag === 5
          ? Ep(e.stateNode, e.memoizedProps)
          : (e.tag === 22 && e.memoizedState !== null) ||
            (e.tag === 30 && t) ||
            Hl(e.child, t),
          (e = e.sibling));
    }
    function Ul(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null;) {
          if (
            (e.tag !== 22 || e.memoizedState === null) &&
            (Ul(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)
          ) {
            var t = e.memoizedProps;
            if (t.name == null || t.name === `auto`) throw Error(i(544));
            var n = t.name;
            ((t = bi(t.default, t.share)),
              t !== `none` && (Bl(e, n, t, null, !1) || Hl(e.child, !1)));
          }
          e = e.sibling;
        }
    }
    function Wl(e, t) {
      if (e.tag === 30) {
        var n = e.stateNode,
          r = e.memoizedProps,
          i = vi(r, n),
          a = bi(r.default, n.paired ? r.share : r.enter);
        a === `none`
          ? Ul(e)
          : Bl(e, i, a, null, !1)
            ? (Ul(e), n.paired || t || Md(e, r.onEnter))
            : Hl(e.child, !1);
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null;) (Wl(e, t), (e = e.sibling));
      else Ul(e);
    }
    function Gl(e) {
      if (Il !== null && Il.size !== 0) {
        var t = Il;
        if (e.subtreeFlags & 18874368)
          for (e = e.child; e !== null;) {
            if (e.tag !== 22 || e.memoizedState === null) {
              if (e.tag === 30 && e.flags & 18874368) {
                var n = e.memoizedProps,
                  r = n.name;
                if (r != null && r !== `auto`) {
                  var i = t.get(r);
                  if (i !== void 0) {
                    var a = bi(n.default, n.share);
                    if (
                      (a !== `none` &&
                        (Bl(e, r, a, null, !1)
                          ? ((a = e.stateNode),
                            (i.paired = a),
                            (a.paired = i),
                            Md(e, n.onShare))
                          : Hl(e.child, !1)),
                      t.delete(r),
                      t.size === 0)
                    )
                      break;
                  }
                }
              }
              Gl(e);
            }
            e = e.sibling;
          }
      }
    }
    function Kl(e) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          n = vi(t, e.stateNode),
          r = Il === null ? void 0 : Il.get(n),
          i = bi(t.default, r === void 0 ? t.exit : t.share);
        (i !== `none` &&
          (Bl(e, n, i, null, !1)
            ? r === void 0
              ? Md(e, t.onExit)
              : ((i = e.stateNode),
                (r.paired = i),
                (i.paired = r),
                Il.delete(n),
                Md(e, t.onShare))
            : Hl(e.child, !1)),
          Il !== null && Gl(e));
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null;) (Kl(e), (e = e.sibling));
      else Il !== null && Gl(e);
    }
    function ql(e) {
      for (e = e.child; e !== null;) {
        if (e.tag === 30) {
          var t = e.memoizedProps,
            n = vi(t, e.stateNode);
          ((t = bi(t.default, t.update)),
            (e.flags &= -5),
            t !== `none` && Bl(e, n, t, (e.memoizedState = []), !1));
        } else e.subtreeFlags & 33554432 && ql(e);
        e = e.sibling;
      }
    }
    function Jl(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null;) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && e.flags & 18874368) {
              var t = e.stateNode;
              t.paired !== null && ((t.paired = null), Hl(e.child, !1));
            }
            Jl(e);
          }
          e = e.sibling;
        }
    }
    function Yl(e) {
      if (e.tag === 30) ((e.stateNode.paired = null), Hl(e.child, !1), Jl(e));
      else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null;) (Yl(e), (e = e.sibling));
      else Jl(e);
    }
    function Xl(e) {
      for (e = e.child; e !== null;)
        (e.tag === 30 ? Hl(e.child, !1) : e.subtreeFlags & 33554432 && Xl(e),
          (e = e.sibling));
    }
    function Zl(e, t, n, r, i, a, o) {
      for (var s = !1; t !== null;) {
        if (t.tag === 5) {
          var c = t.stateNode;
          if (a !== null && Y < a.length) {
            var l = a[Y],
              u = Op(c);
            (l.view || u.view) && (s = !0);
            var d;
            if ((d = !(e.flags & 4))) {
              if (u.clip) d = !0;
              else {
                d = l.rect;
                var f = u.rect;
                d =
                  d.y !== f.y ||
                  d.x !== f.x ||
                  d.height !== f.height ||
                  d.width !== f.width;
              }
            }
            (d && (e.flags |= 4),
              u.abs
                ? (u = !l.abs)
                : ((l = l.rect),
                  (u = u.rect),
                  (u = l.height !== u.height || l.width !== u.width)),
              u && (e.flags |= 32));
          } else e.flags |= 32;
          (e.flags & 4 && Tp(c, Y === 0 ? n : n + `_` + Y, i),
            (s && e.flags & 4) ||
              (Rl === null && (Rl = []),
              Rl.push(c, Y === 0 ? r : r + `_` + Y, t.memoizedProps)),
            Y++);
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            (t.tag === 30 && o
              ? (e.flags |= t.flags & 32)
              : Zl(e, t.child, n, r, i, a, o) && (s = !0));
        t = t.sibling;
      }
      return s;
    }
    function Ql(e, t) {
      for (e = e.child; e !== null;) {
        if (e.tag === 30) {
          var n = e.memoizedProps,
            r = e.stateNode,
            i = vi(n, r),
            a = bi(n.default, n.update);
          if (t) {
            r = r.clones;
            var o = r === null ? null : r.map(kp);
          } else ((o = e.memoizedState), (e.memoizedState = null));
          r = e;
          var s = e.child;
          ((Y = 0),
            (i = Zl(r, s, i, i, a, o, !1)),
            e.flags & 4 && i && (t || Md(e, n.onUpdate)));
        } else e.subtreeFlags & 33554432 && Ql(e, t);
        e = e.sibling;
      }
    }
    var $l = !1,
      eu = !1,
      tu = !1,
      nu = !1,
      ru = typeof WeakSet == `function` ? WeakSet : Set,
      iu = null,
      au = !1,
      ou = !1,
      su = !1,
      cu = !1;
    function lu(e, t, n) {
      if (((e = e.containerInfo), (sp = gh), (e = Yr(e)), Xr(e))) {
        if (`selectionStart` in e)
          var r = { start: e.selectionStart, end: e.selectionEnd };
        else
          a: {
            r = ((r = e.ownerDocument) && r.defaultView) || window;
            var i = r.getSelection && r.getSelection();
            if (i && i.rangeCount !== 0) {
              r = i.anchorNode;
              var a = i.anchorOffset,
                o = i.focusNode;
              i = i.focusOffset;
              try {
                (r.nodeType, o.nodeType);
              } catch {
                r = null;
                break a;
              }
              var s = 0,
                c = -1,
                l = -1,
                u = 0,
                d = 0,
                f = e,
                p = null;
              b: for (;;) {
                for (
                  var m;
                  f !== r || (a !== 0 && f.nodeType !== 3) || (c = s + a),
                    f !== o || (i !== 0 && f.nodeType !== 3) || (l = s + i),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (m = f.firstChild) !== null;
                )
                  ((p = f), (f = m));
                for (;;) {
                  if (f === e) break b;
                  if (
                    (p === r && ++u === a && (c = s),
                    p === o && ++d === i && (l = s),
                    (m = f.nextSibling) !== null)
                  )
                    break;
                  ((f = p), (p = f.parentNode));
                }
                f = m;
              }
              r = c === -1 || l === -1 ? null : { start: c, end: l };
            } else r = null;
          }
        r ||= { start: 0, end: 0 };
      } else r = null;
      for (
        cp = { focusedElem: e, selectionRange: r },
          gh = !1,
          n = (n & 335544064) === n,
          iu = t,
          t = n ? 9270 : 1024;
        iu !== null;
      ) {
        if (((e = iu), n && ((r = e.deletions), r !== null)))
          for (a = 0; a < r.length; a++) n && Kl(r[a]);
        if (e.alternate === null && e.flags & 2) (n && Ll(e), uu(n));
        else {
          if (e.tag === 22) {
            if (((r = e.alternate), e.memoizedState !== null)) {
              (r !== null && r.memoizedState === null && n && Kl(r), uu(n));
              continue;
            }
            if (r !== null && r.memoizedState !== null) {
              (n && Ll(e), uu(n));
              continue;
            }
          }
          ((r = e.child),
            (e.subtreeFlags & t) !== 0 && r !== null
              ? ((r.return = e), (iu = r))
              : (n && ql(e), uu(n)));
        }
      }
      Il = null;
    }
    function uu(e) {
      for (; iu !== null;) {
        var t = iu,
          n = e,
          r = t.alternate,
          a = t.flags;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (a & 1024 && r !== null) {
              ((n = void 0), (a = r.memoizedProps), (r = r.memoizedState));
              var o = t.stateNode;
              try {
                var s = vc(t.type, a);
                ((n = o.getSnapshotBeforeUpdate(s, r)),
                  (o.__reactInternalSnapshotBeforeUpdate = n));
              } catch (e) {
                pf(t, t.return, e);
              }
            }
            break;
          case 3:
            if (a & 1024) {
              if (((r = t.stateNode.containerInfo), (n = r.nodeType), n === 9))
                nm(r);
              else if (n === 1)
                switch (r.nodeName) {
                  case `HEAD`:
                  case `HTML`:
                  case `BODY`:
                    nm(r);
                    break;
                  default:
                    r.textContent = ``;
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
          case 30:
            n &&
              r !== null &&
              ((n = vi(r.memoizedProps, r.stateNode)),
              (a = t.memoizedProps),
              (a = bi(a.default, a.update)),
              a !== `none` && Bl(r, n, a, (r.memoizedState = []), !0));
            break;
          default:
            if (a & 1024) throw Error(i(163));
        }
        if (((r = t.sibling), r !== null)) {
          ((r.return = t.return), (iu = r));
          break;
        }
        iu = t.return;
      }
    }
    function du(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (ju(e, n), r & 4 && _l(5, n));
          break;
        case 1:
          if ((ju(e, n), r & 4)) {
            if (((e = n.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (e) {
                pf(n, n.return, e);
              }
            else {
              var i = vc(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  i,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (e) {
                pf(n, n.return, e);
              }
            }
          }
          (r & 64 && yl(n), r & 512 && xl(n, n.return));
          break;
        case 3:
          if ((ju(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
            if (((t = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                  t = n.child.stateNode;
                  break;
                case 1:
                  t = n.child.stateNode;
              }
            try {
              To(e, t);
            } catch (e) {
              pf(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && Pl(n);
        case 26:
        case 5:
          (ju(e, n), t === null && r & 4 && Ol(n), r & 512 && xl(n, n.return));
          break;
        case 12:
          ju(e, n);
          break;
        case 31:
          (ju(e, n), r & 4 && bu(e, n));
          break;
        case 13:
          (ju(e, n),
            r & 4 && xu(e, n),
            r & 64 &&
              ((e = n.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((n = _f.bind(null, n)), cm(e, n)))));
          break;
        case 22:
          if (((r = n.memoizedState !== null || $l), !r)) {
            var a = (t !== null && t.memoizedState !== null) || eu;
            ((t = $l),
              (i = eu),
              ($l = r),
              (eu = a) && !i
                ? ((r = 2), n.subtreeFlags & 8772 && (r |= 1), Nu(e, n, r))
                : ju(e, n),
              ($l = t),
              (eu = i));
          }
          break;
        case 30:
          (ju(e, n), r & 512 && xl(n, n.return));
          break;
        case 7:
          r & 512 && xl(n, n.return);
        default:
          ju(e, n);
      }
    }
    function fu(e, t) {
      for (e = e.child; e !== null;) (pu(e, t), (e = e.sibling));
    }
    function pu(e, t) {
      switch (e.tag) {
        case 5:
        case 26:
          try {
            var n = e.stateNode;
            if (t) {
              var r = n.style;
              typeof r.setProperty == `function`
                ? r.setProperty(`display`, `none`, `important`)
                : (r.display = `none`);
            } else {
              var i = e.stateNode,
                a = e.memoizedProps.style,
                o = a != null && a.hasOwnProperty(`display`) ? a.display : null;
              i.style.display =
                o == null || typeof o == `boolean` ? `` : (`` + o).trim();
            }
          } catch (t) {
            pf(e, e.return, t);
          }
          mu(e, t);
          break;
        case 6:
          try {
            ((e.stateNode.nodeValue = t ? `` : e.memoizedProps), (Jt = !0));
          } catch (t) {
            pf(e, e.return, t);
          }
          break;
        case 18:
          try {
            var s = e.stateNode;
            t ? wp(s, !0) : wp(e.stateNode, !1);
          } catch (t) {
            pf(e, e.return, t);
          }
          break;
        case 22:
        case 23:
          e.memoizedState === null && fu(e, t);
          break;
        default:
          fu(e, t);
      }
    }
    function mu(e, t) {
      if (e.subtreeFlags & 67108864)
        for (e = e.child; e !== null;) {
          a: {
            var n = e,
              r = t;
            switch (n.tag) {
              case 4:
                pu(n, r);
                break a;
              case 22:
                n.memoizedState === null && mu(n, r);
                break a;
              default:
                mu(n, r);
            }
          }
          e = e.sibling;
        }
    }
    function hu(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), hu(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && Nt(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var gu = null,
      _u = !1;
    function vu(e, t, n) {
      for (n = n.child; n !== null;) (yu(e, t, n), (n = n.sibling));
    }
    function yu(e, t, n) {
      if (Qe && typeof Qe.onCommitFiberUnmount == `function`)
        try {
          Qe.onCommitFiberUnmount(Ze, n);
        } catch {}
      switch (n.tag) {
        case 26:
          (eu || Sl(n, t),
            vu(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode &&
                !eu &&
                ((n = n.stateNode), n.parentNode.removeChild(n)));
          break;
        case 27:
          (eu || Sl(n, t), Tl(n));
          var r = gu,
            i = _u;
          (Sp(n.type) && ((gu = n.stateNode), (_u = !1)),
            vu(e, t, n),
            gm(n.stateNode, n.type, n.memoizedProps),
            (gu = r),
            (_u = i));
          break;
        case 5:
          (eu || Sl(n, t), Tl(n));
        case 6:
          if (
            (n.tag === 6 && Tl(n),
            (r = gu),
            (i = _u),
            (gu = null),
            vu(e, t, n),
            (gu = r),
            (_u = i),
            gu !== null)
          ) {
            if (_u)
              try {
                ((gu.nodeType === 9
                  ? gu.body
                  : gu.nodeName === `HTML`
                    ? gu.ownerDocument.body
                    : gu
                ).removeChild(n.stateNode),
                  (Jt = !0));
              } catch (e) {
                pf(n, t, e);
              }
            else
              try {
                (gu.removeChild(n.stateNode), (Jt = !0));
              } catch (e) {
                pf(n, t, e);
              }
          }
          break;
        case 18:
          gu !== null &&
            (_u
              ? ((e = gu),
                Cp(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === `HTML`
                      ? e.ownerDocument.body
                      : e,
                  n.stateNode,
                ),
                Hh(e))
              : Cp(gu, n.stateNode));
          break;
        case 4:
          ((r = gu),
            (i = _u),
            (gu = n.stateNode.containerInfo),
            (_u = !0),
            vu(e, t, n),
            (gu = r),
            (_u = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (vl(2, n, t), eu || vl(4, n, t), vu(e, t, n));
          break;
        case 1:
          (eu ||
            (Sl(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == `function` && bl(n, t, r)),
            vu(e, t, n));
          break;
        case 21:
          vu(e, t, n);
          break;
        case 22:
          ((eu = (r = eu) || n.memoizedState !== null), vu(e, t, n), (eu = r));
          break;
        case 30:
          (Sl(n, t), vu(e, t, n));
          break;
        case 7:
          (eu || Sl(n, t), vu(e, t, n));
          break;
        default:
          vu(e, t, n);
      }
    }
    function bu(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          Hh(e);
        } catch (e) {
          pf(t, t.return, e);
        }
      }
    }
    function xu(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          Hh(e);
        } catch (e) {
          pf(t, t.return, e);
        }
    }
    function Su(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return (t === null && (t = e.stateNode = new ru()), t);
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new ru()),
            t
          );
        default:
          throw Error(i(435, e.tag));
      }
    }
    function Cu(e, t) {
      var n = Su(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = vf.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function wu(e, t, n) {
      var r = t.deletions;
      if (r !== null)
        for (var a = 0; a < r.length; a++) {
          var o = r[a],
            s = e,
            c = t,
            l = c;
          a: for (; l !== null;) {
            switch (l.tag) {
              case 27:
                if (Sp(l.type)) {
                  ((gu = l.stateNode), (_u = !1));
                  break a;
                }
                break;
              case 5:
                ((gu = l.stateNode), (_u = !1));
                break a;
              case 3:
              case 4:
                ((gu = l.stateNode.containerInfo), (_u = !0));
                break a;
            }
            l = l.return;
          }
          if (gu === null) throw Error(i(160));
          (yu(s, c, o),
            (gu = null),
            (_u = !1),
            (s = o.alternate),
            s !== null && (s.return = null),
            (o.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null;) (Eu(t, e, n), (t = t.sibling));
    }
    var Tu = null;
    function Eu(e, t, n) {
      var r = e.alternate,
        a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            a & 4 &&
            ((r = e.updateQueue),
            (r = r === null ? null : r.events),
            r !== null)
          )
            for (var o = 0; o < r.length; o++) {
              var s = r[o];
              s.ref.impl = s.nextImpl;
            }
          (wu(t, e, n),
            Du(e),
            a & 4 && (vl(3, e, e.return), _l(3, e), vl(5, e, e.return)));
          break;
        case 1:
          (wu(t, e, n),
            Du(e),
            a & 512 && (eu || r === null || Sl(r, r.return)),
            a & 64 &&
              $l &&
              ((e = e.updateQueue),
              e !== null &&
                ((t = e.callbacks),
                t !== null &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = n === null ? t : n.concat(t))))));
          break;
        case 26:
          if (
            ((o = Tu),
            wu(t, e, n),
            Du(e),
            a & 512 && (eu || r === null || Sl(r, r.return)),
            a & 4)
          ) {
            if (
              ((a = r === null ? null : r.memoizedState),
              (n = e.memoizedState),
              r === null)
            ) {
              if (n === null) {
                if (e.stateNode === null) {
                  if ($l)
                    e.stateNode = fp(
                      e.type,
                      e.memoizedProps,
                      t.containerInfo,
                      e,
                    );
                  else {
                    a: {
                      ((t = e.type),
                        (n = e.memoizedProps),
                        (a = o.ownerDocument || o));
                      b: switch (t) {
                        case `title`:
                          ((r = a.getElementsByTagName(`title`)[0]),
                            (!r ||
                              r[jt] ||
                              r[wt] ||
                              r.namespaceURI === `http://www.w3.org/2000/svg` ||
                              r.hasAttribute(`itemprop`)) &&
                              ((r = a.createElement(t)),
                              a.head.insertBefore(
                                r,
                                a.querySelector(`head > title`),
                              )),
                            np(r, t, n),
                            (r[wt] = e),
                            Rt(r),
                            (t = r));
                          break a;
                        case `link`:
                          if (
                            (o = Gm(`link`, `href`, a).get(t + (n.href || ``)))
                          ) {
                            for (s = 0; s < o.length; s++)
                              if (
                                ((r = o[s]),
                                r.getAttribute(`href`) ===
                                  (n.href == null || n.href === ``
                                    ? null
                                    : n.href) &&
                                  r.getAttribute(`rel`) ===
                                    (n.rel == null ? null : n.rel) &&
                                  r.getAttribute(`title`) ===
                                    (n.title == null ? null : n.title) &&
                                  r.getAttribute(`crossorigin`) ===
                                    (n.crossOrigin == null
                                      ? null
                                      : n.crossOrigin))
                              ) {
                                o.splice(s, 1);
                                break b;
                              }
                          }
                          ((r = a.createElement(t)),
                            np(r, t, n),
                            a.head.appendChild(r));
                          break;
                        case `meta`:
                          if (
                            (o = Gm(`meta`, `content`, a).get(
                              t + (n.content || ``),
                            ))
                          ) {
                            for (s = 0; s < o.length; s++)
                              if (
                                ((r = o[s]),
                                r.getAttribute(`content`) ===
                                  (n.content == null ? null : `` + n.content) &&
                                  r.getAttribute(`name`) ===
                                    (n.name == null ? null : n.name) &&
                                  r.getAttribute(`property`) ===
                                    (n.property == null ? null : n.property) &&
                                  r.getAttribute(`http-equiv`) ===
                                    (n.httpEquiv == null
                                      ? null
                                      : n.httpEquiv) &&
                                  r.getAttribute(`charset`) ===
                                    (n.charSet == null ? null : n.charSet))
                              ) {
                                o.splice(s, 1);
                                break b;
                              }
                          }
                          ((r = a.createElement(t)),
                            np(r, t, n),
                            a.head.appendChild(r));
                          break;
                        default:
                          throw Error(i(468, t));
                      }
                      ((r[wt] = e), Rt(r), (t = r));
                    }
                    e.stateNode = t;
                  }
                } else $l || Km(o, e.type, e.stateNode);
              } else e.stateNode = Bm(o, n, e.memoizedProps);
            } else
              a === n
                ? n === null &&
                  e.stateNode !== null &&
                  kl(e, e.memoizedProps, r.memoizedProps)
                : (a === null
                    ? ((t = r.stateNode),
                      t === null || eu || t.parentNode.removeChild(t))
                    : a.count--,
                  n === null
                    ? $l || Km(o, e.type, e.stateNode)
                    : Bm(o, n, e.memoizedProps));
          }
          break;
        case 27:
          (wu(t, e, n),
            Du(e),
            a & 512 && (eu || r === null || Sl(r, r.return)),
            r !== null && a & 4 && kl(e, e.memoizedProps, r.memoizedProps));
          break;
        case 5:
          if (
            ((o = tu),
            (tu = !1),
            wu(t, e, n),
            (tu = o),
            Du(e),
            a & 512 && (eu || r === null || Sl(r, r.return)),
            e.flags & 32)
          ) {
            t = e.stateNode;
            try {
              (pn(t, ``), (Jt = !0));
            } catch (t) {
              pf(e, e.return, t);
            }
          }
          (a & 4 &&
            e.stateNode != null &&
            ((t = e.memoizedProps), kl(e, t, r === null ? t : r.memoizedProps)),
            a & 1024 && (nu = !0));
          break;
        case 6:
          if ((wu(t, e, n), Du(e), a & 4)) {
            if (e.stateNode === null) throw Error(i(162));
            ((t = e.memoizedProps), (n = e.stateNode));
            try {
              ((n.nodeValue = t), (Jt = !0));
            } catch (t) {
              pf(e, e.return, t);
            }
          }
          break;
        case 3:
          if (
            ((Jt = !1),
            (Wm = null),
            (o = Tu),
            (Tu = bm(t.containerInfo)),
            wu(t, e, n),
            (Tu = o),
            Du(e),
            a & 4 && r !== null && r.memoizedState.isDehydrated)
          )
            try {
              Hh(t.containerInfo);
            } catch (t) {
              pf(e, e.return, t);
            }
          (nu && ((nu = !1), Ou(e)), (Jt = !1));
          break;
        case 4:
          ((a = tu),
            (tu = $l),
            (r = Yt()),
            (o = Tu),
            (Tu = bm(e.stateNode.containerInfo)),
            wu(t, e, n),
            Du(e),
            (Tu = o),
            Jt && ou && (su = !0),
            (Jt = r),
            (tu = a));
          break;
        case 12:
          (wu(t, e, n), Du(e));
          break;
        case 31:
          (wu(t, e, n),
            Du(e),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Cu(e, t))));
          break;
        case 13:
          (wu(t, e, n),
            Du(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (r !== null && r.memoizedState !== null) &&
              (pd = He()),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Cu(e, t))));
          break;
        case 22:
          ((o = e.memoizedState !== null),
            (s = r !== null && r.memoizedState !== null));
          var c = $l,
            l = eu,
            u = tu;
          (($l = c || o),
            (tu = u || o),
            (eu = l || s),
            wu(t, e, n),
            (eu = l),
            (tu = u),
            ($l = c),
            Du(e),
            a & 8192 &&
              ((t = e.stateNode),
              (t._visibility = o ? t._visibility & -2 : t._visibility | 1),
              !o ||
                r === null ||
                s ||
                $l ||
                eu ||
                ((t = s || eu),
                (n = $l),
                (r = eu),
                ($l = o || $l),
                (eu = t),
                Mu(e, 2),
                ($l = n),
                (eu = r)),
              (!o && tu) || fu(e, o)),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null &&
                ((n = t.retryQueue),
                n !== null && ((t.retryQueue = null), Cu(e, n)))));
          break;
        case 19:
          (wu(t, e, n),
            Du(e),
            a & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Cu(e, t))));
          break;
        case 30:
          (a & 512 && (eu || r === null || Sl(r, r.return)),
            (a = Yt()),
            (o = ou),
            (s = (n & 335544064) === n),
            (c = e.memoizedProps),
            (ou = s && bi(c.default, c.update) !== `none`),
            wu(t, e, n),
            Du(e),
            s && r !== null && Jt && (e.flags |= 4),
            (ou = o),
            (Jt = a));
          break;
        case 21:
          break;
        case 7:
          (a & 512 && (eu || r === null || Sl(r, r.return)),
            r && r.stateNode !== null && (r.stateNode._fragmentFiber = e));
        default:
          (wu(t, e, n), Du(e));
      }
    }
    function Du(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null;) {
            if (Al(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          r = null;
          for (var a = e.return; a !== null;) {
            if (Dl(a)) {
              var o = a.stateNode;
              r === null ? (r = [o]) : r.push(o);
            }
            if (El(a)) break;
            a = a.return;
          }
          var s = r;
          if (n == null) throw Error(i(160));
          switch (n.tag) {
            case 27:
              var c = n.stateNode;
              Nl(e, jl(e), c, s);
              break;
            case 5:
              var l = n.stateNode;
              (n.flags & 32 && (pn(l, ``), (n.flags &= -33)),
                Nl(e, jl(e), l, s));
              break;
            case 3:
            case 4:
              var u = n.stateNode.containerInfo;
              Ml(e, jl(e), u, s);
              break;
            default:
              throw Error(i(161));
          }
        } catch (t) {
          pf(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function Ou(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null;) {
          var t = e;
          (Ou(t),
            t.tag === 5 &&
              t.flags & 1024 &&
              ((t = t.stateNode), (gh = !0), t.reset(), (gh = !1)),
            (e = e.sibling));
        }
    }
    function ku(e, t) {
      if (t.subtreeFlags & 9270)
        for (t = t.child; t !== null;) (Au(t, e), (t = t.sibling));
      else Ql(t, !1);
    }
    function Au(e, t) {
      var n = e.alternate;
      if (n === null) Wl(e, !1);
      else
        switch (e.tag) {
          case 3:
            if (((cu = au = !1), zl(), ku(t, e), !au && !su)) {
              if (((e = Rl), e !== null))
                for (var r = 0; r < e.length; r += 3) {
                  n = e[r];
                  var i = e[r + 1];
                  (Ep(n, e[r + 2]),
                    (n = n.ownerDocument.documentElement),
                    n !== null &&
                      n.animate(
                        { opacity: [0, 0], pointerEvents: [`none`, `none`] },
                        {
                          duration: 0,
                          fill: `forwards`,
                          pseudoElement: `::view-transition-group(` + i + `)`,
                        },
                      ));
                }
              ((e = t.containerInfo),
                (e =
                  e.nodeType === 9
                    ? e.documentElement
                    : e.ownerDocument.documentElement),
                e !== null &&
                  e.style.viewTransitionName === `` &&
                  ((e.style.viewTransitionName = `none`),
                  e.animate(
                    { opacity: [0, 0], pointerEvents: [`none`, `none`] },
                    {
                      duration: 0,
                      fill: `forwards`,
                      pseudoElement: `::view-transition-group(root)`,
                    },
                  ),
                  e.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: `forwards`,
                      pseudoElement: `::view-transition`,
                    },
                  )),
                (cu = !0));
            }
            Rl = null;
            break;
          case 5:
            ku(t, e);
            break;
          case 4:
            ((r = au), (au = !1), ku(t, e), au && (su = !0), (au = r));
            break;
          case 22:
            e.memoizedState === null &&
              (n.memoizedState === null ? ku(t, e) : Wl(e, !1));
            break;
          case 30:
            ((r = au), (i = zl()), (au = !1), ku(t, e), au && (e.flags |= 4));
            var a = e.memoizedProps,
              o = e.stateNode;
            ((t = vi(a, o)), (o = vi(n.memoizedProps, o)));
            var s = bi(a.default, a.update);
            (s === `none`
              ? (t = !1)
              : ((a = n.memoizedState),
                (n.memoizedState = null),
                (n = e.child),
                (Y = 0),
                (t = Zl(e, n, t, o, s, a, !0)),
                Y !== (a === null ? 0 : a.length) && (e.flags |= 32)),
              e.flags & 4 && t
                ? (Md(e, e.memoizedProps.onUpdate), (Rl = i))
                : i !== null && (i.push.apply(i, Rl), (Rl = i)),
              (au = e.flags & 32 ? !0 : r));
            break;
          default:
            ku(t, e);
        }
    }
    function ju(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null;) (du(e, t.alternate, t), (t = t.sibling));
    }
    function Mu(e, t) {
      for (e = e.child; e !== null;) {
        var n = e,
          r = t;
        switch (n.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (vl(4, n, n.return), Mu(n, r));
            break;
          case 1:
            Sl(n, n.return);
            var i = n.stateNode;
            (typeof i.componentWillUnmount == `function` && bl(n, n.return, i),
              Mu(n, r));
            break;
          case 27:
            r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
          case 5:
            (Sl(n, n.return), (n.tag !== 5 && n.tag !== 27) || Tl(n), Mu(n, r));
            break;
          case 6:
            Tl(n);
            break;
          case 26:
            (Sl(n, n.return),
              (i = n.stateNode),
              n.memoizedState !== null ||
                i === null ||
                eu ||
                i.parentNode.removeChild(i),
              Mu(n, r));
            break;
          case 22:
            n.memoizedState === null && Mu(n, r);
            break;
          case 30:
            (Sl(n, n.return), Mu(n, r));
            break;
          case 7:
            Sl(n, n.return);
          default:
            Mu(n, r);
        }
        e = e.sibling;
      }
    }
    function Nu(e, t, n) {
      for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
        var r = t.alternate,
          i = e,
          a = t,
          o = a.flags,
          s = !!(n & 1);
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            (Nu(i, a, n), _l(4, a));
            break;
          case 1:
            if (
              (Nu(i, a, n),
              (r = a),
              (i = r.stateNode),
              typeof i.componentDidMount == `function`)
            )
              try {
                i.componentDidMount();
              } catch (e) {
                pf(r, r.return, e);
              }
            if (((r = a), (i = r.updateQueue), i !== null)) {
              var c = r.stateNode;
              try {
                var l = i.shared.hiddenCallbacks;
                if (l !== null)
                  for (
                    i.shared.hiddenCallbacks = null, i = 0;
                    i < l.length;
                    i++
                  )
                    wo(l[i], c);
              } catch (e) {
                pf(r, r.return, e);
              }
            }
            (s && o & 64 && yl(a), xl(a, a.return));
            break;
          case 27:
            n & 2 && Pl(a);
          case 5:
            ((a.tag !== 5 && a.tag !== 27) || wl(a),
              Nu(i, a, n),
              s && r === null && o & 4 && Ol(a),
              xl(a, a.return));
            break;
          case 6:
            wl(a);
            break;
          case 26:
            ((c = a.stateNode),
              a.memoizedState !== null ||
                c === null ||
                $l ||
                Km(bm(c.ownerDocument), a.type, c),
              Nu(i, a, n),
              s && r === null && o & 4 && Ol(a),
              xl(a, a.return));
            break;
          case 12:
            Nu(i, a, n);
            break;
          case 31:
            (Nu(i, a, n), s && o & 4 && bu(i, a));
            break;
          case 13:
            (Nu(i, a, n), s && o & 4 && xu(i, a));
            break;
          case 22:
            (a.memoizedState === null && Nu(i, a, n), xl(a, a.return));
            break;
          case 30:
            (Nu(i, a, n), xl(a, a.return));
            break;
          case 7:
            xl(a, a.return);
          default:
            Nu(i, a, n);
        }
        t = t.sibling;
      }
    }
    function Pu(e, t) {
      var n = null;
      (e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++, n != null && Na(n)));
    }
    function Fu(e, t) {
      ((e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && Na(e)));
    }
    function Iu(e, t, n, r) {
      var i = (n & 335544064) === n;
      if (t.subtreeFlags & (i ? 10262 : 10256))
        for (t = t.child; t !== null;) (Lu(e, t, n, r), (t = t.sibling));
      else i && Xl(t);
    }
    function Lu(e, t, n, r) {
      var i = (n & 335544064) === n;
      i &&
        t.alternate === null &&
        t.return !== null &&
        t.return.alternate !== null &&
        Yl(t);
      var a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Iu(e, t, n, r), a & 2048 && _l(9, t));
          break;
        case 1:
          Iu(e, t, n, r);
          break;
        case 3:
          (Iu(e, t, n, r),
            i &&
              cu &&
              ((e = e.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === `HTML`
                    ? e.ownerDocument.body
                    : e),
              e.style.viewTransitionName === `root` &&
                (e.style.viewTransitionName = ``),
              (e = e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === `none` &&
                (e.style.viewTransitionName = ``)),
            a & 2048 &&
              ((a = null),
              t.alternate !== null && (a = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== a && (t.refCount++, a != null && Na(a))));
          break;
        case 12:
          if (a & 2048) {
            (Iu(e, t, n, r), (a = t.stateNode));
            try {
              var o = t.memoizedProps,
                s = o.id,
                c = o.onPostCommit;
              typeof c == `function` &&
                c(
                  s,
                  t.alternate === null ? `mount` : `update`,
                  a.passiveEffectDuration,
                  -0,
                );
            } catch (e) {
              pf(t, t.return, e);
            }
          } else Iu(e, t, n, r);
          break;
        case 31:
          Iu(e, t, n, r);
          break;
        case 13:
          Iu(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          ((o = t.stateNode),
            (s = t.alternate),
            t.memoizedState === null
              ? (i && s !== null && s.memoizedState !== null && Yl(t),
                o._visibility & 2
                  ? Iu(e, t, n, r)
                  : ((o._visibility |= 2),
                    Ru(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)))
              : (i && s !== null && s.memoizedState === null && Yl(s),
                o._visibility & 2 ? Iu(e, t, n, r) : zu(e, t)),
            a & 2048 && Pu(s, t));
          break;
        case 24:
          (Iu(e, t, n, r), a & 2048 && Fu(t.alternate, t));
          break;
        case 30:
          (i &&
            ((a = t.alternate),
            a !== null && (Hl(a.child, !0), Hl(t.child, !0))),
            Iu(e, t, n, r));
          break;
        default:
          Iu(e, t, n, r);
      }
    }
    function Ru(e, t, n, r, i) {
      for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
        var a = e,
          o = t,
          s = n,
          c = r,
          l = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            (Ru(a, o, s, c, i), _l(8, o));
            break;
          case 23:
            break;
          case 22:
            var u = o.stateNode;
            (o.memoizedState === null
              ? ((u._visibility |= 2), Ru(a, o, s, c, i))
              : u._visibility & 2
                ? Ru(a, o, s, c, i)
                : zu(a, o),
              i && l & 2048 && Pu(o.alternate, o));
            break;
          case 24:
            (Ru(a, o, s, c, i), i && l & 2048 && Fu(o.alternate, o));
            break;
          default:
            Ru(a, o, s, c, i);
        }
        t = t.sibling;
      }
    }
    function zu(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) {
          var n = e,
            r = t,
            i = r.flags;
          switch (r.tag) {
            case 22:
              (zu(n, r), i & 2048 && Pu(r.alternate, r));
              break;
            case 24:
              (zu(n, r), i & 2048 && Fu(r.alternate, r));
              break;
            default:
              zu(n, r);
          }
          t = t.sibling;
        }
    }
    var Bu = 8192;
    function Vu(e, t, n) {
      if (e.subtreeFlags & Bu)
        for (e = e.child; e !== null;) (Hu(e, t, n), (e = e.sibling));
    }
    function Hu(e, t, n) {
      switch (e.tag) {
        case 26:
          (Vu(e, t, n),
            e.flags & Bu &&
              (e.memoizedState === null
                ? ((e = e.stateNode), (t & 335544128) === t && Zm(n, e))
                : Qm(n, Tu, e.memoizedState, e.memoizedProps)));
          break;
        case 5:
          (Vu(e, t, n),
            e.flags & Bu &&
              ((e = e.stateNode), (t & 335544128) === t && Zm(n, e)));
          break;
        case 3:
        case 4:
          var r = Tu;
          ((Tu = bm(e.stateNode.containerInfo)), Vu(e, t, n), (Tu = r));
          break;
        case 22:
          e.memoizedState === null &&
            ((r = e.alternate),
            r !== null && r.memoizedState !== null
              ? ((r = Bu), (Bu = 16777216), Vu(e, t, n), (Bu = r))
              : Vu(e, t, n));
          break;
        case 30:
          if (
            (e.flags & Bu) !== 0 &&
            ((r = e.memoizedProps.name), r != null && r !== `auto`)
          ) {
            var i = e.stateNode;
            ((i.paired = null), Il === null && (Il = new Map()), Il.set(r, i));
          }
          Vu(e, t, n);
          break;
        default:
          Vu(e, t, n);
      }
    }
    function Uu(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do ((t = e.sibling), (e.sibling = null), (e = t));
        while (e !== null);
      }
    }
    function Wu(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((iu = r), qu(r, e));
          }
        Uu(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;) (Gu(e), (e = e.sibling));
    }
    function Gu(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Wu(e), e.flags & 2048 && vl(9, e, e.return));
          break;
        case 3:
          Wu(e);
          break;
        case 12:
          Wu(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Ku(e))
            : Wu(e);
          break;
        default:
          Wu(e);
      }
    }
    function Ku(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((iu = r), qu(r, e));
          }
        Uu(e);
      }
      for (e = e.child; e !== null;) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            (vl(8, t, t.return), Ku(t));
            break;
          case 22:
            ((n = t.stateNode),
              n._visibility & 2 && ((n._visibility &= -3), Ku(t)));
            break;
          default:
            Ku(t);
        }
        e = e.sibling;
      }
    }
    function qu(e, t) {
      for (; iu !== null;) {
        var n = iu;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            vl(8, n, t);
            break;
          case 23:
          case 22:
            if (
              n.memoizedState !== null &&
              n.memoizedState.cachePool !== null
            ) {
              var r = n.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            Na(n.memoizedState.cache);
        }
        if (((r = n.child), r !== null)) ((r.return = n), (iu = r));
        else
          a: for (n = e; iu !== null;) {
            r = iu;
            var i = r.sibling,
              a = r.return;
            if ((hu(r), r === n)) {
              iu = null;
              break a;
            }
            if (i !== null) {
              ((i.return = a), (iu = i));
              break a;
            }
            iu = a;
          }
      }
    }
    var Ju = {
        getCacheForType: function (e) {
          var t = Ta(ja),
            n = t.data.get(e);
          return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
        },
        cacheSignal: function () {
          return Ta(ja).controller.signal;
        },
      },
      Yu = typeof WeakMap == `function` ? WeakMap : Map,
      Xu = 0,
      Zu = null,
      X = null,
      Z = 0,
      Qu = 0,
      $u = null,
      ed = !1,
      td = !1,
      nd = !1,
      rd = 0,
      id = 0,
      ad = 0,
      od = 0,
      sd = 0,
      cd = 0,
      ld = 0,
      ud = null,
      dd = null,
      fd = !1,
      pd = 0,
      md = 0,
      hd = 1 / 0,
      gd = null,
      _d = null,
      vd = 0,
      yd = null,
      bd = null,
      xd = 0,
      Sd = 0,
      Cd = null,
      wd = null,
      Td = null,
      Ed = null,
      Dd = null,
      Od = 0,
      kd = null;
    function Ad() {
      return Xu & 2 && Z !== 0 ? Z & -Z : F.T === null ? xt() : Pf();
    }
    function jd() {
      if (cd === 0) {
        if (!(Z & 536870912) || B) {
          var e = at;
          ((at <<= 1), !(at & 3932160) && (at = 262144), (cd = e));
        } else cd = 536870912;
      }
      return ((e = jo.current), e !== null && (e.flags |= 32), cd);
    }
    function Md(e, t) {
      if (t != null) {
        var n = e.stateNode,
          r = n.ref;
        (r === null && (r = n.ref = Pp(vi(e.memoizedProps, n))),
          Ed === null && (Ed = []),
          Ed.push(t.bind(null, r)));
      }
    }
    function Nd(e, t, n) {
      (((e === Zu && (Qu === 2 || Qu === 9)) ||
        e.cancelPendingCommit !== null) &&
        (Bd(e, 0), Ld(e, Z, cd, !1)),
        mt(e, n),
        (Xu & 2 && e === Zu) ||
          (e === Zu && (!(Xu & 2) && (od |= n), id === 4 && Ld(e, Z, cd, !1)),
          Ef(e)));
    }
    function Pd(e, t, n) {
      if (Xu & 6) throw Error(i(327));
      var r = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || lt(e, t),
        a = r ? Jd(e, t) : Kd(e, t, !0),
        o = r;
      do {
        if (a === 0) {
          td && !r && Ld(e, t, 0, !1);
          break;
        }
        if (((n = e.current.alternate), o && !Id(n)))
          ((a = Kd(e, t, !1)), (o = !1));
        else {
          if (a === 2) {
            if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
            else
              ((s = e.pendingLanes & -536870913),
                (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s));
            if (s !== 0) {
              t = s;
              a: {
                var c = e;
                a = ud;
                var l = c.current.memoizedState.isDehydrated;
                if (
                  (l && (Bd(c, s).flags |= 256),
                  (s = Kd(c, s, !1)),
                  s !== 2 && s !== 6)
                ) {
                  if (nd && !l) {
                    ((c.errorRecoveryDisabledLanes |= o), (od |= o), (a = 4));
                    break a;
                  }
                  ((o = dd),
                    (dd = a),
                    o !== null &&
                      (dd === null ? (dd = o) : dd.push.apply(dd, o)));
                }
                a = s;
              }
              if (((o = !1), a !== 2)) continue;
            }
          }
          if (a === 1) {
            (Bd(e, 0), Ld(e, t, 0, !0));
            break;
          }
          a: {
            switch (((r = e), (o = a), o)) {
              case 0:
              case 1:
                throw Error(i(345));
              case 4:
                if ((t & 4194048) !== t && (t & 62914560) !== t) break;
              case 6:
                Ld(r, t, cd, !ed);
                break a;
              case 2:
                dd = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(i(329));
            }
            if ((t & 62914560) === t && ((a = pd + 300 - He()), 10 < a)) {
              if ((Ld(r, t, cd, !ed), ct(r, 0, !0) !== 0)) break a;
              ((xd = t),
                (r.timeoutHandle = gp(
                  Fd.bind(
                    null,
                    r,
                    n,
                    dd,
                    gd,
                    fd,
                    t,
                    cd,
                    od,
                    ld,
                    ed,
                    o,
                    `Throttled`,
                    -0,
                    0,
                  ),
                  a,
                )));
              break a;
            }
            Fd(r, n, dd, gd, fd, t, cd, od, ld, ed, o, null, -0, 0);
          }
          break;
        }
      } while (1);
      Ef(e);
    }
    function Fd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
      e.timeoutHandle = -1;
      var m = t.subtreeFlags,
        h = (a & 335544064) === a;
      ((d = null),
        (h || m & 8192 || (m & 16785408) == 16785408) &&
        ((d = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: xn,
        }),
        (Il = null),
        Hu(t, a, d),
        h &&
          ((m = d),
          (h = e.containerInfo),
          (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition),
          h != null &&
            (m.count++,
            (m.waitingForViewTransition = !0),
            (m = nh.bind(m)),
            h.finished.then(m, m))),
        (m =
          (a & 62914560) === a
            ? pd - He()
            : (a & 4194048) === a
              ? md - He()
              : 0),
        (m = eh(d, m)),
        m !== null)
          ? ((xd = a),
            (e.cancelPendingCommit = m(
              tf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p),
            )),
            Ld(e, a, o, !l))
          : tf(e, t, a, n, r, i, o, s, c, l, u, d));
    }
    function Id(e) {
      for (var t = e; ;) {
        var n = t.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          t.flags & 16384 &&
          ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var r = 0; r < n.length; r++) {
            var i = n[r],
              a = i.getSnapshot;
            i = i.value;
            try {
              if (!Ur(a(), i)) return !1;
            } catch {
              return !1;
            }
          }
        if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
          ((n.return = t), (t = n));
        else {
          if (t === e) break;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function Ld(e, t, n, r) {
      ((t = ut(e, t)),
        (t &= ~sd),
        (t &= ~od),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes));
      for (var i = t; 0 < i;) {
        var a = 31 - et(i),
          o = 1 << a;
        ((r[a] = -1), (i &= ~o));
      }
      n !== 0 && gt(e, n, t);
    }
    function Rd() {
      return Xu & 6 ? !0 : (Df(0, !1), !1);
    }
    function zd() {
      if (X !== null) {
        if (Qu === 0) var e = X.return;
        else ((e = X), (_a = ga = null), G(e), (ao = null), (oo = 0), (e = X));
        for (; e !== null;) (gl(e.alternate, e), (e = e.return));
        X = null;
      }
    }
    function Bd(e, t) {
      var n = e.timeoutHandle;
      return (
        n !== -1 && ((e.timeoutHandle = -1), _p(n)),
        (n = e.cancelPendingCommit),
        n !== null && ((e.cancelPendingCommit = null), n()),
        (xd = 0),
        zd(),
        (Zu = e),
        (X = n = Fi(e.current, null)),
        (Z = t),
        (Qu = 0),
        ($u = null),
        (ed = !1),
        (td = lt(e, t)),
        (nd = !1),
        (ld = cd = sd = od = ad = id = 0),
        (dd = ud = null),
        (fd = !1),
        (rd = ut(e, t)),
        Ti(),
        n
      );
    }
    function Vd(e, t) {
      ((V = null),
        (F.H = uc),
        t === Ya || t === Za
          ? ((t = ro()), (Qu = 3))
          : t === Xa
            ? ((t = ro()), (Qu = 4))
            : (Qu =
                t === Oc
                  ? 8
                  : typeof t == `object` && t && typeof t.then == `function`
                    ? 6
                    : 1),
        ($u = t),
        X === null && ((id = 1), Sc(e, Ui(t, e.current))));
    }
    function Hd() {
      var e = jo.current;
      return e === null
        ? !0
        : (Z & 4194048) === Z
          ? Mo === null
          : (Z & 62914560) === Z || Z & 536870912
            ? e === Mo
            : !1;
    }
    function Ud() {
      var e = F.H;
      return ((F.H = uc), e === null ? uc : e);
    }
    function Wd() {
      var e = F.A;
      return ((F.A = Ju), e);
    }
    function Gd() {
      ((id = 4),
        ed || ((Z & 4194048) !== Z && jo.current !== null) || (td = !0),
        (!(ad & 134217727) && !(od & 134217727)) ||
          Zu === null ||
          Ld(Zu, Z, cd, !1));
    }
    function Kd(e, t, n) {
      var r = Xu;
      Xu |= 2;
      var i = Ud(),
        a = Wd();
      ((Zu !== e || Z !== t) && ((gd = null), Bd(e, t)), (t = !1));
      var o = id;
      a: do
        try {
          if (Qu !== 0 && X !== null) {
            var s = X,
              c = $u;
            switch (Qu) {
              case 8:
                (zd(), (o = 6));
                break a;
              case 3:
              case 2:
              case 9:
              case 6:
                jo.current === null && (t = !0);
                var l = Qu;
                if (((Qu = 0), ($u = null), Qd(e, s, c, l), n && td)) {
                  o = 0;
                  break a;
                }
                break;
              default:
                ((l = Qu), (Qu = 0), ($u = null), Qd(e, s, c, l));
            }
          }
          (qd(), (o = id));
          break;
        } catch (t) {
          Vd(e, t);
        }
      while (1);
      return (
        t && e.shellSuspendCounter++,
        (_a = ga = null),
        (Xu = r),
        (F.H = i),
        (F.A = a),
        X === null && ((Zu = null), (Z = 0), Ti()),
        o
      );
    }
    function qd() {
      for (; X !== null;) Xd(X);
    }
    function Jd(e, t) {
      var n = Xu;
      Xu |= 2;
      var r = Ud(),
        a = Wd();
      Zu !== e || Z !== t
        ? ((gd = null), (hd = He() + 500), Bd(e, t))
        : (td = lt(e, t));
      a: do
        try {
          if (Qu !== 0 && X !== null) {
            t = X;
            var o = $u;
            b: switch (Qu) {
              case 1:
                ((Qu = 0), ($u = null), Qd(e, t, o, 1));
                break;
              case 2:
              case 9:
                if ($a(o)) {
                  ((Qu = 0), ($u = null), Zd(t));
                  break;
                }
                ((t = function () {
                  ((Qu !== 2 && Qu !== 9) || Zu !== e || (Qu = 7), Ef(e));
                }),
                  o.then(t, t));
                break a;
              case 3:
                Qu = 7;
                break a;
              case 4:
                Qu = 5;
                break a;
              case 7:
                $a(o)
                  ? ((Qu = 0), ($u = null), Zd(t))
                  : ((Qu = 0), ($u = null), Qd(e, t, o, 7));
                break;
              case 5:
                var s = null;
                switch (X.tag) {
                  case 26:
                    s = X.memoizedState;
                  case 5:
                  case 27:
                    var c = X;
                    if (s ? Ym(s) : c.stateNode.complete) {
                      ((Qu = 0), ($u = null));
                      var l = c.sibling;
                      if (l !== null) X = l;
                      else {
                        var u = c.return;
                        u === null ? (X = null) : ((X = u), $d(u));
                      }
                      break b;
                    }
                }
                ((Qu = 0), ($u = null), Qd(e, t, o, 5));
                break;
              case 6:
                ((Qu = 0), ($u = null), Qd(e, t, o, 6));
                break;
              case 8:
                (zd(), (id = 6));
                break a;
              default:
                throw Error(i(462));
            }
          }
          Yd();
          break;
        } catch (t) {
          Vd(e, t);
        }
      while (1);
      return (
        (_a = ga = null),
        (F.H = r),
        (F.A = a),
        (Xu = n),
        X === null ? ((Zu = null), (Z = 0), Ti(), id) : 0
      );
    }
    function Yd() {
      for (; X !== null && !Be();) Xd(X);
    }
    function Xd(e) {
      var t = sl(e.alternate, e, rd);
      ((e.memoizedProps = e.pendingProps), t === null ? $d(e) : (X = t));
    }
    function Zd(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = Hc(n, t, t.pendingProps, t.type, void 0, Z);
          break;
        case 11:
          t = Hc(n, t, t.pendingProps, t.type.render, t.ref, Z);
          break;
        case 5:
          G(t);
          var r = t;
          r === ia &&
            (B
              ? (ua(r), r.tag === 5 && r.stateNode != null && (z = r.stateNode))
              : (ua(r), (B = !0)));
        default:
          (gl(n, t), (t = X = Ii(t, rd)), (t = sl(n, t, rd)));
      }
      ((e.memoizedProps = e.pendingProps), t === null ? $d(e) : (X = t));
    }
    function Qd(e, t, n, r) {
      ((_a = ga = null), G(t), (ao = null), (oo = 0));
      var i = t.return;
      try {
        if (Dc(e, i, t, n, Z)) {
          ((id = 1), Sc(e, Ui(n, e.current)), (X = null));
          return;
        }
      } catch (t) {
        if (i !== null) throw ((X = i), t);
        ((id = 1), Sc(e, Ui(n, e.current)), (X = null));
        return;
      }
      t.flags & 32768
        ? (B || r === 1
            ? (e = !0)
            : td || Z & 536870912
              ? (e = !1)
              : ((ed = e = !0),
                (r === 2 || r === 9 || r === 3 || r === 6) &&
                  ((r = jo.current),
                  r !== null && r.tag === 13 && (r.flags |= 16384))),
          ef(t, e))
        : $d(t);
    }
    function $d(e) {
      var t = e;
      do {
        if (t.flags & 32768) {
          ef(t, ed);
          return;
        }
        e = t.return;
        var n = ml(t.alternate, t, rd);
        if (n !== null) {
          X = n;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          X = t;
          return;
        }
        X = t = e;
      } while (t !== null);
      id === 0 && (id = 5);
    }
    function ef(e, t) {
      do {
        var n = hl(e.alternate, e);
        if (n !== null) {
          ((n.flags &= 32767), (X = n));
          return;
        }
        if (
          ((n = e.return),
          n !== null &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          X = e;
          return;
        }
        X = e = n;
      } while (e !== null);
      ((id = 6), (X = null));
    }
    function tf(e, t, n, r, a, o, s, c, l, u, d, f) {
      e.cancelPendingCommit = null;
      do uf();
      while (vd !== 0);
      if (Xu & 6) throw Error(i(327));
      if (t !== null) {
        if (t === e.current) throw Error(i(177));
        (e === Zu && ((X = Zu = null), (Z = 0)),
          (bd = t),
          (yd = e),
          (xd = n),
          (Cd = a),
          (wd = r),
          nf(e, t, n, s, c, l, f));
      }
    }
    function nf(e, t, n, r, i, a, o) {
      var s = t.lanes | t.childLanes;
      if (
        ((Sd = s),
        (s |= wi),
        ht(e, n, s, r, i, a),
        (Ed = null),
        (n & 335544064) === n
          ? ((Dd = Ia(e)), (r = 10262))
          : ((Dd = null), (r = 10256)),
        (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            yf(Ke, function () {
              return (df(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (Fl = !1),
        (r = !!(t.flags & 13878)),
        t.subtreeFlags & 13878 || r)
      ) {
        ((r = F.T), (F.T = null), (i = I.p), (I.p = 2), (a = Xu), (Xu |= 4));
        try {
          lu(e, t, n);
        } finally {
          ((Xu = a), (I.p = i), (F.T = r));
        }
      }
      ((vd = 1),
        Fl
          ? (Td = Mp(
              o,
              e.containerInfo,
              Dd,
              of,
              sf,
              af,
              cf,
              df,
              rf,
              null,
              null,
            ))
          : (of(), sf(), cf()));
    }
    function rf(e) {
      if (vd !== 0) {
        var t = yd.onRecoverableError;
        t(e, { componentStack: null });
      }
    }
    function af() {
      vd === 3 && ((vd = 0), Au(bd, yd), (vd = 4));
    }
    function of() {
      if (vd === 1) {
        vd = 0;
        var e = yd,
          t = bd,
          n = xd,
          r = !!(t.flags & 13878);
        if (t.subtreeFlags & 13878 || r) {
          ((r = F.T), (F.T = null));
          var i = I.p;
          I.p = 2;
          var a = Xu;
          Xu |= 4;
          try {
            ((ou = su = !1), Eu(t, e, n), (n = cp));
            var o = Yr(e.containerInfo),
              s = n.focusedElem,
              c = n.selectionRange;
            if (
              o !== s &&
              s &&
              s.ownerDocument &&
              Jr(s.ownerDocument.documentElement, s)
            ) {
              if (c !== null && Xr(s)) {
                var l = c.start,
                  u = c.end;
                if ((u === void 0 && (u = l), `selectionStart` in s))
                  ((s.selectionStart = l),
                    (s.selectionEnd = Math.min(u, s.value.length)));
                else {
                  var d = s.ownerDocument || document,
                    f = (d && d.defaultView) || window;
                  if (f.getSelection) {
                    var p = f.getSelection(),
                      m = s.textContent.length,
                      h = Math.min(c.start, m),
                      g = c.end === void 0 ? h : Math.min(c.end, m);
                    !p.extend && h > g && ((o = g), (g = h), (h = o));
                    var _ = qr(s, h),
                      v = qr(s, g);
                    if (
                      _ &&
                      v &&
                      (p.rangeCount !== 1 ||
                        p.anchorNode !== _.node ||
                        p.anchorOffset !== _.offset ||
                        p.focusNode !== v.node ||
                        p.focusOffset !== v.offset)
                    ) {
                      var y = d.createRange();
                      (y.setStart(_.node, _.offset),
                        p.removeAllRanges(),
                        h > g
                          ? (p.addRange(y), p.extend(v.node, v.offset))
                          : (y.setEnd(v.node, v.offset), p.addRange(y)));
                    }
                  }
                }
              }
              for (d = [], p = s; (p = p.parentNode);)
                p.nodeType === 1 &&
                  d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for (
                typeof s.focus == `function` && s.focus(), s = 0;
                s < d.length;
                s++
              ) {
                var b = d[s];
                ((b.element.scrollLeft = b.left),
                  (b.element.scrollTop = b.top));
              }
            }
            ((gh = !!sp), (cp = sp = null));
          } finally {
            ((Xu = a), (I.p = i), (F.T = r));
          }
        }
        ((e.current = t), (vd = 2));
      }
    }
    function sf() {
      if (vd === 2) {
        vd = 0;
        var e = yd,
          t = bd,
          n = !!(t.flags & 8772);
        if (t.subtreeFlags & 8772 || n) {
          ((n = F.T), (F.T = null));
          var r = I.p;
          I.p = 2;
          var i = Xu;
          Xu |= 4;
          try {
            du(e, t.alternate, t);
          } finally {
            ((Xu = i), (I.p = r), (F.T = n));
          }
        }
        vd = 3;
      }
    }
    function cf() {
      if (vd === 4 || vd === 3) {
        vd = 0;
        var e = Td;
        ((Td = null), Ve());
        var t = yd,
          n = bd,
          r = xd,
          i = wd,
          a = (r & 335544064) === r ? 10262 : 10256;
        if (
          ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0
            ? (vd = 5)
            : ((vd = 0), (bd = yd = null), lf(t, t.pendingLanes)),
          (a = t.pendingLanes),
          a === 0 && (_d = null),
          bt(r),
          (n = n.stateNode),
          Qe && typeof Qe.onCommitFiberRoot == `function`)
        )
          try {
            Qe.onCommitFiberRoot(Ze, n, void 0, (n.current.flags & 128) == 128);
          } catch {}
        if (i !== null) {
          ((n = F.T), (a = I.p), (I.p = 2), (F.T = null));
          try {
            for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
              var c = i[s];
              o(c.value, { componentStack: c.stack });
            }
          } finally {
            ((F.T = n), (I.p = a));
          }
        }
        if (
          ((i = Ed),
          (o = Dd),
          (Dd = null),
          i !== null && ((Ed = null), o === null && (o = []), e !== null))
        )
          for (c = 0; c < i.length; c++)
            ((n = (0, i[c])(o)), n !== void 0 && e.finished.finally(n));
        (xd & 3 && uf(),
          Ef(t),
          (a = t.pendingLanes),
          r & 261930 && a & 42
            ? t === kd
              ? Od++
              : ((Od = 0), (kd = t))
            : ((Od = 0), (kd = null)),
          Df(0, !1));
      }
    }
    function lf(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), Na(t)));
    }
    function uf() {
      return (
        Td !== null && (Td.skipTransition(), (Td = null)),
        of(),
        sf(),
        cf(),
        df()
      );
    }
    function df() {
      if (vd !== 5) return !1;
      var e = yd,
        t = Sd;
      Sd = 0;
      var n = bt(xd),
        r = F.T,
        a = I.p;
      try {
        ((I.p = 32 > n ? 32 : n), (F.T = null), (n = Cd), (Cd = null));
        var o = yd,
          s = xd;
        if (((vd = 0), (bd = yd = null), (xd = 0), Xu & 6)) throw Error(i(331));
        var c = Xu;
        if (
          ((Xu |= 4),
          Gu(o.current),
          Lu(o, o.current, s, n),
          (Xu = c),
          Df(0, !1),
          Qe && typeof Qe.onPostCommitFiberRoot == `function`)
        )
          try {
            Qe.onPostCommitFiberRoot(Ze, o);
          } catch {}
        return !0;
      } finally {
        ((I.p = a), (F.T = r), lf(e, t));
      }
    }
    function ff(e, t, n) {
      ((t = Ui(n, t)),
        (t = wc(e.stateNode, t, 2)),
        (e = vo(e, t, 2)),
        e !== null && (mt(e, 2), Ef(e)));
    }
    function pf(e, t, n) {
      if (e.tag === 3) ff(e, e, n);
      else
        for (; t !== null;) {
          if (t.tag === 3) {
            ff(t, e, n);
            break;
          }
          if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == `function` ||
              (typeof r.componentDidCatch == `function` &&
                (_d === null || !_d.has(r)))
            ) {
              ((e = Ui(n, e)),
                (n = Tc(2)),
                (r = vo(t, n, 2)),
                r !== null && (Ec(n, r, t, e), mt(r, 2), Ef(r)));
              break;
            }
          }
          t = t.return;
        }
    }
    function mf(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new Yu();
        var i = new Set();
        r.set(t, i);
      } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
      i.has(n) ||
        ((nd = !0), i.add(n), (e = hf.bind(null, e, t, n)), t.then(e, e));
    }
    function hf(e, t, n) {
      var r = e.pingCache;
      (r !== null && r.delete(t),
        (e.pingedLanes |= e.suspendedLanes & n),
        (e.warmLanes &= ~n),
        Zu === e &&
          (Z & n) === n &&
          (id === 4 || (id === 3 && (Z & 62914560) === Z && 300 > He() - pd)
            ? Xu & 2
              ? (sd |= n)
              : Bd(e, 0)
            : (sd |= n),
          ld === Z && (ld = 0)),
        Ef(e));
    }
    function gf(e, t) {
      (t === 0 && (t = ft()), (e = Oi(e, t)), e !== null && (mt(e, t), Ef(e)));
    }
    function _f(e) {
      var t = e.memoizedState,
        n = 0;
      (t !== null && (n = t.retryLane), gf(e, n));
    }
    function vf(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            a = e.memoizedState;
          a !== null && (n = a.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(i(314));
      }
      (r !== null && r.delete(t), gf(e, n));
    }
    function yf(e, t) {
      return Re(e, t);
    }
    var bf = null,
      xf = null,
      Sf = !1,
      Cf = !1,
      wf = !1,
      Tf = 0;
    function Ef(e) {
      (e !== xf &&
        e.next === null &&
        (xf === null ? (bf = xf = e) : (xf = xf.next = e)),
        (Cf = !0),
        Sf || ((Sf = !0), Nf()));
    }
    function Df(e, t) {
      if (!wf && Cf) {
        wf = !0;
        do
          for (var n = !1, r = bf; r !== null;) {
            if (!t) {
              if (e !== 0) {
                var i = r.pendingLanes;
                if (i === 0) var a = 0;
                else {
                  var o = r.suspendedLanes,
                    s = r.pingedLanes;
                  ((a = (1 << (31 - et(42 | e) + 1)) - 1),
                    (a &= i & ~(o & ~s)),
                    (a = a & 201326741 ? (a & 201326741) | 1 : a ? a | 2 : 0));
                }
                a !== 0 && ((n = !0), Mf(r, a));
              } else
                ((a = Z),
                  (a = ct(
                    r,
                    r === Zu ? a : 0,
                    r.cancelPendingCommit !== null || r.timeoutHandle !== -1,
                  )),
                  !(a & 3) || lt(r, a) || ((n = !0), Mf(r, a)));
            }
            r = r.next;
          }
        while (n);
        wf = !1;
      }
    }
    function Of() {
      kf();
    }
    function kf() {
      Cf = Sf = !1;
      var e = 0;
      Tf !== 0 && hp() && (e = Tf);
      for (var t = He(), n = null, r = bf; r !== null;) {
        var i = r.next,
          a = Af(r, t);
        (a === 0
          ? ((r.next = null),
            n === null ? (bf = i) : (n.next = i),
            i === null && (xf = n))
          : ((n = r), (e !== 0 || a & 3) && (Cf = !0)),
          (r = i));
      }
      ((vd !== 0 && vd !== 5) || Df(e, !1), Tf !== 0 && (Tf = 0));
    }
    function Af(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          a = e.pendingLanes & -62914561;
        0 < a;
      ) {
        var o = 31 - et(a),
          s = 1 << o,
          c = i[o];
        (c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = dt(s, t))
          : c <= t && (e.expiredLanes |= s),
          (a &= ~s));
      }
      if (
        ((t = Zu),
        (n = Z),
        (n = ct(
          e,
          e === t ? n : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        (r = e.callbackNode),
        n === 0 ||
          (e === t && (Qu === 2 || Qu === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          r !== null && r !== null && ze(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(n & 3) || lt(e, n)) {
        if (((t = n & -n), t === e.callbackPriority)) return t;
        switch ((r !== null && ze(r), bt(n))) {
          case 2:
          case 8:
            n = Ge;
            break;
          case 32:
            n = Ke;
            break;
          case 268435456:
            n = Je;
            break;
          default:
            n = Ke;
        }
        return (
          (r = jf.bind(null, e)),
          (n = Re(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        r !== null && r !== null && ze(r),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function jf(e, t) {
      if (vd !== 0 && vd !== 5)
        return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var n = e.callbackNode;
      if (uf() && e.callbackNode !== n) return null;
      var r = Z;
      return (
        (r = ct(
          e,
          e === Zu ? r : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        r === 0
          ? null
          : (Pd(e, r, t),
            Af(e, He()),
            e.callbackNode != null && e.callbackNode === n
              ? jf.bind(null, e)
              : null)
      );
    }
    function Mf(e, t) {
      if (uf()) return null;
      Pd(e, t, !0);
    }
    function Nf() {
      bp(function () {
        Xu & 6 ? Re(We, Of) : kf();
      });
    }
    function Pf() {
      if (Tf === 0) {
        var e = za;
        (e === 0 && ((e = it), (it <<= 1), !(it & 261888) && (it = 256)),
          (Tf = e));
      }
      return Tf;
    }
    function Ff(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean`
        ? null
        : typeof e == `function`
          ? e
          : bn(e);
    }
    function If(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = Ff((i[Tt] || null).action),
          o = r.submitter;
        o &&
          ((t = (t = o[Tt] || null)
            ? Ff(t.formAction)
            : o.getAttribute(`formAction`)),
          t !== null && ((a = t), (o = null)));
        var s = new Hn(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (r.defaultPrevented) {
                  if (Tf !== 0) {
                    var e = new FormData(i, o);
                    Xs(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      null,
                      e,
                    );
                  }
                } else
                  typeof a == `function` &&
                    (s.preventDefault(),
                    (e = new FormData(i, o)),
                    Xs(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      a,
                      e,
                    ));
              },
              currentTarget: i,
            },
          ],
        });
      }
    }
    for (var Lf = 0; Lf < hi.length; Lf++) {
      var Rf = hi[Lf];
      gi(Rf.toLowerCase(), `on` + (Rf[0].toUpperCase() + Rf.slice(1)));
    }
    (gi(si, `onAnimationEnd`),
      gi(ci, `onAnimationIteration`),
      gi(li, `onAnimationStart`),
      gi(`dblclick`, `onDoubleClick`),
      gi(`focusin`, `onFocus`),
      gi(`focusout`, `onBlur`),
      gi(ui, `onTransitionRun`),
      gi(di, `onTransitionStart`),
      gi(fi, `onTransitionCancel`),
      gi(pi, `onTransitionEnd`),
      Ut(`onMouseEnter`, [`mouseout`, `mouseover`]),
      Ut(`onMouseLeave`, [`mouseout`, `mouseover`]),
      Ut(`onPointerEnter`, [`pointerout`, `pointerover`]),
      Ut(`onPointerLeave`, [`pointerout`, `pointerover`]),
      Ht(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(
          ` `,
        ),
      ),
      Ht(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `,
        ),
      ),
      Ht(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      Ht(
        `onCompositionEnd`,
        `compositionend focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Ht(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Ht(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(
          ` `,
        ),
      ));
    var zf =
        `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
          ` `,
        ),
      Bf = new Set(
        `beforetoggle cancel close invalid load scroll scrollend toggle`
          .split(` `)
          .concat(zf),
      );
    function Vf(e, t) {
      t = !!(t & 4);
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        a: {
          var a = void 0;
          if (t)
            for (var o = r.length - 1; 0 <= o; o--) {
              var s = r[o],
                c = s.instance,
                l = s.currentTarget;
              if (((s = s.listener), c !== a && i.isPropagationStopped()))
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                xi(e);
              }
              ((i.currentTarget = null), (a = c));
            }
          else
            for (o = 0; o < r.length; o++) {
              if (
                ((s = r[o]),
                (c = s.instance),
                (l = s.currentTarget),
                (s = s.listener),
                c !== a && i.isPropagationStopped())
              )
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                xi(e);
              }
              ((i.currentTarget = null), (a = c));
            }
        }
      }
    }
    function Q(e, t) {
      var n = t[Dt];
      n === void 0 && (n = t[Dt] = new Set());
      var r = e + `__bubble`;
      n.has(r) || (Gf(t, e, 2, !1), n.add(r));
    }
    function Hf(e, t, n) {
      var r = 0;
      (t && (r |= 4), Gf(n, e, r, t));
    }
    var Uf = `_reactListening` + Math.random().toString(36).slice(2);
    function Wf(e) {
      if (!e[Uf]) {
        ((e[Uf] = !0),
          Bt.forEach(function (t) {
            t !== `selectionchange` &&
              (Bf.has(t) || Hf(t, !1, e), Hf(t, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Uf] || ((t[Uf] = !0), Hf(`selectionchange`, !1, t));
      }
    }
    function Gf(e, t, n, r) {
      switch (Ch(t)) {
        case 2:
          var i = _h;
          break;
        case 8:
          i = vh;
          break;
        default:
          i = yh;
      }
      ((n = i.bind(null, t, n, e)),
        (i = void 0),
        !jn ||
          (t !== `touchstart` && t !== `touchmove` && t !== `wheel`) ||
          (i = !0),
        r
          ? i === void 0
            ? e.addEventListener(t, n, !0)
            : e.addEventListener(t, n, { capture: !0, passive: i })
          : i === void 0
            ? e.addEventListener(t, n, !1)
            : e.addEventListener(t, n, { passive: i }));
    }
    function Kf(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null)
        a: for (;;) {
          if (r === null) return;
          var s = r.tag;
          if (s === 3 || s === 4) {
            var c = r.stateNode.containerInfo;
            if (c === i) break;
            if (s === 4)
              for (s = r.return; s !== null;) {
                var l = s.tag;
                if ((l === 3 || l === 4) && s.stateNode.containerInfo === i)
                  return;
                s = s.return;
              }
            for (; c !== null;) {
              if (((s = Pt(c)), s === null)) return;
              if (((l = s.tag), l === 5 || l === 6 || l === 26 || l === 27)) {
                r = a = s;
                continue a;
              }
              c = c.parentNode;
            }
          }
          r = r.return;
        }
      On(function () {
        var r = a,
          i = Cn(n),
          s = [];
        a: {
          var c = mi.get(e);
          if (c !== void 0) {
            var l = Hn,
              u = e;
            switch (e) {
              case `keypress`:
                if (Ln(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                l = or;
                break;
              case `focusin`:
                ((u = `focus`), (l = Zn));
                break;
              case `focusout`:
                ((u = `blur`), (l = Zn));
                break;
              case `beforeblur`:
              case `afterblur`:
                l = Zn;
                break;
              case `click`:
                if (n.button === 2) break a;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                l = Yn;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                l = Xn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                l = lr;
                break;
              case si:
              case ci:
              case li:
                l = Qn;
                break;
              case pi:
                l = ur;
                break;
              case `scroll`:
              case `scrollend`:
                l = Wn;
                break;
              case `wheel`:
                l = dr;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                l = $n;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                l = sr;
                break;
              case `submit`:
                l = cr;
                break;
              case `toggle`:
              case `beforetoggle`:
                l = fr;
            }
            var d = !!(t & 4),
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? (c === null ? null : c + `Capture`) : c;
            d = [];
            for (var m = r, h; m !== null;) {
              var g = m;
              if (
                ((h = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  h === null ||
                  p === null ||
                  ((g = kn(m, p)), g != null && d.push(qf(m, g, h))),
                f)
              )
                break;
              m = m.return;
            }
            0 < d.length &&
              ((c = new l(c, u, null, n, i)),
              s.push({ event: c, listeners: d }));
          }
        }
        if (!(t & 7)) {
          a: {
            if (
              ((l = e === `mouseover` || e === `pointerover`),
              (c = e === `mouseout` || e === `pointerout`),
              l &&
                n !== Sn &&
                (u = n.relatedTarget || n.fromElement) &&
                (Pt(u) || u[Et]))
            )
              break a;
            (c || l) &&
              ((u =
                i.window === i
                  ? i
                  : (l = i.ownerDocument)
                    ? l.defaultView || l.parentWindow
                    : window),
              c
                ? ((l = n.relatedTarget || n.toElement),
                  (c = r),
                  (l = l ? Pt(l) : null),
                  l !== null &&
                    ((f = o(l)),
                    (d = l.tag),
                    l !== f || (d !== 5 && d !== 27 && d !== 6)) &&
                    (l = null))
                : ((c = null), (l = r)),
              c !== l &&
                ((d = Yn),
                (g = `onMouseLeave`),
                (p = `onMouseEnter`),
                (m = `mouse`),
                (e === `pointerout` || e === `pointerover`) &&
                  ((d = sr),
                  (g = `onPointerLeave`),
                  (p = `onPointerEnter`),
                  (m = `pointer`)),
                (f = c == null ? u : It(c)),
                (h = l == null ? u : It(l)),
                (u = new d(g, m + `leave`, c, n, i)),
                (u.target = f),
                (u.relatedTarget = h),
                (g = null),
                Pt(i) === r &&
                  ((d = new d(p, m + `enter`, l, n, i)),
                  (d.target = h),
                  (d.relatedTarget = f),
                  (g = d)),
                (f = g),
                (d = c && l ? E(c, l, Yf) : null),
                c !== null && Xf(s, u, c, d, !1),
                l !== null && f !== null && Xf(s, f, l, d, !0)));
          }
          a: {
            if (
              ((c = r ? It(r) : window),
              (l = c.nodeName && c.nodeName.toLowerCase()),
              l === `select` || (l === `input` && c.type === `file`))
            )
              var _ = Mr;
            else if (Er(c)) {
              if (Nr) _ = Vr;
              else {
                _ = zr;
                var v = Rr;
              }
            } else
              ((l = c.nodeName),
                !l ||
                l.toLowerCase() !== `input` ||
                (c.type !== `checkbox` && c.type !== `radio`)
                  ? r && _n(r.elementType) && (_ = Mr)
                  : (_ = Br));
            if ((_ &&= _(e, r))) {
              Dr(s, _, n, i);
              break a;
            }
            v && v(e, c, r);
          }
          switch (((v = r ? It(r) : window), e)) {
            case `focusin`:
              (Er(v) || v.contentEditable === `true`) &&
                ((Qr = v), ($r = r), (ei = null));
              break;
            case `focusout`:
              ei = $r = Qr = null;
              break;
            case `mousedown`:
              ti = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              ((ti = !1), ni(s, n, i));
              break;
            case `selectionchange`:
              if (Zr) break;
            case `keydown`:
            case `keyup`:
              ni(s, n, i);
          }
          var y;
          if (mr)
            b: {
              switch (e) {
                case `compositionstart`:
                  var b = `onCompositionStart`;
                  break b;
                case `compositionend`:
                  b = `onCompositionEnd`;
                  break b;
                case `compositionupdate`:
                  b = `onCompositionUpdate`;
                  break b;
              }
              b = void 0;
            }
          else
            Sr
              ? br(e, n) && (b = `onCompositionEnd`)
              : e === `keydown` &&
                n.keyCode === 229 &&
                (b = `onCompositionStart`);
          (b &&
            (_r &&
              n.locale !== `ko` &&
              (Sr || b !== `onCompositionStart`
                ? b === `onCompositionEnd` && Sr && (y = In())
                : ((Nn = i),
                  (Pn = `value` in Nn ? Nn.value : Nn.textContent),
                  (Sr = !0))),
            (v = Jf(r, b)),
            0 < v.length &&
              ((b = new er(b, e, null, n, i)),
              s.push({ event: b, listeners: v }),
              y ? (b.data = y) : ((y = xr(n)), y !== null && (b.data = y)))),
            (y = gr ? Cr(e, n) : wr(e, n)) &&
              ((b = Jf(r, `onBeforeInput`)),
              0 < b.length &&
                ((v = new er(`onBeforeInput`, `beforeinput`, null, n, i)),
                s.push({ event: v, listeners: b }),
                (v.data = y))),
            If(s, e, r, n, i));
        }
        Vf(s, t);
      });
    }
    function qf(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function Jf(e, t) {
      for (var n = t + `Capture`, r = []; e !== null;) {
        var i = e,
          a = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            a === null ||
            ((i = kn(e, n)),
            i != null && r.unshift(qf(e, i, a)),
            (i = kn(e, t)),
            i != null && r.push(qf(e, i, a))),
          e.tag === 3)
        )
          return r;
        e = e.return;
      }
      return [];
    }
    function Yf(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Xf(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r;) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (((s = s.tag), c !== null && c === r)) break;
        ((s !== 5 && s !== 26 && s !== 27) ||
          l === null ||
          ((c = l),
          i
            ? ((l = kn(n, a)), l != null && o.unshift(qf(n, l, c)))
            : i || ((l = kn(n, a)), l != null && o.push(qf(n, l, c)))),
          (n = n.return));
      }
      o.length !== 0 && e.push({ event: t, listeners: o });
    }
    var Zf = /\r\n?/g,
      Qf = /\u0000|\uFFFD/g;
    function $f(e) {
      return (typeof e == `string` ? e : `` + e)
        .replace(
          Zf,
          `
`,
        )
        .replace(Qf, ``);
    }
    function ep(e, t) {
      return ((t = $f(t)), $f(e) === t);
    }
    function $(e, t, n, r, a, o) {
      switch (n) {
        case `children`:
          if (typeof r == `string`)
            t === `body` || (t === `textarea` && r === ``) || pn(e, r);
          else if (typeof r == `number` || typeof r == `bigint`)
            t !== `body` && pn(e, `` + r);
          else return;
          break;
        case `className`:
          Zt(e, `class`, r);
          break;
        case `tabIndex`:
          Zt(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          Zt(e, n, r);
          break;
        case `style`:
          gn(e, r, o);
          return;
        case `data`:
          if (t !== `object`) {
            Zt(e, `data`, r);
            break;
          }
        case `src`:
        case `href`:
          if (
            (r === `` && (t !== `a` || n !== `href`)) ||
            r == null ||
            typeof r == `function` ||
            typeof r == `symbol` ||
            typeof r == `boolean`
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = bn(r)), e.setAttribute(n, r));
          break;
        case `action`:
        case `formAction`:
          if (typeof r == `function`) {
            e.setAttribute(
              n,
              `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`,
            );
            break;
          }
          if (
            (typeof o == `function` &&
              (n === `formAction`
                ? (t !== `input` && $(e, t, `name`, a.name, a, null),
                  $(e, t, `formEncType`, a.formEncType, a, null),
                  $(e, t, `formMethod`, a.formMethod, a, null),
                  $(e, t, `formTarget`, a.formTarget, a, null))
                : ($(e, t, `encType`, a.encType, a, null),
                  $(e, t, `method`, a.method, a, null),
                  $(e, t, `target`, a.target, a, null))),
            r == null || typeof r == `symbol` || typeof r == `boolean`)
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = bn(r)), e.setAttribute(n, r));
          break;
        case `onClick`:
          r != null && (e.onclick = xn);
          return;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (((n = r.__html), n != null)) {
              if (a.children != null) throw Error(i(60));
              o?.__html !== n && (e.innerHTML = n);
            }
          }
          break;
        case `multiple`:
          e.multiple = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `muted`:
          e.muted = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`:
          break;
        case `autoFocus`:
          break;
        case `xlinkHref`:
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `boolean` ||
            typeof r == `symbol`
          ) {
            e.removeAttribute(`xlink:href`);
            break;
          }
          ((n = bn(r)),
            e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n));
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          r != null && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `credentialless`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
          r && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, ``)
            : e.removeAttribute(n);
          break;
        case `capture`:
        case `download`:
          !0 === r
            ? e.setAttribute(n, ``)
            : !1 !== r &&
                r != null &&
                typeof r != `function` &&
                typeof r != `symbol`
              ? e.setAttribute(n, r)
              : e.removeAttribute(n);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          r != null &&
          typeof r != `function` &&
          typeof r != `symbol` &&
          !isNaN(r) &&
          1 <= r
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `rowSpan`:
        case `start`:
          r == null ||
          typeof r == `function` ||
          typeof r == `symbol` ||
          isNaN(r)
            ? e.removeAttribute(n)
            : e.setAttribute(n, r);
          break;
        case `popover`:
          (Q(`beforetoggle`, e), Q(`toggle`, e), Xt(e, `popover`, r));
          break;
        case `xlinkActuate`:
          Qt(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          Qt(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          Qt(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          Qt(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          Qt(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          Qt(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          Qt(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          Qt(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          Qt(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          Xt(e, `is`, r);
          break;
        case `innerText`:
        case `textContent`:
          return;
        default:
          if (
            !(2 < n.length) ||
            (n[0] !== `o` && n[0] !== `O`) ||
            (n[1] !== `n` && n[1] !== `N`)
          )
            ((n = vn.get(n) || n), Xt(e, n, r));
          else return;
      }
      Jt = !0;
    }
    function tp(e, t, n, r, a, o) {
      switch (n) {
        case `style`:
          gn(e, r, o);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(i(61));
            if (((n = r.__html), n != null)) {
              if (a.children != null) throw Error(i(60));
              o?.__html !== n && (e.innerHTML = n);
            }
          }
          break;
        case `children`:
          if (typeof r == `string`) pn(e, r);
          else if (typeof r == `number` || typeof r == `bigint`) pn(e, `` + r);
          else return;
          break;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `onClick`:
          r != null && (e.onclick = xn);
          return;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`:
          return;
        case `innerText`:
        case `textContent`:
          return;
        default:
          if (!Vt.hasOwnProperty(n))
            a: {
              if (
                n[0] === `o` &&
                n[1] === `n` &&
                ((a = n.endsWith(`Capture`)),
                (o = n.slice(2, a ? n.length - 7 : void 0)),
                (t = e[Tt] || null),
                (t = t == null ? null : t[n]),
                typeof t == `function` && e.removeEventListener(o, t, a),
                typeof r == `function`)
              ) {
                (typeof t != `function` &&
                  t !== null &&
                  (n in e
                    ? (e[n] = null)
                    : e.hasAttribute(n) && e.removeAttribute(n)),
                  e.addEventListener(o, r, a));
                break a;
              }
              ((Jt = !0),
                n in e
                  ? (e[n] = r)
                  : !0 === r
                    ? e.setAttribute(n, ``)
                    : Xt(e, n, r));
            }
          return;
      }
      Jt = !0;
    }
    function np(e, t, n) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `img`:
          (Q(`error`, e), Q(`load`, e));
          var r = !1,
            a = !1,
            o;
          for (o in n)
            if (n.hasOwnProperty(o)) {
              var s = n[o];
              if (s != null)
                switch (o) {
                  case `src`:
                    r = !0;
                    break;
                  case `srcSet`:
                    a = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(i(137, t));
                  default:
                    $(e, t, o, s, n, null);
                }
            }
          (a && $(e, t, `srcSet`, n.srcSet, n, null),
            r && $(e, t, `src`, n.src, n, null));
          return;
        case `input`:
          Q(`invalid`, e);
          var c = (o = s = a = null),
            l = null,
            u = null;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var d = n[r];
              if (d != null)
                switch (r) {
                  case `name`:
                    a = d;
                    break;
                  case `type`:
                    s = d;
                    break;
                  case `checked`:
                    l = d;
                    break;
                  case `defaultChecked`:
                    u = d;
                    break;
                  case `value`:
                    o = d;
                    break;
                  case `defaultValue`:
                    c = d;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (d != null) throw Error(i(137, t));
                    break;
                  default:
                    $(e, t, r, d, n, null);
                }
            }
          cn(e, o, c, l, u, s, a, !1);
          return;
        case `select`:
          for (a in (Q(`invalid`, e), (r = s = o = null), n))
            if (n.hasOwnProperty(a) && ((c = n[a]), c != null))
              switch (a) {
                case `value`:
                  o = c;
                  break;
                case `defaultValue`:
                  s = c;
                  break;
                case `multiple`:
                  r = c;
                default:
                  $(e, t, a, c, n, null);
              }
          ((t = o),
            (n = s),
            (e.multiple = !!r),
            t == null ? n != null && un(e, !!r, n, !0) : un(e, !!r, t, !1));
          return;
        case `textarea`:
          for (s in (Q(`invalid`, e), (o = a = r = null), n))
            if (n.hasOwnProperty(s) && ((c = n[s]), c != null))
              switch (s) {
                case `value`:
                  r = c;
                  break;
                case `defaultValue`:
                  a = c;
                  break;
                case `children`:
                  o = c;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (c != null) throw Error(i(91));
                  break;
                default:
                  $(e, t, s, c, n, null);
              }
          fn(e, r, a, o);
          return;
        case `option`:
          for (l in n)
            if (n.hasOwnProperty(l) && ((r = n[l]), r != null))
              switch (l) {
                case `selected`:
                  e.selected =
                    r && typeof r != `function` && typeof r != `symbol`;
                  break;
                default:
                  $(e, t, l, r, n, null);
              }
          return;
        case `dialog`:
          (Q(`beforetoggle`, e), Q(`toggle`, e), Q(`cancel`, e), Q(`close`, e));
          break;
        case `iframe`:
        case `object`:
          Q(`load`, e);
          break;
        case `video`:
        case `audio`:
          for (r = 0; r < zf.length; r++) Q(zf[r], e);
          break;
        case `image`:
          (Q(`error`, e), Q(`load`, e));
          break;
        case `details`:
          Q(`toggle`, e);
          break;
        case `embed`:
        case `source`:
        case `link`:
          (Q(`error`, e), Q(`load`, e));
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (u in n)
            if (n.hasOwnProperty(u) && ((r = n[u]), r != null))
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(i(137, t));
                default:
                  $(e, t, u, r, n, null);
              }
          return;
        default:
          if (_n(t)) {
            for (d in n)
              n.hasOwnProperty(d) &&
                ((r = n[d]), r !== void 0 && tp(e, t, d, r, n, void 0));
            return;
          }
      }
      for (c in n)
        n.hasOwnProperty(c) &&
          ((r = n[c]), r != null && $(e, t, c, r, n, null));
    }
    var rp = {};
    function ip(e, t, n, r) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `input`:
          var a = null,
            o = null,
            s = null,
            c = null,
            l = null,
            u = null,
            d = null;
          for (m in n) {
            var f = n[m];
            if (n.hasOwnProperty(m) && f != null)
              switch (m) {
                case `checked`:
                  break;
                case `value`:
                  break;
                case `defaultValue`:
                  l = f;
                default:
                  r.hasOwnProperty(m) || $(e, t, m, null, r, f);
              }
          }
          for (var p in r) {
            var m = r[p];
            if (((f = n[p]), r.hasOwnProperty(p) && (m != null || f != null)))
              switch (p) {
                case `type`:
                  (m !== f && (Jt = !0), (o = m));
                  break;
                case `name`:
                  (m !== f && (Jt = !0), (a = m));
                  break;
                case `checked`:
                  (m !== f && (Jt = !0), (u = m));
                  break;
                case `defaultChecked`:
                  (m !== f && (Jt = !0), (d = m));
                  break;
                case `value`:
                  (m !== f && (Jt = !0), (s = m));
                  break;
                case `defaultValue`:
                  (m !== f && (Jt = !0), (c = m));
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (m != null) throw Error(i(137, t));
                  break;
                default:
                  m !== f && $(e, t, p, m, r, f);
              }
          }
          sn(e, s, c, l, u, d, o, a);
          return;
        case `select`:
          for (o in ((m = s = c = p = null), n))
            if (((l = n[o]), n.hasOwnProperty(o) && l != null))
              switch (o) {
                case `value`:
                  break;
                case `multiple`:
                  m = l;
                default:
                  r.hasOwnProperty(o) || $(e, t, o, null, r, l);
              }
          for (a in r)
            if (
              ((o = r[a]),
              (l = n[a]),
              r.hasOwnProperty(a) && (o != null || l != null))
            )
              switch (a) {
                case `value`:
                  (o !== l && (Jt = !0), (p = o));
                  break;
                case `defaultValue`:
                  (o !== l && (Jt = !0), (c = o));
                  break;
                case `multiple`:
                  (o !== l && (Jt = !0), (s = o));
                default:
                  o !== l && $(e, t, a, o, r, l);
              }
          ((t = c),
            (n = s),
            (r = m),
            p == null
              ? !!r != !!n &&
                (t == null ? un(e, !!n, n ? [] : ``, !1) : un(e, !!n, t, !0))
              : un(e, !!n, p, !1));
          return;
        case `textarea`:
          for (c in ((m = p = null), n))
            if (
              ((a = n[c]),
              n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c))
            )
              switch (c) {
                case `value`:
                  break;
                case `children`:
                  break;
                default:
                  $(e, t, c, null, r, a);
              }
          for (s in r)
            if (
              ((a = r[s]),
              (o = n[s]),
              r.hasOwnProperty(s) && (a != null || o != null))
            )
              switch (s) {
                case `value`:
                  (a !== o && (Jt = !0), (p = a));
                  break;
                case `defaultValue`:
                  (a !== o && (Jt = !0), (m = a));
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (a != null) throw Error(i(91));
                  break;
                default:
                  a !== o && $(e, t, s, a, r, o);
              }
          dn(e, p, m);
          return;
        case `option`:
          for (var h in n)
            if (
              ((p = n[h]),
              n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h))
            )
              switch (h) {
                case `selected`:
                  e.selected = !1;
                  break;
                default:
                  $(e, t, h, null, r, p);
              }
          for (l in r)
            if (
              ((p = r[l]),
              (m = n[l]),
              r.hasOwnProperty(l) && p !== m && (p != null || m != null))
            )
              switch (l) {
                case `selected`:
                  (p !== m && (Jt = !0),
                    (e.selected =
                      p && typeof p != `function` && typeof p != `symbol`));
                  break;
                default:
                  $(e, t, l, p, r, m);
              }
          return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (var g in n)
            ((p = n[g]),
              n.hasOwnProperty(g) &&
                p != null &&
                !r.hasOwnProperty(g) &&
                $(e, t, g, null, r, p));
          for (u in r)
            if (
              ((p = r[u]),
              (m = n[u]),
              r.hasOwnProperty(u) && p !== m && (p != null || m != null))
            )
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (p != null) throw Error(i(137, t));
                  break;
                default:
                  $(e, t, u, p, r, m);
              }
          return;
        default:
          if (_n(t)) {
            for (var _ in n)
              ((p = n[_]),
                n.hasOwnProperty(_) &&
                  p !== void 0 &&
                  !r.hasOwnProperty(_) &&
                  tp(e, t, _, void 0, r, p));
            for (d in r)
              ((p = r[d]),
                (m = n[d]),
                !r.hasOwnProperty(d) ||
                  p === m ||
                  (p === void 0 && m === void 0) ||
                  tp(e, t, d, p, r, m));
            return;
          }
      }
      for (var v in n)
        ((p = n[v]),
          n.hasOwnProperty(v) &&
            p != null &&
            !r.hasOwnProperty(v) &&
            $(e, t, v, null, r, p));
      for (f in r)
        ((p = r[f]),
          (m = n[f]),
          !r.hasOwnProperty(f) ||
            p === m ||
            (p == null && m == null) ||
            $(e, t, f, p, r, m));
    }
    function ap(e) {
      switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`:
          return !0;
        default:
          return !1;
      }
    }
    function op() {
      if (typeof performance.getEntriesByType == `function`) {
        for (
          var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0;
          r < n.length;
          r++
        ) {
          var i = n[r],
            a = i.transferSize,
            o = i.initiatorType,
            s = i.duration;
          if (a && s && ap(o)) {
            for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
              var c = n[r],
                l = c.startTime;
              if (l > s) break;
              var u = c.transferSize,
                d = c.initiatorType;
              u &&
                ap(d) &&
                ((c = c.responseEnd),
                (o += u * (c < s ? 1 : (s - l) / (c - l))));
            }
            if ((--r, (t += (8 * (a + o)) / (i.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == `number`)
        ? e
        : 5;
    }
    var sp = null,
      cp = null;
    function lp(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function up(e) {
      switch (e) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function dp(e, t) {
      if (e === 0)
        switch (t) {
          case `svg`:
            return 1;
          case `math`:
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === `foreignObject` ? 0 : e;
    }
    function fp(e, t, n, r) {
      return (
        (n = lp(n).createElement(e)),
        (n[wt] = r),
        (n[Tt] = t),
        np(n, e, t),
        Rt(n),
        n
      );
    }
    function pp(e, t) {
      return (
        e === `textarea` ||
        e === `noscript` ||
        typeof t.children == `string` ||
        typeof t.children == `number` ||
        typeof t.children == `bigint` ||
        (typeof t.dangerouslySetInnerHTML == `object` &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var mp = null;
    function hp() {
      var e = window.event;
      return e && e.type === `popstate`
        ? e !== mp && ((mp = e), !0)
        : ((mp = null), !1);
    }
    var gp = typeof setTimeout == `function` ? setTimeout : void 0,
      _p = typeof clearTimeout == `function` ? clearTimeout : void 0,
      vp = typeof Promise == `function` ? Promise : void 0,
      yp =
        typeof requestAnimationFrame == `function` ? requestAnimationFrame : gp,
      bp =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : vp === void 0
            ? gp
            : function (e) {
                return vp.resolve(null).then(e).catch(xp);
              };
    function xp(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Sp(e) {
      return e === `head`;
    }
    function Cp(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if ((e.removeChild(n), i && i.nodeType === 8)) {
          if (((n = i.data), n === `/$` || n === `/&`)) {
            if (r === 0) {
              (e.removeChild(i), Hh(t));
              return;
            }
            r--;
          } else if (
            n === `$` ||
            n === `$?` ||
            n === `$~` ||
            n === `$!` ||
            n === `&`
          )
            r++;
          else if (n === `html`) _m(e.ownerDocument.documentElement);
          else if (n === `head`) {
            ((n = e.ownerDocument.head), _m(n));
            for (var a = n.firstChild; a;) {
              var o = a.nextSibling,
                s = a.nodeName;
              (a[jt] ||
                s === `SCRIPT` ||
                s === `STYLE` ||
                (s === `LINK` && a.rel.toLowerCase() === `stylesheet`) ||
                n.removeChild(a),
                (a = o));
            }
          } else n === `body` && _m(e.ownerDocument.body);
        }
        n = i;
      } while (n);
      Hh(t);
    }
    function wp(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (
          (n.nodeType === 1
            ? t
              ? ((n._stashedDisplay = n.style.display),
                (n.style.display = `none`))
              : ((n.style.display = n._stashedDisplay || ``),
                n.getAttribute(`style`) === `` && n.removeAttribute(`style`))
            : n.nodeType === 3 &&
              (t
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ``))
                : (n.nodeValue = n._stashedText || ``)),
          r && r.nodeType === 8)
        ) {
          if (((n = r.data), n === `/$`)) {
            if (e === 0) break;
            e--;
          } else (n !== `$` && n !== `$?` && n !== `$~` && n !== `$!`) || e++;
        }
        n = r;
      } while (n);
    }
    function Tp(e, t, n) {
      if (
        ((t = CSS.escape(t) === t ? t : `r-` + btoa(t).replace(/=/g, ``)),
        (e.style.viewTransitionName = t),
        n != null && (e.style.viewTransitionClass = n),
        (n = getComputedStyle(e)),
        n.display === `inline`)
      ) {
        if (((t = e.getClientRects()), t.length === 1)) var r = 1;
        else
          for (var i = (r = 0); i < t.length; i++) {
            var a = t[i];
            0 < a.width && 0 < a.height && r++;
          }
        r === 1 &&
          ((e = e.style),
          (e.display = t.length === 1 ? `inline-block` : `block`),
          (e.marginTop = `-` + n.paddingTop),
          (e.marginBottom = `-` + n.paddingBottom));
      }
    }
    function Ep(e, t) {
      ((e = e.style), (t = t.style));
      var n =
        t == null
          ? null
          : t.hasOwnProperty(`viewTransitionName`)
            ? t.viewTransitionName
            : t.hasOwnProperty(`view-transition-name`)
              ? t[`view-transition-name`]
              : null;
      ((e.viewTransitionName =
        n == null || typeof n == `boolean` ? `` : (`` + n).trim()),
        (n =
          t == null
            ? null
            : t.hasOwnProperty(`viewTransitionClass`)
              ? t.viewTransitionClass
              : t.hasOwnProperty(`view-transition-class`)
                ? t[`view-transition-class`]
                : null),
        (e.viewTransitionClass =
          n == null || typeof n == `boolean` ? `` : (`` + n).trim()),
        e.display === `inline-block` &&
          (t == null
            ? (e.display = e.margin = ``)
            : ((n = t.display),
              (e.display = n == null || typeof n == `boolean` ? `` : n),
              (n = t.margin),
              n == null
                ? ((n = t.hasOwnProperty(`marginTop`)
                    ? t.marginTop
                    : t[`margin-top`]),
                  (e.marginTop = n == null || typeof n == `boolean` ? `` : n),
                  (t = t.hasOwnProperty(`marginBottom`)
                    ? t.marginBottom
                    : t[`margin-bottom`]),
                  (e.marginBottom =
                    t == null || typeof t == `boolean` ? `` : t))
                : (e.margin = n))));
    }
    function Dp(e, t, n) {
      return (
        (n = n.ownerDocument.defaultView),
        {
          rect: e,
          abs: t.position === `absolute` || t.position === `fixed`,
          clip:
            t.clipPath !== `none` ||
            t.overflow !== `visible` ||
            t.filter !== `none` ||
            t.mask !== `none` ||
            t.mask !== `none` ||
            t.borderRadius !== `0px`,
          view:
            0 <= e.bottom &&
            0 <= e.right &&
            e.top <= n.innerHeight &&
            e.left <= n.innerWidth,
        }
      );
    }
    function Op(e) {
      return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
    }
    function kp(e) {
      var t = e.getBoundingClientRect();
      t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
      var n = getComputedStyle(e);
      return Dp(t, n, e);
    }
    function Ap(e) {
      return e.documentElement.clientHeight;
    }
    function jp(e) {
      (this.addEventListener(`load`, e), this.addEventListener(`error`, e));
    }
    function Mp(e, t, n, r, i, a, o, s, c) {
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      try {
        var u = l.startViewTransition({
          update: function () {
            var t = l.defaultView,
              n = t.navigation && t.navigation.transition,
              o = l.fonts.status;
            r();
            var s = [];
            if (
              (o === `loaded` &&
                (Ap(l), l.fonts.status === `loading` && s.push(l.fonts.ready)),
              (o = s.length),
              e !== null)
            )
              for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
                var f = c[d];
                if (!f.complete) {
                  var p = f.getBoundingClientRect();
                  if (
                    0 < p.bottom &&
                    0 < p.right &&
                    p.top < t.innerHeight &&
                    p.left < t.innerWidth
                  ) {
                    if (((u += Xm(f)), u > $m)) {
                      s.length = o;
                      break;
                    }
                    ((f = new Promise(jp.bind(f))), s.push(f));
                  }
                }
              }
            if (0 < s.length)
              return (
                (t = Promise.race([
                  Promise.all(s),
                  new Promise(function (e) {
                    return setTimeout(e, 500);
                  }),
                ]).then(i, i)),
                (n ? Promise.allSettled([n.finished, t]) : t).then(a, a)
              );
            if ((i(), n)) return n.finished.then(a, a);
            a();
          },
          types: n,
        });
        l.__reactViewTransition = u;
        var d = [];
        return (
          u.ready.then(
            function () {
              for (
                var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0;
                t < e.length;
                t++
              ) {
                var n = e[t],
                  r = n.effect,
                  i = r.pseudoElement;
                if (i != null && i.startsWith(`::view-transition`)) {
                  (d.push(n), (n = r.getKeyframes()));
                  for (var a = (i = void 0), s = !0, c = 0; c < n.length; c++) {
                    var u = n[c],
                      f = u.width;
                    if (i === void 0) i = f;
                    else if (i !== f) {
                      s = !1;
                      break;
                    }
                    if (((f = u.height), a === void 0)) a = f;
                    else if (a !== f) {
                      s = !1;
                      break;
                    }
                    (delete u.width,
                      delete u.height,
                      u.transform === `none` && delete u.transform);
                  }
                  s &&
                    i !== void 0 &&
                    a !== void 0 &&
                    (r.setKeyframes(n),
                    (s = getComputedStyle(r.target, r.pseudoElement)),
                    s.width !== i || s.height !== a) &&
                    ((s = n[0]),
                    (s.width = i),
                    (s.height = a),
                    (s = n[n.length - 1]),
                    (s.width = i),
                    (s.height = a),
                    r.setKeyframes(n));
                }
              }
              o();
            },
            function (e) {
              l.__reactViewTransition === u && (l.__reactViewTransition = null);
              try {
                if (typeof e == `object` && e)
                  switch (e.name) {
                    case `InvalidStateError`:
                      (e.message ===
                        `View transition was skipped because document visibility state is hidden.` ||
                        e.message ===
                          `Skipping view transition because document visibility state has become hidden.` ||
                        e.message ===
                          `Skipping view transition because viewport size changed.` ||
                        e.message ===
                          `Transition was aborted because of invalid state`) &&
                        (e = null);
                  }
                e !== null && c(e);
              } finally {
                (r(), i(), o());
              }
            },
          ),
          u.finished.finally(function () {
            for (var e = 0; e < d.length; e++) d[e].cancel();
            (l.__reactViewTransition === u && (l.__reactViewTransition = null),
              s());
          }),
          u
        );
      } catch {
        return (r(), i(), o(), null);
      }
    }
    function Np(e, t) {
      ((this._scope = document.documentElement),
        (this._selector = `::view-transition-` + e + `(` + t + `)`));
    }
    ((Np.prototype.animate = function (e, t) {
      return (
        (t = typeof t == `number` ? { duration: t } : D({}, t)),
        (t.pseudoElement = this._selector),
        this._scope.animate(e, t)
      );
    }),
      (Np.prototype.getAnimations = function () {
        for (
          var e = this._scope,
            t = this._selector,
            n = e.getAnimations({ subtree: !0 }),
            r = [],
            i = 0;
          i < n.length;
          i++
        ) {
          var a = n[i].effect;
          a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
        }
        return r;
      }),
      (Np.prototype.getComputedStyle = function () {
        return getComputedStyle(this._scope, this._selector);
      }));
    function Pp(e) {
      return {
        name: e,
        group: new Np(`group`, e),
        imagePair: new Np(`image-pair`, e),
        old: new Np(`old`, e),
        new: new Np(`new`, e),
      };
    }
    function Fp(e) {
      ((this._fragmentFiber = e),
        (this._observers = this._eventListeners = null));
    }
    Fp.prototype.addEventListener = function (e, t, n) {
      var r = null,
        i = null;
      if (!(
        n != null &&
        typeof n != `boolean` &&
        ((r = n.signal || null), r !== null && r.aborted)
      )) {
        this._eventListeners === null && (this._eventListeners = []);
        var a = this._eventListeners;
        if (Bp(a, e, t, n) === -1) {
          var o = this,
            s = t;
          (n != null &&
            typeof n != `boolean` &&
            !0 === n.once &&
            (s = function (r) {
              (o.removeEventListener(e, t, n),
                typeof t == `function` ? t.call(this, r) : t.handleEvent(r));
            }),
            r !== null &&
              ((i = o.removeEventListener.bind(o, e, t, n)),
              r.addEventListener(`abort`, i, { once: !0 }),
              (i = r.removeEventListener.bind(r, `abort`, i))),
            (r = Rp(n)),
            a.push({
              type: e,
              listener: t,
              optionsOrUseCapture: n,
              attachedListener: s,
              cleanup: i,
            }),
            h(this._fragmentFiber.child, !1, Ip, e, s, r));
        }
        this._eventListeners = a;
      }
    };
    function Ip(e, t, n, r) {
      return (b(e).addEventListener(t, n, r), !1);
    }
    Fp.prototype.removeEventListener = function (e, t, n) {
      var r = this._eventListeners;
      if (r !== null && ((t = Bp(r, e, t, n)), t !== -1)) {
        var i = r[t];
        n = i.attachedListener;
        var a = i.cleanup;
        ((i = Rp(i.optionsOrUseCapture)),
          h(this._fragmentFiber.child, !1, Lp, e, n, i),
          r.splice(t, 1),
          a !== null && a());
      }
    };
    function Lp(e, t, n, r) {
      return (b(e).removeEventListener(t, n, r), !1);
    }
    function Rp(e) {
      return e != null &&
        typeof e != `boolean` &&
        (!0 === e.once || e.signal instanceof AbortSignal)
        ? { capture: e.capture, passive: e.passive }
        : e;
    }
    function zp(e) {
      return e == null
        ? `c=0`
        : typeof e == `boolean`
          ? `c=` + (e ? `1` : `0`)
          : `c=` + (e.capture ? `1` : `0`);
    }
    function Bp(e, t, n, r) {
      if (e.length === 0) return -1;
      r = zp(r);
      for (var i = 0; i < e.length; i++) {
        var a = e[i];
        if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r)
          return i;
      }
      return -1;
    }
    ((Fp.prototype.dispatchEvent = function (e) {
      var t = g(this._fragmentFiber);
      if (t === null) return !0;
      t = b(t);
      var n = this._eventListeners;
      if ((n !== null && 0 < n.length) || !e.bubbles) {
        var r =
          t.nodeType === 9 ? t.createComment(``) : document.createTextNode(``);
        if (n)
          for (var i = 0; i < n.length; i++) {
            var a = n[i];
            r.addEventListener(
              a.type,
              a.attachedListener,
              Rp(a.optionsOrUseCapture),
            );
          }
        if ((t.appendChild(r), (e = r.dispatchEvent(e)), n))
          for (i = 0; i < n.length; i++)
            ((a = n[i]),
              r.removeEventListener(
                a.type,
                a.attachedListener,
                Rp(a.optionsOrUseCapture),
              ));
        return (t.removeChild(r), e);
      }
      return t.dispatchEvent(e);
    }),
      (Fp.prototype.focus = function (e) {
        h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
      }));
    function Vp(e, t) {
      return e.tag !== 6 && ((e = b(e)), pm(e, t));
    }
    Fp.prototype.focusLast = function (e) {
      var t = [];
      h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
      for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
    };
    function Hp(e, t) {
      return (t.push(e), !1);
    }
    Fp.prototype.blur = function () {
      var e = g(this._fragmentFiber);
      e !== null &&
        ((e = b(e)),
        (e = lp(e).activeElement),
        e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
    };
    function Up(e, t) {
      return (
        e.tag !== 6 &&
        ((e = b(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1)
      );
    }
    Fp.prototype.observeUsing = function (e) {
      (this._observers === null && (this._observers = new Set()),
        this._observers.add(e),
        h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0));
    };
    function Wp(e, t) {
      return (e.tag === 6 || ((e = b(e)), t.observe(e)), !1);
    }
    Fp.prototype.unobserveUsing = function (e) {
      var t = this._observers;
      if (t !== null && t.has(e)) {
        (t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0));
        for (var n = (t = 0); n < Kp.length; n++) {
          var r = Kp[n];
          r.fragmentInstance === this && r.observer === e
            ? e.unobserve(r.instance)
            : (Kp[t++] = r);
        }
        Kp.length = t;
      }
    };
    function Gp(e, t) {
      return (e.tag === 6 || ((e = b(e)), t.unobserve(e)), !1);
    }
    var Kp = [],
      qp = !1;
    function Jp(e, t, n) {
      (Kp.push({ fragmentInstance: e, observer: t, instance: n }),
        qp ||
          ((qp = !0),
          mm(function () {
            qp = !1;
            var e = Kp;
            Kp = [];
            for (var t = 0; t < e.length; t++) {
              var n = e[t];
              n.observer.unobserve(n.instance);
            }
          })));
    }
    Fp.prototype.getClientRects = function () {
      var e = [];
      return (h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e);
    };
    function Yp(e, t) {
      if (e.tag === 6) {
        e = e.stateNode;
        var n = e.ownerDocument.createRange();
        (n.selectNodeContents(e), t.push.apply(t, n.getClientRects()));
      } else ((e = b(e)), t.push.apply(t, e.getClientRects()));
      return !1;
    }
    ((Fp.prototype.getRootNode = function (e) {
      var t = g(this._fragmentFiber);
      return t === null ? this : b(t).getRootNode(e);
    }),
      (Fp.prototype.compareDocumentPosition = function (e) {
        var t = g(this._fragmentFiber);
        if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        var n = [];
        h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
        var r = b(t);
        if (n.length === 0) {
          if (((n = r), _(this._fragmentFiber))) {
            a: {
              for (t = this._fragmentFiber.return; t !== null;) {
                if (t.tag === 4) {
                  t = t.stateNode.containerInfo;
                  break a;
                }
                if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
                t = t.return;
              }
              t = null;
            }
            t != null && (n = t);
          }
          t = this._fragmentFiber;
          var i = (r = n.compareDocumentPosition(e));
          return (
            n === e
              ? (i = Node.DOCUMENT_POSITION_CONTAINS)
              : r & Node.DOCUMENT_POSITION_CONTAINED_BY &&
                ((n = v(t)[1]),
                n === null
                  ? (i = Node.DOCUMENT_POSITION_PRECEDING)
                  : ((e = b(n).compareDocumentPosition(e)),
                    (i =
                      e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                        ? Node.DOCUMENT_POSITION_FOLLOWING
                        : Node.DOCUMENT_POSITION_PRECEDING))),
            (i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
          );
        }
        ((t = b(n[0])), (i = b(n[n.length - 1])));
        var a = _(this._fragmentFiber) ? t.parentElement : r;
        if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        ((r =
          a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
          (a =
            a.compareDocumentPosition(i) &
            Node.DOCUMENT_POSITION_CONTAINED_BY));
        var o = t.compareDocumentPosition(e),
          s = i.compareDocumentPosition(e),
          c =
            o & Node.DOCUMENT_POSITION_CONTAINED_BY ||
            s & Node.DOCUMENT_POSITION_CONTAINED_BY;
        return (
          (s =
            r &&
            a &&
            o & Node.DOCUMENT_POSITION_FOLLOWING &&
            s & Node.DOCUMENT_POSITION_PRECEDING),
          (t =
            (r && t === e) || (a && i === e) || c || s
              ? Node.DOCUMENT_POSITION_CONTAINED_BY
              : (!r && t === e) || (!a && i === e)
                ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
                : o),
          t & Node.DOCUMENT_POSITION_DISCONNECTED ||
          t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
          Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e)
            ? t
            : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
        );
      }));
    function Xp(e, t, n, r, i) {
      var a = Pt(i);
      if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((n = !!a))
          a: {
            for (; a !== null;) {
              if (a.tag === 7 && (a === t || a.alternate === t)) {
                n = !0;
                break a;
              }
              a = a.return;
            }
            n = !1;
          }
        return n;
      }
      if (e & Node.DOCUMENT_POSITION_CONTAINS) {
        if (a === null)
          return (
            (a = i.ownerDocument),
            i === a || i === a.documentElement || i === a.body
          );
        a: {
          for (a = t, t = g(t); a !== null;) {
            if (!(
              (a.tag !== 5 && a.tag !== 3 && a.tag !== 27) ||
              (a !== t && a.alternate !== t)
            )) {
              a = !0;
              break a;
            }
            a = a.return;
          }
          a = !1;
        }
        return a;
      }
      return e & Node.DOCUMENT_POSITION_PRECEDING
        ? ((t = !!a) &&
            !(t = a === n) &&
            ((t = E(n, a, T)),
            t === null
              ? (t = !1)
              : (h(t, !0, C, a, n), (a = x), (x = null), (t = a !== null))),
          t)
        : e & Node.DOCUMENT_POSITION_FOLLOWING
          ? ((t = !!a) &&
              !(t = a === r) &&
              ((t = E(r, a, T)),
              t === null
                ? (t = !1)
                : (h(t, !0, w, a, r),
                  (a = x),
                  (S = x = null),
                  (t = a !== null))),
            t)
          : !1;
    }
    function Zp(e, t) {
      var n = e.ownerDocument.createRange();
      (n.selectNodeContents(e),
        (e = n.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + e.left,
          t
            ? window.scrollY + e.top
            : window.scrollY + e.bottom - window.innerHeight,
        ));
    }
    Fp.prototype.scrollIntoView = function (e) {
      if (typeof e == `object`) throw Error(i(566));
      var t = [];
      h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
      var n = !1 !== e;
      if (t.length === 0) {
        var r = v(this._fragmentFiber);
        if (
          ((r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1]),
          r === null)
        )
          return;
        if (r.tag === 6) {
          ((e = b(r)), Zp(e, n));
          return;
        }
        if (((r = b(r)), r.nodeType !== 9)) {
          if (r.nodeType === 11) {
            ((n = `host` in r ? r.host : null),
              n !== null && n.scrollIntoView(e));
            return;
          }
          r.scrollIntoView(e);
        }
      }
      for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
        var a = t[r];
        (a.tag === 6 ? ((a = b(a)), Zp(a, n)) : b(a).scrollIntoView(e),
          (r += n ? -1 : 1));
      }
    };
    function Qp(e, t) {
      return ((e = b(e)), $p(e, t), !1);
    }
    function $p(e, t) {
      ((e.reactFragments ??= new Set()), e.reactFragments.add(t));
    }
    function em(e, t) {
      var n = t._eventListeners;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          e.addEventListener(
            i.type,
            i.attachedListener,
            Rp(i.optionsOrUseCapture),
          );
        }
      e.nodeType !== 3 &&
        ((n = t._observers),
        n !== null &&
          n.forEach(function (n) {
            for (var r = 0, i = 0; i < Kp.length; i++) {
              var a = Kp[i];
              (a.fragmentInstance !== t ||
                a.observer !== n ||
                a.instance !== e) &&
                (Kp[r++] = a);
            }
            ((Kp.length = r), n.observe(e));
          }),
        $p(e, t));
    }
    function tm(e, t) {
      var n = t._eventListeners;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          e.removeEventListener(
            i.type,
            i.attachedListener,
            Rp(i.optionsOrUseCapture),
          );
        }
      e.nodeType !== 3 &&
        ((n = t._observers),
        n !== null &&
          n.forEach(function (n) {
            typeof n.rootMargin == `string` ? Jp(t, n, e) : n.unobserve(e);
          }),
        e.reactFragments != null && e.reactFragments.delete(t));
    }
    function nm(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
        var n = t;
        switch (((t = t.nextSibling), n.nodeName)) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            (nm(n), Nt(n));
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (n.rel.toLowerCase() === `stylesheet`) continue;
        }
        e.removeChild(n);
      }
    }
    function rm(e, t, n, r) {
      for (; e.nodeType === 1;) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
        } else if (!r) {
          if (t === `input` && e.type === `hidden`) {
            var a = i.name == null ? null : `` + i.name;
            if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
          } else return e;
        } else if (!e[jt])
          switch (t) {
            case `meta`:
              if (!e.hasAttribute(`itemprop`)) break;
              return e;
            case `link`:
              if (
                ((a = e.getAttribute(`rel`)),
                (a === `stylesheet` && e.hasAttribute(`data-precedence`)) ||
                  a !== i.rel ||
                  e.getAttribute(`href`) !==
                    (i.href == null || i.href === `` ? null : i.href) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin) ||
                  e.getAttribute(`title`) !==
                    (i.title == null ? null : i.title))
              )
                break;
              return e;
            case `style`:
              if (e.hasAttribute(`data-precedence`)) break;
              return e;
            case `script`:
              if (
                ((a = e.getAttribute(`src`)),
                (a !== (i.src == null ? null : i.src) ||
                  e.getAttribute(`type`) !== (i.type == null ? null : i.type) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  a &&
                  e.hasAttribute(`async`) &&
                  !e.hasAttribute(`itemprop`))
              )
                break;
              return e;
            default:
              return e;
          }
        if (((e = lm(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function im(e, t, n) {
      if (t === ``) return null;
      for (; e.nodeType !== 3;)
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !n) ||
          ((e = lm(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function am(e, t) {
      for (; e.nodeType !== 8;)
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !t) ||
          ((e = lm(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function om(e) {
      return e.data === `$?` || e.data === `$~`;
    }
    function sm(e) {
      return (
        e.data === `$!` ||
        (e.data === `$?` && e.ownerDocument.readyState !== `loading`)
      );
    }
    function cm(e, t) {
      var n = e.ownerDocument;
      if (e.data === `$~`) e._reactRetry = t;
      else if (e.data !== `$?` || n.readyState !== `loading`) t();
      else {
        var r = function () {
          (t(), n.removeEventListener(`DOMContentLoaded`, r));
        };
        (n.addEventListener(`DOMContentLoaded`, r), (e._reactRetry = r));
      }
    }
    function lm(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === `$` ||
              t === `$!` ||
              t === `$?` ||
              t === `$~` ||
              t === `&` ||
              t === `F!` ||
              t === `F`)
          )
            break;
          if (t === `/$` || t === `/&`) return null;
        }
      }
      return e;
    }
    var um = null;
    function dm(e) {
      e = e.nextSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$` || n === `/&`) {
            if (t === 0) return lm(e.nextSibling);
            t--;
          } else
            (n !== `$` &&
              n !== `$!` &&
              n !== `$?` &&
              n !== `$~` &&
              n !== `&`) ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function fm(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (
            n === `$` ||
            n === `$!` ||
            n === `$?` ||
            n === `$~` ||
            n === `&`
          ) {
            if (t === 0) return e;
            t--;
          } else (n !== `/$` && n !== `/&`) || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function pm(e, t) {
      function n() {
        r = !0;
      }
      if (e.ownerDocument.activeElement === e) return !0;
      var r = !1;
      try {
        (e.ownerDocument.addEventListener(`focus`, n, !0),
          (e.focus || HTMLElement.prototype.focus).call(e, t));
      } finally {
        e.ownerDocument.removeEventListener(`focus`, n, !0);
      }
      return r;
    }
    function mm(e) {
      yp(function () {
        yp(function (t) {
          return e(t);
        });
      });
    }
    function hm(e, t, n) {
      switch (((t = lp(n)), e)) {
        case `html`:
          if (((e = t.documentElement), !e)) throw Error(i(452));
          return e;
        case `head`:
          if (((e = t.head), !e)) throw Error(i(453));
          return e;
        case `body`:
          if (((e = t.body), !e)) throw Error(i(454));
          return e;
        default:
          throw Error(i(451));
      }
    }
    function gm(e, t, n) {
      for (var r in n) {
        var i = n[r];
        n.hasOwnProperty(r) && i != null && $(e, t, r, null, rp, i);
      }
      (n.dangerouslySetInnerHTML != null && (e.textContent = ``),
        e.onclick === xn && (e.onclick = null),
        Nt(e));
    }
    function _m(e) {
      for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
      Nt(e);
    }
    var vm = new Map(),
      ym = new Set();
    function bm(e) {
      if (typeof e.getRootNode == `function`) {
        var t = e.getRootNode();
        if (t.nodeType === 9 || t.nodeType === 11) return t;
      }
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    var xm = I.d;
    I.d = { f: Sm, r: Cm, D: Em, C: Dm, L: Om, m: km, X: jm, S: Am, M: Mm };
    function Sm() {
      var e = xm.f(),
        t = Rd();
      return e || t;
    }
    function Cm(e) {
      var t = Ft(e);
      t !== null && t.tag === 5 && t.type === `form` ? Qs(t) : xm.r(e);
    }
    var wm = typeof document > `u` ? null : document;
    function Tm(e, t, n) {
      var r = wm;
      if (r && typeof t == `string` && t) {
        var i = on(t);
        ((i = `link[rel="` + e + `"][href="` + i + `"]`),
          typeof n == `string` && (i += `[crossorigin="` + n + `"]`),
          ym.has(i) ||
            (ym.add(i),
            (e = { rel: e, crossOrigin: n, href: t }),
            r.querySelector(i) === null &&
              ((t = r.createElement(`link`)),
              np(t, `link`, e),
              Rt(t),
              r.head.appendChild(t))));
      }
    }
    function Em(e) {
      (xm.D(e), Tm(`dns-prefetch`, e, null));
    }
    function Dm(e, t) {
      (xm.C(e, t), Tm(`preconnect`, e, t));
    }
    function Om(e, t, n) {
      xm.L(e, t, n);
      var r = wm;
      if (r && e && t) {
        var i = `link[rel="preload"][as="` + on(t) + `"]`;
        t === `image` && n && n.imageSrcSet
          ? ((i += `[imagesrcset="` + on(n.imageSrcSet) + `"]`),
            typeof n.imageSizes == `string` &&
              (i += `[imagesizes="` + on(n.imageSizes) + `"]`))
          : (i += `[href="` + on(e) + `"]`);
        var a = i;
        switch (t) {
          case `style`:
            a = Pm(e);
            break;
          case `script`:
            a = Rm(e);
        }
        if (!(
          vm.has(a) ||
          ((e = D(
            {
              rel: `preload`,
              href: t === `image` && n && n.imageSrcSet ? void 0 : e,
              as: t,
            },
            n,
          )),
          vm.set(a, e),
          r.querySelector(i) !== null ||
            (t === `style` && r.querySelector(Fm(a))) ||
            (t === `script` && r.querySelector(zm(a))))
        )) {
          var o = r.createElement(`link`);
          (np(o, `link`, e),
            t === `style` &&
              ((o[Mt] = !0),
              (o.onload = o.onerror =
                function () {
                  zt(o);
                })),
            Rt(o),
            r.head.appendChild(o));
        }
      }
    }
    function km(e, t) {
      xm.m(e, t);
      var n = wm;
      if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`,
          i =
            `link[rel="modulepreload"][as="` +
            on(r) +
            `"][href="` +
            on(e) +
            `"]`,
          a = i;
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            a = Rm(e);
        }
        if (
          !vm.has(a) &&
          ((e = D({ rel: `modulepreload`, href: e }, t)),
          vm.set(a, e),
          n.querySelector(i) === null)
        ) {
          switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (n.querySelector(zm(a))) return;
          }
          ((r = n.createElement(`link`)),
            np(r, `link`, e),
            Rt(r),
            n.head.appendChild(r));
        }
      }
    }
    function Am(e, t, n) {
      xm.S(e, t, n);
      var r = wm;
      if (r && e) {
        var i = Lt(r).hoistableStyles,
          a = Pm(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
          var s = { loading: 0, preload: null };
          if ((o = r.querySelector(Fm(a)))) s.loading = 5;
          else {
            ((e = D({ rel: `stylesheet`, href: e, "data-precedence": t }, n)),
              (n = vm.get(a)) && Hm(e, n));
            var c = (o = r.createElement(`link`));
            (Rt(c),
              np(c, `link`, e),
              (c._p = new Promise(function (e, t) {
                ((c.onload = e), (c.onerror = t));
              })),
              c.addEventListener(`load`, function () {
                s.loading |= 1;
              }),
              c.addEventListener(`error`, function () {
                s.loading |= 2;
              }),
              (s.loading |= 4),
              Vm(o, t, r));
          }
          ((o = { type: `stylesheet`, instance: o, count: 1, state: s }),
            i.set(a, o));
        }
      }
    }
    function jm(e, t) {
      xm.X(e, t);
      var n = wm;
      if (n && e) {
        var r = Lt(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = D({ src: e, async: !0 }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            Rt(a),
            np(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Mm(e, t) {
      xm.M(e, t);
      var n = wm;
      if (n && e) {
        var r = Lt(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = D({ src: e, async: !0, type: `module` }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            Rt(a),
            np(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Nm(e, t, n, r) {
      var a = (a = we.current) ? bm(a) : null;
      if (!a) throw Error(i(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string`
            ? ((n = Pm(n.href)),
              (t = Lt(a).hoistableStyles),
              (r = t.get(n)),
              r ||
                ((r = { type: `style`, instance: null, count: 0, state: null }),
                t.set(n, r)),
              r)
            : { type: `void`, instance: null, count: 0, state: null };
        case `link`:
          if (
            n.rel === `stylesheet` &&
            typeof n.href == `string` &&
            typeof n.precedence == `string`
          ) {
            e = Pm(n.href);
            var o = Lt(a).hoistableStyles,
              s = o.get(e);
            if (
              (s ||
                ((a = a.ownerDocument || a),
                (s = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                o.set(e, s),
                (o = a.querySelector(Fm(e)))
                  ? o._p || ((s.instance = o), (s.state.loading = 5))
                  : ((o = vm.get(e)),
                    o ||
                      ((o = {
                        rel: `preload`,
                        as: `style`,
                        href: n.href,
                        crossOrigin: n.crossOrigin,
                        integrity: n.integrity,
                        media: n.media,
                        hrefLang: n.hrefLang,
                        referrerPolicy: n.referrerPolicy,
                      }),
                      vm.set(e, o)),
                    Lm(a, e, o, s.state))),
              t && r === null)
            )
              throw Error(i(528, ``));
            return s;
          }
          if (t && r !== null) throw Error(i(529, ``));
          return null;
        case `script`:
          return (
            (t = n.async),
            (n = n.src),
            typeof n == `string` &&
            t &&
            typeof t != `function` &&
            typeof t != `symbol`
              ? ((n = Rm(n)),
                (t = Lt(a).hoistableScripts),
                (r = t.get(n)),
                r ||
                  ((r = {
                    type: `script`,
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  t.set(n, r)),
                r)
              : { type: `void`, instance: null, count: 0, state: null }
          );
        default:
          throw Error(i(444, e));
      }
    }
    function Pm(e) {
      return `href="` + on(e) + `"`;
    }
    function Fm(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function Im(e) {
      return D({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Lm(e, t, n, r) {
      if ((t = e.querySelector(`link[rel="preload"][as="style"][` + t + `]`))) {
        if (!0 !== t[Mt]) {
          r.loading = 1;
          return;
        }
      } else
        ((t = e.createElement(`link`)),
          (t[Mt] = !0),
          (t.onload = t.onerror = zt.bind(null, t)),
          np(t, `link`, n),
          Rt(t),
          e.head.appendChild(t));
      ((r.preload = t),
        t.addEventListener(`load`, function () {
          return (r.loading |= 1);
        }),
        t.addEventListener(`error`, function () {
          return (r.loading |= 2);
        }));
    }
    function Rm(e) {
      return `[src="` + on(e) + `"]`;
    }
    function zm(e) {
      return `script[async]` + e;
    }
    function Bm(e, t, n) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case `style`:
            var r = e.querySelector(`style[data-href~="` + on(n.href) + `"]`);
            if (r) return ((t.instance = r), Rt(r), r);
            var a = D({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (r = (e.ownerDocument || e).createElement(`style`)),
              Rt(r),
              np(r, `style`, a),
              Vm(r, n.precedence, e),
              (t.instance = r)
            );
          case `stylesheet`:
            a = Pm(n.href);
            var o = e.querySelector(Fm(a));
            if (o) return ((t.state.loading |= 4), (t.instance = o), Rt(o), o);
            ((r = Im(n)),
              (a = vm.get(a)) && Hm(r, a),
              (o = (e.ownerDocument || e).createElement(`link`)),
              Rt(o));
            var s = o;
            return (
              (s._p = new Promise(function (e, t) {
                ((s.onload = e), (s.onerror = t));
              })),
              np(o, `link`, r),
              (t.state.loading |= 4),
              Vm(o, n.precedence, e),
              (t.instance = o)
            );
          case `script`:
            return (
              (o = Rm(n.src)),
              (a = e.querySelector(zm(o)))
                ? ((t.instance = a), Rt(a), a)
                : ((r = n),
                  (a = vm.get(o)) && ((r = D({}, n)), Um(r, a)),
                  (e = e.ownerDocument || e),
                  (a = e.createElement(`script`)),
                  Rt(a),
                  np(a, `link`, r),
                  e.head.appendChild(a),
                  (t.instance = a))
            );
          case `void`:
            return null;
          default:
            throw Error(i(443, t.type));
        }
      else
        t.type === `stylesheet` &&
          !(t.state.loading & 4) &&
          ((r = t.instance), (t.state.loading |= 4), Vm(r, n.precedence, e));
      return t.instance;
    }
    function Vm(e, t, n) {
      for (
        var r = n.querySelectorAll(
            `link[rel="stylesheet"][data-precedence],style[data-precedence]`,
          ),
          i = r.length ? r[r.length - 1] : null,
          a = i,
          o = 0;
        o < r.length;
        o++
      ) {
        var s = r[o];
        if (s.dataset.precedence === t) a = s;
        else if (a !== i) break;
      }
      a
        ? a.parentNode.insertBefore(e, a.nextSibling)
        : ((t = n.nodeType === 9 ? n.head : n),
          t.insertBefore(e, t.firstChild));
    }
    function Hm(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.title ??= t.title));
    }
    function Um(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.integrity ??= t.integrity));
    }
    var Wm = null;
    function Gm(e, t, n) {
      if (Wm === null) {
        var r = new Map(),
          i = (Wm = new Map());
        i.set(n, r);
      } else ((i = Wm), (r = i.get(n)), r || ((r = new Map()), i.set(n, r)));
      if (r.has(e)) return r;
      for (
        r.set(e, null), n = n.getElementsByTagName(e), i = 0;
        i < n.length;
        i++
      ) {
        var a = n[i];
        if (
          !(
            a[jt] ||
            a[wt] ||
            (e === `link` && a.getAttribute(`rel`) === `stylesheet`)
          ) &&
          a.namespaceURI !== `http://www.w3.org/2000/svg`
        ) {
          var o = a.getAttribute(t) || ``;
          o = e + o;
          var s = r.get(o);
          s ? s.push(a) : r.set(o, [a]);
        }
      }
      return r;
    }
    function Km(e, t, n) {
      ((e = e.ownerDocument || e),
        e.head.insertBefore(
          n,
          t === `title` ? e.querySelector(`head > title`) : null,
        ));
    }
    function qm(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (
            typeof t.precedence != `string` ||
            typeof t.href != `string` ||
            t.href === ``
          )
            break;
          return !0;
        case `link`:
          if (
            typeof t.rel != `string` ||
            typeof t.href != `string` ||
            t.href === `` ||
            t.onLoad ||
            t.onError
          )
            break;
          switch (t.rel) {
            case `stylesheet`:
              return (
                (e = t.disabled),
                typeof t.precedence == `string` && e == null
              );
            default:
              return !0;
          }
        case `script`:
          if (
            t.async &&
            typeof t.async != `function` &&
            typeof t.async != `symbol` &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == `string`
          )
            return !0;
      }
      return !1;
    }
    function Jm(e, t) {
      return (
        e === `img` &&
        t.src != null &&
        t.src !== `` &&
        t.onLoad == null &&
        t.loading !== `lazy`
      );
    }
    function Ym(e) {
      return !(e.type === `stylesheet` && !(e.state.loading & 3));
    }
    function Xm(e) {
      return (
        (e.width || 100) *
        (e.height || 100) *
        (typeof devicePixelRatio == `number` ? devicePixelRatio : 1) *
        0.25
      );
    }
    function Zm(e, t) {
      typeof t.decode == `function` &&
        (e.imgCount++,
        t.complete || ((e.imgBytes += Xm(t)), e.suspenseyImages.push(t)),
        (e = rh.bind(e)),
        t.decode().then(e, e));
    }
    function Qm(e, t, n, r) {
      if (
        n.type === `stylesheet` &&
        (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) &&
        !(n.state.loading & 4)
      ) {
        if (n.instance === null) {
          var i = Pm(r.href),
            a = t.querySelector(Fm(i));
          if (a) {
            ((t = a._p),
              typeof t == `object` &&
                t &&
                typeof t.then == `function` &&
                (e.count++, (e = nh.bind(e)), t.then(e, e)),
              (n.state.loading |= 4),
              (n.instance = a),
              Rt(a));
            return;
          }
          ((a = t.ownerDocument || t),
            (r = Im(r)),
            (i = vm.get(i)) && Hm(r, i),
            (a = a.createElement(`link`)),
            Rt(a));
          var o = a;
          ((o._p = new Promise(function (e, t) {
            ((o.onload = e), (o.onerror = t));
          })),
            np(a, `link`, r),
            (n.instance = a));
        }
        (e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(n, t),
          (t = n.state.preload) &&
            !(n.state.loading & 3) &&
            (e.count++,
            (n = nh.bind(e)),
            t.addEventListener(`load`, n),
            t.addEventListener(`error`, n)));
      }
    }
    var $m = 0;
    function eh(e, t) {
      return (
        e.stylesheets && e.count === 0 && ah(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (n) {
              var r = setTimeout(function () {
                if ((e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
                  var t = e.unsuspend;
                  ((e.unsuspend = null), t());
                }
              }, 6e4 + t);
              0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
              var i = setTimeout(
                function () {
                  if (
                    ((e.waitingForImages = !1),
                    e.count === 0 &&
                      (e.stylesheets && ah(e, e.stylesheets), e.unsuspend))
                  ) {
                    var t = e.unsuspend;
                    ((e.unsuspend = null), t());
                  }
                },
                (e.imgBytes > $m ? 50 : 800) + t,
              );
              return (
                (e.unsuspend = n),
                function () {
                  ((e.unsuspend = null), clearTimeout(r), clearTimeout(i));
                }
              );
            }
          : null
      );
    }
    function th(e) {
      if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
        if (e.stylesheets) ah(e, e.stylesheets);
        else if (e.unsuspend) {
          var t = e.unsuspend;
          ((e.unsuspend = null), t());
        }
      }
    }
    function nh() {
      (this.count--, th(this));
    }
    function rh() {
      (this.imgCount--, th(this));
    }
    var ih = null;
    function ah(e, t) {
      ((e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (ih = new Map()),
          t.forEach(oh, e),
          (ih = null),
          nh.call(e)));
    }
    function oh(e, t) {
      if (!(t.state.loading & 4)) {
        var n = ih.get(e);
        if (n) var r = n.get(null);
        else {
          ((n = new Map()), ih.set(e, n));
          for (
            var i = e.querySelectorAll(
                `link[data-precedence],style[data-precedence]`,
              ),
              a = 0;
            a < i.length;
            a++
          ) {
            var o = i[a];
            (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) &&
              (n.set(o.dataset.precedence, o), (r = o));
          }
          r && n.set(null, r);
        }
        ((i = t.instance),
          (o = i.getAttribute(`data-precedence`)),
          (a = n.get(o) || r),
          a === r && n.set(null, i),
          n.set(o, i),
          this.count++,
          (r = nh.bind(this)),
          i.addEventListener(`load`, r),
          i.addEventListener(`error`, r),
          a
            ? a.parentNode.insertBefore(i, a.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(i, e.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var sh = {
      $$typeof: M,
      Provider: null,
      Consumer: null,
      _currentValue: ge,
      _currentValue2: ge,
      _threadCount: 0,
    };
    function ch(e, t, n, r, i, a, o, s, c) {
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
        (this.expirationTimes = pt(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = pt(0)),
        (this.hiddenUpdates = pt(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = i),
        (this.onCaughtError = a),
        (this.onRecoverableError = o),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map()));
    }
    function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
      return (
        (e = new ch(e, t, n, o, c, l, u, d, s)),
        (t = 1),
        !0 === a && (t |= 24),
        (a = Ni(3, null, null, t)),
        (e.current = a),
        (a.stateNode = e),
        (t = Ma()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (a.memoizedState = { element: r, isDehydrated: n, cache: t }),
        ho(a),
        e
      );
    }
    function uh(e) {
      return e ? ((e = ji), e) : ji;
    }
    function dh(e, t, n, r, i, a) {
      ((i = uh(i)),
        r.context === null ? (r.context = i) : (r.pendingContext = i),
        (r = _o(t)),
        (r.payload = { element: n }),
        (a = a === void 0 ? null : a),
        a !== null && (r.callback = a),
        (n = vo(e, r, t)),
        n !== null && (Nd(n, e, t), yo(n, e, t)));
    }
    function fh(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function ph(e, t) {
      (fh(e, t), (e = e.alternate) && fh(e, t));
    }
    function mh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Oi(e, 67108864);
        (t !== null && Nd(t, e, 67108864), ph(e, 67108864));
      }
    }
    function hh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Ad();
        t = yt(t);
        var n = Oi(e, t);
        (n !== null && Nd(n, e, t), ph(e, t));
      }
    }
    var gh = !0;
    function _h(e, t, n, r) {
      var i = F.T;
      F.T = null;
      var a = I.p;
      try {
        ((I.p = 2), yh(e, t, n, r));
      } finally {
        ((I.p = a), (F.T = i));
      }
    }
    function vh(e, t, n, r) {
      var i = F.T;
      F.T = null;
      var a = I.p;
      try {
        ((I.p = 8), yh(e, t, n, r));
      } finally {
        ((I.p = a), (F.T = i));
      }
    }
    function yh(e, t, n, r) {
      if (gh) {
        var i = bh(r);
        if (i === null) (Kf(e, t, r, xh, n), Mh(e, r));
        else if (Ph(i, e, t, n, r)) r.stopPropagation();
        else if ((Mh(e, r), t & 4 && -1 < jh.indexOf(e))) {
          for (; i !== null;) {
            var a = Ft(i);
            if (a !== null)
              switch (a.tag) {
                case 3:
                  if (
                    ((a = a.stateNode), a.current.memoizedState.isDehydrated)
                  ) {
                    var o = st(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
                        var c = 1 << (31 - et(o));
                        ((s.entanglements[1] |= c), (o &= ~c));
                      }
                      (Ef(a), !(Xu & 6) && ((hd = He() + 500), Df(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((s = Oi(a, 2)), s !== null && Nd(s, a, 2), Rd(), ph(a, 2));
              }
            if (((a = bh(r)), a === null && Kf(e, t, r, xh, n), a === i)) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else Kf(e, t, r, null, n);
      }
    }
    function bh(e) {
      return ((e = Cn(e)), Sh(e));
    }
    var xh = null;
    function Sh(e) {
      if (((xh = null), (e = Pt(e)), e !== null)) {
        var t = o(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (((e = s(t)), e !== null)) return e;
            e = null;
          } else if (n === 31) {
            if (((e = c(t)), e !== null)) return e;
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((xh = e), null);
    }
    function Ch(e) {
      switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `fullscreenerror`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `resize`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 8;
        case `message`:
          switch (Ue()) {
            case We:
              return 2;
            case Ge:
              return 8;
            case Ke:
            case qe:
              return 32;
            case Je:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var wh = !1,
      Th = null,
      Eh = null,
      Dh = null,
      Oh = new Map(),
      kh = new Map(),
      Ah = [],
      jh =
        `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
          ` `,
        );
    function Mh(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          Th = null;
          break;
        case `dragenter`:
        case `dragleave`:
          Eh = null;
          break;
        case `mouseover`:
        case `mouseout`:
          Dh = null;
          break;
        case `pointerover`:
        case `pointerout`:
          Oh.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          kh.delete(t.pointerId);
      }
    }
    function Nh(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i],
          }),
          t !== null && ((t = Ft(t)), t !== null && mh(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function Ph(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return ((Th = Nh(Th, e, t, n, r, i)), !0);
        case `dragenter`:
          return ((Eh = Nh(Eh, e, t, n, r, i)), !0);
        case `mouseover`:
          return ((Dh = Nh(Dh, e, t, n, r, i)), !0);
        case `pointerover`:
          var a = i.pointerId;
          return (Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0);
        case `gotpointercapture`:
          return (
            (a = i.pointerId),
            kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)),
            !0
          );
      }
      return !1;
    }
    function Fh(e) {
      var t = Pt(e.target);
      if (t !== null) {
        var n = o(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = s(n)), t !== null)) {
              ((e.blockedOn = t),
                St(e.priority, function () {
                  hh(n);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = c(n)), t !== null)) {
              ((e.blockedOn = t),
                St(e.priority, function () {
                  hh(n);
                }));
              return;
            }
          } else if (
            t === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Ih(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
        var n = bh(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          ((Sn = r), n.target.dispatchEvent(r), (Sn = null));
        } else return ((t = Ft(n)), t !== null && mh(t), (e.blockedOn = n), !1);
        t.shift();
      }
      return !0;
    }
    function Lh(e, t, n) {
      Ih(e) && n.delete(t);
    }
    function Rh() {
      ((wh = !1),
        Th !== null && Ih(Th) && (Th = null),
        Eh !== null && Ih(Eh) && (Eh = null),
        Dh !== null && Ih(Dh) && (Dh = null),
        Oh.forEach(Lh),
        kh.forEach(Lh));
    }
    function zh(e, n) {
      e.blockedOn === n &&
        ((e.blockedOn = null),
        wh ||
          ((wh = !0),
          t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
    }
    var Bh = null;
    function Vh(e) {
      Bh !== e &&
        ((Bh = e),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, function () {
          Bh === e && (Bh = null);
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t],
              r = e[t + 1],
              i = e[t + 2];
            if (typeof r != `function`) {
              if (Sh(r || n) === null) continue;
              break;
            }
            var a = Ft(n);
            a !== null &&
              (e.splice(t, 3),
              (t -= 3),
              Xs(
                a,
                { pending: !0, data: i, method: n.method, action: r },
                r,
                i,
              ));
          }
        }));
    }
    function Hh(e) {
      function t(t) {
        return zh(t, e);
      }
      (Th !== null && zh(Th, e),
        Eh !== null && zh(Eh, e),
        Dh !== null && zh(Dh, e),
        Oh.forEach(t),
        kh.forEach(t));
      for (var n = 0; n < Ah.length; n++) {
        var r = Ah[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < Ah.length && ((n = Ah[0]), n.blockedOn === null);)
        (Fh(n), n.blockedOn === null && Ah.shift());
      if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
        for (r = 0; r < n.length; r += 3) {
          var i = n[r],
            a = n[r + 1],
            o = i[Tt] || null;
          if (typeof a == `function`) o || Vh(n);
          else if (o) {
            var s = null;
            if (a && a.hasAttribute(`formAction`)) {
              if (((i = a), (o = a[Tt] || null))) s = o.formAction;
              else if (Sh(i) !== null) continue;
            } else s = o.action;
            (typeof s == `function`
              ? (n[r + 1] = s)
              : (n.splice(r, 3), (r -= 3)),
              Vh(n));
          }
        }
    }
    function Uh() {
      function e(e) {
        e.canIntercept &&
          e.info === `react-transition` &&
          e.intercept({
            handler: function () {
              return new Promise(function (e) {
                return (i = e);
              });
            },
            focusReset: `manual`,
            scroll: `manual`,
          });
      }
      function t() {
        (i !== null && (i(), (i = null)), r || setTimeout(n, 20));
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e &&
            e.url != null &&
            navigation.navigate(e.url, {
              state: e.getState(),
              info: `react-transition`,
              history: `replace`,
            });
        }
      }
      if (typeof navigation == `object`) {
        var r = !1,
          i = null;
        return (
          navigation.addEventListener(`navigate`, e),
          navigation.addEventListener(`navigatesuccess`, t),
          navigation.addEventListener(`navigateerror`, t),
          setTimeout(n, 100),
          function () {
            ((r = !0),
              navigation.removeEventListener(`navigate`, e),
              navigation.removeEventListener(`navigatesuccess`, t),
              navigation.removeEventListener(`navigateerror`, t),
              i !== null && (i(), (i = null)));
          }
        );
      }
    }
    function Wh(e) {
      this._internalRoot = e;
    }
    ((Gh.prototype.render = Wh.prototype.render =
      function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(i(409));
        var n = t.current;
        dh(n, Ad(), e, t, null, null);
      }),
      (Gh.prototype.unmount = Wh.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            (dh(e.current, 2, null, e, null, null), Rd(), (t[Et] = null));
          }
        }));
    function Gh(e) {
      this._internalRoot = e;
    }
    Gh.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = xt();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
        (Ah.splice(n, 0, e), n === 0 && Fh(e));
      }
    };
    var Kh = n.version;
    if (Kh !== `19.3.0`) throw Error(i(527, Kh, `19.3.0`));
    I.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == `function`
          ? Error(i(188))
          : ((e = Object.keys(e).join(`,`)), Error(i(268, e)));
      return (
        (e = d(t)),
        (e = e === null ? null : p(e)),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var qh = {
      bundleType: 0,
      version: `19.3.0`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: F,
      reconcilerVersion: `19.3.0`,
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Jh.isDisabled && Jh.supportsFiber)
        try {
          ((Ze = Jh.inject(qh)), (Qe = Jh));
        } catch {}
    }
    e.createRoot = function (e, t) {
      if (!a(e)) throw Error(i(299));
      var n = !1,
        r = ``,
        o = yc,
        s = bc,
        c = xc;
      return (
        t != null &&
          (!0 === t.unstable_strictMode && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (o = t.onUncaughtError),
          t.onCaughtError !== void 0 && (s = t.onCaughtError),
          t.onRecoverableError !== void 0 && (c = t.onRecoverableError)),
        (t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh)),
        (e[Et] = t.current),
        Wf(e),
        new Wh(t)
      );
    };
  }),
  g = o((e, t) => {
    function n() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = h()));
  }),
  _ = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,
  v = /^[\\/]{2}/;
function y(e, t) {
  return t + e.replace(/\\/g, `/`);
}
var b = `popstate`;
function x(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `pathname` in e &&
    `search` in e &&
    `hash` in e &&
    `state` in e &&
    `key` in e
  );
}
function S(e = {}) {
  function t(e, t) {
    let n = t.state?.masked,
      { pathname: r, search: i, hash: a } = n || e.location;
    return D(
      ``,
      { pathname: r, search: i, hash: a },
      (t.state && t.state.usr) || null,
      (t.state && t.state.key) || `default`,
      n
        ? {
            pathname: e.location.pathname,
            search: e.location.search,
            hash: e.location.hash,
          }
        : void 0,
    );
  }
  function n(e, t) {
    return typeof t == `string` ? t : O(t);
  }
  return A(t, n, null, e);
}
function C(e, t) {
  if (e === !1 || e == null) throw Error(t);
}
function w(e, t) {
  if (!e) {
    typeof console < `u` && console.warn(t);
    try {
      throw Error(t);
    } catch {}
  }
}
function T() {
  return Math.random().toString(36).substring(2, 10);
}
function E(e, t) {
  return {
    usr: e.state,
    key: e.key,
    idx: t,
    masked: e.mask
      ? { pathname: e.pathname, search: e.search, hash: e.hash }
      : void 0,
  };
}
function D(e, t, n = null, r, i) {
  return {
    pathname: typeof e == `string` ? e : e.pathname,
    search: ``,
    hash: ``,
    ...(typeof t == `string` ? k(t) : t),
    state: n,
    key: (t && t.key) || r || T(),
    mask: i,
  };
}
function O({ pathname: e = `/`, search: t = ``, hash: n = `` }) {
  return (
    t && t !== `?` && (e += t.charAt(0) === `?` ? t : `?` + t),
    n && n !== `#` && (e += n.charAt(0) === `#` ? n : `#` + n),
    e
  );
}
function k(e) {
  let t = {};
  if (e) {
    let n = e.indexOf(`#`);
    n >= 0 && ((t.hash = e.substring(n)), (e = e.substring(0, n)));
    let r = e.indexOf(`?`);
    (r >= 0 && ((t.search = e.substring(r)), (e = e.substring(0, r))),
      e && (t.pathname = e));
  }
  return t;
}
function A(e, t, n, r = {}) {
  let { window: i = document.defaultView, v5Compat: a = !1 } = r,
    o = i.history,
    s = `POP`,
    c = null,
    l = u();
  l ?? ((l = 0), o.replaceState({ ...o.state, idx: l }, ``));
  function u() {
    return (o.state || { idx: null }).idx;
  }
  function d() {
    s = `POP`;
    let e = u(),
      t = e == null ? null : e - l;
    ((l = e), c && c({ action: s, location: h.location, delta: t }));
  }
  function f(e, t) {
    s = `PUSH`;
    let r = x(e) ? e : D(h.location, e, t);
    (n && n(r, e), (l = u() + 1));
    let d = E(r, l),
      f = h.createHref(r.mask || r);
    try {
      o.pushState(d, ``, f);
    } catch (e) {
      if (e instanceof DOMException && e.name === `DataCloneError`) throw e;
      i.location.assign(f);
    }
    a && c && c({ action: s, location: h.location, delta: 1 });
  }
  function p(e, t) {
    s = `REPLACE`;
    let r = x(e) ? e : D(h.location, e, t);
    (n && n(r, e), (l = u()));
    let i = E(r, l),
      d = h.createHref(r.mask || r);
    (o.replaceState(i, ``, d),
      a && c && c({ action: s, location: h.location, delta: 0 }));
  }
  function m(e) {
    return ee(i, e);
  }
  let h = {
    get action() {
      return s;
    },
    get location() {
      return e(i, o);
    },
    listen(e) {
      if (c) throw Error(`A history only accepts one active listener`);
      return (
        i.addEventListener(b, d),
        (c = e),
        () => {
          (i.removeEventListener(b, d), (c = null));
        }
      );
    },
    createHref(e) {
      return t(i, e);
    },
    createURL: m,
    encodeLocation(e) {
      let t = m(e);
      return { pathname: t.pathname, search: t.search, hash: t.hash };
    },
    push: f,
    replace: p,
    go(e) {
      return o.go(e);
    },
  };
  return h;
}
function ee(e, t, n = !1) {
  let r = `http://localhost`;
  (e &&
    (r = e.location.origin === `null` ? e.location.href : e.location.origin),
    C(r, `No window.location.(origin|href) available to create URL`));
  let i = typeof t == `string` ? t : O(t);
  return (
    (i = i.replace(/ $/, `%20`)),
    !n && v.test(i) && (i = r + i),
    new URL(i, r)
  );
}
var te = new URL(`http://localhost`);
function ne(e) {
  if (e.createURL) return e.createURL(`/`);
  try {
    return new URL(e.createHref(`/`), te);
  } catch {
    return te;
  }
}
function j(e, t) {
  return (
    e.origin === t.origin &&
    (e.origin !== `null` || (e.protocol === t.protocol && e.host === t.host))
  );
}
function M(e, t) {
  if (e.startsWith(`//`)) return !0;
  let n = t.protocol.toLowerCase();
  return e.toLowerCase().startsWith(n)
    ? t.host === `` || e.slice(n.length).startsWith(`//`)
    : !1;
}
function re(e) {
  let t = e.replace(/[\t\n\r]/g, ``),
    n = 0;
  for (; t.charCodeAt(n) <= 32;) n++;
  if (((t = t.slice(n)), !_.test(t))) return;
  let r;
  try {
    r = new URL(e, te);
  } catch {
    return;
  }
  if (!M(e, r)) throw Error(`External navigation is not allowed`);
}
function ie(e, t, n, r) {
  let i = null;
  try {
    i = e == null ? null : new URL(e, n);
  } catch {}
  let a = new URL(t, n),
    o = i != null && !j(i, n),
    s = !j(a, n);
  if (r === `reject`) {
    if (o || s) throw Error(`External navigation is not allowed`);
  } else if (s && (i == null || !M(e, i) || !j(i, a)))
    throw Error(`External navigation is not allowed`);
}
var N = c(u(), 1);
function ae(e, t, n = `/`) {
  return oe(e, t, n, !1);
}
function oe(e, t, n, r, i) {
  let a = Te((typeof t == `string` ? k(t) : t).pathname || `/`, n);
  if (a == null) return null;
  let o = i ?? se(e),
    s = null,
    c = we(a);
  for (let e = 0; s == null && e < o.length; ++e) s = ye(o[e], c, r);
  return s;
}
function se(e) {
  let t = ce(e);
  return (ue(t), t);
}
function ce(e, t = [], n = [], r = ``, i = !1) {
  let a = (e, a, o = i, s) => {
    let c = {
      relativePath: s === void 0 ? e.path || `` : s,
      caseSensitive: e.caseSensitive === !0,
      childrenIndex: a,
      route: e,
    };
    if (c.relativePath.startsWith(`/`)) {
      if (!c.relativePath.startsWith(r) && o) return;
      (C(
        c.relativePath.startsWith(r),
        `Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (c.relativePath = c.relativePath.slice(r.length)));
    }
    let l = Ne([r, c.relativePath]),
      u = n.concat(c);
    (e.children &&
      e.children.length > 0 &&
      (C(
        e.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${l}".`,
      ),
      ce(e.children, t, u, l, o)),
      (e.path != null || e.index) &&
        t.push({
          path: l,
          score: _e(l, e.index),
          routesMeta: u.map((e, t) => {
            let [n, r] = Ce(
              e.relativePath,
              e.caseSensitive,
              t === u.length - 1,
            );
            return { ...e, matcher: n, compiledParams: r };
          }),
        }));
  };
  return (
    e.forEach((e, t) => {
      if (e.path === `` || !e.path?.includes(`?`)) a(e, t);
      else for (let n of le(e.path)) a(e, t, !0, n);
    }),
    t
  );
}
function le(e) {
  let t = e.split(`/`);
  if (t.length === 0) return [];
  let [n, ...r] = t,
    i = n.endsWith(`?`),
    a = n.replace(/\?$/, ``);
  if (r.length === 0) return i ? [a, ``] : [a];
  let o = le(r.join(`/`)),
    s = [];
  return (
    s.push(...o.map((e) => (e === `` ? a : [a, e].join(`/`)))),
    i && s.push(...o),
    s.map((t) => (e.startsWith(`/`) && t === `` ? `/` : t))
  );
}
function ue(e) {
  e.sort((e, t) =>
    e.score === t.score
      ? ve(
          e.routesMeta.map((e) => e.childrenIndex),
          t.routesMeta.map((e) => e.childrenIndex),
        )
      : t.score - e.score,
  );
}
var P = /^:[\w-]+$/,
  de = /^:[\w-]+/,
  fe = 3.5,
  pe = 3,
  me = 2,
  he = 1,
  F = 10,
  I = -2,
  ge = (e) => e === `*`;
function _e(e, t) {
  let n = e.split(`/`),
    r = n.length;
  return (
    n.some(ge) && (r += I),
    t && (r += me),
    n
      .filter((e) => !ge(e))
      .reduce(
        (e, t) => e + (P.test(t) ? pe : de.test(t) ? fe : t === `` ? he : F),
        r,
      )
  );
}
function ve(e, t) {
  return e.length === t.length && e.slice(0, -1).every((e, n) => e === t[n])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function ye(e, t, n = !1) {
  let { routesMeta: r } = e,
    i = {},
    a = `/`,
    o = [];
  for (let e = 0; e < r.length; ++e) {
    let s = r[e],
      c = e === r.length - 1,
      l = a === `/` ? t : t.slice(a.length) || `/`,
      u = { path: s.relativePath, caseSensitive: s.caseSensitive, end: c },
      d =
        s.matcher && s.compiledParams
          ? Se(u, l, s.matcher, s.compiledParams)
          : xe(u, l),
      f = s.route;
    if (
      (!d &&
        c &&
        n &&
        !r[r.length - 1].route.index &&
        (d = xe(
          { path: s.relativePath, caseSensitive: s.caseSensitive, end: !1 },
          l,
        )),
      !d)
    )
      return null;
    (Object.assign(i, d.params),
      o.push({
        params: i,
        pathname: Ne([a, d.pathname]),
        pathnameBase: Fe(Ne([a, d.pathnameBase])),
        route: f,
      }),
      d.pathnameBase !== `/` && (a = Ne([a, d.pathnameBase])));
  }
  return o;
}
var be = 12;
function xe(e, t) {
  typeof e == `string` && (e = { path: e, caseSensitive: !1, end: !0 });
  let { path: n } = e,
    r = 0;
  for (let e = n.indexOf(`?`); e !== -1; e = n.indexOf(`?`, e + 1))
    if (++r > be)
      throw Error(
        `Path pattern ${JSON.stringify(n)} exceeds the limit of ${be} optional segments.`,
      );
  let [i, a] = Ce(n, e.caseSensitive, e.end);
  return Se(e, t, i, a);
}
function Se(e, t, n, r) {
  let i = t.match(n);
  if (!i) return null;
  let a = i[0],
    o = Pe(a, 1),
    s = i.slice(1);
  return {
    params: r.reduce((e, { paramName: t, isOptional: n }, r) => {
      if (t === `*`) {
        let e = s[r] || ``;
        o = Pe(a.slice(0, a.length - e.length), 1);
      }
      let i = s[r];
      return ((e[t] = n && !i ? void 0 : (i || ``).replace(/%2F/g, `/`)), e);
    }, {}),
    pathname: a,
    pathnameBase: o,
    pattern: e,
  };
}
function Ce(e, t = !1, n = !0) {
  w(
    e === `*` || !e.endsWith(`*`) || e.endsWith(`/*`),
    `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, `/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, `/*`)}".`,
  );
  let r = [],
    i =
      `^` +
      e
        .replace(/\/*\*?$/, ``)
        .replace(/^\/*/, `/`)
        .replace(/[\\.*+^${}|()[\]]/g, `\\$&`)
        .replace(/\/:([\w-]+)(\?)?/g, (e, t, n, i, a) => {
          if ((r.push({ paramName: t, isOptional: n != null }), n)) {
            let t = a.charAt(i + e.length);
            return t && t !== `/` ? `/([^\\/]*)` : `(?:/([^\\/]*))?`;
          }
          return `/([^\\/]+)`;
        })
        .replace(/\/((?:[^/?()[\]*^\\]|\\.)+)\?(?=\/|$|\()/g, `(?:/$1)?`);
  return (
    e.endsWith(`*`)
      ? (r.push({ paramName: `*` }),
        (i += e === `*` || e === `/*` ? `(.*)$` : `(?:\\/(.+)|\\/*)$`))
      : n
        ? (i += `\\/*$`)
        : e !== `` && e !== `/` && (i += `(?:(?=\\/|$))`),
    [new RegExp(i, t ? void 0 : `i`), r]
  );
}
function we(e) {
  try {
    return e
      .split(`/`)
      .map((e) => decodeURIComponent(e).replace(/\//g, `%2F`))
      .join(`/`);
  } catch (t) {
    return (
      w(
        !1,
        `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`,
      ),
      e
    );
  }
}
function Te(e, t) {
  if (t === `/`) return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith(`/`) ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== `/` ? null : e.slice(n) || `/`;
}
function Ee(e, t = `/`) {
  let {
      pathname: n,
      search: r = ``,
      hash: i = ``,
    } = typeof e == `string` ? k(e) : e,
    a;
  return (
    n
      ? ((n = Me(n)),
        (a =
          n.startsWith(`/`) || n.startsWith(`\\`)
            ? De(n.substring(1), `/`)
            : De(n, t)))
      : (a = t),
    { pathname: a, search: Ie(r), hash: Le(i) }
  );
}
function De(e, t) {
  let n = Pe(t).split(`/`);
  return (
    e.split(`/`).forEach((e) => {
      e === `..` ? n.length > 1 && n.pop() : e !== `.` && n.push(e);
    }),
    n.length > 1 ? n.join(`/`) : `/`
  );
}
function Oe(e, t, n, r) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function ke(e) {
  return e.filter(
    (e, t) => t === 0 || (e.route.path && e.route.path.length > 0),
  );
}
function Ae(e) {
  let t = ke(e);
  return t.map((e, n) => (n === t.length - 1 ? e.pathname : e.pathnameBase));
}
function je(e, t, n, r = !1) {
  let i;
  typeof e == `string`
    ? (i = k(e))
    : ((i = { ...e }),
      C(
        !i.pathname || !i.pathname.includes(`?`),
        Oe(`?`, `pathname`, `search`, i),
      ),
      C(
        !i.pathname || !i.pathname.includes(`#`),
        Oe(`#`, `pathname`, `hash`, i),
      ),
      C(!i.search || !i.search.includes(`#`), Oe(`#`, `search`, `hash`, i)));
  let a = e === `` || i.pathname === ``,
    o = a ? `/` : i.pathname,
    s;
  if (o == null) s = n;
  else {
    let e = t.length - 1;
    if (!r && o.startsWith(`..`)) {
      let t = o.split(`/`);
      for (; t[0] === `..`;) (t.shift(), --e);
      i.pathname = t.join(`/`);
    }
    s = e >= 0 ? t[e] : `/`;
  }
  let c = Ee(i, s),
    l = o && o !== `/` && o.endsWith(`/`),
    u = (a || o === `.`) && n.endsWith(`/`);
  return (!c.pathname.endsWith(`/`) && (l || u) && (c.pathname += `/`), c);
}
var Me = (e) => e.replace(/[\\/]{2,}/g, `/`),
  Ne = (e) => Me(e.join(`/`));
function Pe(e, t = 0) {
  let n = e.length;
  for (; n > t && e.charCodeAt(n - 1) === 47;) n--;
  return n === e.length ? e : e.slice(0, n);
}
var Fe = (e) => Pe(e).replace(/^\/*/, `/`),
  Ie = (e) => (!e || e === `?` ? `` : e.startsWith(`?`) ? e : `?` + e),
  Le = (e) => (!e || e === `#` ? `` : e.startsWith(`#`) ? e : `#` + e),
  Re = class {
    status;
    statusText;
    data;
    error;
    internal;
    constructor(e, t, n, r = !1) {
      ((this.status = e),
        (this.statusText = t || ``),
        (this.internal = r),
        n instanceof Error
          ? ((this.data = n.toString()), (this.error = n))
          : (this.data = n));
    }
  };
function ze(e) {
  return (
    e != null &&
    typeof e.status == `number` &&
    typeof e.statusText == `string` &&
    typeof e.internal == `boolean` &&
    `data` in e
  );
}
function Be(e) {
  return Ne(e.map((e) => e.route.path).filter(Boolean)) || `/`;
}
var Ve =
  typeof window < `u` &&
  window.document !== void 0 &&
  window.document.createElement !== void 0;
function He(e, t) {
  let n = e;
  if (typeof n != `string` || !_.test(n))
    return { absoluteURL: void 0, isExternal: !1, to: n };
  let r = n,
    i = !1;
  if (Ve)
    try {
      let e = new URL(window.location.href),
        r = v.test(n) ? new URL(y(n, e.protocol)) : new URL(n),
        a = Te(r.pathname, t);
      r.origin === e.origin && a != null
        ? (n = a + r.search + r.hash)
        : (i = !0);
    } catch {
      w(
        !1,
        `<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: r, isExternal: i, to: n };
}
var Ue = [`POST`, `PUT`, `PATCH`, `DELETE`];
new Set(Ue);
var We = [`GET`, ...Ue];
new Set(We);
var Ge = [
  `about:`,
  `blob:`,
  `chrome:`,
  `chrome-untrusted:`,
  `content:`,
  `data:`,
  `devtools:`,
  `file:`,
  `filesystem:`,
  `javascript:`,
];
function Ke(e) {
  try {
    return Ge.includes(new URL(e).protocol);
  } catch {
    return !1;
  }
}
var qe = N.createContext(null);
qe.displayName = `DataRouter`;
var Je = N.createContext(null);
Je.displayName = `DataRouterState`;
var Ye = N.createContext(null);
Ye.displayName = `DataRouterData`;
var Xe = N.createContext(null);
Xe.displayName = `DataRouterNavigation`;
var Ze = N.createContext(!1),
  Qe = N.createContext(!1);
function $e() {
  return N.useContext(Ze);
}
var et = N.createContext({ isTransitioning: !1 });
et.displayName = `ViewTransition`;
var tt = N.createContext(null);
tt.displayName = `Fetchers`;
var nt = N.createContext(null);
nt.displayName = `Await`;
var rt = N.createContext(null);
rt.displayName = `Navigation`;
var it = N.createContext(null);
it.displayName = `Location`;
var at = N.createContext({ outlet: null, matches: [], isDataRoute: !1 });
at.displayName = `Route`;
var ot = N.createContext(!1);
ot.displayName = `IsDataRoute`;
var st = N.createContext(void 0);
st.displayName = `RouteId`;
var ct = N.createContext(null);
ct.displayName = `RouteError`;
var lt = `REACT_ROUTER_ERROR`,
  ut = `REDIRECT`,
  dt = `ROUTE_ERROR_RESPONSE`;
function ft(e) {
  if (e.startsWith(`${lt}:${ut}:{`))
    try {
      let t = JSON.parse(e.slice(28));
      if (
        typeof t == `object` &&
        t &&
        typeof t.status == `number` &&
        typeof t.statusText == `string` &&
        typeof t.location == `string` &&
        typeof t.reloadDocument == `boolean` &&
        typeof t.replace == `boolean`
      )
        return t;
    } catch {}
}
function pt(e) {
  if (e.startsWith(`${lt}:${dt}:{`))
    try {
      let t = JSON.parse(e.slice(40));
      if (
        typeof t == `object` &&
        t &&
        typeof t.status == `number` &&
        typeof t.statusText == `string`
      )
        return new Re(t.status, t.statusText, t.data);
    } catch {}
}
function mt(e, { relative: t } = {}) {
  C(ht(), `useHref() may be used only in the context of a <Router> component.`);
  let { basename: n, navigator: r } = N.useContext(rt),
    { hash: i, pathname: a, search: o } = St(e, { relative: t }),
    s = a;
  return (
    n !== `/` && (s = a === `/` ? n : Ne([n, a])),
    r.createHref({ pathname: s, search: o, hash: i })
  );
}
function ht() {
  return N.useContext(it) != null;
}
function gt() {
  return (
    C(
      ht(),
      `useLocation() may be used only in the context of a <Router> component.`,
    ),
    N.useContext(it).location
  );
}
var _t = `You should call navigate() in a React.useEffect(), not when your component is first rendered.`;
function vt() {
  return N.useContext(ot) ? Rt() : yt();
}
function yt() {
  C(
    ht(),
    `useNavigate() may be used only in the context of a <Router> component.`,
  );
  let e = N.useContext(qe),
    { basename: t, navigator: n } = N.useContext(rt),
    { matches: r } = N.useContext(at),
    { pathname: i } = gt(),
    a = JSON.stringify(Ae(r)),
    o = N.useRef(!1);
  return (
    N.useLayoutEffect(() => {
      o.current = !0;
    }),
    N.useCallback(
      (r, s = {}) => {
        if ((w(o.current, _t), !o.current)) return;
        if (typeof r == `number`) {
          n.go(r);
          return;
        }
        let c = je(r, JSON.parse(a), i, s.relative === `path`);
        (e == null &&
          t !== `/` &&
          (c.pathname = c.pathname === `/` ? t : Ne([t, c.pathname])),
          ie(typeof r == `string` ? r : O(r), n.createHref(c), ne(n), `reject`),
          (s.replace ? n.replace : n.push)(c, s.state, s));
      },
      [t, n, a, i, e],
    )
  );
}
var bt = N.createContext(null);
function xt(e) {
  let t = N.useContext(at).outlet;
  return N.useMemo(
    () => t && N.createElement(bt.Provider, { value: e }, t),
    [t, e],
  );
}
function St(e, { relative: t } = {}) {
  let { matches: n } = N.useContext(at),
    { pathname: r } = gt(),
    i = JSON.stringify(Ae(n));
  return N.useMemo(() => je(e, JSON.parse(i), r, t === `path`), [e, i, r, t]);
}
function Ct(e, t) {
  return wt(e, t);
}
function wt(e, t, n) {
  C(
    ht(),
    `useRoutes() may be used only in the context of a <Router> component.`,
  );
  let { navigator: r } = N.useContext(rt),
    { matches: i } = N.useContext(at),
    a = i[i.length - 1],
    o = a ? a.params : {};
  a && a.pathname;
  let s = a ? a.pathnameBase : `/`;
  a && a.route;
  let c = gt(),
    l;
  if (t) {
    let e = typeof t == `string` ? k(t) : t;
    (C(
      s === `/` || e.pathname?.startsWith(s),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${s}" but pathname "${e.pathname}" was given in the \`location\` prop.`,
    ),
      (l = e));
  } else l = c;
  let u = l.pathname || `/`,
    d = u;
  if (s !== `/`) {
    let e = s.replace(/^\//, ``).split(`/`);
    d = `/` + u.replace(/^\//, ``).split(`/`).slice(e.length).join(`/`);
  }
  let f;
  f = n
    ? n.state.matches.length
      ? n.state.matches.map((e) =>
          Object.assign(e, { route: n.manifest[e.route.id] || e.route }),
        )
      : n.router.match(n.state.location)
    : ae(e, { pathname: d });
  let p = jt(
    f &&
      f.map((e) =>
        Object.assign({}, e, {
          params: Object.assign({}, o, e.params),
          pathname: Ne([
            s,
            r.encodeLocation
              ? r.encodeLocation(
                  e.pathname
                    .replace(/%/g, `%25`)
                    .replace(/\?/g, `%3F`)
                    .replace(/#/g, `%23`),
                ).pathname
              : e.pathname,
          ]),
          pathnameBase:
            e.pathnameBase === `/`
              ? s
              : Ne([
                  s,
                  r.encodeLocation
                    ? r.encodeLocation(
                        e.pathnameBase
                          .replace(/%/g, `%25`)
                          .replace(/\?/g, `%3F`)
                          .replace(/#/g, `%23`),
                      ).pathname
                    : e.pathnameBase,
                ]),
        }),
      ),
    i,
    n,
  );
  return t && p
    ? N.createElement(
        it.Provider,
        {
          value: {
            location: {
              pathname: `/`,
              search: ``,
              hash: ``,
              state: null,
              key: `default`,
              mask: void 0,
              ...l,
            },
            navigationType: `POP`,
          },
        },
        p,
      )
    : p;
}
function Tt() {
  let e = Lt();
  N.useContext(Qe);
  let t = ze(e)
      ? `${e.status} ${e.statusText}`
      : e instanceof Error
        ? e.message
        : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null;
  return N.createElement(
    N.Fragment,
    null,
    N.createElement(`h2`, null, `Unexpected Application Error!`),
    N.createElement(`h3`, { style: { fontStyle: `italic` } }, t),
    n
      ? N.createElement(
          `pre`,
          {
            style: {
              padding: `0.5rem`,
              backgroundColor: `rgba(200,200,200, 0.5)`,
            },
          },
          n,
        )
      : null,
    null,
  );
}
var Et = N.createElement(Tt, null),
  Dt = class extends N.Component {
    constructor(e) {
      (super(e),
        (this.state = {
          location: e.location,
          revalidation: e.revalidation,
          error: e.error,
        }));
    }
    static contextType = Ze;
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    static getDerivedStateFromProps(e, t) {
      return t.location !== e.location ||
        (t.revalidation !== `idle` && e.revalidation === `idle`)
        ? { error: e.error, location: e.location, revalidation: e.revalidation }
        : {
            error: e.error === void 0 ? t.error : e.error,
            location: t.location,
            revalidation: e.revalidation || t.revalidation,
          };
    }
    componentDidCatch(e, t) {
      this.props.onError
        ? this.props.onError(e, t)
        : console.error(
            `React Router caught the following error during render`,
            e,
          );
    }
    render() {
      let e = this.state.error;
      if (
        this.context &&
        typeof e == `object` &&
        e &&
        `digest` in e &&
        typeof e.digest == `string`
      ) {
        let t = pt(e.digest);
        t && (e = t);
      }
      let t =
        e === void 0
          ? this.props.children
          : N.createElement(
              at.Provider,
              { value: this.props.routeContext },
              N.createElement(
                ot.Provider,
                { value: this.props.routeContext.isDataRoute },
                N.createElement(
                  st.Provider,
                  {
                    value:
                      this.props.routeContext.matches[
                        this.props.routeContext.matches.length - 1
                      ]?.route.id,
                  },
                  N.createElement(ct.Provider, {
                    value: e,
                    children: this.props.component,
                  }),
                ),
              ),
            );
      return this.context ? N.createElement(kt, { error: e }, t) : t;
    }
  },
  Ot = new WeakMap();
function kt({ children: e, error: t }) {
  let { basename: n, navigator: r } = N.useContext(rt);
  if (
    typeof t == `object` &&
    t &&
    `digest` in t &&
    typeof t.digest == `string`
  ) {
    let e = ft(t.digest);
    if (e) {
      let i = Ot.get(t);
      if (i) throw i;
      let a = He(e.location, n),
        o = a.absoluteURL || a.to;
      if ((ie(e.location, o, ne(r), `allow-explicit`), Ke(o)))
        throw Error(`Invalid redirect location`);
      if (Ve && !Ot.get(t)) {
        if (a.isExternal || e.reloadDocument) window.location.href = o;
        else {
          let n = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(a.to, {
              replace: e.replace,
            }),
          );
          throw (Ot.set(t, n), n);
        }
      }
      return N.createElement(`meta`, {
        httpEquiv: `refresh`,
        content: `0;url=${o}`,
      });
    }
  }
  return e;
}
function At({ routeContext: e, match: t, children: n }) {
  let r = N.useContext(qe);
  return (
    r &&
      r.static &&
      r.staticContext &&
      (t.route.errorElement || t.route.ErrorBoundary) &&
      (r.staticContext._deepestRenderedBoundaryId = t.route.id),
    N.createElement(
      at.Provider,
      { value: e },
      N.createElement(
        ot.Provider,
        { value: e.isDataRoute },
        N.createElement(st.Provider, { value: t.route.id }, n),
      ),
    )
  );
}
function jt(e, t = [], n) {
  let r = n?.state;
  if (e == null) {
    if (!r) return null;
    if (r.errors) e = r.matches;
    else if (t.length === 0 && !r.initialized && r.matches.length > 0)
      e = r.matches;
    else return null;
  }
  let i = e,
    a = r?.errors;
  if (a != null) {
    let e = i.findIndex((e) => e.route.id && a?.[e.route.id] !== void 0);
    (C(
      e >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`,
    ),
      (i = i.slice(0, Math.min(i.length, e + 1))));
  }
  let o = !1,
    s = -1;
  if (n && r) {
    o = r.renderFallback;
    for (let e = 0; e < i.length; e++) {
      let t = i[e];
      if (
        ((t.route.HydrateFallback || t.route.hydrateFallbackElement) && (s = e),
        t.route.id)
      ) {
        let { loaderData: e, errors: a } = r,
          c =
            t.route.loader &&
            !e.hasOwnProperty(t.route.id) &&
            (!a || a[t.route.id] === void 0);
        if (t.route.lazy || c) {
          (n.isStatic && (o = !0), (i = s >= 0 ? i.slice(0, s + 1) : [i[0]]));
          break;
        }
      }
    }
  }
  let c = n?.onError,
    l =
      r && c
        ? (e, t) => {
            c(e, {
              location: r.location,
              params: r.matches?.[0]?.params ?? {},
              pattern: Be(r.matches),
              errorInfo: t,
            });
          }
        : void 0;
  return i.reduceRight((e, n, c) => {
    let u,
      d = !1,
      f = null,
      p = null;
    r &&
      ((u = a && n.route.id ? a[n.route.id] : void 0),
      (f = n.route.errorElement || Et),
      o &&
        (s < 0 && c === 0
          ? (Bt(
              `route-fallback`,
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (d = !0),
            (p = null))
          : s === c &&
            ((d = !0), (p = n.route.hydrateFallbackElement || null))));
    let m = t.concat(i.slice(0, c + 1)),
      h = () => {
        let t;
        return (
          (t = u
            ? f
            : d
              ? p
              : n.route.Component
                ? N.createElement(n.route.Component, null)
                : n.route.element
                  ? n.route.element
                  : e),
          N.createElement(At, {
            match: n,
            routeContext: { outlet: e, matches: m, isDataRoute: r != null },
            children: t,
          })
        );
      };
    return r && (n.route.ErrorBoundary || n.route.errorElement || c === 0)
      ? N.createElement(Dt, {
          location: r.location,
          revalidation: r.revalidation,
          component: f,
          error: u,
          children: h(),
          routeContext: { outlet: null, matches: m, isDataRoute: !0 },
          onError: l,
        })
      : h();
  }, null);
}
function Mt(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Nt(e) {
  let t = N.useContext(qe);
  return (C(t, Mt(e)), t);
}
function Pt(e) {
  let t = N.useContext(Je);
  return (C(t, Mt(e)), t);
}
function Ft(e) {
  let t = N.useContext(Ye);
  return (C(t, Mt(e)), t);
}
function It(e) {
  let t = N.useContext(st);
  return (
    C(t, `${e} can only be used on routes that contain a unique "id"`),
    t
  );
}
function Lt() {
  let e = N.useContext(ct),
    t = Ft(`useRouteError`),
    n = It(`useRouteError`);
  return e === void 0 ? t.errors?.[n] : e;
}
function Rt() {
  let { router: e } = Nt(`useNavigate`),
    t = It(`useNavigate`),
    n = N.useRef(!1);
  return (
    N.useLayoutEffect(() => {
      n.current = !0;
    }),
    N.useCallback(
      async (r, i = {}) => {
        (w(n.current, _t),
          n.current &&
            (typeof r == `number`
              ? await e.navigate(r)
              : await e.navigate(r, { fromRouteId: t, ...i })));
      },
      [e, t],
    )
  );
}
var zt = {};
function Bt(e, t, n) {
  !t && !zt[e] && ((zt[e] = !0), w(!1, n));
}
function Vt(e, t) {
  if (e === !1 || e == null) throw Error(t);
}
function Ht(e, t, n) {
  let r =
    typeof e == `string`
      ? new URL(
          e,
          n ??
            (typeof window > `u`
              ? `server://singlefetch/`
              : window.location.origin),
        )
      : new URL(e);
  return (
    n && r.origin !== n && (r = new URL(r.pathname + r.search + r.hash, n)),
    r.pathname.endsWith(`/`)
      ? (r.pathname = `${r.pathname}_.${t}`)
      : (r.pathname = `${r.pathname}.${t}`),
    r
  );
}
async function Ut(e, t) {
  if (e.id in t) return t[e.id];
  try {
    let n = await import(e.module);
    return ((t[e.id] = n), n);
  } catch (t) {
    return (
      console.error(
        `Error loading route module \`${e.module}\`, reloading page...`,
      ),
      console.error(t),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function Wt(e) {
  return e != null && typeof e.page == `string`;
}
function Gt(e) {
  return e == null
    ? !1
    : e.href == null
      ? e.rel === `preload` &&
        typeof e.imageSrcSet == `string` &&
        typeof e.imageSizes == `string`
      : typeof e.rel == `string` && typeof e.href == `string`;
}
async function Kt(e, t, n) {
  return Zt(
    (
      await Promise.all(
        e.map(async (e) => {
          let r = t.routes[e.route.id];
          if (r) {
            let e = await Ut(r, n);
            return e.links ? e.links() : [];
          }
          return [];
        }),
      )
    )
      .flat(1)
      .filter(Gt)
      .filter((e) => e.rel === `stylesheet` || e.rel === `preload`)
      .map((e) =>
        e.rel === `stylesheet`
          ? { ...e, rel: `prefetch`, as: `style` }
          : { ...e, rel: `prefetch` },
      ),
  );
}
function qt(e, t, n, r, i, a) {
  let o = (e, t) => !n[t] || e.route.id !== n[t].route.id,
    s = (e, t) =>
      n[t].pathname !== e.pathname ||
      (n[t].route.path?.endsWith(`*`) && n[t].params[`*`] !== e.params[`*`]);
  return a === `assets`
    ? t.filter((e, t) => o(e, t) || s(e, t))
    : a === `data`
      ? t.filter((t, a) => {
          let c = r.routes[t.route.id];
          if (!c || !c.hasLoader) return !1;
          if (o(t, a) || s(t, a)) return !0;
          if (t.route.shouldRevalidate) {
            let r = t.route.shouldRevalidate({
              currentUrl: new URL(
                i.pathname + i.search + i.hash,
                window.origin,
              ),
              currentParams: n[0]?.params || {},
              nextUrl: new URL(e, window.origin),
              nextParams: t.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof r == `boolean`) return r;
          }
          return !0;
        })
      : [];
}
function Jt(e, t, { includeHydrateFallback: n } = {}) {
  return Yt(
    e
      .map((e) => {
        let r = t.routes[e.route.id];
        if (!r) return [];
        let i = [r.module];
        return (
          r.clientActionModule && (i = i.concat(r.clientActionModule)),
          r.clientLoaderModule && (i = i.concat(r.clientLoaderModule)),
          n &&
            r.hydrateFallbackModule &&
            (i = i.concat(r.hydrateFallbackModule)),
          r.imports && (i = i.concat(r.imports)),
          i
        );
      })
      .flat(1),
  );
}
function Yt(e) {
  return [...new Set(e)];
}
function Xt(e) {
  let t = {},
    n = Object.keys(e).sort();
  for (let r of n) t[r] = e[r];
  return t;
}
function Zt(e, t) {
  let n = new Set(),
    r = new Set(t);
  return e.reduce((e, i) => {
    if (t && !Wt(i) && i.as === `script` && i.href && r.has(i.href)) return e;
    let a = JSON.stringify(Xt(i));
    return (n.has(a) || (n.add(a), e.push({ key: a, link: i })), e);
  }, []);
}
var Qt = N.createContext(void 0);
Qt.displayName = `FrameworkContext`;
function $t() {
  let e = N.useContext(Qt);
  return (
    Vt(e, `You must render this element inside a <HydratedRouter> element`),
    e
  );
}
function en(e, t) {
  let n = N.useContext(Qt),
    [r, i] = N.useState(!1),
    [a, o] = N.useState(!1),
    {
      onFocus: s,
      onBlur: c,
      onMouseEnter: l,
      onMouseLeave: u,
      onTouchStart: d,
    } = t,
    f = N.useRef(null);
  (N.useEffect(() => {
    if ((e === `render` && o(!0), e === `viewport`)) {
      let e = new IntersectionObserver(
        (e) => {
          e.forEach((e) => {
            o(e.isIntersecting);
          });
        },
        { threshold: 0.5 },
      );
      return (
        f.current && e.observe(f.current),
        () => {
          e.disconnect();
        }
      );
    }
  }, [e]),
    N.useEffect(() => {
      if (r) {
        let e = setTimeout(() => {
          o(!0);
        }, 100);
        return () => {
          clearTimeout(e);
        };
      }
    }, [r]));
  let p = () => {
      i(!0);
    },
    m = () => {
      (i(!1), o(!1));
    };
  return n
    ? e === `intent`
      ? [
          a,
          f,
          {
            onFocus: tn(s, p),
            onBlur: tn(c, m),
            onMouseEnter: tn(l, p),
            onMouseLeave: tn(u, m),
            onTouchStart: tn(d, p),
          },
        ]
      : [a, f, {}]
    : [!1, f, {}];
}
function tn(e, t) {
  return (n) => {
    (e && e(n), n.defaultPrevented || t(n));
  };
}
function nn({ page: e, ...t }) {
  let n = $e(),
    { nonce: r } = $t(),
    { router: i } = Nt(`PrefetchPageLinks`),
    a = N.useMemo(() => i.match(e), [i, i.routes, e]);
  return a
    ? (t.nonce == null && r && (t = { ...t, nonce: r }),
      n
        ? N.createElement(an, { page: e, matches: a, ...t })
        : N.createElement(on, { page: e, matches: a, ...t }))
    : null;
}
function rn(e) {
  let { manifest: t, routeModules: n } = $t(),
    [r, i] = N.useState([]);
  return (
    N.useEffect(() => {
      let r = !1;
      return (
        Kt(e, t, n).then((e) => {
          r || i(e);
        }),
        () => {
          r = !0;
        }
      );
    }, [e, t, n]),
    r
  );
}
function an({ page: e, matches: t, ...n }) {
  let r = gt(),
    { unstable_apiServerOrigin: i } = $t(),
    a = N.useMemo(() => {
      if (e === r.pathname + r.search + r.hash) return [];
      let n = Ht(e, `rsc`, i),
        a = !1,
        o = [];
      for (let e of t)
        typeof e.route.shouldRevalidate == `function`
          ? (a = !0)
          : o.push(e.route.id);
      return (
        a && o.length > 0 && n.searchParams.set(`_routes`, o.join(`,`)),
        [i ? n.toString() : n.pathname + n.search]
      );
    }, [e, r, t, i]);
  return N.createElement(
    N.Fragment,
    null,
    a.map((e) =>
      N.createElement(`link`, {
        key: e,
        rel: `prefetch`,
        as: `fetch`,
        href: e,
        ...n,
      }),
    ),
  );
}
function on({ page: e, matches: t, ...n }) {
  let r = gt(),
    { manifest: i, routeModules: a, unstable_apiServerOrigin: o } = $t(),
    { matches: s } = Pt(`PrefetchPageLinks`),
    { loaderData: c } = Ft(`PrefetchPageLinks`),
    l = N.useMemo(() => qt(e, t, s, i, r, `data`), [e, t, s, i, r]),
    u = N.useMemo(() => qt(e, t, s, i, r, `assets`), [e, t, s, i, r]),
    d = N.useMemo(() => {
      if (e === r.pathname + r.search + r.hash) return [];
      let n = new Set(),
        s = !1;
      if (
        (t.forEach((e) => {
          let t = i.routes[e.route.id];
          t &&
            t.hasLoader &&
            ((!l.some((t) => t.route.id === e.route.id) &&
              e.route.id in c &&
              a[e.route.id]?.shouldRevalidate) ||
            t.hasClientLoader
              ? (s = !0)
              : n.add(e.route.id));
        }),
        n.size === 0)
      )
        return [];
      let u = Ht(e, `data`, o);
      return (
        s &&
          n.size > 0 &&
          u.searchParams.set(
            `_routes`,
            t
              .filter((e) => n.has(e.route.id))
              .map((e) => e.route.id)
              .join(`,`),
          ),
        [o ? u.toString() : u.pathname + u.search]
      );
    }, [c, r, i, l, t, e, a, o]),
    f = N.useMemo(() => Jt(u, i), [u, i]),
    p = rn(u);
  return N.createElement(
    N.Fragment,
    null,
    d.map((e) =>
      N.createElement(`link`, {
        key: e,
        rel: `prefetch`,
        as: `fetch`,
        href: e,
        ...n,
      }),
    ),
    f.map((e) =>
      N.createElement(`link`, { key: e, rel: `modulepreload`, href: e, ...n }),
    ),
    p.map(({ key: e, link: t }) =>
      N.createElement(`link`, {
        key: e,
        nonce: n.nonce,
        ...t,
        crossOrigin: t.crossOrigin ?? n.crossOrigin,
      }),
    ),
  );
}
function sn(...e) {
  return (t) => {
    e.forEach((e) => {
      typeof e == `function` ? e(t) : e != null && (e.current = t);
    });
  };
}
N.memo(cn);
function cn({
  routes: e,
  manifest: t,
  state: n,
  isStatic: r,
  onError: i,
  discoveryRuntime: a,
}) {
  let o = N.useContext(qe);
  return (
    C(
      o,
      `You must render this element inside a <DataRouterContext.Provider> element`,
    ),
    N.useEffect(() => {
      n.initialized && a?.markReady();
    }, [n.initialized, a]),
    wt(e, void 0, {
      router: o.router,
      manifest: t,
      state: n,
      isStatic: r,
      onError: i,
    })
  );
}
function ln({ to: e, replace: t, state: n, relative: r }) {
  C(
    ht(),
    `<Navigate> may be used only in the context of a <Router> component.`,
  );
  let { static: i, navigator: a } = N.useContext(rt);
  w(
    !i,
    `<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`,
  );
  let { matches: o } = N.useContext(at),
    { pathname: s } = gt(),
    c = vt(),
    l = je(e, Ae(o), s, r === `path`);
  ie(typeof e == `string` ? e : O(e), a.createHref(l), ne(a), `reject`);
  let u = JSON.stringify(l);
  return (
    N.useEffect(() => {
      c(JSON.parse(u), { replace: t, state: n, relative: r });
    }, [c, u, r, t, n]),
    null
  );
}
function un(e) {
  return xt(e.context);
}
function dn(e) {
  C(
    !1,
    `A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`,
  );
}
function fn({
  basename: e = `/`,
  children: t = null,
  location: n,
  navigationType: r = `POP`,
  navigator: i,
  static: a = !1,
  useTransitions: o,
}) {
  C(
    !ht(),
    `You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`,
  );
  let s = e.replace(/^\/*/, `/`),
    c = N.useMemo(
      () => ({
        basename: s,
        navigator: i,
        static: a,
        useTransitions: o,
        future: {},
      }),
      [s, i, a, o],
    );
  typeof n == `string` && (n = k(n));
  let {
      pathname: l = `/`,
      search: u = ``,
      hash: d = ``,
      state: f = null,
      key: p = `default`,
      mask: m,
    } = n,
    h = N.useMemo(() => {
      let e = Te(l, s);
      return e == null
        ? null
        : {
            location: {
              pathname: e,
              search: u,
              hash: d,
              state: f,
              key: p,
              mask: m,
            },
            navigationType: r,
          };
    }, [s, l, u, d, f, p, r, m]);
  return (
    w(
      h != null,
      `<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    h == null
      ? null
      : N.createElement(
          rt.Provider,
          { value: c },
          N.createElement(it.Provider, { children: t, value: h }),
        )
  );
}
function pn({ children: e, location: t }) {
  return Ct(mn(e), t);
}
N.Component;
function mn(e, t = []) {
  let n = [];
  return (
    N.Children.forEach(e, (e, r) => {
      if (!N.isValidElement(e)) return;
      let i = [...t, r];
      if (e.type === N.Fragment) {
        n.push.apply(n, mn(e.props.children, i));
        return;
      }
      C(
        e.type === dn,
        `[${typeof e.type == `string` ? e.type : e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      );
      let a = e.props;
      C(!a.index || !a.children, `An index route cannot have child routes.`);
      let o = {
        id: a.id || i.join(`-`),
        caseSensitive: a.caseSensitive,
        element: a.element,
        Component: a.Component,
        index: a.index,
        path: a.path,
        middleware: a.middleware,
        loader: a.loader,
        action: a.action,
        hydrateFallbackElement: a.hydrateFallbackElement,
        HydrateFallback: a.HydrateFallback,
        errorElement: a.errorElement,
        ErrorBoundary: a.ErrorBoundary,
        shouldRevalidate: a.shouldRevalidate,
        handle: a.handle,
        lazy: a.lazy,
      };
      (a.children && (o.children = mn(a.children, i)), n.push(o));
    }),
    n
  );
}
var hn = `application/x-www-form-urlencoded`;
function gn(e) {
  return typeof HTMLElement < `u` && e instanceof HTMLElement;
}
function _n(e) {
  return gn(e) && e.tagName.toLowerCase() === `button`;
}
function vn(e) {
  return gn(e) && e.tagName.toLowerCase() === `form`;
}
function yn(e) {
  return gn(e) && e.tagName.toLowerCase() === `input`;
}
function bn(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function xn(e, t) {
  let n = e.currentTarget;
  return (
    e.button === 0 &&
    (!t || t === `_self`) &&
    !bn(e) &&
    ((n?.localName !== `a` && n?.localName !== `area`) ||
      !n.hasAttribute(`href`) ||
      !n.hasAttribute(`download`))
  );
}
var Sn = null;
function Cn() {
  if (Sn === null)
    try {
      (new FormData(document.createElement(`form`), 0), (Sn = !1));
    } catch {
      Sn = !0;
    }
  return Sn;
}
var wn = new Set([
  `application/x-www-form-urlencoded`,
  `multipart/form-data`,
  `text/plain`,
]);
function Tn(e) {
  return (
    (e = e?.toLowerCase() ?? null),
    e != null && !wn.has(e)
      ? (w(
          !1,
          `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${hn}"`,
        ),
        null)
      : e
  );
}
function En(e, t) {
  if (t === `/`) return e;
  let n = k(e),
    r = Te(n.pathname || ``, t);
  return r == null ? null : O({ ...n, pathname: r });
}
function Dn(e, t) {
  let n, r, i, a, o;
  if (vn(e)) {
    let o = e.getAttribute(`action`);
    ((r = o ? En(o, t) : null),
      (n = e.getAttribute(`method`) || `get`),
      (i = Tn(e.getAttribute(`enctype`)) || hn),
      (a = new FormData(e)));
  } else if (_n(e) || (yn(e) && (e.type === `submit` || e.type === `image`))) {
    let o = e.form;
    if (o == null)
      throw Error(
        `Cannot submit a <button> or <input type="submit"> without a <form>`,
      );
    let s = e.getAttribute(`formaction`) || o.getAttribute(`action`);
    if (
      ((r = s ? En(s, t) : null),
      (n = e.getAttribute(`formmethod`) || o.getAttribute(`method`) || `get`),
      (i =
        Tn(e.getAttribute(`formenctype`)) ||
        Tn(o.getAttribute(`enctype`)) ||
        hn),
      (a = new FormData(o, e)),
      !Cn())
    ) {
      let { name: t, type: n, value: r } = e;
      if (n === `image`) {
        let e = t ? `${t}.` : ``;
        (a.append(`${e}x`, `0`), a.append(`${e}y`, `0`));
      } else t && a.append(t, r);
    }
  } else if (gn(e))
    throw Error(
      `Cannot submit element that is not <form>, <button>, or <input type="submit|image">`,
    );
  else ((n = `get`), (r = null), (i = hn), (o = e));
  return (
    a && i === `text/plain` && ((o = a), (a = void 0)),
    { action: r, method: n.toLowerCase(), encType: i, formData: a, body: o }
  );
}
var On =
  typeof window < `u` &&
  window.document !== void 0 &&
  window.document.createElement !== void 0;
try {
  On && (window.__reactRouterVersion = `8`);
} catch {}
function kn({ basename: e, children: t, useTransitions: n, window: r }) {
  let i = N.useRef(null);
  i.current ??= S({ window: r, v5Compat: !0 });
  let a = i.current,
    [o, s] = N.useState({ action: a.action, location: a.location }),
    c = N.useCallback(
      (e) => {
        n === !1 ? s(e) : N.startTransition(() => s(e));
      },
      [n],
    );
  return (
    N.useLayoutEffect(() => a.listen(c), [a, c]),
    N.createElement(fn, {
      basename: e,
      children: t,
      location: o.location,
      navigationType: o.action,
      navigator: a,
      useTransitions: n,
    })
  );
}
var An = N.forwardRef(function (
  {
    onClick: e,
    discover: t = `render`,
    prefetch: n = `none`,
    relative: r,
    reloadDocument: i,
    replace: a,
    mask: o,
    state: s,
    target: c,
    to: l,
    preventScrollReset: u,
    viewTransition: d,
    defaultShouldRevalidate: f,
    ...p
  },
  m,
) {
  let { basename: h, navigator: g, useTransitions: v } = N.useContext(rt),
    y = typeof l == `string` && _.test(l),
    b = He(l, h);
  l = b.to;
  let x = mt(l, { relative: r }),
    S = gt(),
    C = null;
  if (o) {
    let e = je(o, [], S.mask ? S.mask.pathname : `/`, !0);
    (h !== `/` && (e.pathname = e.pathname === `/` ? h : Ne([h, e.pathname])),
      (C = g.createHref(e)));
  }
  let [w, T, E] = en(n, p),
    D = Fn(l, {
      replace: a,
      mask: o,
      state: s,
      target: c,
      preventScrollReset: u,
      relative: r,
      viewTransition: d,
      defaultShouldRevalidate: f,
      useTransitions: v,
    });
  function O(t) {
    (e && e(t), t.defaultPrevented || D(t));
  }
  let k = !(b.isExternal || i),
    A = (k ? C : void 0) || b.absoluteURL || x;
  re(A);
  let ee = N.createElement(`a`, {
    ...p,
    ...E,
    href: A,
    onClick: k ? O : e,
    ref: sn(m, T),
    target: c,
    "data-discover": !y && t === `render` ? `true` : void 0,
  });
  return w && !y
    ? N.createElement(N.Fragment, null, ee, N.createElement(nn, { page: x }))
    : ee;
});
An.displayName = `Link`;
var jn = () => () => {},
  Mn = () => !1,
  Nn = N.forwardRef(function (
    {
      "aria-current": e = `page`,
      caseSensitive: t = !1,
      className: n = ``,
      end: r = !1,
      style: i,
      to: a,
      viewTransition: o,
      children: s,
      ...c
    },
    l,
  ) {
    let u = St(a, { relative: c.relative }),
      d = gt(),
      f = N.useContext(Xe),
      { navigator: p, basename: m } = N.useContext(rt),
      h = N.useContext(Qt)?.isSpaMode === !0,
      g = N.useSyncExternalStore(jn, Mn, () => h),
      _ = f != null && Bn(u) && o === !0 && !g,
      v = p.encodeLocation ? p.encodeLocation(u).pathname : u.pathname,
      y = d.pathname,
      b = f?.navigation.location ? f.navigation.location.pathname : null;
    (t ||
      ((y = y.toLowerCase()),
      (b = b ? b.toLowerCase() : null),
      (v = v.toLowerCase())),
      b && m && (b = Te(b, m) || b));
    let x = v !== `/` && v.endsWith(`/`) ? v.length - 1 : v.length,
      S = !g && (y === v || (!r && y.startsWith(v) && y.charAt(x) === `/`)),
      C =
        !g &&
        b != null &&
        (b === v || (!r && b.startsWith(v) && b.charAt(x) === `/`)),
      w = { isActive: S, isPending: C, isTransitioning: _ },
      T = S ? e : void 0,
      E;
    E =
      typeof n == `function`
        ? n(w)
        : [
            n,
            S ? `active` : null,
            C ? `pending` : null,
            _ ? `transitioning` : null,
          ]
            .filter(Boolean)
            .join(` `);
    let D = typeof i == `function` ? i(w) : i;
    return N.createElement(
      An,
      {
        ...c,
        "aria-current": T,
        className: E,
        ref: l,
        style: D,
        to: a,
        viewTransition: o,
      },
      typeof s == `function` ? s(w) : s,
    );
  });
Nn.displayName = `NavLink`;
var Pn = N.forwardRef(
  (
    {
      discover: e = `render`,
      fetcherKey: t,
      navigate: n,
      reloadDocument: r,
      replace: i,
      state: a,
      method: o = `get`,
      action: s,
      onSubmit: c,
      relative: l,
      preventScrollReset: u,
      viewTransition: d,
      defaultShouldRevalidate: f,
      ...p
    },
    m,
  ) => {
    let { useTransitions: h } = N.useContext(rt),
      g = Rn(),
      v = zn(s, { relative: l }),
      y = o.toLowerCase() === `get` ? `get` : `post`,
      b = typeof s == `string` && _.test(s);
    return N.createElement(`form`, {
      ref: m,
      method: y,
      action: v,
      onSubmit: r
        ? c
        : (e) => {
            if ((c && c(e), e.defaultPrevented)) return;
            e.preventDefault();
            let r = e.nativeEvent.submitter,
              s = r?.getAttribute(`formmethod`) || o,
              p = () =>
                g(r || e.currentTarget, {
                  fetcherKey: t,
                  method: s,
                  navigate: n,
                  replace: i,
                  state: a,
                  relative: l,
                  preventScrollReset: u,
                  viewTransition: d,
                  defaultShouldRevalidate: f,
                });
            h && n !== !1 ? N.startTransition(() => p()) : p();
          },
      ...p,
      "data-discover": !b && e === `render` ? `true` : void 0,
    });
  },
);
Pn.displayName = `Form`;
function Fn(
  e,
  {
    target: t,
    replace: n,
    mask: r,
    state: i,
    preventScrollReset: a,
    relative: o,
    viewTransition: s,
    defaultShouldRevalidate: c,
    useTransitions: l,
  } = {},
) {
  let u = vt(),
    d = gt(),
    f = St(e, { relative: o });
  return N.useCallback(
    (p) => {
      if (xn(p, t)) {
        p.preventDefault();
        let t = n === void 0 ? O(d) === O(f) : n,
          m = () =>
            u(e, {
              replace: t,
              mask: r,
              state: i,
              preventScrollReset: a,
              relative: o,
              viewTransition: s,
              defaultShouldRevalidate: c,
            });
        l ? N.startTransition(() => m()) : m();
      }
    },
    [d, u, f, n, r, i, t, e, a, o, s, c, l],
  );
}
var In = 0,
  Ln = () => `__${String(++In)}__`;
function Rn() {
  let { router: e } = Nt(`useSubmit`),
    { basename: t } = N.useContext(rt),
    n = It(`useSubmit`),
    r = e.fetch,
    i = e.navigate;
  return N.useCallback(
    async (e, a = {}) => {
      let { action: o, method: s, encType: c, formData: l, body: u } = Dn(e, t);
      a.navigate === !1
        ? await r(a.fetcherKey || Ln(), n, a.action || o, {
            defaultShouldRevalidate: a.defaultShouldRevalidate,
            preventScrollReset: a.preventScrollReset,
            relative: a.relative,
            formData: l,
            body: u,
            formMethod: a.method || s,
            formEncType: a.encType || c,
            flushSync: a.flushSync,
          })
        : await i(a.action || o, {
            defaultShouldRevalidate: a.defaultShouldRevalidate,
            preventScrollReset: a.preventScrollReset,
            relative: a.relative,
            formData: l,
            body: u,
            formMethod: a.method || s,
            formEncType: a.encType || c,
            replace: a.replace,
            state: a.state,
            fromRouteId: n,
            flushSync: a.flushSync,
            viewTransition: a.viewTransition,
          });
    },
    [r, i, t, n],
  );
}
function zn(e, { relative: t } = {}) {
  let { basename: n } = N.useContext(rt),
    r = N.useContext(at);
  C(r, `useFormAction must be used inside a RouteContext`);
  let [i] = r.matches.slice(-1),
    a = { ...St(e || `.`, { relative: t }) },
    o = gt();
  if (e == null) {
    a.search = o.search;
    let e = new URLSearchParams(a.search),
      t = e.getAll(`index`);
    if (t.some((e) => e === ``)) {
      (e.delete(`index`),
        t.filter((e) => e).forEach((t) => e.append(`index`, t)));
      let n = e.toString();
      a.search = n ? `?${n}` : ``;
    }
  }
  ((!e || e === `.`) &&
    i.route.index &&
    (a.search = a.search ? a.search.replace(/^\?/, `?index&`) : `?index`),
    n !== `/` && (a.pathname = a.pathname === `/` ? n : Ne([n, a.pathname])));
  let s = O(a);
  return (re(s), s);
}
function Bn(e, { relative: t } = {}) {
  let n = N.useContext(et);
  C(
    n != null,
    "`useViewTransitionState` must be used within `react-router/dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: r } = Nt(`useViewTransitionState`),
    i = St(e, { relative: t });
  if (!n.isTransitioning) return !1;
  let a = Te(n.currentLocation.pathname, r) || n.currentLocation.pathname,
    o = Te(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return xe(i.pathname, o) != null || xe(i.pathname, a) != null;
}
var Vn = g(),
  Hn = (e) => e?.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase();
function Un(e, t, n = []) {
  if (t == null)
    throw Error(`[lucide]: iconNode is required when icon name is used`);
  return {
    name: Hn(e),
    size: 24,
    node: t,
    ...(n.length > 0 ? { aliases: n } : {}),
  };
}
var Wn = (e) => {
    let t = ``,
      n = !1;
    for (let r of e)
      r === `-` || r === `_` || r <= ` `
        ? (n = t.length > 0)
        : (t.length === 0
            ? (t += r.toLowerCase())
            : (t += n ? r.toUpperCase() : r),
          (n = !1));
    return t;
  },
  Gn = (e) => {
    let t = Wn(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  },
  Kn = (...e) =>
    e
      .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
      .join(` `)
      .trim(),
  qn = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    "stroke-width": 2,
    "stroke-linecap": `round`,
    "stroke-linejoin": `round`,
  };
function Jn(e) {
  return e != null;
}
function Yn(e, t = {}) {
  let n = t.attributeNames ?? {},
    r = (e) => n[e] ?? e,
    i = e.size ?? e.width ?? qn.width,
    a = e.size ?? e.height ?? qn.height,
    o =
      e.aliases
        ?.filter((e) => typeof e == `string` && e.trim() !== ``)
        .map((e) => `lucide-${e}`) ?? [],
    s = [...(e.name ? [`lucide-${e.name}`] : []), ...o],
    c = t.className?.split(` `).filter(Boolean) ?? [],
    l = t.includeDefaultClasses === !1 ? Kn(...c) : Kn(`lucide`, ...s, ...c),
    u = t.absoluteStrokeWidth
      ? (Number(t.strokeWidth ?? qn[`stroke-width`]) *
          Number(e.size ?? e.width ?? qn.width)) /
        Number(t.size ?? t.width ?? qn.width)
      : (t.strokeWidth ?? qn[`stroke-width`]);
  return [
    `svg`,
    {
      ...Object.entries(qn).reduce((e, [t, n]) => ((e[r(t)] = n), e), {}),
      ...(`color` in t && t.color && { [r(`stroke`)]: t.color }),
      ...(`size` in t &&
        Jn(t.size) && { [r(`width`)]: t.size, [r(`height`)]: t.size }),
      ...(`width` in t && Jn(t.width) && { [r(`width`)]: t.width }),
      ...(`height` in t && Jn(t.height) && { [r(`height`)]: t.height }),
      [r(`stroke-width`)]: u,
      ...(l && { [r(`class`)]: l }),
      [r(`viewBox`)]: `0 0 ${i} ${a}`,
      ...(t.hasA11yProp === !1 ? { [r(`aria-hidden`)]: `true` } : {}),
      ...(`attributes` in t && t.attributes),
    },
    e.node.map((e) => {
      let [n, i, a] = e,
        o = t.nonScalingStroke
          ? { [r(`vector-effect`)]: `non-scaling-stroke`, ...i }
          : i;
      return a ? [n, o, a] : [n, o];
    }),
  ];
}
function Xn(e, t = {}) {
  return Yn(e, {
    ...t,
    attributeNames: {
      ...t.attributeNames,
      class: `className`,
      "stroke-width": `strokeWidth`,
      "stroke-linecap": `strokeLinecap`,
      "stroke-linejoin": `strokeLinejoin`,
      "vector-effect": `vectorEffect`,
    },
  });
}
var Zn = (e) => {
    for (let t in e)
      if (t.startsWith(`aria-`) || t === `role` || t === `title`) return !0;
    return !1;
  },
  Qn = (0, N.createContext)({}),
  $n = () => (0, N.useContext)(Qn),
  er = (0, N.forwardRef)(
    (
      {
        color: e,
        size: t,
        width: n,
        height: r,
        strokeWidth: i,
        absoluteStrokeWidth: a,
        nonScalingStroke: o,
        className: s = ``,
        children: c,
        iconNode: l = [],
        icon: u = { node: l, aliases: [], size: 24 },
        ...d
      },
      f,
    ) => {
      let {
          size: p = 24,
          strokeWidth: m = 2,
          absoluteStrokeWidth: h = !1,
          nonScalingStroke: g = !1,
          color: _ = `currentColor`,
          className: v = ``,
        } = $n() ?? {},
        y = !!c || Zn(d),
        [b, x, S = []] = Xn(u, {
          color: e ?? _,
          width: n ?? t ?? p,
          height: r ?? t ?? p,
          strokeWidth: i ?? m,
          absoluteStrokeWidth: a ?? h,
          nonScalingStroke: o ?? g,
          className: Kn(v, s),
          hasA11yProp: y,
          attributes: d,
        });
      return (0, N.createElement)(b, { ref: f, ...x }, [
        ...S.map(([e, t]) => (0, N.createElement)(e, t)),
        ...(Array.isArray(c) ? c : [c]),
      ]);
    },
  );
function tr(e, t = [], n = []) {
  let r = typeof e == `string` ? Un(e, t, n) : e,
    i = (0, N.forwardRef)(({ className: e, ...t }, n) =>
      (0, N.createElement)(er, { ref: n, icon: r, className: e, ...t }),
    );
  return (r.name && (i.displayName = Gn(r.name)), i);
}
var nr = {
  name: `download`,
  size: 24,
  node: [
    [`path`, { d: `M12 15V3`, key: `m9g1x1` }],
    [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` }],
    [`path`, { d: `m7 10 5 5 5-5`, key: `brsn70` }],
  ],
};
nr.node;
var rr = tr(nr),
  ir = {
    name: `file-text`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,
          key: `1oefj6`,
        },
      ],
      [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }],
      [`path`, { d: `M10 9H8`, key: `b1mrlr` }],
      [`path`, { d: `M16 13H8`, key: `t4e002` }],
      [`path`, { d: `M16 17H8`, key: `z1uh3a` }],
    ],
  };
ir.node;
var ar = tr(ir),
  or = {
    name: `folder-open`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`,
          key: `usdka0`,
        },
      ],
    ],
  };
or.node;
var sr = tr(or),
  cr = {
    name: `pencil`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,
          key: `1a8usu`,
        },
      ],
      [`path`, { d: `m15 5 4 4`, key: `1mk7zo` }],
    ],
  };
cr.node;
var lr = tr(cr),
  ur = {
    name: `search`,
    size: 24,
    node: [
      [`path`, { d: `m21 21-4.34-4.34`, key: `14j7rj` }],
      [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }],
    ],
  };
ur.node;
var dr = tr(ur),
  fr = {
    name: `star`,
    size: 24,
    node: [
      [
        `path`,
        {
          d: `M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,
          key: `r04s7s`,
        },
      ],
    ],
  };
fr.node;
var pr = tr(fr),
  mr = {
    name: `trash`,
    size: 24,
    node: [
      [`path`, { d: `M10 11v6`, key: `nco0om` }],
      [`path`, { d: `M14 11v6`, key: `outv1u` }],
      [
        `path`,
        { d: `M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`, key: `miytrc` },
      ],
      [`path`, { d: `M3 6h18`, key: `d0wm0j` }],
      [`path`, { d: `M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`, key: `e791ji` }],
    ],
    aliases: [`trash-2`],
  };
mr.node;
var hr = tr(mr),
  gr = {
    name: `upload`,
    size: 24,
    node: [
      [`path`, { d: `M12 3v12`, key: `1x0j5s` }],
      [`path`, { d: `m17 8-5-5-5 5`, key: `7q97r8` }],
      [
        `path`,
        { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` },
      ],
    ],
  };
gr.node;
var _r = tr(gr),
  vr = {
    name: `x`,
    size: 24,
    node: [
      [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
      [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
    ],
  };
vr.node;
var yr = tr(vr),
  br = ``,
  xr = `token`;
function Sr() {
  return localStorage.getItem(xr);
}
function Cr(e) {
  localStorage.setItem(xr, e);
}
function wr() {
  localStorage.removeItem(xr);
}
var Tr = class extends Error {
  constructor(e, t, n) {
    (super(t), (this.status = e), (this.field = n));
  }
};
async function Er(e, t, n) {
  let r = { method: e, headers: {} },
    i = Sr();
  (i && (r.headers.Authorization = `Bearer ${i}`),
    n instanceof FormData
      ? (r.body = n)
      : n !== void 0 &&
        ((r.headers[`Content-Type`] = `application/json`),
        (r.body = JSON.stringify(n))));
  let a;
  try {
    a = await fetch(`${br}${t}`, r);
  } catch {
    throw new Tr(0, `Could not reach the API at ${br}`);
  }
  let o = [`/login`, `/register`].includes(window.location.pathname);
  if (
    (a.status === 401 && !o && (wr(), (window.location.href = `/login`)),
    a.status === 204)
  )
    return null;
  if (!(a.headers.get(`Content-Type`) || ``).includes(`application/json`))
    throw new Tr(
      a.status,
      `The API at ${br} sent back something unexpected (status ${a.status})`,
    );
  let s = await a.json();
  if (!a.ok) throw new Tr(a.status, s.error, s.field);
  return s;
}
function Dr(e) {
  return Er(`POST`, `/api/auth/register`, e);
}
function Or(e, t) {
  return Er(`POST`, `/api/auth/login`, { email: e, password: t });
}
function kr() {
  return Er(`GET`, `/api/auth/me`);
}
function Ar(e) {
  return Er(`PATCH`, `/api/auth/me`, e);
}
function jr(e, t) {
  return Er(`PUT`, `/api/auth/me/password`, {
    current_password: e,
    new_password: t,
  });
}
function Mr(e) {
  let t = new FormData();
  return (t.append(`avatar`, e), Er(`PUT`, `/api/auth/me/avatar`, t));
}
function Nr() {
  return Er(`DELETE`, `/api/auth/me/avatar`);
}
var Pr = o((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.fragment`);
    function r(e, n, r) {
      var i = null;
      if (
        (r !== void 0 && (i = `` + r),
        n.key !== void 0 && (i = `` + n.key),
        `key` in n)
      )
        for (var a in ((r = {}), n)) a !== `key` && (r[a] = n[a]);
      else r = n;
      return (
        (n = r.ref),
        { $$typeof: t, type: e, key: i, ref: n === void 0 ? null : n, props: r }
      );
    }
    ((e.Fragment = n), (e.jsx = r), (e.jsxs = r));
  }),
  L = o((e, t) => {
    t.exports = Pr();
  })(),
  Fr = (0, N.createContext)(null);
function Ir({ children: e }) {
  let [t, n] = (0, N.useState)(null),
    [r, i] = (0, N.useState)(!0);
  (0, N.useEffect)(() => {
    async function e() {
      if (!Sr()) i(!1);
      else
        try {
          n(await kr());
        } catch {
          n(null);
        } finally {
          i(!1);
        }
    }
    e();
  }, []);
  async function a(e, t) {
    let { token: r } = await Or(e, t);
    (Cr(r), n(await kr()));
  }
  async function o(e) {
    let { token: t } = await Dr(e);
    (Cr(t), n(await kr()));
  }
  function s() {
    (wr(), n(null));
  }
  return (0, L.jsx)(Fr.Provider, {
    value: {
      user: t,
      setUser: n,
      loading: r,
      login: a,
      register: o,
      logout: s,
    },
    children: e,
  });
}
function Lr() {
  return (0, N.useContext)(Fr);
}
function Rr() {
  return typeof window < `u`;
}
function zr(e) {
  return Hr(e) ? (e.nodeName || ``).toLowerCase() : `#document`;
}
function Br(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function Vr(e) {
  return ((Hr(e) ? e.ownerDocument : e.document) || window.document)
    ?.documentElement;
}
function Hr(e) {
  return Rr() ? e instanceof Node || e instanceof Br(e).Node : !1;
}
function Ur(e) {
  return Rr() ? e instanceof Element || e instanceof Br(e).Element : !1;
}
function Wr(e) {
  return Rr() ? e instanceof HTMLElement || e instanceof Br(e).HTMLElement : !1;
}
function Gr(e) {
  return !Rr() || typeof ShadowRoot > `u`
    ? !1
    : e instanceof ShadowRoot || e instanceof Br(e).ShadowRoot;
}
function Kr(e) {
  let { overflow: t, overflowX: n, overflowY: r, display: i } = Jr(e);
  return (
    /auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
    i !== `inline` &&
    i !== `contents`
  );
}
function qr(e) {
  return /^(html|body|#document)$/.test(zr(e));
}
function Jr(e) {
  return Br(e).getComputedStyle(e);
}
function Yr(e) {
  if (zr(e) === `html`) return e;
  let t = e.assignedSlot || e.parentNode || (Gr(e) && e.host) || Vr(e);
  return Gr(t) ? t.host : t;
}
var Xr = { ...N },
  Zr = {};
function Qr(e, t) {
  let n = N.useRef(Zr);
  return (n.current === Zr && (n.current = e(t)), n);
}
var $r = Xr.useInsertionEffect,
  ei = $r && $r !== Xr.useLayoutEffect ? $r : (e) => e();
function ti(e) {
  let t = Qr(ni).current;
  return ((t.next = e), ei(t.effect), t.trampoline);
}
function ni() {
  let e = {
    next: void 0,
    callback: ri,
    trampoline: (...t) => e.callback?.(...t),
    effect: () => {
      e.callback = e.next;
    },
  };
  return e;
}
function ri() {}
var R = typeof document < `u` ? N.useLayoutEffect : () => {};
function ii(e, t) {
  if (e && !t) return e;
  if (!e && t) return t;
  if (e || t) return { ...e, ...t };
}
var ai = {};
function oi(e, t, n, r, i) {
  if (!n && !r && !i && !e) return ci(t);
  let a = ci(e);
  return (
    t && (a = li(a, t)),
    n && (a = li(a, n)),
    r && (a = li(a, r)),
    i && (a = li(a, i)),
    a
  );
}
function si(e) {
  if (e.length === 0) return ai;
  if (e.length === 1) return ci(e[0]);
  let t = ci(e[0]);
  for (let n = 1; n < e.length; n += 1) t = li(t, e[n]);
  return t;
}
function ci(e) {
  return pi(e) ? { ...mi(e, ai) } : ui(e);
}
function li(e, t) {
  return pi(t) ? mi(t, e) : di(e, t);
}
function ui(e) {
  let t = { ...e };
  for (let e in t) {
    let n = t[e];
    fi(e, n) && (t[e] = gi(n));
  }
  return t;
}
function di(e, t) {
  if (!t) return e;
  for (let n in t) {
    let r = t[n];
    switch (n) {
      case `style`:
        e[n] = ii(e.style, r);
        break;
      case `className`:
        e[n] = vi(e.className, r);
        break;
      default:
        e[n] = fi(n, r) ? hi(e[n], r) : r;
    }
  }
  return e;
}
function fi(e, t) {
  let n = e.charCodeAt(0),
    r = e.charCodeAt(1),
    i = e.charCodeAt(2);
  return (
    n === 111 &&
    r === 110 &&
    i >= 65 &&
    i <= 90 &&
    (typeof t == `function` || t === void 0)
  );
}
function pi(e) {
  return typeof e == `function`;
}
function mi(e, t) {
  return pi(e) ? e(t) : (e ?? ai);
}
function hi(e, t) {
  return t
    ? e
      ? (...n) => {
          let r = n[0];
          if (yi(r)) {
            let i = r;
            _i(i);
            let a = t(...n);
            return (i.baseUIHandlerPrevented || e?.(...n), a);
          }
          let i = t(...n);
          return (e?.(...n), i);
        }
      : gi(t)
    : e;
}
function gi(e) {
  return (
    e &&
    ((...t) => {
      let n = t[0];
      return (yi(n) && _i(n), e(...t));
    })
  );
}
function _i(e) {
  return (
    (e.preventBaseUIHandler = () => {
      e.baseUIHandlerPrevented = !0;
    }),
    e
  );
}
function vi(e, t) {
  return t ? (e ? t + ` ` + e : t) : e;
}
function yi(e) {
  return typeof e == `object` && !!e && `nativeEvent` in e;
}
function bi(e, t) {
  return function (n, ...r) {
    let i = new URL(e);
    return (
      i.searchParams.set(`code`, n.toString()),
      r.forEach((e) => i.searchParams.append(`args[]`, e)),
      `${t} error #${n}; visit ${i} for the full message.`
    );
  };
}
var xi = bi(`https://base-ui.com/production-error`, `Base UI`),
  Si = N.createContext(void 0);
function Ci(e = !1) {
  let t = N.useContext(Si);
  if (t === void 0 && !e) throw Error(xi(16));
  return t;
}
function wi(e) {
  let {
      focusableWhenDisabled: t,
      disabled: n,
      composite: r = !1,
      tabIndex: i = 0,
      isNativeButton: a,
    } = e,
    o = r && t !== !1,
    s = r && t === !1;
  return {
    props: N.useMemo(() => {
      let e = {
        onKeyDown(e) {
          n && t && e.key !== `Tab` && e.preventDefault();
        },
      };
      return (
        r || ((e.tabIndex = i), !a && n && (e.tabIndex = t ? i : -1)),
        ((a && (t || o)) || (!a && n)) && (e[`aria-disabled`] = n),
        a && (!t || s) && (e.disabled = n),
        e
      );
    }, [r, n, t, o, s, a, i]),
  };
}
function Ti(e) {
  return e?.ownerDocument || document;
}
function Ei(e, t, { detail: n = 0 } = {}) {
  e.dispatchEvent(
    new (Br(e).PointerEvent)(`click`, {
      bubbles: !0,
      cancelable: !0,
      composed: !0,
      detail: n,
      shiftKey: t.shiftKey,
      ctrlKey: t.ctrlKey,
      altKey: t.altKey,
      metaKey: t.metaKey,
    }),
  );
}
function Di(e = {}) {
  let {
      disabled: t = !1,
      focusableWhenDisabled: n,
      tabIndex: r = 0,
      native: i = !0,
      composite: a,
    } = e,
    o = N.useRef(null),
    s = Ci(!0),
    c = a ?? s !== void 0,
    { props: l } = wi({
      focusableWhenDisabled: n,
      disabled: t,
      composite: c,
      tabIndex: r,
      isNativeButton: i,
    }),
    u = N.useCallback(() => {
      let e = o.current;
      Oi(e) &&
        c &&
        t &&
        l.disabled === void 0 &&
        e.disabled &&
        (e.disabled = !1);
    }, [t, l.disabled, c]);
  return (
    R(u, [u]),
    {
      getButtonProps: N.useCallback(
        (e = {}) => {
          let {
            onClick: n,
            onMouseDown: r,
            onKeyUp: a,
            onKeyDown: o,
            onPointerDown: s,
            ...u
          } = e;
          return oi(
            {
              onClick(e) {
                t ? e.preventDefault() : n?.(e);
              },
              onMouseDown(e) {
                t || r?.(e);
              },
              onKeyDown(e) {
                if (t || (_i(e), o?.(e), e.baseUIHandlerPrevented)) return;
                let n = e.target === e.currentTarget,
                  r = e.currentTarget,
                  a = Oi(r),
                  s = !i && ki(r),
                  l = n && (i ? a : !s),
                  u = e.key === `Enter`,
                  d = e.key === ` `,
                  f = r.getAttribute(`role`),
                  p =
                    f?.startsWith(`menuitem`) ||
                    f === `option` ||
                    f === `gridcell`;
                if (n && c && d) {
                  if (e.defaultPrevented && p) return;
                  (e.preventDefault(),
                    (!i || a) && (e.preventBaseUIHandler(), Ei(r, e)));
                } else
                  !l || i || (!d && !u)
                    ? n && s && d && e.preventDefault()
                    : e.defaultPrevented ||
                      (e.preventDefault(),
                      u && (e.preventBaseUIHandler(), Ei(r, e)));
              },
              onKeyUp(e) {
                t ||
                  (_i(e),
                  a?.(e),
                  e.target === e.currentTarget &&
                  i &&
                  c &&
                  Oi(e.currentTarget) &&
                  e.key === ` `
                    ? e.preventDefault()
                    : e.baseUIHandlerPrevented ||
                      e.target !== e.currentTarget ||
                      i ||
                      c ||
                      e.defaultPrevented ||
                      e.key !== ` ` ||
                      (e.preventBaseUIHandler(), Ei(e.currentTarget, e)));
              },
              onPointerDown(e) {
                t ? e.preventDefault() : s?.(e);
              },
            },
            i ? { type: `button` } : { role: `button` },
            l,
            u,
          );
        },
        [t, l, c, i],
      ),
      buttonRef: ti((e) => {
        ((o.current = e), u());
      }),
    }
  );
}
function Oi(e) {
  return Wr(e) && e.tagName === `BUTTON`;
}
function ki(e) {
  return Wr(e) && e.tagName === `A` && !!e.href;
}
function Ai(e, t, n, r) {
  let i = Qr(Mi).current;
  return (Ni(i, e, t, n, r) && Fi(i, [e, t, n, r]), i.callback);
}
function ji(e) {
  let t = Qr(Mi).current;
  return (Pi(t, e) && Fi(t, e), t.callback);
}
function Mi() {
  return { callback: null, cleanup: null, refs: [] };
}
function Ni(e, t, n, r, i) {
  return (
    e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i
  );
}
function Pi(e, t) {
  return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function Fi(e, t) {
  ((e.refs = t),
    (e.callback = t.every((e) => e == null)
      ? null
      : (n) => {
          if (((e.cleanup &&= (e.cleanup(), null)), n != null)) {
            let r = Array(t.length).fill(null);
            for (let e = 0; e < t.length; e += 1) {
              let i = t[e];
              if (i != null)
                switch (typeof i) {
                  case `function`: {
                    let t = i(n);
                    typeof t == `function` && (r[e] = t);
                    break;
                  }
                  case `object`:
                    i.current = n;
                }
            }
            e.cleanup = () => {
              for (let e = 0; e < t.length; e += 1) {
                let n = t[e];
                if (n != null)
                  switch (typeof n) {
                    case `function`: {
                      let t = r[e];
                      typeof t == `function` ? t() : n(null);
                      break;
                    }
                    case `object`:
                      n.current = null;
                  }
              }
            };
          }
        }));
}
var Ii = 19;
function Li(e) {
  return Ii >= e;
}
function Ri(e) {
  if (!N.isValidElement(e)) return null;
  let t = e,
    n = t.props;
  return (Li(19) ? n?.ref : t.ref) ?? null;
}
function zi() {}
var Bi = Object.freeze([]),
  Vi = Object.freeze({});
function Hi(e, t) {
  let n = {};
  for (let r in e) {
    let i = e[r];
    if (t?.hasOwnProperty(r)) {
      let e = t[r](i);
      e != null && Object.assign(n, e);
    } else
      i === !0
        ? (n[`data-${r.toLowerCase()}`] = ``)
        : i && (n[`data-${r.toLowerCase()}`] = i.toString());
  }
  return n;
}
function Ui(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function Wi(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function Gi(e, t, n = {}) {
  let r = t.render;
  n.enabled !== !1 && (r = Yi(r));
  let i = Ki(t, n, r);
  if (n.enabled === !1) return null;
  let a = n.state ?? Vi;
  return Xi(e, r, i, a);
}
function Ki(e, t, n) {
  let { className: r, style: i } = e,
    {
      state: a = Vi,
      ref: o,
      props: s,
      stateAttributesMapping: c,
      enabled: l = !0,
    } = t,
    u = l ? Ui(r, a) : void 0,
    d = l ? Wi(i, a) : void 0,
    f = l ? Hi(a, c) : Vi,
    p = l && s ? qi(s) : void 0,
    m = l ? (ii(f, p) ?? {}) : Vi;
  return (
    typeof document < `u` &&
      (l
        ? (m.ref = Array.isArray(o)
            ? ji([m.ref, Ri(n), ...o])
            : Ai(m.ref, Ri(n), o))
        : Ai(null, null)),
    l
      ? (u !== void 0 && (m.className = vi(m.className, u)),
        d !== void 0 && (m.style = ii(m.style, d)),
        m)
      : Vi
  );
}
function qi(e) {
  return Array.isArray(e) ? si(e) : oi(void 0, e);
}
var Ji = Symbol.for(`react.lazy`);
function Yi(e) {
  if (e?.$$typeof !== Ji) return e;
  let t = N.Children.toArray(e)[0];
  return N.isValidElement(t) ? t : e;
}
function Xi(e, t, n, r) {
  if (t) {
    if (typeof t == `function`) return t(n, r);
    let e = oi(n, t.props);
    return ((e.ref = n.ref), N.cloneElement(t, e));
  }
  if (e && typeof e == `string`) return Zi(e, n);
  throw Error(xi(8));
}
function Zi(e, t) {
  return e === `button`
    ? (0, N.createElement)(`button`, { type: `button`, ...t, key: t.key })
    : e === `img`
      ? (0, N.createElement)(`img`, { alt: ``, ...t, key: t.key })
      : N.createElement(e, t);
}
var Qi = N.forwardRef(function (e, t) {
  let {
      render: n,
      className: r,
      disabled: i = !1,
      focusableWhenDisabled: a = !1,
      nativeButton: o = !0,
      style: s,
      ...c
    } = e,
    { getButtonProps: l, buttonRef: u } = Di({
      disabled: i,
      focusableWhenDisabled: a,
      native: o,
    });
  return Gi(`button`, e, {
    state: { disabled: i },
    ref: [t, u],
    props: [c, l],
  });
});
function $i(e) {
  var t,
    n,
    r = ``;
  if (typeof e == `string` || typeof e == `number`) r += e;
  else if (typeof e == `object`) {
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++)
        e[t] && (n = $i(e[t])) && (r && (r += ` `), (r += n));
    } else for (n in e) e[n] && (r && (r += ` `), (r += n));
  }
  return r;
}
function ea() {
  for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
    (e = arguments[n]) && (t = $i(e)) && (r && (r += ` `), (r += t));
  return r;
}
var ta = (e) => (typeof e == `boolean` ? `${e}` : e === 0 ? `0` : e),
  na = ea,
  ra = (e, t) => (n) => {
    if (t?.variants == null) return na(e, n?.class, n?.className);
    let { variants: r, defaultVariants: i } = t,
      a = Object.keys(r).map((e) => {
        let t = n?.[e],
          a = i?.[e];
        if (t === null) return null;
        let o = ta(t) || ta(a);
        return r[e][o];
      }),
      o =
        n &&
        Object.entries(n).reduce((e, t) => {
          let [n, r] = t;
          return (r === void 0 || (e[n] = r), e);
        }, {});
    return na(
      e,
      a,
      t?.compoundVariants?.reduce((e, t) => {
        let { class: n, className: r, ...a } = t;
        return Object.entries(a).every((e) => {
          let [t, n] = e;
          return Array.isArray(n)
            ? n.includes({ ...i, ...o }[t])
            : { ...i, ...o }[t] === n;
        })
          ? [...e, n, r]
          : e;
      }, []),
      n?.class,
      n?.className,
    );
  },
  ia = 48,
  z = (e, t = 0) => {
    let n = new Int32Array(e.length);
    for (let r = 0; r < e.length; r++) n[r] = e.charCodeAt(r) - ia - t;
    return n;
  },
  B = (e) => {
    let t = new Int32Array(e.length + 1);
    for (let n = 0; n < e.length; n++) t[n + 1] = t[n] + e[n];
    return t;
  },
  aa = (e) => {
    let t = new Int32Array(e.length),
      n = 0;
    for (let r = 0; r < e.length; r++) {
      let i = e.charCodeAt(r) - ia;
      ((n += (i >>> 1) ^ -(i & 1)), (t[r] = n));
    }
    return t;
  },
  oa = 384,
  sa = [],
  ca = B(
    z(
      `E0500002005282000000002000150000020021820000011200000003022202000300004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010`,
    ),
  ),
  la = B(
    z(
      `:11111111211111119311546544411119731869:671397415686432441111111111161114151214313433415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3`,
    ),
  ),
  ua = `@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartainentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom`,
  da = (() => {
    let e = ca.length - 1,
      t = new Int32Array(e);
    for (let n = e - 1; n >= 0; n--) {
      let e = 1,
        r = n + 1;
      for (let i = ca[n]; i < ca[n + 1]; i++) ((e += t[r]), (r += t[r]));
      t[n] = e;
    }
    let n = new Int32Array(ca[e]),
      r = 0;
    for (let i = 0; i < e; i++) {
      let e = i + 1;
      for (let a = ca[i]; a < ca[i + 1]; a++) ((n[r++] = e), (e += t[e]));
    }
    return n;
  })(),
  fa = z(
    `02000000000000900<=0?000B000F00F00ŏI0J0LNPRTVX0000]_a00000000000000000000000rst0000000zŏ00000000000ŏ0000000ŏ00000000000000000000000000000000000000000000000000000000000000Ë000000000000000000000Þ000000000000000000ð0000000ø0ùúûüýþÿĀāĂăĄąĆ000000000000000000000000000000000000000000ħ0ĨĪ00000000000000000000ļĽ00000Ŭ000000`,
    1,
  ),
  pa = B(z(`123333359346463635126536711576`)),
  ma = z(
    `93203242332583253248325D>E?F@03263243255B:032523853:0325B:8GA032542H<C=12727B:0328432553;D>E?3257D>032585:0325B:;0328B:032`,
  ),
  ha = z(
    `012113445661666666789111:5;;;;;;;;444;;;:62999<1161=62>>?61:21@ABCD4446996:64E:::;:?::64:F114GHHIHHHHIHH1HH1HH1HHHHHH::EEJ4444::EE4444441691;644444114244444:;K6666555555555555555999666664444444444444444444444226?6:66644L9M?D:111::::6DE199`,
  ),
  ga = aa(
    `020200202020020020020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020200202002002002002002002002002002020002002020020200220200200200200200200200200200200020020020000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j0002002000200200020020002002000200200020020002000200002000002002002002002000200020000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200`,
  ),
  _a = (() => {
    let e = new Int32Array(319).fill(-1),
      t = aa(
        `02422242:222222242224222242442222222422222244442242226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222`,
      ),
      n = aa(
        `02222222222222222222202222222222222222222222221422222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222Ŀł222222222222222222`,
      );
    for (let r = 0; r < t.length; r++) e[t[r]] = n[r];
    return e;
  })(),
  va =
    `container |break-after- all auto avoid avoid-page column left page right|break-before- all auto avoid avoid-page column left page right|break-inside-a uto void void-column void-page|box-decoration- clone slice|box- border content| contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group| not-sr-only sr-only|float- end left none right start|clear- both end left none right start|isolat e ion-auto|overflow- auto clip hidden scroll visible|overflow-x- auto clip hidden scroll visible|overflow-y- auto clip hidden scroll visible|overscroll- auto contain none|overscroll-x- auto contain none|overscroll-y- auto contain none| absolute fixed relative static sticky| collapse invisible visible|justify- around baseline between center center-safe end end-safe evenly normal start stretch|justify-items- center center-safe end end-safe normal start stretch|justify-self- auto center center-safe end end-safe start stretch|items- baseline baseline-last center center-safe end end-safe start stretch|self- auto baseline baseline-last center center-safe end end-safe start stretch|place-content- around baseline between center center-safe end end-safe evenly start stretch|place-items- baseline center center-safe end end-safe start stretch|place-self- auto center center-safe end end-safe start stretch| antialiased subpixel-antialiased| italic not-italic|normal-nums |ordinal |slashed-zero | lining-nums oldstyle-nums| proportional-nums tabular-nums| diagonal-fractions stacked-fractions| no-underline overline| capitalize lowercase normal-case uppercase|truncate |whitespace- break-spaces normal nowrap pre pre-line pre-wrap|break- all keep normal words|wrap- anywhere break-word normal|hyphens- auto manual none|mix-blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay plus-darker plus-lighter saturation screen soft-light|table- auto fixed|caption- bottom top|backface- hidden visible|appearance- auto none|scheme- dark light light-dark normal only-dark only-light|field-sizing- content fixed|pointer-events- auto none|resize  -none -x -y|snap- align-none center end start|snap- always normal|snap- both none x y|snap- mandatory proximity|touch- auto manipulation none|touch-pan- left right x|touch-pan- down up y|touch-pinch-zoom |select- all auto none text|forced-color-adjust- auto none| normal size| baseline bottom middle sub super text-bottom text-top top| bounce none ping pulse spin| auto square video| auto fr max min px|none | auto full px| fixed local scroll|clip- border content padding text|origin- border content padding| bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| no-repeat repeat repeat-round repeat-space repeat-x repeat-y| auto contain cover| gradient-to-b gradient-to-bl gradient-to-br gradient-to-l gradient-to-r gradient-to-t gradient-to-tl gradient-to-tr none|blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay saturation screen soft-light|to- b bl br l r t tl tr| auto dvh fit full lh lvh max min px screen svh| dashed dotted double hidden none solid| collapse separate|px |auto |full | content none strict| inline-size size|layout |paint |style | around baseline between center center-safe end end-safe evenly normal start stretch| alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out| dashed dotted double solid wavy| auto from-font|reverse |initial | in in-out initial linear out| col col-reverse row row-reverse| nowrap wrap wrap-reverse| auto initial none| black bold extrabold extralight light medium normal semibold thin| condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow- col col-dense dense row row-dense| none subgrid| auto dvh dvw fit full lh lvh lvw max min px screen svh svw| block flex grid table| auto dvw fit full lvw max min px screen svw| loose none normal px relaxed snug tight|through |item | inside outside| decimal disc none| auto px| clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip| add exclude intersect subtract| alpha luminance match|origin- border content fill padding stroke view|type- alpha luminance| circle ellipse| closest-corner closest-side farthest-corner farthest-side|at- bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| dvh fit full lh lvh max min none px screen svh| auto dvh dvw fit full lh lvh lvw max min none px screen svh svw| dvw fit full lvw max min none px screen svw| auto dvh dvw fit full lvh lvw max min none prose px svh svw| auto dvh dvw fit full lvh lvw max min none px screen svh svw| contain cover fill none scale-down| first last none| distant dramatic midrange near none normal|inset | full none|3d | auto smooth|gutter- auto both stable| auto none thin| inner none| auto dvh dvw fit full lvh lvw max min px svh svw|base | center end justify left right start| clip ellipsis| balance nowrap pretty wrap| normal tight tighter wide wider widest| cpu gpu none| 3d flat| all colors none opacity shadow transform| discrete normal| full px| auto dvh dvw fit full lvh lvw max min px screen svh svw| auto contents scroll transform`
      .split(`|`)
      .map((e) => {
        let t = e.split(` `),
          n = t.shift();
        for (let e = 0; e < t.length; e++) t[e] = n + t[e];
        return t;
      }),
  ya = aa(
    `0000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4422400002046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422`,
  ),
  ba = aa(
    `ɠ222222222222222222222222222222222222222222222222222222222222˕4222226>ʶ22ʷʺʷ2ʸʷ42ʴ2ʓ22>621422ɶ222ɹɼɷɺɷɺ22ɱ42222ɨ2ɧ26622ɘɓ244ƸƵ222]d24242ǖǓƚÄȫ2263ȨȥȨ2222222ǣ222222222222222222ǂƽ2ƾƵ2222222422222ƜƑ22222222222222222222144Ŧţ22Ţş222222222222222222222ĸ2ı68ĦģĦɡŰ4Ġ«®ĝ822ĔđĔ2ē2222622`,
  ),
  xa = aa(
    `02222222222222222222222222222222222222222222222222222222222222222202022222222222EH2200IL021042222Y\\222IL0cf2e10j2222U00X202[^2y0000120|{~22:22|22222222222G000qOVI00000}2>40000B00000I¨©000¬00000000000000021M®­00°000000000000000000000222HGHa1º222¿2À2222ÉÌ000­°2±`,
  ),
  Sa = new Int32Array(995),
  Ca = new Int32Array(995),
  wa = new Int32Array(995),
  Ta = ``,
  Ea = new Int32Array(1038);
{
  let e = new Map(),
    t = 0,
    n = 0;
  for (let r = 0; r < ya.length; r++)
    for (let i of va[xa[r]]) {
      let a = e.get(i);
      (a === void 0 &&
        ((a = t++),
        e.set(i, a),
        (Ea[a * 2] = Ta.length),
        (Ea[a * 2 + 1] = i.length),
        (Ta += i)),
        (Sa[n] = ya[r]),
        (Ca[n] = ba[r]),
        (wa[n] = a),
        n++);
    }
}
var Da = aa(`0b2N:222@R>F@286¦2@H2D266226FB22B2>BD\\6N22222Z222D222p`),
  Oa = B(z(`1::24444432:442:44:44>222222:44:4421322511111311111114`)),
  ka = aa(
    `24A;33N=C@H4A;33N=C@<27;83:;8393NQ:3NQʰ222ˉºŴŽ2R2=18cƴÅŇ=cĞÛC1ƈǝȈ:ħ25=11D3A@4=<1;1DEr25;11B3?<6;:371BCn9@7=<8192>2E121@9@EHE@9>2T25511<398454131<=V25511<398454131<=ƧNž2Đå242L222290000f22500ɛ000ǘ222`,
  ),
  Aa = z(`ĳ`),
  ja = z(``),
  Ma = z(`1`),
  Na = {
    GROUP_COUNT: oa,
    customValidatorNames: sa,
    edgeStart: ca,
    labelStart: la,
    labelText: ua,
    edgeTarget: da,
    nodeGroup: fa,
    nodeVlist: _a,
    vlistPat: pa,
    vlistOps: ma,
    vlistRef: ha,
    vlistGroup: ga,
    litAnchor: Sa,
    litGroup: Ca,
    litPool: wa,
    poolOffsets: Ea,
    poolText: Ta,
    adjGid: Da,
    adjStart: Oa,
    adjTgt: ka,
    patGid: Aa,
    patTgt: ja,
    postfixLookupGroups: Ma,
    orderSensitiveModifiers: `* ** after backdrop before details-content file first-letter first-line marker placeholder selection`,
  },
  Pa = `line` in Error(),
  Fa = -1,
  Ia = -1,
  La = (e, t, n) => {
    let r = 2166136261;
    for (let i = t; i < n; i++) r = Math.imul(r ^ e.charCodeAt(i), 16777619);
    return r;
  },
  Ra = (e, t, n) => {
    let r = n - t,
      i = Math.imul(r, 2654435761) ^ e.charCodeAt(t);
    if (r > 3) {
      let a = r >> 2,
        o = r >> 1;
      ((i = Math.imul(
        i ^
          (e.charCodeAt(t + 1) << 8) ^
          (e.charCodeAt(t + 2) << 16) ^
          e.charCodeAt(t + a),
        2246822507,
      )),
        (i = Math.imul(
          i ^
            (e.charCodeAt(t + o) << 8) ^
            (e.charCodeAt(t + o + a) << 16) ^
            e.charCodeAt(n - 3),
          3266489909,
        )),
        (i ^= (e.charCodeAt(n - 2) << 8) ^ (e.charCodeAt(n - 1) << 16)));
      for (let r = t + 3, a = n - 4; r < t + 8 && r < a; r++, a--)
        i = Math.imul(i ^ e.charCodeAt(r) ^ (e.charCodeAt(a) << 8), 16777619);
    }
    return i ^ (i >>> 15);
  },
  za = (e, t, n = {}) => {
    let {
        GROUP_COUNT: r,
        edgeStart: i,
        labelStart: a,
        labelText: o,
        edgeTarget: s,
        nodeGroup: c,
        nodeVlist: l,
        vlistPat: u,
        vlistOps: d,
        vlistRef: f,
        vlistGroup: p,
        litAnchor: m,
        litGroup: h,
        litPool: g,
        poolOffsets: _,
        poolText: v,
        adjGid: y,
        adjStart: b,
        adjTgt: x,
        patGid: S,
        patTgt: C,
        postfixLookupGroups: w,
        customValidatorNames: T,
        orderSensitiveModifiers: E,
      } = e,
      D = new Int32Array(r).fill(-1);
    for (let e = 0; e < y.length; e++) D[y[e]] = e;
    let O = 0;
    for (let e = 0; e + 1 < b.length; e++) {
      let t = b[e + 1] - b[e];
      t > O && (O = t);
    }
    let k = 32;
    for (; k < 2 * (1 + O + S.length);) k <<= 1;
    let A = new Int32Array(f.length + 1);
    for (let e = 0; e < f.length; e++) A[e + 1] = A[e] + u[f[e] + 1] - u[f[e]];
    let ee = new Uint8Array(r);
    for (let e = 0; e < w.length; e++) ee[w[e]] = 1;
    let te = i.length - 1,
      ne = new Uint8Array(te),
      j = 0,
      M = !0;
    for (let e = 0; e < m.length; e++) {
      ne[m[e]] = 1;
      let t = _[g[e] * 2 + 1];
      t > j && (j = t);
      let n = v.charCodeAt(_[g[e] * 2]);
      (n === 91 || n === 40) && (M = !1);
    }
    let re = 1;
    for (; re < m.length * 2;) re <<= 1;
    let ie = new Int32Array(re).fill(-1);
    for (let e = 0; e < m.length; e++) {
      let t = _[g[e] * 2],
        n =
          ((La(v, t, t + _[g[e] * 2 + 1]) ^ Math.imul(m[e], 2654435761)) | 0) &
          (re - 1);
      for (; ie[n] !== -1;) n = (n + 1) & (re - 1);
      ie[n] = e;
    }
    let N = (e, t, n, r) => {
        let i = ((La(t, n, r) ^ Math.imul(e, 2654435761)) | 0) & (re - 1),
          a = r - n;
        for (;;) {
          let r = ie[i];
          if (r === -1) return -1;
          if (m[r] === e && _[g[r] * 2 + 1] === a) {
            let e = _[g[r] * 2],
              i = !0;
            for (let r = 0; r < a; r++)
              if (v.charCodeAt(e + r) !== t.charCodeAt(n + r)) {
                i = !1;
                break;
              }
            if (i) return h[r];
          }
          i = (i + 1) & (re - 1);
        }
      },
      ae = n.cacheSize ?? 8192,
      oe = n.prefix ?? e.prefix ?? ``,
      se = oe === `` ? `` : oe + `:`,
      ce = se.length,
      le = (T ?? []).map((e) => {
        let n = t && t[e];
        if (!n) throw Error(`cn: missing validator ` + e);
        return n;
      }),
      ue =
        /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
      P = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
      de = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
      fe =
        /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
      pe = 0,
      me = -1,
      he = -1,
      F = -1,
      I = -1,
      ge = (e) =>
        (e >= 97 && e <= 122) ||
        (e >= 65 && e <= 90) ||
        (e >= 48 && e <= 57) ||
        e === 95,
      _e = (e) => /\s/.test(String.fromCharCode(e)),
      ve = (e, t, n) => {
        if (((pe = 0), (me = -1), n - t < 3)) return;
        let r = e.charCodeAt(t),
          i = e.charCodeAt(n - 1);
        if (r === 91 && i === 93) pe = 1;
        else if (r === 40 && i === 41) pe = 2;
        else return;
        ((F = t + 1), (I = n - 1));
        let a = t + 1;
        if (ge(e.charCodeAt(a))) {
          for (a++; a < n - 1;) {
            let t = e.charCodeAt(a);
            if (!ge(t) && t !== 45) break;
            a++;
          }
          a < n - 2 &&
            e.charCodeAt(a) === 58 &&
            ((me = t + 1), (he = a), (F = a + 1));
        }
      },
      ye = (e, t, n, r) => {
        if (n - t !== r.length) return !1;
        for (let n = 0; n < r.length; n++)
          if (e.charCodeAt(t + n) !== r.charCodeAt(n)) return !1;
        return !0;
      },
      be = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
      xe = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
      Se = (e) => !!e && !Number.isNaN(Number(e)),
      Ce = (e, t, n) => {
        if (n - t < 11 || !ye(e, t, t + 10, `@container`)) return !1;
        if (e.charCodeAt(t + 10) === 47) return n - t >= 12;
        let r = e.charCodeAt(t + 11);
        return (
          (r === 115 && n - t >= 17 && ye(e, t + 10, t + 16, `-size/`)) ||
          (r === 110 && n - t >= 19 && ye(e, t + 10, t + 18, `-normal/`))
        );
      },
      we = [1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2],
      Te =
        `length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight`
          .split(`|`)
          .map((e) => e.split(` `)),
      Ee = [2, 3, 1, 0, 0, 0, 4, 5, 0, 0, 0, 0, 0, 1, 1],
      De = (e, t, n, r) => {
        if (e >= 10) {
          if (e >= 25) return le[e - 25](t.slice(n, r));
          let i = e - 10;
          if (pe !== we[i]) return !1;
          if (me >= 0) {
            for (let e of Te[i]) if (ye(t, me, he, e)) return !0;
            return !1;
          }
          switch (Ee[i]) {
            case 0:
              return !1;
            case 1:
              return !0;
            case 2: {
              let e = t.slice(F, I);
              return ue.test(e) && !P.test(e);
            }
            case 3:
              return Se(t.slice(F, I));
            case 4:
              return fe.test(t.slice(F, I));
            default:
              return de.test(t.slice(F, I));
          }
        }
        switch (e) {
          case 0:
            return !0;
          case 1:
            return pe === 0;
          case 2:
            return pe === 1;
          case 3:
            return pe === 2;
          case 4:
            return be.test(t.slice(n, r));
          case 5:
            return Se(t.slice(n, r));
          case 6: {
            let e = t.slice(n, r);
            return !!e && Number.isInteger(Number(e));
          }
          case 7:
            return r > n && t.charCodeAt(r - 1) === 37 && Se(t.slice(n, r - 1));
          case 8:
            return xe.test(t.slice(n, r));
          default:
            return Ce(t, n, r);
        }
      },
      Oe = new Set(typeof E == `string` ? E.split(` `) : E),
      ke = (e, t, n, r, i, a) => {
        let o = La(t, n, r) ^ (i ? 2654435769 : 0),
          s = e.get(o);
        if (s !== void 0)
          outer: for (let e = 0; e < s.length; e++) {
            let a = s[e];
            if (a.imp === i && a.k.length === r - n) {
              for (let e = 0; e < a.k.length; e++)
                if (a.k.charCodeAt(e) !== t.charCodeAt(n + e)) continue outer;
              return a.id;
            }
          }
        else e.set(o, (s = []));
        let c = t.slice(n, r),
          l = a(c);
        return (s.push({ k: c, imp: i, id: l }), l);
      },
      Ae = new Map(),
      je = new Map(),
      Me = 2,
      Ne = 4096,
      Pe = (e, t) => {
        let n = [],
          r = 0,
          i = 0,
          a = 0;
        for (let t = 0; t < e.length; t++) {
          let o = e.charCodeAt(t);
          r === 0 && i === 0 && o === 58
            ? (n.push(e.slice(a, t)), (a = t + 1))
            : o === 91
              ? r++
              : o === 93
                ? r--
                : o === 40
                  ? i++
                  : o === 41 && i--;
        }
        n.push(e.slice(a));
        let o = n[0];
        if (n.length > 1) {
          let e = [],
            t = [];
          for (let r of n)
            r.charCodeAt(0) === 91 || Oe.has(r)
              ? (t.length && (e.push(...t.sort()), (t = [])), e.push(r))
              : t.push(r);
          (t.length && e.push(...t.sort()), (o = e.join(`:`)));
        }
        let s = t ? o + ` !` : o,
          c = je.get(s);
        return (c === void 0 && je.set(s, (c = Me++)), c);
      },
      Fe = new Map(),
      Ie = r,
      Le = r + 4096,
      Re = () => Ie++,
      ze = 2097152,
      Be = 8192,
      Ve = new Int32Array(Be),
      He = Array(Be).fill(null),
      Ue = new Int32Array(Be),
      We = new Int32Array(Be),
      Ge = new Uint8Array(Be),
      Ke = 0,
      qe = (e, t, n, r, i, a, o, s) => {
        let c = e;
        if (He[e] !== null) {
          if (He[e | 1] === null) c = e | 1;
          else if (!(Ke++ & 3)) c = e | ((Ke >> 2) & 1);
          else return;
        }
        ((He[c] = t.slice(n, r)),
          (Ve[c] = i),
          (Ue[c] = a),
          (We[c] = o),
          (Ge[c] = s));
      },
      Je = () => He.fill(null),
      Ye = 256,
      Xe = [
        new Int32Array(Ye),
        new Int32Array(Ye),
        new Int32Array(Ye),
        new Int32Array(Ye),
      ],
      [Ze, Qe, $e, et] = Xe,
      tt = new Uint8Array(Ye),
      nt = new Uint8Array(Ye),
      rt = () => {
        ((Ye *= 2),
          (Xe = Xe.map((e) => {
            let t = new Int32Array(Ye);
            return (t.set(e), t);
          })),
          ([Ze, Qe, $e, et] = Xe));
        let e = new Uint8Array(Ye);
        (e.set(tt), (tt = e), (nt = new Uint8Array(Ye)));
      },
      it = 64,
      at = new Int32Array(it),
      ot = new Int32Array(it),
      st = new Int32Array(r),
      ct = 2048,
      lt = 21,
      ut = new Float64Array(ct),
      dt = new Int32Array(ct),
      ft = 0,
      pt = (e, t) => {
        if (e === 0 && t < r) return st[t] === ft ? 1 : ((st[t] = ft), 0);
        let n = e * 2097152 + t + 1,
          i = Math.imul(n, 2654435761) >>> lt;
        for (; dt[i] === ft;) {
          if (ut[i] === n) return 1;
          i = (i + 1) & (ct - 1);
        }
        return ((ut[i] = n), (dt[i] = ft), 0);
      },
      mt = (e, t, n, r, i) => {
        if (
          n - t >= 2 &&
          e.charCodeAt(t) === 91 &&
          e.charCodeAt(n - 1) === 93
        ) {
          let r = -1;
          for (let i = t + 1; i < n - 1; i++)
            if (e.charCodeAt(i) === 58) {
              r = i;
              break;
            }
          return r === -1 || r === t + 1 ? Fa : ke(Fe, e, t + 1, r, 0, Re);
        }
        if (r >= 0 && c[r] >= 0) return c[r];
        for (let t = i - 1; t >= 0; t--) {
          let r = ot[t];
          if (r > n) continue;
          let i = at[t],
            a = n - r;
          if (ne[i] === 1 && a > 0 && a <= j) {
            let t = e.charCodeAt(r);
            if (M === !1 || (t !== 91 && t !== 40)) {
              let t = N(i, e, r, n);
              if (t >= 0) return t;
            }
          }
          let o = l[i];
          if (o < 0) continue;
          let s = f[o],
            c = u[s],
            m = u[s + 1];
          if (c === m) continue;
          ve(e, r, n);
          let h = A[o] - c;
          for (let t = c; t < m; t++) if (De(d[t], e, r, n)) return p[h + t];
        }
        return Fa;
      },
      ht = (e) => {
        let t = e.length,
          n = 0,
          c = 0,
          u = !1;
        ((Me > Ne || Ae.size > Ne) &&
          ((Ae = new Map()), (je = new Map()), (Me = 2), Je()),
          Ie > Le && ((Fe = new Map()), (Ie = r), Je()));
        let d = 0;
        for (; d < t;) {
          let f = e.charCodeAt(d);
          if (f === 32 || (f >= 9 && f <= 13) || (f >= 160 && _e(f))) {
            (f !== 32 && (u = !0), d++);
            continue;
          }
          let p = d,
            m = 0;
          for (; d < t;) {
            if (((f = e.charCodeAt(d)), f <= 32)) {
              if (f === 32) break;
              if (f >= 9 && f <= 13) {
                u = !0;
                break;
              }
            } else if (f >= 160 && _e(f)) {
              u = !0;
              break;
            }
            ((m = Math.imul(m ^ f, 16777619)), d++);
          }
          let h = d,
            g = h - p;
          n === Ye && rt();
          let _ = n++;
          ((Ze[_] = p), (Qe[_] = h), (c += g), (m ^= Math.imul(g, 2654435761)));
          let v = m ^ (m >>> 15),
            y = v & 8190;
          {
            let t = -1;
            if (
              (Ve[y] === v && He[y] !== null && He[y].length === g
                ? (t = y)
                : Ve[y | 1] === v &&
                  He[y | 1] !== null &&
                  He[y | 1].length === g &&
                  (t = y | 1),
              t >= 0)
            ) {
              let n = He[t],
                r = !0;
              for (let t = 0; t < g; t++)
                if (n.charCodeAt(t) !== e.charCodeAt(p + t)) {
                  r = !1;
                  break;
                }
              if (r) {
                (($e[_] = Ue[t]), (et[_] = We[t]), (tt[_] = Ge[t]));
                continue;
              }
            }
          }
          let b = p;
          if (ce !== 0) {
            if (h - p <= ce || !e.startsWith(se, p)) {
              (($e[_] = Fa), qe(y, e, p, h, v, Fa, 0, 0));
              continue;
            }
            b = p + ce;
          }
          let x = 0,
            S = 0,
            C = -1,
            w = -1;
          for (let t = b; t < h; t++) {
            let n = e.charCodeAt(t);
            if (x === 0 && S === 0) {
              if (n === 58) {
                C = t;
                continue;
              }
              if (n === 47) {
                w = t;
                continue;
              }
            }
            n === 91 ? x++ : n === 93 ? x-- : n === 40 ? S++ : n === 41 && S--;
          }
          let T = C >= b ? C + 1 : b,
            E = T,
            D = h,
            O = !1,
            k = 0;
          D > E && e.charCodeAt(D - 1) === 33
            ? ((O = !0), D--)
            : D > E && e.charCodeAt(E) === 33 && ((O = !0), E++, (k = 1));
          let A = -1;
          w > T && ((A = w + k), A >= D && (A = -1));
          let te = E;
          D - E > 1 && e.charCodeAt(E) === 45 && (te = E + 1);
          let j = 0,
            M = 0,
            re = 0,
            ie = -1,
            N = 0;
          (l[0] >= 0 || ne[0] === 1) && ((at[0] = 0), (ot[0] = te), (N = 1));
          let ae = Ia,
            oe = 0;
          for (let t = te; t < D; t++)
            if ((t === A && ((ae = M < re ? Ia : j), (oe = N)), j !== Ia)) {
              let n = e.charCodeAt(t),
                r = -1;
              if (M < re)
                o.charCodeAt(M) === n
                  ? (M++, M === re && (r = j = ie))
                  : (j = Ia);
              else {
                let e = i[j],
                  t = i[j + 1],
                  c = Ia;
                for (let i = e; i < t; i++) {
                  let e = a[i];
                  if (o.charCodeAt(e) === n) {
                    a[i + 1] - e === 1
                      ? (r = c = s[i])
                      : ((M = e + 1), (re = a[i + 1]), (ie = s[i]), (c = j));
                    break;
                  }
                }
                j = c;
              }
              if (
                r >= 0 &&
                (l[r] >= 0 || ne[r] === 1) &&
                t + 1 < D &&
                e.charCodeAt(t + 1) === 45
              ) {
                if (N === it) {
                  it *= 2;
                  let e = new Int32Array(it);
                  (e.set(at), (at = e));
                  let t = new Int32Array(it);
                  (t.set(ot), (ot = t));
                }
                ((at[N] = r), (ot[N] = t + 2), N++);
              }
            }
          A === D && ((ae = M < re ? Ia : j), (oe = N));
          let le = M < re ? Ia : j,
            ue,
            P = !1;
          if (A >= 0) {
            if (
              ((P = !0),
              (ue = mt(e, E, A, ae, oe)),
              ue !== Fa && ue < r && ee[ue])
            ) {
              let t = mt(e, E, D, le, N);
              t !== Fa && t !== ue && ((ue = t), (P = !1));
            } else ue === Fa && ((ue = mt(e, E, D, le, N)), (P = !1));
          } else ue = mt(e, E, D, le, N);
          let de = 0,
            fe = 0;
          (ue === Fa
            ? ($e[_] = Fa)
            : ((fe = +!!P),
              (de = b >= C ? +!!O : ke(Ae, e, b, C, +!!O, (e) => Pe(e, O))),
              ($e[_] = ue),
              (tt[_] = fe),
              (et[_] = de)),
            qe(y, e, p, h, v, ue, de, fe));
        }
        if (n === 0) return ``;
        if (n === 1)
          return Ze[0] === 0 && Qe[0] === t ? e : e.slice(Ze[0], Qe[0]);
        if (n * k > ct) {
          for (; n * k > ct;) ((ct <<= 1), lt--);
          ((ut = new Float64Array(ct)), (dt = new Int32Array(ct)));
        }
        if (Me >= ze || Ie >= ze)
          throw Error(`cn: too many distinct classes in one merge`);
        ((ft = (ft + 1) | 0), ft === 0 && (st.fill(0), dt.fill(0), (ft = 1)));
        let f = !1;
        for (let e = n - 1; e >= 0; e--) {
          let t = $e[e];
          if (t === Fa) {
            nt[e] = 1;
            continue;
          }
          let n = et[e];
          if (pt(n, t) === 1) ((nt[e] = 0), (f = !0));
          else if (((nt[e] = 1), t < r)) {
            let r = D[t];
            if (r >= 0) for (let e = b[r]; e < b[r + 1]; e++) pt(n, x[e]);
            if (tt[e] & 1)
              for (let e = 0; e < S.length; e++) S[e] === t && pt(n, C[e]);
          }
        }
        if (!f && !u && t === c + n - 1) return e;
        let p = ``,
          m = 0;
        for (; m < n;) {
          if (!nt[m]) {
            m++;
            continue;
          }
          let t = Ze[m],
            r = Qe[m],
            i = m + 1;
          for (; i < n && nt[i] && Ze[i] === r + 1 && e.charCodeAt(r) === 32;)
            ((r = Qe[i]), i++);
          (p.length > 0 && (p += ` `), (p += e.slice(t, r)), (m = i));
        }
        return p;
      },
      gt = 16384,
      _t = new Int32Array(gt * 2),
      vt = 0,
      yt = 1,
      bt = Object.create(null),
      xt = Object.create(null),
      St = new Map(),
      Ct = new Map(),
      wt = 0,
      Tt = 0,
      Et = () => {
        ((vt ^= gt), (yt = (yt + 1) | 0), (Tt = 0));
      },
      Dt = (e) => {
        let t = bt[e];
        if (t !== void 0) return t;
        let n = Ra(e, 0, e.length),
          r = (n & 16383) + vt,
          i = _t[r] === (n ^ yt) || _t[r ^ gt] === (n ^ (yt - 1));
        return i && ((t = xt[e]), t !== void 0)
          ? ((bt[e] = t), t)
          : ((t = ht(e)),
            i
              ? ((bt[e] = t),
                ++wt > ae &&
                  ((wt = 0), (xt = bt), (bt = Object.create(null)), Et()))
              : ((_t[r] = n ^ yt), ++Tt > gt && Et()),
            t);
      },
      Ot = (e) => {
        let t = St.get(e);
        if (t !== void 0) return t;
        let n = Ra(e, 0, e.length),
          r = (n & 16383) + vt,
          i = _t[r] === (n ^ yt) || _t[r ^ gt] === (n ^ (yt - 1));
        return i && ((t = Ct.get(e)), t !== void 0)
          ? (St.set(e, t), t)
          : ((t = ht(e)),
            i
              ? (St.set(e, t),
                ++wt > ae && ((wt = 0), (Ct = St), (St = new Map()), Et()))
              : ((_t[r] = n ^ yt), ++Tt > gt && Et()),
            t);
      },
      kt = (e) => {
        let t = Ra(e, 0, e.length),
          n = (t & 16383) + vt;
        return (
          _t[n] === (t ^ yt) ||
          _t[n ^ gt] === (t ^ (yt - 1)) ||
          ((_t[n] = t ^ yt), ++Tt > gt && Et(), !1)
        );
      },
      At =
        ae === 0
          ? ht
          : Pa
            ? (e) => {
                let t = St.get(e);
                return t === void 0 ? Ot(e) : t;
              }
            : Dt;
    return {
      merge: function () {
        return arguments.length === 1 && typeof arguments[0] == `string`
          ? At(arguments[0])
          : At(Ha.apply(null, arguments));
      },
      mergeString: At,
      seenBefore: ae === 0 ? () => !1 : kt,
      mergeUncached: ht,
    };
  },
  Ba = (e, t) => {
    if (!e) return ``;
    if (typeof e == `string`) return e;
    let n = ``;
    if (typeof e.length == `number` && (!t || Array.isArray(e))) {
      let r = e;
      for (let e = 0; e < r.length; e++) {
        let i = r[e];
        if (!i) continue;
        let a = typeof i == `string` ? i : Ba(i, t);
        a && (n && (n += ` `), (n += a));
      }
      return n;
    }
    if (t) {
      if (typeof e == `number`) return `` + e;
      if (typeof e == `object`)
        for (let t in e) e[t] && (n && (n += ` `), (n += t));
    }
    return n;
  },
  Va = (e, t) => {
    let n = ``;
    for (let r = 0; r < e.length; r++) {
      let i = e[r];
      if (!i) continue;
      let a = typeof i == `string` ? i : Ba(i, t);
      a && (n && (n += ` `), (n += a));
    }
    return n;
  },
  Ha = function () {
    return Va(arguments, !1);
  },
  Ua = 256,
  Wa = 16,
  Ga = 1024,
  Ka = 4096,
  qa = (e, t) => {
    let n = t === void 0 ? () => !0 : t.seenBefore,
      r = t === void 0 ? e : t.mergeUncached,
      i = new Map(),
      a = new Map(),
      o = 0,
      s = null,
      c = null,
      l = [],
      u = [],
      d = 0,
      f = (t, n, r) => {
        c === null &&
          ((c = Array(Ka).fill(``)),
          (l = Array(Ka).fill(``)),
          (u = Array(Ka).fill(``)));
        let i = Ra(t, 0, t.length) & 4094;
        if (c[i] === t && l[i] === n) return u[i];
        if (c[i | 1] === t && l[i | 1] === n) return u[i | 1];
        let a = e(r ? n + ` ` + t : t),
          o = c[i] === `` ? i : i | (c[i | 1] === `` ? 1 : d++ & 1);
        return ((c[o] = t), (l[o] = n), (u[o] = a), a);
      },
      p = (e, t, n, r) => {
        let i = 0;
        if (t) {
          if (t !== e.a0) return !1;
          i = 1;
        }
        if (n) {
          if (n !== (i === 0 ? e.a0 : e.a1)) return !1;
          i++;
        }
        if (r) {
          if (r !== (i === 0 ? e.a0 : i === 1 ? e.a1 : e.a2)) return !1;
          i++;
        }
        return i === e.t;
      },
      m = (e, t) => {
        let n = e.a,
          r = 0;
        for (let e = 0; e < t.length; e++) {
          let i = t[e];
          if (i) {
            if (i !== n[r]) return !1;
            r++;
          }
        }
        return r === e.t;
      },
      h = (t, c) => {
        let l = t.length,
          u = s === null ? null : s.n;
        if (!c) {
          if (u !== null && m(u, t)) return ((s = u), u.r);
          if (s !== null && s !== u && m(s, t)) return s.r;
        }
        let d = ``,
          p = -1,
          h = 0,
          g = !1;
        for (let e = 0; e < l; e++) {
          let n = t[e];
          if (n) {
            if (typeof n != `string`) {
              if (((n = t[e] = Ba(n, !0)), !n)) continue;
              g = !0;
            }
            (p < 0 && ((d = n), (p = e)), h++);
          }
        }
        if (h === 0) return ``;
        if (h === 1) return e(d);
        if (g) {
          if (u !== null && m(u, t)) return ((s = u), u.r);
          if (s !== null && s !== u && m(s, t)) return s.r;
        }
        let _ = i.get(d);
        _ === void 0 && ((_ = a.get(d)), _ !== void 0 && i.set(d, _));
        let v = null;
        if (_ !== void 0) {
          if (_.skip > 0) {
            (_.skip--, (s = null));
            let e = d;
            for (let n = p + 1; n < l; n++) {
              let r = t[n];
              r && (e += ` ` + r);
            }
            return f(e, ``, !1);
          }
          let e = _.e;
          outer: for (let n = 0; n < e.length; n++) {
            let r = e[n];
            if (r.t !== h) continue;
            let i = r.a,
              a = 1;
            for (let e = p + 1; e < l; e++) {
              let n = t[e];
              if (n && n !== i[a++]) continue outer;
            }
            v = r;
            break;
          }
          v !== null && (_.miss = 0);
        }
        if (v === null) {
          let s = d,
            c = [d];
          for (let e = p + 1; e < l; e++) {
            let n = t[e];
            n && ((s += ` ` + n), c.push(n));
          }
          if (!n(s)) return r(s);
          ((v = {
            r: e(s),
            t: c.length,
            a0: c[0],
            a1: c[1],
            a2: c[2] ?? ``,
            a: c,
            n: null,
          }),
            _ === void 0
              ? i.set(d, (_ = { e: [], miss: 0, skip: 0, at: 0 }))
              : ++_.miss > Wa &&
                ((_.miss = Wa), (_.skip = Ga), (_.e.length = 0), (_.at = 0)));
          let u = _.e;
          (u.length < Ua
            ? u.push(v)
            : ((u[_.at] = v), (_.at = (_.at + 1) & 255)),
            ++o > 1e3 && ((o = 0), (a = i), (i = new Map())));
        }
        return (s !== null && s !== v && (s.n = v), (s = v), v.r);
      },
      g = (t) => (Array.isArray(t) ? h(t.slice(), !1) : e(Ba(t, !0)));
    return function (t, n, r) {
      let a = arguments.length;
      if ((a | 1) == 3) {
        let e = s;
        if (e !== null) {
          let i = e.n;
          if (i !== null && p(i, t, n, r)) return ((s = i), i.r);
          if (e !== i && p(e, t, n, r)) return e.r;
        }
        if (a === 2 && typeof n == `string` && n !== ``) {
          let e = i.get(t);
          if (e !== void 0 && e.skip > 0)
            return (e.skip--, (s = null), f(n, t, !0));
        }
        return h([t, n, r], !0);
      }
      if (a === 1) return typeof t == `string` ? e(t) : g(t);
      let o = s;
      if (o !== null) {
        let e = o.n;
        if (e !== null) {
          let t = e.a,
            n = 0,
            r = !0;
          for (let e = 0; e < a; e++) {
            let i = arguments[e];
            if (i) {
              if (i !== t[n]) {
                r = !1;
                break;
              }
              n++;
            }
          }
          if (r && n === e.t) return ((s = e), e.r);
        }
        if (o !== e) {
          let e = o.a,
            t = 0,
            n = !0;
          for (let r = 0; r < a; r++) {
            let i = arguments[r];
            if (i) {
              if (i !== e[t]) {
                n = !1;
                break;
              }
              t++;
            }
          }
          if (n && t === o.t) return o.r;
        }
      }
      let c = [];
      for (let e = 0; e < a; e++) c.push(arguments[e]);
      return h(c, !0);
    };
  },
  Ja = za(Na),
  Ya = qa(Ja.mergeString, Ja);
Ja.merge;
var Xa = ra(
  `group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
  {
    variants: {
      variant: {
        default: `bg-primary text-primary-foreground hover:bg-primary/80`,
        outline: `border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50`,
        secondary: `bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground`,
        ghost: `hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50`,
        destructive: `bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40`,
        link: `text-primary underline-offset-4 hover:underline`,
      },
      size: {
        default: `h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2`,
        xs: `h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3`,
        sm: `h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5`,
        lg: `h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2`,
        icon: `size-8`,
        "icon-xs": `size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3`,
        "icon-sm": `size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg`,
        "icon-lg": `size-9`,
      },
    },
    defaultVariants: { variant: `default`, size: `default` },
  },
);
function Za({
  className: e,
  variant: t = `default`,
  size: n = `default`,
  ...r
}) {
  return (0, L.jsx)(Qi, {
    "data-slot": `button`,
    className: Ya(Xa({ variant: t, size: n, className: e })),
    ...r,
  });
}
var Qa = N.createContext(void 0);
function $a() {
  let e = N.useContext(Qa);
  if (e === void 0) throw Error(xi(13));
  return e;
}
var eo = { imageLoadingStatus: () => null },
  to = N.forwardRef(function (e, t) {
    let { className: n, render: r, style: i, ...a } = e,
      [o, s] = N.useState(`idle`),
      c = { imageLoadingStatus: o },
      l = N.useMemo(
        () => ({ imageLoadingStatus: o, setImageLoadingStatus: s }),
        [o, s],
      ),
      u = Gi(`span`, e, {
        state: c,
        ref: t,
        props: a,
        stateAttributesMapping: eo,
      });
    return (0, L.jsx)(Qa.Provider, { value: l, children: u });
  });
function no(e) {
  N.useEffect(e, Bi);
}
var ro = null;
globalThis.requestAnimationFrame;
var io = new (class {
    callbacks = [];
    callbacksCount = 0;
    nextId = 1;
    startId = 1;
    isScheduled = !1;
    tick = (e) => {
      this.isScheduled = !1;
      let t = this.callbacks,
        n = this.callbacksCount;
      if (
        ((this.callbacks = []),
        (this.callbacksCount = 0),
        (this.startId = this.nextId),
        n > 0)
      )
        for (let n = 0; n < t.length; n += 1) t[n]?.(e);
    };
    request(e) {
      let t = this.nextId;
      return (
        (this.nextId += 1),
        this.callbacks.push(e),
        (this.callbacksCount += 1),
        (this.isScheduled ||= (requestAnimationFrame(this.tick), !0)),
        t
      );
    }
    cancel(e) {
      let t = e - this.startId;
      t < 0 ||
        t >= this.callbacks.length ||
        (this.callbacks[t] !== null &&
          ((this.callbacks[t] = null), --this.callbacksCount));
    }
  })(),
  ao = class e {
    static create() {
      return new e();
    }
    static request(e) {
      return io.request(e);
    }
    static cancel(e) {
      return io.cancel(e);
    }
    currentId = ro;
    request(e) {
      (this.cancel(),
        (this.currentId = io.request(() => {
          ((this.currentId = ro), e());
        })));
    }
    cancel = () => {
      this.currentId !== ro &&
        (io.cancel(this.currentId), (this.currentId = ro));
    };
    disposeEffect = () => this.cancel;
  };
function oo() {
  let e = Qr(ao.create).current;
  return (no(e.disposeEffect), e);
}
function so(e) {
  return e == null ? e : `current` in e ? e.current : e;
}
var co = `data-starting-style`,
  lo = `data-ending-style`,
  uo = c(m(), 1),
  fo = null;
function po(e) {
  if (!fo) {
    let e = [];
    ((fo = e),
      queueMicrotask(() => {
        ((fo = null),
          uo.flushSync(() => {
            for (let t of e) t();
          }));
      }));
  }
  fo.push(e);
}
function mo(e, t = !1, n = !1) {
  let r = oo();
  return ti((i, a = null) => {
    r.cancel();
    let o = so(e);
    if (o == null) return;
    let s = o,
      c = () => {
        n
          ? po(() => {
              a?.aborted || i();
            })
          : uo.flushSync(i);
      };
    if (
      typeof s.getAnimations != `function` ||
      globalThis.BASE_UI_ANIMATIONS_DISABLED
    ) {
      i();
      return;
    }
    function l() {
      Promise.all(s.getAnimations().map((e) => e.finished)).then(
        () => {
          a?.aborted || c();
        },
        () => {
          a?.aborted ||
            (s
              .getAnimations()
              .some((e) => e.pending || e.playState !== `finished`)
              ? l()
              : c());
        },
      );
    }
    if (t) {
      let e = co;
      if (!s.hasAttribute(e)) {
        r.request(l);
        return;
      }
      let t = new MutationObserver(() => {
        s.hasAttribute(e) || (t.disconnect(), l());
      });
      (t.observe(s, { attributes: !0, attributeFilter: [e] }),
        a?.addEventListener(`abort`, () => t.disconnect(), { once: !0 }));
    } else r.request(l);
  });
}
function ho(e) {
  let { enabled: t = !0, open: n, ref: r, batch: i = !1, onComplete: a } = e,
    o = ti(a),
    s = mo(r, n, i);
  N.useEffect(() => {
    if (!t) return;
    let e = new AbortController();
    return (
      s(o, e.signal),
      () => {
        e.abort();
      }
    );
  }, [t, n, o, s]);
}
var go = { [co]: `` },
  _o = { [lo]: `` },
  vo = {
    transitionStatus(e) {
      return e === `starting` ? go : e === `ending` ? _o : null;
    },
  };
function yo(e, t = !1, n = !1, r = !1) {
  let [i, a] = N.useState(e && t ? `idle` : void 0),
    [o, s] = N.useState(e && !r);
  return (
    e && !o && (s(!0), a(`starting`)),
    !e && o && i !== `ending` && !n && a(`ending`),
    !e && !o && i === `ending` && a(void 0),
    R(() => {
      if (!e && o && i !== `ending` && n) {
        let e = ao.request(() => {
          a(`ending`);
        });
        return () => {
          ao.cancel(e);
        };
      }
    }, [e, o, i, n]),
    R(() => {
      if (!e || t) return;
      let n = ao.request(() => {
        a(void 0);
      });
      return () => {
        ao.cancel(n);
      };
    }, [t, e]),
    R(() => {
      if (!e || !t) return;
      e && o && i !== `idle` && a(`starting`);
      let n = ao.request(() => {
        a(`idle`);
      });
      return () => {
        ao.cancel(n);
      };
    }, [t, e, o, i]),
    { mounted: o, setMounted: s, transitionStatus: i }
  );
}
function bo(e, { referrerPolicy: t, crossOrigin: n, sizes: r, srcSet: i }, a) {
  let o = N.useState(`idle`),
    s = o[1];
  return (
    R(() => {
      if (!a) return zi;
      if (!e && !i) return (s(`error`), zi);
      let o = !0,
        c = new window.Image(),
        l = (e) => () => {
          o && s(e);
        };
      return (
        s(`loading`),
        (c.onload = l(`loaded`)),
        (c.onerror = l(`error`)),
        t && (c.referrerPolicy = t),
        (c.crossOrigin = n ?? null),
        r && (c.sizes = r),
        i && (c.srcset = i),
        e && (c.src = e),
        c.complete && s(c.naturalWidth > 0 ? `loaded` : `error`),
        () => {
          o = !1;
        }
      );
    }, [a, e, i, r, n, t, s]),
    o
  );
}
var xo = { ...eo, ...vo },
  So = N.forwardRef(function (e, t) {
    let {
        className: n,
        render: r,
        onLoadingStatusChange: i,
        keepMounted: a = !1,
        style: o,
        sizes: s,
        srcSet: c,
        src: l,
        ...u
      } = e,
      { setImageLoadingStatus: d } = $a(),
      [f, p] = bo(l, e, !a),
      m = f === `loaded`,
      { mounted: h, transitionStatus: g, setMounted: _ } = yo(m),
      v = N.useRef(null),
      y = N.useRef(!0);
    R(() => {
      if (!a) return;
      let e = y.current;
      y.current = !1;
      let t = v.current;
      if (!t) return;
      if (!t.complete) {
        p(`loading`);
        return;
      }
      let n = t.naturalWidth > 0 ? `loaded` : `error`;
      (p(n), n === `loaded` && e && _(!0));
    }, [a, l, c, s, u.crossOrigin, u.referrerPolicy, r, p, _]);
    let b = a
        ? {
            "data-loading": f === `loading` ? `` : void 0,
            "data-error": f === `error` ? `` : void 0,
            "aria-hidden": f !== `loaded` || void 0,
            onLoad() {
              p(`loaded`);
            },
            onError() {
              p(`error`);
            },
          }
        : void 0,
      x = ti((e) => {
        (i?.(e), d(e));
      });
    (R(() => {
      f !== `idle` && x(f);
    }, [f, x]),
      R(() => () => d(`idle`), [d]),
      ho({
        enabled: !m,
        open: m,
        ref: v,
        onComplete() {
          m || _(!1);
        },
      }));
    let S = {
        imageLoadingStatus: f,
        transitionStatus: a && g === `ending` ? void 0 : g,
      },
      C = a || h,
      w = {};
    (s !== void 0 && (w.sizes = s),
      c !== void 0 && (w.srcSet = c),
      l !== void 0 && (w.src = l));
    let T = Gi(`img`, e, {
      state: S,
      ref: [t, v],
      props: [b, u, w],
      stateAttributesMapping: xo,
      enabled: C,
    });
    return C ? T : null;
  }),
  Co = 0,
  wo = class e {
    static create() {
      return new e();
    }
    currentId = Co;
    start(e, t) {
      (this.clear(),
        (this.currentId = setTimeout(() => {
          ((this.currentId = Co), t());
        }, e)));
    }
    isStarted() {
      return this.currentId !== Co;
    }
    clear = () => {
      this.currentId !== Co &&
        (clearTimeout(this.currentId), (this.currentId = Co));
    };
    disposeEffect = () => this.clear;
  };
function To() {
  let e = Qr(wo.create).current;
  return (no(e.disposeEffect), e);
}
var Eo = N.forwardRef(function (e, t) {
  let { className: n, render: r, delay: i = 0, style: a, ...o } = e,
    { imageLoadingStatus: s } = $a(),
    [c, l] = N.useState(i === 0),
    u = To();
  return (
    N.useEffect(
      () => (i > 0 ? u.start(i, () => l(!0)) : l(!0), u.clear),
      [u, i],
    ),
    Gi(`span`, e, {
      state: { imageLoadingStatus: s },
      ref: t,
      props: o,
      stateAttributesMapping: eo,
      enabled: s !== `loaded` && (i === 0 || c),
    })
  );
});
function Do({ className: e, size: t = `default`, ...n }) {
  return (0, L.jsx)(to, {
    "data-slot": `avatar`,
    "data-size": t,
    className: Ya(
      `group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten`,
      e,
    ),
    ...n,
  });
}
function Oo({ className: e, ...t }) {
  return (0, L.jsx)(So, {
    "data-slot": `avatar-image`,
    className: Ya(`aspect-square size-full rounded-full object-cover`, e),
    ...t,
  });
}
function ko({ className: e, ...t }) {
  return (0, L.jsx)(Eo, {
    "data-slot": `avatar-fallback`,
    className: Ya(
      `flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs`,
      e,
    ),
    ...t,
  });
}
function Ao() {
  let { user: e, loading: t, logout: n } = Lr();
  return t
    ? (0, L.jsx)(`p`, { className: `p-6`, children: `Loading...` })
    : e
      ? (0, L.jsxs)(L.Fragment, {
          children: [
            (0, L.jsx)(`header`, {
              className: `border-b`,
              children: (0, L.jsxs)(`div`, {
                className: `mx-auto flex max-w-4xl items-center justify-between p-4`,
                children: [
                  (0, L.jsxs)(An, {
                    to: `/`,
                    className: `flex items-center gap-2 font-semibold`,
                    children: [
                      (0, L.jsx)(sr, { className: `size-5 text-blue-600` }),
                      `Dropbox`,
                    ],
                  }),
                  (0, L.jsxs)(`div`, {
                    className: `flex items-center gap-3`,
                    children: [
                      (0, L.jsxs)(An, {
                        to: `/account`,
                        className: `flex items-center gap-2 text-sm`,
                        children: [
                          (0, L.jsxs)(Do, {
                            children: [
                              (0, L.jsx)(Oo, { src: e.avatar_url, alt: `` }),
                              (0, L.jsx)(ko, { children: e.first_name[0] }),
                            ],
                          }),
                          e.first_name,
                        ],
                      }),
                      (0, L.jsx)(Za, {
                        variant: `outline`,
                        size: `sm`,
                        onClick: n,
                        children: `Log out`,
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, L.jsx)(`main`, {
              className: `mx-auto max-w-4xl p-4`,
              children: (0, L.jsx)(un, {}),
            }),
          ],
        })
      : (0, L.jsx)(ln, { to: `/login`, replace: !0 });
}
function jo(e, t, n) {
  let r = new URLSearchParams();
  if ((e && r.set(`q`, e), t && r.set(`starred`, `true`), n)) {
    let [e, t] = n.split(`:`);
    (r.set(`sort`, e), r.set(`order`, t));
  }
  return Er(`GET`, `/api/files?${r}`);
}
function Mo(e) {
  let t = new FormData();
  for (let n of e) t.append(`files`, n);
  return Er(`POST`, `/api/files`, t);
}
function No(e, t) {
  return Er(`PATCH`, `/api/files/${e}`, t);
}
function Po(e) {
  return Er(`DELETE`, `/api/files/${e}`);
}
function Fo(e) {
  return e < 1024
    ? `${e} bytes`
    : e < 1048576
      ? `${Math.round(e / 1024)} KB`
      : e < 1073741824
        ? `${(e / 1024 / 1024).toFixed(1)} MB`
        : `${(e / 1024 / 1024 / 1024).toFixed(1)} GB`;
}
function Io(e) {
  return new Date(e).toLocaleDateString(void 0, {
    day: `numeric`,
    month: `short`,
    year: `numeric`,
  });
}
function Lo({ file: e, size: t = `size-10` }) {
  return e.mime_type.startsWith(`image/`)
    ? (0, L.jsx)(`img`, {
        src: e.url,
        alt: ``,
        className: `${t} rounded object-cover`,
      })
    : (0, L.jsx)(`div`, {
        className: `${t} flex items-center justify-center rounded bg-muted`,
        children: (0, L.jsx)(ar, {
          className: `size-1/2 text-muted-foreground`,
        }),
      });
}
function Ro({ files: e, selectedId: t, onSelect: n, onToggleStar: r }) {
  return (0, L.jsx)(`ul`, {
    className: `divide-y rounded-lg border`,
    children: e.map((e) =>
      (0, L.jsxs)(
        `li`,
        {
          className: `flex items-center gap-2 pr-2 ${e.id === t ? `bg-muted` : ``}`,
          children: [
            (0, L.jsxs)(`button`, {
              className: `flex min-w-0 flex-1 items-center gap-3 p-3 text-left`,
              onClick: () => n(e.id),
              children: [
                (0, L.jsx)(Lo, { file: e }),
                (0, L.jsx)(`span`, {
                  className: `flex-1 truncate`,
                  children: e.name,
                }),
                (0, L.jsx)(`span`, {
                  className: `w-20 text-right text-sm text-muted-foreground`,
                  children: Fo(e.size_bytes),
                }),
                (0, L.jsx)(`span`, {
                  className: `hidden w-28 text-right text-sm text-muted-foreground sm:block`,
                  children: Io(e.created_at),
                }),
              ],
            }),
            (0, L.jsx)(Za, {
              variant: `ghost`,
              size: `icon-sm`,
              "aria-label": e.is_starred ? `Unstar` : `Star`,
              onClick: () => r(e),
              children: (0, L.jsx)(pr, {
                className: e.is_starred
                  ? `fill-yellow-400 text-yellow-400`
                  : `text-muted-foreground`,
              }),
            }),
          ],
        },
        e.id,
      ),
    ),
  });
}
var zo = (e) => e.type === `checkbox`,
  Bo = (e) => e.type === `file`,
  Vo = (e) => e instanceof Date,
  Ho = (e) => e == null,
  V = (e) => typeof e == `object`,
  H = (e) => !Ho(e) && !Array.isArray(e) && V(e) && !Vo(e),
  Uo = (e) =>
    H(e) && e.target
      ? zo(e.target)
        ? e.target.checked
        : Bo(e.target)
          ? e.target.files
          : e.target.value
      : e,
  Wo = /[.[\]'"]/,
  Go = (e) => e.split(Wo).filter(Boolean),
  Ko = (e, t) =>
    t
      .split(`.`)
      .some((t, n, r) => !isNaN(Number(t)) && e.has(r.slice(0, n).join(`.`))),
  qo =
    typeof window < `u` &&
    window.HTMLElement !== void 0 &&
    typeof document < `u`;
function Jo(e) {
  if (typeof e != `object` || !e) return e;
  if (e instanceof Date) return new Date(e);
  let t = typeof Blob < `u` && e instanceof Blob,
    n = typeof FileList < `u` && e instanceof FileList;
  if (qo && (t || n)) return e;
  let r = Array.isArray(e);
  if (!r && e.constructor !== Object) return e;
  let i = r ? [] : Object.create(Object.getPrototypeOf(e));
  for (let t in e)
    Object.prototype.hasOwnProperty.call(e, t) && (i[t] = Jo(e[t]));
  return i;
}
var Yo = {
    BLUR: `blur`,
    FOCUS_OUT: `focusout`,
    CHANGE: `change`,
    SUBMIT: `submit`,
    TRIGGER: `trigger`,
    VALID: `valid`,
  },
  Xo = {
    onBlur: `onBlur`,
    onChange: `onChange`,
    onSubmit: `onSubmit`,
    onTouched: `onTouched`,
    all: `all`,
  },
  U = {
    max: `max`,
    min: `min`,
    maxLength: `maxLength`,
    minLength: `minLength`,
    pattern: `pattern`,
    required: `required`,
    validate: `validate`,
  },
  Zo = [
    U.required,
    U.min,
    U.max,
    U.minLength,
    U.maxLength,
    U.pattern,
    U.validate,
  ],
  Qo = `form`,
  $o = `root`,
  es = [`__proto__`, `constructor`, `prototype`],
  ts = /^\w*$/,
  ns = (e) => ts.test(e),
  W = (e) => e === void 0,
  G = (e, t, n) => {
    if (!t || !H(e)) return n;
    let r = ns(t) ? [t] : Go(t);
    if (r.some((e) => es.includes(e))) return n;
    let i = r.reduce((e, t) => (Ho(e) ? void 0 : e[t]), e);
    return W(i) || i === e ? (W(e[t]) ? n : e[t]) : i;
  },
  rs = (e) => typeof e == `boolean`,
  K = (e) => typeof e == `function`,
  q = (e, t, n) => {
    let r = -1,
      i = ns(t) ? [t] : Go(t),
      a = i.length,
      o = a - 1;
    for (; ++r < a;) {
      let t = i[r],
        a = n;
      if (r !== o) {
        let n = e[t];
        a = H(n) || Array.isArray(n) ? n : isNaN(+i[r + 1]) ? {} : [];
      }
      if (es.includes(t)) return;
      ((e[t] = a), (e = e[t]));
    }
  },
  is = N.createContext(null);
is.displayName = `HookFormControlContext`;
var as = (e, t, n, r = !0) => {
    let i = {};
    for (let a in e)
      Object.defineProperty(i, a, {
        get: () => {
          let i = a;
          return (
            t._proxyFormState[i] !== Xo.all &&
              (t._proxyFormState[i] = !r || Xo.all),
            n && (n[i] = !0),
            e[i]
          );
        },
      });
    return i;
  },
  os = qo ? N.useLayoutEffect : N.useEffect,
  ss = (e) => {
    let t = e.constructor && e.constructor.prototype;
    return H(t) && t.hasOwnProperty(`isPrototypeOf`);
  },
  cs = (e) => Ho(e) || !V(e),
  ls = (e, t) => t.length === 0 && !Array.isArray(e) && !ss(e);
function us(e, t, n = new WeakMap()) {
  if (e === t) return !0;
  if (cs(e) || cs(t)) return Object.is(e, t);
  if (Vo(e) && Vo(t)) return Object.is(e.getTime(), t.getTime());
  let r = Object.keys(e),
    i = Object.keys(t);
  if (r.length !== i.length) return !1;
  if (ls(e, r) || ls(t, i)) return Object.is(e, t);
  if (!r.length && Array.isArray(e) !== Array.isArray(t)) return !1;
  let a = n.get(e);
  if (a && a.has(t)) return !0;
  if (a) a.add(t);
  else {
    let r = new WeakSet();
    (r.add(t), n.set(e, r));
  }
  for (let i of r) {
    let r = e[i];
    if (!(i in t)) return !1;
    if (i !== `ref`) {
      let e = t[i];
      if (
        (Vo(r) && Vo(e)) ||
        ((H(r) || Array.isArray(r)) && (H(e) || Array.isArray(e)))
          ? !us(r, e, n)
          : !Object.is(r, e)
      )
        return !1;
    }
  }
  return !0;
}
function ds(e) {
  let t = N.useRef(!1),
    n = N.useRef(!1),
    r = N.useRef(void 0),
    i = N.useRef(0);
  return (
    i.current++,
    !n.current && e && ((n.current = !0), (r.current = Jo(e()))),
    {
      resyncIfNeeded: N.useCallback((e, a, o) => {
        if (e && (t.current || (n.current && i.current > 1))) {
          let e = a();
          us(r.current, e) || o(e);
        }
        t.current = !0;
      }, []),
      snapshot: N.useCallback((e, t) => {
        e && (r.current = Jo(t()));
      }, []),
    }
  );
}
var fs = (e) => typeof e == `string`,
  ps = (e, t, n, r, i) =>
    fs(e)
      ? (r && t.watch.add(e), G(n, e, i))
      : Array.isArray(e)
        ? e.map((e) => (r && t.watch.add(e), G(n, e, G(i, e))))
        : (r && (t.watchAll = !0), n),
  ms = (e) => ({
    isOnSubmit: !e || e === Xo.onSubmit,
    isOnBlur: e === Xo.onBlur,
    isOnChange: e === Xo.onChange,
    isOnAll: e === Xo.all,
    isOnTouch: e === Xo.onTouched,
  }),
  hs = (e, t, n) => {
    if (n) return !1;
    if (t.watchAll || t.watch.has(e)) return !0;
    for (let n of t.watch)
      if (e.startsWith(n) && e.charAt(n.length) === `.`) return !0;
    return !1;
  },
  gs = (e, t, n) => {
    for (let r of n || Object.keys(e)) {
      if (r === `_f`) continue;
      let i = n ? G(e, r) : e[r];
      if (i) {
        let { _f: e } = i;
        if (e) {
          if (
            (e.refs && e.refs[0] && t(e.refs[0], e.name)) ||
            (e.ref && t(e.ref, e.name)) ||
            gs(i, t)
          )
            return !0;
        } else if ((H(i) || Array.isArray(i)) && gs(i, t)) return !0;
      }
    }
  },
  _s = (e, t, n) => {
    let r = G(e, n),
      i = Array.isArray(r) ? r : [];
    return (q(i, $o, t[n]), q(e, n, i), e);
  },
  vs = (e) => H(e) && !Object.keys(e).length,
  ys = (e) => {
    if (!qo) return !1;
    let t = e ? e.ownerDocument : 0;
    return (
      e instanceof
      (t && t.defaultView ? t.defaultView.HTMLElement : HTMLElement)
    );
  },
  bs = (e) => e.type === `radio`,
  xs = (e) => e instanceof RegExp,
  Ss = (e, t, n, r, i) =>
    t
      ? {
          ...n[e],
          types: { ...(n[e] && n[e].types ? n[e].types : {}), [r]: i || !0 },
        }
      : {},
  Cs = { value: !1, isValid: !1 },
  ws = { value: !0, isValid: !0 },
  Ts = (e) => {
    if (!Array.isArray(e)) return Cs;
    if (e.length > 1) {
      let t = e
        .filter((e) => e && e.checked && !e.disabled)
        .map((e) => e.value);
      return { value: t, isValid: !!t.length };
    }
    let t = e[0];
    return !t || !t.checked || t.disabled
      ? Cs
      : !t.attributes ||
          !(`value` in t.attributes) ||
          W(t.value) ||
          t.value === ``
        ? ws
        : { value: t.value, isValid: !0 };
  },
  Es = { isValid: !1, value: null },
  Ds = (e) =>
    Array.isArray(e)
      ? e.reduce(
          (e, t) =>
            t && t.checked && !t.disabled ? { isValid: !0, value: t.value } : e,
          Es,
        )
      : Es;
function Os(e, t, n = `validate`) {
  if (fs(e) || (Array.isArray(e) && e.every(fs)) || (rs(e) && !e))
    return { type: n, message: fs(e) ? e : ``, ref: t };
}
var ks = (e) => (H(e) && !xs(e) ? e : { value: e, message: `` }),
  As = async (e, t, n, r, i, a) => {
    let {
        ref: o,
        refs: s,
        required: c,
        maxLength: l,
        minLength: u,
        min: d,
        max: f,
        pattern: p,
        validate: m,
        name: h,
        valueAsNumber: g,
        mount: _,
        _c: v,
      } = e._f,
      y = G(n, h);
    if (!_ || t.has(h)) return {};
    let b = s ? s[0] : o,
      x = (e) => {
        if (i && b.reportValidity) {
          let t = rs(e) ? `` : e || ``;
          (s
            ? s.forEach((e) => K(e.setCustomValidity) && e.setCustomValidity(t))
            : b.setCustomValidity(t),
            b.reportValidity());
        }
      },
      S = {},
      C = bs(o),
      w = zo(o),
      T = C || w,
      E =
        ((g || Bo(o)) && W(o.value) && W(y)) ||
        (ys(o) && o.value === `` && !v) ||
        y === `` ||
        (Array.isArray(y) && !y.length),
      D = Ss.bind(null, h, r, S),
      O = (e, t, n, r = U.maxLength, i = U.minLength) => {
        let a = e ? t : n;
        S[h] = { type: e ? r : i, message: a, ref: o, ...D(e ? r : i, a) };
      };
    if (
      a
        ? !Array.isArray(y) || !y.length
        : c &&
          ((!T && (E || Ho(y))) ||
            (rs(y) && !y) ||
            (w && !Ts(s).isValid) ||
            (C && !Ds(s).isValid))
    ) {
      let { value: e, message: t } = fs(c) ? { value: !!c, message: c } : ks(c);
      if (
        e &&
        ((S[h] = { type: U.required, message: t, ref: b, ...D(U.required, t) }),
        !r)
      )
        return (x(t), S);
    }
    if (!E && (!Ho(d) || !Ho(f))) {
      let e,
        t,
        n = ks(f),
        i = ks(d);
      if (!Ho(y) && !Vo(y) && !isNaN(y)) {
        let r = o.valueAsNumber || (y && +y);
        (Ho(n.value) || (e = r > n.value), Ho(i.value) || (t = r < i.value));
      } else {
        let r = o.valueAsDate || new Date(y),
          a = (e) => new Date(new Date().toDateString() + ` ` + e),
          s = o.type == `time`,
          c = o.type == `week`;
        (fs(n.value) &&
          y &&
          (e = s ? a(y) > a(n.value) : c ? y > n.value : r > new Date(n.value)),
          fs(i.value) &&
            y &&
            (t = s
              ? a(y) < a(i.value)
              : c
                ? y < i.value
                : r < new Date(i.value)));
      }
      if ((e || t) && (O(!!e, n.message, i.message, U.max, U.min), !r))
        return (x(S[h].message), S);
    }
    if ((l || u) && !E && (fs(y) || (a && Array.isArray(y)))) {
      let e = ks(l),
        t = ks(u),
        n = !Ho(e.value) && y.length > +e.value,
        i = !Ho(t.value) && y.length < +t.value;
      if ((n || i) && (O(n, e.message, t.message), !r))
        return (x(S[h].message), S);
    }
    if (p && !E && fs(y)) {
      let { value: e, message: t } = ks(p);
      if (
        xs(e) &&
        !y.match(e) &&
        ((S[h] = { type: U.pattern, message: t, ref: o, ...D(U.pattern, t) }),
        !r)
      )
        return (x(t), S);
    }
    if (m) {
      if (K(m)) {
        let e = Os(await m(y, n), b);
        if (e && ((S[h] = { ...e, ...D(U.validate, e.message) }), !r))
          return (x(e.message), S);
      } else if (H(m)) {
        let e = {};
        for (let t in m) {
          if (!vs(e) && !r) break;
          let i = Os(await m[t](y, n), b, t);
          i &&
            ((e = { ...i, ...D(t, i.message) }),
            r || x(i.message),
            r && (S[h] = e));
        }
        if (!vs(e) && ((S[h] = { ref: b, ...e }), !r)) return S;
      }
    }
    let k = S[h];
    return (x(!k || k.message), S);
  },
  js = (e) => (Array.isArray(e) ? e : [e]),
  Ms = (e) => (Array.isArray(e) ? e.filter(Boolean) : []);
function Ns(e, t) {
  let n = t.length - 1,
    r = 0;
  for (; r < n;) {
    if (Ho(e)) {
      e = void 0;
      break;
    }
    ((e = e[t[r]]), r++);
  }
  return e;
}
function Ps(e) {
  for (let t in e) if (e.hasOwnProperty(t) && !W(e[t])) return !1;
  return !0;
}
function Fs(e, t) {
  if (fs(t) && Object.prototype.hasOwnProperty.call(e, t))
    return (delete e[t], e);
  let n = Array.isArray(t) ? t : ns(t) ? [t] : Go(t);
  if (n.some((e) => es.includes(String(e)))) return e;
  let r = n.length === 1 ? e : Ns(e, n),
    i = n.length - 1,
    a = n[i];
  return (
    r && delete r[a],
    i !== 0 &&
      ((H(r) && vs(r)) || (Array.isArray(r) && Ps(r))) &&
      Fs(e, n.slice(0, -1)),
    e
  );
}
var Is = N.createContext(null);
Is.displayName = `HookFormContext`;
var Ls = () => {
  let e = [];
  return {
    get observers() {
      return e;
    },
    next: (t) => {
      for (let n of e) n.next && n.next(t);
    },
    subscribe: (t) => (
      e.push(t),
      {
        unsubscribe: () => {
          e = e.filter((e) => e !== t);
        },
      }
    ),
    unsubscribe: () => {
      e = [];
    },
  };
};
function Rs(e, t) {
  let n = Array.isArray(e) ? [] : {};
  for (let r in e)
    if (e.hasOwnProperty(r)) {
      let i = e[r],
        a = t[r];
      i && (H(i) || Array.isArray(i)) && a
        ? (n[r] = Rs(i, a))
        : e[r] && (n[r] = a);
    }
  return n;
}
var zs = (e, t) =>
    e !== null && V(e) && Object.prototype.hasOwnProperty.call(e, t),
  Bs = (e, t) => {
    if (!t) return !1;
    let n = e;
    for (let r of ns(t) ? [t] : Go(t)) {
      if (!zs(n, r)) return zs(e, t);
      n = n[r];
    }
    return !0;
  },
  Vs = (e) => e.type === `select-multiple`,
  Hs = (e) => bs(e) || zo(e),
  Us = (e) => ys(e) && e.isConnected;
function Ws(e) {
  return Array.isArray(e) || H(e);
}
function Gs(e, t, n = ``, r = []) {
  for (let i in e) {
    let a = n ? `${n}.${i}` : i,
      o = e[i];
    Ws(o) && Ws(G(t, a)) ? Gs(o, t, a, r) : r.push(a);
  }
  return r;
}
var Ks = (e) => {
  for (let t in e) if (K(e[t])) return !0;
  return !1;
};
function qs(e) {
  return Array.isArray(e) || (H(e) && !Ks(e));
}
function Js(e) {
  return !!(e && `_f` in e);
}
function Ys(e) {
  return Array.isArray(e) ? !e.some((e) => !W(e)) : !Object.keys(e).length;
}
function Xs(e, t) {
  Array.isArray(e) ? (e[t] = void 0) : delete e[t];
}
function Zs(e, t = {}, n) {
  for (let r in e) {
    let i = e[r],
      a = n && n[r];
    qs(i) && (!Array.isArray(i) || !Js(a))
      ? ((t[r] = Array.isArray(i) ? [] : {}),
        Zs(i, t[r], a),
        Ys(t[r]) && Xs(t, r))
      : W(i) || (t[r] = !0);
  }
  return t;
}
function Qs(e, t, n, r) {
  n ||= Zs(t, {}, r);
  for (let i in e) {
    let a = e[i],
      o = r && r[i];
    qs(a) && (!Array.isArray(a) || !Js(o))
      ? (W(t) || cs(n[i])
          ? (n[i] = Zs(a, Array.isArray(a) ? [] : {}, o))
          : Qs(a, Ho(t) ? {} : t[i], n[i], o),
        Ys(n[i]) && Xs(n, i))
      : us(a, t[i])
        ? Xs(n, i)
        : (n[i] = !0);
  }
  return n;
}
var $s = (e, t) => {
    let n = t.split(`.`),
      r = [],
      i = n[0];
    for (let t = 1; t < n.length; i += `.` + n[t++])
      !isNaN(+n[t]) && e.has(i) && r.push(`${i}.${n[t]}`);
    return r;
  },
  ec = (e, { valueAsNumber: t, valueAsDate: n, setValueAs: r }) =>
    W(e)
      ? e
      : t
        ? e === ``
          ? NaN
          : e && +e
        : n && fs(e)
          ? new Date(e)
          : r
            ? r(e)
            : e;
function tc(e) {
  let t = e.ref;
  return Bo(t)
    ? t.files
    : bs(t)
      ? Ds(e.refs).value
      : Vs(t)
        ? [...t.selectedOptions].map(({ value: e }) => e)
        : zo(t)
          ? Ts(e.refs).value
          : ec(t.value, e);
}
var nc = (e, t, n, r) => {
    let i = {};
    for (let n of e) {
      let e = G(t, n);
      e && q(i, n, e._f);
    }
    return {
      criteriaMode: n,
      names: [...e],
      fields: i,
      shouldUseNativeValidation: r,
    };
  },
  rc = (e) =>
    W(e)
      ? e
      : xs(e)
        ? e.source
        : H(e)
          ? xs(e.value)
            ? e.value.source
            : e.value
          : e,
  ic = `AsyncFunction`,
  ac = (e) => {
    if (!e || !e.validate) return !1;
    if (K(e.validate)) return e.validate.constructor.name === ic;
    if (H(e.validate)) {
      for (let t in e.validate)
        if (e.validate[t].constructor.name === ic) return !0;
    }
    return !1;
  },
  oc = (e) =>
    e.mount &&
    (e.required ||
      (!W(e.required) && e.required !== !1) ||
      !W(e.min) ||
      !W(e.max) ||
      !W(e.maxLength) ||
      !W(e.minLength) ||
      e.pattern ||
      e.validate);
function sc(e, t, n) {
  let r = G(e, n);
  if (r?.type || r?.message || Array.isArray(r)) return { error: r, name: n };
  let i = n.split(`.`);
  for (; i.length;) {
    let r = i.join(`.`),
      a = G(t, r),
      o = G(e, r);
    if (a && !Array.isArray(a) && n !== r) return { name: n };
    if (o && o.type) return { name: r, error: o };
    if (o && o.root && o.root.type) return { name: `${r}.root`, error: o.root };
    i.pop();
  }
  return { name: n };
}
var cc = (e, t, n, r) => {
    n(e);
    let i = Object.keys(e).filter((e) => e !== `name`);
    return (
      !i.length ||
      (r && i.length >= Object.keys(t).length) ||
      i.find((e) => t[e] === (!r || Xo.all))
    );
  },
  lc = (e, t, n) =>
    !e ||
    !t ||
    e === t ||
    js(e).some(
      (e) =>
        e &&
        (n
          ? e === t || e.startsWith(t + `.`)
          : e.startsWith(t) || t.startsWith(e)),
    ),
  uc = (e, t, n, r, i) =>
    i.isOnAll
      ? !1
      : !n && i.isOnTouch
        ? !(t || e)
        : (n ? r.isOnBlur : i.isOnBlur)
          ? !e
          : !(n ? r.isOnChange : i.isOnChange) || e,
  dc = (e, t) => {
    let n = G(e, t);
    !Ms(n).length && !(n != null && n.root) && Fs(e, t);
  },
  fc = { mode: Xo.onSubmit, reValidateMode: Xo.onChange, shouldFocusError: !0 },
  pc = (e, t) => {
    for (let n in e) n in t || delete e[n];
    Object.assign(e, t);
  },
  mc = {
    submitCount: 0,
    isDirty: !1,
    isReady: !1,
    isValidating: !1,
    isSubmitted: !1,
    isSubmitting: !1,
    isSubmitSuccessful: !1,
    isValid: !1,
    touchedFields: {},
    dirtyFields: {},
    validatingFields: {},
  };
function hc(e = {}) {
  let t = { ...fc, ...e },
    n = {
      ...Jo(mc),
      isLoading: K(t.defaultValues),
      errors: t.errors || {},
      disabled: t.disabled || !1,
    },
    r = {},
    i =
      ((H(t.defaultValues) || H(t.values)) &&
        Jo(t.defaultValues || t.values)) ||
      {},
    a = t.shouldUnregister ? {} : Jo(i),
    o = {
      action: !1,
      actionArrayLengths: new Map(),
      mount: !1,
      watch: !1,
      keepIsValid: !1,
    },
    s = {
      mount: new Set(),
      disabled: new Set(),
      unMount: new Set(),
      array: new Set(),
      watch: new Set(),
      registerName: new Set(),
    },
    c = {},
    l = {},
    u = 0,
    d = ms(t.mode),
    f = ms(t.reValidateMode),
    p = {
      isDirty: !1,
      dirtyFields: !1,
      validatingFields: !1,
      touchedFields: !1,
      isValidating: !1,
      isValid: !1,
      errors: !1,
    },
    m = { ...p },
    h = { ...m },
    g = (...e) => e.some((e) => m[e] || h[e]),
    _ = { array: Ls(), state: Ls() },
    v = 0,
    y = 0,
    b = t.criteriaMode === Xo.all,
    x = (e, t) => (n) => {
      (clearTimeout(l[e]), (l[e] = setTimeout(t, n)));
    },
    S = (e) => {
      (clearTimeout(l[e]), delete l[e], delete c[e]);
    },
    C = (e) => {
      S(e);
      let t = `${e}.`;
      for (let e of Object.keys(c)) e.startsWith(t) && S(e);
    },
    w = async (e) => {
      if (!o.keepIsValid && !t.disabled && (g(`isValid`) || e)) {
        let e = ++v,
          i;
        (t.resolver
          ? ((i = vs((await M()).errors)), e === v && T())
          : (i = await N({
              fields: r,
              onlyCheckValid: !0,
              eventType: Yo.VALID,
            })),
          e === v && i !== n.isValid && _.state.next({ isValid: i }));
      }
    },
    T = (e, r) => {
      !t.disabled &&
        g(`isValidating`, `validatingFields`) &&
        ((e || s.mount).forEach((e) => {
          e && (r ? q(n.validatingFields, e, r) : Fs(n.validatingFields, e));
        }),
        _.state.next({
          validatingFields: n.validatingFields,
          isValidating: !vs(n.validatingFields),
        }));
    },
    E = () => {
      n.dirtyFields = Qs(i, a, void 0, r);
    },
    D = (e, i = [], s, c, l = !0, u = !0) => {
      if (c && s && !t.disabled) {
        o.action = !0;
        let t = G(r, e);
        if (
          (o.actionArrayLengths.has(e) ||
            o.actionArrayLengths.set(e, Array.isArray(t) ? t.length : 0),
          u && Array.isArray(t))
        ) {
          let n = s(t, c.argA, c.argB);
          l && q(r, e, n);
        }
        let a = G(n.errors, e);
        if (u && Array.isArray(a)) {
          let t = a.root,
            r = s(a, c.argA, c.argB) || a;
          (t && (r.root = t), l && q(n.errors, e, r), dc(n.errors, e));
        }
        let d = G(n.touchedFields, e),
          f = u && Array.isArray(d);
        if (f) {
          let t = s(d, c.argA, c.argB);
          l && q(n.touchedFields, e, t);
        }
        let p = G(n.dirtyFields, e);
        if (u && Array.isArray(p)) {
          let t = s(p, c.argA, c.argB) || p;
          l && q(n.dirtyFields, e, t);
        }
        (g(`dirtyFields`) && E(),
          _.state.next({
            name: e,
            isDirty: oe(e, i),
            dirtyFields: n.dirtyFields,
            ...(f && { touchedFields: n.touchedFields }),
            errors: n.errors,
            isValid: n.isValid,
          }));
      } else q(a, e, i);
    },
    O = (e, t) => {
      (q(n.errors, e, t),
        (n.errors = { ...n.errors }),
        _.state.next({ errors: n.errors }));
    },
    k = (e) => {
      Object.keys(c).forEach(S);
      let t = !vs(e);
      ((n.errors = e),
        _.state.next({ errors: n.errors, ...(t ? { isValid: !1 } : {}) }),
        !t && o.mount && w());
    },
    A = (e) => {
      let t = ns(e) ? [e] : Go(e),
        n = a,
        r = i;
      for (let e = 0; e < t.length - 1; e++) {
        let i = t[e];
        if (
          ((n = Ho(n) ? n : n[i]),
          (r = Ho(r) ? r : r[i]),
          n === null && r !== null)
        )
          return !0;
      }
      return !1;
    },
    ee = (e) => {
      if (!o.actionArrayLengths.size) return !1;
      let t = ns(e) ? [e] : Go(e),
        n = a,
        r = ``,
        i = -1,
        s = 0;
      for (let e = 0; e < t.length; e++) {
        if (Ho(n)) return !1;
        let a = t[e];
        if (((r = r ? `${r}.${a}` : a), Array.isArray(n) && +a >= n.length))
          return i === -1 ? !1 : e !== i || +a < s;
        if (
          (o.actionArrayLengths.has(r) &&
            ((i = e + 1), (s = o.actionArrayLengths.get(r))),
          (n = n[a]),
          W(n) && i !== -1 && e > i && +t[i] < s)
        )
          return !0;
      }
      return !1;
    },
    te = (c, l, u, d) => {
      let f = G(r, c);
      if (f) {
        if (A(c) || ee(c)) return;
        let r = W(G(a, c)),
          p = G(a, c, W(u) ? G(i, c) : u);
        (W(p) || (d && d.defaultChecked) || l
          ? q(a, c, l ? p : tc(f._f))
          : le(c, p),
          o.mount &&
            !o.action &&
            (t.resolver && g(`isValidating`, `validatingFields`)
              ? Promise.resolve().then(() => w())
              : w(),
            r &&
              n.isDirty &&
              g(`isDirty`) &&
              (oe() || ((n.isDirty = !1), _.state.next({ ...n }))),
            e.shouldUnregister &&
              r &&
              !W(G(a, c)) &&
              hs(c, s) &&
              (o.watch = !0)));
      }
    },
    ne = (e, o, s, c, l) => {
      let u = !1,
        d = !1,
        f = { name: e };
      if (!t.disabled || c === !0) {
        if (!s || c) {
          let t = us(G(i, e), o);
          (g(`isDirty`) &&
            ((d = n.isDirty),
            (n.isDirty = f.isDirty = !t || oe()),
            (u = d !== f.isDirty)),
            (d = !!G(n.dirtyFields, e)),
            t === n.isDirty
              ? t
                ? Fs(n.dirtyFields, e)
                : q(n.dirtyFields, e, !0)
              : pc(n.dirtyFields, Qs(i, a, void 0, r)),
            (f.dirtyFields = n.dirtyFields),
            (u ||= g(`dirtyFields`) && d !== !t));
        }
        if (s) {
          let t = G(n.touchedFields, e);
          t ||
            (q(n.touchedFields, e, s),
            (f.touchedFields = n.touchedFields),
            (u ||= g(`touchedFields`) && t !== s));
        }
        u && l && _.state.next(f);
      }
      return u ? f : {};
    },
    j = (e, r, i, a) => {
      let o = G(n.errors, e),
        s = g(`isValid`) && rs(r) && n.isValid !== r;
      if (
        (t.delayError && i
          ? ((c[e] = x(e, () => O(e, i))), c[e](t.delayError))
          : (S(e),
            i ? q(n.errors, e, i) : Fs(n.errors, e),
            (n.errors = { ...n.errors })),
        (i ? !us(o, i) : o) || !vs(a) || s)
      ) {
        let t = {
          ...a,
          ...(s && rs(r) ? { isValid: r } : {}),
          errors: n.errors,
          name: e,
        };
        _.state.next(t);
      }
    },
    M = async (e) => (
      T(e, !0),
      await t.resolver(
        a,
        t.context,
        nc(e || s.mount, r, t.criteriaMode, t.shouldUseNativeValidation),
      )
    ),
    re = async (e) => {
      let t = y,
        { errors: i } = await M(e);
      if (t !== y) return i;
      if ((T(e), e)) {
        for (let t of e) {
          let e = G(i, t);
          C(t);
          let a =
              s.array.has(t) &&
              H(e) &&
              !Object.keys(e).some((e) => !Number.isNaN(Number(e))),
            o = G(r, t),
            c = H(o) && Object.keys(o).some((e) => e !== `_f`);
          a
            ? _s(n.errors, { [t]: e }, t)
            : e?.type || e?.message || Array.isArray(e) || (H(e) && c)
              ? q(n.errors, t, e)
              : Fs(n.errors, t);
        }
        n.errors = { ...n.errors };
      } else (Object.keys(c).forEach(S), (n.errors = i));
      return i;
    },
    ie = async ({ name: e, eventType: r }) => {
      if (t.validate) {
        let i = y,
          o = await t.validate({
            formValues: a,
            formState: n,
            name: e,
            eventType: r,
          });
        if (i !== y) return !0;
        if (H(o)) {
          let e = !0;
          _e(Qo);
          for (let t in o) {
            let n = o[t];
            n &&
              ((e = !1),
              ve(`${Qo}.${t}`, {
                message: fs(n.message) ? n.message : ``,
                type: n.type || U.validate,
              }));
          }
          return e;
        }
        return fs(o) || !o
          ? (ve(Qo, { message: o || ``, type: U.validate }), !1)
          : (_e(Qo), !0);
      }
      return !0;
    },
    N = async ({
      fields: r,
      onlyCheckValid: i,
      name: o,
      eventType: c,
      context: l = { valid: !0, runRootValidation: !1 },
    }) => {
      let u = y;
      if (
        t.validate &&
        !l.runRootValidation &&
        ((l.runRootValidation = !0),
        !(await ie({ name: o, eventType: c })) && ((l.valid = !1), i))
      )
        return l.valid;
      for (let o in r) {
        let d = r[o];
        if (d) {
          let { _f: r, ...f } = d;
          if (r) {
            let o = s.array.has(r.name),
              c = d._f && ac(d._f),
              f = g(`isValidating`, `validatingFields`);
            c && f && T([r.name], !0);
            let p = await As(
              d,
              s.disabled,
              a,
              b,
              t.shouldUseNativeValidation && !i,
              o,
            );
            if (u !== y) return l.valid;
            if (
              (c && f && T([r.name]),
              (p[r.name] && ((l.valid = !1), i)) ||
                (i ||
                  (S(r.name),
                  G(p, r.name)
                    ? o
                      ? _s(n.errors, p, r.name)
                      : q(n.errors, r.name, p[r.name])
                    : Fs(n.errors, r.name)),
                e.shouldUseNativeValidation && p[r.name]))
            )
              break;
          }
          !vs(f) &&
            (await N({
              context: l,
              onlyCheckValid: i,
              fields: f,
              name: o,
              eventType: c,
            }));
        }
      }
      return l.valid;
    },
    ae = () => {
      for (let e of s.unMount) {
        let t = G(r, e);
        t &&
          (t._f.refs ? t._f.refs.every((e) => !Us(e)) : !Us(t._f.ref)) &&
          Se(e);
      }
      s.unMount = new Set();
    },
    oe = (e, t) => (e && t && q(a, e, t), !us(o.mount ? a : i, i)),
    se = (e, t, n) =>
      ps(e, s, { ...(o.mount ? a : W(t) || fs(e) ? i : t) }, n, t),
    ce = (e) =>
      Ms(G(o.mount ? a : i, e, t.shouldUnregister ? G(i, e, []) : [])),
    le = (e, t, n = {}, i = !1, o = !1, s = !1) => {
      let c = G(r, e),
        l = t;
      if (c) {
        let n = c._f;
        n &&
          (!n.disabled && q(a, e, ec(t, n)),
          (l = ys(n.ref) && Ho(t) ? `` : t),
          Vs(n.ref)
            ? [...n.ref.options].forEach(
                (e) => (e.selected = l.includes(e.value)),
              )
            : n.refs
              ? zo(n.ref)
                ? n.refs.forEach((e) => {
                    (e.defaultChecked && e.disabled) ||
                      (e.checked = Array.isArray(l)
                        ? !!l.find((t) => t === e.value)
                        : l === e.value || !!l);
                  })
                : n.refs.forEach((e) => (e.checked = e.value === l))
              : Bo(n.ref)
                ? (n.ref.value = ``)
                : ((n.ref.value = l),
                  n.ref.type ||
                    o ||
                    s ||
                    _.state.next({ name: e, values: i ? a : Jo(a) })));
      }
      ((n.shouldDirty || n.shouldTouch) &&
        ne(
          e,
          c &&
            c._f &&
            !c._f.disabled &&
            (c._f.valueAsNumber || c._f.valueAsDate || c._f.setValueAs)
            ? ec(t, c._f)
            : l,
          n.shouldTouch,
          n.shouldDirty,
          !o,
        ),
        n.shouldValidate && he(e, { delayError: n.delayError }),
        n.shouldValidate &&
          c &&
          c._f &&
          c._f.deps &&
          (!Array.isArray(c._f.deps) || c._f.deps.length > 0) &&
          he(c._f.deps));
    },
    ue = (e, t, n, i = !1, o = !1, c = !1) => {
      s.array.has(e) && _.array.next({ name: e, values: i ? a : Jo(a) });
      for (let a in t) {
        if (!t.hasOwnProperty(a)) continue;
        let l = t[a],
          u = e + `.` + a,
          d = G(r, u);
        (s.array.has(e) || H(l) || (d && !d._f)) && !Vo(l)
          ? ue(u, l, n, i, o, c)
          : le(u, l, n, i, o, c);
      }
    },
    P = (e, t, i, c, l = !1) => {
      let u = G(r, e),
        d = s.array.has(e),
        f = c ? t : Jo(t),
        p = us(G(a, e), f);
      if ((p || q(a, e, f), d))
        (_.array.next({ name: e, values: c ? a : Jo(a) }),
          g(`isDirty`, `dirtyFields`) &&
            i.shouldDirty &&
            (E(),
            l ||
              _.state.next({
                name: e,
                dirtyFields: n.dirtyFields,
                isDirty: oe(e, f),
              })),
          i.shouldValidate && he(e, { delayError: i.delayError }));
      else {
        let t = (Array.isArray(f) && !f.length) || vs(f),
          n = !p && !l;
        !u || u._f || Ho(f) || t ? le(e, f, i, c, l, n) : ue(e, f, i, c, l, n);
      }
      if (!p && !l) {
        let t = hs(e, s),
          r = c ? a : Jo(a);
        if (
          (_.state.next({
            ...(t && n),
            name: o.mount || t ? e : void 0,
            values: r,
          }),
          !d)
        )
          for (let t of $s(s.array, e)) _.state.next({ name: t, values: r });
      }
    },
    de = (e, t, n = {}) => P(e, t, n, !1),
    fe = (e, t = {}) => {
      let r = K(e) ? e(a) : e;
      if (!us(a, r)) {
        a = { ...a, ...r };
        for (let e of s.mount) Bs(r, e) && P(e, G(r, e), t, !0, !0);
        (_.state.next({
          ...n,
          name: void 0,
          type: void 0,
          ...(u ? { values: a } : {}),
        }),
          t.shouldValidate && w());
      }
    },
    pe = async (e) => {
      o.mount = !0;
      let i = e.target,
        l = i.name,
        p = !0,
        m = G(r, l),
        h = (e) => {
          p =
            Number.isNaN(e) ||
            (Vo(e) && isNaN(e.getTime())) ||
            us(e, G(a, l, e));
        };
      if (m) {
        let o,
          v,
          x = i.type ? tc(m._f) : Uo(e),
          S = e.type === Yo.BLUR || e.type === Yo.FOCUS_OUT,
          C =
            !oc(m._f) &&
            !t.validate &&
            !t.resolver &&
            !G(n.errors, l) &&
            !m._f.deps,
          E = C || uc(S, G(n.touchedFields, l), n.isSubmitted, f, d),
          D = hs(l, s, S);
        if ((q(a, l, Jo(x)), S)) {
          if (!i || !i.readOnly) {
            m._f.onBlur && m._f.onBlur(e);
            let t = c[l];
            t && t(0);
          }
        } else m._f.onChange && m._f.onChange(e);
        let O = ne(l, x, S),
          k = !vs(O) || D;
        if (
          (!S &&
            _.state.next({
              name: l,
              type: e.type,
              ...(u ? { values: Jo(a) } : {}),
            }),
          E)
        )
          return (
            (C && n.isValid) ||
              !g(`isValid`) ||
              (t.mode === `onBlur` ? S && w() : S || w()),
            k && _.state.next({ name: l, ...(D ? {} : O) })
          );
        if (
          (!t.resolver &&
            t.validate &&
            (await ie({ name: l, eventType: e.type })),
          !S && D && _.state.next({ ...n }),
          t.resolver)
        ) {
          let e = y,
            { errors: t } = await M([l]);
          if (e !== y) return;
          if ((T([l]), h(x), !p)) {
            !vs(O) && _.state.next(O);
            return;
          }
          let i = sc(n.errors, r, l),
            a = sc(t, r, i.name || l);
          ((o = a.error), (l = a.name), (v = vs(t)));
        } else {
          let n = y;
          if (
            (T([l], !0),
            (o = (await As(m, s.disabled, a, b, t.shouldUseNativeValidation))[
              l
            ]),
            n !== y)
          )
            return;
          if ((T([l]), h(x), p)) {
            if (o) v = !1;
            else if (
              g(`isValid`) &&
              ((v = await N({
                fields: r,
                onlyCheckValid: !0,
                name: l,
                eventType: e.type,
              })),
              n !== y)
            )
              return;
          }
        }
        p &&
          (m._f.deps &&
            (!Array.isArray(m._f.deps) || m._f.deps.length > 0) &&
            he(m._f.deps),
          j(l, v, o, O));
      }
    },
    me = (e, t) => {
      if (G(n.errors, t) && e.focus) return (e.focus(), 1);
    },
    he = async (e, i = {}) => {
      let a,
        o,
        l = js(e);
      if (t.resolver) {
        let t = y,
          n = await re(W(e) ? e : l);
        if (((a = vs(n)), (o = e ? !l.some((e) => G(n, e)) : a), t !== y))
          return o;
      } else
        e
          ? ((o = (
              await Promise.all(
                l.map(async (e) => {
                  let t = G(r, e);
                  return await N({
                    fields: t && t._f ? { [e]: t } : t,
                    eventType: Yo.TRIGGER,
                  });
                }),
              )
            ).every(Boolean)),
            (o || n.isValid) && w())
          : (o = a = await N({ fields: r, name: e, eventType: Yo.TRIGGER }));
      if (i.delayError && t.delayError && fs(e)) {
        let r = G(n.errors, e);
        r
          ? (Fs(n.errors, e), (c[e] = x(e, () => O(e, r))), c[e](t.delayError))
          : S(e);
      }
      if (i.shouldTouch)
        for (let t of e ? l : s.mount)
          !s.array.has(t) && q(n.touchedFields, t, !0);
      return (
        _.state.next({
          ...(!fs(e) || (g(`isValid`) && a !== n.isValid) ? {} : { name: e }),
          ...(t.resolver || !e ? { isValid: a } : {}),
          ...(i.shouldTouch && g(`touchedFields`)
            ? { touchedFields: n.touchedFields }
            : {}),
          errors: n.errors,
        }),
        i.shouldFocus && !o && gs(r, me, e ? l : s.mount),
        o
      );
    },
    F = (e, t) => {
      let r = { ...(o.mount ? a : i) };
      return (
        t && (r = Rs(t.dirtyFields ? n.dirtyFields : n.touchedFields, r)),
        W(e) ? r : fs(e) ? G(r, e) : e.map((e) => G(r, e))
      );
    },
    I = (e) =>
      W(e)
        ? { ...n.errors }
        : fs(e)
          ? G(n.errors, e)
          : e.map((e) => G(n.errors, e)),
    ge = (e, t) => {
      let r = t || n,
        i = G(r.errors, e);
      return {
        invalid: !!i,
        isDirty: !!G(r.dirtyFields, e),
        error: i,
        isValidating: !!G(r.validatingFields, e),
        isTouched: !!G(r.touchedFields, e),
      };
    },
    _e = (e) => {
      let t = e ? js(e) : void 0;
      t
        ? t.forEach((e) => {
            (C(e),
              Fs(n.errors, e),
              _.state.next({ name: e, errors: n.errors }));
          })
        : (Object.keys(c).forEach(S),
          (n.errors = {}),
          _.state.next({ errors: n.errors }));
    },
    ve = (e, t, i) => {
      C(e);
      let a = (G(r, e, { _f: {} })._f || {}).ref,
        { ref: o, message: s, type: c, types: l, ...u } = G(n.errors, e) || {};
      (q(n.errors, e, { ...u, ...t, ref: a }),
        _.state.next({ name: e, errors: n.errors, isValid: !1 }),
        i && i.shouldFocus && a && a.focus && a.focus());
    },
    ye = (e, t) => {
      if (K(e)) {
        u++;
        let { unsubscribe: n } = _.state.subscribe({
            next: (n) => `values` in n && e(n.values || se(void 0, t), n),
          }),
          r = !1;
        return {
          unsubscribe: () => {
            r || ((r = !0), u--, n());
          },
        };
      }
      return se(e, t, !0);
    },
    be = (e) => {
      let t = !!e.formState?.values;
      t && u++;
      let { unsubscribe: r } = _.state.subscribe({
        next: (t) => {
          if (
            lc(e.name, t.name, e.exact) &&
            cc(t, e.formState || m, Me, e.reRenderRoot)
          ) {
            let r = { ...a };
            e.callback({ values: r, ...n, ...t, defaultValues: i });
          }
        },
      });
      if (!t) return r;
      let o = !1;
      return () => {
        o || ((o = !0), u--, r());
      };
    },
    xe = (e) => (
      (o.mount = !0),
      (h = { ...h, ...e.formState }),
      be({ ...e, formState: { ...p, ...e.formState } })
    ),
    Se = (e, o = {}) => {
      for (let c of e ? js(e) : s.mount)
        (s.mount.delete(c),
          s.array.delete(c),
          s.disabled.delete(c),
          o.keepValue || (Fs(r, c), Fs(a, c)),
          o.keepError || (C(c), Fs(n.errors, c)),
          !o.keepDirty && Fs(n.dirtyFields, c),
          !o.keepTouched && Fs(n.touchedFields, c),
          !o.keepIsValidating && Fs(n.validatingFields, c),
          !t.shouldUnregister && !o.keepDefaultValue && Fs(i, c));
      (u && _.state.next({ values: Jo(a) }),
        _.state.next({
          ...n,
          ...(o.keepDirty ? {} : { isDirty: oe() }),
          ...(o.keepIsValidating
            ? {}
            : { isValidating: !vs(n.validatingFields) }),
        }),
        !o.keepIsValid && w());
    },
    Ce = ({ disabled: e, name: t }) => {
      if ((rs(e) && o.mount) || e || s.disabled.has(t)) {
        let n = s.disabled.has(t) !== !!e;
        (e ? s.disabled.add(t) : s.disabled.delete(t),
          n && o.mount && !o.action && w());
      }
    },
    we = (e, n = {}) => {
      let a = G(r, e),
        c = rs(n.disabled) || rs(t.disabled),
        l = !s.registerName.has(e) && a && a._f && !a._f.mount;
      if (
        (q(r, e, {
          ...(a || {}),
          _f: {
            ...(a && a._f ? a._f : { ref: { name: e } }),
            name: e,
            mount: !0,
            ...n,
          },
        }),
        s.mount.add(e),
        a && a._f)
      ) {
        let t = G(r, e);
        for (let e of Zo) e in n || delete t._f[e];
      }
      return (
        a && !l
          ? Ce({ disabled: rs(n.disabled) ? n.disabled : t.disabled, name: e })
          : te(e, !0, n.value),
        {
          ...(c ? { disabled: n.disabled || t.disabled } : {}),
          ...(t.progressive
            ? {
                required: !!n.required,
                min: rc(n.min),
                max: rc(n.max),
                minLength: rc(n.minLength),
                maxLength: rc(n.maxLength),
                pattern: rc(n.pattern),
              }
            : {}),
          name: e,
          onChange: pe,
          onBlur: pe,
          ref: (c) => {
            if (c) {
              (s.registerName.add(e),
                we(e, n),
                s.registerName.delete(e),
                (a = G(r, e)));
              let t =
                  (W(c.value) &&
                    c.querySelectorAll &&
                    c.querySelectorAll(`input,select,textarea`)[0]) ||
                  c,
                o = Hs(t),
                l = a._f.refs || [];
              if (o ? l.find((e) => e === t) : t === a._f.ref) return;
              let u = { ...a._f };
              (o
                ? ((u.refs = [
                    ...l.filter(Us),
                    t,
                    ...(Array.isArray(G(i, e)) ? [{}] : []),
                  ]),
                  (u.ref = { type: t.type, name: e }))
                : ((u.ref = t), delete u.refs),
                q(r, e, { _f: u }),
                te(e, !1, void 0, t));
            } else
              ((a = G(r, e, {})),
                a._f && (a._f.mount = !1),
                (t.shouldUnregister || n.shouldUnregister) &&
                  !(Ko(s.array, e) && o.action) &&
                  s.unMount.add(e));
          },
        }
      );
    },
    Te = () =>
      t.shouldFocusError && !t.shouldUseNativeValidation && gs(r, me, s.mount),
    Ee = (e) => {
      rs(e) &&
        (_.state.next({ disabled: e }),
        gs(
          r,
          (t, n) => {
            let i = G(r, n);
            i &&
              ((t.disabled = i._f.disabled || e),
              Array.isArray(i._f.refs) &&
                i._f.refs.forEach((t) => {
                  t.disabled = i._f.disabled || e;
                }));
          },
          0,
        ));
    },
    De = (e, i) => async (o) => {
      let l, u;
      o && (o.preventDefault && o.preventDefault(), o.persist && o.persist());
      let d = Jo(a);
      if ((_.state.next({ isSubmitting: !0 }), t.resolver)) {
        let e = y,
          { errors: t, values: r } = await M();
        if (e !== y) return;
        (T(), Object.keys(c).forEach(S), (n.errors = t), (d = Jo(r)));
      } else {
        let e = y;
        if ((await N({ fields: r, eventType: Yo.SUBMIT }), e !== y)) return;
        Fs(n.errors, $o);
      }
      if (s.disabled.size) for (let e of s.disabled) Fs(d, e);
      if (vs(n.errors)) {
        _.state.next({ errors: {} });
        try {
          l = await e(d, o);
        } catch (e) {
          u = e;
        }
      } else (i && (await i({ ...n.errors }, o)), Te(), setTimeout(Te));
      if (
        (_.state.next({
          isSubmitted: !0,
          isSubmitting: !1,
          isSubmitSuccessful: vs(n.errors) && !u,
          submitCount: n.submitCount + 1,
          errors: n.errors,
        }),
        u)
      )
        throw u;
      return l;
    },
    Oe = (e, t = {}) => {
      G(r, e) &&
        (Fs(n.validatingFields, e),
        W(t.defaultValue)
          ? de(e, Jo(G(i, e)))
          : (de(e, t.defaultValue), q(i, e, Jo(t.defaultValue))),
        t.keepTouched || Fs(n.touchedFields, e),
        t.keepDirty ||
          (Fs(n.dirtyFields, e),
          (n.isDirty = t.defaultValue ? oe(e, Jo(G(i, e))) : oe())),
        t.keepError || (C(e), Fs(n.errors, e), w()),
        _.state.next({ ...n, isValidating: !vs(n.validatingFields) }));
    },
    ke = (e, l = {}) => {
      y++;
      let u = e ? Jo(e) : i,
        d = Jo(u),
        f = vs(e),
        p = d,
        h = r;
      if (
        (Object.keys(c).forEach(S),
        l.keepDefaultValues || (i = u),
        !l.keepValues)
      ) {
        if (l.keepDirtyValues) {
          let e = new Set([
            ...s.mount,
            ...Gs(Qs(i, a, void 0, h), n.dirtyFields),
          ]);
          for (let t of e) {
            let e = G(n.dirtyFields, t),
              r = G(a, t),
              i = G(p, t);
            e && !W(r) ? q(p, t, r) : !e && !W(i) && de(t, i);
          }
        } else {
          if (qo && W(e))
            for (let e of s.mount) {
              let t = G(r, e);
              if (t && t._f) {
                let e = Array.isArray(t._f.refs) ? t._f.refs[0] : t._f.ref;
                if (ys(e)) {
                  let t = e.closest(`form`);
                  if (t) {
                    t.reset();
                    break;
                  }
                }
              }
            }
          if (l.keepFieldsRef) for (let e of s.mount) de(e, G(p, e));
          else r = {};
        }
        if (t.shouldUnregister) {
          if (((a = l.keepDefaultValues ? Jo(i) : {}), l.keepFieldsRef))
            for (let e of s.mount) q(a, e, G(p, e));
        } else a = Jo(p);
        (_.array.next({ values: { ...p } }),
          _.state.next({ name: void 0, type: void 0, values: { ...p } }));
      }
      ((s = {
        mount: l.keepDirtyValues ? s.mount : new Set(),
        unMount: new Set(),
        array: new Set(),
        registerName: new Set(),
        disabled: new Set(),
        watch: new Set(),
        watchAll: !1,
        focus: ``,
      }),
        (o.mount =
          !m.isValid ||
          !!l.keepIsValid ||
          !!l.keepDirtyValues ||
          (!t.shouldUnregister && !vs(p))),
        (o.watch = !!t.shouldUnregister),
        (o.keepIsValid = !!l.keepIsValid),
        (o.action = !1),
        o.actionArrayLengths.clear(),
        l.keepErrors || (n.errors = {}),
        _.state.next({
          submitCount: l.keepSubmitCount ? n.submitCount : 0,
          isDirty: f
            ? !1
            : l.keepDirty
              ? n.isDirty
              : l.keepValues
                ? oe()
                : !(!l.keepDefaultValues || us(e, i)),
          isSubmitted: l.keepIsSubmitted ? n.isSubmitted : !1,
          dirtyFields: f
            ? {}
            : l.keepDirtyValues
              ? l.keepDefaultValues && a
                ? Qs(i, a, void 0, h)
                : n.dirtyFields
              : l.keepDefaultValues && e
                ? Qs(i, e, void 0, h)
                : l.keepDirty
                  ? n.dirtyFields
                  : l.keepValues
                    ? Qs(i, a, void 0, h)
                    : {},
          touchedFields: l.keepTouched ? n.touchedFields : {},
          ...(!l.keepIsValidating && (n.isValidating || !vs(n.validatingFields))
            ? { validatingFields: {}, isValidating: !1 }
            : null),
          errors: l.keepErrors ? n.errors : {},
          isSubmitSuccessful: l.keepIsSubmitSuccessful
            ? n.isSubmitSuccessful
            : !1,
          isSubmitting: !1,
          defaultValues: i,
        }));
    },
    Ae = (e, n) => ke(K(e) ? e(a) : e, { ...t.resetOptions, ...n }),
    je = (e, t = {}) => {
      let n = G(r, e),
        i = n && n._f;
      if (i) {
        let e = i.refs ? i.refs[0] : i.ref;
        e.focus &&
          setTimeout(() => {
            (e.focus(), t.shouldSelect && K(e.select) && e.select());
          });
      }
    },
    Me = (e) => {
      let { name: t, type: r, values: i, ...a } = e;
      n = { ...n, ...a };
    };
  _.state.subscribe({ next: Me });
  let Ne = {
    control: {
      register: we,
      unregister: Se,
      getFieldState: ge,
      handleSubmit: De,
      setError: ve,
      _subscribe: be,
      _runSchema: M,
      _updateIsValidating: T,
      _focusError: Te,
      _getWatch: se,
      _getDirty: oe,
      _setValid: w,
      _setFieldArray: D,
      _setDisabledField: Ce,
      _setErrors: k,
      _getFieldArray: ce,
      _reset: ke,
      _resetDefaultValues: () =>
        K(t.defaultValues) &&
        t.defaultValues().then((e) => {
          (Ae(e, t.resetOptions), _.state.next({ isLoading: !1 }));
        }),
      _removeUnmounted: ae,
      _disableForm: Ee,
      _subjects: _,
      _proxyFormState: m,
      get _fields() {
        return r;
      },
      get _formValues() {
        return a;
      },
      get _state() {
        return o;
      },
      set _state(e) {
        o = e;
      },
      get _defaultValues() {
        return i;
      },
      get _names() {
        return s;
      },
      set _names(e) {
        s = e;
      },
      get _formState() {
        return n;
      },
      get _options() {
        return t;
      },
      set _options(e) {
        ((t = { ...t, ...e }),
          (d = ms(t.mode)),
          (f = ms(t.reValidateMode)),
          (b = t.criteriaMode === Xo.all));
      },
    },
    subscribe: xe,
    trigger: he,
    register: we,
    handleSubmit: De,
    watch: ye,
    setValue: de,
    setValues: fe,
    getValues: F,
    getErrors: I,
    reset: Ae,
    resetField: Oe,
    resetDefaultValues: (e, t = {}) => {
      if (((i = Jo(e)), !t.keepDirty)) {
        let e = Qs(i, a, void 0, r);
        ((n.dirtyFields = e), (n.isDirty = !vs(e)));
      }
      (t.keepIsValid || w(), _.state.next({ ...n, defaultValues: i }));
    },
    clearErrors: _e,
    unregister: Se,
    setError: ve,
    setFocus: je,
    getFieldState: ge,
  };
  return { ...Ne, formControl: Ne };
}
function gc(e = {}) {
  let t = N.useRef(void 0),
    n = N.useRef(void 0),
    r = N.useRef(e.formControl),
    i = N.useRef(!!e.validate),
    [a, o] = N.useState(() => ({
      ...Jo(mc),
      isLoading: K(e.defaultValues),
      errors: e.errors || {},
      disabled: e.disabled || !1,
      defaultValues: K(e.defaultValues) ? void 0 : e.defaultValues,
    }));
  if (!t.current || (e.formControl && r.current !== e.formControl)) {
    if (((r.current = e.formControl), e.formControl))
      ((t.current = { ...e.formControl, formState: a }),
        e.defaultValues &&
          !K(e.defaultValues) &&
          e.formControl.reset(e.defaultValues, e.resetOptions));
    else {
      let { formControl: n, ...r } = hc(e);
      t.current = { ...r, formState: a };
    }
  }
  let s = t.current.control;
  s._options = { ...e, validate: e.validate };
  let c = () => ({ ...s._formState, defaultValues: s._defaultValues }),
    { resyncIfNeeded: l, snapshot: u } = ds(c);
  return (
    os(() => {
      l(!0, c, o);
      let e = s._subscribe({
        formState: s._proxyFormState,
        callback: () => o({ ...s._formState, defaultValues: s._defaultValues }),
        reRenderRoot: !0,
      });
      return (
        o((e) => ({ ...e, isReady: !0 })),
        (s._formState.isReady = !0),
        () => {
          (e(), u(!0, c));
        }
      );
    }, [s, l, u]),
    N.useEffect(() => s._disableForm(e.disabled), [s, e.disabled]),
    N.useEffect(() => {
      (e.mode && (s._options.mode = e.mode),
        e.reValidateMode && (s._options.reValidateMode = e.reValidateMode));
    }, [s, e.mode, e.reValidateMode]),
    N.useEffect(() => {
      e.errors && (s._setErrors(e.errors), s._focusError());
    }, [s, e.errors]),
    N.useEffect(() => {
      var n;
      (i.current &&
        !e.validate &&
        ((n = t.current) == null || n.clearErrors(Qo)),
        (i.current = !!e.validate));
    }, [e.validate]),
    N.useEffect(() => {
      e.shouldUnregister && s._subjects.state.next({ values: s._getWatch() });
    }, [s, e.shouldUnregister]),
    N.useEffect(() => {
      if (s._proxyFormState.isDirty) {
        let e = s._getDirty();
        e !== a.isDirty && s._subjects.state.next({ isDirty: e });
      }
    }, [s, a.isDirty]),
    N.useEffect(() => {
      e.values && !us(e.values, n.current)
        ? (s._reset(e.values, {
            keepFieldsRef: !0,
            ...s._options.resetOptions,
          }),
          s._options.resetOptions?.keepIsValid || s._setValid(),
          (n.current = e.values),
          o((e) => ({ ...e })))
        : s._resetDefaultValues();
    }, [s, e.values]),
    N.useEffect(() => {
      (s._state.mount || (s._setValid(), (s._state.mount = !0)),
        s._state.watch &&
          ((s._state.watch = !1), s._subjects.state.next({ ...s._formState })),
        s._removeUnmounted());
    }),
    (t.current.formState = N.useMemo(() => as(a, s), [s, a])),
    t.current
  );
}
var _c = (e, t, n) => {
    if (e && `reportValidity` in e) {
      let r = G(n, t);
      (e.setCustomValidity((r && r.message) || ``), e.reportValidity());
    }
  },
  vc = (e, t) => {
    for (let n in t.fields) {
      let r = t.fields[n];
      r && r.ref && `reportValidity` in r.ref
        ? _c(r.ref, n, e)
        : r && r.refs && r.refs.forEach((t) => _c(t, n, e));
    }
  },
  yc = (e, t) => {
    t.shouldUseNativeValidation && vc(e, t);
    let n = {};
    for (let r in e) {
      let i = G(t.fields, r),
        a = Object.assign(e[r] || {}, {
          ref: i && i.refs ? i.refs[0] : i && i.ref,
        });
      if (bc(t.names || Object.keys(e), r)) {
        let e = Object.assign({}, G(n, r));
        (q(e, `root`, a), q(n, r, e));
      } else q(n, r, a);
    }
    return n;
  },
  bc = (e, t) => {
    let n = xc(t).replace(/[.*+?^${}()|\\]/g, `\\$&`);
    return e.some((e) => xc(e).match(`^${n}\\.\\d+`));
  };
function xc(e) {
  return e.replace(/\[(\d+)]/g, `.$1`).replace(/[[\]]/g, ``);
}
function Sc() {
  return (
    (Sc = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Sc.apply(null, arguments)
  );
}
function Cc(e, t) {
  try {
    var n = e();
  } catch (e) {
    return t(e);
  }
  return n && n.then ? n.then(void 0, t) : n;
}
function wc(e, t) {
  for (var n = Object.create(null); e.length;) {
    var r = e[0],
      i = r.code,
      a = r.message,
      o = r.path.join(`.`);
    if (!n[o]) {
      if (`unionErrors` in r) {
        var s = r.unionErrors.reduce(function (e, t) {
          return t.errors.length < e.errors.length ? t : e;
        }).errors[0];
        n[o] = { message: s?.message ?? a, type: s?.code ?? i };
      } else n[o] = { message: a, type: i };
    }
    if (
      (`unionErrors` in r &&
        r.unionErrors.forEach(function (t) {
          return t.errors.forEach(function (t) {
            return e.push(t);
          });
        }),
      t)
    ) {
      var c = n[o].types,
        l = c && c[r.code];
      n[o] = Ss(o, t, n, i, l ? [].concat(l, r.message) : r.message);
    }
    e.shift();
  }
  return n;
}
function Tc(e, t) {
  for (
    var n = Object.create(null),
      r = function () {
        var r = e[0],
          i = r.code,
          a = r.message,
          o = r.path.join(`.`);
        if (!n[o]) {
          if (r.code === `invalid_union` && r.errors.length > 0) {
            var s = r.errors.reduce(function (e, t) {
              return t.length < e.length ? t : e;
            })[0];
            n[o] = { message: s?.message ?? a, type: s?.code ?? i };
          } else n[o] = { message: a, type: i };
        }
        if (
          (r.code === `invalid_union` &&
            r.errors.forEach(function (t) {
              return t.forEach(function (t) {
                return e.push(Sc({}, t, { path: [].concat(r.path, t.path) }));
              });
            }),
          t)
        ) {
          var c = n[o].types,
            l = c && c[r.code];
          n[o] = Ss(o, t, n, i, l ? [].concat(l, r.message) : r.message);
        }
        e.shift();
      };
    e.length;
  )
    r();
  return n;
}
function Ec(e, t, n) {
  if (
    (n === void 0 && (n = {}),
    (function (e) {
      return `_zod` in e && typeof e._zod == `object`;
    })(e))
  )
    return function (r, i, a) {
      try {
        return Promise.resolve(
          Cc(
            function () {
              function i(e) {
                return (
                  a.shouldUseNativeValidation && vc({}, a),
                  { errors: {}, values: n.raw ? Object.assign({}, r) : e }
                );
              }
              var o = e;
              return n.mode === `sync`
                ? i(o.parse(r, t))
                : Promise.resolve(o.parseAsync(r, t)).then(i);
            },
            function (e) {
              if (
                (function (e) {
                  var t;
                  return !(
                    e == null ||
                    (t = e._zod) == null ||
                    (t = t.traits) == null ||
                    !t.has(`$ZodError`)
                  );
                })(e)
              )
                return {
                  values: {},
                  errors: yc(
                    Tc(
                      e.issues,
                      !a.shouldUseNativeValidation && a.criteriaMode === `all`,
                    ),
                    a,
                  ),
                };
              throw e;
            },
          ),
        );
      } catch (e) {
        return Promise.reject(e);
      }
    };
  if (
    (function (e) {
      return `_def` in e && typeof e._def == `object`;
    })(e)
  )
    return function (r, i, a) {
      try {
        return Promise.resolve(
          Cc(
            function () {
              return Promise.resolve(
                e[n.mode === `sync` ? `parse` : `parseAsync`](r, t),
              ).then(function (e) {
                return (
                  a.shouldUseNativeValidation && vc({}, a),
                  { errors: {}, values: n.raw ? Object.assign({}, r) : e }
                );
              });
            },
            function (e) {
              if (
                (function (e) {
                  return Array.isArray(e?.issues);
                })(e)
              )
                return {
                  values: {},
                  errors: yc(
                    wc(
                      e.errors,
                      !a.shouldUseNativeValidation && a.criteriaMode === `all`,
                    ),
                    a,
                  ),
                };
              throw e;
            },
          ),
        );
      } catch (e) {
        return Promise.reject(e);
      }
    };
  throw Error(`Invalid input: not a Zod schema`);
}
function Dc(e) {
  let t = Object.values(e).filter((e) => typeof e == `number`);
  return Object.entries(e)
    .filter(([e, n]) => t.indexOf(+e) === -1)
    .map(([e, t]) => t);
}
function Oc(e, t = `|`) {
  return e.map((e) => Qc(e)).join(t);
}
function kc(e, t) {
  return typeof t == `bigint` ? t.toString() : t;
}
var Ac = class {
  constructor(e) {
    ((this._getter = e), (this._value = void 0));
  }
  get value() {
    let e = this._getter;
    return (
      e !== void 0 && ((this._value = e()), (this._getter = void 0)),
      this._value
    );
  }
};
function jc(e) {
  return new Ac(e);
}
function Mc(e) {
  return e == null;
}
function Nc(e) {
  let t = +!!e.startsWith(`^`),
    n = e.endsWith(`$`) ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function Pc(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0,
  });
}
function Fc(e) {
  let t = Object.getOwnPropertyDescriptor(e, `shape`);
  return t?.get ? t.get.raw : t?.value;
}
function Ic(e) {
  return Fc(e._zod.def) ?? e._zod.def.shape;
}
function Lc(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      let e = n();
      return (Pc(this, t, e), e);
    },
    enumerable: !0,
    configurable: !0,
  });
}
function Rc(e, t, n) {
  t in e ? Pc(e, t, n) : (e[t] = n);
}
function zc(e, t, n, r) {
  let i = Ic(t);
  for (let a of n) {
    let n = Object.getOwnPropertyDescriptor(i, a);
    n.enumerable &&
      (n.get
        ? Lc(e, a, () => {
            let e = t._zod.def.shape[a];
            return r ? r(e, a) : e;
          })
        : Rc(e, a, r ? r(n.value, a) : n.value));
  }
}
function Bc(e, t) {
  for (let n of Reflect.ownKeys(t)) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.enumerable && (r.get ? Lc(e, n, () => t[n]) : Rc(e, n, r.value));
  }
}
function Vc(...e) {
  let t = {};
  for (let n of e) {
    let e = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, e);
  }
  return Object.defineProperties({}, t);
}
function Hc(e) {
  return JSON.stringify(e);
}
function Uc(e) {
  return e
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, ``)
    .replace(/[\s_-]+/g, `-`)
    .replace(/^-+|-+$/g, ``);
}
var Wc = `captureStackTrace` in Error ? Error.captureStackTrace : (...e) => {};
function Gc(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
var Kc = jc(() => {
  if (
    Hl.jitless ||
    (typeof navigator < `u` && navigator?.userAgent?.includes(`Cloudflare`))
  )
    return !1;
  try {
    return (Function(``), !0);
  } catch {
    return !1;
  }
});
function qc(e) {
  if (Gc(e) === !1) return !1;
  let t = e.constructor;
  if (t === void 0 || typeof t != `function`) return !0;
  let n = t.prototype;
  return (
    Gc(n) !== !1 &&
    Object.prototype.hasOwnProperty.call(n, `isPrototypeOf`) !== !1
  );
}
function Jc(e) {
  return qc(e)
    ? { ...e }
    : Array.isArray(e)
      ? [...e]
      : e instanceof Map
        ? new Map(e)
        : e instanceof Set
          ? new Set(e)
          : e;
}
var Yc = new Set([`string`, `number`, `symbol`]);
function Xc(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
}
function Zc(e, t, n) {
  let r = new e._zod.constr(t ?? e._zod.def);
  return ((!t || n?.parent) && (r._zod.parent = e), r);
}
function J(e) {
  let t = e;
  if (!t) return {};
  if (typeof t == `string`) return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0)
      throw Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return (
    delete t.message,
    typeof t.error == `string` ? { ...t, error: () => t.error } : t
  );
}
function Qc(e) {
  return typeof e == `bigint`
    ? e.toString() + `n`
    : typeof e == `string`
      ? `"${e}"`
      : `${e}`;
}
function $c(e) {
  return Object.keys(e).filter(
    (t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === `optional`,
  );
}
var el = {
    safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
    int32: [-2147483648, 2147483647],
    uint32: [0, 4294967295],
    float32: [-34028234663852886e22, 34028234663852886e22],
    float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
  },
  tl = {
    int64: [BigInt(`-9223372036854775808`), BigInt(`9223372036854775807`)],
    uint64: [BigInt(0), BigInt(`18446744073709551615`)],
  };
function nl(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.pick() cannot be used on object schemas containing refinements`,
    );
  let i = {};
  return (zc(i, e, rl(e, t)), Zc(e, Vc(n, { shape: i, checks: [] })));
}
function rl(e, t) {
  let n = Ic(e),
    r = [];
  for (let e of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable)
      throw Error(`Unrecognized key: "${String(e)}"`);
    t[e] && r.push(e);
  }
  return r;
}
function il(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.omit() cannot be used on object schemas containing refinements`,
    );
  let i = new Set(rl(e, t)),
    a = {};
  return (
    zc(
      a,
      e,
      Reflect.ownKeys(Ic(e)).filter((e) => !i.has(e)),
    ),
    Zc(e, Vc(n, { shape: a, checks: [] }))
  );
}
function al(e, t) {
  if (!qc(t)) throw Error(`Invalid input to extend: expected a plain object`);
  let n = e._zod.def.checks;
  if (n && n.length > 0) {
    let n = Ic(e);
    for (let e of Reflect.ownKeys(t))
      if (Object.getOwnPropertyDescriptor(n, e) !== void 0)
        throw Error(
          "Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.",
        );
  }
  return Zc(e, Vc(e._zod.def, { shape: ol(e, t) }));
}
function ol(e, t) {
  let n = {};
  return (zc(n, e, Reflect.ownKeys(Ic(e))), Bc(n, t), n);
}
function sl(e, t) {
  if (!qc(t))
    throw Error(`Invalid input to safeExtend: expected a plain object`);
  return Zc(e, Vc(e._zod.def, { shape: ol(e, t) }));
}
function cl(e, t) {
  if (!t?._zod?.def)
    throw Error(
      "Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.",
    );
  if (e._zod.def.checks?.length)
    throw Error(
      `.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`,
    );
  let n = {};
  return (
    zc(n, e, Reflect.ownKeys(Ic(e))),
    zc(n, t, Reflect.ownKeys(Ic(t))),
    Zc(
      e,
      Vc(e._zod.def, {
        shape: n,
        get catchall() {
          return t._zod.def.catchall;
        },
        checks: t._zod.def.checks ?? [],
      }),
    )
  );
}
function ll(e, t, n, r = `partial`) {
  let i = t._zod.def.checks;
  if (i && i.length > 0)
    throw Error(
      `.${r}() cannot be used on object schemas containing refinements`,
    );
  let a = n ? new Set(rl(t, n)) : void 0,
    o = {};
  return (
    zc(
      o,
      t,
      Reflect.ownKeys(Ic(t)),
      e &&
        ((t, n) =>
          a && !a.has(n) ? t : new e({ type: `optional`, innerType: t })),
    ),
    Zc(t, Vc(t._zod.def, { shape: o, checks: [] }))
  );
}
function ul(e, t, n) {
  let r = n ? new Set(rl(t, n)) : void 0,
    i = {};
  return (
    zc(i, t, Reflect.ownKeys(Ic(t)), (t, n) =>
      r && !r.has(n) ? t : new e({ type: `nonoptional`, innerType: t }),
    ),
    Zc(t, Vc(t._zod.def, { shape: i }))
  );
}
function dl(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0) return !0;
  return !1;
}
function fl(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1) return !0;
  return !1;
}
function pl(e, t) {
  return t.map((t) => {
    var n;
    return ((n = t).path ?? (n.path = []), t.path.unshift(e), t);
  });
}
function ml(e) {
  return typeof e == `string` ? e : e?.message;
}
function hl(e) {
  let t = [];
  for (let n of e ?? []) {
    let e = n._zod.def;
    if (!/_(length|size)$|_equals$/.test(e.check)) break;
    let r = e.maximum ?? e.length ?? e.size;
    r >= 0 && t.push([r, n]);
  }
  return t;
}
function gl(e, t, n) {
  var r;
  for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function _l(e, t, n) {
  var r;
  let i = e.inst?._zod?.traits;
  i?.has(`$ZodType`) &&
    (i.has(`$ZodCheck`)
      ? ((r = e).schema ?? (r.schema = e.inst))
      : (e.schema = e.inst));
  let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error,
    o = e.message
      ? e.message
      : (ml(e.inst?._zod.def?.error?.(e)) ??
        ml(a?.(e)) ??
        ml(t?.error?.(e)) ??
        ml(n.customError?.(e)) ??
        ml(n.localeError?.(e)) ??
        `Invalid input`),
    s = {};
  for (let t of Object.keys(e))
    t !== `inst` &&
      t !== `schema` &&
      t !== `continue` &&
      t !== `input` &&
      t !== `__proto__` &&
      (s[t] = e[t]);
  return (
    (s.path ??= []),
    (s.message = o),
    t?.reportInput && (s.input = e.input),
    s
  );
}
var vl = /[\uD800-\uDBFF]/;
function yl(e) {
  let t = e.length;
  if (!vl.test(e)) return t;
  let n = t;
  for (let r = 0; r < t - 1; r++)
    (e.charCodeAt(r) & 64512) == 55296 &&
      (e.charCodeAt(r + 1) & 64512) == 56320 &&
      (n--, r++);
  return n;
}
function bl(e) {
  return Array.isArray(e)
    ? `array`
    : typeof e == `string`
      ? `string`
      : `unknown`;
}
function xl(e) {
  let t = typeof e;
  switch (t) {
    case `number`:
      return Number.isNaN(e) ? `nan` : `number`;
    case `object`: {
      if (e === null) return `null`;
      if (Array.isArray(e)) return `array`;
      let t = e;
      if (
        t &&
        Object.getPrototypeOf(t) !== Object.prototype &&
        `constructor` in t &&
        t.constructor
      )
        return t.constructor.name;
    }
  }
  return t;
}
function Sl(...e) {
  let [t, n, r] = e;
  return typeof t == `string`
    ? { message: t, code: `custom`, input: n, inst: r }
    : { ...t };
}
function Cl(e, t) {
  for (let n in t) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.get
      ? Object.defineProperty(e, n, { ...r, enumerable: !1 })
      : Dl(e, n, r.value);
  }
}
function wl(e, t, n, r = !0) {
  return (
    Object.defineProperty(e, t, {
      configurable: !0,
      writable: !0,
      enumerable: r,
      value: n,
    }),
    n
  );
}
function Tl(e, t, n) {
  return wl(e, t, n, !1);
}
function El(e, t) {
  for (let n in e) {
    let r = e[n];
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !0,
      get() {
        return wl(this, n, r(this));
      },
      set(e) {
        wl(this, n, e);
      },
    });
  }
  return t;
}
function Dl(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? n : wl(this, t, n.bind(this));
    },
    set(e) {
      wl(this, t, e);
    },
  });
}
function Ol(e, t) {
  let n = Object.getPrototypeOf(e);
  return t in n ? void 0 : n;
}
var kl,
  Al = !1,
  jl = {
    configurable: !0,
    get() {
      Al = !0;
    },
  };
function Ml(e, t, n) {
  let r = Object.getPrototypeOf(e._zod);
  t in r && kl !== e._zod
    ? (kl = void 0)
    : ((kl = e._zod),
      Object.defineProperty(r, t, {
        configurable: !0,
        get() {
          Object.defineProperty(this, t, jl);
          let e = Al;
          Al = !1;
          try {
            let r = n(this);
            return (
              Al
                ? delete this[t]
                : Object.defineProperty(this, t, {
                    configurable: !0,
                    writable: !0,
                    value: r,
                  }),
              (Al ||= e),
              r
            );
          } catch (n) {
            throw (delete this[t], (Al ||= e), n);
          }
        },
        set(e) {
          Object.defineProperty(this, t, {
            configurable: !0,
            writable: !0,
            value: e,
          });
        },
      }));
}
function Nl(e, t, n, r) {
  let i = Ol(e, t);
  i &&
    Object.defineProperty(i, t, {
      configurable: !0,
      get() {
        let e = {
          configurable: !0,
          writable: !0,
          enumerable: r,
          value: void 0,
        };
        return (
          Object.defineProperty(this, t, e),
          (e.value = n(this)),
          Object.defineProperty(this, t, e),
          e.value
        );
      },
      set(e) {
        Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          enumerable: r,
          value: e,
        });
      },
    });
}
var Pl = `~constantCatch`;
function Fl(e) {
  let t = () => e;
  return ((t[Pl] = !0), t);
}
var Il,
  Ll = { value: void 0, enumerable: !1 },
  Rl = `captureStackTrace` in Error ? Error : null;
function zl(e) {
  let t = Rl;
  if (t) {
    let n = t.stackTraceLimit;
    if (typeof n == `number`) {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return ((Rl = null), new e());
      }
      try {
        return new e();
      } finally {
        t.stackTraceLimit = n;
      }
    }
  }
  return new e();
}
function Y(e, t, n, r) {
  let i = {};
  function a(e) {
    ((this.def = e), (this.constr = d), (this.traits = new Set()));
  }
  a.prototype = i;
  let o = n,
    s = o && new WeakSet();
  function c(n, r) {
    if (!n._zod) {
      Ll.value = new a(r);
      try {
        Object.defineProperty(n, "_zod", Ll);
      } finally {
        Ll.value = void 0;
      }
    } else if (n._zod.traits.has(e)) return;
    if ((n._zod.traits.add(e), t(n, r), s)) {
      let e = Object.getPrototypeOf(n),
        t = n._zod.constr.prototype,
        r = e;
      for (; r && r !== t;) r = Object.getPrototypeOf(r);
      let i = r ?? e;
      s.has(i) || (s.add(i), Cl(i, o));
    }
    let i = d.prototype;
    for (let e in i)
      Object.prototype.hasOwnProperty.call(i, e) &&
        (e in n || (n[e] = i[e].bind(n)));
  }
  let l = r?.Parent ?? Object;
  class u extends l {}
  Object.defineProperty(u, "name", { value: e });
  function d(e) {
    let t = r?.Parent ? zl(u) : this;
    c(t, e);
    let n = t._zod.deferred;
    if (n) {
      for (let e of n) e();
      t._zod.deferred = void 0;
    }
    let i = globalThis.__zod_globalConfig?.postProcessor;
    return (i && i(t), t);
  }
  return (
    Object.defineProperty(d, "init", { value: c }),
    Object.defineProperty(d, Symbol.hasInstance, {
      value: (t) =>
        r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e),
    }),
    Object.defineProperty(d, "name", { value: e }),
    d
  );
}
var Bl = class extends Error {
    constructor() {
      super(
        `Encountered Promise during synchronous parse. Use .parseAsync() instead.`,
      );
    }
  },
  Vl = class extends Error {
    constructor(e) {
      (super(`Encountered unidirectional transform during encode: ${e}`),
        (this.name = `ZodEncodeError`));
    }
  };
(Il = globalThis).__zod_globalConfig ?? (Il.__zod_globalConfig = {});
var Hl = globalThis.__zod_globalConfig;
function Ul(e) {
  return (e && Object.assign(Hl, e), Hl);
}
function Wl() {
  let e = this._zod;
  return ((e.message ??= JSON.stringify(e.def, kc, 2)), e.message);
}
function Gl(e) {
  this._zod.message = e;
}
var Kl = { get: Wl, set: Gl, enumerable: !0, configurable: !0 },
  ql = { value: void 0, enumerable: !1 },
  Jl = new WeakSet([Object.prototype, Error.prototype]),
  Yl = Y(`$ZodError`, (e, t) => {
    ((e.name = `$ZodError`),
      (ql.value = t),
      Object.defineProperty(e, "issues", ql),
      (ql.value = void 0),
      Object.defineProperty(e, "message", Kl));
    let n = Object.getPrototypeOf(e);
    Jl.has(n) ||
      (Jl.add(n),
      Object.defineProperty(n, "toString", {
        configurable: !0,
        enumerable: !1,
        get() {
          let e = () => this.message;
          return (
            Object.defineProperty(this, "toString", {
              value: e,
              configurable: !0,
              writable: !0,
            }),
            e
          );
        },
        set(e) {
          Object.defineProperty(this, "toString", {
            value: e,
            configurable: !0,
            writable: !0,
          });
        },
      }));
  });
function Xl(e, t, n) {
  return (
    Object.prototype.hasOwnProperty.call(e, t) ||
      (t === `__proto__`
        ? Object.defineProperty(e, t, {
            value: n(),
            writable: !0,
            enumerable: !0,
            configurable: !0,
          })
        : (e[t] = n())),
    e[t]
  );
}
function Zl(e, t = (e) => e.message) {
  let n = {},
    r = [];
  for (let i of e.issues)
    i.path.length > 0 ? Xl(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
  return { formErrors: r, fieldErrors: n };
}
function Ql(e, t = (e) => e.message) {
  let n = { _errors: [] },
    r = (e, i = []) => {
      for (let a of e.issues)
        if (a.code === `invalid_union` && a.errors.length)
          a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
        else if (a.code === `invalid_key`)
          r({ issues: a.issues }, [...i, ...a.path]);
        else if (a.code === `invalid_element`)
          r({ issues: a.issues }, [...i, ...a.path]);
        else {
          let e = [...i, ...a.path];
          if (e.length === 0) n._errors.push(t(a));
          else {
            let r = n,
              i = 0;
            for (; i < e.length;) {
              let n = e[i],
                o = i === e.length - 1;
              if (n === `_errors`) {
                (o && r._errors.push(t(a)), i++);
                continue;
              }
              Object.prototype.hasOwnProperty.call(r, n) ||
                Object.defineProperty(r, n, {
                  value: { _errors: [] },
                  enumerable: !0,
                  writable: !0,
                  configurable: !0,
                });
              let s = r[n];
              (o && s._errors.push(t(a)), (r = s), i++);
            }
          }
        }
    };
  return (r(e), n);
}
function $l(e, t) {
  return { callee: t?.callee ?? e, Err: t?.Err };
}
var eu = (e) => {
    let t = (n, r, i, a) => {
      let o = i ? { ...i, async: !1 } : { async: !1 },
        s = n._zod.run({ value: r, issues: [] }, o);
      if (s instanceof Promise) throw new Bl();
      if (s.issues.length) {
        let n = new (a?.Err ?? e)(s.issues.map((e) => _l(e, o, Ul())));
        throw (Wc(n, a?.callee ?? t), n);
      }
      return s.value;
    };
    return t;
  },
  tu = (e) => {
    let t = async (n, r, i, a) => {
      let o = i ? { ...i, async: !0 } : { async: !0 },
        s = n._zod.run({ value: r, issues: [] }, o);
      if ((s instanceof Promise && (s = await s), s.issues.length)) {
        let n = new (a?.Err ?? e)(s.issues.map((e) => _l(e, o, Ul())));
        throw (Wc(n, a?.callee ?? t), n);
      }
      return s.value;
    };
    return t;
  },
  nu = (e) => (t, n, r) => {
    let i = r ? { ...r, async: !1 } : { async: !1 },
      a = t._zod.run({ value: n, issues: [] }, i);
    if (a instanceof Promise) throw new Bl();
    return a.issues.length
      ? ru(e, a.issues, i)
      : { success: !0, data: a.value };
  };
function ru(e, t, n) {
  let r;
  return {
    success: !1,
    get error() {
      return (
        r ||
          ((r = new e(t.map((e) => _l(e, n, Ul())))),
          (t = void 0),
          (n = void 0)),
        r
      );
    },
    set error(e) {
      ((r = e), (t = void 0), (n = void 0));
    },
  };
}
var iu = (e) => async (t, n, r) => {
    let i = r ? { ...r, async: !0 } : { async: !0 },
      a = t._zod.run({ value: n, issues: [] }, i);
    return (
      a instanceof Promise && (a = await a),
      a.issues.length ? ru(e, a.issues, i) : { success: !0, data: a.value }
    );
  },
  au = Symbol.for(`zod.compile.invalid`),
  ou = Symbol.for(`zod.compile.fallback`),
  su = (e, t, n) => {
    let r = e._zod.bag.validator;
    if (r !== void 0) {
      if (r(t) !== au) return !0;
      if (r.definite === !0 && n === void 0) return !1;
    }
    return cu(e, t, n);
  };
function cu(e, t, n) {
  let r = n
      ? { ...n, async: !1, abortEarly: !0 }
      : { async: !1, abortEarly: !0 },
    i = e._zod.bag.fallbackRun,
    a;
  if (
    (i
      ? ((r[ou] = !0), (a = i({ value: t, issues: [] }, r)))
      : (a = e._zod.run({ value: t, issues: [] }, r)),
    a instanceof Promise)
  )
    throw new Bl();
  return a.issues.length === 0;
}
var lu = async (e, t, n) => {
    let r = n
        ? { ...n, async: !0, abortEarly: !0 }
        : { async: !0, abortEarly: !0 },
      i = e._zod.run({ value: t, issues: [] }, r);
    return (i instanceof Promise && (i = await i), i.issues.length === 0);
  },
  uu = (e) => {
    let t = eu(e),
      n = (e, r, i, a) => {
        let o = i ? { ...i, direction: `backward` } : { direction: `backward` };
        return t(e, r, o, $l(n, a));
      };
    return n;
  },
  du = (e) => {
    let t = eu(e),
      n = (e, r, i, a) => t(e, r, i, $l(n, a));
    return n;
  },
  fu = (e) => {
    let t = tu(e),
      n = async (e, r, i, a) => {
        let o = i ? { ...i, direction: `backward` } : { direction: `backward` };
        return await t(e, r, o, $l(n, a));
      };
    return n;
  },
  pu = (e) => {
    let t = tu(e),
      n = async (e, r, i, a) => await t(e, r, i, $l(n, a));
    return n;
  },
  mu = (e) => (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return nu(e)(t, n, i);
  },
  hu = (e) => (t, n, r) => nu(e)(t, n, r),
  gu = (e) => async (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return iu(e)(t, n, i);
  },
  _u = (e) => async (t, n, r) => iu(e)(t, n, r),
  vu = /^[cC][0-9a-z]{6,}$/,
  yu = /^[0-9a-z]+$/,
  bu = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
  xu = /^[0-9a-vA-V]{20}$/,
  Su = /^[A-Za-z0-9]{27}$/,
  Cu = /^[a-zA-Z0-9_-]{21}$/;
function wu(e) {
  return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Tu =
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  Eu =
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  Du = (e) =>
    e
      ? RegExp(
          `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`,
        )
      : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  Ou =
    /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  ku = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function Au() {
  return new RegExp(ku, `u`);
}
var ju =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  Mu =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  Nu =
    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  Pu =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  Fu =
    /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
  Iu = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,
  Lu = /^https?$/,
  Ru = /^\+[1-9]\d{6,14}$/,
  zu = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
function Bu(e) {
  return RegExp(`^${e}$`);
}
var Vu = Bu(zu);
function Hu(e) {
  let t = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  return typeof e.precision == `number`
    ? e.precision === -1
      ? `${t}`
      : e.precision === 0
        ? `${t}:[0-5]\\d`
        : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
    : e.seconds
      ? `${t}:[0-5]\\d(?:\\.\\d+)?`
      : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Uu(e) {
  return RegExp(`^${Hu(e)}$`);
}
function Wu(e) {
  let t = [`Z`];
  e.offset && t.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  let n = `${Hu({ precision: e.precision, seconds: !0 })}(?:${t.join(`|`)})`,
    r = e.local ? `${n}|${Hu({ precision: e.precision })}` : n;
  return RegExp(`^${zu}T(?:${r})$`);
}
var Gu = /^[\s\S]{0,}$/,
  Ku = /^[^A-Z]*$/,
  qu = /^[^a-z]*$/,
  Ju = Y(`$ZodCheck`, (e, t) => {
    var n;
    ((e._zod ??= {}),
      (e._zod.def = t),
      (n = e._zod).onattach ?? (n.onattach = []));
  }),
  Yu = (e) => {
    let t = e.value;
    return !Mc(t) && t.length !== void 0;
  },
  Xu = Y(`$ZodCheckMaxLength`, (e, t) => {
    var n;
    (Ju.init(e, t),
      (n = e._zod.def).when ?? (n.when = Yu),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length;
        if ((typeof r == `string` && i > t.maximum ? yl(r) : i) <= t.maximum)
          return;
        let a = bl(r);
        n.issues.push({
          origin: a,
          code: `too_big`,
          maximum: t.maximum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Zu = Y(`$ZodCheckMinLength`, (e, t) => {
    var n;
    (Ju.init(e, t),
      (n = e._zod.def).when ?? (n.when = Yu),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length;
        if (
          (typeof r == `string` && i >= t.minimum && i < t.minimum * 2
            ? yl(r)
            : i) >= t.minimum
        )
          return;
        let a = bl(r);
        n.issues.push({
          origin: a,
          code: `too_small`,
          minimum: t.minimum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  X = Y(`$ZodCheckLengthEquals`, (e, t) => {
    var n;
    (Ju.init(e, t),
      (n = e._zod.def).when ?? (n.when = Yu),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length,
          a =
            typeof r == `string` && i >= t.length && i <= t.length * 2
              ? yl(r)
              : i;
        if (a === t.length) return;
        let o = bl(r),
          s = a > t.length;
        n.issues.push({
          origin: o,
          ...(s
            ? { code: `too_big`, maximum: t.length }
            : { code: `too_small`, minimum: t.length }),
          inclusive: !0,
          exact: !0,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Z = Y(`$ZodCheckStringFormat`, (e, t) => {
    var n, r;
    (Ju.init(e, t),
      t.pattern
        ? ((n = e._zod).check ??
          (n.check = (n) => {
            ((t.pattern.lastIndex = 0),
              t.pattern.test(n.value) ||
                n.issues.push({
                  origin: `string`,
                  code: `invalid_format`,
                  format: t.format,
                  input: n.value,
                  ...(t.pattern ? { pattern: t.pattern.toString() } : {}),
                  inst: e,
                  continue: !t.abort,
                }));
          }))
        : ((r = e._zod).check ?? (r.check = () => {})));
  }),
  Qu = Y(`$ZodCheckRegex`, (e, t) => {
    (Z.init(e, t),
      (e._zod.check = (n) => {
        ((t.pattern.lastIndex = 0),
          t.pattern.test(n.value) ||
            n.issues.push({
              origin: `string`,
              code: `invalid_format`,
              format: `regex`,
              input: n.value,
              pattern: t.pattern.toString(),
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  $u = Y(`$ZodCheckLowerCase`, (e, t) => {
    ((t.pattern ??= Ku), Z.init(e, t));
  }),
  ed = Y(`$ZodCheckUpperCase`, (e, t) => {
    ((t.pattern ??= qu), Z.init(e, t));
  }),
  td = Y(`$ZodCheckIncludes`, (e, t) => {
    Ju.init(e, t);
    let n = Xc(t.includes);
    ((t.pattern = new RegExp(
      typeof t.position == `number` ? `^.{${t.position},}${n}` : n,
    )),
      (e._zod.check = (n) => {
        n.value.includes(t.includes, t.position) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `includes`,
            includes: t.includes,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  nd = Y(`$ZodCheckStartsWith`, (e, t) => {
    Ju.init(e, t);
    let n = RegExp(`^${Xc(t.prefix)}.*`);
    ((t.pattern ??= n),
      (e._zod.check = (n) => {
        n.value.startsWith(t.prefix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `starts_with`,
            prefix: t.prefix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  rd = Y(`$ZodCheckEndsWith`, (e, t) => {
    Ju.init(e, t);
    let n = RegExp(`.*${Xc(t.suffix)}$`);
    ((t.pattern ??= n),
      (e._zod.check = (n) => {
        n.value.endsWith(t.suffix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `ends_with`,
            suffix: t.suffix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  id = Y(`$ZodCheckOverwrite`, (e, t) => {
    (Ju.init(e, t),
      (e._zod.check = (e) => {
        e.value = t.tx(e.value);
      }));
  }),
  ad = class {
    constructor(e = [], t = {}) {
      ((this.content = []),
        (this.indent = 0),
        (this.args = e),
        (this.closed = t));
    }
    indented(e) {
      this.indent += 1;
      try {
        e(this);
      } finally {
        --this.indent;
      }
    }
    write(e) {
      if (typeof e == `function`) {
        (e(this, { execution: `sync` }), e(this, { execution: `async` }));
        return;
      }
      let t = e
          .split(
            `
`,
          )
          .filter((e) => e),
        n = Math.min(...t.map((e) => e.length - e.trimStart().length)),
        r = t
          .map((e) => e.slice(n))
          .map((e) => ` `.repeat(this.indent * 2) + e);
      for (let e of r) this.content.push(e);
    }
    compile() {
      let e = Function,
        t = this?.content ?? [``];
      return new e(
        ...Object.keys(this.closed),
        `return function (${this.args.join(`, `)}) {\n${t.join(`
`)}\n};`,
      )(...Object.values(this.closed));
    }
  },
  od = { major: 4, minor: 6, patch: 7 },
  sd = Y(
    `$ZodType`,
    (e, t) => {
      var n;
      ((e ??= {}),
        (e._zod.def = t),
        (e._zod.bag = e._zod.bag || {}),
        (e._zod.version = od));
      let r = e._zod.def.checks,
        i = e._zod.traits.has(`$ZodCheck`)
          ? [e, ...(r ?? [])]
          : r?.length
            ? [...r]
            : [];
      for (let t of i) for (let n of t._zod.onattach) n(e);
      if (i.length === 0)
        ((n = e._zod).deferred ?? (n.deferred = []),
          e._zod.deferred?.push(() => {
            e._zod.run = e._zod.parse;
          }));
      else {
        let t = (t, n, r) => {
            if (t.memo) return t;
            let i = dl(t),
              a;
            for (let o of n) {
              if (o._zod.def.when) {
                if (fl(t) || !o._zod.def.when(t)) continue;
              } else if (i) continue;
              let n = t.issues.length,
                s = o._zod.check(t);
              if (s instanceof Promise && r?.async === !1) throw new Bl();
              if (a || s instanceof Promise)
                a = (a ?? Promise.resolve()).then(async () => {
                  (await s,
                    t.issues.length !== n &&
                      (gl(t.issues, n, e), (i ||= dl(t, n))));
                });
              else {
                if (t.issues.length === n) continue;
                (gl(t.issues, n, e), (i ||= dl(t, n)));
              }
            }
            return a ? a.then(() => t) : t;
          },
          n = (n, r, a) => {
            if (dl(n)) return ((n.aborted = !0), n);
            let o = t(r, i, a);
            if (o instanceof Promise) {
              if (a.async === !1) throw new Bl();
              return o.then((t) => e._zod.parse(t, a));
            }
            return e._zod.parse(o, a);
          };
        e._zod.run = (r, a) => {
          if (a.skipChecks) return e._zod.parse(r, a);
          if (a.direction === `backward`) {
            let t = e._zod.parse(
              { value: r.value, issues: [] },
              { ...a, skipChecks: !0 },
            );
            return t instanceof Promise
              ? t.then((e) => n(e, r, a))
              : n(t, r, a);
          }
          let o = e._zod.parse(r, a);
          if (o instanceof Promise) {
            if (a.async === !1) throw new Bl();
            return o.then((e) => t(e, i, a));
          }
          return t(o, i, a);
        };
      }
    },
    {
      get "~standard"() {
        return Tl(this, `~standard`, ud(this));
      },
      set "~standard"(e) {
        wl(this, `~standard`, e);
      },
    },
  ),
  cd = (e, t) =>
    e.issues.length
      ? { issues: e.issues.map((e) => _l(e, t, Ul())) }
      : { value: e.value };
async function ld(e, t) {
  let n = { async: !0 };
  return cd(await e._zod.run({ value: t, issues: [] }, n), n);
}
function ud(e) {
  return {
    validate: (t) => {
      let n = { async: !1 };
      try {
        let r = e._zod.run({ value: t, issues: [] }, n);
        if (!(r instanceof Promise)) return cd(r, n);
      } catch {}
      return ld(e, t);
    },
    vendor: `zod`,
    version: 1,
  };
}
var dd = Y(`$ZodString`, (e, t) => {
    (sd.init(e, t),
      (e._zod.pattern = t.pattern ?? Gu),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = String(n.value);
          } catch {}
        return (
          typeof n.value == `string` ||
            n.issues.push({
              expected: `string`,
              code: `invalid_type`,
              input: n.value,
              inst: e,
            }),
          n
        );
      }));
  }),
  fd = Y(`$ZodStringFormat`, (e, t) => {
    (Z.init(e, t), dd.init(e, t));
  }),
  pd = Y(`$ZodGUID`, (e, t) => {
    ((t.pattern ??= Eu), fd.init(e, t));
  }),
  md = Y(`$ZodUUID`, (e, t) => {
    if (t.version) {
      let e = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[
        t.version
      ];
      if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ??= Du(e);
    } else t.pattern ??= Du();
    fd.init(e, t);
  }),
  hd = Y(`$ZodEmail`, (e, t) => {
    ((t.pattern ??= Ou), fd.init(e, t));
  });
function gd(e) {
  try {
    return typeof URL < `u` && typeof URL.canParse == `function`
      ? URL.canParse(e)
      : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function _d(e, t) {
  return !(`normalize` in t) && !(`hostname` in t) && !(`protocol` in t)
    ? gd(e) || 2
    : vd(e, t);
}
function vd(e, t) {
  if (
    !t.normalize &&
    t.protocol?.source === Lu.source &&
    !/^https?:\/\//i.test(e)
  )
    return 1;
  try {
    if (typeof URL < `u`) {
      let t = URL;
      if (typeof t.parse == `function`) return t.parse(e) ?? 2;
    }
    return new URL(e);
  } catch {
    return 2;
  }
}
var yd = /[\t\n\r]/g;
function bd(e) {
  return e.replace(yd, ``);
}
function xd(e, t) {
  return ((t.lastIndex = 0), t.test(e.hostname));
}
function Sd(e, t) {
  return (
    (t.lastIndex = 0),
    t.test(e.protocol.endsWith(`:`) ? e.protocol.slice(0, -1) : e.protocol)
  );
}
var Cd = Y(`$ZodURL`, (e, t) => {
    (fd.init(e, t),
      (e._zod.check = (n) => {
        try {
          let r = n.value.trim(),
            i = _d(r, t);
          if (i === 1) {
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              note: `Invalid URL format`,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
            return;
          }
          if (i === 2) {
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
            return;
          }
          if (i === !0) {
            n.value = bd(r);
            return;
          }
          (t.hostname &&
            !xd(i, t.hostname) &&
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              note: `Invalid hostname`,
              pattern: t.hostname.source,
              input: n.value,
              inst: e,
              continue: !t.abort,
            }),
            t.protocol &&
              !Sd(i, t.protocol) &&
              n.issues.push({
                code: `invalid_format`,
                format: `url`,
                note: `Invalid protocol`,
                pattern: t.protocol.source,
                input: n.value,
                inst: e,
                continue: !t.abort,
              }),
            (n.value = t.normalize ? i.href : bd(r)));
          return;
        } catch {
          n.issues.push({
            code: `invalid_format`,
            format: `url`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  }),
  wd = Y(`$ZodEmoji`, (e, t) => {
    ((t.pattern ??= Au()), fd.init(e, t));
  }),
  Td = Y(`$ZodNanoID`, (e, t) => {
    if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
      throw Error(`Invalid nanoid length: ${t.length}`);
    ((t.pattern ??= t.length === void 0 ? Cu : wu(t.length)), fd.init(e, t));
  }),
  Ed = Y(`$ZodCUID`, (e, t) => {
    ((t.pattern ??= vu), fd.init(e, t));
  }),
  Dd = Y(`$ZodCUID2`, (e, t) => {
    ((t.pattern ??= yu), fd.init(e, t));
  }),
  Od = Y(`$ZodULID`, (e, t) => {
    ((t.pattern ??= bu), fd.init(e, t));
  }),
  kd = Y(`$ZodXID`, (e, t) => {
    ((t.pattern ??= xu), fd.init(e, t));
  }),
  Ad = Y(`$ZodKSUID`, (e, t) => {
    ((t.pattern ??= Su), fd.init(e, t));
  }),
  jd = Y(`$ZodISODateTime`, (e, t) => {
    ((t.pattern ??= Wu(t)), fd.init(e, t));
  }),
  Md = Y(`$ZodISODate`, (e, t) => {
    ((t.pattern ??= Vu), fd.init(e, t));
  }),
  Nd = Y(`$ZodISOTime`, (e, t) => {
    ((t.pattern ??= Uu(t)), fd.init(e, t));
  }),
  Pd = Y(`$ZodISODuration`, (e, t) => {
    ((t.pattern ??= Tu), fd.init(e, t));
  }),
  Fd = Y(`$ZodIPv4`, (e, t) => {
    ((t.pattern ??= ju), fd.init(e, t));
  }),
  Id = /^[0-9a-fA-F:.]+$/;
function Ld(e) {
  return Id.test(e) ? gd(`http://[${e}]`) : !1;
}
var Rd = Y(`$ZodIPv6`, (e, t) => {
    ((t.pattern ??= Mu),
      fd.init(e, t),
      (e._zod.check = (n) => {
        Ld(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `ipv6`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  zd = Y(`$ZodCIDRv4`, (e, t) => {
    ((t.pattern ??= Nu), fd.init(e, t));
  });
function Bd(e) {
  let t = e.split(`/`);
  if (t.length !== 2) return !1;
  let [n, r] = t;
  if (!r) return !1;
  let i = Number(r);
  return `${i}` !== r || i < 0 || i > 128 ? !1 : Ld(n);
}
var Vd = Y(`$ZodCIDRv6`, (e, t) => {
  ((t.pattern ??= Pu),
    fd.init(e, t),
    (e._zod.check = (n) => {
      Bd(n.value) ||
        n.issues.push({
          code: `invalid_format`,
          format: `cidrv6`,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
    }));
});
function Hd(e) {
  if (e === ``) return !0;
  if (/\s/.test(e) || e.length % 4 != 0) return !1;
  try {
    return (atob(e), !0);
  } catch {
    return !1;
  }
}
var Ud = /^[0-9a-zA-Z+/]*={0,2}$/,
  Wd = Y(`$ZodBase64`, (e, t) => {
    ((t.pattern ??= Ud),
      fd.init(e, t),
      (e._zod.check = (n) => {
        Hd(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `base64`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Gd = /^[A-Za-z0-9_-]*$/;
function Kd(e) {
  if (!Gd.test(e)) return !1;
  let t = e.replace(/[-_]/g, (e) => (e === `-` ? `+` : `/`));
  return Hd(t.padEnd(Math.ceil(t.length / 4) * 4, `=`));
}
var qd = Y(`$ZodBase64URL`, (e, t) => {
    ((t.pattern ??= Gd),
      fd.init(e, t),
      (e._zod.check = (n) => {
        Kd(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `base64url`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Jd = Y(`$ZodE164`, (e, t) => {
    ((t.pattern ??= Ru), fd.init(e, t));
  });
function Yd(e, t = null) {
  try {
    let n = e.split(`.`);
    if (n.length !== 3) return !1;
    let [r] = n;
    if (!r) return !1;
    let i = JSON.parse(atob(r));
    return !(
      (`typ` in i && i?.typ !== `JWT`) ||
      !i.alg ||
      (t && (!(`alg` in i) || i.alg !== t))
    );
  } catch {
    return !1;
  }
}
var Xd = Y(`$ZodJWT`, (e, t) => {
    (fd.init(e, t),
      (e._zod.check = (n) => {
        Yd(n.value, t.alg) ||
          n.issues.push({
            code: `invalid_format`,
            format: `jwt`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Zd = Y(`$ZodUnknown`, (e, t) => {
    (sd.init(e, t), (e._zod.parse = (e) => e));
  }),
  Qd = Y(`$ZodNever`, (e, t) => {
    (sd.init(e, t),
      (e._zod.parse = (t, n) => (
        t.issues.push({
          expected: `never`,
          code: `invalid_type`,
          input: t.value,
          inst: e,
        }),
        t
      )));
  });
function $d(e, t) {
  let n = hl(e._zod.def.checks);
  if (!n.length) return;
  let r = Math.min(...n.map((e) => e[0])),
    i = e._zod.parse;
  e._zod.parse = (n, a) => {
    let o = t(n.value);
    if (o > r && !a?.skipChecks && a?.direction !== `backward`) {
      for (let [t, r] of hl(e._zod.def.checks))
        if (o > t && r._zod.def.when(n)) {
          let t = n.issues.length;
          return (
            r._zod.check(n),
            (n.issues[t].continue = !1),
            gl(n.issues, t, e),
            n
          );
        }
    }
    return i(n, a);
  };
}
var ef = (e) => (Array.isArray(e) ? e.length : -1);
function tf(e, t, n) {
  (e.issues.length && t.issues.push(...pl(n, e.issues)),
    (t.value[n] = e.value));
}
var nf = Y(`$ZodArray`, (e, t) => {
  sd.init(e, t);
  let n = Hl.memoizer;
  (n?.attach(e),
    (e._zod.parse = (r, i) => {
      let a = r.value;
      if (!Array.isArray(a))
        return (
          r.issues.push({
            expected: `array`,
            code: `invalid_type`,
            input: a,
            inst: e,
          }),
          r
        );
      r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
      let o = [],
        s = i?.abortEarly;
      for (let e = 0; e < a.length; e++) {
        let n = a[e],
          c = t.element._zod.run({ value: n, issues: [] }, i);
        if (c instanceof Promise) o.push(c.then((t) => tf(t, r, e)));
        else if ((tf(c, r, e), s && c.issues.length !== 0 && dl(c))) break;
      }
      return o.length ? Promise.all(o).then(() => r) : r;
    }),
    $d(e, ef));
});
function rf(e, t, n, r, i, a) {
  let o = n in r,
    s = a === `optional`;
  if (o || !s || i !== `optional`) {
    if (e.issues.length) {
      if (i !== void 0 && s && !o) return;
      t.issues.push(...pl(n, e.issues));
    }
    !o && i === void 0
      ? e.issues.length ||
        t.issues.push({
          code: `invalid_type`,
          expected: `nonoptional`,
          input: void 0,
          path: [n],
        })
      : e.value === void 0
        ? (o || (i === `defaulted` && !s)) && (t.value[n] = void 0)
        : (t.value[n] = e.value);
  }
}
var af = [];
function of(e) {
  let t = Object.keys(e.shape),
    n = Object.getOwnPropertySymbols(e.shape),
    r = n.length ? n : af,
    i = r.length ? [...t, ...r] : t;
  for (let t of i)
    if (!e.shape?.[t]?._zod?.traits?.has(`$ZodType`))
      throw Error(
        `Invalid element at key "${String(t)}": expected a Zod schema`,
      );
  let a = $c(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: r,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(a),
  };
}
function sf(e, t, n, r, i, a, o) {
  let s = [],
    c = i.keySet,
    l = i.catchall._zod,
    u = l.def.type,
    d = l.optin,
    f = l.optout,
    p = 0;
  for (let i in t) {
    if (o && n.issues.length !== p) {
      if (dl(n, p)) break;
      p = n.issues.length;
    }
    if (c.has(i)) continue;
    if (i === `__proto__`) {
      u === `never` && s.push(i);
      continue;
    }
    if (u === `never`) {
      s.push(i);
      continue;
    }
    let a = l.run({ value: t[i], issues: [] }, r);
    a instanceof Promise
      ? e.push(a.then((e) => rf(e, n, i, t, d, f)))
      : rf(a, n, i, t, d, f);
  }
  return (
    s.length &&
      n.issues.push({
        code: `unrecognized_keys`,
        keys: s,
        input: t,
        inst: a,
        continue: !0,
      }),
    e.length ? Promise.all(e).then(() => n) : n
  );
}
var cf = Y(`$ZodObject`, (e, t) => {
    sd.init(e, t);
    let n = Object.getOwnPropertyDescriptor(t, `shape`),
      r = n?.get ? n.get.raw : (t.shape ?? {});
    if (r) {
      let e = () => {
        let n = { ...r };
        return (
          Object.defineProperty(t, "shape", { value: n }),
          (e.raw = n),
          n
        );
      };
      ((e.raw = r), Object.defineProperty(t, "shape", { get: e }));
    }
    let i = jc(() => of(t));
    Ml(e, `propValues`, (e) => {
      let t = e.def.shape,
        n = {};
      for (let e in t) {
        let r = t[e]._zod;
        if (r.values) {
          Object.prototype.hasOwnProperty.call(n, e) || Pc(n, e, new Set());
          for (let t of r.values) n[e].add(t);
          r.optin !== void 0 && n[e].add(void 0);
        }
      }
      return n;
    });
    let a = Gc,
      o = t.catchall,
      s,
      c = Hl.memoizer;
    (c?.attach(e),
      (e._zod.parse = (t, n) => {
        s ??= i.value;
        let r = t.value;
        if (!a(r))
          return (
            t.issues.push({
              expected: `object`,
              code: `invalid_type`,
              input: r,
              inst: e,
            }),
            t
          );
        t.value = c ? c.alloc(e, t, {}, n) : {};
        let l = [],
          u = s.shape,
          d = n?.abortEarly,
          f = t.issues.length;
        for (let e of s.allKeys) {
          if (d && t.issues.length !== f) {
            if (dl(t, f)) break;
            f = t.issues.length;
          }
          if (e === `__proto__`) continue;
          let i = u[e],
            a = i._zod.optin,
            o = i._zod.optout,
            s = i._zod.run({ value: r[e], issues: [] }, n);
          s instanceof Promise
            ? l.push(s.then((n) => rf(n, t, e, r, a, o)))
            : rf(s, t, e, r, a, o);
        }
        return o
          ? sf(l, r, t, n, i.value, e, d === !0)
          : l.length
            ? Promise.all(l).then(() => t)
            : t;
      }));
  }),
  lf = Y(`$ZodObjectJIT`, (e, t) => {
    cf.init(e, t);
    let n = e._zod.parse,
      r = jc(() => of(t)),
      i = Hl.memoizer,
      a = (t) => {
        let n = r.value,
          a = n.symbolKeys,
          o = new ad([`payload`, `ctx`], {
            shape: t,
            inst: e,
            memo: i,
            syms: a,
          }),
          s = (e) =>
            `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,
          c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
        o.write(`const input = payload.value;`);
        let l = Object.create(null),
          u = 0;
        for (let e of n.allKeys) l[e] = `key_${u++}`;
        o.write(
          i
            ? `const newResult = memo.alloc(inst, payload, {}, ctx);`
            : `const newResult = {};`,
        );
        for (let e of n.allKeys) {
          if (e === `__proto__`) continue;
          let n = l[e],
            r = typeof e == `symbol` ? `syms[${a.indexOf(e)}]` : Hc(e),
            i = `${r} in input`,
            u = t[e],
            d = u?._zod?.optin,
            f = d !== void 0,
            p = u?._zod?.optout === `optional`;
          if ((o.write(`const ${n} = ${s(r)};`), f && p)) {
            let e =
              d === `optional`
                ? `${n}_present`
                : `${n}.value !== undefined || ${n}_present`;
            o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
          } else
            f
              ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `),
                d === `defaulted`
                  ? o.write(`newResult[${r}] = ${n}.value;`)
                  : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `))
              : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
        }
        return (
          o.write(`payload.value = newResult;`),
          o.write(`return payload;`),
          o.compile()
        );
      },
      o,
      s = Gc,
      c = !Hl.jitless,
      l = c && Kc.value,
      u = t.catchall,
      d;
    e._zod.parse = (i, f) => {
      d ??= r.value;
      let p = i.value;
      return s(p)
        ? c && l && f?.async === !1 && f.jitless !== !0
          ? ((o ||= a(t.shape)),
            (i = o(i, f)),
            u ? sf([], p, i, f, d, e, f?.abortEarly === !0) : i)
          : n(i, f)
        : (i.issues.push({
            expected: `object`,
            code: `invalid_type`,
            input: p,
            inst: e,
          }),
          i);
    };
  });
function uf(e, t, n, r) {
  for (let n of e) if (n.issues.length === 0) return ((t.value = n.value), t);
  let i = e.filter((e) => !dl(e));
  return i.length === 1
    ? ((t.value = i[0].value), i[0])
    : (t.issues.push({
        code: `invalid_union`,
        input: t.value,
        inst: n,
        errors: e.map((e) => e.issues.map((e) => _l(e, r, Ul()))),
      }),
      t);
}
var df = Y(`$ZodUnion`, (e, t) => {
    (sd.init(e, t),
      Ml(e, `optin`, (e) =>
        e.def.options.some((e) => e._zod.optin === `defaulted`)
          ? `defaulted`
          : e.def.options.some((e) => e._zod.optin !== void 0)
            ? `optional`
            : void 0,
      ),
      Ml(e, `optout`, (e) =>
        e.def.options.some((e) => e._zod.optout === `optional`)
          ? `optional`
          : void 0,
      ),
      Ml(e, `values`, (e) => {
        if (e.def.options.every((e) => e._zod.values))
          return new Set(
            e.def.options.flatMap((e) => Array.from(e._zod.values)),
          );
      }),
      Ml(e, `pattern`, (e) => {
        if (e.def.options.every((e) => e._zod.pattern)) {
          let t = e.def.options.map((e) => e._zod.pattern);
          return RegExp(`^(${t.map((e) => Nc(e.source)).join(`|`)})$`);
        }
      }));
    let n = t.options.length === 1 ? t.options[0]._zod.run : null;
    e._zod.parse = (r, i) => {
      if (n) return n(r, i);
      let a = !1,
        o = [];
      for (let e of t.options) {
        let t = e._zod.run({ value: r.value, issues: [] }, i);
        if (t instanceof Promise) (o.push(t), (a = !0));
        else {
          if (t.issues.length === 0) return t;
          o.push(t);
        }
      }
      return a ? Promise.all(o).then((t) => uf(t, r, e, i)) : uf(o, r, e, i);
    };
  }),
  ff = Y(`$ZodIntersection`, (e, t) => {
    (sd.init(e, t),
      (e._zod.parse = (e, n) => {
        let r = e.value,
          i = t.left._zod.run({ value: r, issues: [] }, n),
          a = t.right._zod.run({ value: r, issues: [] }, n);
        return i instanceof Promise || a instanceof Promise
          ? Promise.all([i, a]).then(([t, n]) => mf(e, t, n))
          : mf(e, i, a);
      }));
  });
function pf(e, t) {
  if (e === t || (e instanceof Date && t instanceof Date && +e == +t))
    return { valid: !0, data: e };
  if (qc(e) && qc(t)) {
    let n = Object.keys(t),
      r = Object.keys(e).filter((e) => n.indexOf(e) !== -1),
      i = { ...e, ...t };
    Object.prototype.hasOwnProperty.call(i, `__proto__`) && delete i.__proto__;
    for (let n of r) {
      if (n === `__proto__`) continue;
      let r = pf(e[n], t[n]);
      if (!r.valid)
        return { valid: !1, mergeErrorPath: [n, ...r.mergeErrorPath] };
      i[n] = r.data;
    }
    return { valid: !0, data: i };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return { valid: !1, mergeErrorPath: [] };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r],
        a = t[r],
        o = pf(i, a);
      if (!o.valid)
        return { valid: !1, mergeErrorPath: [r, ...o.mergeErrorPath] };
      n.push(o.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function mf(e, t, n) {
  let r = new Map(),
    i,
    a = new Map(),
    o = (e, t) => {
      let n;
      if (e.code === `unrecognized_keys` && !e.path?.length)
        ((i ??= e), (n = e.keys));
      else if (
        e.code === `invalid_key` &&
        e.origin === `record` &&
        e.path?.length === 1
      ) {
        let t = String(e.path[0]);
        (a.has(t) || a.set(t, e), (n = [t]));
      } else return !1;
      for (let e of n) (r.has(e) || r.set(e, {}), (r.get(e)[t] = !0));
      return !0;
    };
  for (let n of t.issues) o(n, `l`) || e.issues.push(n);
  for (let t of n.issues) o(t, `r`) || e.issues.push(t);
  let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
  if (s.length) {
    let t = i ? s.filter((e) => i.keys.includes(e)) : [];
    t.length && e.issues.push({ ...i, keys: t });
    for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
  }
  let c = pf(t.value, n.value);
  if (!c.valid) {
    if (dl(e)) return e;
    throw Error(
      `Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`,
    );
  }
  return ((e.value = c.data), e);
}
var hf = Y(`$ZodEnum`, (e, t) => {
    sd.init(e, t);
    let n = Dc(t.entries),
      r = new Set(n);
    ((e._zod.values = r),
      Ml(e, `pattern`, (e) => {
        let t = Dc(e.def.entries).filter((e) => Yc.has(typeof e));
        return RegExp(
          t.length
            ? `^(${t.map((e) => Xc(e.toString())).join(`|`)})$`
            : `^[^\\s\\S]$`,
        );
      }),
      (e._zod.parse = (t, i) => {
        let a = t.value;
        return (
          r.has(a) ||
            t.issues.push({
              code: `invalid_value`,
              values: n,
              input: a,
              inst: e,
            }),
          t
        );
      }));
  }),
  gf = Y(`$ZodTransform`, (e, t) => {
    (sd.init(e, t),
      (e._zod.optin = `optional`),
      Hl.memoizer?.guard(e),
      (e._zod.parse = (n, r) => {
        if (r.direction === `backward`) throw new Vl(e.constructor.name);
        let i = t.transform(n.value, n);
        if (r.async)
          return (i instanceof Promise ? i : Promise.resolve(i)).then(
            (e) => ((n.value = e), n),
          );
        if (i instanceof Promise) throw new Bl();
        return ((n.value = i), n);
      }));
  });
function _f(e, t) {
  return ((e.value = t.issues.length ? void 0 : t.value), e);
}
var vf = Y(`$ZodOptional`, (e, t) => {
    (sd.init(e, t),
      Ml(e, `optin`, (e) =>
        e.def.innerType._zod.optin === `defaulted` ? `defaulted` : `optional`,
      ),
      (e._zod.optout = `optional`),
      Ml(e, `values`, (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t, void 0]) : void 0;
      }),
      Ml(e, `pattern`, (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${Nc(t.source)})?$`) : void 0;
      }),
      (e._zod.parse = (e, n) => {
        if (e.value === void 0) {
          if (t.innerType._zod.optin !== `defaulted`) return e;
          let r = t.innerType._zod.run({ value: e.value, issues: [] }, n);
          return r instanceof Promise ? r.then((t) => _f(e, t)) : _f(e, r);
        }
        return t.innerType._zod.run(e, n);
      }));
  }),
  yf = Y(`$ZodExactOptional`, (e, t) => {
    (vf.init(e, t),
      Ml(e, `values`, (e) => e.def.innerType._zod.values),
      Ml(e, `pattern`, (e) => e.def.innerType._zod.pattern),
      (e._zod.parse = (e, n) => t.innerType._zod.run(e, n)));
  }),
  bf = Y(`$ZodNullable`, (e, t) => {
    (sd.init(e, t),
      Ml(e, `optin`, (e) => e.def.innerType._zod.optin),
      Ml(e, `optout`, (e) => e.def.innerType._zod.optout),
      Ml(e, `pattern`, (e) => {
        let t = e.def.innerType._zod.pattern;
        return t ? RegExp(`^(${Nc(t.source)}|null)$`) : void 0;
      }),
      Ml(e, `values`, (e) =>
        e.def.innerType._zod.values
          ? new Set([...e.def.innerType._zod.values, null])
          : void 0,
      ),
      (e._zod.parse = (e, n) =>
        e.value === null ? e : t.innerType._zod.run(e, n)));
  }),
  xf = Y(`$ZodDefault`, (e, t) => {
    (sd.init(e, t),
      (e._zod.optin = `defaulted`),
      Ml(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        if (e.value === void 0) return ((e.value = t.defaultValue), e);
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then((e) => Sf(e, t)) : Sf(r, t);
      }));
  });
function Sf(e, t) {
  return (e.value === void 0 && (e.value = t.defaultValue), e);
}
var Cf = Y(`$ZodPrefault`, (e, t) => {
    (sd.init(e, t),
      (e._zod.optin = `defaulted`),
      Ml(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => (
        n.direction === `backward` ||
          (e.value === void 0 && (e.value = t.defaultValue)),
        t.innerType._zod.run(e, n)
      )));
  }),
  wf = Y(`$ZodNonOptional`, (e, t) => {
    (sd.init(e, t),
      Ml(e, `values`, (e) => {
        let t = e.def.innerType._zod.values;
        return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
      }),
      (e._zod.parse = (n, r) => {
        let i = t.innerType._zod.run(n, r);
        return i instanceof Promise ? i.then((t) => Tf(t, e)) : Tf(i, e);
      }));
  });
function Tf(e, t) {
  return (
    !e.issues.length &&
      e.value === void 0 &&
      e.issues.push({
        code: `invalid_type`,
        expected: `nonoptional`,
        input: e.value,
        inst: t,
      }),
    e
  );
}
function Ef(e, t, n, r) {
  return t.issues.length
    ? ((e.value = n.catchValue({
        ...t,
        value: e.value,
        error: { issues: t.issues.map((e) => _l(e, r, Ul())) },
        input: e.value,
      })),
      e)
    : ((e.value = t.value), t.memo && (e.memo = !0), e);
}
var Df = Y(`$ZodCatch`, (e, t) => {
    (sd.init(e, t),
      Ml(e, `optin`, (e) =>
        e.def.innerType._zod.optin === `defaulted` ? `defaulted` : `optional`,
      ),
      Ml(e, `optout`, (e) => e.def.innerType._zod.optout),
      Ml(e, `values`, (e) => e.def.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        let r = t.innerType._zod.run({ value: e.value, issues: [] }, n);
        return r instanceof Promise
          ? r.then((r) => Ef(e, r, t, n))
          : Ef(e, r, t, n);
      }));
  }),
  Of = Y(`$ZodPipe`, (e, t) => {
    (sd.init(e, t),
      Ml(e, `values`, (e) => e.def.in._zod.values),
      Ml(e, `optin`, (e) => e.def.in._zod.optin),
      Ml(e, `optout`, (e) => e.def.out._zod.optout),
      Ml(e, `propValues`, (e) => e.def.in._zod.propValues),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) {
          let r = t.out._zod.run(e, n);
          return r instanceof Promise
            ? r.then((e) => kf(e, t.in, n))
            : kf(r, t.in, n);
        }
        let r = t.in._zod.run(e, n);
        return r instanceof Promise
          ? r.then((e) => kf(e, t.out, n))
          : kf(r, t.out, n);
      }));
  });
function kf(e, t, n) {
  return e.issues.some((e) => e.code !== `unrecognized_keys`)
    ? ((e.aborted = !0), e)
    : t._zod.run({ value: e.value, issues: e.issues }, n);
}
var Af = Y(`$ZodReadonly`, (e, t) => {
  (sd.init(e, t),
    Ml(e, `propValues`, (e) => e.def.innerType._zod.propValues),
    Ml(e, `values`, (e) => e.def.innerType._zod.values),
    Ml(e, `optin`, (e) => e.def.innerType?._zod?.optin),
    Ml(e, `optout`, (e) => e.def.innerType?._zod?.optout),
    (e._zod.parse = (e, n) => {
      if (n.direction === `backward`) return t.innerType._zod.run(e, n);
      let r = t.innerType._zod.run(e, n);
      return r instanceof Promise ? r.then(jf) : jf(r);
    }));
});
function jf(e) {
  return (e.memo || (e.value = Object.freeze(e.value)), e);
}
var Mf = Y(`$ZodCustom`, (e, t) => {
  (Ju.init(e, t),
    sd.init(e, t),
    (e._zod.parse = (e, t) => e),
    (e._zod.check = (n) => {
      let r = n.value,
        i = t.fn(r);
      if (i instanceof Promise) return i.then((t) => Nf(t, n, r, e));
      Nf(i, n, r, e);
    }));
});
function Nf(e, t, n, r) {
  if (!e) {
    let e = {
      code: `custom`,
      input: n,
      inst: r,
      path: [...(r._zod.def.path ?? [])],
      continue: !r._zod.def.abort,
    };
    (r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(Sl(e)));
  }
}
var Pf = class extends Error {
    constructor() {
      (super(`Cannot parse a reference cycle that closes through a transform`),
        (this.name = `ZodCyclicError`));
    }
  },
  Ff = `~memo`,
  If = [];
function Lf(e) {
  return typeof e == `object` && !!e;
}
function Rf(e) {
  return e.map((e) => (e.path ? { ...e, path: e.path.slice() } : { ...e }));
}
var zf = new WeakMap(),
  Bf = 0,
  Vf = 1,
  Q = 2;
function Hf(e, t, n) {
  let r = zf.get(e);
  if (r !== void 0) return r ? Q : Bf;
  if (t.has(e)) return Q;
  t.add(e);
  let i = Bf,
    a = (e) => {
      if (i !== Q && e?._zod) {
        let r = Hf(e, t, n);
        r > i && (i = r);
      }
    },
    o = (e, r) => {
      let i = Bf;
      for (let a of Reflect.ownKeys(e)) {
        let o = Object.getOwnPropertyDescriptor(e, a);
        if (r && !o.enumerable) continue;
        let s = o.get ? Vf : o.value?._zod ? Hf(o.value, t, n) : Bf;
        s > i && (i = s);
      }
      return i;
    },
    s = (e) => {
      e > i && (i = e);
    },
    c = e._zod.def;
  switch (c.type) {
    case `object`: {
      let e = Fc(c);
      (s(e ? o(e, !0) : Vf), a(c.catchall));
      break;
    }
    case `array`:
      a(c.element);
      break;
    case `tuple`:
      for (let e of c.items) a(e);
      a(c.rest);
      break;
    case `record`:
    case `map`:
      (a(c.keyType), a(c.valueType));
      break;
    case `set`:
      a(c.valueType);
      break;
    case `union`:
      for (let e of c.options) a(e);
      break;
    case `intersection`:
      (a(c.left), a(c.right));
      break;
    case `optional`:
    case `nullable`:
    case `default`:
    case `prefault`:
    case `catch`:
    case `readonly`:
    case `nonoptional`:
    case `promise`:
    case `success`:
      a(c.innerType);
      break;
    case `pipe`:
      (a(c.in), a(c.out));
      break;
    case `function`:
      (a(c.input), a(c.output));
      break;
    case `lazy`: {
      let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
      s(r ? Hf(r, t, !1) : Vf);
      break;
    }
    case `template_literal`:
    case `string`:
    case `number`:
    case `int`:
    case `boolean`:
    case `bigint`:
    case `symbol`:
    case `undefined`:
    case `null`:
    case `void`:
    case `never`:
    case `any`:
    case `unknown`:
    case `date`:
    case `nan`:
    case `enum`:
    case `literal`:
    case `file`:
    case `transform`:
    case `custom`:
      break;
    default:
      for (let e in c) {
        let t = Object.getOwnPropertyDescriptor(c, e);
        if (!t || t.get) continue;
        let n = t.value;
        if (n && typeof n == `object`) {
          if (n._zod) a(n);
          else if (Array.isArray(n)) for (let e of n) a(e);
        }
      }
  }
  return (t.delete(e), Uf(e, i));
}
function Uf(e, t) {
  return (t !== Vf && zf.set(e, t === Q), t);
}
function Wf(e, t) {
  let n = e.buckets.get(t);
  return (n || ((n = new WeakMap()), e.buckets.set(t, n)), n);
}
var Gf,
  Kf = [],
  qf = {
    alloc(e, t, n) {
      let r = Gf;
      if (!r) return n;
      Gf = void 0;
      let i = { value: n, issues: null };
      return (r.set(t.value, i), Kf.push(i), n);
    },
    guard(e) {
      var t;
      ((t = e._zod).deferred ?? (t.deferred = []),
        e._zod.deferred.push(() => {
          let t = e._zod.parse,
            n = (e, n) => {
              if (n.direction !== `backward` && Yf(n, e.value)) throw new Pf();
              return t(e, n);
            };
          ((e._zod.parse = n), e._zod.run === t && (e._zod.run = n));
        }));
    },
    attach(e) {
      var t;
      let n,
        r = !1,
        i,
        a;
      ((t = e._zod).deferred ?? (t.deferred = []),
        e._zod.deferred.push(() => {
          let t = e._zod.parse,
            o = (s, c) => {
              if (n === void 0) {
                let i = Hf(e, new Set(), !1);
                if (i === Bf)
                  return (
                    (e._zod.parse = t),
                    e._zod.run === o && (e._zod.run = t),
                    t(s, c)
                  );
                i === Q || r ? (n = !0) : (r = !0);
              }
              let l = s.value;
              if (!Lf(l)) return t(s, c);
              let u = c[Ff];
              u ||
                ((u = { buckets: new WeakMap(), backEdges: void 0 }),
                (c[Ff] = u));
              let d;
              i === c ? (d = a) : ((d = Wf(u, e)), (i = c), (a = d));
              let f = d.get(l);
              if (f)
                return (
                  (s.value = f.value),
                  f.issues
                    ? f.issues.length && s.issues.push(...Rf(f.issues))
                    : ((s.memo = !0),
                      u.backEdges ?? (u.backEdges = new WeakSet()),
                      u.backEdges.add(f.value)),
                  s
                );
              Gf = d;
              let p = Kf.length,
                m = t(s, c);
              Gf = void 0;
              let h = Kf.length > p ? Kf.pop() : void 0;
              return m instanceof Promise
                ? m.then(
                    (e) => (
                      h && (h.issues = e.issues.length ? Rf(e.issues) : If),
                      e
                    ),
                  )
                : (h && (h.issues = m.issues.length ? Rf(m.issues) : If), m);
            };
          ((e._zod.parse = o), e._zod.run === t && (e._zod.run = o));
        }));
    },
  };
function Jf() {
  return qf;
}
function Yf(e, t) {
  let n = e[Ff]?.backEdges;
  return n !== void 0 && Lf(t) && n.has(t);
}
var Xf = () => {
  let e = {
    string: { unit: `characters`, verb: `to have` },
    file: { unit: `bytes`, verb: `to have` },
    array: { unit: `items`, verb: `to have` },
    set: { unit: `items`, verb: `to have` },
    map: { unit: `entries`, verb: `to have` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `input`,
      email: `email address`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO datetime`,
      date: `ISO date`,
      time: `ISO time`,
      duration: `ISO duration`,
      ipv4: `IPv4 address`,
      ipv6: `IPv6 address`,
      mac: `MAC address`,
      cidrv4: `IPv4 range`,
      cidrv6: `IPv6 range`,
      base64: `base64-encoded string`,
      base64url: `base64url-encoded string`,
      json_string: `JSON string`,
      e164: `E.164 number`,
      currency_code: `currency code`,
      credit_card: `credit card number`,
      iban: `IBAN`,
      jwt: `JWT`,
      template_literal: `input`,
    },
    r = { nan: `NaN` };
  function i(e, t) {
    return e === `number` && typeof t == `number` && !Number.isFinite(t)
      ? String(t)
      : (r[e] ?? e);
  }
  return (e) => {
    switch (e.code) {
      case `invalid_type`:
        return `Invalid input: expected ${i(e.expected)}, received ${i(xl(e.input), e.input)}`;
      case `invalid_value`:
        return e.values.length === 1
          ? `Invalid input: expected ${Qc(e.values[0])}`
          : `Invalid option: expected one of ${Oc(e.values, `|`)}`;
      case `too_big`: {
        let n = e.exact ? `exactly ` : e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Too big: expected ${e.origin ?? `value`} to have ${n}${e.maximum.toString()} ${r.unit ?? `elements`}`
          : `Too big: expected ${e.origin ?? `value`} to be ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.exact ? `exactly ` : e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}`
          : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Invalid string: must start with "${t.prefix}"`
          : t.format === `ends_with`
            ? `Invalid string: must end with "${t.suffix}"`
            : t.format === `includes`
              ? `Invalid string: must include "${t.includes}"`
              : t.format === `regex`
                ? `Invalid string: must match pattern ${t.pattern}`
                : `Invalid ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Invalid number: must be a multiple of ${e.divisor}`;
      case `unrecognized_keys`:
        return `Unrecognized key${e.keys.length > 1 ? `s` : ``}: ${Oc(e.keys, `, `)}`;
      case `invalid_key`:
        return `Invalid key in ${e.origin}`;
      case `invalid_union`:
        return e.options && Array.isArray(e.options) && e.options.length > 0
          ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(` | `)}`
          : e.inclusive === !1
            ? `Invalid input: more than one option matched`
            : `Invalid input`;
      case `invalid_element`:
        return `Invalid value in ${e.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function Zf() {
  return { localeError: Xf() };
}
var Qf,
  $f = class {
    constructor() {
      ((this._map = new WeakMap()), (this._idmap = new Map()));
    }
    add(e, ...t) {
      let n = t[0];
      return (
        this._map.set(e, n),
        n && typeof n == `object` && `id` in n && this._idmap.set(n.id, e),
        this
      );
    }
    clear() {
      return ((this._map = new WeakMap()), (this._idmap = new Map()), this);
    }
    remove(e) {
      let t = this._map.get(e);
      return (
        t && typeof t == `object` && `id` in t && this._idmap.delete(t.id),
        this._map.delete(e),
        this
      );
    }
    get(e) {
      let t = e._zod.parent;
      if (t) {
        let n = { ...(this.get(t) ?? {}) };
        delete n.id;
        let r = { ...n, ...this._map.get(e) };
        return Object.keys(r).length ? r : void 0;
      }
      return this._map.get(e);
    }
    has(e) {
      return this._map.has(e);
    }
  };
function ep() {
  return new $f();
}
(Qf = globalThis).__zod_globalRegistry ?? (Qf.__zod_globalRegistry = ep());
var $ = globalThis.__zod_globalRegistry;
function tp(e) {
  return ((e.checks &&= [...e.checks]), e);
}
function np(e, t) {
  return new e(tp({ type: `string`, ...J(t) }));
}
function rp(e, t) {
  return new e({
    type: `string`,
    format: `email`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function ip(e, t) {
  return new e({
    type: `string`,
    format: `guid`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function ap(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function op(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v4`,
    ...J(t),
  });
}
function sp(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v6`,
    ...J(t),
  });
}
function cp(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v7`,
    ...J(t),
  });
}
function lp(e, t) {
  return new e({
    type: `string`,
    format: `url`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function up(e, t) {
  return new e({
    type: `string`,
    format: `emoji`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function dp(e, t) {
  return new e({
    type: `string`,
    format: `nanoid`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function fp(e, t) {
  return new e({
    type: `string`,
    format: `cuid`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function pp(e, t) {
  return new e({
    type: `string`,
    format: `cuid2`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function mp(e, t) {
  return new e({
    type: `string`,
    format: `ulid`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function hp(e, t) {
  return new e({
    type: `string`,
    format: `xid`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function gp(e, t) {
  return new e({
    type: `string`,
    format: `ksuid`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function _p(e, t) {
  return new e({
    type: `string`,
    format: `ipv4`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function vp(e, t) {
  return new e({
    type: `string`,
    format: `ipv6`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function yp(e, t) {
  return new e({
    type: `string`,
    format: `cidrv4`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function bp(e, t) {
  return new e({
    type: `string`,
    format: `cidrv6`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function xp(e, t) {
  return new e({
    type: `string`,
    format: `base64`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function Sp(e, t) {
  return new e({
    type: `string`,
    format: `base64url`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function Cp(e, t) {
  return new e({
    type: `string`,
    format: `e164`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function wp(e, t) {
  return new e({
    type: `string`,
    format: `jwt`,
    check: `string_format`,
    abort: !1,
    ...J(t),
  });
}
function Tp(e, t) {
  return new e({
    type: `string`,
    format: `datetime`,
    check: `string_format`,
    offset: !1,
    local: !1,
    precision: null,
    ...J(t),
  });
}
function Ep(e, t) {
  return new e({
    type: `string`,
    format: `date`,
    check: `string_format`,
    ...J(t),
  });
}
function Dp(e, t) {
  return new e({
    type: `string`,
    format: `time`,
    check: `string_format`,
    precision: null,
    ...J(t),
  });
}
function Op(e, t) {
  return new e({
    type: `string`,
    format: `duration`,
    check: `string_format`,
    ...J(t),
  });
}
function kp(e) {
  return new e({ type: `unknown` });
}
function Ap(e, t) {
  return new e({ type: `never`, ...J(t) });
}
function jp(e, t) {
  return new Xu({ check: `max_length`, ...J(t), maximum: e });
}
function Mp(e, t) {
  return new Zu({ check: `min_length`, ...J(t), minimum: e });
}
function Np(e, t) {
  return new X({ check: `length_equals`, ...J(t), length: e });
}
function Pp(e, t) {
  return new Qu({
    check: `string_format`,
    format: `regex`,
    ...J(t),
    pattern: e,
  });
}
function Fp(e) {
  return new $u({ check: `string_format`, format: `lowercase`, ...J(e) });
}
function Ip(e) {
  return new ed({ check: `string_format`, format: `uppercase`, ...J(e) });
}
function Lp(e, t) {
  return new td({
    check: `string_format`,
    format: `includes`,
    ...J(t),
    includes: e,
  });
}
function Rp(e, t) {
  return new nd({
    check: `string_format`,
    format: `starts_with`,
    ...J(t),
    prefix: e,
  });
}
function zp(e, t) {
  return new rd({
    check: `string_format`,
    format: `ends_with`,
    ...J(t),
    suffix: e,
  });
}
function Bp(e) {
  return new id({ check: `overwrite`, tx: e });
}
function Vp(e) {
  return Bp((t) => t.normalize(e));
}
function Hp() {
  return Bp((e) => e.trim());
}
function Up() {
  return Bp((e) => e.toLowerCase());
}
function Wp() {
  return Bp((e) => e.toUpperCase());
}
function Gp() {
  return Bp((e) => Uc(e));
}
function Kp(e, t, n) {
  return new e({ type: `array`, element: t, ...J(n) });
}
function qp(e, t, n) {
  return new e({ type: `custom`, check: `custom`, fn: t, ...J(n) });
}
function Jp(e, t) {
  let n = Yp(
    (t) => (
      (t.addIssue = (e) => {
        if (typeof e == `string`) t.issues.push(Sl(e, t.value, n._zod.def));
        else {
          let r = e;
          (r.fatal && (r.continue = !1),
            (r.code ??= `custom`),
            `input` in r || (r.input = t.value),
            (r.inst ??= n),
            (r.continue ??= !n._zod.def.abort),
            t.issues.push(Sl(r)));
        }
      }),
      e(t.value, t)
    ),
    t,
  );
  return n;
}
function Yp(e, t) {
  let n = new Ju({ check: `custom`, ...J(t) });
  return ((n._zod.check = e), n);
}
function Xp(e, ...t) {
  for (let n of t)
    for (let t of Reflect.ownKeys(n))
      Object.prototype.propertyIsEnumerable.call(n, t) && Pc(e, t, n[t]);
  return e;
}
function Zp(e) {
  let t = e?.target ?? `draft-2020-12`;
  return (
    t === `draft-4` && (t = `draft-04`),
    t === `draft-7` && (t = `draft-07`),
    {
      processors: e.processors ?? {},
      metadataRegistry: e?.metadata ?? $,
      target: t,
      unrepresentable: e?.unrepresentable ?? `throw`,
      override: e?.override ?? (() => {}),
      io: e?.io ?? `output`,
      counter: 0,
      seen: new Map(),
      sharedDefsExtractedFor: void 0,
      sharedEmitDoneFor: void 0,
      cycles: e?.cycles ?? `ref`,
      reused: e?.reused ?? `inline`,
      intersections: [],
      deferred: [],
      external: e?.external ?? void 0,
    }
  );
}
function Qp(e, t, n, r, i) {
  let a =
    typeof t.unrepresentable == `function`
      ? t.unrepresentable({ zodSchema: e, path: r.path, message: i })
      : t.unrepresentable;
  if (a === `any`) return !1;
  if (a === void 0 || a === `throw`) throw Error(i);
  return (Object.assign(n, a), !0);
}
function $p(e, t, n = { path: [], schemaPath: [] }) {
  var r;
  let i = e._zod.def,
    a = t.seen.get(e);
  if (a)
    return (
      a.count++,
      n.schemaPath.includes(e) && (a.cycle = n.path),
      a.schema
    );
  let o = { schema: {}, count: 1, cycle: void 0, path: n.path };
  (t.seen.set(e, o),
    (t.sharedDefsExtractedFor = void 0),
    (t.sharedEmitDoneFor = void 0));
  let s = e._zod.toJSONSchema?.();
  if (s) o.schema = s;
  else {
    let r = { ...n, schemaPath: [...n.schemaPath, e], path: n.path };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
    else {
      let n = o.schema,
        a = t.processors[i.type];
      if (!a)
        throw Error(
          `[toJSONSchema]: Non-representable type encountered: ${i.type}`,
        );
      a(e, t, n, r);
    }
    let a = e._zod.parent;
    a && ((o.ref ||= a), $p(a, t, r), (t.seen.get(a).isParent = !0));
  }
  let c = t.metadataRegistry.get(e);
  return (
    c && Xp(o.schema, c),
    t.io === `input` &&
      lm(e) &&
      (delete o.schema.examples, delete o.schema.default),
    t.io === `input` &&
      `_prefault` in o.schema &&
      ((r = o.schema).default ?? (r.default = o.schema._prefault)),
    delete o.schema._prefault,
    t.seen.get(e).schema
  );
}
function em(e) {
  return e.replace(/~/g, `~0`).replace(/\//g, `~1`);
}
function tm(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  let r = new Map();
  for (let t of e.seen.entries()) {
    let n = e.metadataRegistry.get(t[0])?.id;
    if (n) {
      let e = r.get(n);
      if (e && e !== t[0])
        throw Error(
          `Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
        );
      r.set(n, t[0]);
    }
  }
  let i = (t) => {
      let r = e.target === `draft-2020-12` ? `$defs` : `definitions`;
      if (e.external) {
        let n = e.external.registry.get(t[0])?.id,
          i = e.external.uri ?? ((e) => e);
        if (n) return { ref: i(n) };
        let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
        return (
          (t[1].defId = a),
          { defId: a, ref: `${i(`__shared`)}#/${r}/${em(a)}` }
        );
      }
      let i = `#/${r}/`;
      if (t[1] === n && !t[1].schema.id) return { ref: `#` };
      let a = t[1].schema.id ?? `__schema${e.counter++}`;
      return { defId: a, ref: i + em(a) };
    },
    a = (e) => {
      if (e[1].schema.$ref) return;
      let t = e[1],
        { ref: n, defId: r } = i(e);
      ((t.def = { ...t.schema }), r && (t.defId = r));
      let a = t.schema;
      for (let e in a) delete a[e];
      a.$ref = n;
    };
  if (e.cycles === `throw`)
    for (let t of e.seen.entries()) {
      let e = t[1];
      if (e.cycle)
        throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (let n of e.seen.entries()) {
    let r = n[1];
    if (t === n[0]) a(n);
    else {
      if (e.external) {
        let r = e.external.registry.get(n[0])?.id;
        if (t !== n[0] && r) {
          a(n);
          continue;
        }
      }
      (e.metadataRegistry.get(n[0])?.id ||
        r.cycle ||
        (r.count > 1 && e.reused === `ref`)) &&
        a(n);
    }
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function nm(e) {
  let t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  let n = [];
  for (let e of t) {
    if (!e || typeof e != `object`) return;
    nm(e);
    let t = Object.keys(e);
    if (t.length !== 1 || t[0] !== `type`) return;
    let r = e.type;
    for (let e of Array.isArray(r) ? r : [r]) {
      if (typeof e != `string`) return;
      n.includes(e) || n.push(e);
    }
  }
  (delete e.anyOf, (e.type = n.length === 1 ? n[0] : n));
}
var rm = new Set([`type`, `properties`, `required`, `additionalProperties`]),
  im = [`oneOf`, `anyOf`];
function am(e) {
  let t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != `object` || !t
    ? null
    : Object.keys(t).length
      ? t
      : null;
}
function om(e) {
  let t = [];
  for (let n of e) {
    if (typeof n != `object` || n.type !== `object`) return null;
    for (let e in n) if (!rm.has(e)) return null;
    t.push(n);
  }
  let n = {},
    r = new Set();
  for (let e of t) {
    for (let r in e.properties) {
      if (Object.prototype.hasOwnProperty.call(n, r)) continue;
      let e = [];
      for (let n of t) {
        let t = n.properties?.[r] ?? am(n);
        t != null &&
          (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
      }
      Pc(n, r, e.length === 1 ? e[0] : (om(e) ?? { allOf: e }));
    }
    for (let t of e.required ?? []) r.add(t);
  }
  let i = { type: `object`, properties: n };
  if (
    (r.size && (i.required = [...r]),
    t.every((e) => e.additionalProperties === !1))
  )
    i.additionalProperties = !1;
  else {
    let e = [];
    for (let n of t) {
      let t = am(n);
      t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
    }
    e.length === 1
      ? (i.additionalProperties = e[0])
      : e.length > 1 && (i.additionalProperties = { allOf: e });
  }
  return i;
}
function sm(e) {
  let t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (let t of rm) if (t in e) return;
  let n = t.filter((e) => im.some((t) => Array.isArray(e[t]))),
    r = null;
  if (!n.length) r = om(t);
  else {
    let e = n[0],
      i = im.find((t) => Array.isArray(e[t]));
    if (Object.keys(e).length !== 1) return;
    let a = t.filter((t) => t !== e),
      o = e[i].map((e) => om([...a, e]));
    if (o.some((e) => !e)) return;
    r = { [i]: o };
  }
  r && (delete e.allOf, Xp(e, r));
}
function cm(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  let r = (t) => {
    let n = e.seen.get(t);
    if (n.ref === null) return;
    let i = n.def ?? n.schema,
      a = { ...i },
      o = n.ref;
    if (((n.ref = null), o)) {
      r(o);
      let n = e.seen.get(o),
        s = n.schema;
      if (
        (s.$ref &&
        (e.target === `draft-07` ||
          e.target === `draft-04` ||
          e.target === `openapi-3.0`)
          ? ((i.allOf = i.allOf ?? []), i.allOf.push(s))
          : Xp(i, s),
        Xp(i, a),
        t._zod.parent === o)
      )
        for (let e in i)
          e !== `$ref` && e !== `allOf` && (e in a || delete i[e]);
      if (s.$ref && n.def)
        for (let e in i)
          e !== `$ref` &&
            e !== `allOf` &&
            e in n.def &&
            JSON.stringify(i[e]) === JSON.stringify(n.def[e]) &&
            delete i[e];
    }
    let s = t._zod.parent;
    if (s && s !== o) {
      r(s);
      let t = e.seen.get(s);
      if (t?.schema.$ref && ((i.$ref = t.schema.$ref), t.def))
        for (let e in i)
          e !== `$ref` &&
            e !== `allOf` &&
            e in t.def &&
            JSON.stringify(i[e]) === JSON.stringify(t.def[e]) &&
            delete i[e];
    }
    e.override({ zodSchema: t, jsonSchema: i, path: n.path ?? [] });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (let t of [...e.seen.entries()].reverse()) r(t[0]);
    if (e.target !== `openapi-3.0`)
      for (let t of e.seen.entries()) nm(t[1].def ?? t[1].schema);
    for (let t of e.deferred) t();
    if (e.intersections.length) {
      let t = new Map();
      for (let n of e.seen.values())
        for (let e of [n.schema, n.def]) {
          let n = e?.allOf;
          if (!Array.isArray(n)) continue;
          let r = t.get(n);
          r ? r.push(e) : t.set(n, [e]);
        }
      for (let n of e.intersections) for (let e of t.get(n) ?? []) sm(e);
    }
  }
  let i = {};
  if (
    (e.target === `draft-2020-12`
      ? (i.$schema = `https://json-schema.org/draft/2020-12/schema`)
      : e.target === `draft-07`
        ? (i.$schema = `http://json-schema.org/draft-07/schema#`)
        : e.target === `draft-04`
          ? (i.$schema = `http://json-schema.org/draft-04/schema#`)
          : e.target,
    e.external?.uri)
  ) {
    let n = e.external.registry.get(t)?.id;
    if (!n) throw Error("Schema is missing an `id` property");
    i.$id = e.external.uri(n);
  }
  Xp(i, n.defId ? n.schema : (n.def ?? n.schema));
  let a = e.metadataRegistry.get(t)?.id;
  a !== void 0 && i.id === a && delete i.id;
  let o = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (let t of e.seen.entries()) {
      let e = t[1];
      e.def &&
        e.defId &&
        (e.def.id === e.defId && delete e.def.id, Pc(o, e.defId, e.def));
    }
  (e.external && (e.sharedEmitDoneFor = e.external),
    e.external ||
      (Object.keys(o).length > 0 &&
        (e.target === `draft-2020-12` ? (i.$defs = o) : (i.definitions = o))));
  try {
    let n = JSON.parse(JSON.stringify(i));
    return (
      Object.defineProperty(n, "~standard", {
        value: {
          ...t[`~standard`],
          jsonSchema: {
            input: dm(t, `input`, e.processors),
            output: dm(t, `output`, e.processors),
          },
        },
        enumerable: !1,
        writable: !1,
      }),
      n
    );
  } catch {
    throw Error(`Error converting schema to JSON.`);
  }
}
function lm(e, t) {
  let n = t ?? { seen: new Set() };
  if (n.seen.has(e)) return !1;
  n.seen.add(e);
  let r = e._zod.def;
  if (r.type === `transform`) return !0;
  if (r.type === `array`) return lm(r.element, n);
  if (r.type === `set`) return lm(r.valueType, n);
  if (r.type === `lazy`) return lm(r.getter(), n);
  if (
    r.type === `promise` ||
    r.type === `optional` ||
    r.type === `nonoptional` ||
    r.type === `nullable` ||
    r.type === `readonly` ||
    r.type === "default" ||
    r.type === `prefault` ||
    r.type === `catch`
  )
    return lm(r.innerType, n);
  if (r.type === `intersection`) return lm(r.left, n) || lm(r.right, n);
  if (r.type === `record` || r.type === `map`)
    return lm(r.keyType, n) || lm(r.valueType, n);
  if (r.type === `pipe`)
    return e._zod.traits.has(`$ZodCodec`) ? !0 : lm(r.in, n) || lm(r.out, n);
  if (r.type === `object`) {
    for (let e in r.shape) if (lm(r.shape[e], n)) return !0;
    return !1;
  }
  if (r.type === `union`) {
    for (let e of r.options) if (lm(e, n)) return !0;
    return !1;
  }
  if (r.type === `tuple`) {
    for (let e of r.items) if (lm(e, n)) return !0;
    return !!(r.rest && lm(r.rest, n));
  }
  return !1;
}
var um =
    (e, t = {}) =>
    (n) => {
      let r = Zp({ ...n, processors: t });
      return ($p(e, r), tm(r, e), cm(r, e));
    },
  dm =
    (e, t, n = {}) =>
    (r) => {
      let { libraryOptions: i, target: a } = r ?? {},
        o = Zp({ ...(i ?? {}), target: a, io: t, processors: n });
      return ($p(e, o), tm(o, e), cm(o, e));
    },
  fm = (e, t, n) => {
    (e[t] === void 0 || n > e[t]) && (e[t] = n);
  },
  pm = (e, t, n) => {
    (e[t] === void 0 || n < e[t]) && (e[t] = n);
  },
  mm = (e, t) => {
    (fm(e, `minimum`, t), pm(e, `maximum`, t));
  },
  hm = (e, t) => {
    ((e.multipleOf ??= []), e.multipleOf.includes(t) || e.multipleOf.push(t));
  },
  gm = (e, t) => {
    ((e.patterns ??= new Set()), e.patterns.add(t));
  },
  _m = (e, t) => {
    e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
  },
  vm = (e, t) => {
    ((e.format = t), t.includes(`int`) && (e.isInt = !0));
  },
  ym = (e, t) => fm(e, `minimum`, t.minimum),
  bm = (e, t) => pm(e, `maximum`, t.maximum),
  xm = (e) => (t, n) => {
    vm(t, n.format);
    let [r, i] = e[n.format];
    (fm(t, `minimum`, r), pm(t, `maximum`, i));
  },
  Sm = {
    greater_than: (e, t) =>
      fm(e, t.inclusive ? `minimum` : `exclusiveMinimum`, t.value),
    less_than: (e, t) =>
      pm(e, t.inclusive ? `maximum` : `exclusiveMaximum`, t.value),
    multiple_of: (e, t) => hm(e, t.value),
    number_format: xm(el),
    bigint_format: xm(tl),
    min_length: ym,
    max_length: bm,
    length_equals: (e, t) => mm(e, t.length),
    min_size: ym,
    max_size: bm,
    size_equals: (e, t) => mm(e, t.size),
    string_format: (e, t) => {
      (vm(e, t.format),
        t.pattern && gm(e, t.pattern),
        (t.format === `base64` || t.format === `base64url`) &&
          (e.contentEncoding = t.format),
        (t.local || t.precision === -1) && (e.laxFormat = !0));
    },
    mime_type: (e, t) => _m(e, t.mime),
  };
function Cm(e) {
  let t = {},
    n = e._zod.def,
    r = e._zod.traits.has(`$ZodCheck`)
      ? [e, ...(n.checks ?? [])]
      : (n.checks ?? []);
  for (let e of r) Sm[e._zod.def.check]?.(t, e._zod.def);
  let i = e._zod.bag;
  (i.minimum !== void 0 && fm(t, `minimum`, i.minimum),
    i.exclusiveMinimum !== void 0 &&
      fm(t, `exclusiveMinimum`, i.exclusiveMinimum),
    i.maximum !== void 0 && pm(t, `maximum`, i.maximum),
    i.exclusiveMaximum !== void 0 &&
      pm(t, `exclusiveMaximum`, i.exclusiveMaximum),
    i.multipleOf !== void 0 && hm(t, i.multipleOf),
    i.format !== void 0 &&
      ((t.format ??= i.format), i.format.includes(`int`) && (t.isInt = !0)),
    i.mime && _m(t, i.mime));
  for (let e of i.patterns ?? []) gm(t, e);
  return t;
}
var wm = {
    guid: `uuid`,
    url: `uri`,
    datetime: `date-time`,
    json_string: `json-string`,
    regex: ``,
  },
  Tm = new Map([
    [Ud, Fu],
    [Gd, Iu],
  ]),
  Em = (e) => Tm.get(e) ?? e,
  Dm = (e, t, n, r) => {
    let i = n;
    i.type = `string`;
    let {
      minimum: a,
      maximum: o,
      format: s,
      patterns: c,
      contentEncoding: l,
      laxFormat: u,
    } = Cm(e);
    if (
      (typeof a == `number` && (i.minLength = a),
      typeof o == `number` && (i.maxLength = o),
      s &&
        ((i.format = wm[s] ?? s),
        i.format === `` && delete i.format,
        (s === `time` || u) && delete i.format),
      l && (i.contentEncoding = l),
      c && c.size > 0)
    ) {
      let e = [...c].map(Em);
      e.length === 1
        ? (i.pattern = e[0].source)
        : e.length > 1 &&
          (i.allOf = [
            ...e.map((e) => ({
              ...(t.target === `draft-07` ||
              t.target === `draft-04` ||
              t.target === `openapi-3.0`
                ? { type: `string` }
                : {}),
              pattern: e.source,
            })),
          ]);
    }
  },
  Om = (e, t, n, r) => {
    n.not = {};
  },
  km = (e, t, n, r) => {
    let i = e._zod.def,
      a = Dc(i.entries);
    a.length === 0
      ? (n.not = {})
      : (a.every((e) => typeof e == `number`) && (n.type = `number`),
        a.every((e) => typeof e == `string`) && (n.type = `string`),
        (n.enum = a));
  },
  Am = (e, t, n, r) => {
    Qp(e, t, n, r, `Custom types cannot be represented in JSON Schema`);
  },
  jm = (e, t, n, r) => {
    Qp(e, t, n, r, `Transforms cannot be represented in JSON Schema`);
  },
  Mm = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      { minimum: o, maximum: s } = Cm(e);
    (typeof o == `number` && (i.minItems = o),
      typeof s == `number` && (i.maxItems = s),
      (i.type = `array`),
      (i.items = $p(a.element, t, { ...r, path: [...r.path, `items`] })));
  };
function Nm(e) {
  let t = e._zod.def;
  return t.type === `pipe` && t.in._zod.traits.has(`$ZodTransform`)
    ? Nm(t.out)
    : t.type === `catch`
      ? Nm(t.innerType)
      : e._zod.optin;
}
var Pm = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      o = a.shape;
    if (
      Object.getOwnPropertySymbols(o).length &&
      Qp(e, t, i, r, `Symbol keys cannot be represented in JSON Schema`)
    )
      return;
    ((i.type = `object`), (i.properties = {}));
    for (let e in o)
      Pc(
        i.properties,
        e,
        $p(o[e], t, { ...r, path: [...r.path, `properties`, e] }),
      );
    let s = [];
    for (let e of Object.keys(o)) {
      let n = a.shape[e];
      (t.io === `input` ? Nm(n) === void 0 : n._zod.optout === void 0) &&
        s.push(e);
    }
    (s.length > 0 && (i.required = s),
      a.catchall?._zod.def.type === `never`
        ? (i.additionalProperties = !1)
        : a.catchall
          ? a.catchall &&
            (i.additionalProperties = $p(a.catchall, t, {
              ...r,
              path: [...r.path, `additionalProperties`],
            }))
          : t.io === `output` && (i.additionalProperties = !1));
  },
  Fm = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.inclusive === !1,
      o = i.options.map((e, n) =>
        $p(e, t, { ...r, path: [...r.path, a ? `oneOf` : `anyOf`, n] }),
      );
    a ? (n.oneOf = o) : (n.anyOf = o);
  },
  Im = (e, t, n, r) => {
    let i = e._zod.def,
      a = $p(i.left, t, { ...r, path: [...r.path, `allOf`, 0] }),
      o = $p(i.right, t, { ...r, path: [...r.path, `allOf`, 1] }),
      s = (e) => `allOf` in e && Object.keys(e).length === 1,
      c = [...(s(a) ? a.allOf : [a]), ...(s(o) ? o.allOf : [o])];
    ((n.allOf = c), t.intersections.push(c));
  },
  Lm = (e, t, n, r) => {
    let i = e._zod.def,
      a = $p(i.innerType, t, r),
      o = t.seen.get(e);
    t.target === `openapi-3.0`
      ? ((o.ref = i.innerType), (n.nullable = !0))
      : (n.anyOf = [a, { type: `null` }]);
  },
  Rm = (e, t, n, r) => {
    let i = e._zod.def;
    $p(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  zm = Symbol();
function Bm(e, t, n, r, i) {
  let a = !1,
    o = JSON.stringify(e, (e, t) =>
      typeof t == `bigint` ? ((a = !0), null) : t,
    );
  return a
    ? (Qp(t, n, r, i, `BigInt defaults cannot be represented in JSON Schema`),
      zm)
    : JSON.parse(o);
}
var Vm = (e, t, n, r) => {
    let i = e._zod.def;
    $p(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
    let o = Bm(i.defaultValue, e, t, n, r);
    o !== zm && (n.default = o);
  },
  Hm = (e, t, n, r) => {
    let i = e._zod.def;
    $p(i.innerType, t, r);
    let a = t.seen.get(e);
    if (((a.ref = i.innerType), t.io !== `input`)) return;
    let o = Bm(i.defaultValue, e, t, n, r);
    o !== zm && (n._prefault = o);
  },
  Um = (e, t, n, r) => {
    let i = e._zod.def;
    $p(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
    let o;
    try {
      o = i.catchValue(void 0);
    } catch {
      Qp(e, t, n, r, `Dynamic catch values are not supported in JSON Schema`);
      return;
    }
    n.default = o;
  },
  Wm = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.in._zod.traits.has(`$ZodTransform`),
      o = t.io === `input` ? (a ? i.out : i.in) : i.out;
    $p(o, t, r);
    let s = t.seen.get(e);
    s.ref = o;
  },
  Gm = (e, t, n, r) => {
    let i = e._zod.def;
    $p(i.innerType, t, r);
    let a = t.seen.get(e);
    ((a.ref = i.innerType), (n.readOnly = !0));
  },
  Km = (e, t, n, r) => {
    let i = e._zod.def;
    $p(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  qm = new WeakSet([Object.prototype, Error.prototype]);
function Jm(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    get() {
      let e = n(this);
      return (
        Object.defineProperty(this, t, {
          value: e,
          configurable: !0,
          writable: !0,
        }),
        e
      );
    },
    set(e) {
      Object.defineProperty(this, t, {
        value: e,
        configurable: !0,
        writable: !0,
      });
    },
  });
}
var Ym = Y(
    `ZodError`,
    (e, t) => {
      (Yl.init(e, t), (e.name = `ZodError`));
      let n = Object.getPrototypeOf(e);
      qm.has(n) ||
        (qm.add(n),
        Jm(n, `format`, (e) => (t) => Ql(e, t)),
        Jm(n, `flatten`, (e) => (t) => Zl(e, t)),
        Jm(n, `addIssue`, (e) => (t) => {
          (e.issues.push(t), (e.message = JSON.stringify(e.issues, kc, 2)));
        }),
        Jm(n, `addIssues`, (e) => (t) => {
          (e.issues.push(...t), (e.message = JSON.stringify(e.issues, kc, 2)));
        }),
        Object.defineProperty(n, "isEmpty", {
          configurable: !0,
          enumerable: !1,
          get() {
            return this.issues.length === 0;
          },
        }));
    },
    void 0,
    { Parent: Error },
  ),
  Xm = eu(Ym),
  Zm = tu(Ym),
  Qm = nu(Ym),
  $m = iu(Ym),
  eh = uu(Ym),
  th = du(Ym),
  nh = fu(Ym),
  rh = pu(Ym),
  ih = mu(Ym),
  ah = hu(Ym),
  oh = gu(Ym),
  sh = _u(Ym);
function ch() {
  Hl.localeError || Ul(Zf());
}
function lh() {
  Hl.memoizer || Ul({ memoizer: Jf() });
}
var uh = Y(
    `ZodType`,
    (e, t) => (ch(), sd.init(e, t), (e.def = t), (e.type = t.type), e),
    {
      check(...e) {
        let t = this.def;
        return this.clone(
          Vc(t, {
            checks: [
              ...(t.checks ?? []),
              ...e.map((e) =>
                typeof e == `function`
                  ? {
                      _zod: {
                        check: e,
                        def: { check: `custom` },
                        onattach: [],
                      },
                    }
                  : e,
              ),
            ],
          }),
          { parent: !0 },
        );
      },
      with(...e) {
        return this.check(...e);
      },
      clone(e, t) {
        return Zc(this, e, t);
      },
      brand() {
        return this;
      },
      register(e, t) {
        return (e.add(this, t), this);
      },
      refine(e, t) {
        return this.check(bg(e, t));
      },
      superRefine(e, t) {
        return this.check(xg(e, t));
      },
      overwrite(e) {
        return this.check(Bp(e));
      },
      optional() {
        return ng(this);
      },
      exactOptional() {
        return ig(this);
      },
      nullable() {
        return og(this);
      },
      nullish() {
        return ng(og(this));
      },
      nonoptional(e) {
        return fg(this, e);
      },
      array() {
        return Wh(this);
      },
      or(e) {
        return Jh([this, e]);
      },
      and(e) {
        return Xh(this, e);
      },
      transform(e) {
        return gg(this, eg(e));
      },
      default(e) {
        return cg(this, e);
      },
      prefault(e) {
        return ug(this, e);
      },
      catch(e) {
        return mg(this, e);
      },
      pipe(e) {
        return gg(this, e);
      },
      readonly() {
        return vg(this);
      },
      describe(e) {
        let t = this.clone();
        return ($.add(t, { description: e }), t);
      },
      meta(...e) {
        if (e.length === 0) return $.get(this);
        let t = this.clone();
        return ($.add(t, e[0]), t);
      },
      isOptional() {
        return this.safeParse(void 0).success;
      },
      isNullable() {
        return this.safeParse(null).success;
      },
      apply(e, ...t) {
        return t.length === 0 ? e(this) : e(this, ...t);
      },
      get "~standard"() {
        return Tl(this, `~standard`, {
          ...ud(this),
          jsonSchema: { input: dm(this, `input`), output: dm(this, `output`) },
        });
      },
      set "~standard"(e) {
        wl(this, `~standard`, e);
      },
      parse: function e(t, n) {
        return Xm(this, t, n, { callee: e });
      },
      parseAsync: async function e(t, n) {
        return await Zm(this, t, n, { callee: e });
      },
      safeParse(e, t) {
        return Qm(this, e, t);
      },
      async safeParseAsync(e, t) {
        return $m(this, e, t);
      },
      get spa() {
        return this?.safeParseAsync;
      },
      set spa(e) {
        wl(this, `spa`, e);
      },
      validate(e, t) {
        return su(this, e, t);
      },
      validateAsync(e, t) {
        return lu(this, e, t);
      },
      encode: function e(t, n) {
        return eh(this, t, n, { callee: e });
      },
      decode: function e(t, n) {
        return th(this, t, n, { callee: e });
      },
      encodeAsync: async function e(t, n) {
        return await nh(this, t, n, { callee: e });
      },
      decodeAsync: async function e(t, n) {
        return await rh(this, t, n, { callee: e });
      },
      safeEncode(e, t) {
        return ih(this, e, t);
      },
      safeDecode(e, t) {
        return ah(this, e, t);
      },
      async safeEncodeAsync(e, t) {
        return oh(this, e, t);
      },
      async safeDecodeAsync(e, t) {
        return sh(this, e, t);
      },
      toJSONSchema(e) {
        return um(this, {})(e);
      },
      get description() {
        return $.get(this)?.description;
      },
      get _def() {
        return this._zod.def;
      },
    },
  ),
  dh = Y(
    `_ZodString`,
    (e, t) => {
      (dd.init(e, t),
        uh.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => Dm(e, t, n, r)));
    },
    El(
      {
        format: (e) => Cm(e).format ?? null,
        minLength: (e) => Cm(e).minimum ?? null,
        maxLength: (e) => Cm(e).maximum ?? null,
      },
      {
        regex(...e) {
          return this.check(Pp(...e));
        },
        includes(...e) {
          return this.check(Lp(...e));
        },
        startsWith(...e) {
          return this.check(Rp(...e));
        },
        endsWith(...e) {
          return this.check(zp(...e));
        },
        min(...e) {
          return this.check(Mp(...e));
        },
        max(...e) {
          return this.check(jp(...e));
        },
        length(...e) {
          return this.check(Np(...e));
        },
        nonempty(...e) {
          return this.check(Mp(1, ...e));
        },
        lowercase(e) {
          return this.check(Fp(e));
        },
        uppercase(e) {
          return this.check(Ip(e));
        },
        trim() {
          return this.check(Hp());
        },
        normalize(...e) {
          return this.check(Vp(...e));
        },
        toLowerCase() {
          return this.check(Up());
        },
        toUpperCase() {
          return this.check(Wp());
        },
        slugify() {
          return this.check(Gp());
        },
      },
    ),
  ),
  fh = Y(
    `ZodString`,
    (e, t) => {
      (dd.init(e, t), dh.init(e, t));
    },
    {
      email(e) {
        return this.check(rp(yh, e));
      },
      url(e) {
        return this.check(lp(Ch, e));
      },
      jwt(e) {
        return this.check(wp(Rh, e));
      },
      emoji(e) {
        return this.check(up(wh, e));
      },
      guid(e) {
        return this.check(ip(xh, e));
      },
      uuid(e) {
        return this.check(ap(Sh, e));
      },
      uuidv4(e) {
        return this.check(op(Sh, e));
      },
      uuidv6(e) {
        return this.check(sp(Sh, e));
      },
      uuidv7(e) {
        return this.check(cp(Sh, e));
      },
      nanoid(e) {
        return this.check(dp(Th, e));
      },
      cuid(e) {
        return this.check(fp(Eh, e));
      },
      cuid2(e) {
        return this.check(pp(Dh, e));
      },
      ulid(e) {
        return this.check(mp(Oh, e));
      },
      base64(e) {
        return this.check(xp(Fh, e));
      },
      base64url(e) {
        return this.check(Sp(Ih, e));
      },
      xid(e) {
        return this.check(hp(kh, e));
      },
      ksuid(e) {
        return this.check(gp(Ah, e));
      },
      ipv4(e) {
        return this.check(_p(jh, e));
      },
      ipv6(e) {
        return this.check(vp(Mh, e));
      },
      cidrv4(e) {
        return this.check(yp(Nh, e));
      },
      cidrv6(e) {
        return this.check(bp(Ph, e));
      },
      e164(e) {
        return this.check(Cp(Lh, e));
      },
      datetime(e) {
        return this.check(Tp(hh, e));
      },
      date(e) {
        return this.check(Ep(gh, e));
      },
      time(e) {
        return this.check(Dp(_h, e));
      },
      duration(e) {
        return this.check(Op(vh, e));
      },
    },
  );
function ph(e) {
  return np(fh, e);
}
var mh = Y(`ZodStringFormat`, (e, t) => {
    (fd.init(e, t), dh.init(e, t));
  }),
  hh = Y(`ZodISODateTime`, (e, t) => {
    (jd.init(e, t), mh.init(e, t));
  }),
  gh = Y(`ZodISODate`, (e, t) => {
    (Md.init(e, t), mh.init(e, t));
  }),
  _h = Y(`ZodISOTime`, (e, t) => {
    (Nd.init(e, t), mh.init(e, t));
  }),
  vh = Y(`ZodISODuration`, (e, t) => {
    (Pd.init(e, t), mh.init(e, t));
  }),
  yh = Y(`ZodEmail`, (e, t) => {
    (hd.init(e, t), mh.init(e, t));
  });
function bh(e) {
  return rp(yh, e);
}
var xh = Y(`ZodGUID`, (e, t) => {
    (pd.init(e, t), mh.init(e, t));
  }),
  Sh = Y(`ZodUUID`, (e, t) => {
    (md.init(e, t), mh.init(e, t));
  }),
  Ch = Y(`ZodURL`, (e, t) => {
    (Cd.init(e, t), mh.init(e, t));
  }),
  wh = Y(`ZodEmoji`, (e, t) => {
    (wd.init(e, t), mh.init(e, t));
  }),
  Th = Y(`ZodNanoID`, (e, t) => {
    (Td.init(e, t), mh.init(e, t));
  }),
  Eh = Y(`ZodCUID`, (e, t) => {
    (Ed.init(e, t), mh.init(e, t));
  }),
  Dh = Y(`ZodCUID2`, (e, t) => {
    (Dd.init(e, t), mh.init(e, t));
  }),
  Oh = Y(`ZodULID`, (e, t) => {
    (Od.init(e, t), mh.init(e, t));
  }),
  kh = Y(`ZodXID`, (e, t) => {
    (kd.init(e, t), mh.init(e, t));
  }),
  Ah = Y(`ZodKSUID`, (e, t) => {
    (Ad.init(e, t), mh.init(e, t));
  }),
  jh = Y(`ZodIPv4`, (e, t) => {
    (Fd.init(e, t), mh.init(e, t));
  }),
  Mh = Y(`ZodIPv6`, (e, t) => {
    (Rd.init(e, t), mh.init(e, t));
  }),
  Nh = Y(`ZodCIDRv4`, (e, t) => {
    (zd.init(e, t), mh.init(e, t));
  }),
  Ph = Y(`ZodCIDRv6`, (e, t) => {
    (Vd.init(e, t), mh.init(e, t));
  }),
  Fh = Y(`ZodBase64`, (e, t) => {
    (Wd.init(e, t), mh.init(e, t));
  }),
  Ih = Y(`ZodBase64URL`, (e, t) => {
    (qd.init(e, t), mh.init(e, t));
  }),
  Lh = Y(`ZodE164`, (e, t) => {
    (Jd.init(e, t), mh.init(e, t));
  }),
  Rh = Y(`ZodJWT`, (e, t) => {
    (Xd.init(e, t), mh.init(e, t));
  }),
  zh = Y(`ZodUnknown`, (e, t) => {
    (Zd.init(e, t),
      uh.init(e, t),
      (e._zod.processJSONSchema = (e, t, n) => void 0));
  });
function Bh() {
  return kp(zh);
}
var Vh = Y(`ZodNever`, (e, t) => {
  (Qd.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Om(e, t, n, r)));
});
function Hh(e) {
  return Ap(Vh, e);
}
var Uh = Y(
  `ZodArray`,
  (e, t) => {
    (lh(),
      nf.init(e, t),
      uh.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => Mm(e, t, n, r)),
      (e.element = t.element));
  },
  {
    min(e, t) {
      return this.check(Mp(e, t));
    },
    nonempty(e) {
      return this.check(Mp(1, e));
    },
    max(e, t) {
      return this.check(jp(e, t));
    },
    length(e, t) {
      return this.check(Np(e, t));
    },
    unwrap() {
      return this.element;
    },
  },
);
function Wh(e, t) {
  return Kp(Uh, e, t);
}
var Gh = Y(
  `ZodObject`,
  (e, t) => {
    (lh(),
      lf.init(e, t),
      uh.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => Pm(e, t, n, r)),
      Nl(e, `shape`, (e) => e._zod.def.shape, !1));
  },
  {
    keyof() {
      return Qh(Object.keys(this._zod.def.shape));
    },
    catchall(e) {
      return this.clone(Vc(this._zod.def, { catchall: e }));
    },
    passthrough() {
      return this.clone(Vc(this._zod.def, { catchall: Bh() }));
    },
    loose() {
      return this.clone(Vc(this._zod.def, { catchall: Bh() }));
    },
    strict() {
      return this.clone(Vc(this._zod.def, { catchall: Hh() }));
    },
    strip() {
      return this.clone(Vc(this._zod.def, { catchall: void 0 }));
    },
    extend(e) {
      return al(this, e);
    },
    safeExtend(e) {
      return sl(this, e);
    },
    merge(e) {
      return cl(this, e);
    },
    pick(e) {
      return nl(this, e);
    },
    omit(e) {
      return il(this, e);
    },
    partial(...e) {
      return ll(tg, this, e[0]);
    },
    exactPartial(...e) {
      return ll(rg, this, e[0], `exactPartial`);
    },
    required(...e) {
      return ul(dg, this, e[0]);
    },
  },
);
function Kh(e, t) {
  return new Gh({ type: `object`, shape: e ?? {}, ...J(t) });
}
var qh = Y(`ZodUnion`, (e, t) => {
  (df.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Fm(e, t, n, r)),
    (e.options = t.options));
});
function Jh(e, t) {
  return new qh({ type: `union`, options: e, ...J(t) });
}
var Yh = Y(`ZodIntersection`, (e, t) => {
  (ff.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Im(e, t, n, r)));
});
function Xh(e, t) {
  return new Yh({ type: `intersection`, left: e, right: t });
}
var Zh = Y(`ZodEnum`, (e, t) => {
  (hf.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => km(e, t, n, r)),
    (e.enum = t.entries),
    (e.options = [...e._zod.values]));
  let n = new Set(Object.keys(t.entries));
  ((e.extract = (e, r) => {
    let i = {};
    for (let r of e)
      if (n.has(r)) i[r] = t.entries[r];
      else throw Error(`Key ${r} not found in enum`);
    return new Zh({ ...t, checks: [], ...J(r), entries: i });
  }),
    (e.exclude = (e, r) => {
      let i = { ...t.entries };
      for (let t of e)
        if (n.has(t)) delete i[t];
        else throw Error(`Key ${t} not found in enum`);
      return new Zh({ ...t, checks: [], ...J(r), entries: i });
    }));
});
function Qh(e, t) {
  return new Zh({
    type: `enum`,
    entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
    ...J(t),
  });
}
var $h = Y(`ZodTransform`, (e, t) => {
  (lh(),
    gf.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => jm(e, t, n, r)),
    (e._zod.parse = (n, r) => {
      if (r.direction === `backward`) throw new Vl(e.constructor.name);
      n.addIssue = (r) => {
        if (typeof r == `string`) n.issues.push(Sl(r, n.value, t));
        else {
          let t = r;
          (t.fatal && (t.continue = !1),
            (t.code ??= `custom`),
            `input` in t || (t.input = n.value),
            (t.inst ??= e),
            n.issues.push(Sl(t)));
        }
      };
      let i = t.transform(n.value, n);
      return i instanceof Promise
        ? i.then((e) => ((n.value = e), n))
        : ((n.value = i), n);
    }));
});
function eg(e) {
  return new $h({ type: `transform`, transform: e });
}
var tg = Y(`ZodOptional`, (e, t) => {
  (vf.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Km(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function ng(e) {
  return new tg({ type: `optional`, innerType: e });
}
var rg = Y(`ZodExactOptional`, (e, t) => {
  (yf.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Km(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function ig(e) {
  return new rg({ type: `optional`, innerType: e });
}
var ag = Y(`ZodNullable`, (e, t) => {
  (bf.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Lm(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function og(e) {
  return new ag({ type: `nullable`, innerType: e });
}
var sg = Y(`ZodDefault`, (e, t) => {
  (xf.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Vm(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeDefault = e.unwrap));
});
function cg(e, t) {
  return new sg({
    type: `default`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : Jc(t);
    },
  });
}
var lg = Y(`ZodPrefault`, (e, t) => {
  (Cf.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Hm(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function ug(e, t) {
  return new lg({
    type: `prefault`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : Jc(t);
    },
  });
}
var dg = Y(`ZodNonOptional`, (e, t) => {
  (wf.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Rm(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function fg(e, t) {
  return new dg({ type: `nonoptional`, innerType: e, ...J(t) });
}
var pg = Y(`ZodCatch`, (e, t) => {
  (Df.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Um(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeCatch = e.unwrap));
});
function mg(e, t) {
  return new pg({
    type: `catch`,
    innerType: e,
    catchValue: typeof t == `function` ? t : Fl(t),
  });
}
var hg = Y(`ZodPipe`, (e, t) => {
  (Of.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Wm(e, t, n, r)),
    (e.in = t.in),
    (e.out = t.out));
});
function gg(e, t) {
  return new hg({ type: `pipe`, in: e, out: t });
}
var _g = Y(`ZodReadonly`, (e, t) => {
  (Af.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Gm(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function vg(e) {
  return new _g({ type: `readonly`, innerType: e });
}
var yg = Y(`ZodCustom`, (e, t) => {
  (Mf.init(e, t),
    uh.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Am(e, t, n, r)));
});
function bg(e, t = {}) {
  return qp(yg, e, t);
}
function xg(e, t) {
  return Jp(e, t);
}
var Sg = Kh({
  name: ph()
    .trim()
    .min(1, `Name is required`)
    .max(255, `Name must be 255 characters or less`),
});
function Cg(e, t) {
  t instanceof Tr && t.field
    ? e.setError(t.field, { message: t.message })
    : e.setError(`root`, { message: t.message });
}
function wg({ className: e, ...t }) {
  return (0, L.jsx)(`label`, {
    "data-slot": `label`,
    className: Ya(
      `flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50`,
      e,
    ),
    ...t,
  });
}
function Tg({ className: e, ...t }) {
  return (0, L.jsx)(`div`, {
    "data-slot": `field-group`,
    className: Ya(
      `group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4`,
      e,
    ),
    ...t,
  });
}
var Eg = ra(
  `group/field flex w-full gap-2 data-[invalid=true]:text-destructive`,
  {
    variants: {
      orientation: {
        vertical: `flex-col *:w-full [&>.sr-only]:w-auto`,
        horizontal: `flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px`,
        responsive: `flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px`,
      },
    },
    defaultVariants: { orientation: `vertical` },
  },
);
function Dg({ className: e, orientation: t = `vertical`, ...n }) {
  return (0, L.jsx)(`div`, {
    role: `group`,
    "data-slot": `field`,
    "data-orientation": t,
    className: Ya(Eg({ orientation: t }), e),
    ...n,
  });
}
function Og({ className: e, ...t }) {
  return (0, L.jsx)(wg, {
    "data-slot": `field-label`,
    className: Ya(
      `group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2.5 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10`,
      `has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col`,
      e,
    ),
    ...t,
  });
}
function kg({ className: e, children: t, errors: n, ...r }) {
  let i = (0, N.useMemo)(() => {
    if (t) return t;
    if (!n?.length) return null;
    let e = [...new Map(n.map((e) => [e?.message, e])).values()];
    return e?.length == 1
      ? e[0]?.message
      : (0, L.jsx)(`ul`, {
          className: `ml-4 flex list-disc flex-col gap-1`,
          children: e.map(
            (e, t) =>
              e?.message && (0, L.jsx)(`li`, { children: e.message }, t),
          ),
        });
  }, [t, n]);
  return i
    ? (0, L.jsx)(`div`, {
        role: `alert`,
        "data-slot": `field-error`,
        className: Ya(`text-sm font-normal text-destructive`, e),
        ...r,
        children: i,
      })
    : null;
}
var Ag = `data-valid`,
  jg = `data-invalid`,
  Mg = {
    badInput: !1,
    customError: !1,
    patternMismatch: !1,
    rangeOverflow: !1,
    rangeUnderflow: !1,
    stepMismatch: !1,
    tooLong: !1,
    tooShort: !1,
    typeMismatch: !1,
    valid: null,
    valueMissing: !1,
  },
  Ng = {
    disabled: !1,
    valid: null,
    touched: !1,
    dirty: !1,
    filled: !1,
    focused: !1,
  },
  Pg = {
    valid(e) {
      return e === null ? null : e ? { [Ag]: `` } : { [jg]: `` };
    },
  },
  Fg = {
    invalid: void 0,
    name: void 0,
    validityData: {
      state: Mg,
      errors: [],
      error: ``,
      value: ``,
      initialValue: null,
    },
    setValidityData: zi,
    disabled: void 0,
    setTouched: zi,
    setDirty: zi,
    setFilled: zi,
    setFocused: zi,
    validationMode: `onSubmit`,
    shouldValidateOnChange: () => !1,
    state: Ng,
    registerFieldControl: zi,
    validation: {
      getValidationProps: (e, t = Vi) => t,
      inputRef: { current: null },
      registeredInputs: new Map(),
      registerInput: zi,
      getInputControl: () => null,
      commit: async () => {},
      change: zi,
    },
  },
  Ig = N.createContext(Fg);
function Lg(e = !0) {
  let t = N.useContext(Ig);
  if (t.setValidityData === zi && !e) throw Error(xi(28));
  return t;
}
var Rg = N.createContext({
  elementRef: { current: null },
  formRef: { current: { fields: new Map() } },
  errors: {},
  clearErrors: zi,
  validationMode: `onSubmit`,
  submitCountRef: { current: 0 },
});
function zg() {
  return N.useContext(Rg);
}
var Bg = 0;
function Vg(e, t = `mui`) {
  let [n, r] = N.useState(e),
    i = e || n;
  return (
    N.useEffect(() => {
      n ?? ((Bg += 1), r(`${t}-${Bg}`));
    }, [n, t]),
    i
  );
}
var Hg = Xr.useId;
function Ug(e, t) {
  if (Hg !== void 0) {
    let n = Hg();
    return e ?? (t ? `${t}-${n}` : n);
  }
  return Vg(e, t);
}
function Wg(e) {
  return Ug(e, `base-ui`);
}
var Gg = N.createContext({
  controlId: void 0,
  registerControlId: zi,
  resetControlId: zi,
  labelId: void 0,
  setLabelId: zi,
  messageIds: [],
  setMessageIds: zi,
  getDescriptionProps: (e) => e,
});
function Kg() {
  return N.useContext(Gg);
}
function qg(e = {}) {
  let { id: t, enabled: n = !0 } = e,
    { controlId: r, registerControlId: i, resetControlId: a } = Kg(),
    o = Wg(),
    s = Qr(() => Symbol()),
    c = N.useRef(!1),
    l = N.useRef(!1),
    u = ti(() => {
      c.current && i !== zi && ((c.current = !1), i(s.current, void 0));
    });
  return (
    R(() => {
      if (!n || i === zi) {
        u();
        return;
      }
      let e;
      if (t !== void 0) ((l.current = !0), (e = t));
      else if (l.current) e = o;
      else {
        a();
        return;
      }
      e === void 0 ? u() : ((c.current = !0), i(s.current, e));
    }, [t, n, i, a, o, s, u]),
    R(() => u, [u]),
    (n ? r : void 0) ?? t ?? o
  );
}
function Jg() {
  return typeof navigator > `u`
    ? { userAgent: ``, platform: ``, maxTouchPoints: 0 }
    : {
        userAgent: navigator.userAgent,
        platform: navigator.platform ?? ``,
        maxTouchPoints: navigator.maxTouchPoints ?? 0,
      };
}
var { userAgent: Yg, platform: Xg, maxTouchPoints: Zg } = Jg(),
  Qg = Yg.toLowerCase(),
  $g = Xg.toLowerCase(),
  e_ = /^i(os$|p)/.test($g) || ($g === `macintel` && Zg > 1),
  t_ = `android`,
  n_ = $g === t_ || Qg.includes(t_),
  r_ = !e_ && $g.startsWith(`mac`);
($g.startsWith(`win`), !n_ && /^(linux|chrome os)/.test($g));
var i_ = r_ || e_,
  a_ = typeof CSS < `u` && !!CSS.supports?.(`-webkit-backdrop-filter:none`);
(!a_ && Qg.includes(`firefox`), !a_ && Qg.includes(`chrom`));
var o_ = i_,
  s_ = /jsdom|happydom/.test(Qg);
function c_(e) {
  let t = e.activeElement;
  for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
  return t;
}
function l_(e, t) {
  if (!e || !t) return !1;
  let n = t.getRootNode?.();
  if (e.contains(t)) return !0;
  if (n && Gr(n)) {
    let n = t;
    for (; n;) {
      if (e === n) return !0;
      n = n.parentNode || n.host;
    }
  }
  return !1;
}
function u_(e) {
  return `composedPath` in e ? (e.composedPath()[0] ?? e.target) : e.target;
}
var d_ = `data-base-ui-focusable`,
  f_ = `data-open`,
  p_ = `data-closed`,
  m_ = `data-anchor-hidden`,
  h_ = { "data-popup-open": `` },
  g_ = { [f_]: `` },
  __ = { [p_]: `` },
  v_ = { [m_]: `` },
  y_ = {
    open(e) {
      return e ? h_ : null;
    },
  },
  b_ = {
    open(e) {
      return e ? g_ : __;
    },
    anchorHidden(e) {
      return e ? v_ : null;
    },
  },
  x_ = { ...b_, ...vo };
function S_(e, t) {
  if (t == null) return !1;
  if (`composedPath` in e) return e.composedPath().includes(t);
  let n = e;
  return n.target != null && t.contains(n.target);
}
function C_(e) {
  return e.matches(`html,body`);
}
function w_(e) {
  return (
    Wr(e) &&
    e.matches(
      `input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])`,
    )
  );
}
function T_(e) {
  return e ? e.getAttribute(`role`) === `combobox` && w_(e) : !1;
}
function E_(e) {
  return e
    ? e.hasAttribute(`data-base-ui-focusable`)
      ? e
      : e.querySelector(`[data-base-ui-focusable]`) || e
    : null;
}
function D_(e, t, n = !0) {
  return e
    .filter((e) => e.parentId === t)
    .flatMap((t) => [...(!n || t.context?.open ? [t] : []), ...D_(e, t.id, n)]);
}
function O_(e, t) {
  let n = [],
    r = e.find((e) => e.id === t)?.parentId;
  for (; r;) {
    let t = e.find((e) => e.id === r);
    ((r = t?.parentId), t && (n = n.concat(t)));
  }
  return n;
}
function k_(e) {
  (e.preventDefault(), e.stopPropagation());
}
function A_(e) {
  return `nativeEvent` in e;
}
function j_(e) {
  return e.pointerType === `` && e.isTrusted
    ? !0
    : n_ && e.pointerType
      ? e.type === `click` && e.buttons === 1
      : e.detail === 0 && !e.pointerType;
}
function M_(e) {
  return s_
    ? !1
    : (!n_ && e.width === 0 && e.height === 0) ||
        (n_ &&
          e.width === 1 &&
          e.height === 1 &&
          e.pressure === 0 &&
          e.detail === 0 &&
          e.pointerType === `mouse`) ||
        (e.width < 1 &&
          e.height < 1 &&
          e.pressure === 0 &&
          e.detail === 0 &&
          e.pointerType === `touch`);
}
function N_(e, t) {
  let n = [`mouse`, `pen`];
  return (t || n.push(``, void 0), n.includes(e));
}
function P_(e) {
  let t = e.type;
  return t === `click` || t === `mousedown` || t === `keydown` || t === `keyup`;
}
function F_(e) {
  return e.visibility === `hidden` || e.visibility === `collapse`;
}
function I_(e, t = e ? Jr(e) : null) {
  return !e || !e.isConnected || !t || F_(t)
    ? !1
    : typeof e.checkVisibility == `function`
      ? e.checkVisibility()
      : t.display !== `none` && t.display !== `contents`;
}
var L_ = `a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]`;
function R_(e) {
  let t = e.assignedSlot;
  if (t) return t;
  if (e.parentElement) return e.parentElement;
  let n = e.getRootNode();
  return Gr(n) ? n.host : null;
}
function z_(e) {
  for (let t of Array.from(e.children)) if (zr(t) === `summary`) return t;
  return null;
}
function B_(e, t) {
  let n = z_(t);
  return !!n && (e === n || l_(n, e));
}
function V_(e) {
  let t = e ? zr(e) : ``;
  return (
    e != null &&
    e.matches(L_) &&
    (t !== `summary` ||
      (e.parentElement != null &&
        zr(e.parentElement) === `details` &&
        z_(e.parentElement) === e)) &&
    (t !== `details` || z_(e) == null) &&
    (t !== `input` || e.type !== `hidden`)
  );
}
function H_(e) {
  if (!V_(e) || !e.isConnected || e.matches(`:disabled`)) return !1;
  for (let t = e; t; t = R_(t)) {
    let n = t !== e,
      r = zr(t) === `slot`;
    if (
      t.hasAttribute(`inert`) ||
      (n && zr(t) === `details` && !t.open && !B_(e, t)) ||
      t.hasAttribute(`hidden`) ||
      (!r && !U_(t, n))
    )
      return !1;
  }
  return !0;
}
function U_(e, t) {
  let n = Jr(e);
  return t ? n.display !== `none` : I_(e, n);
}
function W_(e) {
  let t = e.tabIndex;
  if (t < 0) {
    let t = zr(e);
    if (
      t === `details` ||
      t === `audio` ||
      t === `video` ||
      (Wr(e) && e.isContentEditable)
    )
      return 0;
  }
  return t;
}
function G_(e) {
  if (zr(e) !== `input`) return null;
  let t = e;
  return t.type === `radio` && t.name !== `` ? t : null;
}
function K_(e, t) {
  let n = G_(e);
  if (!n) return !0;
  let r = t.find((e) => {
    let t = G_(e);
    return t?.name === n.name && t.form === n.form && t.checked;
  });
  return r
    ? r === n
    : t.find((e) => {
        let t = G_(e);
        return t?.name === n.name && t.form === n.form;
      }) === n;
}
function q_(e) {
  if (Wr(e) && zr(e) === `slot`) {
    let t = e.assignedElements({ flatten: !0 });
    if (t.length > 0) return t;
  }
  return Wr(e) && e.shadowRoot
    ? Array.from(e.shadowRoot.children)
    : Array.from(e.children);
}
function J_(e, t) {
  q_(e).forEach((e) => {
    (V_(e) && t.push(e), J_(e, t));
  });
}
function Y_(e, t, n) {
  q_(e).forEach((e) => {
    (Wr(e) && e.matches(t) && n.push(e), Y_(e, t, n));
  });
}
function X_(e) {
  return H_(e) && W_(e) >= 0;
}
function Z_(e) {
  let t = [];
  return (J_(e, t), t.filter(H_));
}
function Q_(e) {
  let t = Z_(e);
  return t.filter((e) => W_(e) >= 0 && K_(e, t));
}
function $_(e, t) {
  let n = Q_(e),
    r = n.length;
  if (r === 0) return;
  let i = c_(Ti(e)),
    a = n.indexOf(i);
  return n[a === -1 ? (t === 1 ? 0 : r - 1) : a + t];
}
function ev(e) {
  return $_(Ti(e).body, 1) || e;
}
function tv(e) {
  return $_(Ti(e).body, -1) || e;
}
function nv(e, t) {
  let n = t || e.currentTarget,
    r = e.relatedTarget;
  return !r || !l_(n, r);
}
function rv(e) {
  Q_(e).forEach((e) => {
    ((e.dataset.tabindex = e.getAttribute(`tabindex`) || ``),
      e.setAttribute(`tabindex`, `-1`));
  });
}
function iv(e) {
  let t = [];
  (Y_(e, `[data-tabindex]`, t),
    t.forEach((e) => {
      let t = e.dataset.tabindex;
      (delete e.dataset.tabindex,
        t ? e.setAttribute(`tabindex`, t) : e.removeAttribute(`tabindex`));
    }));
}
function av({ controlled: e, default: t, name: n, state: r = `value` }) {
  let { current: i } = N.useRef(e !== void 0),
    [a, o] = N.useState(t);
  return [
    i && e !== void 0 ? e : a,
    N.useCallback((e) => {
      i || o(e);
    }, []),
  ];
}
function ov(e, t, n, r, i = !0, a) {
  let { registerFieldControl: o } = Lg(),
    s = Qr(() => Symbol());
  (R(() => {
    let c = s.current;
    i
      ? o(c, { controlRef: e, getValue: r, id: t, name: a, value: n })
      : o(c, void 0);
  }, [e, i, r, t, a, o, s, n]),
    R(() => {
      let e = s.current;
      return () => {
        o(e, void 0);
      };
    }, [o, s]));
}
function sv(e, t) {
  let n = N.useRef(e),
    r = ti(t);
  R(() => {
    (n.current !== e && r(n.current), (n.current = e));
  }, [e, r]);
}
var cv = `none`,
  lv = `trigger-press`,
  uv = `outside-press`,
  dv = `close-press`,
  fv = `focus-out`,
  pv = `escape-key`,
  mv = `imperative-action`;
function hv(e, t, n, r) {
  let i = !1,
    a = !1,
    o = r ?? Vi;
  return {
    reason: e,
    event: t ?? new Event(`base-ui`),
    cancel() {
      i = !0;
    },
    allowPropagation() {
      a = !0;
    },
    get isCanceled() {
      return i;
    },
    get isPropagationAllowed() {
      return a;
    },
    trigger: n,
    ...o,
  };
}
var gv = N.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        id: i,
        name: a,
        value: o,
        disabled: s = !1,
        onValueChange: c,
        defaultValue: l,
        autoFocus: u = !1,
        style: d,
        ...f
      } = e,
      {
        state: p,
        name: m,
        disabled: h,
        setTouched: g,
        setDirty: _,
        validityData: v,
        setFocused: y,
        setFilled: b,
        validationMode: x,
        validation: S,
      } = Lg(),
      { clearErrors: C, elementRef: w, submitCountRef: T } = zg(),
      E = h || s,
      D = m ?? a,
      O = { ...p, disabled: E },
      { labelId: k } = Kg(),
      A = qg({ id: i }),
      [ee] = av({
        controlled: o,
        default: l,
        name: `FieldControl`,
        state: `value`,
      }),
      te = o !== void 0,
      ne = te ? ee : void 0,
      j = ne == null ? void 0 : String(ne),
      M = ti(() => S.inputRef.current?.value);
    (ov(S.inputRef, A, j, M, !E, a),
      R(() => {
        let e = j ?? S.inputRef.current?.value;
        e !== void 0 && b(e !== ``);
      }, [j, S.inputRef, b]),
      sv(j, () => {
        j !== void 0 && (C(D), _(j !== (v.initialValue ?? ``)), S.change(j));
      }));
    let re = N.useRef(null),
      ie = To();
    return (
      R(() => {
        u && re.current === c_(Ti(re.current)) && y(!0);
      }, [u, y]),
      Gi(`input`, e, {
        ref: [t, re],
        state: O,
        props: [
          {
            id: A,
            disabled: E,
            name: D,
            ref: S.inputRef,
            "aria-labelledby": k,
            autoFocus: u,
            ...(te ? { value: ne } : { defaultValue: l }),
            onChange(e) {
              let t = e.currentTarget.value,
                n = hv(cv, e.nativeEvent);
              (c?.(t, n),
                te ||
                  (_(t !== (v.initialValue ?? ``)),
                  b(t !== ``),
                  !e.nativeEvent.defaultPrevented &&
                    !n.isCanceled &&
                    (C(D), S.change(t))));
            },
            onFocus() {
              y(!0);
            },
            onBlur(e) {
              if ((g(!0), y(!1), x === `onBlur`)) {
                let t = e.currentTarget.value;
                (S.commit(t),
                  te &&
                    queueMicrotask(() => {
                      let e = S.inputRef.current?.value;
                      e !== void 0 &&
                        e !== t &&
                        e !== (v.initialValue ?? ``) &&
                        S.commit(e);
                    }));
              }
            },
            onKeyDown(e) {
              if (e.currentTarget.tagName === `INPUT` && e.key === `Enter`) {
                g(!0);
                let t = e.currentTarget.value,
                  n = e.currentTarget.form;
                if (n && n === w.current && !e.defaultPrevented) {
                  let t = e.currentTarget,
                    n = T.current;
                  ie.start(0, () => {
                    T.current === n && S.commit(t.value);
                  });
                } else S.commit(t);
              }
            },
          },
          f,
          (e) => S.getValidationProps(E, e),
        ],
        stateAttributesMapping: Pg,
      })
    );
  }),
  _v = N.forwardRef(function (e, t) {
    return (0, L.jsx)(gv, { ref: t, ...e });
  });
function vv({ className: e, type: t, ...n }) {
  return (0, L.jsx)(_v, {
    type: t,
    "data-slot": `input`,
    className: Ya(
      `h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40`,
      e,
    ),
    ...n,
  });
}
function yv({ form: e, name: t, label: n, ...r }) {
  let i = e.formState.errors[t];
  return (0, L.jsxs)(Dg, {
    children: [
      (0, L.jsx)(Og, { htmlFor: t, children: n }),
      (0, L.jsx)(vv, { id: t, "aria-invalid": !!i, ...e.register(t), ...r }),
      (0, L.jsx)(kg, { errors: [i] }),
    ],
  });
}
function bv({ file: e, onRename: t, onDone: n }) {
  let r = gc({
      resolver: Ec(Sg),
      mode: `onTouched`,
      defaultValues: { name: e.name },
    }),
    { errors: i, isSubmitting: a } = r.formState;
  async function o(e) {
    try {
      (await t(e.name), n());
    } catch (e) {
      Cg(r, e);
    }
  }
  return (0, L.jsxs)(`form`, {
    onSubmit: r.handleSubmit(o),
    noValidate: !0,
    className: `space-y-2`,
    children: [
      (0, L.jsx)(yv, { form: r, name: `name`, label: `Name`, autoFocus: !0 }),
      (0, L.jsx)(kg, { errors: [i.root] }),
      (0, L.jsxs)(`div`, {
        className: `flex gap-2`,
        children: [
          (0, L.jsx)(Za, {
            type: `submit`,
            size: `sm`,
            disabled: a,
            children: `Save`,
          }),
          (0, L.jsx)(Za, {
            type: `button`,
            variant: `outline`,
            size: `sm`,
            onClick: n,
            children: `Cancel`,
          }),
        ],
      }),
    ],
  });
}
function xv(e, t, n, r) {
  return (
    e.addEventListener(t, n, r),
    () => {
      e.removeEventListener(t, n, r);
    }
  );
}
var Sv = {},
  Cv = {},
  wv = ``;
function Tv(e, t) {
  return Kr(e) ? e : t;
}
function Ev(e, t, n) {
  return /hidden|clip/.test(e.getComputedStyle(Tv(t, n)).overflowY);
}
function Dv(e) {
  if (typeof document > `u`) return !1;
  let t = Ti(e);
  return Br(t).innerWidth - t.documentElement.clientWidth > 0;
}
function Ov(e) {
  if (
    !(
      typeof CSS < `u` &&
      CSS.supports &&
      CSS.supports(`scrollbar-gutter`, `stable`)
    ) ||
    typeof document > `u`
  )
    return !1;
  let t = Ti(e),
    n = t.documentElement,
    r = t.body,
    i = Tv(n, r),
    a = i.style.overflowY,
    o = n.style.scrollbarGutter;
  ((n.style.scrollbarGutter = `stable`), (i.style.overflowY = `scroll`));
  let s = i.offsetWidth;
  i.style.overflowY = `hidden`;
  let c = i.offsetWidth;
  return ((i.style.overflowY = a), (n.style.scrollbarGutter = o), s === c);
}
function kv(e) {
  let t = Ti(e),
    n = t.documentElement,
    r = t.body,
    i = Tv(n, r),
    a = { overflowY: i.style.overflowY, overflowX: i.style.overflowX };
  return (
    Object.assign(i.style, { overflowY: `hidden`, overflowX: `hidden` }),
    () => {
      Object.assign(i.style, a);
    }
  );
}
function Av(e) {
  let t = Ti(e),
    n = t.documentElement,
    r = t.body,
    i = Br(n),
    a = 0,
    o = 0,
    s = !1,
    c = ao.create();
  if (a_ && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
  function l() {
    let t = i.getComputedStyle(n),
      c = i.getComputedStyle(r),
      l = (t.scrollbarGutter || ``).includes(`both-edges`)
        ? `stable both-edges`
        : `stable`;
    ((a = n.scrollTop),
      (o = n.scrollLeft),
      (Sv = {
        scrollbarGutter: n.style.scrollbarGutter,
        overflowY: n.style.overflowY,
        overflowX: n.style.overflowX,
      }),
      (wv = n.style.scrollBehavior),
      (Cv = {
        position: r.style.position,
        height: r.style.height,
        width: r.style.width,
        boxSizing: r.style.boxSizing,
        overflowY: r.style.overflowY,
        overflowX: r.style.overflowX,
        scrollBehavior: r.style.scrollBehavior,
      }));
    let u = n.scrollHeight > n.clientHeight,
      d = n.scrollWidth > n.clientWidth,
      f = t.overflowY === `scroll` || c.overflowY === `scroll`,
      p = t.overflowX === `scroll` || c.overflowX === `scroll`,
      m = Math.max(0, i.innerWidth - r.clientWidth),
      h = Math.max(0, i.innerHeight - r.clientHeight),
      g = parseFloat(c.marginTop) + parseFloat(c.marginBottom),
      _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight),
      v = Tv(n, r);
    ((s = Ov(e)),
      s
        ? ((n.style.scrollbarGutter = l),
          (v.style.overflowY = `hidden`),
          (v.style.overflowX = `hidden`))
        : (Object.assign(n.style, {
            scrollbarGutter: l,
            overflowY: `hidden`,
            overflowX: `hidden`,
          }),
          (u || f) && (n.style.overflowY = `scroll`),
          (d || p) && (n.style.overflowX = `scroll`),
          Object.assign(r.style, {
            position: `relative`,
            height: g || h ? `calc(100dvh - ${g + h}px)` : `100dvh`,
            width: _ || m ? `calc(100vw - ${_ + m}px)` : `100vw`,
            boxSizing: `border-box`,
            overflowY: `hidden`,
            overflowX: `hidden`,
            scrollBehavior: `unset`,
          }),
          (r.scrollTop = a),
          (r.scrollLeft = o),
          n.setAttribute(`data-base-ui-scroll-locked`, ``),
          (n.style.scrollBehavior = `unset`)));
  }
  function u() {
    (Object.assign(n.style, Sv),
      Object.assign(r.style, Cv),
      s ||
        ((n.scrollTop = a),
        (n.scrollLeft = o),
        n.removeAttribute(`data-base-ui-scroll-locked`),
        (n.style.scrollBehavior = wv)));
  }
  function d() {
    (u(), c.request(l));
  }
  l();
  let f = xv(i, `resize`, d);
  return () => {
    (c.cancel(), u(), typeof i.removeEventListener == `function` && f());
  };
}
var jv = new (class {
  lockCount = 0;
  restore = null;
  timeoutLock = wo.create();
  timeoutUnlock = wo.create();
  acquire(e) {
    return (
      (this.lockCount += 1),
      this.lockCount === 1 &&
        this.restore === null &&
        this.timeoutLock.start(0, () => this.lock(e)),
      this.release
    );
  }
  release = () => {
    (--this.lockCount,
      this.lockCount === 0 &&
        this.restore &&
        this.timeoutUnlock.start(0, this.unlock));
  };
  unlock = () => {
    this.lockCount === 0 &&
      this.restore &&
      (this.restore?.(), (this.restore = null));
  };
  lock(e) {
    if (this.lockCount === 0 || this.restore !== null) return;
    let t = Ti(e),
      n = t.documentElement,
      r = t.body,
      i = Br(n);
    if (Ev(i, n, r)) {
      let t = new i.MutationObserver(() => {
          Ev(i, n, r) || (t.disconnect(), (this.restore = null), this.lock(e));
        }),
        a = { attributes: !0 };
      (t.observe(n, a), t.observe(r, a), (this.restore = () => t.disconnect()));
      return;
    }
    let a = e_ || !Dv(e);
    this.restore = a ? kv(e) : Av(e);
  }
})();
function Mv(e = !0, t = null) {
  R(() => {
    if (e) return jv.acquire(t);
  }, [e, t]);
}
function Nv(...e) {
  return () => {
    for (let t = 0; t < e.length; t += 1) {
      let n = e[t];
      n && n();
    }
  };
}
function Pv(e) {
  let t = Qr(Fv, e).current;
  return ((t.next = e), R(t.effect), t);
}
function Fv(e) {
  let t = {
    current: e,
    next: e,
    effect: () => {
      t.current = t.next;
    },
  };
  return t;
}
var Iv = {
    clipPath: `inset(50%)`,
    overflow: `hidden`,
    whiteSpace: `nowrap`,
    border: 0,
    padding: 0,
    width: 1,
    height: 1,
    margin: -1,
  },
  Lv = { ...Iv, position: `fixed`, top: 0, left: 0 };
({ ...Iv });
var Rv = N.forwardRef(function (e, t) {
  let [n, r] = N.useState();
  R(() => {
    o_ && a_ && r(`button`);
  }, []);
  let i = { tabIndex: 0, role: n };
  return (0, L.jsx)(`span`, {
    ...e,
    ref: t,
    style: Lv,
    "aria-hidden": !n || void 0,
    ...i,
    "data-base-ui-focus-guard": ``,
  });
});
function zv(e) {
  return `data-base-ui-${e}`;
}
var Bv = 0;
function Vv(e, t = {}) {
  let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
  cancelAnimationFrame(Bv);
  function a() {
    (!i || i()) && e?.focus({ preventScroll: n });
  }
  if (r) return (a(), zi);
  let o = requestAnimationFrame(a);
  return (
    (Bv = o),
    () => {
      Bv === o && (cancelAnimationFrame(o), (Bv = 0));
    }
  );
}
var Hv = { inert: new WeakMap(), "aria-hidden": new WeakMap() },
  Uv = `data-base-ui-inert`,
  Wv = { inert: new WeakSet(), "aria-hidden": new WeakSet() },
  Gv = new WeakMap(),
  Kv = 0;
function qv(e) {
  return Wv[e];
}
function Jv(e) {
  return e ? (Gr(e) ? e.host : Jv(e.parentNode)) : null;
}
var Yv = (e, t) =>
    t
      .map((t) => {
        if (e.contains(t)) return t;
        let n = Jv(t);
        return e.contains(n) ? n : null;
      })
      .filter((e) => e != null),
  Xv = (e) => {
    let t = new Set();
    return (
      e.forEach((e) => {
        let n = e;
        for (; n && !t.has(n);) (t.add(n), (n = n.parentNode));
      }),
      t
    );
  },
  Zv = (e, t, n) => {
    let r = [],
      i = (e) => {
        e &&
          !n.has(e) &&
          Array.from(e.children).forEach((e) => {
            zr(e) !== `script` && (t.has(e) ? i(e) : r.push(e));
          });
      };
    return (i(e), r);
  };
function Qv(e, t, n, r, { mark: i = !0 }) {
  let a = null;
  r ? (a = `inert`) : n && (a = `aria-hidden`);
  let o = null,
    s = null,
    c = Yv(t, e),
    l = i ? Zv(t, Xv(c), new Set(c)) : [],
    u = [],
    d = [];
  if (a) {
    let e = Hv[a],
      n = qv(a);
    ((s = n), (o = e));
    let r = Yv(t, Array.from(t.querySelectorAll(`[aria-live]`))),
      i = c.concat(r);
    Zv(t, Xv(i), new Set(i)).forEach((t) => {
      let r = t.getAttribute(a),
        i = r !== null && r !== `false`,
        o = (e.get(t) || 0) + 1;
      (e.set(t, o),
        u.push(t),
        o === 1 && i && n.add(t),
        i || t.setAttribute(a, a === `inert` ? `` : `true`));
    });
  }
  return (
    i &&
      l.forEach((e) => {
        let t = (Gv.get(e) || 0) + 1;
        (Gv.set(e, t), d.push(e), t === 1 && e.setAttribute(Uv, ``));
      }),
    (Kv += 1),
    () => {
      (o &&
        u.forEach((e) => {
          let t = (o.get(e) || 0) - 1;
          (o.set(e, t),
            t || (!s?.has(e) && a && e.removeAttribute(a), s?.delete(e)));
        }),
        i &&
          d.forEach((e) => {
            let t = (Gv.get(e) || 0) - 1;
            (Gv.set(e, t), t || e.removeAttribute(Uv));
          }),
        --Kv,
        Kv ||
          ((Hv.inert = new WeakMap()),
          (Hv[`aria-hidden`] = new WeakMap()),
          (Wv.inert = new WeakSet()),
          (Wv[`aria-hidden`] = new WeakSet()),
          (Gv = new WeakMap())));
    }
  );
}
function $v(e, t = {}) {
  let { ariaHidden: n = !1, inert: r = !1, mark: i = !0 } = t,
    a = Ti(e[0]).body;
  return Qv(e, a, n, r, { mark: i });
}
var ey = `data-base-ui-click-trigger`,
  ty = { clipPath: `inset(50%)`, position: `fixed`, top: 0, left: 0 },
  ny = N.createContext(null),
  ry = () => N.useContext(ny),
  iy = zv(`portal`);
function ay(e = {}) {
  let { ref: t, container: n, componentProps: r = Vi, elementProps: i } = e,
    a = Ug(),
    o = ry()?.portalNode,
    [s, c] = N.useState(null),
    [l, u] = N.useState(null),
    d = ti((e) => {
      e !== null && u(e);
    }),
    f = N.useRef(null);
  R(() => {
    if (n === null) {
      f.current && ((f.current = null), u(null), c(null));
      return;
    }
    let e = (n && (Hr(n) ? n : n.current)) ?? o ?? document.body;
    e == null
      ? f.current && ((f.current = null), u(null), c(null))
      : f.current !== e && ((f.current = e), u(null), c(e));
  }, [n, o]);
  let p = Gi(`div`, r, { ref: [t, d], props: [{ id: a, [iy]: `` }, i] }),
    m = s && p ? uo.createPortal(p, s) : null;
  return {
    node: l,
    nodeId: N.isValidElement(p) ? p.props.id : void 0,
    subtree: m,
  };
}
var oy = N.forwardRef(function (e, t) {
  let {
      render: n,
      className: r,
      style: i,
      children: a,
      container: o,
      portalOwnerRole: s,
      ...c
    } = e,
    {
      node: l,
      nodeId: u,
      subtree: d,
    } = ay({ container: o, ref: t, componentProps: e, elementProps: c }),
    f = N.useRef(null),
    p = N.useRef(null),
    m = N.useRef(null),
    h = N.useRef(null),
    [g, _] = N.useState(null),
    v = N.useRef(!1),
    y = g?.modal,
    b = g?.open,
    x = !!g && !g.modal && g.open && !!l;
  (N.useEffect(() => {
    if (!l || y) return;
    function e(e) {
      l &&
        e.relatedTarget &&
        nv(e) &&
        (e.type === `focusin`
          ? (v.current &&= (iv(l), !1))
          : (rv(l), (v.current = !0)));
    }
    return Nv(xv(l, `focusin`, e, !0), xv(l, `focusout`, e, !0));
  }, [l, y]),
    R(() => {
      l && b === !0 && v.current && (iv(l), (v.current = !1));
    }, [b, l]));
  let S = N.useMemo(
    () => ({
      beforeOutsideRef: f,
      afterOutsideRef: p,
      beforeInsideRef: m,
      afterInsideRef: h,
      portalNode: l,
      setFocusManagerState: _,
    }),
    [l],
  );
  return (0, L.jsxs)(N.Fragment, {
    children: [
      d,
      (0, L.jsxs)(ny.Provider, {
        value: S,
        children: [
          x &&
            l &&
            (0, L.jsx)(Rv, {
              "data-type": `outside`,
              ref: f,
              onFocus: (e) => {
                nv(e, l)
                  ? m.current?.focus()
                  : tv(g ? g.domReference : null)?.focus();
              },
            }),
          x && l && (0, L.jsx)(`span`, { role: s, "aria-owns": u, style: ty }),
          l && uo.createPortal(a, l),
          x &&
            l &&
            (0, L.jsx)(Rv, {
              "data-type": `outside`,
              ref: p,
              onFocus: (e) => {
                nv(e, l)
                  ? h.current?.focus()
                  : (ev(g ? g.domReference : null)?.focus(),
                    g?.closeOnFocusOut &&
                      g?.onOpenChange(!1, hv(`focus-out`, e.nativeEvent)));
              },
            }),
        ],
      }),
    ],
  });
});
function sy() {
  let e = new Map();
  return {
    emit(t, n) {
      e.get(t)?.forEach((e) => e(n));
    },
    on(t, n) {
      (e.has(t) || e.set(t, new Set()), e.get(t).add(n));
    },
    off(t, n) {
      e.get(t)?.delete(n);
    },
  };
}
var cy = N.createContext(null),
  ly = N.createContext(null),
  uy = () => N.useContext(cy)?.id || null,
  dy = (e) => {
    let t = N.useContext(ly);
    return e ?? t;
  };
function fy(e, t) {
  let n = Br(u_(e));
  return e instanceof n.KeyboardEvent
    ? `keyboard`
    : e instanceof n.FocusEvent
      ? t || `keyboard`
      : `pointerType` in e
        ? e.pointerType || `keyboard`
        : `touches` in e
          ? `touch`
          : e instanceof n.MouseEvent
            ? t || (e.detail === 0 ? `keyboard` : `mouse`)
            : ``;
}
var py = 20,
  my = [];
function hy() {
  my = my.filter((e) => e.deref()?.isConnected);
}
function gy(e) {
  (hy(),
    e &&
      zr(e) !== `body` &&
      (my.push(new WeakRef(e)), my.length > py && (my = my.slice(-20))));
}
function _y() {
  return (hy(), my[my.length - 1]?.deref());
}
function vy(e) {
  return e ? (X_(e) ? e : Q_(e)[0] || e) : null;
}
function yy(e) {
  if (
    (e.hasAttribute(`tabindex`) && !e.hasAttribute(`data-tabindex`)) ||
    !e.getAttribute(`role`)?.includes(`dialog`)
  )
    return;
  let t = Z_(e).filter((e) => {
      let t = e.getAttribute(`data-tabindex`) || ``;
      return X_(e) || (e.hasAttribute(`data-tabindex`) && !t.startsWith(`-`));
    }),
    n = e.getAttribute(`tabindex`);
  t.length === 0
    ? n !== `0` &&
      (e.setAttribute(`tabindex`, `0`), e.setAttribute(`data-tabindex`, `0`))
    : (n !== `-1` ||
        (e.hasAttribute(`data-tabindex`) &&
          e.getAttribute(`data-tabindex`) !== `-1`)) &&
      (e.setAttribute(`tabindex`, `-1`), e.setAttribute(`data-tabindex`, `-1`));
}
function by(e) {
  let {
      context: t,
      children: n,
      disabled: r = !1,
      initialFocus: i = !0,
      returnFocus: a = !0,
      restoreFocus: o = !1,
      modal: s = !0,
      closeOnFocusOut: c = !0,
      openInteractionType: l = ``,
      nextFocusableElement: u,
      previousFocusableElement: d,
      beforeContentFocusGuardRef: f,
      externalTree: p,
      getInsideElements: m,
    } = e,
    h = `rootStore` in t ? t.rootStore : t,
    g = h.useState(`open`),
    _ = h.useState(`domReferenceElement`),
    v = h.useState(`floatingElement`),
    { events: y, dataRef: b } = h.context,
    x = ti(() => b.current.floatingContext?.nodeId),
    S = i === !1,
    C = T_(_) && S,
    w = Pv(i),
    T = Pv(a),
    E = Pv(l),
    D = Pv(g),
    O = dy(p),
    k = ry(),
    A = N.useRef(!1),
    ee = N.useRef(!1),
    te = N.useRef(!1),
    ne = N.useRef(null),
    j = N.useRef(``),
    M = N.useRef(``),
    re = N.useRef(null),
    ie = N.useRef(null),
    ae = Ai(re, f, k?.beforeInsideRef),
    oe = Ai(ie, k?.afterInsideRef),
    se = To(),
    ce = To(),
    le = oo(),
    ue = k != null,
    P = E_(v),
    de = ti((e = P) => (e ? Q_(e) : [])),
    fe = ti(() => m?.().filter((e) => e != null) ?? []);
  (N.useEffect(() => {
    if (r || !s) return;
    function e(e) {
      e.key === `Tab` && l_(P, c_(Ti(P))) && de().length === 0 && !C && k_(e);
    }
    return xv(Ti(P), `keydown`, e);
  }, [r, P, s, C, de]),
    N.useEffect(() => {
      if (r || !g) return;
      let e = Ti(P);
      function t() {
        te.current = !1;
      }
      function n(e) {
        let t = u_(e),
          n = fe(),
          r =
            l_(v, t) ||
            l_(_, t) ||
            l_(k?.portalNode, t) ||
            n.some((e) => e === t || l_(e, t));
        ((te.current = !r),
          (M.current = e.pointerType || `keyboard`),
          t?.closest(`[data-base-ui-click-trigger]`) &&
            ((ee.current = !0),
            ce.start(0, () => {
              ee.current = !1;
            })));
      }
      function i() {
        M.current = `keyboard`;
      }
      return Nv(
        xv(e, `pointerdown`, n, !0),
        xv(e, `pointerup`, t, !0),
        xv(e, `pointercancel`, t, !0),
        xv(e, `keydown`, i, !0),
        t,
      );
    }, [r, v, _, P, g, k, ce, fe]),
    N.useEffect(() => {
      if (r || !c) return;
      let e = Ti(P);
      function t() {
        ((ee.current = !0),
          ce.start(0, () => {
            ee.current = !1;
          }));
      }
      function n(e) {
        let t = u_(e);
        X_(t) && (ne.current = t);
      }
      function i(t) {
        let n = t.relatedTarget,
          r = t.currentTarget,
          i = u_(t);
        (s && n == null && i != null && l_(v, i) && gy(i),
          queueMicrotask(() => {
            let a = x(),
              c = h.context.triggerElements,
              l = fe(),
              f =
                n?.hasAttribute(zv(`focus-guard`)) &&
                [
                  re.current,
                  ie.current,
                  k?.beforeInsideRef.current,
                  k?.afterInsideRef.current,
                  k?.beforeOutsideRef.current,
                  k?.afterOutsideRef.current,
                  so(d),
                  so(u),
                ].includes(n),
              p = !(
                l_(_, n) ||
                l_(v, n) ||
                l_(n, v) ||
                l_(k?.portalNode, n) ||
                l.some((e) => e === n || l_(e, n)) ||
                c.hasMatchingElement((e) => l_(e, n)) ||
                f ||
                (O &&
                  (D_(O.nodesRef.current, a).find(
                    (e) =>
                      l_(e.context?.elements.floating, n) ||
                      l_(e.context?.elements.domReference, n),
                  ) ||
                    O_(O.nodesRef.current, a).find(
                      (e) =>
                        [
                          e.context?.elements.floating,
                          E_(e.context?.elements.floating),
                        ].includes(n) || e.context?.elements.domReference === n,
                    )))
              );
            if (
              (r === _ && P && yy(P),
              o && r !== _ && !I_(i) && c_(e) === e.body)
            ) {
              if (Wr(P) && (P.focus(), o === `popup`)) {
                le.request(() => {
                  P.focus();
                });
                return;
              }
              let e = de(),
                t = ne.current,
                n = (t && e.includes(t) ? t : null) || e[e.length - 1] || P;
              Wr(n) && n.focus();
            }
            b.current.insideReactTree
              ? (b.current.insideReactTree = !1)
              : (C || !s) &&
                n &&
                p &&
                !ee.current &&
                (C || n !== _y()) &&
                ((A.current = !0), h.setOpen(!1, hv(fv, t)));
          }));
      }
      function a() {
        te.current ||
          ((b.current.insideReactTree = !0),
          se.start(0, () => {
            b.current.insideReactTree = !1;
          }));
      }
      let l = Wr(_) ? _ : null;
      if (v || l)
        return Nv(
          l && xv(l, `focusout`, i),
          l && xv(l, `pointerdown`, t),
          v && xv(v, `focusin`, n),
          v && xv(v, `focusout`, i),
          v && k && xv(v, `focusout`, a, !0),
        );
    }, [r, _, v, P, s, O, k, h, c, o, de, C, x, b, se, ce, le, u, d, fe]),
    N.useEffect(() => {
      if (r || !v || !g) return;
      let e = Array.from(
          k?.portalNode?.querySelectorAll(`[${zv(`portal`)}]`) || [],
        ),
        t = (O ? O_(O.nodesRef.current, x()) : []).find((e) =>
          T_(e.context?.elements.domReference || null),
        )?.context?.elements.domReference,
        n = $v(
          [
            v,
            ...e,
            re.current,
            ie.current,
            k?.beforeOutsideRef.current,
            k?.afterOutsideRef.current,
            ...fe(),
            t,
            so(d),
            so(u),
            C ? _ : null,
          ].filter((e) => e != null),
          { ariaHidden: s || C, mark: !1 },
        ),
        i = $v([v, ...e].filter((e) => e != null));
      return () => {
        (i(), n());
      };
    }, [g, r, _, v, s, k, C, O, x, u, d, fe]),
    R(() => {
      if (!g || r || !Wr(P)) return;
      ((j.current = ``), (M.current = ``));
      let e = Ti(P),
        t = c_(e);
      queueMicrotask(() => {
        let n = w.current,
          r = typeof n == `function` ? n(E.current || ``) : n;
        if (r === void 0 || r === !1 || l_(P, t)) return;
        let i = null,
          a = () => ((i ??= de(P)), i[0] || P),
          o;
        ((o = r === !0 || r === null ? a() : so(r)), (o ||= a()));
        let s = l_(P, c_(e));
        Vv(o, {
          preventScroll: o === P,
          shouldFocus() {
            if (!D.current) return !1;
            if (s) return !0;
            let t = c_(e);
            return !(t !== o && l_(P, t));
          },
        });
      });
    }, [r, g, P, de, w, E, D]),
    R(() => {
      if (r || !P) return;
      let e = Ti(P),
        t = c_(e),
        n = E.current == null;
      gy(t);
      function i(e) {
        if (
          (e.open || (j.current = fy(e.nativeEvent, M.current)),
          e.reason === `trigger-hover` &&
            e.nativeEvent.type === `mouseleave` &&
            (A.current = !0),
          e.reason === `outside-press`)
        ) {
          if (e.nested) A.current = !1;
          else if (j_(e.nativeEvent) || M_(e.nativeEvent)) A.current = !1;
          else {
            let e = !1;
            (Ti(P)
              .createElement(`div`)
              .focus({
                get preventScroll() {
                  return ((e = !0), !1);
                },
              }),
              e ? (A.current = !1) : (A.current = !0));
          }
        }
      }
      y.on(`openchange`, i);
      function a(e) {
        let r = T.current,
          i = typeof r == `function` ? r(e) : r;
        if (i === void 0 || i === !1) return null;
        i === null && (i = !0);
        let a = _?.isConnected ? _ : null,
          o = t?.isConnected && zr(t) !== `body` ? t : null,
          s = n ? o || a : a || o;
        return (
          (s ||= _y() || null),
          typeof i == `boolean` ? s : so(i) || s || null
        );
      }
      return () => {
        y.off(`openchange`, i);
        let t = c_(e),
          n = fe(),
          r =
            l_(v, t) ||
            n.some((e) => e === t || l_(e, t)) ||
            (O &&
              D_(O.nodesRef.current, x(), !1).some((e) =>
                l_(e.context?.elements.floating, t),
              )),
          o = T.current,
          s = j.current,
          c = a(s);
        queueMicrotask(() => {
          let n = vy(c),
            i = typeof o != `boolean`;
          if (o && !A.current && Wr(n) && (i || n === t || t === e.body || r)) {
            let e = { preventScroll: !0 };
            (s === `keyboard` && (e.focusVisible = !0), n.focus(e));
          }
          A.current = !1;
        });
      };
    }, [r, v, P, T, E, y, O, _, x, fe]),
    R(() => {
      if (!a_ || g || !v) return;
      let e = c_(Ti(v));
      Wr(e) && w_(e) && l_(v, e) && e.blur();
    }, [g, v]),
    R(() => {
      if (!r && k)
        return (
          k.setFocusManagerState({
            modal: s,
            closeOnFocusOut: c,
            open: g,
            onOpenChange: h.setOpen,
            domReference: _,
          }),
          () => {
            k.setFocusManagerState(null);
          }
        );
    }, [r, k, s, g, h, c, _]),
    R(() => {
      if (!r && P)
        return (
          yy(P),
          () => {
            queueMicrotask(hy);
          }
        );
    }, [r, P]));
  let pe = !r && (!s || !C) && (ue || s);
  return (0, L.jsxs)(N.Fragment, {
    children: [
      pe &&
        (0, L.jsx)(Rv, {
          "data-type": `inside`,
          ref: ae,
          onFocus: (e) => {
            if (s) {
              let e = de();
              Vv(e[e.length - 1]);
            } else
              k?.portalNode &&
                ((A.current = !1),
                nv(e, k.portalNode)
                  ? ev(_)?.focus()
                  : so(d ?? k.beforeOutsideRef)?.focus());
          },
        }),
      n,
      pe &&
        (0, L.jsx)(Rv, {
          "data-type": `inside`,
          ref: oe,
          onFocus: (e) => {
            s
              ? Vv(de()[0])
              : k?.portalNode &&
                (c && (A.current = !0),
                nv(e, k.portalNode)
                  ? tv(_)?.focus()
                  : so(u ?? k.afterOutsideRef)?.focus());
          },
        }),
    ],
  });
}
function xy(e, t = {}) {
  let {
      enabled: n = !0,
      event: r = `click`,
      toggle: i = !0,
      ignoreMouse: a = !1,
      stickIfOpen: o = !0,
      touchOpenDelay: s = 0,
      reason: c = lv,
    } = t,
    l = `rootStore` in e ? e.rootStore : e,
    u = l.context.dataRef,
    d = N.useRef(void 0),
    f = oo(),
    p = To(),
    m = N.useMemo(() => {
      function e(e, t, n, r) {
        let i = hv(c, t, n);
        e && r === `touch` && s > 0
          ? p.start(s, () => {
              l.setOpen(!0, i);
            })
          : l.setOpen(e, i);
      }
      function t(e, t, n) {
        let r = u.current.openEvent,
          a = l.select(`domReferenceElement`) !== t;
        return (e && a) || !e || !i ? !0 : r && o ? !n(r.type) : !1;
      }
      return {
        onPointerDown(e) {
          d.current =
            N_(e.pointerType, !0) && M_(e.nativeEvent)
              ? `virtual`
              : e.pointerType;
        },
        onMouseDown(n) {
          let i = d.current,
            o = n.nativeEvent,
            s = l.select(`open`);
          if (n.button !== 0 || r === `click` || (N_(i, !0) && a)) return;
          let c = t(
              s,
              n.currentTarget,
              (e) => e === `click` || e === `mousedown`,
            ),
            u = u_(o);
          if (w_(u)) {
            e(c, o, u, i);
            return;
          }
          let p = n.currentTarget;
          f.request(() => {
            e(c, o, p, i);
          });
        },
        onClick(n) {
          if (r === `mousedown-only`) return;
          let i = d.current;
          r === `mousedown` && i
            ? (d.current = void 0)
            : (N_(i, !0) && a) ||
              e(
                t(
                  l.select(`open`),
                  n.currentTarget,
                  (e) =>
                    e === `click` ||
                    e === `mousedown` ||
                    e === `keydown` ||
                    e === `keyup`,
                ),
                n.nativeEvent,
                n.currentTarget,
                i,
              );
        },
        onKeyDown() {
          d.current = void 0;
        },
      };
    }, [u, r, a, c, l, o, i, f, p, s]);
  return N.useMemo(() => (n ? { reference: m } : Vi), [n, m]);
}
function Sy() {
  return !1;
}
function Cy(e) {
  return {
    escapeKey: typeof e == `boolean` ? e : (e?.escapeKey ?? !1),
    outsidePress: typeof e == `boolean` ? e : (e?.outsidePress ?? !0),
  };
}
function wy(e, t = {}) {
  let {
      enabled: n = !0,
      escapeKey: r = !0,
      outsidePress: i = !0,
      outsidePressEvent: a = `sloppy`,
      referencePress: o = Sy,
      bubbles: s,
      externalTree: c,
    } = t,
    l = `rootStore` in e ? e.rootStore : e,
    u = l.useState(`open`),
    d = l.useState(`floatingElement`),
    { dataRef: f, events: p } = l.context,
    m = dy(c),
    h = ti(typeof i == `function` ? i : () => !1),
    g = typeof i == `function` ? h : i,
    _ = g !== !1,
    v = ti(() => a),
    { escapeKey: y, outsidePress: b } = Cy(s),
    x = N.useRef(!1),
    S = N.useRef(!1),
    C = N.useRef(!1),
    w = N.useRef(!1),
    T = N.useRef(!1),
    E = N.useRef(``),
    D = N.useRef(null),
    O = To(),
    k = To(),
    A = ti(() => {
      (k.clear(), (f.current.insideReactTree = !1));
    }),
    ee = ti((e) => {
      let t = f.current.floatingContext?.nodeId;
      return (m ? D_(m.nodesRef.current, t) : []).some(
        (t) => t.context?.open && !t.context.dataRef.current[e],
      );
    }),
    te = ti(
      (e) =>
        S_(e, l.select(`floatingElement`)) ||
        S_(e, l.select(`domReferenceElement`)),
    ),
    ne = ti((e) => {
      o() && l.setOpen(!1, hv(lv, e.nativeEvent));
    }),
    j = ti((e) => {
      if (
        !u ||
        !n ||
        !r ||
        e.key !== `Escape` ||
        T.current ||
        (!y && ee(`__escapeKeyBubbles`))
      )
        return;
      let t = hv(pv, A_(e) ? e.nativeEvent : e);
      (l.setOpen(!1, t),
        t.isCanceled || e.preventDefault(),
        !y && !t.isPropagationAllowed && e.stopPropagation());
    }),
    M = ti(() => {
      ((f.current.insideReactTree = !0), k.start(0, A));
    }),
    re = ti((e) => {
      if (!u || !n || e.button !== 0) return;
      let t = u_(e.nativeEvent);
      l_(l.select(`floatingElement`), t) &&
        (x.current || ((x.current = !0), (S.current = !1)));
    }),
    ie = ti((e) => {
      u &&
        n &&
        (e.defaultPrevented || e.nativeEvent.defaultPrevented) &&
        x.current &&
        (S.current = !0);
    });
  (N.useEffect(() => {
    function e(e) {
      e.open || (w.current = !1);
    }
    return (
      p.on(`openchange`, e),
      () => {
        p.off(`openchange`, e);
      }
    );
  }, [p]),
    N.useEffect(() => {
      if (!u || !n) return (u || (w.current = !1), A);
      ((f.current.__escapeKeyBubbles = y),
        (f.current.__outsidePressBubbles = b));
      let e = new wo(),
        t = new wo(),
        i = Ti(d);
      function a() {
        (e.clear(), (T.current = !0));
      }
      function o() {
        e.start(a_ ? 5 : 0, () => {
          T.current = !1;
        });
      }
      function s() {
        ((C.current = !0),
          t.start(0, () => {
            C.current = !1;
          }));
      }
      function c() {
        ((x.current = !1), (S.current = !1));
      }
      function p() {
        let e = E.current,
          t = e === `pen` || !e ? `mouse` : e,
          n = v(),
          r = typeof n == `function` ? n() : n;
        return typeof r == `string` ? r : r[t];
      }
      function h(e) {
        let t = p();
        return (
          (t === `intentional` && e.type !== `click`) ||
          (t === `sloppy` && e.type === `click`)
        );
      }
      function k(e) {
        let t = f.current.floatingContext?.nodeId,
          n =
            m &&
            D_(m.nodesRef.current, t).some((t) =>
              S_(e, t.context?.elements.floating),
            );
        return te(e) || n;
      }
      function ne(e) {
        if (h(e)) {
          (e.type !== `click` && !te(e) && (t.clear(), (C.current = !1)), A());
          return;
        }
        if (f.current.insideReactTree) {
          A();
          return;
        }
        let n = u_(e),
          r = `[${zv(`inert`)}]`,
          i = Ur(n) ? n.getRootNode() : null,
          a = Array.from(
            (Gr(i) ? i : Ti(l.select(`floatingElement`))).querySelectorAll(r),
          ),
          o = l.context.triggerElements;
        if (n && (o.hasElement(n) || o.hasMatchingElement((e) => l_(e, n))))
          return;
        let s = Ur(n) ? n : null;
        for (; s && !qr(s);) {
          let e = Yr(s);
          if (qr(e) || !Ur(e)) break;
          s = e;
        }
        if (!(
          a.length &&
          Ur(n) &&
          !C_(n) &&
          !l_(n, l.select(`floatingElement`)) &&
          a.every((e) => !l_(s, e))
        )) {
          if (Wr(n) && !(`touches` in e)) {
            let t = qr(n),
              r = Jr(n),
              i = /auto|scroll/,
              a = t || i.test(r.overflowX),
              o = t || i.test(r.overflowY),
              s = a && n.clientWidth > 0 && n.scrollWidth > n.clientWidth,
              c = o && n.clientHeight > 0 && n.scrollHeight > n.clientHeight,
              l = r.direction === `rtl`,
              u =
                c &&
                (l
                  ? e.offsetX <= n.offsetWidth - n.clientWidth
                  : e.offsetX > n.clientWidth),
              d = s && e.offsetY > n.clientHeight;
            if (u || d) return;
          }
          if (!k(e)) {
            if (p() === `intentional`) {
              if (e.detail !== 0 && !j_(e) && !w.current) return;
              if (C.current) {
                (t.clear(), (C.current = !1));
                return;
              }
            }
            (typeof g == `function` && !g(e)) ||
              ee(`__outsidePressBubbles`) ||
              (l.setOpen(!1, hv(uv, e)), A());
          }
        }
      }
      function M(e) {
        p() === `sloppy` &&
          e.pointerType !== `touch` &&
          l.select(`open`) &&
          n &&
          !te(e) &&
          ne(e);
      }
      function re(e) {
        if (p() !== `sloppy` || !l.select(`open`) || !n || te(e)) return;
        let t = e.touches[0];
        t &&
          ((D.current = {
            startTime: Date.now(),
            startX: t.clientX,
            startY: t.clientY,
            dismissOnTouchEnd: !1,
            dismissOnMouseDown: !0,
          }),
          O.start(1e3, () => {
            D.current &&
              ((D.current.dismissOnTouchEnd = !1),
              (D.current.dismissOnMouseDown = !1));
          }));
      }
      function ie(e, t) {
        let n = u_(e);
        if (!n) return;
        let r = xv(n, e.type, () => {
          (t(e), r());
        });
      }
      function N(e) {
        ((E.current = `touch`), ie(e, re));
      }
      function ae(e) {
        (O.clear(),
          e.type === `pointerdown` &&
            (e.button === 0 && (w.current = !0), (E.current = e.pointerType)),
          (e.type !== `mousedown` ||
            !D.current ||
            D.current.dismissOnMouseDown) &&
            ie(e, (e) => {
              e.type === `pointerdown` ? M(e) : ne(e);
            }));
      }
      function oe(e) {
        if ((e.type === `pointercancel` && (w.current = !1), !x.current))
          return;
        let n = S.current;
        (c(),
          p() === `intentional` &&
            (e.type === `pointercancel`
              ? n && s()
              : k(e) ||
                (n
                  ? s()
                  : (typeof g != `function` || g(e)) &&
                    (t.clear(), (C.current = !0), A()))));
      }
      function se(e) {
        if (p() !== `sloppy` || !D.current || te(e)) return;
        let t = e.touches[0];
        if (!t) return;
        let n = Math.abs(t.clientX - D.current.startX),
          r = Math.abs(t.clientY - D.current.startY),
          i = Math.sqrt(n * n + r * r);
        (i > 5 && (D.current.dismissOnTouchEnd = !0),
          i > 10 && (ne(e), O.clear(), (D.current = null)));
      }
      function ce(e) {
        ie(e, se);
      }
      function le(e) {
        p() === `sloppy` &&
          D.current &&
          !te(e) &&
          (D.current.dismissOnTouchEnd && ne(e), O.clear(), (D.current = null));
      }
      function ue(e) {
        ie(e, le);
      }
      let P = Nv(
        r &&
          Nv(
            xv(i, `keydown`, j),
            xv(i, `compositionstart`, a),
            xv(i, `compositionend`, o),
          ),
        _ &&
          Nv(
            xv(i, `click`, ae, !0),
            xv(i, `pointerdown`, ae, !0),
            xv(i, `pointerup`, oe, !0),
            xv(i, `pointercancel`, oe, !0),
            xv(i, `mousedown`, ae, !0),
            xv(i, `mouseup`, oe, !0),
            xv(i, `touchstart`, N, { capture: !0, passive: !0 }),
            xv(i, `touchmove`, ce, { capture: !0, passive: !0 }),
            xv(i, `touchend`, ue, { capture: !0, passive: !0 }),
          ),
      );
      return () => {
        (P(), e.clear(), t.clear(), c(), (C.current = !1), A());
      };
    }, [f, d, r, _, g, u, n, y, b, j, A, v, ee, te, m, l, O]));
  let ae = N.useMemo(
      () => ({ onKeyDown: j, onPointerDown: ne, onClick: ne }),
      [j, ne],
    ),
    oe = N.useMemo(
      () => ({
        onKeyDown: j,
        onPointerDown: ie,
        onMouseDown: ie,
        onClickCapture: M,
        onMouseDownCapture(e) {
          (M(), re(e));
        },
        onPointerDownCapture(e) {
          (M(), re(e));
        },
        onMouseUpCapture: M,
        onTouchEndCapture: M,
        onTouchMoveCapture: M,
      }),
      [j, M, re, ie],
    );
  return N.useMemo(
    () => (n ? { reference: ae, floating: oe, trigger: ae } : {}),
    [n, ae, oe],
  );
}
var Ty = o((e) => {
    var t = u();
    function n(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var r = typeof Object.is == `function` ? Object.is : n,
      i = t.useState,
      a = t.useEffect,
      o = t.useLayoutEffect,
      s = t.useDebugValue;
    function c(e, t) {
      var n = t(),
        r = i({ inst: { value: n, getSnapshot: t } }),
        c = r[0].inst,
        u = r[1];
      return (
        o(
          function () {
            ((c.value = n), (c.getSnapshot = t), l(c) && u({ inst: c }));
          },
          [e, n, t],
        ),
        a(
          function () {
            return (
              l(c) && u({ inst: c }),
              e(function () {
                l(c) && u({ inst: c });
              })
            );
          },
          [e],
        ),
        s(n),
        n
      );
    }
    function l(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !r(e, n);
      } catch {
        return !0;
      }
    }
    function d(e, t) {
      return t();
    }
    var f =
      typeof window > `u` ||
      window.document === void 0 ||
      window.document.createElement === void 0
        ? d
        : c;
    e.useSyncExternalStore =
      t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
  }),
  Ey = o((e, t) => {
    t.exports = Ty();
  }),
  Dy = o((e) => {
    var t = u(),
      n = Ey();
    function r(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var i = typeof Object.is == `function` ? Object.is : r,
      a = n.useSyncExternalStore,
      o = t.useRef,
      s = t.useEffect,
      c = t.useMemo,
      l = t.useDebugValue;
    e.useSyncExternalStoreWithSelector = function (e, t, n, r, u) {
      var d = o(null);
      if (d.current === null) {
        var f = { hasValue: !1, value: null };
        d.current = f;
      } else f = d.current;
      d = c(
        function () {
          function e(e) {
            if (!a) {
              if (((a = !0), (o = e), (e = r(e)), u !== void 0 && f.hasValue)) {
                var t = f.value;
                if (u(t, e)) return (s = t);
              }
              return (s = e);
            }
            if (((t = s), i(o, e))) return t;
            var n = r(e);
            return u !== void 0 && u(t, n) ? ((o = e), t) : ((o = e), (s = n));
          }
          var a = !1,
            o,
            s,
            c = n === void 0 ? null : n;
          return [
            function () {
              return e(t());
            },
            c === null
              ? void 0
              : function () {
                  return e(c());
                },
          ];
        },
        [t, n, r, u],
      );
      var p = a(e, d[0], d[1]);
      return (
        s(
          function () {
            ((f.hasValue = !0), (f.value = p));
          },
          [p],
        ),
        l(p),
        p
      );
    };
  }),
  Oy = o((e, t) => {
    t.exports = Dy();
  }),
  ky = [],
  Ay = void 0;
function jy() {
  return Ay;
}
function My(e) {
  ky.push(e);
}
function Ny(e) {
  let t = (t, n) => {
    let r = Qr(Fy).current,
      i;
    try {
      Ay = r;
      for (let e of ky) e.before(r);
      i = e(t, n);
      for (let e of ky) e.after(r);
      r.didInitialize = !0;
    } finally {
      Ay = void 0;
    }
    return i;
  };
  return ((t.displayName = e.displayName || e.name), t);
}
function Py(e) {
  return N.forwardRef(Ny(e));
}
function Fy() {
  return { didInitialize: !1 };
}
var Iy = Ey(),
  Ly = Oy(),
  Ry = Li(19) ? Vy : Hy;
function zy(e, t, n, r, i) {
  return Ry(e, t, n, r, i);
}
function By(e, t, n, r, i) {
  let a = N.useCallback(() => t(e.getSnapshot(), n, r, i), [e, t, n, r, i]);
  return (0, Iy.useSyncExternalStore)(e.subscribe, a, a);
}
My({
  before(e) {
    ((e.syncIndex = 0),
      e.didInitialize ||
        ((e.syncTick = 1),
        (e.syncHooks = []),
        (e.didChangeStore = !0),
        (e.getSnapshot = () => {
          let t = !1;
          for (let n = 0; n < e.syncHooks.length; n += 1) {
            let r = e.syncHooks[n],
              i = r.selector(r.store.state, r.a1, r.a2, r.a3);
            Object.is(r.value, i) || ((t = !0), (r.value = i));
          }
          return (t && (e.syncTick += 1), e.syncTick);
        })));
  },
  after(e) {
    e.syncHooks.length > 0 &&
      (e.didChangeStore &&
        ((e.didChangeStore = !1),
        (e.subscribe = (t) => {
          let n = new Set();
          for (let t of e.syncHooks) n.add(t.store);
          let r = [];
          for (let e of n) r.push(e.subscribe(t));
          return () => {
            for (let e of r) e();
          };
        })),
      (0, Iy.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
  },
});
function Vy(e, t, n, r, i) {
  let a = jy();
  if (!a) return By(e, t, n, r, i);
  let o = a.syncIndex;
  a.syncIndex += 1;
  let s;
  return (
    a.didInitialize
      ? ((s = a.syncHooks[o]),
        (s.store === e &&
          s.selector === t &&
          Object.is(s.a1, n) &&
          Object.is(s.a2, r) &&
          Object.is(s.a3, i)) ||
          (s.store !== e && (a.didChangeStore = !0),
          (s.store = e),
          (s.selector = t),
          (s.a1 = n),
          (s.a2 = r),
          (s.a3 = i),
          (s.value = t(e.getSnapshot(), n, r, i))))
      : ((s = {
          store: e,
          selector: t,
          a1: n,
          a2: r,
          a3: i,
          value: t(e.getSnapshot(), n, r, i),
        }),
        a.syncHooks.push(s)),
    s.value
  );
}
function Hy(e, t, n, r, i) {
  return (0, Ly.useSyncExternalStoreWithSelector)(
    e.subscribe,
    e.getSnapshot,
    e.getSnapshot,
    (e) => t(e, n, r, i),
  );
}
var Uy = class {
    static create(e) {
      return new this(e);
    }
    constructor(e) {
      ((this.state = e), (this.listeners = new Set()), (this.updateTick = 0));
    }
    subscribe = (e) => (
      this.listeners.add(e),
      () => {
        this.listeners.delete(e);
      }
    );
    getSnapshot = () => this.state;
    setState(e) {
      if (this.state === e) return;
      ((this.state = e), (this.updateTick += 1));
      let t = this.updateTick;
      for (let n of this.listeners) {
        if (t !== this.updateTick) return;
        n(e);
      }
    }
    update(e) {
      for (let t in e)
        if (!Object.is(this.state[t], e[t])) {
          this.setState({ ...this.state, ...e });
          return;
        }
    }
    set(e, t) {
      Object.is(this.state[e], t) || this.setState({ ...this.state, [e]: t });
    }
    notifyAll() {
      let e = { ...this.state };
      this.setState(e);
    }
    use(e, t, n, r) {
      return zy(this, e, t, n, r);
    }
  },
  Wy = class extends Uy {
    constructor(e, t = {}, n) {
      (super(e), (this.context = t), (this.selectors = n));
    }
    useSyncedValue(e, t) {
      N.useDebugValue(e);
      let n = this;
      R(() => {
        n.state[e] !== t && n.set(e, t);
      }, [n, e, t]);
    }
    useSyncedValueWithCleanup(e, t) {
      let n = this;
      R(
        () => (
          n.state[e] !== t && n.set(e, t),
          () => {
            n.set(e, void 0);
          }
        ),
        [n, e, t],
      );
    }
    useSyncedValues(e) {
      let t = this;
      R(() => {
        t.update(e);
      }, [t, ...Object.values(e)]);
    }
    useControlledProp(e, t) {
      N.useDebugValue(e);
      let n = this,
        r = t !== void 0;
      R(() => {
        r && !Object.is(n.state[e], t) && n.setState({ ...n.state, [e]: t });
      }, [n, e, t, r]);
    }
    select(e, t, n, r) {
      let i = this.selectors[e];
      return i(this.state, t, n, r);
    }
    useState(e, t, n, r) {
      return (N.useDebugValue(e), zy(this, this.selectors[e], t, n, r));
    }
    useContextCallback(e, t) {
      N.useDebugValue(e);
      let n = ti(t ?? zi);
      this.context[e] = n;
    }
    useStateSetter(e) {
      let t = N.useRef(void 0);
      return (
        t.current === void 0 &&
          (t.current = (t) => {
            this.set(e, t);
          }),
        t.current
      );
    }
    observe(e, t) {
      let n;
      n = typeof e == `function` ? e : this.selectors[e];
      let r = n(this.state);
      return (
        t(r, r, this),
        this.subscribe((e) => {
          let i = n(e);
          if (!Object.is(r, i)) {
            let e = r;
            ((r = i), t(i, e, this));
          }
        })
      );
    }
  },
  Gy = {
    open: (e) => e.open,
    transitionStatus: (e) => e.transitionStatus,
    domReferenceElement: (e) => e.domReferenceElement,
    referenceElement: (e) => e.positionReference ?? e.referenceElement,
    floatingElement: (e) => e.floatingElement,
    floatingId: (e) => e.floatingId,
  },
  Ky = class extends Wy {
    constructor(e) {
      let {
        syncOnly: t,
        nested: n,
        onOpenChange: r,
        triggerElements: i,
        ...a
      } = e;
      (super(
        {
          ...a,
          positionReference: a.referenceElement,
          domReferenceElement: a.referenceElement,
        },
        {
          onOpenChange: r,
          dataRef: { current: {} },
          events: sy(),
          nested: n,
          triggerElements: i,
        },
        Gy,
      ),
        (this.syncOnly = t));
    }
    syncOpenEvent = (e, t) => {
      (!e || !this.state.open || (t != null && P_(t))) &&
        (this.context.dataRef.current.openEvent = e ? t : void 0);
    };
    dispatchOpenChange = (e, t) => {
      this.syncOpenEvent(e, t.event);
      let n = {
        open: e,
        reason: t.reason,
        nativeEvent: t.event,
        nested: this.context.nested,
        triggerElement: t.trigger,
      };
      this.context.events.emit(`openchange`, n);
    };
    setOpen = (e, t) => {
      (this.syncOnly || this.dispatchOpenChange(e, t),
        this.context.onOpenChange?.(e, t));
    };
  };
function qy(e) {
  let {
      popupStore: t,
      treatPopupAsFloatingElement: n = !1,
      floatingRootContext: r,
      floatingId: i,
      nested: a,
      onOpenChange: o,
    } = e,
    s = t.useState(`open`),
    c = t.useState(`activeTriggerElement`),
    l = t.useState(n ? `popupElement` : `positionerElement`),
    u = t.context.triggerElements,
    d = o,
    f = N.useRef(null);
  r === void 0 &&
    f.current === null &&
    (f.current = new Ky({
      open: s,
      transitionStatus: void 0,
      referenceElement: c,
      floatingElement: l,
      triggerElements: u,
      onOpenChange: d,
      floatingId: i,
      syncOnly: !0,
      nested: a,
    }));
  let p = r ?? f.current;
  return (
    t.useSyncedValue(`floatingId`, i),
    R(() => {
      let e = {
        open: s,
        floatingId: i,
        referenceElement: c,
        floatingElement: l,
      };
      (Ur(c) && (e.domReferenceElement = c),
        p.state.positionReference === p.state.referenceElement &&
          (e.positionReference = c),
        p.update(e));
    }, [s, i, c, l, p]),
    (p.context.onOpenChange = d),
    (p.context.nested = a),
    p
  );
}
var Jy = { tabIndex: -1, [d_]: `` };
function Yy(e) {
  return (t) => t !== `touch` || e.current;
}
function Xy(e, t = !1) {
  let n = Ug(),
    r = uy() != null,
    i = Qr(() => e(n, r)).current;
  return (
    qy({
      popupStore: i,
      treatPopupAsFloatingElement: t,
      floatingRootContext: i.state.floatingRootContext,
      floatingId: n,
      nested: r,
      onOpenChange: i.setOpen,
    }),
    i
  );
}
function Zy({ handle: e, store: t }) {
  return (R(() => e.attachStore(t), [e, t]), null);
}
function Qy(e) {
  let t = e.context.triggerElements.size;
  e.select(`open`) && e.state.triggerCount !== t && e.set(`triggerCount`, t);
}
function $y(e, t) {
  let n = N.useRef(null);
  return ti((r) => {
    let i = n.current;
    if (i !== null) {
      if (i.element === r && i.store === t && i.id === e) return;
      n.current = null;
      let a = i.store;
      a.context.triggerElements.getById(i.id) === i.element &&
        (a.context.triggerElements.delete(i.id), Qy(a));
    }
    r !== null &&
      e !== void 0 &&
      ((n.current = { store: t, id: e, element: r }),
      t.context.triggerElements.add(e, r),
      Qy(t));
  });
}
function eb(e, t, n, r = !1) {
  let i = e.preventUnmountingOnClose;
  t ? (i = !1) : r && (i = !0);
  let a = n?.id ?? null,
    o = e.activeTriggerId,
    s = e.activeTriggerElement;
  return (
    (a || t) && ((o = a), (s = n ?? null)),
    {
      open: t,
      preventUnmountingOnClose: i,
      activeTriggerId: o,
      activeTriggerElement: s,
    }
  );
}
function tb(e, t, n, r) {
  let i = n.useState(`isMountedByTrigger`, e),
    a = $y(e, n),
    o = ti((t) => {
      let i = n.select(`open`),
        a = n.select(`activeTriggerId`);
      if (a === e) {
        let e = { activeTriggerElement: t, ...(i ? r : null) };
        n.update(e);
      } else if (a == null && i) {
        let i = { activeTriggerId: e ?? null, activeTriggerElement: t, ...r };
        n.update(i);
      }
    }),
    s = ti((e) => {
      (a(e), e && o(e));
    });
  return (
    R(() => (s(t.current), () => s(null)), [s, t, n, e]),
    R(() => {
      if (i) {
        let e = { activeTriggerElement: t.current, ...r };
        n.update(e);
      }
    }, [i, n, t, ...Object.values(r)]),
    { registerTrigger: s, isMountedByThisTrigger: i }
  );
}
function nb(e, t = {}) {
  let { closeOnActiveTriggerUnmount: n = !1 } = t,
    r = N.useRef(null),
    i = e.useState(`open`);
  R(() => {
    if (!i) {
      ((r.current = null),
        e.state.triggerCount !== 0 && e.set(`triggerCount`, 0));
      return;
    }
    let t = e.context.triggerElements.size,
      a = {};
    e.state.triggerCount !== t && (a.triggerCount = t);
    let o = e.select(`activeTriggerId`),
      s = null;
    if (o) {
      let t = e.context.triggerElements.getById(o);
      if (t)
        ((r.current = o),
          t !== e.state.activeTriggerElement && (a.activeTriggerElement = t));
      else {
        for (let [t, n] of e.context.triggerElements.entries())
          if (n === e.state.activeTriggerElement) {
            ((a.activeTriggerId = t),
              (a.activeTriggerElement = n),
              (r.current = t));
            break;
          }
        a.activeTriggerId === void 0 &&
          (r.current === o ? (s = o) : (r.current = null));
      }
    } else r.current = null;
    if (!s && !o && t === 1) {
      let t = e.context.triggerElements.entries().next();
      if (!t.done) {
        let [e, n] = t.value;
        ((a.activeTriggerId = e),
          (a.activeTriggerElement = n),
          (r.current = e));
      }
    }
    ((a.triggerCount !== void 0 ||
      a.activeTriggerId !== void 0 ||
      a.activeTriggerElement !== void 0) &&
      e.update(a),
      s &&
        n &&
        queueMicrotask(() => {
          if (
            e.select(`open`) &&
            e.select(`activeTriggerId`) === s &&
            !e.context.triggerElements.getById(s)
          ) {
            let t = hv(cv);
            (e.setOpen(!1, t),
              t.isCanceled ||
                e.update({
                  activeTriggerId: null,
                  activeTriggerElement: null,
                }));
          }
        }));
  }, [
    i,
    e,
    e.useState(`triggerCount`),
    e.useState(`activeTriggerId`),
    e.useState(`activeTriggerElement`),
    n,
  ]);
}
function rb(e, t, n, r) {
  let { mounted: i, setMounted: a, transitionStatus: o } = yo(e, !1, !1, r),
    s = t.useState(`preventUnmountingOnClose`),
    c = !e && s;
  t.useSyncedValues({
    mounted: i,
    transitionStatus: o,
    preventUnmountingOnClose: c,
  });
  let l = ti(() => {
    (a(!1),
      t.update({
        activeTriggerId: null,
        activeTriggerElement: null,
        mounted: !1,
        preventUnmountingOnClose: !1,
      }),
      n?.(),
      t.context.onOpenChangeComplete?.(!1));
  });
  return (
    ho({
      enabled: i && !e && !c,
      open: e,
      ref: t.context.popupRef,
      onComplete() {
        e || l();
      },
    }),
    { forceUnmount: l, transitionStatus: o }
  );
}
function ib(e, t) {
  (e.useSyncedValues(t),
    R(
      () => () => {
        e.update({
          activeTriggerProps: Vi,
          inactiveTriggerProps: Vi,
          popupProps: Vi,
        });
      },
      [e],
    ));
}
function ab(e, t) {
  (R(() => {
    !t && e.state.openMethod !== null && e.set(`openMethod`, null);
  }, [t, e]),
    R(
      () => () => {
        e.state.openMethod !== null && e.set(`openMethod`, null);
      },
      [e],
    ));
}
var ob = class {
  constructor() {
    this.idMap = new Map();
  }
  add(e, t) {
    this.idMap.set(e, t);
  }
  delete(e) {
    this.idMap.delete(e);
  }
  hasElement(e) {
    for (let t of this.idMap.values()) if (t === e) return !0;
    return !1;
  }
  hasMatchingElement(e) {
    for (let t of this.idMap.values()) if (e(t)) return !0;
    return !1;
  }
  getById(e) {
    return this.idMap.get(e);
  }
  entries() {
    return this.idMap.entries();
  }
  elements() {
    return this.idMap.values();
  }
  get size() {
    return this.idMap.size;
  }
};
function sb(e, t, n = !1) {
  return {
    open: !1,
    openProp: void 0,
    mounted: !1,
    transitionStatus: void 0,
    floatingRootContext: new Ky({
      open: !1,
      transitionStatus: void 0,
      floatingElement: null,
      referenceElement: null,
      triggerElements: e,
      floatingId: t,
      syncOnly: !0,
      nested: n,
      onOpenChange: void 0,
    }),
    floatingId: t,
    triggerCount: 0,
    preventUnmountingOnClose: !1,
    payload: void 0,
    activeTriggerId: null,
    activeTriggerElement: null,
    triggerIdProp: void 0,
    popupElement: null,
    positionerElement: null,
    activeTriggerProps: Vi,
    inactiveTriggerProps: Vi,
    popupProps: Vi,
  };
}
var cb = (e) => e.triggerIdProp ?? e.activeTriggerId,
  lb = (e) => e.openProp ?? e.open,
  ub = (e) => (e.popupElement?.id ?? e.floatingId) || void 0;
function db(e, t) {
  return t !== void 0 && lb(e) && cb(e) === t;
}
function fb(e, t) {
  return db(e, t)
    ? !0
    : t !== void 0 && lb(e) && cb(e) == null && e.triggerCount === 1;
}
var pb = {
  open: lb,
  mounted: (e) => e.mounted,
  transitionStatus: (e) => e.transitionStatus,
  floatingRootContext: (e) => e.floatingRootContext,
  triggerCount: (e) => e.triggerCount,
  preventUnmountingOnClose: (e) => e.preventUnmountingOnClose,
  payload: (e) => e.payload,
  activeTriggerId: cb,
  activeTriggerElement: (e) => (e.mounted ? e.activeTriggerElement : null),
  popupId: ub,
  isTriggerActive: (e, t) => t !== void 0 && cb(e) === t,
  isOpenedByTrigger: (e, t) => db(e, t),
  isMountedByTrigger: (e, t) => t !== void 0 && cb(e) === t && e.mounted,
  triggerProps: (e, t) => (t ? e.activeTriggerProps : e.inactiveTriggerProps),
  triggerPopupId: (e, t) => (fb(e, t) ? ub(e) : void 0),
  popupProps: (e) => e.popupProps,
  popupElement: (e) => e.popupElement,
  positionerElement: (e) => e.positionerElement,
};
function mb(e) {
  let t = N.useCallback((t) => (e === void 0 ? zi : e.subscribeStore(t)), [e]),
    n = N.useCallback(() => (e === void 0 ? void 0 : e.store), [e]);
  return (0, Iy.useSyncExternalStore)(t, n, () => e?.serverStore);
}
function hb({ store: e, parentContext: t, isDrawer: n }) {
  let r = e.useState(`open`),
    i = e.useState(`disablePointerDismissal`),
    a = e.useState(`modal`),
    o = e.useState(`popupElement`),
    s = e.useState(`floatingRootContext`),
    [c, l] = N.useState(0),
    [u, d] = N.useState(0),
    f = c === 0,
    p = wy(s, {
      outsidePressEvent() {
        return e.context.internalBackdropRef.current ||
          e.context.backdropRef.current
          ? `intentional`
          : {
              mouse: a === `trap-focus` ? `sloppy` : `intentional`,
              touch: `sloppy`,
            };
      },
      outsidePress(t) {
        if (
          !e.context.outsidePressEnabledRef.current ||
          (`button` in t && t.button !== 0)
        )
          return !1;
        if (`touches` in t) {
          if (t.type === `touchend`) {
            if (t.changedTouches.length !== 1 || t.touches.length !== 0)
              return !1;
          } else if (t.touches.length !== 1) return !1;
        }
        let n = u_(t);
        if (f && !i) {
          if (a) {
            let t = e.context.internalBackdropRef.current,
              r = e.context.backdropRef.current;
            return t || r
              ? t === n ||
                  r === n ||
                  (l_(n, o) && !n?.hasAttribute(`data-base-ui-portal`))
              : !0;
          }
          return !0;
        }
        return !1;
      },
      escapeKey: f,
    });
  return (
    Mv(r && a === !0, o),
    e.useContextCallback(`onNestedDialogOpen`, (e, t) => {
      (l(e), d(t));
    }),
    R(
      () => (
        t?.onNestedDialogOpen &&
          (r
            ? t.onNestedDialogOpen(c + 1, u + +!!n)
            : t.onNestedDialogOpen(0, 0)),
        () => {
          t?.onNestedDialogOpen && r && t.onNestedDialogOpen(0, 0);
        }
      ),
      [n, r, c, u, t],
    ),
    ib(e, {
      activeTriggerProps: p.reference,
      inactiveTriggerProps: p.trigger,
      popupProps: p.floating,
      nestedOpenDialogCount: c,
      nestedOpenDrawerCount: u,
    }),
    null
  );
}
var gb = N.createContext(void 0);
function _b(e) {
  let t = N.useContext(gb);
  if (!e && t === void 0) throw Error(xi(27));
  return t;
}
var vb = {
    ...pb,
    modal: (e) => e.modal,
    nested: (e) => e.nested,
    nestedOpenDialogCount: (e) => e.nestedOpenDialogCount,
    nestedOpenDrawerCount: (e) => e.nestedOpenDrawerCount,
    disablePointerDismissal: (e) => e.disablePointerDismissal,
    openMethod: (e) => e.openMethod,
    descriptionElementId: (e) => e.descriptionElementId,
    titleElementId: (e) => e.titleElementId,
    viewportElement: (e) => e.viewportElement,
    role: (e) => e.role,
  },
  yb = class extends Wy {
    constructor(e, t, n) {
      let r = new ob(),
        i = bb(e, r, t, n);
      super(i, xb(r), vb);
    }
    setOpen = (e, t) => {
      ((t.preventUnmountOnClose = () => {
        this.set(`preventUnmountingOnClose`, !0);
      }),
        !e &&
          t.trigger == null &&
          this.state.activeTriggerId != null &&
          (t.trigger = this.state.activeTriggerElement ?? void 0),
        this.context.onOpenChange?.(e, t),
        t.isCanceled ||
          (this.state.floatingRootContext.dispatchOpenChange(e, t),
          this.update(eb(this.state, e, t.trigger))));
    };
  };
function bb(e, t, n, r = !1) {
  return {
    ...sb(t, n, r),
    modal: !0,
    disablePointerDismissal: !1,
    viewportElement: null,
    descriptionElementId: void 0,
    titleElementId: void 0,
    openMethod: null,
    nested: !1,
    nestedOpenDialogCount: 0,
    nestedOpenDrawerCount: 0,
    role: `dialog`,
    ...e,
  };
}
function xb(e) {
  return {
    popupRef: N.createRef(),
    backdropRef: N.createRef(),
    internalBackdropRef: N.createRef(),
    outsidePressEnabledRef: { current: !0 },
    triggerElements: e,
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
  };
}
function Sb(e, t) {
  let {
      children: n,
      open: r,
      defaultOpen: i = !1,
      onOpenChange: a,
      onOpenChangeComplete: o,
      disablePointerDismissal: s = !1,
      modal: c = !0,
      actionsRef: l,
      handle: u,
      triggerId: d,
      defaultTriggerId: f = null,
    } = t,
    p = e === `drawer`,
    m = e === `alert-dialog`,
    h = m ? !0 : c,
    g = m || s,
    _ = m ? `alertdialog` : `dialog`,
    v = _b(!0),
    y = { modal: h, disablePointerDismissal: g, nested: v != null, role: _ },
    b = Xy(
      (e, t) =>
        new yb(
          { open: i, openProp: r, activeTriggerId: f, triggerIdProp: d, ...y },
          e,
          t,
        ),
      !0,
    );
  (b.useControlledProp(`openProp`, r),
    b.useControlledProp(`triggerIdProp`, d),
    b.useSyncedValues(y),
    b.useContextCallback(`onOpenChange`, a),
    b.useContextCallback(`onOpenChangeComplete`, o));
  let x = b.useState(`open`),
    S = b.useState(`mounted`),
    C = b.useState(`payload`);
  (ab(b, x), nb(b));
  let { forceUnmount: w } = rb(x, b);
  N.useImperativeHandle(
    l,
    () => ({ unmount: w, close: () => b.setOpen(!1, hv(mv)) }),
    [w, b],
  );
  let T = x || S;
  return (0, L.jsxs)(gb.Provider, {
    value: b,
    children: [
      u && (0, L.jsx)(Zy, { handle: u, store: b }),
      T && (0, L.jsx)(hb, { store: b, parentContext: v?.context, isDrawer: p }),
      typeof n == `function` ? n({ payload: C }) : n,
    ],
  });
}
function Cb(e) {
  return Sb(`alert-dialog`, e);
}
var wb = N.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e,
      s = _b(),
      c = s.useState(`open`),
      l = s.useState(`nested`),
      u = s.useState(`mounted`);
    return Gi(`div`, e, {
      state: { open: c, transitionStatus: s.useState(`transitionStatus`) },
      ref: [s.context.backdropRef, t],
      stateAttributesMapping: x_,
      props: [
        {
          role: `presentation`,
          hidden: !u,
          style: { userSelect: `none`, WebkitUserSelect: `none` },
        },
        o,
      ],
      enabled: a || !l,
    });
  }),
  Tb = N.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        style: i,
        disabled: a = !1,
        nativeButton: o = !0,
        ...s
      } = e,
      c = _b(),
      l = c.useState(`open`),
      { getButtonProps: u, buttonRef: d } = Di({ disabled: a, native: o }),
      f = { disabled: a };
    function p(e) {
      l && c.setOpen(!1, hv(dv, e.nativeEvent));
    }
    return Gi(`button`, e, {
      state: f,
      ref: [t, d],
      props: [{ onClick: p }, s, u],
    });
  }),
  Eb = N.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, id: a, ...o } = e,
      s = _b(),
      c = Wg(a);
    return (
      s.useSyncedValueWithCleanup(`descriptionElementId`, c),
      Gi(`p`, e, { ref: t, props: [{ id: c }, o] })
    );
  }),
  Db = N.createContext(void 0);
function Ob() {
  let e = N.useContext(Db);
  if (e === void 0) throw Error(xi(26));
  return e;
}
var kb = new Set([
    `ArrowUp`,
    `ArrowDown`,
    `ArrowLeft`,
    `ArrowRight`,
    `Home`,
    `End`,
  ]),
  Ab = `--nested-dialogs`,
  jb = `data-nested-dialog-open`,
  Mb = {
    ...b_,
    ...vo,
    nestedDialogOpen(e) {
      return e ? { [jb]: `` } : null;
    },
  },
  Nb = N.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        style: i,
        finalFocus: a,
        initialFocus: o,
        ...s
      } = e,
      c = _b(),
      l = c.useState(`descriptionElementId`),
      u = c.useState(`disablePointerDismissal`),
      d = c.useState(`floatingRootContext`),
      f = c.useState(`popupProps`),
      p = c.useState(`modal`),
      m = c.useState(`mounted`),
      h = c.useState(`nested`),
      g = c.useState(`nestedOpenDialogCount`),
      _ = c.useState(`open`),
      v = c.useState(`openMethod`),
      y = c.useState(`titleElementId`),
      b = c.useState(`transitionStatus`),
      x = c.useState(`role`),
      S = d.useState(`floatingId`);
    (Ob(),
      ho({
        open: _,
        ref: c.context.popupRef,
        onComplete() {
          _ && c.context.onOpenChangeComplete?.(!0);
        },
      }));
    let C = o === void 0 ? Yy(c.context.popupRef) : o,
      w = g > 0,
      T = c.useStateSetter(`popupElement`),
      E = Gi(`div`, e, {
        state: { open: _, nested: h, transitionStatus: b, nestedDialogOpen: w },
        props: [
          f,
          {
            id: S,
            "aria-labelledby": y,
            "aria-describedby": l,
            role: x,
            ...Jy,
            hidden: !m,
            onKeyDown(e) {
              kb.has(e.key) && e.stopPropagation();
            },
            style: { [Ab]: g },
          },
          s,
        ],
        ref: [t, c.context.popupRef, T],
        stateAttributesMapping: Mb,
      });
    return (0, L.jsx)(by, {
      context: d,
      openInteractionType: v,
      disabled: !m,
      closeOnFocusOut: !u,
      initialFocus: C,
      returnFocus: a,
      modal: p !== !1,
      restoreFocus: `popup`,
      children: E,
    });
  });
function Pb(e) {
  return Li(19) ? e : e ? `true` : void 0;
}
var Fb = N.forwardRef(function (e, t) {
    let { cutout: n, ...r } = e,
      i;
    if (n) {
      let e = n.getBoundingClientRect();
      i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
    }
    return (0, L.jsx)(`div`, {
      ref: t,
      role: `presentation`,
      "data-base-ui-inert": ``,
      ...r,
      style: {
        position: `fixed`,
        inset: 0,
        userSelect: `none`,
        WebkitUserSelect: `none`,
        clipPath: i,
      },
    });
  }),
  Ib = N.forwardRef(function (e, t) {
    let { keepMounted: n = !1, ...r } = e,
      i = _b(),
      a = i.useState(`mounted`),
      o = i.useState(`modal`),
      s = i.useState(`open`);
    return a || n
      ? (0, L.jsx)(Db.Provider, {
          value: n,
          children: (0, L.jsxs)(oy, {
            ref: t,
            ...r,
            children: [
              a &&
                o === !0 &&
                (0, L.jsx)(Fb, {
                  ref: i.context.internalBackdropRef,
                  inert: Pb(!s),
                }),
              e.children,
            ],
          }),
        })
      : null;
  }),
  Lb = N.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, id: a, ...o } = e,
      s = _b(),
      c = Wg(a);
    return (
      s.useSyncedValueWithCleanup(`titleElementId`, c),
      Gi(`h2`, e, { ref: t, props: [{ id: c }, o] })
    );
  });
function Rb(e) {
  let t = N.useRef(``),
    n = N.useCallback(
      (n) => {
        n.defaultPrevented ||
          ((t.current = n.pointerType), e(n, n.pointerType));
      },
      [e],
    );
  return {
    onClick: N.useCallback(
      (n) => {
        n.detail === 0
          ? e(n, `keyboard`)
          : (`pointerType` in n ? e(n, n.pointerType) : e(n, t.current),
            (t.current = ``));
      },
      [e],
    ),
    onPointerDown: n,
  };
}
function zb(e, t) {
  let { onClick: n, onPointerDown: r } = Rb(
    ti((n, r) => {
      (typeof e == `function` ? e() : e) || t(r || (e_ ? `touch` : ``));
    }),
  );
  return N.useMemo(() => ({ onClick: n, onPointerDown: r }), [n, r]);
}
var Bb = Py(function (e, t) {
  let {
      render: n,
      className: r,
      style: i,
      disabled: a = !1,
      nativeButton: o = !0,
      id: s,
      payload: c,
      handle: l,
      ...u
    } = e,
    d = _b(!0),
    f = mb(l) ?? d;
  if (!f) throw Error(xi(79));
  let p = Wg(s),
    m = f.useState(`floatingRootContext`),
    h = f.useState(`isOpenedByTrigger`, p),
    g = f.useState(`triggerPopupId`, p),
    _ = N.useRef(null),
    { registerTrigger: v, isMountedByThisTrigger: y } = tb(p, _, f, {
      payload: c,
    }),
    { getButtonProps: b, buttonRef: x } = Di({ disabled: a, native: o }),
    S = xy(m),
    C = zb(
      () => f.select(`open`),
      (e) => {
        f.set(`openMethod`, e);
      },
    ),
    w = { disabled: a, open: h },
    T = f.useState(`triggerProps`, y);
  return Gi(`button`, e, {
    state: w,
    ref: [x, t, v, _],
    props: [
      S.reference,
      T,
      C,
      {
        [ey]: ``,
        id: p,
        "aria-haspopup": `dialog`,
        "aria-expanded": h,
        "aria-controls": g,
      },
      u,
      b,
    ],
    stateAttributesMapping: y_,
  });
});
function Vb({ ...e }) {
  return (0, L.jsx)(Cb, { "data-slot": `alert-dialog`, ...e });
}
function Hb({ ...e }) {
  return (0, L.jsx)(Bb, { "data-slot": `alert-dialog-trigger`, ...e });
}
function Ub({ ...e }) {
  return (0, L.jsx)(Ib, { "data-slot": `alert-dialog-portal`, ...e });
}
function Wb({ className: e, ...t }) {
  return (0, L.jsx)(wb, {
    "data-slot": `alert-dialog-overlay`,
    className: Ya(
      `fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0`,
      e,
    ),
    ...t,
  });
}
function Gb({ className: e, size: t = `default`, ...n }) {
  return (0, L.jsxs)(Ub, {
    children: [
      (0, L.jsx)(Wb, {}),
      (0, L.jsx)(Nb, {
        "data-slot": `alert-dialog-content`,
        "data-size": t,
        className: Ya(
          `group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95`,
          e,
        ),
        ...n,
      }),
    ],
  });
}
function Kb({ className: e, ...t }) {
  return (0, L.jsx)(`div`, {
    "data-slot": `alert-dialog-header`,
    className: Ya(
      `grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]`,
      e,
    ),
    ...t,
  });
}
function qb({ className: e, ...t }) {
  return (0, L.jsx)(`div`, {
    "data-slot": `alert-dialog-footer`,
    className: Ya(
      `-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end`,
      e,
    ),
    ...t,
  });
}
function Jb({ className: e, ...t }) {
  return (0, L.jsx)(Lb, {
    "data-slot": `alert-dialog-title`,
    className: Ya(
      `font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2`,
      e,
    ),
    ...t,
  });
}
function Yb({ className: e, ...t }) {
  return (0, L.jsx)(Eb, {
    "data-slot": `alert-dialog-description`,
    className: Ya(
      `text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground`,
      e,
    ),
    ...t,
  });
}
function Xb({ className: e, ...t }) {
  return (0, L.jsx)(Za, {
    "data-slot": `alert-dialog-action`,
    className: Ya(e),
    ...t,
  });
}
function Zb({
  className: e,
  variant: t = `outline`,
  size: n = `default`,
  ...r
}) {
  return (0, L.jsx)(Tb, {
    "data-slot": `alert-dialog-cancel`,
    className: Ya(e),
    render: (0, L.jsx)(Za, { variant: t, size: n }),
    ...r,
  });
}
function Qb({ file: e, onRename: t, onDelete: n, onClose: r }) {
  let [i, a] = (0, N.useState)(!1);
  return (0, L.jsxs)(`aside`, {
    className: `space-y-4 rounded-lg border p-4`,
    children: [
      (0, L.jsx)(`div`, {
        className: `flex justify-end`,
        children: (0, L.jsx)(Za, {
          variant: `ghost`,
          size: `icon-sm`,
          "aria-label": `Close`,
          onClick: r,
          children: (0, L.jsx)(yr, {}),
        }),
      }),
      e.mime_type.startsWith(`image/`)
        ? (0, L.jsx)(`img`, {
            src: e.url,
            alt: ``,
            className: `max-h-64 w-full rounded object-contain`,
          })
        : (0, L.jsx)(Lo, { file: e, size: `size-24 mx-auto` }),
      i
        ? (0, L.jsx)(bv, { file: e, onRename: t, onDone: () => a(!1) })
        : (0, L.jsxs)(`div`, {
            className: `flex items-center gap-1`,
            children: [
              (0, L.jsx)(`h2`, {
                className: `truncate font-semibold`,
                children: e.name,
              }),
              (0, L.jsx)(Za, {
                variant: `ghost`,
                size: `icon-sm`,
                "aria-label": `Rename`,
                onClick: () => a(!0),
                children: (0, L.jsx)(lr, {}),
              }),
            ],
          }),
      (0, L.jsxs)(`dl`, {
        className: `grid grid-cols-2 gap-1 text-sm`,
        children: [
          (0, L.jsx)(`dt`, {
            className: `text-muted-foreground`,
            children: `Size`,
          }),
          (0, L.jsx)(`dd`, { children: Fo(e.size_bytes) }),
          (0, L.jsx)(`dt`, {
            className: `text-muted-foreground`,
            children: `Type`,
          }),
          (0, L.jsx)(`dd`, { className: `truncate`, children: e.mime_type }),
          (0, L.jsx)(`dt`, {
            className: `text-muted-foreground`,
            children: `Uploaded`,
          }),
          (0, L.jsx)(`dd`, { children: Io(e.created_at) }),
        ],
      }),
      (0, L.jsxs)(`div`, {
        className: `flex gap-2`,
        children: [
          (0, L.jsxs)(`a`, {
            href: e.url,
            className: Xa(),
            children: [(0, L.jsx)(rr, {}), ` Download`],
          }),
          (0, L.jsxs)(Vb, {
            children: [
              (0, L.jsxs)(Hb, {
                render: (0, L.jsx)(Za, { variant: `destructive` }),
                children: [(0, L.jsx)(hr, {}), ` Delete`],
              }),
              (0, L.jsxs)(Gb, {
                children: [
                  (0, L.jsxs)(Kb, {
                    children: [
                      (0, L.jsxs)(Jb, { children: [`Delete `, e.name, `?`] }),
                      (0, L.jsx)(Yb, { children: `This can't be undone.` }),
                    ],
                  }),
                  (0, L.jsxs)(qb, {
                    children: [
                      (0, L.jsx)(Zb, { children: `Cancel` }),
                      (0, L.jsx)(Xb, {
                        variant: `destructive`,
                        onClick: n,
                        children: `Delete`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function $b({ onUpload: e }) {
  let t = (0, N.useRef)(null),
    [n, r] = (0, N.useState)(!1);
  async function i(t) {
    let n = t.target.files;
    n.length !== 0 && (r(!0), await e(n), r(!1), (t.target.value = ``));
  }
  return (0, L.jsxs)(L.Fragment, {
    children: [
      (0, L.jsx)(`input`, {
        ref: t,
        type: `file`,
        multiple: !0,
        hidden: !0,
        onChange: i,
      }),
      (0, L.jsxs)(Za, {
        onClick: () => t.current.click(),
        disabled: n,
        children: [(0, L.jsx)(_r, {}), ` `, n ? `Uploading...` : `Upload`],
      }),
    ],
  });
}
var ex = [
  { value: `created_at:desc`, label: `Newest first` },
  { value: `created_at:asc`, label: `Oldest first` },
  { value: `name:asc`, label: `Name (A to Z)` },
  { value: `name:desc`, label: `Name (Z to A)` },
  { value: `size_bytes:desc`, label: `Largest first` },
  { value: `size_bytes:asc`, label: `Smallest first` },
];
function tx() {
  let [e, t] = (0, N.useState)([]),
    [n, r] = (0, N.useState)(``),
    [i, a] = (0, N.useState)(!1),
    [o, s] = (0, N.useState)(ex[0].value),
    [c, l] = (0, N.useState)(!0),
    [u, d] = (0, N.useState)(null),
    [f, p] = (0, N.useState)(null),
    [m, h] = (0, N.useState)(null),
    [g, _] = (0, N.useState)(0);
  (0, N.useEffect)(() => {
    let e = !1;
    async function r() {
      try {
        let r = await jo(n, i, o);
        e || (t(r), d(null));
      } catch (t) {
        e || d(t.message);
      } finally {
        e || l(!1);
      }
    }
    return (
      r(),
      () => {
        e = !0;
      }
    );
  }, [n, i, o, g]);
  function v() {
    _(g + 1);
  }
  let y = e.find((e) => e.id === f);
  async function b(e) {
    h(null);
    try {
      (await Mo(e), v());
    } catch (e) {
      h(e.message);
    }
  }
  async function x(e) {
    h(null);
    try {
      (await No(e.id, { is_starred: !e.is_starred }), v());
    } catch (e) {
      h(e.message);
    }
  }
  async function S(e) {
    (await No(y.id, { name: e }), v());
  }
  async function C() {
    h(null);
    try {
      (await Po(y.id), p(null), v());
    } catch (e) {
      h(e.message);
    }
  }
  return (0, L.jsxs)(`div`, {
    children: [
      (0, L.jsxs)(`div`, {
        className: `mb-4 flex flex-wrap items-center gap-2`,
        children: [
          (0, L.jsxs)(`div`, {
            className: `relative flex-1`,
            children: [
              (0, L.jsx)(dr, {
                className: `absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground`,
              }),
              (0, L.jsx)(vv, {
                className: `pl-8`,
                placeholder: `Search your files`,
                value: n,
                onChange: (e) => r(e.target.value),
              }),
            ],
          }),
          (0, L.jsx)(Za, {
            variant: i ? `outline` : `secondary`,
            onClick: () => a(!1),
            children: `All`,
          }),
          (0, L.jsx)(Za, {
            variant: i ? `secondary` : `outline`,
            onClick: () => a(!0),
            children: `Starred`,
          }),
          (0, L.jsx)(`select`, {
            className: `h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm`,
            "aria-label": `Sort files`,
            value: o,
            onChange: (e) => s(e.target.value),
            children: ex.map((e) =>
              (0, L.jsx)(
                `option`,
                { value: e.value, children: e.label },
                e.value,
              ),
            ),
          }),
          (0, L.jsx)($b, { onUpload: b }),
        ],
      }),
      m && (0, L.jsx)(`p`, { className: `mb-4 text-destructive`, children: m }),
      (0, L.jsxs)(`div`, {
        className: `grid gap-4 md:grid-cols-[1fr_18rem]`,
        children: [
          (0, L.jsxs)(`div`, {
            children: [
              c && (0, L.jsx)(`p`, { children: `Loading...` }),
              u &&
                (0, L.jsx)(`p`, { className: `text-destructive`, children: u }),
              !c &&
                !u &&
                e.length === 0 &&
                (0, L.jsx)(`p`, {
                  className: `py-12 text-center text-muted-foreground`,
                  children:
                    n || i
                      ? `No files match.`
                      : `You don't have any files yet.`,
                }),
              e.length > 0 &&
                (0, L.jsx)(Ro, {
                  files: e,
                  selectedId: f,
                  onSelect: p,
                  onToggleStar: x,
                }),
            ],
          }),
          y &&
            (0, L.jsx)(
              Qb,
              { file: y, onRename: S, onDelete: C, onClose: () => p(null) },
              y.id,
            ),
        ],
      }),
    ],
  });
}
var nx = Kh({
    email: bh(`Enter a valid email address`),
    password: ph().min(1, `Password is required`),
  }),
  rx = Kh({
    first_name: ph()
      .trim()
      .min(1, `First name is required`)
      .max(100, `First name must be 100 characters or less`),
    last_name: ph()
      .trim()
      .min(1, `Last name is required`)
      .max(100, `Last name must be 100 characters or less`),
    email: bh(`Enter a valid email address`),
    password: ph().min(8, `Password must be at least 8 characters`),
  }),
  ix = Kh({
    first_name: ph()
      .trim()
      .min(1, `First name is required`)
      .max(100, `First name must be 100 characters or less`),
    last_name: ph()
      .trim()
      .min(1, `Last name is required`)
      .max(100, `Last name must be 100 characters or less`),
  }),
  ax = Kh({
    current_password: ph().min(1, `Current password is required`),
    new_password: ph().min(8, `Password must be at least 8 characters`),
  });
function ox({ className: e, size: t = `default`, ...n }) {
  return (0, L.jsx)(`div`, {
    "data-slot": `card`,
    "data-size": t,
    className: Ya(
      `group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl`,
      e,
    ),
    ...n,
  });
}
function sx({ className: e, ...t }) {
  return (0, L.jsx)(`div`, {
    "data-slot": `card-header`,
    className: Ya(
      `group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)`,
      e,
    ),
    ...t,
  });
}
function cx({ className: e, ...t }) {
  return (0, L.jsx)(`div`, {
    "data-slot": `card-title`,
    className: Ya(
      `font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm`,
      e,
    ),
    ...t,
  });
}
function lx({ className: e, ...t }) {
  return (0, L.jsx)(`div`, {
    "data-slot": `card-description`,
    className: Ya(`text-sm text-muted-foreground`, e),
    ...t,
  });
}
function ux({ className: e, ...t }) {
  return (0, L.jsx)(`div`, {
    "data-slot": `card-content`,
    className: Ya(`px-(--card-spacing)`, e),
    ...t,
  });
}
function dx() {
  let { user: e, login: t } = Lr(),
    n = gc({
      resolver: Ec(nx),
      mode: `onTouched`,
      defaultValues: { email: ``, password: `` },
    }),
    { errors: r, isSubmitting: i } = n.formState;
  if (e) return (0, L.jsx)(ln, { to: `/`, replace: !0 });
  async function a(e) {
    try {
      await t(e.email, e.password);
    } catch (e) {
      Cg(n, e);
    }
  }
  return (0, L.jsxs)(ox, {
    className: `mx-4 mt-12 max-w-sm sm:mx-auto`,
    children: [
      (0, L.jsxs)(sx, {
        children: [
          (0, L.jsx)(cx, { children: `Log in Tester` }),
          (0, L.jsx)(lx, { children: `Log in to see your files` }),
        ],
      }),
      (0, L.jsx)(ux, {
        children: (0, L.jsx)(`form`, {
          onSubmit: n.handleSubmit(a),
          noValidate: !0,
          children: (0, L.jsxs)(Tg, {
            children: [
              (0, L.jsx)(kg, { errors: [r.root] }),
              (0, L.jsx)(yv, {
                form: n,
                name: `email`,
                label: `Email`,
                type: `email`,
                autoComplete: `email`,
              }),
              (0, L.jsx)(yv, {
                form: n,
                name: `password`,
                label: `Password`,
                type: `password`,
                autoComplete: `current-password`,
              }),
              (0, L.jsx)(Za, {
                type: `submit`,
                disabled: i,
                children: i ? `Logging in...` : `Log in`,
              }),
              (0, L.jsxs)(`p`, {
                className: `text-center text-sm`,
                children: [
                  `Don't have an account?`,
                  ` `,
                  (0, L.jsx)(An, {
                    to: `/register`,
                    className: `underline`,
                    children: `Create one`,
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
function fx() {
  let { user: e, register: t } = Lr(),
    n = gc({
      resolver: Ec(rx),
      mode: `onTouched`,
      defaultValues: { first_name: ``, last_name: ``, email: ``, password: `` },
    }),
    { errors: r, isSubmitting: i } = n.formState;
  if (e) return (0, L.jsx)(ln, { to: `/`, replace: !0 });
  async function a(e) {
    try {
      await t(e);
    } catch (e) {
      Cg(n, e);
    }
  }
  return (0, L.jsxs)(ox, {
    className: `mx-4 mt-12 max-w-sm sm:mx-auto`,
    children: [
      (0, L.jsxs)(sx, {
        children: [
          (0, L.jsx)(cx, { children: `Create an account` }),
          (0, L.jsx)(lx, { children: `You get 1 GB of storage for free` }),
        ],
      }),
      (0, L.jsx)(ux, {
        children: (0, L.jsx)(`form`, {
          onSubmit: n.handleSubmit(a),
          noValidate: !0,
          children: (0, L.jsxs)(Tg, {
            children: [
              (0, L.jsx)(kg, { errors: [r.root] }),
              (0, L.jsxs)(`div`, {
                className: `grid grid-cols-2 gap-4`,
                children: [
                  (0, L.jsx)(yv, {
                    form: n,
                    name: `first_name`,
                    label: `First name`,
                    autoComplete: `given-name`,
                  }),
                  (0, L.jsx)(yv, {
                    form: n,
                    name: `last_name`,
                    label: `Last name`,
                    autoComplete: `family-name`,
                  }),
                ],
              }),
              (0, L.jsx)(yv, {
                form: n,
                name: `email`,
                label: `Email`,
                type: `email`,
                autoComplete: `email`,
              }),
              (0, L.jsx)(yv, {
                form: n,
                name: `password`,
                label: `Password`,
                type: `password`,
                autoComplete: `new-password`,
              }),
              (0, L.jsx)(Za, {
                type: `submit`,
                disabled: i,
                children: i ? `Creating account...` : `Create account`,
              }),
              (0, L.jsxs)(`p`, {
                className: `text-center text-sm`,
                children: [
                  `Already have an account?`,
                  ` `,
                  (0, L.jsx)(An, {
                    to: `/login`,
                    className: `underline`,
                    children: `Log in`,
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
function px() {
  let { user: e, setUser: t } = Lr(),
    n = (0, N.useRef)(null),
    [r, i] = (0, N.useState)(null),
    [a, o] = (0, N.useState)(!1);
  async function s(e) {
    let n = e.target.files[0];
    if (n) {
      (i(null), o(!0));
      try {
        t(await Mr(n));
      } catch (e) {
        i(e.message);
      }
      (o(!1), (e.target.value = ``));
    }
  }
  async function c() {
    i(null);
    try {
      (await Nr(), t(await kr()));
    } catch (e) {
      i(e.message);
    }
  }
  return (0, L.jsxs)(ox, {
    children: [
      (0, L.jsx)(sx, {
        children: (0, L.jsx)(cx, { children: `Profile picture` }),
      }),
      (0, L.jsxs)(ux, {
        className: `flex items-center gap-4`,
        children: [
          (0, L.jsxs)(Do, {
            className: `size-16`,
            children: [
              (0, L.jsx)(Oo, { src: e.avatar_url, alt: `` }),
              (0, L.jsx)(ko, {
                className: `text-xl`,
                children: e.first_name[0],
              }),
            ],
          }),
          (0, L.jsx)(`input`, {
            ref: n,
            type: `file`,
            accept: `image/jpeg,image/png,image/gif,image/webp`,
            hidden: !0,
            onChange: s,
          }),
          (0, L.jsx)(Za, {
            onClick: () => n.current.click(),
            disabled: a,
            children: a ? `Uploading...` : `Upload new`,
          }),
          e.avatar_url &&
            (0, L.jsx)(Za, {
              variant: `outline`,
              onClick: c,
              children: `Remove`,
            }),
        ],
      }),
      r &&
        (0, L.jsx)(`p`, {
          className: `px-4 text-sm text-destructive`,
          children: r,
        }),
    ],
  });
}
function mx() {
  let { user: e, setUser: t } = Lr(),
    [n, r] = (0, N.useState)(!1),
    i = gc({
      resolver: Ec(ix),
      mode: `onTouched`,
      defaultValues: { first_name: e.first_name, last_name: e.last_name },
    }),
    { errors: a, isSubmitting: o } = i.formState;
  async function s(e) {
    r(!1);
    try {
      (t(await Ar(e)), r(!0));
    } catch (e) {
      Cg(i, e);
    }
  }
  return (0, L.jsxs)(ox, {
    children: [
      (0, L.jsx)(sx, { children: (0, L.jsx)(cx, { children: `Name` }) }),
      (0, L.jsx)(ux, {
        children: (0, L.jsx)(`form`, {
          onSubmit: i.handleSubmit(s),
          noValidate: !0,
          children: (0, L.jsxs)(Tg, {
            children: [
              (0, L.jsx)(kg, { errors: [a.root] }),
              (0, L.jsxs)(`div`, {
                className: `grid grid-cols-2 gap-4`,
                children: [
                  (0, L.jsx)(yv, {
                    form: i,
                    name: `first_name`,
                    label: `First name`,
                  }),
                  (0, L.jsx)(yv, {
                    form: i,
                    name: `last_name`,
                    label: `Last name`,
                  }),
                ],
              }),
              (0, L.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [
                  (0, L.jsx)(Za, {
                    type: `submit`,
                    disabled: o,
                    children: `Save`,
                  }),
                  n &&
                    (0, L.jsx)(`p`, {
                      className: `text-sm text-green-700`,
                      children: `Saved`,
                    }),
                ],
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
function hx() {
  let [e, t] = (0, N.useState)(!1),
    n = gc({
      resolver: Ec(ax),
      mode: `onTouched`,
      defaultValues: { current_password: ``, new_password: `` },
    }),
    { errors: r, isSubmitting: i } = n.formState;
  async function a(e) {
    t(!1);
    try {
      (await jr(e.current_password, e.new_password), n.reset(), t(!0));
    } catch (e) {
      Cg(n, e);
    }
  }
  return (0, L.jsxs)(ox, {
    children: [
      (0, L.jsx)(sx, { children: (0, L.jsx)(cx, { children: `Password` }) }),
      (0, L.jsx)(ux, {
        children: (0, L.jsx)(`form`, {
          onSubmit: n.handleSubmit(a),
          noValidate: !0,
          children: (0, L.jsxs)(Tg, {
            children: [
              (0, L.jsx)(kg, { errors: [r.root] }),
              (0, L.jsx)(yv, {
                form: n,
                name: `current_password`,
                label: `Current password`,
                type: `password`,
                autoComplete: `current-password`,
              }),
              (0, L.jsx)(yv, {
                form: n,
                name: `new_password`,
                label: `New password`,
                type: `password`,
                autoComplete: `new-password`,
              }),
              (0, L.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [
                  (0, L.jsx)(Za, {
                    type: `submit`,
                    disabled: i,
                    children: `Change password`,
                  }),
                  e &&
                    (0, L.jsx)(`p`, {
                      className: `text-sm text-green-700`,
                      children: `Password changed`,
                    }),
                ],
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
function gx() {
  let { user: e } = Lr(),
    t = Math.min(100, (e.storage_used_bytes / e.storage_quota_bytes) * 100);
  return (0, L.jsxs)(ox, {
    children: [
      (0, L.jsx)(sx, { children: (0, L.jsx)(cx, { children: `Storage` }) }),
      (0, L.jsxs)(ux, {
        className: `space-y-2`,
        children: [
          (0, L.jsx)(`div`, {
            className: `h-2 rounded-full bg-muted`,
            children: (0, L.jsx)(`div`, {
              className: `h-2 rounded-full bg-blue-600`,
              style: { width: `${t}%` },
            }),
          }),
          (0, L.jsxs)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: [
              Fo(e.storage_used_bytes),
              ` of`,
              ` `,
              Fo(e.storage_quota_bytes),
              ` used`,
            ],
          }),
        ],
      }),
    ],
  });
}
function _x() {
  let { setUser: e } = Lr();
  return (
    (0, N.useEffect)(() => {
      async function t() {
        e(await kr());
      }
      t();
    }, [e]),
    (0, L.jsxs)(`div`, {
      className: `mx-auto max-w-xl space-y-4`,
      children: [
        (0, L.jsx)(`h1`, {
          className: `text-2xl font-semibold`,
          children: `Your account`,
        }),
        (0, L.jsx)(px, {}),
        (0, L.jsx)(mx, {}),
        (0, L.jsx)(hx, {}),
        (0, L.jsx)(gx, {}),
      ],
    })
  );
}
function vx() {
  return (0, L.jsxs)(`div`, {
    className: `p-6`,
    children: [
      (0, L.jsx)(`h1`, {
        className: `text-2xl font-semibold`,
        children: `Page not found`,
      }),
      (0, L.jsx)(An, {
        to: `/`,
        className: `underline`,
        children: `Go to your files`,
      }),
    ],
  });
}
function yx() {
  return (0, L.jsxs)(pn, {
    children: [
      (0, L.jsx)(dn, { path: `/login`, element: (0, L.jsx)(dx, {}) }),
      (0, L.jsx)(dn, { path: `/register`, element: (0, L.jsx)(fx, {}) }),
      (0, L.jsxs)(dn, {
        element: (0, L.jsx)(Ao, {}),
        children: [
          (0, L.jsx)(dn, { path: `/`, element: (0, L.jsx)(tx, {}) }),
          (0, L.jsx)(dn, { path: `/account`, element: (0, L.jsx)(_x, {}) }),
        ],
      }),
      (0, L.jsx)(dn, { path: `*`, element: (0, L.jsx)(vx, {}) }),
    ],
  });
}
(0, Vn.createRoot)(document.getElementById(`root`)).render(
  (0, L.jsx)(N.StrictMode, {
    children: (0, L.jsx)(kn, {
      children: (0, L.jsx)(Ir, { children: (0, L.jsx)(yx, {}) }),
    }),
  }),
);
