var background = (function () {
  "use strict";
  function ac(t) {
    return t == null || typeof t == "function" ? { main: t } : t;
  }
  const oe = [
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
  function Yt(t) {
    return typeof t == "string" && oe.includes(t);
  }
  const sc = oe.reduce((t, e) => ({ ...t, [e]: [`https://${e}/*`] }), {}),
    Jt = {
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
      ...sc,
    };
  [...new Set(Object.values(Jt).flat())];
  const oc = ["epicStore"];
  new Set(oc.flatMap((t) => Jt[t]));
  const Hn = {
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
  function z(t, e) {
    return Hn[t].every((n) => e.has(n));
  }
  [
    ...new Set(
      Object.values(Hn)
        .filter((t) => t.includes("primeGaming"))
        .flat(),
    ),
  ];
  async function cc(t) {
    const e = Object.keys(Jt),
      n = await Promise.all(e.map((i) => t.contains({ origins: [...Jt[i]] })));
    return new Set(e.filter((i, r) => n[r]));
  }
  const fr = "pendingAccessRequest",
    gr = 120 * 1e3,
    lc = { indieGalaCheck: ["indieGalaWheelCheck"] };
  function uc(t) {
    return typeof t == "string" && Object.hasOwn(Hn, t);
  }
  function Ac(t, e, n, i = gr) {
    if (typeof t != "object" || t === null) return null;
    const { toggle: r, requestedAt: a } = t;
    if (!uc(r) || typeof a != "string") return null;
    const s = n.getTime() - new Date(a).getTime();
    return s >= 0 && s <= i && z(r, e) ? r : null;
  }
  var A = ((t) => (
    (t.Steam = "Steam"),
    (t.Epic = "Epic Games"),
    (t.Fab = "Fab"),
    (t.GOG = "GOG"),
    (t.IndieGala = "IndieGala"),
    (t.PrimeGaming = "Prime Gaming"),
    t
  ))(A || {});
  const dc = {
    [A.Epic]: [
      ...Jt.epicStore,
      "https://www.epicgames.com/*",
      "https://store-site-backend-static-ipv4.ak.epicgames.com/*",
    ],
    [A.Steam]: ["https://store.steampowered.com/*"],
  };
  var mr = Object.prototype.hasOwnProperty;
  function Qn(t, e) {
    var n, i;
    if (t === e) return !0;
    if (t && e && (n = t.constructor) === e.constructor) {
      if (n === Date) return t.getTime() === e.getTime();
      if (n === RegExp) return t.toString() === e.toString();
      if (n === Array) {
        if ((i = t.length) === e.length) for (; i-- && Qn(t[i], e[i]); );
        return i === -1;
      }
      if (!n || typeof t == "object") {
        i = 0;
        for (n in t)
          if (
            (mr.call(t, n) && ++i && !mr.call(e, n)) ||
            !(n in e) ||
            !Qn(t[n], e[n])
          )
            return !1;
        return Object.keys(e).length === i;
      }
    }
    return t !== t && e !== e;
  }
  const hc = new Error("request for lock canceled");
  var fc = function (t, e, n, i) {
    function r(a) {
      return a instanceof n
        ? a
        : new n(function (s) {
            s(a);
          });
    }
    return new (n || (n = Promise))(function (a, s) {
      function o(u) {
        try {
          l(i.next(u));
        } catch (d) {
          s(d);
        }
      }
      function c(u) {
        try {
          l(i.throw(u));
        } catch (d) {
          s(d);
        }
      }
      function l(u) {
        u.done ? a(u.value) : r(u.value).then(o, c);
      }
      l((i = i.apply(t, e || [])).next());
    });
  };
  class gc {
    constructor(e, n = hc) {
      ((this._value = e),
        (this._cancelError = n),
        (this._queue = []),
        (this._weightedWaiters = []));
    }
    acquire(e = 1, n = 0) {
      if (e <= 0) throw new Error(`invalid weight ${e}: must be positive`);
      return new Promise((i, r) => {
        const a = { resolve: i, reject: r, weight: e, priority: n },
          s = pr(this._queue, (o) => n <= o.priority);
        s === -1 && e <= this._value
          ? this._dispatchItem(a)
          : this._queue.splice(s + 1, 0, a);
      });
    }
    runExclusive(e) {
      return fc(this, arguments, void 0, function* (n, i = 1, r = 0) {
        const [a, s] = yield this.acquire(i, r);
        try {
          return yield n(a);
        } finally {
          s();
        }
      });
    }
    waitForUnlock(e = 1, n = 0) {
      if (e <= 0) throw new Error(`invalid weight ${e}: must be positive`);
      return this._couldLockImmediately(e, n)
        ? Promise.resolve()
        : new Promise((i) => {
            (this._weightedWaiters[e - 1] ||
              (this._weightedWaiters[e - 1] = []),
              mc(this._weightedWaiters[e - 1], { resolve: i, priority: n }));
          });
    }
    isLocked() {
      return this._value <= 0;
    }
    getValue() {
      return this._value;
    }
    setValue(e) {
      ((this._value = e), this._dispatchQueue());
    }
    release(e = 1) {
      if (e <= 0) throw new Error(`invalid weight ${e}: must be positive`);
      ((this._value += e), this._dispatchQueue());
    }
    cancel() {
      (this._queue.forEach((e) => e.reject(this._cancelError)),
        (this._queue = []));
    }
    _dispatchQueue() {
      for (
        this._drainUnlockWaiters();
        this._queue.length > 0 && this._queue[0].weight <= this._value;
      )
        (this._dispatchItem(this._queue.shift()), this._drainUnlockWaiters());
    }
    _dispatchItem(e) {
      const n = this._value;
      ((this._value -= e.weight), e.resolve([n, this._newReleaser(e.weight)]));
    }
    _newReleaser(e) {
      let n = !1;
      return () => {
        n || ((n = !0), this.release(e));
      };
    }
    _drainUnlockWaiters() {
      if (this._queue.length === 0)
        for (let e = this._value; e > 0; e--) {
          const n = this._weightedWaiters[e - 1];
          n &&
            (n.forEach((i) => i.resolve()),
            (this._weightedWaiters[e - 1] = []));
        }
      else {
        const e = this._queue[0].priority;
        for (let n = this._value; n > 0; n--) {
          const i = this._weightedWaiters[n - 1];
          if (!i) continue;
          const r = i.findIndex((a) => a.priority <= e);
          (r === -1 ? i : i.splice(0, r)).forEach((a) => a.resolve());
        }
      }
    }
    _couldLockImmediately(e, n) {
      return (
        (this._queue.length === 0 || this._queue[0].priority < n) &&
        e <= this._value
      );
    }
  }
  function mc(t, e) {
    const n = pr(t, (i) => e.priority <= i.priority);
    t.splice(n + 1, 0, e);
  }
  function pr(t, e) {
    for (let n = t.length - 1; n >= 0; n--) if (e(t[n])) return n;
    return -1;
  }
  var pc = function (t, e, n, i) {
    function r(a) {
      return a instanceof n
        ? a
        : new n(function (s) {
            s(a);
          });
    }
    return new (n || (n = Promise))(function (a, s) {
      function o(u) {
        try {
          l(i.next(u));
        } catch (d) {
          s(d);
        }
      }
      function c(u) {
        try {
          l(i.throw(u));
        } catch (d) {
          s(d);
        }
      }
      function l(u) {
        u.done ? a(u.value) : r(u.value).then(o, c);
      }
      l((i = i.apply(t, e || [])).next());
    });
  };
  class wc {
    constructor(e) {
      this._semaphore = new gc(1, e);
    }
    acquire() {
      return pc(this, arguments, void 0, function* (e = 0) {
        const [, n] = yield this._semaphore.acquire(1, e);
        return n;
      });
    }
    runExclusive(e, n = 0) {
      return this._semaphore.runExclusive(() => e(), 1, n);
    }
    isLocked() {
      return this._semaphore.isLocked();
    }
    waitForUnlock(e = 0) {
      return this._semaphore.waitForUnlock(1, e);
    }
    release() {
      this._semaphore.isLocked() && this._semaphore.release();
    }
    cancel() {
      return this._semaphore.cancel();
    }
  }
  const ke = globalThis.browser?.runtime?.id
      ? globalThis.browser
      : globalThis.chrome,
    je = yc();
  function yc() {
    const t = {
        local: Ve("local"),
        session: Ve("session"),
        sync: Ve("sync"),
        managed: Ve("managed"),
      },
      e = (f) => {
        const m = t[f];
        if (m == null) {
          const w = Object.keys(t).join(", ");
          throw Error(`Invalid area "${f}". Options: ${w}`);
        }
        return m;
      },
      n = (f) => {
        const m = f.indexOf(":"),
          w = f.substring(0, m),
          b = f.substring(m + 1);
        if (b == null)
          throw Error(
            `Storage key should be in the form of "area:key", but received "${f}"`,
          );
        return { driverArea: w, driverKey: b, driver: e(w) };
      },
      i = (f) => f + "$",
      r = (f, m) => {
        const w = { ...f };
        return (
          Object.entries(m).forEach(([b, E]) => {
            E == null ? delete w[b] : (w[b] = E);
          }),
          w
        );
      },
      a = (f, m) => f ?? m ?? null,
      s = (f) => (typeof f == "object" && !Array.isArray(f) ? f : {}),
      o = async (f, m, w) => {
        const b = await f.getItem(m);
        return a(b, w?.fallback ?? w?.defaultValue);
      },
      c = async (f, m) => {
        const w = i(m),
          b = await f.getItem(w);
        return s(b);
      },
      l = async (f, m, w) => {
        await f.setItem(m, w ?? null);
      },
      u = async (f, m, w) => {
        const b = i(m),
          E = s(await f.getItem(b));
        await f.setItem(b, r(E, w));
      },
      d = async (f, m, w) => {
        if ((await f.removeItem(m), w?.removeMeta)) {
          const b = i(m);
          await f.removeItem(b);
        }
      },
      h = async (f, m, w) => {
        const b = i(m);
        if (w == null) await f.removeItem(b);
        else {
          const E = s(await f.getItem(b));
          ([w].flat().forEach((I) => delete E[I]), await f.setItem(b, E));
        }
      },
      y = (f, m, w) => f.watch(m, w);
    return {
      getItem: async (f, m) => {
        const { driver: w, driverKey: b } = n(f);
        return await o(w, b, m);
      },
      getItems: async (f) => {
        const m = new Map(),
          w = new Map(),
          b = [];
        f.forEach((I) => {
          let N, v;
          (typeof I == "string"
            ? (N = I)
            : "getValue" in I
              ? ((N = I.key), (v = { fallback: I.fallback }))
              : ((N = I.key), (v = I.options)),
            b.push(N));
          const { driverArea: O, driverKey: _ } = n(N),
            U = m.get(O) ?? [];
          (m.set(O, U.concat(_)), w.set(N, v));
        });
        const E = new Map();
        return (
          await Promise.all(
            Array.from(m.entries()).map(async ([I, N]) => {
              (await t[I].getItems(N)).forEach((O) => {
                const _ = `${I}:${O.key}`,
                  U = w.get(_),
                  K = a(O.value, U?.fallback ?? U?.defaultValue);
                E.set(_, K);
              });
            }),
          ),
          b.map((I) => ({ key: I, value: E.get(I) }))
        );
      },
      getMeta: async (f) => {
        const { driver: m, driverKey: w } = n(f);
        return await c(m, w);
      },
      getMetas: async (f) => {
        const m = f.map((E) => {
            const I = typeof E == "string" ? E : E.key,
              { driverArea: N, driverKey: v } = n(I);
            return { key: I, driverArea: N, driverKey: v, driverMetaKey: i(v) };
          }),
          w = m.reduce(
            (E, I) => ((E[I.driverArea] ??= []), E[I.driverArea].push(I), E),
            {},
          ),
          b = {};
        return (
          await Promise.all(
            Object.entries(w).map(async ([E, I]) => {
              const N = await ke.storage[E].get(I.map((v) => v.driverMetaKey));
              I.forEach((v) => {
                b[v.key] = N[v.driverMetaKey] ?? {};
              });
            }),
          ),
          m.map((E) => ({ key: E.key, meta: b[E.key] }))
        );
      },
      setItem: async (f, m) => {
        const { driver: w, driverKey: b } = n(f);
        await l(w, b, m);
      },
      setItems: async (f) => {
        const m = {};
        (f.forEach((w) => {
          const { driverArea: b, driverKey: E } = n(
            "key" in w ? w.key : w.item.key,
          );
          ((m[b] ??= []), m[b].push({ key: E, value: w.value }));
        }),
          await Promise.all(
            Object.entries(m).map(async ([w, b]) => {
              await e(w).setItems(b);
            }),
          ));
      },
      setMeta: async (f, m) => {
        const { driver: w, driverKey: b } = n(f);
        await u(w, b, m);
      },
      setMetas: async (f) => {
        const m = {};
        (f.forEach((w) => {
          const { driverArea: b, driverKey: E } = n(
            "key" in w ? w.key : w.item.key,
          );
          ((m[b] ??= []), m[b].push({ key: E, properties: w.meta }));
        }),
          await Promise.all(
            Object.entries(m).map(async ([w, b]) => {
              const E = e(w),
                I = b.map(({ key: _ }) => i(_)),
                N = await E.getItems(I),
                v = Object.fromEntries(
                  N.map(({ key: _, value: U }) => [_, s(U)]),
                ),
                O = b.map(({ key: _, properties: U }) => {
                  const K = i(_);
                  return { key: K, value: r(v[K] ?? {}, U) };
                });
              await E.setItems(O);
            }),
          ));
      },
      removeItem: async (f, m) => {
        const { driver: w, driverKey: b } = n(f);
        await d(w, b, m);
      },
      removeItems: async (f) => {
        const m = {};
        (f.forEach((w) => {
          let b, E;
          typeof w == "string"
            ? (b = w)
            : "getValue" in w
              ? (b = w.key)
              : "item" in w
                ? ((b = w.item.key), (E = w.options))
                : ((b = w.key), (E = w.options));
          const { driverArea: I, driverKey: N } = n(b);
          ((m[I] ??= []), m[I].push(N), E?.removeMeta && m[I].push(i(N)));
        }),
          await Promise.all(
            Object.entries(m).map(async ([w, b]) => {
              await e(w).removeItems(b);
            }),
          ));
      },
      clear: async (f) => {
        await e(f).clear();
      },
      removeMeta: async (f, m) => {
        const { driver: w, driverKey: b } = n(f);
        await h(w, b, m);
      },
      snapshot: async (f, m) => {
        const b = await e(f).snapshot();
        return (
          m?.excludeKeys?.forEach((E) => {
            (delete b[E], delete b[i(E)]);
          }),
          b
        );
      },
      restoreSnapshot: async (f, m) => {
        await e(f).restoreSnapshot(m);
      },
      watch: (f, m) => {
        const { driver: w, driverKey: b } = n(f);
        return y(w, b, m);
      },
      unwatch() {
        Object.values(t).forEach((f) => {
          f.unwatch();
        });
      },
      defineItem: (f, m) => {
        const { driver: w, driverKey: b } = n(f),
          {
            version: E = 1,
            migrations: I = {},
            onMigrationComplete: N,
            debug: v = !1,
          } = m ?? {};
        if (E < 1)
          throw Error(
            "Storage item version cannot be less than 1. Initial versions should be set to 1, not 0.",
          );
        const O = async () => {
            const x = i(b),
              [{ value: et }, { value: ht }] = await w.getItems([b, x]);
            if (et == null) return;
            const lt = ht?.v ?? 1;
            if (lt > E)
              throw Error(
                `Version downgrade detected (v${lt} -> v${E}) for "${f}"`,
              );
            if (lt === E) return;
            v === !0 &&
              console.debug(
                `[@wxt-dev/storage] Running storage migration for ${f}: v${lt} -> v${E}`,
              );
            const X = Array.from({ length: E - lt }, (at, bt) => lt + bt + 1);
            let J = et;
            for (const at of X)
              try {
                ((J = (await I?.[at]?.(J)) ?? J),
                  v === !0 &&
                    console.debug(
                      `[@wxt-dev/storage] Storage migration processed for version: v${at}`,
                    ));
              } catch (bt) {
                throw new bc(f, at, { cause: bt });
              }
            (await w.setItems([
              { key: b, value: J },
              { key: x, value: { ...ht, v: E } },
            ]),
              v === !0 &&
                console.debug(
                  `[@wxt-dev/storage] Storage migration completed for ${f} v${E}`,
                  { migratedValue: J },
                ),
              N?.(J, E));
          },
          _ =
            m?.migrations == null
              ? Promise.resolve()
              : O().catch((x) => {
                  console.error(
                    `[@wxt-dev/storage] Migration failed for ${f}`,
                    x,
                  );
                }),
          U = new wc(),
          K = () => m?.fallback ?? m?.defaultValue ?? null,
          V = () =>
            U.runExclusive(async () => {
              const x = await w.getItem(b);
              if (x != null || m?.init == null) return x;
              const et = await m.init();
              return (await w.setItem(b, et), et);
            });
        return (
          _.then(V),
          {
            key: f,
            get defaultValue() {
              return K();
            },
            get fallback() {
              return K();
            },
            getValue: async () => (
              await _,
              m?.init ? await V() : await o(w, b, m)
            ),
            getMeta: async () => (await _, await c(w, b)),
            setValue: async (x) => (await _, await l(w, b, x)),
            setMeta: async (x) => (await _, await u(w, b, x)),
            removeValue: async (x) => (await _, await d(w, b, x)),
            removeMeta: async (x) => (await _, await h(w, b, x)),
            watch: (x) => y(w, b, (et, ht) => x(et ?? K(), ht ?? K())),
            migrate: O,
          }
        );
      },
    };
  }
  function Ve(t) {
    const e = () => {
        if (ke.runtime == null)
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
        if (ke.storage == null)
          throw Error(
            "You must add the 'storage' permission to your manifest to use 'wxt/storage'",
          );
        const i = ke.storage[t];
        if (i == null) throw Error(`"browser.storage.${t}" is undefined`);
        return i;
      },
      n = new Set();
    return {
      getItem: async (i) => (await e().get(i))[i],
      getItems: async (i) => {
        const r = await e().get(i);
        return i.map((a) => ({ key: a, value: r[a] ?? null }));
      },
      setItem: async (i, r) => {
        r == null ? await e().remove(i) : await e().set({ [i]: r });
      },
      setItems: async (i) => {
        const r = i.reduce((a, { key: s, value: o }) => ((a[s] = o), a), {});
        await e().set(r);
      },
      removeItem: async (i) => {
        await e().remove(i);
      },
      removeItems: async (i) => {
        await e().remove(i);
      },
      clear: async () => {
        await e().clear();
      },
      snapshot: async () => await e().get(),
      restoreSnapshot: async (i) => {
        await e().set(i);
      },
      watch(i, r) {
        const a = (s) => {
          const o = s[i];
          o != null &&
            (Qn(o.newValue, o.oldValue) ||
              r(o.newValue ?? null, o.oldValue ?? null));
        };
        return (
          e().onChanged.addListener(a),
          n.add(a),
          () => {
            (e().onChanged.removeListener(a), n.delete(a));
          }
        );
      },
      unwatch() {
        (n.forEach((i) => {
          e().onChanged.removeListener(i);
        }),
          n.clear());
      },
    };
  }
  class bc extends Error {
    constructor(e, n, i) {
      (super(`v${n} migration failed for "${e}"`, i),
        (this.key = e),
        (this.version = n));
    }
  }
  var Yn = { exports: {} },
    L = {};
  /**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var wr;
  function Cc() {
    if (wr) return L;
    wr = 1;
    var t = Symbol.for("react.transitional.element"),
      e = Symbol.for("react.portal"),
      n = Symbol.for("react.fragment"),
      i = Symbol.for("react.strict_mode"),
      r = Symbol.for("react.profiler"),
      a = Symbol.for("react.consumer"),
      s = Symbol.for("react.context"),
      o = Symbol.for("react.forward_ref"),
      c = Symbol.for("react.suspense"),
      l = Symbol.for("react.memo"),
      u = Symbol.for("react.lazy"),
      d = Symbol.for("react.activity"),
      h = Symbol.iterator;
    function y(g) {
      return g === null || typeof g != "object"
        ? null
        : ((g = (h && g[h]) || g["@@iterator"]),
          typeof g == "function" ? g : null);
    }
    var p = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      f = Object.assign,
      m = {};
    function w(g, C, T) {
      ((this.props = g),
        (this.context = C),
        (this.refs = m),
        (this.updater = T || p));
    }
    ((w.prototype.isReactComponent = {}),
      (w.prototype.setState = function (g, C) {
        if (typeof g != "object" && typeof g != "function" && g != null)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables.",
          );
        this.updater.enqueueSetState(this, g, C, "setState");
      }),
      (w.prototype.forceUpdate = function (g) {
        this.updater.enqueueForceUpdate(this, g, "forceUpdate");
      }));
    function b() {}
    b.prototype = w.prototype;
    function E(g, C, T) {
      ((this.props = g),
        (this.context = C),
        (this.refs = m),
        (this.updater = T || p));
    }
    var I = (E.prototype = new b());
    ((I.constructor = E), f(I, w.prototype), (I.isPureReactComponent = !0));
    var N = Array.isArray;
    function v() {}
    var O = { H: null, A: null, T: null, S: null },
      _ = Object.prototype.hasOwnProperty;
    function U(g, C, T) {
      var B = T.ref;
      return {
        $$typeof: t,
        type: g,
        key: C,
        ref: B !== void 0 ? B : null,
        props: T,
      };
    }
    function K(g, C) {
      return U(g.type, C, g.props);
    }
    function V(g) {
      return typeof g == "object" && g !== null && g.$$typeof === t;
    }
    function x(g) {
      var C = { "=": "=0", ":": "=2" };
      return (
        "$" +
        g.replace(/[=:]/g, function (T) {
          return C[T];
        })
      );
    }
    var et = /\/+/g;
    function ht(g, C) {
      return typeof g == "object" && g !== null && g.key != null
        ? x("" + g.key)
        : C.toString(36);
    }
    function lt(g) {
      switch (g.status) {
        case "fulfilled":
          return g.value;
        case "rejected":
          throw g.reason;
        default:
          switch (
            (typeof g.status == "string"
              ? g.then(v, v)
              : ((g.status = "pending"),
                g.then(
                  function (C) {
                    g.status === "pending" &&
                      ((g.status = "fulfilled"), (g.value = C));
                  },
                  function (C) {
                    g.status === "pending" &&
                      ((g.status = "rejected"), (g.reason = C));
                  },
                )),
            g.status)
          ) {
            case "fulfilled":
              return g.value;
            case "rejected":
              throw g.reason;
          }
      }
      throw g;
    }
    function X(g, C, T, B, M) {
      var H = typeof g;
      (H === "undefined" || H === "boolean") && (g = null);
      var Q = !1;
      if (g === null) Q = !0;
      else
        switch (H) {
          case "bigint":
          case "string":
          case "number":
            Q = !0;
            break;
          case "object":
            switch (g.$$typeof) {
              case t:
              case e:
                Q = !0;
                break;
              case u:
                return ((Q = g._init), X(Q(g._payload), C, T, B, M));
            }
        }
      if (Q)
        return (
          (M = M(g)),
          (Q = B === "" ? "." + ht(g, 0) : B),
          N(M)
            ? ((T = ""),
              Q != null && (T = Q.replace(et, "$&/") + "/"),
              X(M, C, T, "", function (Ew) {
                return Ew;
              }))
            : M != null &&
              (V(M) &&
                (M = K(
                  M,
                  T +
                    (M.key == null || (g && g.key === M.key)
                      ? ""
                      : ("" + M.key).replace(et, "$&/") + "/") +
                    Q,
                )),
              C.push(M)),
          1
        );
      Q = 0;
      var Nt = B === "" ? "." : B + ":";
      if (N(g))
        for (var gt = 0; gt < g.length; gt++)
          ((B = g[gt]), (H = Nt + ht(B, gt)), (Q += X(B, C, T, H, M)));
      else if (((gt = y(g)), typeof gt == "function"))
        for (g = gt.call(g), gt = 0; !(B = g.next()).done; )
          ((B = B.value), (H = Nt + ht(B, gt++)), (Q += X(B, C, T, H, M)));
      else if (H === "object") {
        if (typeof g.then == "function") return X(lt(g), C, T, B, M);
        throw (
          (C = String(g)),
          Error(
            "Objects are not valid as a React child (found: " +
              (C === "[object Object]"
                ? "object with keys {" + Object.keys(g).join(", ") + "}"
                : C) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return Q;
    }
    function J(g, C, T) {
      if (g == null) return g;
      var B = [],
        M = 0;
      return (
        X(g, B, "", "", function (H) {
          return C.call(T, H, M++);
        }),
        B
      );
    }
    function at(g) {
      if (g._status === -1) {
        var C = g._result;
        ((C = C()),
          C.then(
            function (T) {
              (g._status === 0 || g._status === -1) &&
                ((g._status = 1), (g._result = T));
            },
            function (T) {
              (g._status === 0 || g._status === -1) &&
                ((g._status = 2), (g._result = T));
            },
          ),
          g._status === -1 && ((g._status = 0), (g._result = C)));
      }
      if (g._status === 1) return g._result.default;
      throw g._result;
    }
    var bt =
        typeof reportError == "function"
          ? reportError
          : function (g) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var C = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof g == "object" &&
                    g !== null &&
                    typeof g.message == "string"
                      ? String(g.message)
                      : String(g),
                  error: g,
                });
                if (!window.dispatchEvent(C)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", g);
                return;
              }
              console.error(g);
            },
      Rt = {
        map: J,
        forEach: function (g, C, T) {
          J(
            g,
            function () {
              C.apply(this, arguments);
            },
            T,
          );
        },
        count: function (g) {
          var C = 0;
          return (
            J(g, function () {
              C++;
            }),
            C
          );
        },
        toArray: function (g) {
          return (
            J(g, function (C) {
              return C;
            }) || []
          );
        },
        only: function (g) {
          if (!V(g))
            throw Error(
              "React.Children.only expected to receive a single React element child.",
            );
          return g;
        },
      };
    return (
      (L.Activity = d),
      (L.Children = Rt),
      (L.Component = w),
      (L.Fragment = n),
      (L.Profiler = r),
      (L.PureComponent = E),
      (L.StrictMode = i),
      (L.Suspense = c),
      (L.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = O),
      (L.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (g) {
          return O.H.useMemoCache(g);
        },
      }),
      (L.cache = function (g) {
        return function () {
          return g.apply(null, arguments);
        };
      }),
      (L.cacheSignal = function () {
        return null;
      }),
      (L.cloneElement = function (g, C, T) {
        if (g == null)
          throw Error(
            "The argument must be a React element, but you passed " + g + ".",
          );
        var B = f({}, g.props),
          M = g.key;
        if (C != null)
          for (H in (C.key !== void 0 && (M = "" + C.key), C))
            !_.call(C, H) ||
              H === "key" ||
              H === "__self" ||
              H === "__source" ||
              (H === "ref" && C.ref === void 0) ||
              (B[H] = C[H]);
        var H = arguments.length - 2;
        if (H === 1) B.children = T;
        else if (1 < H) {
          for (var Q = Array(H), Nt = 0; Nt < H; Nt++)
            Q[Nt] = arguments[Nt + 2];
          B.children = Q;
        }
        return U(g.type, M, B);
      }),
      (L.createContext = function (g) {
        return (
          (g = {
            $$typeof: s,
            _currentValue: g,
            _currentValue2: g,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }),
          (g.Provider = g),
          (g.Consumer = { $$typeof: a, _context: g }),
          g
        );
      }),
      (L.createElement = function (g, C, T) {
        var B,
          M = {},
          H = null;
        if (C != null)
          for (B in (C.key !== void 0 && (H = "" + C.key), C))
            _.call(C, B) &&
              B !== "key" &&
              B !== "__self" &&
              B !== "__source" &&
              (M[B] = C[B]);
        var Q = arguments.length - 2;
        if (Q === 1) M.children = T;
        else if (1 < Q) {
          for (var Nt = Array(Q), gt = 0; gt < Q; gt++)
            Nt[gt] = arguments[gt + 2];
          M.children = Nt;
        }
        if (g && g.defaultProps)
          for (B in ((Q = g.defaultProps), Q)) M[B] === void 0 && (M[B] = Q[B]);
        return U(g, H, M);
      }),
      (L.createRef = function () {
        return { current: null };
      }),
      (L.forwardRef = function (g) {
        return { $$typeof: o, render: g };
      }),
      (L.isValidElement = V),
      (L.lazy = function (g) {
        return {
          $$typeof: u,
          _payload: { _status: -1, _result: g },
          _init: at,
        };
      }),
      (L.memo = function (g, C) {
        return { $$typeof: l, type: g, compare: C === void 0 ? null : C };
      }),
      (L.startTransition = function (g) {
        var C = O.T,
          T = {};
        O.T = T;
        try {
          var B = g(),
            M = O.S;
          (M !== null && M(T, B),
            typeof B == "object" &&
              B !== null &&
              typeof B.then == "function" &&
              B.then(v, bt));
        } catch (H) {
          bt(H);
        } finally {
          (C !== null && T.types !== null && (C.types = T.types), (O.T = C));
        }
      }),
      (L.unstable_useCacheRefresh = function () {
        return O.H.useCacheRefresh();
      }),
      (L.use = function (g) {
        return O.H.use(g);
      }),
      (L.useActionState = function (g, C, T) {
        return O.H.useActionState(g, C, T);
      }),
      (L.useCallback = function (g, C) {
        return O.H.useCallback(g, C);
      }),
      (L.useContext = function (g) {
        return O.H.useContext(g);
      }),
      (L.useDebugValue = function () {}),
      (L.useDeferredValue = function (g, C) {
        return O.H.useDeferredValue(g, C);
      }),
      (L.useEffect = function (g, C) {
        return O.H.useEffect(g, C);
      }),
      (L.useEffectEvent = function (g) {
        return O.H.useEffectEvent(g);
      }),
      (L.useId = function () {
        return O.H.useId();
      }),
      (L.useImperativeHandle = function (g, C, T) {
        return O.H.useImperativeHandle(g, C, T);
      }),
      (L.useInsertionEffect = function (g, C) {
        return O.H.useInsertionEffect(g, C);
      }),
      (L.useLayoutEffect = function (g, C) {
        return O.H.useLayoutEffect(g, C);
      }),
      (L.useMemo = function (g, C) {
        return O.H.useMemo(g, C);
      }),
      (L.useOptimistic = function (g, C) {
        return O.H.useOptimistic(g, C);
      }),
      (L.useReducer = function (g, C, T) {
        return O.H.useReducer(g, C, T);
      }),
      (L.useRef = function (g) {
        return O.H.useRef(g);
      }),
      (L.useState = function (g) {
        return O.H.useState(g);
      }),
      (L.useSyncExternalStore = function (g, C, T) {
        return O.H.useSyncExternalStore(g, C, T);
      }),
      (L.useTransition = function () {
        return O.H.useTransition();
      }),
      (L.version = "19.2.0"),
      L
    );
  }
  var yr;
  function Ec() {
    return (yr || ((yr = 1), (Yn.exports = Cc())), Yn.exports);
  }
  Ec();
  var ve = ((t) => (
    (t.LOCAL = "local"),
    (t.SESSION = "session"),
    (t.SYNC = "sync"),
    (t.MANAGED = "managed"),
    t
  ))(ve || {});
  async function k(t, e = ve.LOCAL) {
    const n = `${e}:${t}`;
    return await je.getItem(n);
  }
  async function D(t, e, n = ve.LOCAL) {
    const i = `${n}:${t}`;
    await je.setItem(i, e);
  }
  async function Sc(t, e = ve.LOCAL) {
    const n = Object.entries(t).map(([i, r]) => ({
      key: `${e}:${i}`,
      value: r,
    }));
    await je.setItems(n);
  }
  async function Z(t, e = ve.LOCAL) {
    const n = t.map((r) => `${e}:${r}`);
    return (await je.getItems(n)).reduce((r, a) => {
      const s = a.key.split(":")[1];
      return ((r[s] = a.value), r);
    }, {});
  }
  (A.Epic,
    A.Fab,
    A.PrimeGaming,
    A.Steam,
    A.GOG,
    A.IndieGala,
    A.Epic + "",
    A.PrimeGaming + "");
  const Ic = "visiblePlatforms",
    kc = "claimedVisiblePlatforms";
  function vc(t, e) {
    if (!Array.isArray(t) || !t.every((i) => typeof i == "string")) return;
    const n = t;
    return n.includes(e) ? n : [...n, e];
  }
  const qe = new Map();
  function P(t, e) {
    const i = (qe.get(t) ?? Promise.resolve()).then(async () => {
        const a = await k(t),
          s = await e(a);
        return (s !== a && (await D(t, s)), s);
      }),
      r = i.catch(() => {});
    return (
      qe.set(t, r),
      r.then(() => {
        qe.get(t) === r && qe.delete(t);
      }),
      i
    );
  }
  function br(t) {
    return t.replace(/\s+/g, " ").trim().toLowerCase();
  }
  function Dt(t) {
    return new Set(t.map(br));
  }
  function Jn(t) {
    return t.map(br);
  }
  (Dt([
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
    Dt([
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
    Dt([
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
    Dt([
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
    Jn([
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
    Dt([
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
    Dt([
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
    Dt([
      "place order",
      "place your order",
      "complete order",
      "pay now",
      "purchase",
      "complete purchase",
      "confirm purchase",
    ]),
    Dt(["i accept"]),
    Dt(["total", "order total", "total:", "order total:"]),
    Jn([
      "thanks for your order",
      "it's all yours",
      "it’s all yours",
      "has been added to your library",
    ]),
    Jn([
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
    Dt([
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
  function Dc(t) {
    return new Promise((e) => setTimeout(e, t));
  }
  function Zn(t, e) {
    let n;
    const i = new Promise((r, a) => {
      n = setTimeout(() => a(new Error(`No answer in ${e} ms`)), e);
    });
    return Promise.race([t, i]).finally(() => clearTimeout(n));
  }
  function Xe(t) {
    return typeof t == "number"
      ? t
      : Array.isArray(t)
        ? t.reduce((e, n) => e + (typeof n == "number" ? n : 0), 0)
        : 0;
  }
  const Gc = [2e3, 5e3, 1e4],
    $c = 407;
  class mt extends Error {
    constructor(e, n) {
      (super(e, n), (this.name = "NetworkError"));
    }
  }
  class ze extends mt {
    constructor(e) {
      (super(e), (this.name = "StoreRefusedError"));
    }
  }
  class st extends Error {
    constructor(e) {
      (super(e), (this.name = "StoreChangedError"));
    }
  }
  class jn extends Error {
    constructor(e, n) {
      (super(e), (this.detailKey = n), (this.name = "StoreNeedsUserError"));
    }
    detailKey;
  }
  class Cr extends Error {
    constructor(e) {
      (super(e), (this.name = "SignedOutError"));
    }
  }
  function Er(t) {
    return t === 429 || t >= 500;
  }
  async function Zt(t, e, n = Gc, i = Dc) {
    let r = null;
    for (let a = 0; ; a++) {
      try {
        const s = await fetch(t, e);
        if (!Er(s.status) || a >= n.length) return s;
        (await s.body?.cancel().catch(() => {}),
          (r = `${Fc(t)} answered ${s.status}`));
      } catch (s) {
        if (e?.signal?.aborted) throw Sr(s, r);
        if (a >= n.length) throw new mt(Vn(s), { cause: s });
        r = Vn(s);
      }
      if ((await i(n[a]), e?.signal?.aborted)) throw Sr(e.signal.reason, r);
    }
  }
  function Sr(t, e) {
    const n = e ? `${e} (retried until the time limit)` : Vn(t);
    return new mt(n, { cause: t });
  }
  function Vn(t) {
    return t instanceof Error ? t.message : String(t);
  }
  function Fc(t) {
    const e = typeof t == "string" ? t : t instanceof URL ? t.href : t.url;
    try {
      const n = new URL(e);
      return `${n.host}${n.pathname}`;
    } catch {
      return e;
    }
  }
  function nt(t, e) {
    if (t.ok) return t;
    const n = `${e} answered ${t.status}`;
    throw t.status === 403
      ? new ze(n)
      : t.status === $c || Er(t.status)
        ? new mt(n)
        : new st(n);
  }
  const Tc = "https://gaming.amazon.com/home",
    tn = {
      Epic: "primeGamingClaimEpic",
      GOG: "primeGamingClaimGog",
      Windows: "primeGamingClaimWindows",
      AmazonGames: "primeGamingClaimAmazonGames",
      Legacy: "primeGamingClaimLegacy",
    },
    Bc = {
      Epic: "Epic Games Store",
      GOG: "GOG",
      Windows: "Microsoft Store",
      AmazonGames: "Amazon Games App",
      Legacy: "Legacy Games",
    },
    Rc = { Epic: !1, GOG: !1, Windows: !1, AmazonGames: !0, Legacy: !1 };
  function Nc(t) {
    const e = new Set();
    for (const [n, i] of Object.entries(tn)) (t[i] ?? Rc[n]) === !0 && e.add(n);
    return e;
  }
  const Oc = [
    ["Epic", "-epic"],
    ["GOG", "-gog"],
    ["Windows", "-microsoft"],
    ["AmazonGames", "-aga"],
    ["Legacy", "-legacy"],
  ];
  function Ir(t) {
    const e = t.split("/claims/")[1]?.split("/dp/")[0]?.split("?")[0] ?? "";
    for (const [n, i] of Oc) if (e.endsWith(i)) return n;
    return null;
  }
  function Lc(t) {
    const e = Ir(t);
    return e ? tn[e] : "primeGamingCheck";
  }
  function Pc(t) {
    try {
      return (
        new URL(t).pathname.match(/^\/claims\/([^/]+\/dp\/[^/]+)/)?.[1] ?? null
      );
    } catch {
      return null;
    }
  }
  const qn = "https://luna.amazon.com/claims/home",
    en = "luna.amazon.com",
    kt = `https://${en}`,
    _c = "https://luna.amazon.com/claims",
    Xn = 15e3,
    kr = [en, ...oe],
    Ct = "primeGamingRegionalHost",
    vr = "primeGamingRegionCheckedAt",
    Kc = 1440 * 60 * 1e3,
    Mc = `query PrimeFreeGames($pageSize: Int) {
  currentUser { isSignedIn isAmazonPrime isTwitchPrime }
  games: items(collectionType: FREE_GAMES, pageSize: $pageSize) {
    items {
      id isFGWP isDirectEntitlement
      assets { title externalClaimLink cardMedia { defaultMedia { src1x } } }
      offers { id endTime offerSelfConnection { eligibility { offerState isClaimed canClaim missingRequiredAccountLink } } }
    }
  }
}`;
  function Wc(t) {
    return (
      t
        .match(/<input[^>]*name=["']csrf-key["'][^>]*>/i)?.[0]
        ?.match(/value=["']([^"']+)["']/i)?.[1] ?? null
    );
  }
  function ft(t) {
    return typeof t == "object" && t !== null ? t : null;
  }
  function Uc(t) {
    const e = Array.isArray(t.offers) ? t.offers : [],
      n = [];
    for (const i of e) {
      const r = ft(i)?.endTime,
        a = ft(ft(ft(i)?.offerSelfConnection)?.eligibility);
      typeof a?.isClaimed == "boolean" &&
        n.push({
          isLive: a.offerState === "LIVE",
          isClaimed: a.isClaimed,
          canClaim: typeof a.canClaim == "boolean" ? a.canClaim : null,
          needsAccountLink: a.missingRequiredAccountLink === !0,
          endTime: typeof r == "string" ? r : null,
        });
    }
    return n;
  }
  function xc(t) {
    try {
      const e = new URL(t).pathname.replace(/^\/claims/, "").replace(/\/$/, "");
      return /^\/[^/]+\/dp\/[^/]+$/.test(e) ? `${_c}${e}` : null;
    } catch {
      return null;
    }
  }
  function Hc(t) {
    for (const { endTime: e } of t) {
      const n = e ? new Date(e) : null;
      if (n && !Number.isNaN(n.getTime())) return n.toISOString();
    }
    return null;
  }
  function Qc(t) {
    const e = t.flatMap((n) => (n.canClaim === null ? [] : [n.canClaim]));
    return e.length === 0 ? null : e.some(Boolean);
  }
  function Yc(t) {
    const e = ft(t),
      n = ft(e?.assets),
      i = typeof n?.title == "string" ? n.title.trim() : "";
    if (!e || !i) return null;
    const r =
        typeof n?.externalClaimLink == "string"
          ? xc(n.externalClaimLink)
          : null,
      a = ft(ft(n?.cardMedia)?.defaultMedia)?.src1x,
      s = Uc(e),
      o = s.filter((h) => h.isLive),
      c = o.length > 0 ? o : s,
      l = c.length === 0 ? null : c.some((h) => h.isClaimed),
      u = r ? Ir(r) : null,
      d = Hc(o);
    return {
      game: {
        title: i,
        platform: A.PrimeGaming,
        link: r ?? qn,
        img: typeof a == "string" && a ? a : "/icon/128.png",
        ...(l === null ? {} : { claimed: l }),
        ...(d ? { endDate: d } : {}),
        ...(u ? { store: Bc[u] } : {}),
      },
      isClaimed: l,
      isLive: o.length > 0,
      canClaim: Qc(c),
      needsAccountLink: c.some((h) => h.needsAccountLink),
      externalPlatform: u,
    };
  }
  function Jc(t) {
    const e = ft(ft(ft(t)?.data)?.games)?.items;
    if (!Array.isArray(e))
      throw new Error("Prime Gaming offers response had an unexpected shape");
    return e.map(Yc).filter((n) => n !== null);
  }
  function Zc(t, e) {
    const n = ft(t);
    return n?.isSignedIn === !1
      ? "signed-out"
      : n?.isSignedIn !== !0
        ? "unknown"
        : n.isAmazonPrime === !1 &&
            n.isTwitchPrime === !1 &&
            !e.some((r) => r.canClaim === !0)
          ? "no-prime"
          : "unknown";
  }
  function jc(t) {
    const e = Jc(t),
      n = Zc(ft(ft(t)?.data)?.currentUser, e);
    if (n === "signed-out") return { status: n, offers: e };
    if (n === "no-prime") return { status: n };
    if (!e.some((i) => i.isClaimed !== null))
      throw new Error(
        "Prime Gaming offers carried no per-user claim state (signed out?)",
      );
    return { status: "ok", offers: e };
  }
  function Vc(t, e) {
    return t
      .filter((n) => n.isClaimed === !1 && n.isLive)
      .filter((n) => n.externalPlatform !== null && e.has(n.externalPlatform))
      .map((n) => n.game);
  }
  const zn = 1440 * 60 * 1e3;
  function De(t, e, n, i = zn) {
    return t.filter((r) => {
      const a = e[r.link];
      if (!a) return !0;
      const s = new Date(a),
        o = typeof i == "function" ? i(r, s) : i;
      return n.getTime() - s.getTime() >= o;
    });
  }
  function ce(t, e, n, i) {
    const r = new Set(n.map((s) => s.link)),
      a = Object.entries(t).filter(([s]) => r.has(s));
    return {
      ...Object.fromEntries(a),
      ...Object.fromEntries(e.map((s) => [s.link, i.toISOString()])),
    };
  }
  async function qc(t = fetch, e = kt) {
    const n = await t(`${e}/claims/home`, {
      credentials: "include",
      signal: AbortSignal.timeout(Xn),
    });
    nt(n, "Luna's claims page");
    const i = Xc(n),
      r = Wc(await n.text());
    if (!r) throw new Error("Luna claims page had no csrf token");
    const a = await t(`${i}/graphql`, {
      method: "POST",
      credentials: "include",
      signal: AbortSignal.timeout(Xn),
      headers: {
        "content-type": "application/json",
        "csrf-token": r,
        "client-id": "CarboniteApp",
        "prime-gaming-language": "en-US",
      },
      body: JSON.stringify({
        operationName: "PrimeFreeGames",
        variables: { pageSize: 999 },
        query: Mc,
      }),
    });
    if (a.status === 403) throw new st("Luna's GraphQL API answered 403");
    return (nt(a, "Luna's GraphQL API"), jc(JSON.parse(await a.text())));
  }
  function Xc(t) {
    if (!t.url) return kt;
    const { host: e } = new URL(t.url);
    if (!kr.includes(e)) throw new st(`Luna's claims page ended up on ${e}`);
    return `https://${e}`;
  }
  async function zc(t = fetch) {
    return (
      (
        await t(qn, {
          credentials: "include",
          redirect: "manual",
          signal: AbortSignal.timeout(Xn),
        })
      ).type === "opaqueredirect"
    );
  }
  function Dr(t) {
    if (!t) return null;
    try {
      const { host: e } = new URL(t);
      return Yt(e) ? e : null;
    } catch {
      return null;
    }
  }
  function tl(t, e) {
    return t.startsWith(`${kt}/`) ? e + t.slice(kt.length) : t;
  }
  function Gr(t, e) {
    return t.map((n) => ({
      ...n,
      game: { ...n.game, link: tl(n.game.link, e) },
    }));
  }
  const el = 1;
  async function nl(t, e) {
    if (!t?.updateSessionRules)
      throw new Error("declarativeNetRequest is unavailable in this browser");
    const n = kr.map((i, r) => ({
      id: el + r,
      priority: 1,
      action: {
        type: "modifyHeaders",
        requestHeaders: [
          { header: "origin", operation: "set", value: `https://${i}` },
        ],
      },
      condition: {
        urlFilter: `|https://${i}/graphql|`,
        initiatorDomains: [e],
        resourceTypes: ["xmlhttprequest"],
        requestMethods: ["post"],
      },
    }));
    await t.updateSessionRules({
      removeRuleIds: n.map((i) => i.id),
      addRules: n,
    });
  }
  const il =
      "https://store-site-backend-static-ipv4.ak.epicgames.com/freeGamesPromotions?locale=en-US",
    rl = "https://store.epicgames.com/",
    $r = "https://store.epicgames.com/en-US",
    al = "https://store.epicgames.com/en-US/free-games",
    Kt = "epicClaimed",
    le = "epicUnavailable",
    sl = 10800 * 1e3;
  function ol(t, e) {
    return (t.endDate ? Date.parse(t.endDate) : NaN) - e.getTime() < zn
      ? sl
      : zn;
  }
  function cl(t) {
    return t === "4.3.0" || t === "4.3.1";
  }
  function ll(t, e) {
    if (!t) return !1;
    const [n = 0, i = 0, r = 0] = t.split(".").map(Number);
    return n < 4 || (n === 4 && (i < 3 || (i === 3 && r < 4)));
  }
  function pt(t) {
    try {
      const e = new URL(t).pathname.match(/\/(p|bundle)\/([^/]+)/);
      return e ? `${e[1]}/${e[2]}` : null;
    } catch {
      return null;
    }
  }
  function Fr(t, e) {
    const n = e ? pt(e) : null;
    return n
      ? Object.fromEntries(Object.entries(t).filter(([i]) => pt(i) !== n))
      : { ...t };
  }
  function ul(t) {
    const e = Object.keys(t);
    return e.length === 0 ? null : e.reduce((n, i) => (t[i] > t[n] ? i : n));
  }
  function Al(t, e, n = []) {
    if (e.length === 0 && n.length === 0) return t;
    const i = new Set(e),
      r = new Set(n);
    return t.map((a) => {
      const s = pt(a.link);
      return s === null
        ? a
        : i.has(s)
          ? { ...a, claimed: !0 }
          : r.has(s)
            ? { ...a, unavailable: !0 }
            : a;
    });
  }
  function Gt(t) {
    return Array.isArray(t) ? t.filter((e) => typeof e == "string") : [];
  }
  function ti(t, e) {
    if (t == null) return t;
    const n = Gt(t).filter(e);
    return Array.isArray(t) && n.length === t.length ? t : n;
  }
  function dl(t) {
    try {
      const e = new URL(t);
      if (
        e.hostname === "epicgames.com" ||
        e.hostname.endsWith(".epicgames.com")
      )
        return (e.searchParams.set("lang", "en-US"), e.toString());
    } catch {}
    return t;
  }
  function Tr(t) {
    const e = [
      ...(t.catalogNs?.mappings ?? []).map((n) => n?.pageSlug),
      ...(t.offerMappings ?? []).map((n) => n?.pageSlug),
      t.productSlug,
    ];
    for (const n of e) {
      const i = hl(n);
      if (i) return i;
    }
    return "";
  }
  function hl(t) {
    const e = (t ?? "").trim().replace(/^\/+|\/+$/g, "");
    if (!e) return "";
    const n = e.split("/")[0] ?? "";
    return n === "[]" ? "" : n;
  }
  function fl(t) {
    const e = t.filter(
        (r) =>
          r.price?.totalPrice?.discountPrice === 0 &&
          (r.promotions?.promotionalOffers?.length ?? 0) > 0,
      ),
      n = new Set(e.map((r) => r.title)),
      i = t.filter(
        (r) =>
          !n.has(r.title) &&
          r.promotions?.upcomingPromotionalOffers?.[0]?.promotionalOffers?.[0]
            ?.discountSetting?.discountPercentage === 0,
      );
    return { current: e, future: i };
  }
  function ei(t, e) {
    const n = Tr(t),
      r =
        Array.isArray(t.categories) &&
        t.categories.some((s) => s?.path === "bundles")
          ? "bundle"
          : "p",
      a =
        (e
          ? t.promotions?.upcomingPromotionalOffers?.[0]?.promotionalOffers?.[0]
          : t.promotions?.promotionalOffers?.[0]?.promotionalOffers?.[0]) ?? {};
    return {
      title: t.title ?? "",
      platform: A.Epic,
      link: n ? `${$r}/${r}/${n}` : al,
      img:
        t.keyImages?.find((s) => s.type === "OfferImageWide")?.url ||
        t.keyImages?.find((s) => s.type === "Thumbnail")?.url ||
        t.keyImages?.[0]?.url ||
        "/icon/128.png",
      description: t.description ?? "",
      startDate: new Date(a.startDate ?? 0).toISOString(),
      endDate: new Date(a.endDate ?? 0).toISOString(),
      future: e,
    };
  }
  function ni(t, e) {
    const n = (a) => pt(a.link) ?? a.link,
      i = new Set(e.filter((a) => a.unavailable === !0).map(n)),
      r = new Set();
    return [...t, ...e]
      .filter((a) => {
        const s = n(a);
        return r.has(s) ? !1 : (r.add(s), !0);
      })
      .map((a) =>
        a.unavailable !== !0 && i.has(n(a)) ? { ...a, unavailable: !0 } : a,
      );
  }
  function nn(t, e) {
    const n = t
      .replace(/\S+@\S+/g, "…")
      .replace(/\S*:\/\/\S*|\S+\.[a-z]{2,}\/\S*/gi, "…")
      .replace(/\s+/g, " ")
      .trim();
    return n.length > e ? `${n.slice(0, e - 1)}…` : n;
  }
  const gl = 140,
    ml = 60;
  function pl(t) {
    const e = nn(wl(t), gl) || "unknown error",
      n = t instanceof Error ? nn(yl(t.stack), ml) : "";
    return n ? `${e} (at ${n})` : e;
  }
  function wl(t) {
    if (t instanceof Error)
      return t.message ? `${t.name}: ${t.message}` : t.name;
    const e = t?.message;
    return typeof e == "string" ? e : String(t);
  }
  function yl(t) {
    for (const e of (t ?? "").split(`
`)) {
      const n = e.match(/([\w.-]+\.js):(\d+):(\d+)/);
      if (!n) continue;
      const i =
        e.match(/^\s*at\s+(\S+)\s+\(/)?.[1] ?? e.match(/^\s*([^@\s]+)@/)?.[1];
      return i ? `${i} ${n[0]}` : n[0];
    }
    return "";
  }
  const Br = "activityLog",
    Rr = 500;
  let rn = Promise.resolve();
  function G(t, e = new Date()) {
    return Nr(t, e, () => !1);
  }
  function Nr(t, e, n) {
    const i = { at: e.toISOString(), text: Sl(t) };
    return (
      (rn = rn
        .then(async () => {
          const r = await Cl();
          n(r, i) || (await D(Br, [...r, i].slice(-30)));
        })
        .catch((r) => console.warn("Could not log activity:", r))),
      rn
    );
  }
  const bl = 60 * 6e4,
    Or = new WeakSet();
  function R(t, e, n = new Date()) {
    if (typeof e == "object" && e !== null) {
      if (Or.has(e)) return rn;
      Or.add(e);
    }
    return ue(`error in ${t}: ${pl(e)}`, bl, n);
  }
  function ue(t, e, n = new Date()) {
    return Nr(t, n, (i, r) =>
      i.some((a) => a.text === r.text && n.getTime() - Date.parse(a.at) < e),
    );
  }
  async function Cl() {
    const t = await k(Br);
    return Array.isArray(t) ? t.filter(El) : [];
  }
  function W(t) {
    try {
      const e = new URL(t ?? "");
      return `${e.host}${e.pathname}`;
    } catch {
      return "unknown page";
    }
  }
  function El(t) {
    const e = t;
    return typeof e?.at == "string" && typeof e.text == "string";
  }
  function Sl(t) {
    const e = t.replace(/\s+/g, " ").trim();
    return e.length > Rr ? `${e.slice(0, Rr - 1)}…` : e;
  }
  const Il = "fabLicense";
  function kl(t) {
    return t === "personal" ? "personal" : "professional";
  }
  const vl = /^[0-9a-f]{32}$/i;
  function Dl(t) {
    if (!t || typeof t != "object") return null;
    const { slug: e, offerId: n, priceTier: i, name: r } = t,
      a = i && typeof i == "object" ? i : {};
    return a.discountedPrice !== 0 ||
      typeof e != "string" ||
      typeof n != "string" ||
      !vl.test(n)
      ? null
      : {
          offerId: n,
          slug: e,
          isListedFree: a.price === 0,
          name: typeof r == "string" && r.trim() ? r.trim() : null,
        };
  }
  function Gl(t, e) {
    const n = t && typeof t == "object" ? t.licenses : void 0;
    if (!Array.isArray(n)) return null;
    const i = n.map(Dl).filter((r) => r !== null);
    return i.find((r) => r.slug === e) ?? i[0] ?? null;
  }
  function Lr(t) {
    if (!t || typeof t != "object") return !1;
    const e = t.priceTier;
    if (!e || typeof e != "object") return !1;
    const { discountedPrice: n, price: i } = e;
    return typeof n == "number" || (n === null && typeof i == "number");
  }
  function $l(t, e) {
    if (!t || typeof t != "object") return !1;
    const { uid: n, licenses: i } = t;
    return typeof n != "string" ||
      n.toLowerCase() !== e.toLowerCase() ||
      !Array.isArray(i)
      ? !1
      : i.some(Lr);
  }
  const Pr = 320,
    Fl = "https://www.fab.com/i/blades/free_content_blade",
    Tl = "https://www.fab.com/limited-time-free",
    an = "fabGames",
    sn = "fabClaimed",
    ii = "fabClaimAttempts",
    on = "https://www.fab.com",
    _r = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
    Bl = new RegExp(`^${_r}$`, "i"),
    Rl = new RegExp(`^/listings/(${_r})/?$`, "i");
  function Ae(t) {
    return typeof t == "object" && t !== null && !Array.isArray(t);
  }
  function Kr(t) {
    return `${on}/listings/${t}`;
  }
  function Ot(t) {
    try {
      const e = new URL(t ?? "");
      return e.origin !== on
        ? null
        : (Rl.exec(e.pathname)?.[1].toLowerCase() ?? null);
    } catch {
      return null;
    }
  }
  function Nl(t) {
    return `${on}/i/users/me/listings-states?listing_ids=${t}`;
  }
  const Ol = `${on}/i/users/me`;
  function Mr(t) {
    return t
      .filter((n) => typeof n == "string" && !Number.isNaN(Date.parse(n)))
      .reduce(
        (n, i) => (n === void 0 || Date.parse(i) < Date.parse(n) ? i : n),
        void 0,
      );
  }
  function Ll(t) {
    const e = Array.isArray(t) && Ae(t[0]) ? t[0] : null;
    if (!e) return "";
    const i = (Array.isArray(e.images) ? e.images : [])
      .filter(
        (r) => Ae(r) && typeof r.url == "string" && typeof r.width == "number",
      )
      .reduce(
        (r, a) =>
          r === null || Math.abs(a.width - Pr) < Math.abs(r.width - Pr) ? a : r,
        null,
      );
    return i ? i.url : typeof e.mediaUrl == "string" ? e.mediaUrl : "";
  }
  function Pl(t) {
    const e = Ae(t) ? t.listing : void 0;
    if (!Ae(e))
      throw new st("Fab's free content list has a tile without a listing");
    const { uid: n, title: i, licenses: r } = e;
    if (typeof n != "string" || !Bl.test(n))
      throw new st("Fab's free content list has a listing without a uid");
    const a = n.toLowerCase();
    if (typeof i != "string") throw new st(`Fab's listing ${a} has no title`);
    if (!Array.isArray(r) || r.length === 0)
      throw new st(`Fab's listing ${a} has no licences`);
    const s = r.filter(Lr);
    if (s.length === 0)
      throw new st(`Fab's listing ${a} has no licence with a readable price`);
    const o = s.filter((l) => l.priceTier.discountedPrice === 0);
    if (o.length === 0) return null;
    const c = Ae(e.user) ? e.user.sellerName : void 0;
    return {
      title: i,
      platform: A.Fab,
      link: Kr(a),
      img: Ll(e.thumbnails),
      description: typeof c == "string" ? c : void 0,
      startDate: Mr(o.map((l) => l.priceTier.discountStartDate)),
      endDate: Mr(o.map((l) => l.priceTier.discountEndDate)),
    };
  }
  function Wr(t) {
    if (!Ae(t) || !Array.isArray(t.tiles))
      throw new st("Fab's free content list has no tiles");
    return t.tiles.map(Pl).filter((e) => e !== null);
  }
  async function _l(t) {
    const e = nt(
      await t(Fl, { credentials: "omit" }),
      "Fab's free content list",
    );
    return Wr(await e.json());
  }
  function Ur(t, e) {
    const n = new Set(e.map((i) => i.toLowerCase()));
    return t.map((i) => {
      const r = Ot(i.link);
      return r !== null && n.has(r) ? { ...i, claimed: !0 } : i;
    });
  }
  const Kl = "https://store.steampowered.com/dynamicstore/userdata/",
    Ml = 3e3,
    Wl = /\/app\/(\d+)/;
  function Ge(t) {
    try {
      const e = new URL(t).pathname.match(Wl);
      return e ? Number(e[1]) : null;
    } catch {
      return null;
    }
  }
  function Ul(t) {
    const e = t?.rgOwnedApps;
    return !Array.isArray(e) || !e.every((n) => typeof n == "number")
      ? null
      : new Set(e);
  }
  function xr(t, e) {
    return e
      ? t.map((n) => {
          const i = Ge(n.link);
          return i !== null && e.has(i) ? { ...n, claimed: !0 } : n;
        })
      : t;
  }
  function xl(t, e, n) {
    return e && e.size > 0 ? xr(t, e) : ri(t, n);
  }
  function ri(t, e) {
    const n = (r) => Ge(r.link) ?? r.link,
      i = new Set(e.filter((r) => r?.claimed === !0).map(n));
    return t.map((r) => (i.has(n(r)) ? { ...r, claimed: !0 } : r));
  }
  const $e = "claimHistory",
    Hl = 2e3,
    Ql = Object.values(A),
    Yl = 200,
    Jl = /^[a-z]{2}(-[a-z0-9]{2,4})?$/;
  function Hr(t) {
    return typeof t == "string" && Ql.includes(t);
  }
  function Qr(t) {
    return (typeof t == "string" ? t.trim().slice(0, Yl) : "") || void 0;
  }
  function Zl(t) {
    if (typeof t != "object" || t === null) return null;
    const e = t;
    if (!Hr(e.platform)) return null;
    const n = Qr(e.title),
      i = Qr(e.store);
    return {
      platform: e.platform,
      ...(n ? { title: n } : {}),
      ...(i ? { store: i } : {}),
    };
  }
  function ai(t) {
    try {
      const { host: e, pathname: n } = new URL(t),
        i = n.toLowerCase().split("/").filter(Boolean),
        a = i.length > 1 && Jl.test(i[0]) ? i.slice(1) : i;
      return `${e.toLowerCase()}/${a.slice(0, 2).join("/")}`;
    } catch {
      return null;
    }
  }
  function si(t) {
    return t.toLocaleLowerCase().replace(/\s+/g, " ").trim();
  }
  function jl(t, e, n) {
    const i = t.filter((o) => o.platform === e.platform),
      r = e.title ? si(e.title) : null,
      a = r ? i.find((o) => si(o.title) === r) : void 0;
    if (a) return a;
    const s = n ? ai(n) : null;
    return s ? (i.find((o) => ai(o.link) === s) ?? null) : null;
  }
  function Yr(t, e, n) {
    const i = e?.title ?? t.title;
    if (!i) return null;
    const r = t.store ?? e?.store;
    return {
      title: i,
      platform: t.platform,
      ...(r ? { store: r } : {}),
      ...(e?.link ? { link: e.link } : {}),
      ...(e?.img ? { img: e.img } : {}),
      claimedAt: n.toISOString(),
    };
  }
  function Jr(t) {
    return `${t.platform}|${t.store ?? ""}|${si(t.title)}`;
  }
  function oi(t, e) {
    const n = Jr(e),
      i = (r) => r.link !== void 0;
    return i(e) && t.some((r) => i(r) && Jr(r) === n)
      ? t
      : [e, ...t].slice(0, Hl);
  }
  function Vl(t) {
    if (typeof t != "object" || t === null) return !1;
    const e = t;
    return (
      typeof e.title == "string" &&
      Hr(e.platform) &&
      typeof e.claimedAt == "string" &&
      !Number.isNaN(Date.parse(e.claimedAt))
    );
  }
  function Zr(t) {
    return Array.isArray(t) ? t.filter(Vl) : [];
  }
  function jr(t, e) {
    return t
      .filter((n) => n.claimed === !0)
      .map((n) => Yr({ platform: n.platform }, n, e))
      .filter((n) => n !== null)
      .reduceRight((n, i) => oi(n, i), []);
  }
  const cn = {
    [A.Epic]: "epicGames",
    [A.Steam]: "steamGames",
    [A.Fab]: an,
    [A.GOG]: "gogGames",
    [A.IndieGala]: "indieGalaGames",
    [A.PrimeGaming]: "primeGamingGames",
  };
  async function Fe(t = Object.values(A)) {
    const e = await Z([...t.map((n) => cn[n]), Kt, le]);
    return t.flatMap((n) => {
      const i = Array.isArray(e[cn[n]]) ? e[cn[n]] : [];
      return n === A.Epic ? Al(i, Gt(e[Kt]), Gt(e[le])) : i;
    });
  }
  async function ql(t, e, n) {
    const i = Yr(t, jl(await Fe([t.platform]), t, e), n);
    if (!i) {
      await G(
        `${t.platform} claim ${W(e)}: confirmed, but no listed game matches it, so it's not in Claimed`,
      );
      return;
    }
    await P($e, (r) => oi(Zr(r), i));
  }
  const Xl = { [A.Steam]: Ge, [A.GOG]: ai };
  async function zl(t, e) {
    const n = Xl[t],
      i = n && e ? n(e) : null;
    if (!n || i === null) return;
    const r = (a) => n(a.link) === i;
    await P(cn[t], (a) =>
      !Array.isArray(a) || !a.some((s) => r(s) && s.claimed !== !0)
        ? a
        : a.map((s) => (r(s) ? { ...s, claimed: !0 } : s)),
    );
  }
  async function ci(t, e, n = new Date()) {
    (await ql(t, e, n).catch((i) => R("claimHistory", i, n)),
      await zl(t.platform, e).catch((i) => R("claimMark", i, n)),
      await P("counter", (i) => Xe(i) + 1));
  }
  async function Vr(t = new Date()) {
    const e = jr(await Fe(), t);
    e.length !== 0 &&
      (await P($e, (n) => e.reduceRight((i, r) => oi(i, r), Zr(n))));
  }
  async function tu(t = new Date()) {
    (await k($e)) == null && (await P($e, async (e) => e ?? jr(await Fe(), t)));
  }
  const S = ke,
    eu = {
      [A.Epic]: ["store.epicgames.com"],
      [A.Steam]: ["store.steampowered.com"],
      [A.GOG]: ["www.gog.com"],
      [A.IndieGala]: ["freebies.indiegala.com", "www.indiegala.com"],
      [A.PrimeGaming]: ["gaming.amazon.com", "luna.amazon.com", ...oe],
    };
  function qr(t) {
    if (typeof t != "string") return !1;
    try {
      return new URL(t).protocol === "https:";
    } catch {
      return !1;
    }
  }
  function li(t, e) {
    return qr(e) && eu[t]?.includes(new URL(e).host) === !0;
  }
  const nu = [
      "pendingReasonSteamInvalid",
      "pendingReasonSteamUsed",
      "pendingReasonSteamRateLimited",
      "pendingReasonSteamRegion",
      "pendingReasonSteamNeedsBaseGame",
      "pendingReasonSteamSignedOut",
      "pendingReasonSteamFailed",
      "pendingReasonSteamUnfinished",
      "pendingReasonGiftNotShown",
      "pendingReasonGiftPageNotOpened",
      "pendingReasonGiftNoKey",
      "pendingReasonNotSteamKey",
      "pendingReasonKeyNotShown",
    ],
    ln = "pendingRedemptions";
  function un(t) {
    return t.code || t.redeemUrl;
  }
  function iu(t, e) {
    return [...t.filter((n) => un(n) !== un(e)), e];
  }
  function ru(t, e) {
    return !e || !t.some((n) => un(n) === e) ? t : t.filter((n) => un(n) !== e);
  }
  const au = ["GOG", "Windows", "Legacy", "Steam", "IndieGala"];
  function Xr(t) {
    if (typeof t != "object" || t === null) return null;
    const {
      code: e,
      platform: n,
      title: i,
      redeemUrl: r,
      addedAt: a,
      reasonKey: s,
      reason: o,
    } = t;
    if (
      typeof e != "string" ||
      typeof i != "string" ||
      typeof r != "string" ||
      typeof a != "string" ||
      !au.includes(n)
    )
      return null;
    const c = qr(r) ? r : "";
    return e === "" && c === ""
      ? null
      : {
          code: e,
          platform: n,
          title: i,
          redeemUrl: c,
          addedAt: a,
          ...(nu.includes(s) ? { reasonKey: s } : {}),
          ...(typeof o == "string" ? { reason: o } : {}),
        };
  }
  async function An(t) {
    try {
      return (await P(ln, (e) => iu(e ?? [], t)), !0);
    } catch (e) {
      return (
        console.error(
          "[pendingRedemptions] failed to persist a pending redemption:",
          e,
        ),
        !1
      );
    }
  }
  async function zr(t) {
    try {
      return (await P(ln, (e) => e && ru(e, t)), !0);
    } catch (e) {
      return (
        console.error(
          "[pendingRedemptions] failed to remove a pending redemption:",
          e,
        ),
        !1
      );
    }
  }
  var Mt = ((t) => (
    (t.BROWSER_START = "browser_start"),
    (t.HOURLY = "hourly"),
    (t.EVERY_6_HOURS = "every_6_hours"),
    (t.EVERY_12_HOURS = "every_12_hours"),
    (t.DAILY = "daily"),
    t
  ))(Mt || {});
  const ta = {
    browser_start: 0,
    hourly: 60,
    every_6_hours: 360,
    every_12_hours: 720,
    daily: 1440,
  };
  var ea = Object.defineProperty,
    su = (t, e) => {
      let n = {};
      for (var i in t) ea(n, i, { get: t[i], enumerable: !0 });
      return (ea(n, Symbol.toStringTag, { value: "Module" }), n);
    };
  const ou = new Map([
    [0, 65533],
    [128, 8364],
    [130, 8218],
    [131, 402],
    [132, 8222],
    [133, 8230],
    [134, 8224],
    [135, 8225],
    [136, 710],
    [137, 8240],
    [138, 352],
    [139, 8249],
    [140, 338],
    [142, 381],
    [145, 8216],
    [146, 8217],
    [147, 8220],
    [148, 8221],
    [149, 8226],
    [150, 8211],
    [151, 8212],
    [152, 732],
    [153, 8482],
    [154, 353],
    [155, 8250],
    [156, 339],
    [158, 382],
    [159, 376],
  ]);
  function cu(t) {
    var e;
    return (t >= 55296 && t <= 57343) || t > 1114111
      ? 65533
      : (e = ou.get(t)) !== null && e !== void 0
        ? e
        : t;
  }
  function lu(t) {
    const e = atob(t),
      n = e.length & -2,
      i = new Uint16Array(n / 2);
    for (let r = 0, a = 0; r < n; r += 2) {
      const s = e.charCodeAt(r),
        o = e.charCodeAt(r + 1);
      i[a++] = s | (o << 8);
    }
    return i;
  }
  const uu = lu(
    "QR08ALkAAgH6AYsDNQR2BO0EPgXZBQEGLAbdBxMISQrvCmQLfQurDKQNLw4fD4YPpA+6D/IPAAAAAAAAAAAAAAAAKhBMEY8TmxUWF2EYLBkxGuAa3RsJHDscWR8YIC8jSCSIJcMl6ie3Ku8rEC0CLjoupS7kLgAIRU1hYmNmZ2xtbm9wcnN0dVQAWgBeAGUAaQBzAHcAfgCBAIQAhwCSAJoAoACsALMAbABpAGcAO4DGAMZAUAA7gCYAJkBjAHUAdABlADuAwQDBQHIiZXZlAAJhAAFpeW0AcgByAGMAO4DCAMJAEGRyAADgNdgE3XIAYQB2AGUAO4DAAMBA8CFoYZFj4SFjcgBhZAAAoFMqAAFncIsAjgBvAG4ABGFmAADgNdg43fAlbHlGdW5jdGlvbgCgYSBpAG4AZwA7gMUAxUAAAWNzpACoAHIAAOA12Jzc6SFnbgCgVCJpAGwAZABlADuAwwDDQG0AbAA7gMQAxEAABGFjZWZvcnN1xQDYANoA7QDxAPYA+QD8AAABY3LJAM8AayNzbGFzaAAAoBYidgHTANUAAKDnKmUAZAAAoAYjeQARZIABY3J0AOAA5QDrAGEidXNlAACgNSLuI291bGxpcwCgLCFhAJJjcgAA4DXYBd1wAGYAAOA12Dnd5SF2ZdhiYwDyAOoAbSJwZXEAAKBOIgAHSE9hY2RlZmhpbG9yc3UXARoBHwE6AVIBVQFiAWQBZgGCAakB6QHtAfIBYwB5ACdkUABZADuAqQCpQIABY3B5ACUBKAE1AfUhdGUGYWmg0iJ0KGFsRGlmZmVyZW50aWFsRAAAoEUhbCJleXMAAKAtIQACYWVpb0EBRAFKAU0B8iFvbgxhZABpAGwAO4DHAMdAcgBjAAhhbiJpbnQAAKAwIm8AdAAKYQABZG5ZAV0BaSJsbGEAuGB0I2VyRG90ALdg8gA5AWkAp2NyImNsZQAAAkRNUFRwAXQBeQF9AW8AdAAAoJkiaSJudXMAAKCWIuwhdXMAoJUiaSJtZXMAAKCXIm8AAAFjc4cBlAFrKndpc2VDb250b3VySW50ZWdyYWwAAKAyImUjQ3VybHkAAAFEUZwBpAFvJXVibGVRdW90ZQAAoB0gdSJvdGUAAKAZIAACbG5wdbABtgHNAdgBbwBuAGWgNyIAoHQqgAFnaXQAvAHBAcUB8iJ1ZW50AKBhIm4AdAAAoC8i7yV1ckludGVncmFsAKAuIgABZnLRAdMBAKACIe8iZHVjdACgECJuLnRlckNsb2Nrd2lzZUNvbnRvdXJJbnRlZ3JhbAAAoDMi7yFzcwCgLypjAHIAAOA12J7ccABDoNMiYQBwAACgTSKABURKU1phY2VmaW9zAAsCEgIVAhgCGwIsAjQCOQI9AnMCfwNvoEUh9CJyYWhkAKARKWMAeQACZGMAeQAFZGMAeQAPZIABZ3JzACECJQIoAuchZXIAoCEgcgAAoKEhaAB2AACg5CoAAWF5MAIzAvIhb24OYRRkbAB0oAciYQCUY3IAAOA12AfdAAFhZkECawIAAWNtRQJnAvIjaXRpY2FsAAJBREdUUAJUAl8CYwJjInV0ZQC0YG8AdAFZAloC2WJiJGxlQWN1dGUA3WJyImF2ZQBgYGkibGRlANxi7yFuZACgxCJmJWVyZW50aWFsRAAAoEYhcAR9AgAAAAAAAIECjgIAABoDZgAA4DXYO91EoagAhQKJAm8AdAAAoNwgcSJ1YWwAAKBQIuIhbGUAA0NETFJVVpkCqAK1Au8C/wIRA28AbgB0AG8AdQByAEkAbgB0AGUAZwByAGEA7ADEAW8AdAKvAgAAAACwAqhgbiNBcnJvdwAAoNMhAAFlb7kC0AJmAHQAgAFBUlQAwQLGAs0CciJyb3cAAKDQIekkZ2h0QXJyb3cAoNQhZQDlACsCbgBnAAABTFLWAugC5SFmdAABQVLcAuECciJyb3cAAKD4J+kkZ2h0QXJyb3cAoPon6SRnaHRBcnJvdwCg+SdpImdodAAAAUFU9gL7AnIicm93AACg0iFlAGUAAKCoInAAQQIGAwAAAAALA3Iicm93AACg0SFvJHduQXJyb3cAAKDVIWUlcnRpY2FsQmFyAACgJSJuAAADQUJMUlRhJAM2AzoDWgNxA3oDciJyb3cAAKGTIUJVLAMwA2EAcgAAoBMpcCNBcnJvdwAAoPUhciJldmUAEWPlIWZ00gJDAwAASwMAAFIDaSVnaHRWZWN0b3IAAKBQKWUkZVZlY3RvcgAAoF4p5SJjdG9yQqC9IWEAcgAAoFYpaSJnaHQA1AFiAwAAaQNlJGVWZWN0b3IAAKBfKeUiY3RvckKgwSFhAHIAAKBXKWUAZQBBoKQiciJyb3cAAKCnIXIAcgBvAPcAtAIAAWN0gwOHA3IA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YwAAoN8i4SFycnCgtiEAoD0pgKIqImJjZG9zACsVMBU6FT4VQRVyImNhcAAAoEgqAAFhdTQVNxVwAACgRipwAACgSipvAHQAAKCNInIAAKBFKgDgKiIA/gACYWxydksVURVuFXMVcgByAG2gtyEAoDwpeQCAAWV2dwBYFWUVaRVxAHACXxUAAAAAYxVyAGUA4wAXFXUA4wAZFWUAZQAAoM4iZSJkZ2UAAKDPImUAbgA7gKQApEBlI2Fycm93AAABbHJ7FX8V5SFmdACgtiFpImdodAAAoLchZQDkAG0VAAFjaYsVkRVvAG4AaQBuAPQAkwFuAHQAAKAxImwiY3R5AACgLSOACUFIYWJjZGVmaGlqbG9yc3R1d3oAuBW7Fb8V1RXgFegV+RUKFhUWHxZUFlcWZRbFFtsW7xb7FgUXChdyAPIAtAJhAHIAAKBlKQACZ2xyc8YVyhXOFdAV5yFlcgCgICDlIXRoAKA4IfIA9QxoAHagECAAoKMiawHZFd4VYSJyb3cAAKAPKWEA4wBfAgABYXnkFecV8iFvbg9hNGQAoUYhYW/tFfQVAAFnciEC8RVyAACgyiF0InNlcQAAoHcqgAFnbG0A/xUCFgUWO4CwALBAdABhALRjcCJ0eXYAAKCxKQABaXIOFhIW8yFodACgfykA4DXYId1hAHIAAAFschsWHRYAoMMhAKDCIYACYWVnc3YAKBauAjYWOhY+Fm0AAKHEIm9zLhY0Fm4AZABzoMQi9SFpdACgZiZhIm1tYQDdY2kAbgAAoPIiAKH3AGlvQxZRFmQAZQAAgfcAO29KFksW90BuI3RpbWVzAACgxyJuAPgAUBZjAHkAUmRjAG8CXhYAAAAAYhZyAG4AAKAeI28AcAAAoA0jgAJscHR1dwBuFnEWdRaSFp4W7CFhciRgZgAA4DXYVd0AotkCZW1wc30WhBaJFo0WcQBkoFAibwB0AACgUSJpIm51cwAAoDgi7CF1cwCgFCLxInVhcmUAoKEiYgBsAGUAYgBhAHIAdwBlAGQAZwDlANcAbgCAAWFkaAClFqoWtBZyAHIAbwD3APUMbwB3AG4AYQByAHIAbwB3APMA8xVhI3Jwb29uAAABbHK8FsAWZQBmAPQAHBZpAGcAaAD0AB4WYgHJFs8WawBhAHIAbwD3AJILbwLUFgAAAADYFnIAbgAAoB8jbwBwAACgDCOAAWNvdADhFukW7BYAAXJ55RboFgDgNdi53FVkbAAAoPYp8iFvaxFhAAFkcvMW9xZvAHQAAKDxImkA5qC/JVsSAAFhaP8WAhdyAPIANQNhAPIA1wvhIm5nbGUAoKYpAAFjaQ4XEBd5AF9k5yJyYXJyAKD/JwAJRGFjZGVmZ2xtbm9wcXJzdHV4MRc4F0YXWxcyBF4XaRd5F40XrBe0F78X2RcVGCEYLRg1GEAYAAFEbzUXgRZvAPQA+BUAAWNzPBdCF3UAdABlADuA6QDpQPQhZXIAoG4qAAJhaW95TRdQF1YXWhfyIW9uG2FyAGOgViI7gOoA6kDsIW9uAKBVIk1kbwB0ABdhAAFEcmIXZhdvAHQAAKBSIgDgNdgi3XKhmipuF3QXYQB2AGUAO4DoAOhAZKCWKm8AdAAAoJgqgKGZKmlscwCAF4UXhxfuInRlcnMAoOcjAKATIWSglSpvAHQAAKCXKoABYXBzAJMXlheiF2MAcgATYXQAeQBzogUinxcAAAAAoRdlAHQAAKAFInAAMaADIDMBqRerFwCgBCAAoAUgAAFnc7AXsRdLYXAAAKACIAABZ3C4F7sXbwBuABlhZgAA4DXYVt2AAWFscwDFF8sXzxdyAHOg1SJsAACg4yl1AHMAAKBxKmkAAKG1A2x21RfYF28AbgC1Y/VjAAJjc3V24BfoF/0XEBgAAWlv5BdWF3IAYwAAoFYiaQLuFwAAAADwF+0ADQThIW50AAFnbPUX+Rd0AHIAAKCWKuUhc3MAoJUqgAFhZWkAAxgGGAoYbABzAD1gcwB0AACgXyJ2AESgYSJEAACgeCrwImFyc2wAoOUpAAFEYRkYHRhvAHQAAKBTInIAcgAAoHEpgAFjZGkAJxgqGO0XcgAAoC8hbwD0AIwCAAFhaDEYMhi3YzuA8ADwQAABbXI5GD0YbAA7gOsA60BvAACgrCCAAWNpcABGGEgYSxhsACFgcwD0ACwEAAFlb08YVxhjAHQAYQB0AGkAbwDuABoEbgBlAG4AdABpAGEAbADlADME4Ql1GAAAgRgAAIMYiBgAAAAAoRilGAAAqhgAALsYvhjRGAAA1xgnGWwAbABpAG4AZwBkAG8AdABzAGUA8QBlF3kARGRtImFsZQAAoEAmgAFpbHIAjRiRGJ0Y7CFpZwCgA/tpApcYAAAAAJoYZwAAoAD7aQBnAACgBPsA4DXYI93sIWlnAKAB++whaWcA4GYAagCAAWFsdACvGLIYthh0AACgbSZpAGcAAKAC+24AcwAAoLElbwBmAJJh8AHCGAAAxhhmAADgNdhX3QABYWvJGMwYbADsAGsEdqDUIgCg2SphI3J0aW50AACgDSoAAWFv2hgiGQABY3PeGB8ZsQPnGP0YBRkSGRUZAAAdGbID7xjyGPQY9xj5GAAA+xg7gL0AvUAAoFMhO4C8ALxAAKBVIQCgWSEAoFshswEBGQAAAxkAoFQhAKBWIbQCCxkOGQAAAAAQGTuAvgC+QACgVyEAoFwhNQAAoFghtgEZGQAAGxkAoFohAKBdITgAAKBeIWwAAKBEIHcAbgAAoCIjYwByAADgNdi73IAIRWFiY2RlZmdpamxub3JzdHYARhlKGVoZXhlmGWkZkhmWGZkZnRmgGa0ZxhnLGc8Z4BkjGmygZyIAoIwqgAFjbXAAUBlTGVgZ9SF0ZfVhbQBhAOSgswM6FgCghipyImV2ZQAfYQABaXliGWUZcgBjAB1hM2RvAHQAIWGAoWUibHFzAMYEcBl6GfGhZSLOBAAAdhlsAGEAbgD0AN8EgKF+KmNkbACBGYQZjBljAACgqSpvAHQAb6CAKmyggioAoIQqZeDbIgD+cwAAoJQqcgAA4DXYJN3noGsirATtIWVsAKA3IWMAeQBTZIChdyJFYWoApxmpGasZAKCSKgCgpSoAoKQqAAJFYWVztBm2Gb0ZwhkAoGkicABwoIoq8iFveACgiipxoIgq8aCIKrUZaQBtAACg5yJwAGYAAOA12FjdYQB2AOUAYwIAAWNp0xnWGXIAAKAKIW0AAKFzImVs3BneGQCgjioAoJAqAIM+ADtjZGxxco0E6xn0GfgZ/BkBGgABY2nvGfEZAKCnKnIAAKB6Km8AdAAAoNci0CFhcgCglSl1ImVzdAAAoHwqgAJhZGVscwAKGvQZFhrVBCAa8AEPGgAAFBpwAHIAbwD4AFkZcgAAoHgpcQAAAWxxxAQbGmwAZQBzAPMASRlpAO0A5AQAAWVuJxouGnIjdG5lcXEAAOBpIgD+xQAsGgAFQWFiY2Vma29zeUAaQxpmGmoabRqDGocalhrCGtMacgDyAMwCAAJpbG1yShpOGlAaVBpyAHMA8ABxD2YAvWBpAGwA9AASBQABZHJYGlsaYwB5AEpkAKGUIWN3YBpkGmkAcgAAoEgpAKCtIWEAcgAAoA8h6SFyYyVhgAFhbHIAcxp7Gn8a8iF0c3WgZSZpAHQAAKBlJuwhaXAAoCYg4yFvbgCguSJyAADgNdgl3XMAAAFld4wakRphInJvdwAAoCUpYSJyb3cAAKAmKYACYW1vcHIAnxqjGqcauhq+GnIAcgAAoP8h9CFodACgOyJrAAABbHKsGrMaZSRmdGFycm93AACgqSHpJGdodGFycm93AKCqIWYAAOA12Fnd4iFhcgCgFSCAAWNsdADIGswa0BpyAADgNdi93GEAcwDoAGka8iFvaydhAAFicNca2xr1IWxsAKBDIOghZW4AoBAg4Qr2GgAA/RoAAAgbExsaGwAAIRs7GwAAAAA+G2IbmRuVG6sbAACyG80b0htjAHUAdABlADuA7QDtQAChYyBpeQEbBhtyAGMAO4DuAO5AOGQAAWN4CxsNG3kANWRjAGwAO4ChAKFAAAFmcssCFhsA4DXYJt1yAGEAdgBlADuA7ADsQIChSCFpbm8AJxsyGzYbAAFpbisbLxtuAHQAAKAMKnQAAKAtIuYhaW4AoNwpdABhAACgKSHsIWlnM2GAAWFvcABDG1sbXhuAAWNndABJG0sbWRtyACthgAFlbHAAcQVRG1UbaQBuAOUAyAVhAHIA9AByBWgAMWFmAACgtyJlAGQAtWEAoggiY2ZvdGkbbRt1G3kb4SFyZQCgBSFpAG4AdKAeImkAZQAAoN0pZABvAPQAWxsAoisiY2VscIEbhRuPG5QbYQBsAACguiIAAWdyiRuNG2UAcgDzACMQ4wCCG2EicmhrAACgFyryIW9kAKA8KgACY2dwdJ8boRukG6gbeQBRZG8AbgAvYWYAAOA12FrdYQC5Y3UAZQBzAHQAO4C/AL9AAAFjabUbuRtyAADgNdi+3G4AAKIIIkVkc3bCG8QbyBvQAwCg+SJvAHQAAKD1Inag9CIAoPMiaaBiIOwhZGUpYesB1hsAANkbYwB5AFZkbAA7gO8A70AAA2NmbW9zdeYb7hvyG/Ub+hsFHAABaXnqG+0bcgBjADVhOWRyAADgNdgn3eEhdGg3YnAAZgAA4DXYW93jAf8bAAADHHIAAOA12L/c8iFjeVhk6yFjeVRkAARhY2ZnaGpvcxUcGhwiHCYcKhwtHDAcNRzwIXBhdqC6A/BjAAFleR4cIRzkIWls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ZmdobG1vcHJzdHV3CiwNLBEsHSwnLDEsQCxLLFIsYix6LIQsjyzLLOgs7Sz/LAotcgDyAAkDYQByAACgYykAAWNyFSwbLHUAdABlADuA+gD6QPIACQ1yAOMBIywAACUseQBeZHYAZQBtYQABaXkrLDAscgBjADuA+wD7QENkgAFhYmgANyw6LD0scgDyANEO7CFhY3FhYQDyAOAOAAFpckQsSCzzIWh0AKB+KQDgNdgy3XIAYQB2AGUAO4D5APlAYQFWLF8scgAAAWxyWixcLACgvyEAoL4hbABrAACggCUAAWN0Zix2LG8CbCwAAAAAcyxyAG4AZaAcI3IAAKAcI28AcAAAoA8jcgBpAACg+CUAAWFsfiyBLGMAcgBrYTuAqACoQAABZ3CILIssbwBuAHNhZgAA4DXYZt0AA2FkaGxzdZksniynLLgsuyzFLHIAcgBvAPcACQ1vAHcAbgBhAHIAcgBvAPcA2A5hI3Jwb29uAAABbHKvLLMsZQBmAPQAWyxpAGcAaAD0AF0sdQDzAKYOaQAAocUDaGzBLMIs0mNvAG4AxWPwI2Fycm93cwCgyCGAAWNpdADRLOEs5CxvAtcsAAAAAN4scgBuAGWgHSNyAACgHSNvAHAAAKAOI24AZwBvYXIAaQAAoPklYwByAADgNdjK3IABZGlyAPMs9yz6LG8AdAAAoPAi7CFkZWlhaQBmoLUlAKC0JQABYW0DLQYtcgDyAMosbAA7gPwA/EDhIm5nbGUAoKcpgAdBQkRhY2RlZmxub3Byc3oAJy0qLTAtNC2bLZ0toS2/LcMtxy3TLdgt3C3gLfwtcgDyABADYQByAHag6CoAoOkqYQBzAOgA/gIAAW5yOC08LechcnQAoJwpgANla25wcnN0AJkpSC1NLVQtXi1iLYItYQBwAHAA4QAaHG8AdABoAGkAbgDnAKEXgAFoaXIAoSmzJFotbwBwAPQAdCVooJUh7wD4JgABaXVmLWotZwBtAOEAuygAAWJwbi14LXMjZXRuZXEAceCKIgD+AODLKgD+cyNldG5lcQBx4IsiAP4A4MwqAP4AAWhyhi2KLWUAdADhABIraSNhbmdsZQAAAWxyki2WLeUhZnQAoLIiaSJnaHQAAKCzInkAMmThIXNoAKCiIoABZWxyAKcttC24LWKiKCKuLQAAAACyLWEAcgAAoLsicQAAoFoi7CFpcACg7iIAAWJ0vC1eD2EA8gBfD3IAAOA12DPddAByAOkAlS1zAHUAAAFicM0t0C0A4IIi0iAA4IMi0iBwAGYAAOA12GfdcgBvAPAAWQt0AHIA6QCaLQABY3XkLegtcgAA4DXYy9wAAWJw7C30LW4AAAFFZXUt8S0A4IoiAP5uAAABRWV/LfktAOCLIgD+6SJnemFnAKCaKYADY2Vmb3BycwANLhAuJS4pLiMuLi40LukhcmN1YQABZGkULiEuAAFiZxguHC5hAHIAAKBfKmUAcaAnIgCgWSLlIXJwAKAYIXIAAOA12DTdcABmAADgNdho3WWgQCJhAHQA6ABqD2MAcgAA4DXYzNzjCuQRUC4AAFQuAABYLmIuAAAAAGMubS5wLnQuAAAAAIguki4AAJouJxIqEnQAcgDpAB0ScgAA4DXYNd0AAUFhWy5eLnIA8gDnAnIA8gCTB75jAAFBYWYuaS5yAPIA4AJyAPIAjAdhAPAAeh5pAHMAAKD7IoABZHB0APgReS6DLgABZmx9LoAuAOA12GnddQDzAP8RaQBtAOUABBIAAUFhiy6OLnIA8gDuAnIA8gCaBwABY3GVLgoScgAA4DXYzdwAAXB0nS6hLmwAdQDzACUScgDpACASAARhY2VmaW9zdbEuvC7ELsguzC7PLtQu2S5jAAABdXm2LrsudABlADuA/QD9QE9kAAFpecAuwy5yAGMAd2FLZG4AO4ClAKVAcgAA4DXYNt1jAHkAV2RwAGYAAOA12GrdYwByAADgNdjO3AABY23dLt8ueQBOZGwAO4D/AP9AAAVhY2RlZmhpb3N38y73Lv8uAi8MLxAvEy8YLx0vIi9jInV0ZQB6YQABYXn7Lv4u8iFvbn5hN2RvAHQAfGEAAWV0Bi8KL3QAcgDmAB8QYQC2Y3IAAOA12DfdYwB5ADZk5yJyYXJyAKDdIXAAZgAA4DXYa91jAHIAAOA12M/cAAFqbiYvKC8AoA0gagAAoAwg",
  );
  var ut;
  (function (t) {
    ((t[(t.VALUE_LENGTH = 49152)] = "VALUE_LENGTH"),
      (t[(t.FLAG13 = 8192)] = "FLAG13"),
      (t[(t.BRANCH_LENGTH = 8064)] = "BRANCH_LENGTH"),
      (t[(t.JUMP_TABLE = 127)] = "JUMP_TABLE"));
  })(ut || (ut = {}));
  function Te(t) {
    "@babel/helpers - typeof";
    return (
      (Te =
        typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
          ? function (e) {
              return typeof e;
            }
          : function (e) {
              return e &&
                typeof Symbol == "function" &&
                e.constructor === Symbol &&
                e !== Symbol.prototype
                ? "symbol"
                : typeof e;
            }),
      Te(t)
    );
  }
  function Au(t, e) {
    if (Te(t) != "object" || !t) return t;
    var n = t[Symbol.toPrimitive];
    if (n !== void 0) {
      var i = n.call(t, e);
      if (Te(i) != "object") return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (e === "string" ? String : Number)(t);
  }
  function du(t) {
    var e = Au(t, "string");
    return Te(e) == "symbol" ? e : e + "";
  }
  function vt(t, e, n) {
    return (
      (e = du(e)) in t
        ? Object.defineProperty(t, e, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0,
          })
        : (t[e] = n),
      t
    );
  }
  var Y;
  (function (t) {
    ((t[(t.NUM = 35)] = "NUM"),
      (t[(t.SEMI = 59)] = "SEMI"),
      (t[(t.EQUALS = 61)] = "EQUALS"),
      (t[(t.ZERO = 48)] = "ZERO"),
      (t[(t.NINE = 57)] = "NINE"),
      (t[(t.LOWER_A = 97)] = "LOWER_A"),
      (t[(t.LOWER_F = 102)] = "LOWER_F"),
      (t[(t.LOWER_X = 120)] = "LOWER_X"),
      (t[(t.LOWER_Z = 122)] = "LOWER_Z"),
      (t[(t.UPPER_A = 65)] = "UPPER_A"),
      (t[(t.UPPER_F = 70)] = "UPPER_F"),
      (t[(t.UPPER_Z = 90)] = "UPPER_Z"));
  })(Y || (Y = {}));
  const na = 32;
  function ui(t) {
    return t >= Y.ZERO && t <= Y.NINE;
  }
  function hu(t) {
    return (
      (t >= Y.UPPER_A && t <= Y.UPPER_F) || (t >= Y.LOWER_A && t <= Y.LOWER_F)
    );
  }
  function fu(t) {
    return (
      (t >= Y.UPPER_A && t <= Y.UPPER_Z) ||
      (t >= Y.LOWER_A && t <= Y.LOWER_Z) ||
      ui(t)
    );
  }
  function gu(t) {
    return t === Y.EQUALS || fu(t);
  }
  var it;
  (function (t) {
    ((t[(t.EntityStart = 0)] = "EntityStart"),
      (t[(t.NumericStart = 1)] = "NumericStart"),
      (t[(t.NumericDecimal = 2)] = "NumericDecimal"),
      (t[(t.NumericHex = 3)] = "NumericHex"),
      (t[(t.NamedEntity = 4)] = "NamedEntity"));
  })(it || (it = {}));
  var Lt;
  (function (t) {
    ((t[(t.Legacy = 0)] = "Legacy"),
      (t[(t.Strict = 1)] = "Strict"),
      (t[(t.Attribute = 2)] = "Attribute"));
  })(Lt || (Lt = {}));
  var mu = class {
    constructor(t, e, n) {
      (vt(this, "decodeTree", void 0),
        vt(this, "emitCodePoint", void 0),
        vt(this, "errors", void 0),
        vt(this, "state", it.EntityStart),
        vt(this, "consumed", 1),
        vt(this, "result", 0),
        vt(this, "treeIndex", 0),
        vt(this, "excess", 1),
        vt(this, "decodeMode", Lt.Strict),
        vt(this, "runConsumed", 0),
        (this.decodeTree = t),
        (this.emitCodePoint = e),
        (this.errors = n));
    }
    startEntity(t) {
      ((this.decodeMode = t),
        (this.state = it.EntityStart),
        (this.result = 0),
        (this.treeIndex = 0),
        (this.excess = 1),
        (this.consumed = 1),
        (this.runConsumed = 0));
    }
    write(t, e) {
      switch (this.state) {
        case it.EntityStart:
          return t.charCodeAt(e) === Y.NUM
            ? ((this.state = it.NumericStart),
              (this.consumed += 1),
              this.stateNumericStart(t, e + 1))
            : ((this.state = it.NamedEntity), this.stateNamedEntity(t, e));
        case it.NumericStart:
          return this.stateNumericStart(t, e);
        case it.NumericDecimal:
          return this.stateNumericDecimal(t, e);
        case it.NumericHex:
          return this.stateNumericHex(t, e);
        case it.NamedEntity:
          return this.stateNamedEntity(t, e);
      }
    }
    stateNumericStart(t, e) {
      return e >= t.length
        ? -1
        : (t.charCodeAt(e) | na) === Y.LOWER_X
          ? ((this.state = it.NumericHex),
            (this.consumed += 1),
            this.stateNumericHex(t, e + 1))
          : ((this.state = it.NumericDecimal), this.stateNumericDecimal(t, e));
    }
    stateNumericHex(t, e) {
      for (; e < t.length; ) {
        const n = t.charCodeAt(e);
        if (ui(n) || hu(n)) {
          const i = n <= Y.NINE ? n - Y.ZERO : (n | na) - Y.LOWER_A + 10;
          ((this.result = this.result * 16 + i), this.consumed++, e++);
        } else return this.emitNumericEntity(n, 3);
      }
      return -1;
    }
    stateNumericDecimal(t, e) {
      for (; e < t.length; ) {
        const n = t.charCodeAt(e);
        if (ui(n))
          ((this.result = this.result * 10 + (n - Y.ZERO)),
            this.consumed++,
            e++);
        else return this.emitNumericEntity(n, 2);
      }
      return -1;
    }
    emitNumericEntity(t, e) {
      if (this.consumed <= e) {
        var n;
        return (
          (n = this.errors) === null ||
            n === void 0 ||
            n.absenceOfDigitsInNumericCharacterReference(this.consumed),
          0
        );
      }
      if (t === Y.SEMI) this.consumed += 1;
      else if (this.decodeMode === Lt.Strict) return 0;
      return (
        this.emitCodePoint(cu(this.result), this.consumed),
        this.errors &&
          (t !== Y.SEMI &&
            this.errors.missingSemicolonAfterCharacterReference(),
          this.errors.validateNumericCharacterReference(this.result)),
        this.consumed
      );
    }
    stateNamedEntity(t, e) {
      const { decodeTree: n } = this;
      let i = n[this.treeIndex],
        r = (i & ut.VALUE_LENGTH) >> 14;
      for (; e < t.length; ) {
        if (r === 0 && (i & ut.FLAG13) !== 0) {
          const s = (i & ut.BRANCH_LENGTH) >> 7;
          if (this.runConsumed === 0) {
            const o = i & ut.JUMP_TABLE;
            if (t.charCodeAt(e) !== o)
              return this.result === 0
                ? 0
                : this.emitNotTerminatedNamedEntity();
            (e++, this.excess++, this.runConsumed++);
          }
          for (; this.runConsumed < s; ) {
            if (e >= t.length) return -1;
            const o = this.runConsumed - 1,
              c = n[this.treeIndex + 1 + (o >> 1)],
              l = o % 2 === 0 ? c & 255 : (c >> 8) & 255;
            if (t.charCodeAt(e) !== l)
              return (
                (this.runConsumed = 0),
                this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity()
              );
            (e++, this.excess++, this.runConsumed++);
          }
          ((this.runConsumed = 0),
            (this.treeIndex += 1 + (s >> 1)),
            (i = n[this.treeIndex]),
            (r = (i & ut.VALUE_LENGTH) >> 14));
        }
        if (e >= t.length) break;
        const a = t.charCodeAt(e);
        if (a === Y.SEMI && r !== 0 && (i & ut.FLAG13) !== 0)
          return this.emitNamedEntityData(
            this.treeIndex,
            r,
            this.consumed + this.excess,
          );
        if (
          ((this.treeIndex = wu(n, i, this.treeIndex + Math.max(1, r), a)),
          this.treeIndex < 0)
        )
          return this.result === 0 ||
            (this.decodeMode === Lt.Attribute && (r === 0 || gu(a)))
            ? 0
            : this.emitNotTerminatedNamedEntity();
        if (
          ((i = n[this.treeIndex]), (r = (i & ut.VALUE_LENGTH) >> 14), r !== 0)
        ) {
          if (a === Y.SEMI)
            return this.emitNamedEntityData(
              this.treeIndex,
              r,
              this.consumed + this.excess,
            );
          this.decodeMode !== Lt.Strict &&
            (i & ut.FLAG13) === 0 &&
            ((this.result = this.treeIndex),
            (this.consumed += this.excess),
            (this.excess = 0));
        }
        (e++, this.excess++);
      }
      return -1;
    }
    emitNotTerminatedNamedEntity() {
      var t;
      const { result: e, decodeTree: n } = this,
        i = (n[e] & ut.VALUE_LENGTH) >> 14;
      return (
        this.emitNamedEntityData(e, i, this.consumed),
        (t = this.errors) === null ||
          t === void 0 ||
          t.missingSemicolonAfterCharacterReference(),
        this.consumed
      );
    }
    emitNamedEntityData(t, e, n) {
      const { decodeTree: i } = this;
      return (
        this.emitCodePoint(
          e === 1 ? i[t] & ~(ut.VALUE_LENGTH | ut.FLAG13) : i[t + 1],
          n,
        ),
        e === 3 && this.emitCodePoint(i[t + 2], n),
        n
      );
    }
    end() {
      switch (this.state) {
        case it.NamedEntity:
          return this.result !== 0 &&
            (this.decodeMode !== Lt.Attribute || this.result === this.treeIndex)
            ? this.emitNotTerminatedNamedEntity()
            : 0;
        case it.NumericDecimal:
          return this.emitNumericEntity(0, 2);
        case it.NumericHex:
          return this.emitNumericEntity(0, 3);
        case it.NumericStart:
          var t;
          return (
            (t = this.errors) === null ||
              t === void 0 ||
              t.absenceOfDigitsInNumericCharacterReference(this.consumed),
            0
          );
        case it.EntityStart:
          return 0;
      }
    }
  };
  function pu(t) {
    let e = "";
    const n = new mu(t, (i) => (e += String.fromCodePoint(i)));
    return function (r, a) {
      let s = 0,
        o = 0;
      for (; (o = r.indexOf("&", o)) >= 0; ) {
        ((e += r.slice(s, o)), n.startEntity(a));
        const l = n.write(r, o + 1);
        if (l < 0) {
          s = o + n.end();
          break;
        }
        ((s = o + l), (o = l === 0 ? s + 1 : s));
      }
      const c = e + r.slice(s);
      return ((e = ""), c);
    };
  }
  function wu(t, e, n, i) {
    const r = (e & ut.BRANCH_LENGTH) >> 7,
      a = e & ut.JUMP_TABLE;
    if (r === 0) return a !== 0 && i === a ? n : -1;
    if (a) {
      const l = i - a;
      return l < 0 || l >= r ? -1 : t[n + l] - 1;
    }
    const s = (r + 1) >> 1;
    let o = 0,
      c = r - 1;
    for (; o <= c; ) {
      const l = (o + c) >>> 1,
        u = (t[n + (l >> 1)] >> ((l & 1) * 8)) & 255;
      if (u < i) o = l + 1;
      else if (u > i) c = l - 1;
      else return t[n + s + l];
    }
    return -1;
  }
  const ia = pu(uu);
  function Ai(t, e = Lt.Legacy) {
    return ia(t, e);
  }
  function yu(t) {
    return ia(t, Lt.Attribute);
  }
  const ra = new Map([
      [34, "&quot;"],
      [38, "&amp;"],
      [39, "&apos;"],
      [60, "&lt;"],
      [62, "&gt;"],
    ]),
    aa =
      typeof String.prototype.codePointAt == "function"
        ? (t, e) => t.codePointAt(e)
        : (t, e) =>
            (t.charCodeAt(e) & 64512) === 55296
              ? (t.charCodeAt(e) - 55296) * 1024 +
                t.charCodeAt(e + 1) -
                56320 +
                65536
              : t.charCodeAt(e),
    bu = 1342177476;
  function sa(t) {
    let e,
      n = 0;
    const { length: i } = t;
    for (let r = 0; r < i; r++) {
      const a = t.charCodeAt(r);
      if (a < 128 && (((1342177476 >>> a) & 1) === 0 || a >= 64 || a < 32))
        continue;
      if (
        (e === void 0
          ? (e = t.substring(0, r))
          : n !== r && (e += t.substring(n, r)),
        a < 64)
      ) {
        ((e += ra.get(a)), (n = r + 1));
        continue;
      }
      const s = aa(t, r);
      ((e += `&#x${s.toString(16)};`), s !== a && r++, (n = r + 1));
    }
    return e === void 0 ? t : (n < i && (e += t.substr(n)), e);
  }
  function di(t, e) {
    return function (i) {
      let r,
        a = 0,
        s = "";
      for (; (r = t.exec(i)); )
        (a !== r.index && (s += i.substring(a, r.index)),
          (s += e.get(r[0].charCodeAt(0))),
          (a = r.index + 1));
      return s + i.substring(a);
    };
  }
  const Cu = di(/["&'<>]/g, ra),
    Eu = di(
      /["&\u00A0]/g,
      new Map([
        [34, "&quot;"],
        [38, "&amp;"],
        [160, "&nbsp;"],
      ]),
    ),
    Su = di(
      /[&<>\u00A0]/g,
      new Map([
        [38, "&amp;"],
        [60, "&lt;"],
        [62, "&gt;"],
        [160, "&nbsp;"],
      ]),
    );
  function Iu(t) {
    const e = new Map(),
      n = t.length;
    let i = 0,
      r = -1;
    function a() {
      const o = i;
      for (; i < n; ) {
        const c = t.charAt(i);
        if ((c < "0" || c > "9") && (c < "a" || c > "z")) break;
        i++;
      }
      return i === o ? 0 : Number.parseInt(t.slice(o, i), 36);
    }
    function s() {
      if (t[i] !== "&")
        throw new Error(`Child entry missing value near index ${i}`);
      const o = i,
        c = t.indexOf(";", i + 1);
      if (c === -1)
        throw new Error(`Unterminated entity starting at index ${o}`);
      return ((i = c + 1), t.slice(o, i));
    }
    for (; i < n; ) {
      const o = a(),
        c = r === -1 ? o : r + o + 1;
      let l;
      if ((t[i] === "&" && (l = s()), t[i] === "{")) {
        i++;
        let u = a(),
          d = u;
        const h = s();
        if (t[i] === "{")
          throw new Error("Unexpected nested '{' beyond depth 2");
        if (t[i] === "}") (e.set(c, { value: l, next: d, nextValue: h }), i++);
        else {
          const y = new Map([[d, h]]);
          let p = d;
          for (; i < n && t[i] !== "}"; ) {
            ((u = a()), (d = p + u + 1));
            const f = s();
            if (t[i] === "{")
              throw new Error("Unexpected nested '{' beyond depth 2");
            (y.set(d, f), (p = d));
          }
          if (t[i] !== "}") throw new Error("Unterminated child block");
          (i++, e.set(c, { value: l, next: y }));
        }
      } else {
        if (l === void 0)
          throw new Error(`Malformed encode trie: missing value at index ${i}`);
        e.set(c, l);
      }
      r = c;
    }
    return e;
  }
  const ku = Iu(
      "9&Tab;&NewLine;m&excl;&quot;&num;&dollar;&percnt;&amp;&apos;&lpar;&rpar;&ast;&plus;&comma;1&period;&sol;a&colon;&semi;&lt;{6he&nvlt;}&equals;{6hx&bne;}&gt;{6he&nvgt;}&quest;&commat;q&lbrack;&bsol;&rbrack;&Hat;&lowbar;&DiacriticalGrave;5{2y&fjlig;}k&lbrace;&verbar;&rbrace;y&nbsp;&iexcl;&cent;&pound;&curren;&yen;&brvbar;&sect;&die;&copy;&ordf;&laquo;&not;&shy;&circledR;&macr;&deg;&PlusMinus;&sup2;&sup3;&acute;&micro;&para;&centerdot;&cedil;&sup1;&ordm;&raquo;&frac14;&frac12;&frac34;&iquest;&Agrave;&Aacute;&Acirc;&Atilde;&Auml;&angst;&AElig;&Ccedil;&Egrave;&Eacute;&Ecirc;&Euml;&Igrave;&Iacute;&Icirc;&Iuml;&ETH;&Ntilde;&Ograve;&Oacute;&Ocirc;&Otilde;&Ouml;&times;&Oslash;&Ugrave;&Uacute;&Ucirc;&Uuml;&Yacute;&THORN;&szlig;&agrave;&aacute;&acirc;&atilde;&auml;&aring;&aelig;&ccedil;&egrave;&eacute;&ecirc;&euml;&igrave;&iacute;&icirc;&iuml;&eth;&ntilde;&ograve;&oacute;&ocirc;&otilde;&ouml;&div;&oslash;&ugrave;&uacute;&ucirc;&uuml;&yacute;&thorn;&yuml;&Amacr;&amacr;&Abreve;&abreve;&Aogon;&aogon;&Cacute;&cacute;&Ccirc;&ccirc;&Cdot;&cdot;&Ccaron;&ccaron;&Dcaron;&dcaron;&Dstrok;&dstrok;&Emacr;&emacr;2&Edot;&edot;&Eogon;&eogon;&Ecaron;&ecaron;&Gcirc;&gcirc;&Gbreve;&gbreve;&Gdot;&gdot;&Gcedil;1&Hcirc;&hcirc;&Hstrok;&hstrok;&Itilde;&itilde;&Imacr;&imacr;2&Iogon;&iogon;&Idot;&imath;&IJlig;&ijlig;&Jcirc;&jcirc;&Kcedil;&kcedil;&kgreen;&Lacute;&lacute;&Lcedil;&lcedil;&Lcaron;&lcaron;&Lmidot;&lmidot;&Lstrok;&lstrok;&Nacute;&nacute;&Ncedil;&ncedil;&Ncaron;&ncaron;&napos;&ENG;&eng;&Omacr;&omacr;2&Odblac;&odblac;&OElig;&oelig;&Racute;&racute;&Rcedil;&rcedil;&Rcaron;&rcaron;&Sacute;&sacute;&Scirc;&scirc;&Scedil;&scedil;&Scaron;&scaron;&Tcedil;&tcedil;&Tcaron;&tcaron;&Tstrok;&tstrok;&Utilde;&utilde;&Umacr;&umacr;&Ubreve;&ubreve;&Uring;&uring;&Udblac;&udblac;&Uogon;&uogon;&Wcirc;&wcirc;&Ycirc;&ycirc;&Yuml;&Zacute;&zacute;&Zdot;&zdot;&Zcaron;&zcaron;j&fnof;y&imped;1r&gacute;1t&jmath;3y&circ;&caron;g&breve;&DiacriticalDot;&ring;&ogon;&DiacriticalTilde;&dblac;1f&DownBreve;3j&Alpha;&Beta;&Gamma;&Delta;&Epsilon;&Zeta;&Eta;&Theta;&Iota;&Kappa;&Lambda;&Mu;&Nu;&Xi;&Omicron;&Pi;&Rho;1&Sigma;&Tau;&Upsilon;&Phi;&Chi;&Psi;&ohm;7&alpha;&beta;&gamma;&delta;&epsi;&zeta;&eta;&theta;&iota;&kappa;&lambda;&mu;&nu;&xi;&omicron;&pi;&rho;&sigmaf;&sigma;&tau;&upsi;&phi;&chi;&psi;&omega;7&thetasym;&Upsi;2&phiv;&piv;5&Gammad;&digamma;i&kappav;&rhov;3&epsiv;&backepsilon;a&IOcy;&DJcy;&GJcy;&Jukcy;&DScy;&Iukcy;&YIcy;&Jsercy;&LJcy;&NJcy;&TSHcy;&KJcy;1&Ubrcy;&DZcy;&Acy;&Bcy;&Vcy;&Gcy;&Dcy;&IEcy;&ZHcy;&Zcy;&Icy;&Jcy;&Kcy;&Lcy;&Mcy;&Ncy;&Ocy;&Pcy;&Rcy;&Scy;&Tcy;&Ucy;&Fcy;&KHcy;&TScy;&CHcy;&SHcy;&SHCHcy;&HARDcy;&Ycy;&SOFTcy;&Ecy;&YUcy;&YAcy;&acy;&bcy;&vcy;&gcy;&dcy;&iecy;&zhcy;&zcy;&icy;&jcy;&kcy;&lcy;&mcy;&ncy;&ocy;&pcy;&rcy;&scy;&tcy;&ucy;&fcy;&khcy;&tscy;&chcy;&shcy;&shchcy;&hardcy;&ycy;&softcy;&ecy;&yucy;&yacy;1&iocy;&djcy;&gjcy;&jukcy;&dscy;&iukcy;&yicy;&jsercy;&ljcy;&njcy;&tshcy;&kjcy;1&ubrcy;&dzcy;5gi&ensp;&emsp;&emsp13;&emsp14;1&numsp;&puncsp;&ThinSpace;&hairsp;&NegativeMediumSpace;&zwnj;&zwj;&lrm;&rlm;&dash;2&ndash;&mdash;&horbar;&Verbar;1&lsquo;&CloseCurlyQuote;&lsquor;1&ldquo;&CloseCurlyDoubleQuote;&bdquo;1&dagger;&Dagger;&bull;2&nldr;&hellip;9&permil;&pertenk;&prime;&Prime;&tprime;&backprime;3&lsaquo;&rsaquo;3&oline;2&caret;1&hybull;&frasl;a&bsemi;7&qprime;7&MediumSpace;{6bu&ThickSpace;}&NoBreak;&af;&InvisibleTimes;&ic;20&euro;1a&tdot;&DotDot;11&complexes;2&incare;4&gscr;&hamilt;&Hfr;&Hopf;&planckh;&hbar;&imagline;&Ifr;&lagran;&ell;1&naturals;&numero;&copysr;&weierp;&Popf;&Qopf;&realine;&real;&reals;&rx;3&trade;1&integers;2&mho;&zeetrf;&iiota;2&bernou;&Cayleys;1&escr;&Escr;&Fouriertrf;1&Mellintrf;&order;&alefsym;&beth;&gimel;&daleth;c&CapitalDifferentialD;&dd;&ee;&ii;a&frac13;&frac23;&frac15;&frac25;&frac35;&frac45;&frac16;&frac56;&frac18;&frac38;&frac58;&frac78;1d&larr;&ShortUpArrow;&rarr;&darr;&harr;&updownarrow;&nwarr;&nearr;&LowerRightArrow;&LowerLeftArrow;&nlarr;&nrarr;1&rarrw;{mw&nrarrw;}&Larr;&Uarr;&Rarr;&Darr;&larrtl;&rarrtl;&LeftTeeArrow;&mapstoup;&map;&DownTeeArrow;1&hookleftarrow;&hookrightarrow;&larrlp;&looparrowright;&harrw;&nharr;1&lsh;&rsh;&ldsh;&rdsh;1&crarr;&cularr;&curarr;2&circlearrowleft;&circlearrowright;&leftharpoonup;&DownLeftVector;&RightUpVector;&LeftUpVector;&rharu;&DownRightVector;&dharr;&dharl;&RightArrowLeftArrow;&udarr;&LeftArrowRightArrow;&leftleftarrows;&upuparrows;&rightrightarrows;&ddarr;&leftrightharpoons;&Equilibrium;&nlArr;&nhArr;&nrArr;&DoubleLeftArrow;&DoubleUpArrow;&DoubleRightArrow;&dArr;&DoubleLeftRightArrow;&DoubleUpDownArrow;&nwArr;&neArr;&seArr;&swArr;&lAarr;&rAarr;1&zigrarr;6&larrb;&rarrb;f&DownArrowUpArrow;7&loarr;&roarr;&hoarr;&forall;&comp;&part;{mw&npart;}&exist;&nexist;&empty;1&Del;&Element;&NotElement;1&ni;&notni;2&prod;&coprod;&sum;&minus;&MinusPlus;&dotplus;1&Backslash;&lowast;&compfn;1&radic;2&prop;&infin;&angrt;&ang;{6he&nang;}&angmsd;&angsph;&mid;&nmid;&DoubleVerticalBar;&NotDoubleVerticalBar;&and;&or;&cap;{1e68&caps;}&cup;{1e68&cups;}&int;&Int;&iiint;&conint;&Conint;&Cconint;&cwint;&ClockwiseContourIntegral;&awconint;&there4;&becaus;&ratio;&Colon;&dotminus;1&mDDot;&homtht;&sim;{6he&nvsim;}&backsim;{mp&race;}&ac;{mr&acE;}&acd;&VerticalTilde;&NotTilde;&eqsim;{mw&nesim;}&sime;&NotTildeEqual;&cong;&simne;&ncong;&ap;&nap;&ape;&apid;{mw&napid;}&backcong;&asympeq;{6he&nvap;}&bump;{mw&nbump;}&bumpe;{mw&nbumpe;}&doteq;{mw&nedot;}&doteqdot;&efDot;&erDot;&Assign;&ecolon;&ecir;&circeq;1&wedgeq;&veeeq;1&triangleq;2&equest;&ne;&Congruent;{6hx&bnequiv;}&nequiv;1&le;{6he&nvle;}&ge;{6he&nvge;}&lE;{mw&nlE;}&gE;{mw&ngE;}&lnE;{1e68&lvertneqq;}&gnE;{1e68&gvertneqq;}&ll;{mw&nLtv;5uh&nLt;}&gg;{mw&nGtv;5uh&nGt;}&between;&NotCupCap;&nless;&ngt;&nle;&nge;&lesssim;&GreaterTilde;&nlsim;&ngsim;&LessGreater;&gl;&NotLessGreater;&NotGreaterLess;&pr;&sc;&prcue;&sccue;&PrecedesTilde;&scsim;{mw&NotSucceedsTilde;}&NotPrecedes;&NotSucceeds;&sub;{6he&NotSubset;}&sup;{6he&NotSuperset;}&nsub;&nsup;&sube;&supe;&NotSubsetEqual;&NotSupersetEqual;&subne;{1e68&varsubsetneq;}&supne;{1e68&varsupsetneq;}1&cupdot;&UnionPlus;&sqsub;{mw&NotSquareSubset;}&sqsup;{mw&NotSquareSuperset;}&sqsube;&sqsupe;&sqcap;{1e68&sqcaps;}&sqcup;{1e68&sqcups;}&CirclePlus;&CircleMinus;&CircleTimes;&osol;&CircleDot;&circledcirc;&circledast;1&circleddash;&boxplus;&boxminus;&boxtimes;&dotsquare;&RightTee;&dashv;&DownTee;&bot;1&models;&DoubleRightTee;&Vdash;&Vvdash;&VDash;&nvdash;&nvDash;&nVdash;&nVDash;&prurel;1&LeftTriangle;&RightTriangle;&LeftTriangleEqual;{6he&nvltrie;}&RightTriangleEqual;{6he&nvrtrie;}&origof;&imof;&multimap;&hercon;&intcal;&veebar;1&barvee;&angrtvb;&lrtri;&bigwedge;&bigvee;&bigcap;&bigcup;&diam;&sdot;&sstarf;&divideontimes;&bowtie;&ltimes;&rtimes;&leftthreetimes;&rightthreetimes;&backsimeq;&curlyvee;&curlywedge;&Sub;&Sup;&Cap;&Cup;&fork;&epar;&lessdot;&gtdot;&Ll;{mw&nLl;}&Gg;{mw&nGg;}&leg;{1e68&lesg;}&gel;{1e68&gesl;}2&cuepr;&cuesc;&NotPrecedesSlantEqual;&NotSucceedsSlantEqual;&NotSquareSubsetEqual;&NotSquareSupersetEqual;2&lnsim;&gnsim;&precnsim;&scnsim;&nltri;&NotRightTriangle;&nltrie;&NotRightTriangleEqual;&vellip;&ctdot;&utdot;&dtdot;&disin;&isinsv;&isins;&isindot;{mw&notindot;}&notinvc;&notinvb;1&isinE;{mw&notinE;}&nisd;&xnis;&nis;&notnivc;&notnivb;6&barwed;&Barwed;1&lceil;&rceil;&LeftFloor;&rfloor;&drcrop;&dlcrop;&urcrop;&ulcrop;&bnot;1&profline;&profsurf;1&telrec;&target;5&ulcorn;&urcorn;&dlcorn;&drcorn;2&frown;&smile;9&cylcty;&profalar;7&topbot;6&ovbar;1&solbar;1o&angzarr;1f&lmoustache;&rmoustache;2&OverBracket;&bbrk;&bbrktbrk;11&OverParenthesis;&UnderParenthesis;&OverBrace;&UnderBrace;2&trpezium;4&elinters;1n&blank;4k&circledS;1j&boxh;1&boxv;9&boxdr;3&boxdl;3&boxur;3&boxul;3&boxvr;7&boxvl;7&boxhd;7&boxhu;7&boxvh;j&boxH;&boxV;&boxdR;&boxDr;&boxDR;&boxdL;&boxDl;&boxDL;&boxuR;&boxUr;&boxUR;&boxuL;&boxUl;&boxUL;&boxvR;&boxVr;&boxVR;&boxvL;&boxVl;&boxVL;&boxHd;&boxhD;&boxHD;&boxHu;&boxhU;&boxHU;&boxvH;&boxVh;&boxVH;j&uhblk;3&lhblk;3&block;8&blk14;&blk12;&blk34;d&square;8&blacksquare;&EmptyVerySmallSquare;1&rect;&marker;2&fltns;1&bigtriangleup;&blacktriangle;&triangle;2&blacktriangleright;&rtri;3&bigtriangledown;&blacktriangledown;&dtri;2&blacktriangleleft;&ltri;6&loz;&cir;w&tridot;2&bigcirc;8&ultri;&urtri;&lltri;&EmptySmallSquare;&FilledSmallSquare;8&bigstar;&star;7&phone;1d&female;1&male;t&spades;2&clubs;1&hearts;&diamondsuit;3&sung;2&flat;&natural;&sharp;4j&check;3&cross;8&malt;l&sext;x&VerticalSeparator;p&lbbrk;&rbbrk;2c&bsolhsub;&suphsol;s&LeftDoubleBracket;&RightDoubleBracket;&lang;&rang;&Lang;&Rang;&loang;&roang;7&longleftarrow;&longrightarrow;&longleftrightarrow;&DoubleLongLeftArrow;&DoubleLongRightArrow;&DoubleLongLeftRightArrow;1&longmapsto;2&dzigrarr;76&nvlArr;&nvrArr;&nvHarr;&Map;6&lbarr;&bkarow;&lBarr;&dbkarow;&drbkarow;&DDotrahd;&UpArrowBar;&DownArrowBar;2&Rarrtl;2&latail;&ratail;&lAtail;&rAtail;&larrfs;&rarrfs;&larrbfs;&rarrbfs;2&nwarhk;&nearhk;&hksearow;&hkswarow;&nwnear;&nesear;&seswar;&swnwar;8&rarrc;{mw&nrarrc;}1&cudarrr;&ldca;&rdca;&cudarrl;&larrpl;2&curarrm;&cularrp;7&rarrpl;2&harrcir;&Uarrocir;&lurdshar;&ldrushar;2&LeftRightVector;&RightUpDownVector;&DownLeftRightVector;&LeftUpDownVector;&LeftVectorBar;&RightVectorBar;&RightUpVectorBar;&RightDownVectorBar;&DownLeftVectorBar;&DownRightVectorBar;&LeftUpVectorBar;&LeftDownVectorBar;&LeftTeeVector;&RightTeeVector;&RightUpTeeVector;&RightDownTeeVector;&DownLeftTeeVector;&DownRightTeeVector;&LeftUpTeeVector;&LeftDownTeeVector;&lHar;&uHar;&rHar;&dHar;&luruhar;&ldrdhar;&ruluhar;&rdldhar;&lharul;&llhard;&rharul;&lrhard;&udhar;&duhar;&RoundImplies;&erarr;&simrarr;&larrsim;&rarrsim;&rarrap;&ltlarr;1&gtrarr;&subrarr;1&suplarr;&lfisht;&rfisht;&ufisht;&dfisht;5&lopar;&ropar;4&lbrke;&rbrke;&lbrkslu;&rbrksld;&lbrksld;&rbrkslu;&langd;&rangd;&lparlt;&rpargt;&gtlPar;&ltrPar;3&vzigzag;1&vangrt;&angrtvbd;6&ange;&range;&dwangle;&uwangle;&angmsdaa;&angmsdab;&angmsdac;&angmsdad;&angmsdae;&angmsdaf;&angmsdag;&angmsdah;&bemptyv;&demptyv;&cemptyv;&raemptyv;&laemptyv;&ohbar;&omid;&opar;1&operp;1&olcross;&odsold;1&olcir;&ofcir;&olt;&ogt;&cirscir;&cirE;&solb;&bsolb;3&boxbox;3&trisb;&rtriltri;&LeftTriangleBar;{mw&NotLeftTriangleBar;}&RightTriangleBar;{mw&NotRightTriangleBar;}b&iinfin;&infintie;&nvinfin;4&eparsl;&smeparsl;&eqvparsl;5&blacklozenge;8&RuleDelayed;1&dsol;9&bigodot;&bigoplus;&bigotimes;1&biguplus;1&bigsqcup;5&iiiint;&fpartint;2&cirfnint;&awint;&rppolint;&scpolint;&npolint;&pointint;&quatint;&intlarhk;a&pluscir;&plusacir;&simplus;&plusdu;&plussim;&plustwo;1&mcomma;&minusdu;2&loplus;&roplus;&Cross;&timesd;&timesbar;1&smashp;&lotimes;&rotimes;&otimesas;&Otimes;&odiv;&triplus;&triminus;&tritime;&intprod;2&amalg;&capdot;1&ncup;&ncap;&capand;&cupor;&cupcap;&capcup;&cupbrcap;&capbrcup;&cupcup;&capcap;&ccups;&ccaps;2&ccupssm;2&And;&Or;&andand;&oror;&orslope;&andslope;1&andv;&orv;&andd;&ord;1&wedbar;6&sdote;3&simdot;2&congdot;{mw&ncongdot;}&easter;&apacir;&apE;{mw&napE;}&eplus;&pluse;&Esim;&Colone;&Equal;1&ddotseq;&equivDD;&ltcir;&gtcir;&ltquest;&gtquest;&leqslant;{mw&nleqslant;}&geqslant;{mw&ngeqslant;}&lesdot;&gesdot;&lesdoto;&gesdoto;&lesdotor;&gesdotol;&lap;&gap;&lne;&gne;&lnap;&gnap;&lEg;&gEl;&lsime;&gsime;&lsimg;&gsiml;&lgE;&glE;&lesges;&gesles;&els;&egs;&elsdot;&egsdot;&el;&eg;2&siml;&simg;&simlE;&simgE;&LessLess;{mw&NotNestedLessLess;}&GreaterGreater;{mw&NotNestedGreaterGreater;}1&glj;&gla;&ltcc;&gtcc;&lescc;&gescc;&smt;&lat;&smte;{1e68&smtes;}&late;{1e68&lates;}&bumpE;&PrecedesEqual;{mw&NotPrecedesEqual;}&sce;{mw&NotSucceedsEqual;}2&prE;&scE;&precneqq;&scnE;&prap;&scap;&precnapprox;&scnap;&Pr;&Sc;&subdot;&supdot;&subplus;&supplus;&submult;&supmult;&subedot;&supedot;&subE;{mw&nsubE;}&supE;{mw&nsupE;}&subsim;&supsim;2&subnE;{1e68&varsubsetneqq;}&supnE;{1e68&varsupsetneqq;}2&csub;&csup;&csube;&csupe;&subsup;&supsub;&subsub;&supsup;&suphsub;&supdsub;&forkv;&topfork;&mlcp;8&Dashv;1&Vdashl;&Barv;&vBar;&vBarv;1&Vbar;&Not;&bNot;&rnmid;&cirmid;&midcir;&topcir;&nhpar;&parsim;9&parsl;{6hx&nparsl;}y7r{17ks&Ascr;1&Cscr;&Dscr;2&Gscr;2&Jscr;&Kscr;2&Nscr;&Oscr;&Pscr;&Qscr;1&Sscr;&Tscr;&Uscr;&Vscr;&Wscr;&Xscr;&Yscr;&Zscr;&ascr;&bscr;&cscr;&dscr;1&fscr;1&hscr;&iscr;&jscr;&kscr;&lscr;&mscr;&nscr;1&pscr;&qscr;&rscr;&sscr;&tscr;&uscr;&vscr;&wscr;&xscr;&yscr;&zscr;1g&Afr;&Bfr;1&Dfr;&Efr;&Ffr;&Gfr;2&Jfr;&Kfr;&Lfr;&Mfr;&Nfr;&Ofr;&Pfr;&Qfr;1&Sfr;&Tfr;&Ufr;&Vfr;&Wfr;&Xfr;&Yfr;1&afr;&bfr;&cfr;&dfr;&efr;&ffr;&gfr;&hfr;&ifr;&jfr;&kfr;&lfr;&mfr;&nfr;&ofr;&pfr;&qfr;&rfr;&sfr;&tfr;&ufr;&vfr;&wfr;&xfr;&yfr;&zfr;&Aopf;&Bopf;1&Dopf;&Eopf;&Fopf;&Gopf;1&Iopf;&Jopf;&Kopf;&Lopf;&Mopf;1&Oopf;3&Sopf;&Topf;&Uopf;&Vopf;&Wopf;&Xopf;&Yopf;1&aopf;&bopf;&copf;&dopf;&eopf;&fopf;&gopf;&hopf;&iopf;&jopf;&kopf;&lopf;&mopf;&nopf;&oopf;&popf;&qopf;&ropf;&sopf;&topf;&uopf;&vopf;&wopf;&xopf;&yopf;&zopf;}6ve&fflig;&filig;&fllig;&ffilig;&ffllig;",
    ),
    vu = new Uint32Array([5632, 4227923966, 4160749569, 939524097]),
    Du = new Uint32Array([0, bu, 0, 0]);
  function Gu(t) {
    return oa(vu, t);
  }
  function $u(t) {
    return oa(Du, t);
  }
  function oa(t, e) {
    let n,
      i = 0;
    const { length: r } = e;
    for (let a = 0; a < r; a++) {
      const s = e.charCodeAt(a);
      if (s < 128 && !((t[s >>> 5] >>> s) & 1)) continue;
      n === void 0
        ? (n = e.substring(0, a))
        : i !== a && (n += e.substring(i, a));
      let o = ku.get(s);
      if (typeof o == "object") {
        if (a + 1 < r) {
          const c = e.charCodeAt(a + 1),
            l =
              typeof o.next == "number"
                ? o.next === c
                  ? o.nextValue
                  : void 0
                : o.next.get(c);
          if (l !== void 0) {
            ((n += l), a++, (i = a + 1));
            continue;
          }
        }
        o = o.value;
      }
      if (o === void 0) {
        const c = aa(e, a);
        ((n += `&#x${c.toString(16)};`), c !== s && a++, (i = a + 1));
      } else ((n += o), (i = a + 1));
    }
    return n === void 0 ? e : (i < r && (n += e.substr(i)), n);
  }
  var de;
  (function (t) {
    ((t[(t.XML = 0)] = "XML"), (t[(t.HTML = 1)] = "HTML"));
  })(de || (de = {}));
  var Wt;
  (function (t) {
    ((t[(t.UTF8 = 0)] = "UTF8"),
      (t[(t.ASCII = 1)] = "ASCII"),
      (t[(t.Extensive = 2)] = "Extensive"),
      (t[(t.Attribute = 3)] = "Attribute"),
      (t[(t.Text = 4)] = "Text"));
  })(Wt || (Wt = {}));
  function hi(t, e = de.XML) {
    const { mode: n = Wt.Extensive, level: i = de.XML } =
      typeof e == "number" ? { level: e } : e;
    switch (n) {
      case Wt.UTF8:
        return Cu(t);
      case Wt.Attribute:
        return Eu(t);
      case Wt.Text:
        return Su(t);
      case Wt.ASCII:
        return i === de.HTML ? $u(t) : sa(t);
      case Wt.Extensive:
      default:
        return i === de.HTML ? Gu(t) : sa(t);
    }
  }
  var he = class {
      constructor(t = null, e) {
        ((this.parentNode = t),
          (this.childNodes = []),
          Object.defineProperty(this, "range", {
            enumerable: !1,
            writable: !0,
            configurable: !0,
            value: e ?? [-1, -1],
          }));
      }
      remove() {
        if (this.parentNode) {
          const t = this.parentNode.childNodes;
          ((this.parentNode.childNodes = t.filter((e) => this !== e)),
            (this.parentNode = null));
        }
        return this;
      }
      get innerText() {
        return this.rawText;
      }
      get textContent() {
        return Ai(this.rawText);
      }
      set textContent(t) {
        this.rawText = hi(t);
      }
    },
    ca = (function (t) {
      return (
        (t[(t.ELEMENT_NODE = 1)] = "ELEMENT_NODE"),
        (t[(t.TEXT_NODE = 3)] = "TEXT_NODE"),
        (t[(t.COMMENT_NODE = 8)] = "COMMENT_NODE"),
        t
      );
    })(ca || {}),
    la = class ic extends he {
      clone() {
        return new ic(this.rawText, null, void 0, this.rawTagName);
      }
      constructor(e, n = null, i, r = "!--") {
        (super(n, i),
          (this.rawText = e),
          (this.rawTagName = r),
          (this.nodeType = 8));
      }
      get text() {
        return this.rawText;
      }
      toString() {
        return `<!--${this.rawText}-->`;
      }
    };
  function fe() {
    return !0;
  }
  function j() {
    return !1;
  }
  var F;
  (function (t) {
    ((t.Attribute = "attribute"),
      (t.Pseudo = "pseudo"),
      (t.PseudoElement = "pseudo-element"),
      (t.Tag = "tag"),
      (t.Universal = "universal"),
      (t.Adjacent = "adjacent"),
      (t.Child = "child"),
      (t.Descendant = "descendant"),
      (t.Parent = "parent"),
      (t.Sibling = "sibling"),
      (t.ColumnCombinator = "column-combinator"));
  })(F || (F = {}));
  var q;
  (function (t) {
    ((t.Any = "any"),
      (t.Element = "element"),
      (t.End = "end"),
      (t.Equals = "equals"),
      (t.Exists = "exists"),
      (t.Hyphen = "hyphen"),
      (t.Not = "not"),
      (t.Start = "start"));
  })(q || (q = {}));
  const ua = /^[^#\\{}@(]?(?:\\(?:[\da-f]{1,6}\s?|.)|[\w\u00B0-\uFFFF-])+/,
    Fu = /\\([\da-f]{1,6}\s?|(\s)|.)/gi;
  var $;
  (function (t) {
    ((t[(t.LeftParenthesis = 40)] = "LeftParenthesis"),
      (t[(t.RightParenthesis = 41)] = "RightParenthesis"),
      (t[(t.LeftSquareBracket = 91)] = "LeftSquareBracket"),
      (t[(t.RightSquareBracket = 93)] = "RightSquareBracket"),
      (t[(t.Comma = 44)] = "Comma"),
      (t[(t.Period = 46)] = "Period"),
      (t[(t.Colon = 58)] = "Colon"),
      (t[(t.SingleQuote = 39)] = "SingleQuote"),
      (t[(t.DoubleQuote = 34)] = "DoubleQuote"),
      (t[(t.Plus = 43)] = "Plus"),
      (t[(t.Tilde = 126)] = "Tilde"),
      (t[(t.QuestionMark = 63)] = "QuestionMark"),
      (t[(t.ExclamationMark = 33)] = "ExclamationMark"),
      (t[(t.Slash = 47)] = "Slash"),
      (t[(t.Equal = 61)] = "Equal"),
      (t[(t.Dollar = 36)] = "Dollar"),
      (t[(t.Pipe = 124)] = "Pipe"),
      (t[(t.Circumflex = 94)] = "Circumflex"),
      (t[(t.Asterisk = 42)] = "Asterisk"),
      (t[(t.GreaterThan = 62)] = "GreaterThan"),
      (t[(t.LessThan = 60)] = "LessThan"),
      (t[(t.Hash = 35)] = "Hash"),
      (t[(t.LowerI = 105)] = "LowerI"),
      (t[(t.LowerS = 115)] = "LowerS"),
      (t[(t.BackSlash = 92)] = "BackSlash"),
      (t[(t.Space = 32)] = "Space"),
      (t[(t.Tab = 9)] = "Tab"),
      (t[(t.NewLine = 10)] = "NewLine"),
      (t[(t.FormFeed = 12)] = "FormFeed"),
      (t[(t.CarriageReturn = 13)] = "CarriageReturn"));
  })($ || ($ = {}));
  const Tu = new Map([
      [$.Tilde, q.Element],
      [$.Circumflex, q.Start],
      [$.Dollar, q.End],
      [$.Asterisk, q.Any],
      [$.ExclamationMark, q.Not],
      [$.Pipe, q.Hyphen],
    ]),
    Bu = new Set([
      "has",
      "not",
      "matches",
      "is",
      "where",
      "host",
      "host-context",
    ]),
    Ru = new Set(["before", "after", "first-line", "first-letter"]);
  function Aa(t) {
    switch (t.type) {
      case F.Adjacent:
      case F.Child:
      case F.Descendant:
      case F.Parent:
      case F.Sibling:
      case F.ColumnCombinator:
        return !0;
      case F.Attribute:
      case F.Pseudo:
      case F.PseudoElement:
      case F.Tag:
      case F.Universal:
        return !1;
    }
  }
  const Nu = new Set(["contains", "icontains"]);
  function Ou(t, e, n) {
    const i = Number.parseInt(e, 16);
    return Number.isNaN(i) || n
      ? e
      : i === 0 || i > 1114111
        ? "�"
        : String.fromCodePoint(i);
  }
  function Be(t) {
    return t.replace(Fu, Ou);
  }
  function fi(t) {
    return t === $.SingleQuote || t === $.DoubleQuote;
  }
  function da(t) {
    return (
      t === $.Space ||
      t === $.Tab ||
      t === $.NewLine ||
      t === $.FormFeed ||
      t === $.CarriageReturn
    );
  }
  function gi(t) {
    const e = [],
      n = Lu(e, t, 0);
    if (n < t.length) throw new Error(`Unmatched selector: ${t.slice(n)}`);
    return e;
  }
  function Lu(t, e, n) {
    let i = [];
    function r(h) {
      const y = e.slice(n + h).match(ua);
      if (!y) throw new Error(`Expected name, found ${e.slice(n)}`);
      const [p] = y;
      return ((n += h + p.length), Be(p));
    }
    function a(h) {
      for (n += h; n < e.length && da(e.charCodeAt(n)); ) n++;
    }
    function s() {
      n += 1;
      const h = n;
      for (let y = 1; n < e.length; n++)
        switch (e.charCodeAt(n)) {
          case $.BackSlash:
            n += 1;
            break;
          case $.LeftParenthesis:
            y += 1;
            break;
          case $.RightParenthesis:
            if (((y -= 1), y === 0)) return Be(e.slice(h, n++));
        }
      throw new Error("Parenthesis not matched");
    }
    function o() {
      if (i.length > 0 && Aa(i[i.length - 1]))
        throw new Error("Did not expect successive traversals.");
    }
    function c(h) {
      if (i.length > 0 && i[i.length - 1].type === F.Descendant) {
        i[i.length - 1].type = h;
        return;
      }
      (o(), i.push({ type: h }));
    }
    function l(h, y) {
      i.push({
        type: F.Attribute,
        name: h,
        action: y,
        value: r(1),
        namespace: null,
        ignoreCase: "quirks",
      });
    }
    function u() {
      if (
        (i.length > 0 && i[i.length - 1].type === F.Descendant && i.pop(),
        i.length === 0)
      )
        throw new Error("Empty sub-selector");
      t.push(i);
    }
    if ((a(0), e.length === n)) return n;
    const d = [];
    t: for (; n < e.length; ) {
      const h = e.charCodeAt(n);
      switch (h) {
        case $.Space:
        case $.Tab:
        case $.NewLine:
        case $.FormFeed:
        case $.CarriageReturn:
          ((i.length === 0 || i[0].type !== F.Descendant) &&
            (o(), i.push({ type: F.Descendant })),
            a(1));
          break;
        case $.GreaterThan:
          (c(F.Child), a(1));
          break;
        case $.LessThan:
          (c(F.Parent), a(1));
          break;
        case $.Tilde:
          (c(F.Sibling), a(1));
          break;
        case $.Plus:
          (c(F.Adjacent), a(1));
          break;
        case $.Period:
          l("class", q.Element);
          break;
        case $.Hash:
          l("id", q.Equals);
          break;
        case $.LeftSquareBracket: {
          a(1);
          let y,
            p = null;
          for (
            e.charCodeAt(n) === $.Pipe
              ? (y = r(1))
              : e.startsWith("*|", n)
                ? ((p = "*"), (y = r(2)))
                : ((y = r(0)),
                  e.charCodeAt(n) === $.Pipe &&
                    e.charCodeAt(n + 1) !== $.Equal &&
                    ((p = y), (y = r(1))));
            e.charCodeAt(n) === $.Colon;
          )
            y += `:${r(1)}`;
          a(0);
          let f = q.Exists;
          const m = Tu.get(e.charCodeAt(n));
          if (m) {
            if (((f = m), e.charCodeAt(n + 1) !== $.Equal))
              throw new Error("Expected `=`");
            a(2);
          } else e.charCodeAt(n) === $.Equal && ((f = q.Equals), a(1));
          let w = "",
            b = null;
          if (f !== "exists") {
            if (fi(e.charCodeAt(n))) {
              const I = e.charCodeAt(n);
              n += 1;
              const N = n;
              for (; n < e.length && e.charCodeAt(n) !== I; )
                n += e.charCodeAt(n) === $.BackSlash ? 2 : 1;
              if (e.charCodeAt(n) !== I)
                throw new Error("Attribute value didn't end");
              ((w = Be(e.slice(N, n))), (n += 1));
            } else {
              const I = n;
              for (
                ;
                n < e.length &&
                !da(e.charCodeAt(n)) &&
                e.charCodeAt(n) !== $.RightSquareBracket;
              )
                n += e.charCodeAt(n) === $.BackSlash ? 2 : 1;
              w = Be(e.slice(I, n));
            }
            switch ((a(0), e.charCodeAt(n) | 32)) {
              case $.LowerI:
                ((b = !0), a(1));
                break;
              case $.LowerS:
                ((b = !1), a(1));
            }
          }
          if (e.charCodeAt(n) !== $.RightSquareBracket)
            throw new Error("Attribute selector didn't terminate");
          n += 1;
          const E = {
            type: F.Attribute,
            name: y,
            action: f,
            value: w,
            namespace: p,
            ignoreCase: b,
          };
          i.push(E);
          break;
        }
        case $.Colon: {
          if (e.charCodeAt(n + 1) === $.Colon) {
            i.push({
              type: F.PseudoElement,
              name: r(2).toLowerCase(),
              data: e.charCodeAt(n) === $.LeftParenthesis ? s() : null,
            });
            break;
          }
          const y = r(1).toLowerCase();
          if (Ru.has(y)) {
            i.push({ type: F.PseudoElement, name: y, data: null });
            break;
          }
          let p = null;
          if (e.charCodeAt(n) === $.LeftParenthesis)
            if (Bu.has(y)) {
              if (fi(e.charCodeAt(n + 1)))
                throw new Error(`Pseudo-selector ${y} cannot be quoted`);
              if (((p = []), a(1), n === e.length))
                throw new Error(`Missing closing parenthesis in :${y} (${e})`);
            } else {
              if (((p = s()), Nu.has(y))) {
                const f = p.charCodeAt(0);
                f === p.charCodeAt(p.length - 1) &&
                  fi(f) &&
                  (p = p.slice(1, -1));
              }
              p = Be(p);
            }
          (i.push({ type: F.Pseudo, name: y, data: p }),
            Array.isArray(p) &&
              (d.push({ subselects: t, tokens: i, name: y }),
              (t = p),
              (i = [])));
          break;
        }
        case $.Comma:
          (u(), (i = []), a(1));
          break;
        default: {
          if (e.startsWith("/*", n)) {
            const f = e.indexOf("*/", n + 2);
            if (f === -1) throw new Error("Comment was not terminated");
            ((n = f + 2), i.length === 0 && a(0));
            break;
          }
          let y = null,
            p;
          if (h === $.Asterisk) ((n += 1), (p = "*"));
          else if (h === $.Pipe) {
            if (((p = ""), e.charCodeAt(n + 1) === $.Pipe)) {
              (c(F.ColumnCombinator), a(2));
              break;
            }
          } else if (ua.test(e.slice(n))) p = r(0);
          else if (d.length > 0 && h === $.RightParenthesis) {
            (u(),
              ({ subselects: t, tokens: i } = d[d.length - 1]),
              d.pop(),
              (n += 1));
            break;
          } else break t;
          (e.charCodeAt(n) === $.Pipe &&
            e.charCodeAt(n + 1) !== $.Pipe &&
            ((y = p),
            e.charCodeAt(n + 1) === $.Asterisk
              ? ((p = "*"), (n += 2))
              : (p = r(1))),
            i.push(
              p === "*"
                ? { type: F.Universal, namespace: y }
                : { type: F.Tag, name: p, namespace: y },
            ));
        }
      }
    }
    if ((u(), d.length > 0))
      throw new Error(
        `Missing closing parenthesis in :${d[d.length - 1].name} (${e})`,
      );
    return n;
  }
  var ot;
  (function (t) {
    ((t.Root = "root"),
      (t.Text = "text"),
      (t.Directive = "directive"),
      (t.Comment = "comment"),
      (t.Script = "script"),
      (t.Style = "style"),
      (t.Tag = "tag"),
      (t.CDATA = "cdata"),
      (t.Doctype = "doctype"));
  })(ot || (ot = {}));
  function Pu(t) {
    return t.type === ot.Tag || t.type === ot.Script || t.type === ot.Style;
  }
  (ot.Root,
    ot.Text,
    ot.Directive,
    ot.Comment,
    ot.Script,
    ot.Style,
    ot.Tag,
    ot.CDATA,
    ot.Doctype);
  function ha(t, e) {
    var n = Object.keys(t);
    if (Object.getOwnPropertySymbols) {
      var i = Object.getOwnPropertySymbols(t);
      (e &&
        (i = i.filter(function (r) {
          return Object.getOwnPropertyDescriptor(t, r).enumerable;
        })),
        n.push.apply(n, i));
    }
    return n;
  }
  function Ut(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e] != null ? arguments[e] : {};
      e % 2
        ? ha(Object(n), !0).forEach(function (i) {
            vt(t, i, n[i]);
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
          : ha(Object(n)).forEach(function (i) {
              Object.defineProperty(
                t,
                i,
                Object.getOwnPropertyDescriptor(n, i),
              );
            });
    }
    return t;
  }
  function tt(t) {
    return Pu(t);
  }
  function fa(t) {
    return t.type === ot.CDATA;
  }
  function dn(t) {
    return t.type === ot.Text;
  }
  function _u(t) {
    return t.type === ot.Comment;
  }
  function At(t) {
    return Object.hasOwn(t, "children");
  }
  function Re(t, e, n = !0, i = Number.POSITIVE_INFINITY) {
    return ga(t, Array.isArray(e) ? e : [e], n, i);
  }
  function ga(t, e, n, i) {
    const r = [];
    if (i <= 0) return r;
    if (!n) {
      const o = Array.isArray(e) ? e : [e];
      for (let c = 0; c < o.length; c++) {
        const l = o[c];
        if (t(l) && (r.push(l), --i <= 0)) break;
      }
      return r;
    }
    const a = [Array.isArray(e) ? e : [e]],
      s = [0];
    for (;;) {
      const o = a.length - 1;
      if (s[o] >= a[o].length) {
        if (s.length === 1) return r;
        (a.pop(), s.pop());
        continue;
      }
      const c = a[o][s[o]++];
      if (t(c) && (r.push(c), --i <= 0)) return r;
      At(c) && c.children.length > 0 && (s.push(0), a.push(c.children));
    }
  }
  function mi(t, e, n = !0) {
    const i = Array.isArray(e) ? e : [e];
    for (const r of i) {
      if (tt(r) && t(r)) return r;
      if (!(n && At(r))) continue;
      const { children: a } = r;
      if (a.length > 0) {
        const s = ma(t, a, 1);
        if (s) return s;
      }
    }
    return null;
  }
  function ma(t, e, n) {
    if (n > 256) {
      const o = e[Symbol.iterator](),
        c = [{ iterator: o, next: o.next }];
      let l = null,
        u;
      try {
        for (; c.length > 0; ) {
          const d = c.pop(),
            h = Reflect.apply(d.next, d.iterator, []);
          if (h.done) continue;
          const y = h.value;
          if ((c.push(d), tt(y) && t(y))) {
            l = y;
            break;
          }
          if (!At(y)) continue;
          const { children: p } = y;
          if (p.length > 0) {
            const f = p[Symbol.iterator]();
            c.push({ iterator: f, next: f.next });
          }
        }
      } catch (d) {
        u = { error: d };
      }
      for (; c.length > 0; )
        try {
          var i, r, a;
          (i = c.pop()) === null ||
            i === void 0 ||
            (a = (r = i.iterator).return) === null ||
            a === void 0 ||
            a.call(r);
        } catch (d) {
          var s;
          ((s = u) !== null && s !== void 0) || (u = { error: d });
        }
      if (u) throw u.error;
      return l;
    }
    for (const o of e) {
      if (tt(o) && t(o)) return o;
      if (!At(o)) continue;
      const { children: c } = o;
      if (c.length > 0) {
        const l = ma(t, c, n + 1);
        if (l) return l;
      }
    }
    return null;
  }
  function Ku(t, e) {
    return mi(t, e) !== null;
  }
  function Mu(t, e) {
    const n = [],
      i = [Array.isArray(e) ? e : [e]],
      r = [0];
    for (;;) {
      const a = i.length - 1;
      if (r[a] >= i[a].length) {
        if (i.length === 1) return n;
        (i.pop(), r.pop());
        continue;
      }
      const s = i[a][r[a]++];
      (tt(s) && t(s) && n.push(s),
        At(s) && s.children.length > 0 && (r.push(0), i.push(s.children)));
    }
  }
  function pa(t) {
    return At(t) ? t.children : [];
  }
  function wa(t) {
    return t.parent || null;
  }
  function Wu(t) {
    const e = wa(t);
    if (e != null) return pa(e);
    const n = [t];
    let { prev: i, next: r } = t;
    for (; i != null; ) (n.push(i), ({ prev: i } = i));
    for (n.length > 1 && n.reverse(); r != null; )
      (n.push(r), ({ next: r } = r));
    return n;
  }
  function pi(t, e) {
    const { attribs: n } = t;
    return n != null && Object.hasOwn(n, e) ? n[e] : void 0;
  }
  function Uu(t, e) {
    const { attribs: n } = t;
    return n != null && Object.hasOwn(n, e) && n[e] != null;
  }
  function xu(t) {
    return t.name;
  }
  function Hu(t) {
    let { next: e } = t;
    for (; e !== null && !tt(e); ) ({ next: e } = e);
    return e;
  }
  function Qu(t) {
    let { prev: e } = t;
    for (; e !== null && !tt(e); ) ({ prev: e } = e);
    return e;
  }
  const hn = {
    tag_name(t) {
      return typeof t == "function"
        ? (e) => tt(e) && t(e.name)
        : t === "*"
          ? tt
          : (e) => tt(e) && e.name === t;
    },
    tag_type(t) {
      return typeof t == "function" ? (e) => t(e.type) : (e) => e.type === t;
    },
    tag_contains(t) {
      return typeof t == "function"
        ? (e) => dn(e) && t(e.data)
        : (e) => dn(e) && e.data === t;
    },
  };
  function wi(t, e) {
    return typeof e == "function"
      ? (n) => tt(n) && e(pi(n, t))
      : (n) => tt(n) && pi(n, t) === e;
  }
  function Yu(t, e) {
    return (n) => t(n) || e(n);
  }
  function ya(t) {
    const e = Object.entries(t).map(([n, i]) =>
      Object.hasOwn(hn, n) ? hn[n](i) : wi(n, i),
    );
    return e.length === 0 ? null : e.reduce(Yu);
  }
  function Ju(t, e) {
    const n = ya(t);
    return n ? n(e) : !0;
  }
  function Zu(t, e, n, i = Number.POSITIVE_INFINITY) {
    const r = ya(t);
    return r ? Re(r, e, n, i) : [];
  }
  function ju(t, e, n = !0) {
    return (Array.isArray(e) || (e = [e]), mi(wi("id", t), e, n));
  }
  function fn(t, e, n = !0, i = Number.POSITIVE_INFINITY) {
    return Re(hn.tag_name(t), e, n, i);
  }
  function Vu(t, e, n = !0, i = Number.POSITIVE_INFINITY) {
    return Re(wi("class", t), e, n, i);
  }
  function qu(t, e, n = !0, i = Number.POSITIVE_INFINITY) {
    return Re(hn.tag_type(t), e, n, i);
  }
  var wt;
  (function (t) {
    ((t.Root = "root"),
      (t.Text = "text"),
      (t.Directive = "directive"),
      (t.Comment = "comment"),
      (t.Script = "script"),
      (t.Style = "style"),
      (t.Tag = "tag"),
      (t.CDATA = "cdata"),
      (t.Doctype = "doctype"));
  })(wt || (wt = {}));
  const ba = wt.Root,
    Ca = wt.Text,
    Xu = wt.Directive,
    zu = wt.Comment,
    tA = wt.Script,
    eA = wt.Style,
    nA = wt.Tag,
    iA = wt.CDATA;
  wt.Doctype;
  const rA = [
    8364, 0, 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, 0,
    381, 0, 0, 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250,
    339, 0, 382, 376,
  ];
  function aA(t) {
    return t === 0 || (t >= 55296 && t <= 57343) || t > 1114111;
  }
  function sA(t) {
    return aA(t) ? 65533 : (t >= 128 && t <= 159 && rA[t - 128]) || t;
  }
  function oA(t) {
    return (t - 1) >>> 0 < 127 || (t - 160) >>> 0 < 55136
      ? String.fromCharCode(t)
      : String.fromCodePoint(sA(t));
  }
  const cA = [
      "Q=¨`p0AEligMPacutebrevecircyfrgravelphamacrndogonpfpplyFunctionringscrsigntildeumlBackslashrvwedcyecausernoullistafropfrevescrumpeqCHcyOPYacutepitalDifferentialDyleyscaronedilirconintdotedillanterDotfrhiircleDotMinusPlusTimeslockwiseContourIntegralseCurlyDoubleQuoteQuoteolonengruentinttourIntegralpfroductunterClockwiseContourIntegralrossscrupCapDDotrahdJcyScyZcyaggerrrshvcaronyeltafriacriticalAcuteDotubleAcuteGraveTildemondfferentialDopftDotEqualubleContourIntegralDotwnArrowLeftArrowRightArrowTeeongLeftArrowRightArrowRightArrowRightArrowTeeUpArrowDownArrowVerticalBarwnArrowBarUpArrowBreveLeftRightVectorTeeVectorVectorBarRightTeeVectorVectorBarTeeArrowarrowscrtrokENGTHacutecaronircydotfrgravelementmacrptySmallSquareVerySmallSquareogonpfpsilonqualTildeilibriumscrimtaumlxistsponentialEFcyfrilledSmallSquareVerySmallSquareopfrAlluriertrfscrGJcyTammadbrevecedilircydotfrgopfreaterEqualLessFullEqualGreaterLessSlantEqualTildescrtHARDcyacektcircfrilbertSpaceopfrizontalLinescrtrokumpDownHumpEqualIEcyJligOcyacutecircydotfrgravemacrginaryIpliesntegralrsectionvisibleCommaTimesogonpftascrtildeukcymlJcircyfropfscrercyukcyKHcyJcyappacedilyfropfscrLJcyTacutembdangplacetrfrrcaronedilyeftAngleBracketrrowBarRightArrowCeilingDoubleBracketwnTeeVectorVectorBarFloorRightArrowVectorTeeArrowVectorriangleBarEqualUpDownVectorTeeVectorVectorBarVectorBararrowrightarrowssEqualGreaterFullEqualGreaterLessSlantEqualTildefrleftarrowmidotongLeftArrowRightArrowRightArrowleftarrowrightarrowrightarrowpfwerLeftArrowRightArrowscrhtroktMapcyediumSpacellintrffrinusPlusopfscruNJcyacutecaronedilyegativeMediumSpaceThickSpacenSpaceVeryThinSpacestedGreaterGreaterLessLesswLinefroBreaknBreakingSpacepftCongruentupCapDoubleVerticalBarElementqualTildexistsGreaterEqualFullEqualGreaterLessSlantEqualTildeHumpDownHumpEqualLeftTriangleBarEqualssEqualGreaterLessSlantEqualTildeNestedGreaterGreaterLessLessPrecedesEqualSlantEqualReverseElementightTriangleBarEqualSquareSubsetEqualpersetEqualubsetEqualcceedsEqualSlantEqualTildepersetEqualTildeEqualFullEqualTildeVerticalBarscrtildeuOEligacutecircydblacfrgravemacregaicronopfpenCurlyDoubleQuoteQuoterscrlashtildemesumlverBarraceketParenthesisPartialDcyfrhiilusMinusoincareplanepfrecedesEqualSlantEqualTildeimeoductportionalscriQUOTfropfscrRBarrEGacutengrrtlcaronedilyeverseElementquilibriumUpEquilibriumfrhoightAngleBracketrrowBarLeftArrowCeilingDoubleBracketwnTeeVectorVectorBarFloorTeeArrowVectorriangleBarEqualUpDownVectorTeeVectorVectorBarVectorBararrowopfundImpliesrightarrowscrhuleDelayedSHCHcycyOFTcyacutecaronedilircyfrhortDownArrowLeftArrowRightArrowUpArrowigmamallCircleopfqrtuareIntersectionSubsetEqualpersetEqualUnionscrtarubsetEqualcceedsEqualSlantEqualTildehThatmpersetEqualsetTHORNRADESHcycyabucaronedilyfrhereforetaickSpacenSpaceildeEqualFullEqualTildeopfripleDotscrtrokUacuterrocirbrcyevecircydblacfrgravemacrnderBarraceketParenthesisionPlusogonpfpArrowBarDownArrowDownArrowEquilibriumTeeArrowarrowdownarrowperLeftArrowRightArrowsilonringscrtildeumlVDashbarcydashleerbarticalBarLineSeparatorTildeyThinSpacefropfscrvdashWcircedgefropfscrXfriopfscrYAcyIcyUcyacutecircyfropfscrumlZHcyacutecaronydoteroWidthSpacetafropfscraacutebrevecEdircuteyeligfrgravelefsymphphamacrlgpndanddslopevgelemsdaabcdefghrtvbdsphtzarrogonpfpEacireidosproxeqringscrtympeqtildeumlwconintintbNotackcongepsilonprimesimeqrveewedgebrktbrkcongydquoecausemptyvpsirnoutahweenfrigcapircupodotplustimessqcuptartriangledownupuplusveewedgekarowlacklozengesquaretriangledownleftrightnkk12434ocknequivotopfttomwtiexDLRlrHDUduULRlrVHLRhlrboxdLRlrhDUduminusplustimesuLRlrvHLRhlrprimerevevbarscremiimeolbhsubulletmpEeqcacutepandbrcupcapupdotsretoncapsronedilircupssmdotedilmptyvnterdotfrhcyeckmarkiirEceqlearrowleftrightdRSastcircdashefnintmidscirlubsuitoloneqmmatpfnlementxesngdotintpfrodysrrarrossscrubepetdotudarrlreprsclarrppbrcapcapupdotorsrarrmlyeqprecsuccveewedgerenvearrowleftrightveewedwconintintylctydArrHaraggerlethrrshvbkarowlaccaronydaggerrrotseqegltamptyvfishtrharlriamondsuitsegammasinvideontimesonxjcylcornropollarpfteqdotminusplussquareublebarwedgewnarrowdownarrowsharpoonleftrightrbkarowcornropscryoltroktdotrifuarrharwanglezcyigrarreDDototacutestercaronircolonydotefDotrgravesdotlinterslsdotmacrptysetvsp134ngspogonpfparsllussilonvqcircolonsimlantgtrlessualsestivDDvparslrDotarrscrdotimtahumlroxclistpectationonentialefallingdotseqcyemalefiligligligriligjliglatligtnsnofopfrallkvpartintrac123456823534584556878slownscrgElacutemmadpbrevecircydotelqqslantsccdotollesfrggimeljcylEajnEapproxeqqsimopfravescrimeltccirdotlParquestrapproxrrdoteqlessqlesslesssimvertneqqnEhArrairsplfmiltrdcyrcirwbarcirceartsuitlliprconfrksearowwarowoarrmthtokleftarrowrightarrowpfrbarscrlashtrokybullpheniacutecircyecyxclffrgraveiiintntnfinotajligmacrgelinepartthofpedncarefintieodottcalegersrcallarhkprodocygonpftaprodquestscrinEdotsvvtildeukcymljcircyfrmathopfscrercyukcykappavcedilyfrgreenhcyjcyopfscrlAarrrrtailBarrEgHaracuteemptyvgranmbdangdlepquorrbfsfshklpplsimtltailesbarrbrkracekkeslducaronedililubydcaquorrdharusharsheftarrowtailharpoondownupleftarrowsrightarrowsharpoonssquigarrowthreetimesgqqslantsccdotorgessapproxdoteqgtrqgtrgtrsimfishtloorrgEhardulblkjcylarrcornerhardtrimidotoustachenEapproxeqqsimoangrrbrkngleftarrowrightarrowmapstorightarrowoparrowleftrightparflustimeswastbarzengefparltrarrcornerhardmtrisaquocrhimegqbuortroktccirdothreeimeslarrquestrPariefurdsharuharvertneqqnEmDDotacrletesepstodownleftuprkercommaydasheasuredanglefrhoicrodastcirdotnusbdulcpdrnplusodelspfpscrtposultimapmapnGgtvLeftarrowrightarrowltvRightarrowVDashdashablacutengpEidosproxturalsbspumpecapronedilongdotupydasheArrarhkrowdotquivsearimxistsfrgEeqqslantssimtrhArrarrparisdvjcylArrEarrdreftarrowrightarrowqqslantsssimtriemidopftinEdotvabcnivabcparallelsltolintrcueeceqrArrarrcwightarrowtriesccueerhortmidparallelimeqmidparqsubepeubEeseteqqcceqpEeseteqqtglildelgrianglelefteqrightequmerospvDashHarrapdashgetinfinlArretrierArrtriesimwArrarhkrownearoSacutestcircydashblacivotsoldeligfcirrgonravethbarmintlarrcirrossinetmacregaicrondnusopfparerplusrarrderoffmigoforslopevscrlasholtildemesasumlvbarparallelsimltcyercntiodmilptenkfrhivmmatoneitchforkvlanckhkvusacirbcirdouemnsimtwomointintpfundrEapcueecapproxcurlyeqeqnapproxeqqsimsimimesnEapsimodfalarlinesurfptosimurelscriuncspqfrintopfprimescruaternionsintesteqotrAarrrrtailBarrHaraceutedicemptyvngdelequorrapbfscfshklpplsimtlwtailionalsbarrbrkracekkeslducaronedililubydcaldharquorshealinepartsctgfishtloorrhardulovightarrowtailharpoondownupleftarrowsharpoonsrightarrowssquigarrowthreetimesngsingdotseqlarrharmmoustachenmidoangrrbrkparflustimespargtpolintrarrsaquocrhqbuorthreeimesriefltriuluharxsacutebquocEaproncueedilircnEapsimpolintsimydotbeeArrarhkrowctmiswartminusnxtfrownharpchcyyortmidparallelyigmafvmdoteqgElEneplusrarrlarrmallsetminusshpeparslidletesoftcylbarpfpadesuitrqcapsupssubeseteqpesetequareffrarrscretmnmiletarftarfraightepsilonphinsubEdotedotmultnEeplusrarrseteqqneqqimubpccapproxcurlyeqeqnapproxeqqsimsimmngp123EdotsubedothsolublarrmultnEeplusseteqqneqqimubpwArrarhkrownwarzligtargetubrkcaronedilydotelrecfrhere4foretasymvickapproxsimnspkapsimornildemesbardntoeapbotcirforksaprimeradeiangledownlefteqqrighteqdoteminusplussbtimepeziumscryhcytrokwixtoheadleftarrowrightarrowuArrHaracuterrbrcyevecircydarrblacharfishtrgraveharlrblklcornerroptrimacrlogonpfparrowdownarrowharpoonleftrightlussihlonuparrowsrcornerropingtriscrtdotilderifuarrmlwanglevArrBarvDashangrtrepsilonkappanothingphiiroptorhosigmaubsetneqqpsetneqqthetariangleleftrightcydasheebareqlliprbartfrltrinsubpopfproprtriscrubnEepnEezigzagwcircedbargeqierpfropfpreathscrxcapircupdtrifrhArrarrilArrarrmapnisodotpflustimerArrarrscrqcupuplustriveewedgeyacuteycircyenfricyopfscrucymlzacutecaronydoteetrftafrhcyigrarropfscrwjnjC(D%D($(D'%$$ED($'$'$%$'%E$/D'$F%'D(D&#,%%&&$%$)%+%%$E$F$'$&$(#'D&$(%$&4%($(E'%&%($&$)%*$%$%$+)()')($:&5-($'($%*&&&/%%&)%@$'$F$%&&#%%)$&$&$&$(%%%&$(%$$%&%$E$2.&0,.(.(&'%.$F%$&&&(%6)&+*),---&*/1---)-.&)*+,).%*,&,*'('2+,+)1&'1,)2&'&*('($F%'#&D%D($(E&%$$&$ED($)$'%1(2$'%E$)$'((&+$&%%$%D&$(%-#&$E$3)2$F%'%+$&#'D$$'($$($(%&%$$&$E$$$F$./'*,***'*-*($F$$#)$'%$$'$%$.$&%/$&%'$.'(#'$'$&D(D'%$$&$%D($$%&&*%($%&('+%/,($'%E%%$&$($'E%#(%$$E$F$F%'$'#'$&$'$(%$$E$F$F#'D$$(%'%%%+%%$(%'%$$2(',&,-'*'0).+)1&'('-,)'&*(*)(*/&/('/),))/&')-&'('-%1','*'''-'($E$$%+$($/+-'-',+-'-%E%/(-$&%$%'$$#&$%$-%*$E$+$F$&$$#'$($(%'%$$5+-.)+0%5)+%($E$)%1%%%$&,'(&4&*''+H'(&*-(-L-J-'-M-(&O*H&/2F2((%*(***G*M*(&W,K&+.H.-&1'/3F3(&O2(.I4('H,(().H.-.H(I.(&(+(+,+(&.$FD($$#(D(D'%$$($ED($'%&%($F$6,($$$FE'D(&&D&$)('+&'.#+$%$E$%$$$+$/%%$$%)+(+-+(%&%(&*-%$F%$C'$E$&$F#(D%$(%%%%'%$(%'%$$$%/+-*0$%$%$3)'-&-,(*(0*.,)2&(((&+(+))*0&0((/*,*)0&().&(($&%-$-$&%$$-#)%%$($($$%'%'%&%$$E$0(,(-(*$'$-$F$&%')/))/(+)1()($F$&$%&&)(%)+(+-+(&(%$%$&(+(&&C($'$'%%$%%$$(%'%$$E$+&%%K&)$'(((,(($F$+$F%'C)%%''$'&&D'%$$($ED($'$*)',&(.%&('$'%E$)*&*,%,%.%&((%(%,%/(-%%'&$'$F$(D&#($&$%$'($$%%'&$'*+'+,+(&-$E$F$F$(#($'$E$F$F#F$$$F$F#'$&$&D($'%$$E$F$F$&#'$($(%$$&$0%%$%$&$FC)$($$%D%$E&E&%$D'$$%DD($)&%%&$'&%E$$%&&&$&(&$%$&$&%&&)%*$*$*$*$*$*$*$&%(%*$&&'$&'$'%E$$%$%'%$%%%%%')%D'$F%$%&(%D(D&$*%&#'$*'*'('&*%%'&&)%$&''$'%$$'$()$%(%&%'%%&$&'$E$('&'%&''''(&('&&/.%&(&&&($($.()(+0'0'0(&%%&'$&%%&$E&G%%$F%$&&%'%&'$'$'$&$'$'$'$'$&%'$'$'$&$'$'$'$'$'$'$&&&%'$'$'$&$'$'$'$'$&(&'&(&%'$'$'$&$'$'$'$'$'$'$$($'E'$F%&%%'$%%'$''$&'%%%'$'$($#)%$&&&(&&'%&&&D%&&%$'&&E'%&%&(%$&D'%(E%'($E$&%&('%$$%&$&$'%'..()%*$*&*'*'&$&(&&&'$'(&$'($)$%&($&$'%'))&%%'&&&%E&&F$'%$'%&$F%%'$&$'$$'$))$%&&%%')$%$&(&&'%&&&%&D%')$&+*'(&((F&&.-(%&%&$*%&$(#'$&$(%'%%%%'$$)%&$(%$$$%(&%%(D%%&%($(%D$''$$&'&*''$%$%(%&%$F&)*&&$&$(&&$(%E%$&%(&&(&'&)%/%*'-'..($*%'&&$F&$%%%'$'%%'$$'%&$)$&%)#(%%D(%'$(%%G$%'%$$&$$$'%D$$E'%$&&$$%)%$%$&&$'%&(&($%%'%($$%%%$'%E$&'%%&%%'&'$$(&'%&&**'%'&&&%(%%)$'%&$&%&%%$%E$D&%%$&%&%,&,#0$%$($(%&&&%D$'$G$&%&%&$&$F%'&$'$$*D(($H$($($($'%($G%($($'%'%($'%&%%&$F#%%$$(%&($%$$($'%$$&$$%$%$&$&(%$&%&&)$*$&D'%$E$$%$$'$&$$%$%$%$$%%%''%$&$'$%&$F$'$&%%'$'$D$%%&%%&%'%(%*'%&&&)((&'&&$K%E#'$(%%%'%'&$'&'$$&$'$()&%'%'$E$*&($'%'%.'-%E%'$F%'%'$(%'C)$$E&%$$&E&$%%DD($$%'&%%'%&$'$'&%''''&%%%%&$$%'%&(&%'%$&&&(''&(&'$&%&%E%%$'D($F%%'$'&'$($'$$$%'$'E%#(%$$E$'$F$F%'$'#(($$(%$$E$($&$&$F$F#(%%%'$'$$%$$&$(%)%'%'%%'$'%%$E&%%'$(%'%'%'%'%'&'%%$&&&$'D$'%&%'($&%'&)$$(%'&%%%%$$&%&($%(&(%%$$%*,''..%'-'-1$,+,-'-%$%$&$&(%$&%&&)$*$&D'%&*'&'()''&'&$(%'%D$$%$$''$($%&$&$$%&%)%'%&$(%')'$%%%''%$&$'$%&$'&%%&%.+-')'-%.,(%&&D&&%(%'&&%$&'&$$&'%$'%)%&($%$%&$(%E%$%%'$'$%%&%($%'D$%%&%%&%'%'%'%(%'&$'$'$$*&'$K%E#(D&%%&$'&%$&&)')')%%'$(%$$'$/$E$%D'%$&&&&F&%&($($)$$&%%$($(%E$$$F%'$$%)%&#F%D&D$,(-%D%D&D$-$(%'$'%'%E%$&D&E&%&'%&(%*$D&%F(D$&&&%'%&(F%%%$$'$$%&%''$(%%F%'%'&E%')$$E$E%$&$'D'H&D%&%$&$$'%&%&$$%$&$%$$&$'%D%&%%%$&*(-&$'D'H&D'$%&%$&%($$&$FE$&%(D(F(%)$)$&%(%)$)$$&'('E'D%(%$&&&D'$(E$'%&(D(D%,%&($$%&&&D&D%*)+%%'$($%&%&%((%%%'D'$'F*%,D&%(E&$'D'$'F*%,D$&E'%%%.0%,(1%$$%$&&&%$(%'%E%'%E&D%(%'&D&D'F%'&G%F$'%''$(%%'#%D(%%$&G$%$$'%'%%%%%'$'$'%D$&E'%$$'%$$&$'%&&'%&%$$'%&%(&$&&$F$&%&%&$$%&%$&%(%F$F$%'%%%(%$$&E'%%D(&&)%D&$'#&F$''&&'$&$$%$(&&&&&$&'$E$%&$%'%&$$%*%$$()$'%%%'''$'&'%($'$G%'&'&$$$*%EE&$$%$%%%&%$&$')'*'%'*(&(&'&%&($%%&%&&%%&(''''&$'%%&%'$F%$$(#F$&$F$($F$-'&%&(%E%#(%%%'$'$&$F&&%&%)%%'$'$'%E&%%'%'$(%'$'%'%'%'%'&'%'$%'&%('$'%&%'($&%'&)$$(%'&%%%%$$&%(%&($%%$&'&'''$%%E$$(%'%D$''$($%$&$$,-'(./%(-,+(.(-(-%%%-$'%&%$$()'$'$'&%%&%&&D&&%($&'%%)$'$(%E%$%%&%($$(%'%%'$'$''$)$$#)$'$$%$%%&&%&%$&&%&%%&%&&%)%&%$$&'$'$$'%''$(%E%%%%'%)'$%%$E&&$'%'&$%)(+E$$'($($%$&&&$'$&$'$&$'$&%&'&'$'$/&&%)%%&%%$&$'D$(%$&$'%%E$()&&$$'(D&%(D%&($(&+%'$($(&+%%$&&($&$$'$F%'%'%'$&'$%0+&&%$%&$&&&$'&&'&%'$&'&'&&)%+$)&,$'%'%($%%')'*'%'*(&(&'&%$%%%$F$F$F$&$&&'&&$'&&'(%&'&'&%'$&'&&)%+$)&,$'%'%($$'%''$(%%'D'#)%$$&$(%'%$$&$($E$(('&%(&($%,(&&&%&&&E&$'E&($)%($%%$&%$&&&&&D'&%%$($'%)+'+'/%+$+(0%&&&$&(&'&%&'%)$F&$%&%'$'%1*-#'$&D(%%$'&&D'%$$'%'%&$(%DD($''$%&$()%&&%&$'E$$'%E$)%,%.,(%&%%'$'&%+$()%&&%&%&$F$'%'%%'$$'E%$)#'$&'$$'$(%+&(&*&&'$'(&$'%&('K/D(J/D&('..($%$'$%&&&%%'%'&$$E$'$G'D$F$'$'$F%G(D&F(D$)#($(&%($%'$E$F$$$$%'$F#'%&%%$'$E$'%&$$$'%&$&$&$'%E&&%'$'%&$F%'$(%&$&$(C)&$$'%$D%$E$&$F$F$&E%#)$(%$$&$(%%$E$&$)$F$F$%%%0@0000H8H40H000047P00P@001000@0B0HP@:H9T8P000LB8d@800@I0<110000QQ8400P10030005940@410020000Q02000@0200000@P0101@8000440400000000808000000000@00000000P`0000000040400@0004<000000000008000030000000000P020T400020@0@00000000000000000000000000P0000000400400000400220080000100000000000000000P000000000000P000000@00402000000000@00000000000000000000040000000000000",
      'Æ&ÁĂÂА𝔄ÀΑĀ⩓Ą𝔸⁡Å𝒜≔ÃÄ∖⫧⌆Б∵ℬΒ𝔅𝔹˘ℬ≎Ч©Ć⋒ⅅℭČÇĈ∰Ċ¸·ℭΧ⊙⊖⊕⊗∲”’∷⩴≡∯∮ℂ∐∳⨯𝒞⋓≍ⅅ⤑ЂЅЏ‡↡⫤ĎД∇Δ𝔇´˙˝`˜⋄ⅆ𝔻¨⃜≐∯¨⇓⇐⇔⫤⟸⟺⟹⇒⊨⇑⇕∥↓⤓⇵̑⥐⥞↽⥖⥟⇁⥗⊤↧⇓𝒟ĐŊÐÉĚÊЭĖ𝔈È∈Ē◻▫Ę𝔼Ε⩵≂⇌ℰ⩳ΗË∃ⅇФ𝔉◼▪𝔽∀ℱℱЃ>ΓϜĞĢĜГĠ𝔊⋙𝔾≥⋛≧⪢≷⩾≳𝒢≫Ъˇ^Ĥℌℋℍ─ℋĦ≎≏ЕĲЁÍÎИİℑÌℑĪⅈ⇒∬∫⋂⁣⁢Į𝕀ΙℐĨІÏĴЙ𝔍𝕁𝒥ЈЄХЌΚĶК𝔎𝕂𝒦Љ<ĹΛ⟪ℒ↞ĽĻЛ⟨←⇤⇆⌈⟦⥡⇃⥙⌊↔⥎⊣↤⥚⊲⧏⊴⥑⥠↿⥘↼⥒⇐⇔⋚≦≶⪡⩽≲𝔏⋘⇚Ŀ⟵⟷⟶⟸⟺⟹𝕃↙↘ℒ↰Ł≪⤅М ℳ𝔐∓𝕄ℳΜЊŃŇŅН​​​​≫≪\n𝔑⁠ ℕ⫬≢≭∦∉≠≂̸∄≯≱≧̸≫̸≹⩾̸≵≎̸≏̸⋪⧏̸⋬≮≰≸≪̸⩽̸≴⪢̸⪡̸⊀⪯̸⋠∌⋫⧐̸⋭⊏̸⋢⊐̸⋣⊂⃒⊈⊁⪰̸⋡≿̸⊃⃒⊉≁≄≇≉∤𝒩ÑΝŒÓÔОŐ𝔒ÒŌΩΟ𝕆“‘⩔𝒪ØÕ⨷Ö‾⏞⎴⏜∂П𝔓ΦΠ±ℌℙ⪻≺⪯≼≾″∏∷∝𝒫Ψ"𝔔ℚ𝒬⤐®Ŕ⟫↠⤖ŘŖРℜ∋⇋⥯ℜΡ⟩→⇥⇄⌉⟧⥝⇂⥕⌋⊢↦⥛⊳⧐⊵⥏⥜↾⥔⇀⥓⇒ℝ⥰⇛ℛ↱⧴ЩШЬŚ⪼ŠŞŜС𝔖↓←→↑Σ∘𝕊√□⊓⊏⊑⊐⊒⊔𝒮⋆⋐⋐⊆≻⪰≽≿∋∑⋑⊃⊇⋑Þ™ЋЦ	ΤŤŢТ𝔗∴Θ   ∼≃≅≈𝕋⃛𝒯ŦÚ↟⥉ЎŬÛУŰ𝔘ÙŪ_⏟⎵⏝⋃⊎Ų𝕌↑⤒⇅↕⥮⊥↥⇑⇕↖↗ϒΥŮ𝒰ŨÜ⊫⫫В⊩⫦⋁‖‖∣|❘≀ 𝔙𝕍𝒱⊪Ŵ⋀𝔚𝕎𝒲𝔛Ξ𝕏𝒳ЯЇЮÝŶЫ𝔜𝕐𝒴ŸЖŹŽЗŻ​Ζℨℤ𝒵áă∾∾̳∿â´аæ⁡𝔞àℵℵαā⨿&∧⩕⩜⩘⩚∠⦤∠∡⦨⦩⦪⦫⦬⦭⦮⦯∟⊾⦝∢Å⍼ą𝕒≈⩰⩯≊≋\'≈≊å𝒶*≈≍ãä∳⨑⫭≌϶‵∽⋍⊽⌅⌅⎵⎶≌б„∵∵⦰϶ℬβℶ≬𝔟⋂◯⋃⨀⨁⨂⨆★▽△⨄⋁⋀⤍⧫▪▴▾◂▸␣▒░▓█=⃥≡⃥⌐𝕓⊥⊥⋈╗╔╖╓═╦╩╤╧╝╚╜╙║╬╣╠╫╢╟⧉╕╒┐┌─╥╨┬┴⊟⊞⊠╛╘┘└│╪╡╞┼┤├‵˘¦𝒷⁏∽⋍\\⧅⟈••≎⪮≏≏ć∩⩄⩉⩋⩇⩀∩︀⁁ˇ⩍čçĉ⩌⩐ċ¸⦲¢·𝔠ч✓✓χ○⧃ˆ≗↺↻®Ⓢ⊛⊚⊝≗⨐⫯⧂♣♣:≔≔,@∁∘∁ℂ≅⩭∮𝕔∐©℗↵✗𝒸⫏⫑⫐⫒⋯⤸⤵⋞⋟↶⤽∪⩈⩆⩊⊍⩅∪︀↷⤼⋞⋟⋎⋏¤↶↷⋎⋏∲∱⌭⇓⥥†ℸ↓‐⊣⤏˝ďдⅆ‡⇊⩷°δ⦱⥿𝔡⇃⇂⋄⋄♦♦¨ϝ⋲÷÷⋇⋇ђ⌞⌍$𝕕˙≐≑∸∔⊡⌆↓⇊⇃⇂⤐⌟⌌𝒹ѕ⧶đ⋱▿▾⇵⥯⦦џ⟿⩷≑é⩮ě≖ê≕эėⅇ≒𝔢⪚è⪖⪘⪙⏧ℓ⪕⪗ē∅∅∅   ŋ ę𝕖⋕⧣⩱εεϵ≖≕≂⪖⪕=≟≡⩸⧥≓⥱ℯ≐≂ηðë€!∃ℰⅇ≒ф♀ﬃﬀﬄ𝔣ﬁfj♭ﬂ▱ƒ𝕗∀⋔⫙⨍½⅓¼⅕⅙⅛⅔⅖¾⅗⅜⅘⅚⅝⅞⁄⌢𝒻≧⪌ǵγϝ⪆ğĝгġ≥⋛≥≧⩾⩾⪩⪀⪂⪄⋛︀⪔𝔤≫⋙ℷѓ≷⪒⪥⪤≩⪊⪊⪈⪈≩⋧𝕘`ℊ≳⪎⪐>⪧⩺⋗⦕⩼⪆⥸⋗⋛⪌≷≳≩︀≩︀⇔ ½ℋъ↔⥈↭ℏĥ♥♥…⊹𝔥⤥⤦⇿∻↩↪𝕙―𝒽ℏħ⁃‐í⁣îие¡⇔𝔦ìⅈ⨌∭⧜℩ĳīℑℐℑı⊷Ƶ∈℅∞⧝ı∫⊺ℤ⊺⨗⨼ёį𝕚ι⨼¿𝒾∈⋹⋵⋴⋳∈⁢ĩіïĵй𝔧ȷ𝕛𝒿јєκϰķк𝔨ĸхќ𝕜𝓀⇚⇐⤛⤎≦⪋⥢ĺ⦴ℒλ⟨⦑⟨⪅«←⇤⤟⤝↩↫⤹⥳↢⪫⤙⪭⪭︀⤌❲{[⦋⦏⦍ľļ⌈{л⤶“„⥧⥋↲≤←↢↽↼⇇↔⇆⇋↭⋋⋚≤≦⩽⩽⪨⩿⪁⪃⋚︀⪓⪅⋖⋚⪋≶≲⥼⌊𝔩≶⪑↽↼⥪▄љ≪⇇⌞⥫◺ŀ⎰⎰≨⪉⪉⪇⪇≨⋦⟬⇽⟦⟵⟷⟼⟶↫↬⦅𝕝⨭⨴∗_◊◊⧫(⦓⇆⌟⇋⥭‎⊿‹𝓁↰≲⪍⪏[‘‚ł<⪦⩹⋖⋋⋉⥶⩻⦖◃⊴◂⥊⥦≨︀≨︀∺¯♂✠✠↦↦↧↤↥▮⨩м—∡𝔪℧µ∣*⫰·−⊟∸⨪⫛…∓⊧𝕞∓𝓂∾μ⊸⊸⋙̸≫⃒≫̸⇍⇎⋘̸≪⃒≪̸⇏⊯⊮∇ń∠⃒≉⩰̸≋̸ŉ≉♮♮ℕ ≎̸≏̸⩃ňņ≇⩭̸⩂н–≠⇗⤤↗↗≐̸≢⤨≂̸∄∄𝔫≧̸≱≱≧̸⩾̸⩾̸≵≯≯⇎↮⫲∋⋼⋺∋њ⇍≦̸↚‥≰↚↮≰≦̸⩽̸⩽̸≮≴≮⋪⋬∤𝕟¬∉⋹̸⋵̸∉⋷⋶∌∌⋾⋽∦∦⫽⃥∂̸⨔⊀⋠⪯̸⊀⪯̸⇏↛⤳̸↝̸↛⋫⋭⊁⋡⪰̸𝓃∤∦≁≄≄∤∦⋢⋣⊄⫅̸⊈⊂⃒⊈⫅̸⊁⪰̸⊅⫆̸⊉⊃⃒⊉⫆̸≹ñ≸⋪⋬⋫⋭ν#№ ⊭⤄≍⃒⊬≥⃒>⃒⧞⤂≤⃒<⃒⊴⃒⤃⊵⃒∼⃒⇖⤣↖↖⤧Ⓢó⊛⊚ôо⊝ő⨸⊙⦼œ⦿𝔬˛ò⧁⦵Ω∮↺⦾⦻‾⧀ōωο⦶⊖𝕠⦷⦹⊕∨↻⩝ℴℴªº⊶⩖⩗⩛ℴø⊘õ⊗⨶ö⌽∥¶∥⫳⫽∂п%.‰⊥‱𝔭φϕℳ☎π⋔ϖℏℎℏ+⨣⊞⨢∔⨥⩲±⨦⨧±⨕𝕡£≺⪳⪷≼⪯≺⪷≼⪯⪹⪵⋨≾′ℙ⪵⪹⋨∏⌮⌒⌓∝∝≾⊰𝓅ψ 𝔮⨌𝕢⁗𝓆ℍ⨖?≟"⇛⇒⤜⤏⥤∽̱ŕ√⦳⟩⦒⦥⟩»→⥵⇥⤠⤳⤞↪↬⥅⥴↣↝⤚∶ℚ⤍❳}]⦌⦎⦐řŗ⌉}р⤷⥩””↳ℜℛℜℝ▭®⥽⌋𝔯⇁⇀⥬ρϱ→↣⇁⇀⇄⇌⇉↝⋌˚≓⇄⇌‏⎱⎱⫮⟭⇾⟧⦆𝕣⨮⨵)⦔⨒⇉›𝓇↱]’’⋌⋊▹⊵▸⧎⥨℞ś‚≻⪴⪸š≽⪰şŝ⪶⪺⋩⨓≿с⋅⊡⩦⇘⤥↘↘§;⤩∖∖✶𝔰⌢♯щш∣∥­σςς∼⩪≃≃⪞⪠⪝⪟≆⨤⥲←∖⨳⧤∣⌣⪪⪬⪬︀ь/⧄⌿𝕤♠♠∥⊓⊓︀⊔⊔︀⊏⊑⊏⊑⊐⊒⊐⊒□□▪▪→𝓈∖⌣⋆☆★ϵϕ¯⊂⫅⪽⊆⫃⫁⫋⊊⪿⥹⊂⊆⫅⊊⫋⫇⫕⫓≻⪸≽⪰⪺⪶⋩≿∑♪⊃¹²³⫆⪾⫘⊇⫄⟉⫗⥻⫂⫌⊋⫀⊃⊇⫆⊋⫌⫈⫔⫖⇙⤦↙↙⤪ß⌖τ⎴ťţт⃛⌕𝔱∴∴θϑϑ≈∼ ≈∼þ˜×⊠⨱⨰∭⤨⊤⌶⫱𝕥⫚⤩‴™▵▿◃⊴≜▹⊵◬≜⨺⨹⧍⨻⏢𝓉цћŧ≬↞↠⇑⥣ú↑ўŭûу⇅ű⥮⥾𝔲ù↿↾▀⌜⌜⌏◸ū¨ų𝕦↑↕↿↾⊎υϒυ⇈⌝⌝⌎ů◹𝓊⋰ũ▵▴⇈ü⦧⇕⫨⫩⊨⦜ϵϰ∅ϕϖ∝↕ϱς⊊︀⫋︀⊋︀⫌︀ϑ⊲⊳в⊢∨⊻≚⋮||𝔳⊲⊂⃒⊃⃒𝕧∝⊳𝓋⫋︀⊊︀⫌︀⊋︀⦚ŵ⩟∧≙℘𝔴𝕨℘≀≀𝓌⋂◯⋃▽𝔵⟺⟷ξ⟸⟵⟼⋻⨀𝕩⨁⨂⟹⟶𝓍⨆⨄△⋁⋀ýяŷы¥𝔶ї𝕪𝓎юÿźžзżℨζ𝔷ж⇝𝕫𝓏‍‌',
    ],
    Ea = 2654435761,
    Sa = 2246822507,
    lA = 1024,
    Ia = (() => {
      const t = new Uint8Array(128);
      for (let e = 48; e <= 57; e++) t[e] = e - 47;
      for (let e = 65; e <= 90; e++) t[e] = e - 54;
      for (let e = 97; e <= 122; e++) t[e] = e - 60;
      return t;
    })();
  function uA(t, e, n) {
    return (
      (t.charCodeAt(e) << 25) |
      (t.charCodeAt(e + 1) << 18) |
      (t.charCodeAt(e + n - 2) << 11) |
      (Ia[t.charCodeAt(e + n - 1)] << 5) |
      n
    );
  }
  function yi(t, e) {
    return (((t * 3) << 3) ^ e) & 1023;
  }
  function AA(t, e) {
    return ((Math.imul(t, Ea) >>> 16) * e) >>> 16;
  }
  function dA(t, e) {
    return ((Math.imul(t, Sa) >>> 16) * e) >>> 16;
  }
  function hA(t) {
    const [e, n] = t,
      i = ((e.charCodeAt(0) - 48) << 6) | (e.charCodeAt(1) - 48),
      r = ((e.charCodeAt(2) - 48) << 6) | (e.charCodeAt(3) - 48),
      a = ((e.charCodeAt(4) - 48) << 6) | (e.charCodeAt(5) - 48),
      s = 6 + r,
      o = s + 2 * i,
      c = 2 * a,
      l = new Int32Array(c),
      u = new Uint16Array(c),
      d = new Uint16Array(c),
      h = new Uint32Array(lA),
      y = new Map(),
      p = [];
    let f = "",
      m = 6,
      w = 0;
    for (let b = 0; b < i; b++) {
      const E = e.charCodeAt(s + 2 * b) - 35,
        I = e.charCodeAt(s + 2 * b + 1) - 35,
        N = E & 31,
        v = N + (I & 31),
        O = (I >> 5) + 1;
      ((f = f.slice(0, N) + e.slice(m, m + v - N)), (m += v - N));
      const _ = uA(f, 0, v);
      let U =
        2 *
        (((e.charCodeAt(o + Math.floor(b / 6)) - 48) & (1 << (b % 6))) === 0
          ? AA
          : dA)(_, a);
      if ((l[U] !== 0 && (U += 1), (l[U] = _), v > 4)) {
        const V = f.slice(2, v - 2),
          x = y.get(V);
        if (x === void 0) {
          (y.set(V, p.length), (u[U] = p.length));
          for (let et = 0; et < V.length; et += 2)
            p.push(V.charCodeAt(et) | (V.charCodeAt(et + 1) << 16));
        } else u[U] = x;
      }
      const K = yi(f.charCodeAt(0), f.charCodeAt(1));
      ((h[K] |= v <= 16 ? 1 << (v - 2) : 32768),
        (E & 32) !== 0 && (h[K] |= 1 << (v - 2 + 16)),
        (d[U] = (w << 2) | (O - 1) | ((E & 32) >> 4)),
        (w += O));
    }
    return {
      keys: l,
      buckets: a,
      slotMidOff: u,
      slotValue: d,
      values: n,
      lengthBits: h,
      middles: new Uint32Array(p),
    };
  }
  const ka = 38,
    fA = 35,
    va = 59,
    gA = 61,
    Da = 48,
    Ga = 97,
    mA = 120,
    pA = 65,
    $a = 32;
  function wA(t) {
    return (t - Da) >>> 0 <= 9;
  }
  function yA(t) {
    return wA(t) || ((t | $a) - Ga) >>> 0 <= 25;
  }
  function Fa(t) {
    return t === gA || yA(t);
  }
  var jt;
  (function (t) {
    ((t[(t.Legacy = 0)] = "Legacy"),
      (t[(t.Strict = 1)] = "Strict"),
      (t[(t.Attribute = 2)] = "Attribute"));
  })(jt || (jt = {}));
  const Vt = hA(cA),
    Ta = Vt.keys,
    Ba = Vt.buckets,
    bA = Vt.slotMidOff,
    Ra = Vt.lengthBits,
    Na = Vt.middles,
    gn = Vt.slotValue,
    Oa = Vt.values;
  function La(t) {
    const e = t >> 2;
    return (t & 1) === 0 ? Oa.charAt(e) : Oa.slice(e, e + (t & 1) + 1);
  }
  function bi(t, e, n) {
    const i = t.charCodeAt(e),
      r = t.charCodeAt(e + 1),
      a = t.charCodeAt(e + n - 2),
      s = t.charCodeAt(e + n - 1);
    if ((i | r | a | s) > 127) return -1;
    const o = (i << 25) | (r << 18) | (a << 11) | (Ia[s] << 5) | n;
    let c = 2 * (((Math.imul(o, Ea) >>> 16) * Ba) >>> 16);
    for (let l = 0; ; l++) {
      if (Ta[c] === o && (n <= 4 || Pa(c, t, e, n))) return c;
      if (Ta[c + 1] === o && (n <= 4 || Pa(c + 1, t, e, n))) return c + 1;
      if (l === 1) return -1;
      c = 2 * (((Math.imul(o, Sa) >>> 16) * Ba) >>> 16);
    }
  }
  function Pa(t, e, n, i) {
    let r = bA[t],
      a = n + 2;
    const s = n + i - 2;
    for (; a + 1 < s; ) {
      if ((e.charCodeAt(a) | (e.charCodeAt(a + 1) << 16)) !== Na[r++])
        return !1;
      a += 2;
    }
    return a === s || e.charCodeAt(a) === (Na[r] & 65535);
  }
  const _a = 21,
    CA = 2097151,
    Ci = 2047;
  let Ka = 0;
  function EA(t) {
    const e = t >>> _a;
    return e === Ci ? Ka : e;
  }
  const Ma = (() => {
    const t = new Uint8Array(128).fill(255);
    for (let e = 0; e < 10; e++) t[Da + e] = e;
    for (let e = 0; e < 6; e++) ((t[pA + e] = e + 10), (t[Ga + e] = e + 10));
    return t;
  })();
  function SA(t, e, n) {
    const i = t.length;
    let r = e,
      a = 0,
      s;
    if ((t.charCodeAt(r) | $a) === mA)
      for (r += 1, s = r; r < i; ) {
        const c = t.charCodeAt(r);
        if (c >= 128) break;
        const l = Ma[c];
        if (l <= 15) ((a = a * 16 + l), r++);
        else break;
      }
    else
      for (s = r; r < i; ) {
        const c = t.charCodeAt(r);
        if (c >= 128) break;
        const l = Ma[c];
        if (l <= 9) ((a = a * 10 + l), r++);
        else break;
      }
    if (r === s) return 0;
    a > 1114111 && (a = 1114112);
    let o = r - e + 2;
    if (r < i && t.charCodeAt(r) === va) o += 1;
    else if (n) return 0;
    return (o >= Ci && ((Ka = o), (o = Ci)), (o << _a) | a);
  }
  function IA(t, e, n) {
    let i = (Ra[yi(t.charCodeAt(e), t.charCodeAt(e + 1))] >>> 16) & 31;
    for (; i !== 0; ) {
      const r = 31 - Math.clz32(i);
      if (((i ^= 1 << r), r + 2 > n)) continue;
      const a = bi(t, e, r + 2);
      if (a >= 0 && (gn[a] & 2) !== 0) return (a << 3) | (r + 2);
    }
    return -1;
  }
  function kA(t, e, n) {
    const i = t.slice(e, e + 32).indexOf(";");
    if ((i - 2) >>> 0 <= 29) {
      const r = bi(t, e, i);
      if (r >= 0) return (r << 6) | (i + 1);
    }
    if (n !== jt.Strict) {
      const r = IA(t, e, Math.min(31, t.length - e));
      if (r >= 0) {
        const a = r & 7;
        if (n !== jt.Attribute || e + a >= t.length || !Fa(t.charCodeAt(e + a)))
          return ((r >> 3) << 6) | a;
      }
    }
    return -1;
  }
  function Ei(t, e) {
    return e >= t.length ? -1 : t.charCodeAt(e) === ka ? e : t.indexOf("&", e);
  }
  function vA(t, e) {
    const n = e !== jt.Strict;
    let i = t.indexOf("&");
    if (i < 0) return t;
    const r = t.length;
    let a = "",
      s = 0;
    do {
      const o = i + 1;
      if (o + 1 >= r) break;
      const c = t.charCodeAt(o);
      if (c === ka) {
        i = o;
        continue;
      }
      if (c === fA) {
        const h = SA(t, o + 1, !n),
          y = EA(h);
        y === 0
          ? (i = t.indexOf("&", o))
          : (s !== i && (a += t.slice(s, i)),
            (a += oA(h & CA)),
            (s = i + y),
            (i = Ei(t, s)));
        continue;
      }
      const l = Ra[yi(c, t.charCodeAt(o + 1))];
      if ((l & 32768) !== 0) {
        const h = kA(t, o, e);
        h >= 0
          ? (s !== i && (a += t.slice(s, i)),
            (a += La(gn[h >> 6])),
            (s = o + (h & 63)),
            (i = Ei(t, s)))
          : (i = t.indexOf("&", o));
        continue;
      }
      let u = l & 32767,
        d = -1;
      for (; u !== 0; ) {
        const h = u & -u;
        u ^= h;
        const y = 33 - Math.clz32(h),
          p = o + y;
        if (p > r) break;
        const f = p < r && t.charCodeAt(p) === va;
        if (!(f || (n && ((l >>> (y + 14)) & 1) !== 0))) continue;
        const m = bi(t, o, y);
        if (!(m < 0)) {
          if (f) {
            d = (m << 6) | 32 | (y + 1);
            break;
          }
          (gn[m] & 2) !== 0 && (d = (m << 6) | y);
        }
      }
      if (d >= 0) {
        const h = d & 31;
        if (
          (d & 32) !== 0 ||
          e !== jt.Attribute ||
          o + h >= r ||
          !Fa(t.charCodeAt(o + h))
        ) {
          (s !== i && (a += t.slice(s, i)),
            (a += La(gn[d >> 6])),
            (s = o + h),
            (i = Ei(t, s)));
          continue;
        }
      }
      i = t.indexOf("&", o + 1);
    } while (i >= 0);
    return a + t.slice(s);
  }
  function DA(t) {
    return vA(t, jt.Attribute);
  }
  function Wa(t) {
    return t === 34
      ? "&quot;"
      : t === 38
        ? "&amp;"
        : t === 39
          ? "&apos;"
          : t === 60
            ? "&lt;"
            : t === 62
              ? "&gt;"
              : "&nbsp;";
  }
  const Si = /["&'<>\u0080-\uFFFF]/g;
  function Ua(t) {
    return t >= 128 || (t >= 32 && t < 64 && ((1342177476 >>> t) & 1) === 1);
  }
  function xa(t) {
    const { length: e } = t;
    let n,
      i = 0,
      r = 0;
    for (; r < e; ) {
      const a = t.charCodeAt(r);
      if (!Ua(a)) {
        const o = Math.min(r + 32, e);
        let c = r + 1;
        for (; c < o && !Ua(t.charCodeAt(c)); ) c++;
        if (c < o) {
          r = c;
          continue;
        }
        if (c >= e || ((Si.lastIndex = c), !Si.test(t))) break;
        r = Si.lastIndex - 1;
        continue;
      }
      if (
        (n === void 0
          ? (n = t.substring(0, r))
          : i !== r && (n += t.substring(i, r)),
        a < 64)
      ) {
        ((n += Wa(a)), (i = r += 1));
        continue;
      }
      const s = t.codePointAt(r);
      ((n += `&#${s};`), s !== a && r++, (i = r += 1));
    }
    return n === void 0 ? t : (i < e && (n += t.substr(i)), n);
  }
  function Ha(t, e) {
    if (((t.lastIndex = 0), !t.test(e))) return e;
    let n = "",
      i = 0;
    do {
      const r = t.lastIndex - 1;
      i !== r && (n += e.substring(i, r));
      const a = e.charCodeAt(r);
      ((n += Wa(a)), (i = r + 1));
    } while (t.test(e));
    return n + e.substring(i);
  }
  const GA = /["&<>\u{A0}]/gu;
  function $A(t) {
    return Ha(GA, t);
  }
  const FA = /[&<>\u{A0}]/gu;
  function TA(t) {
    return Ha(FA, t);
  }
  const BA = new Map(
      "altGlyph altGlyphDef altGlyphItem animateColor animateMotion animateTransform clipPath feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting feDisplacementMap feDistantLight feDropShadow feFlood feFuncA feFuncB feFuncG feFuncR feGaussianBlur feImage feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting feSpotLight feTile feTurbulence foreignObject glyphRef linearGradient radialGradient textPath"
        .split(" ")
        .map((t) => [t.toLowerCase(), t]),
    ),
    RA = new Map(
      "definitionURL attributeName attributeType baseFrequency baseProfile calcMode clipPathUnits diffuseConstant edgeMode filterUnits glyphRef gradientTransform gradientUnits kernelMatrix kernelUnitLength keyPoints keySplines keyTimes lengthAdjust limitingConeAngle markerHeight markerUnits markerWidth maskContentUnits maskUnits numOctaves pathLength patternContentUnits patternTransform patternUnits pointsAtX pointsAtY pointsAtZ preserveAlpha preserveAspectRatio primitiveUnits refX refY repeatCount repeatDur requiredExtensions requiredFeatures specularConstant specularExponent spreadMethod startOffset stdDeviation stitchTiles surfaceScale systemLanguage tableValues targetX targetY textLength viewBox viewTarget xChannelSelector yChannelSelector zoomAndPan"
        .split(" ")
        .map((t) => [t.toLowerCase(), t]),
    ),
    NA = new Set(
      "style script xmp iframe noembed noframes plaintext".split(" "),
    ),
    OA = new Set(
      "area base basefont br col command embed frame hr img input isindex keygen link meta param source track wbr".split(
        " ",
      ),
    ),
    LA = new Set(["svg", "math"]),
    PA = new Set(
      "mi mo mn ms mtext annotation-xml foreignObject desc title".split(" "),
    ),
    _A = new Set(["mi", "mo", "mn", "ms", "mtext"]),
    KA = /^(?:text\/html|application\/xhtml\+xml)$/i;
  function MA(t, e = {}) {
    var n;
    let i = "length" in t ? t : [t];
    const r = i.length === 1 ? i[0] : void 0;
    if ((r?.type === ba && (i = r.children), i.length === 0)) return "";
    const a = (n = e.xmlMode) !== null && n !== void 0 ? n : !1;
    return WA(i, e, a);
  }
  function WA(t, e, n) {
    let i = "",
      r = 0,
      a = "",
      s,
      o;
    for (;;) {
      t: for (; r < t.length; ) {
        const u = t[r++];
        switch (u.type) {
          case nA:
          case tA:
          case eA: {
            const d = u;
            let h = n;
            if (typeof h == "string") {
              if (h === "foreign") {
                var c;
                d.name =
                  (c = BA.get(d.name)) !== null && c !== void 0 ? c : d.name;
              }
              const w = d.parent;
              if (w) {
                if (e.xmlMode === "foreign") PA.has(w.name) && (h = !1);
                else if (h === "foreign")
                  switch (w.name) {
                    case "foreignObject":
                    case "desc":
                    case "title":
                      h = !1;
                  }
                else if (
                  _A.has(w.name) &&
                  d.name !== "mglyph" &&
                  d.name !== "malignmark"
                )
                  h = !1;
                else if (w.name === "annotation-xml")
                  if (d.name === "svg") h = "foreign";
                  else {
                    let b = o?.get(w);
                    if (
                      b === void 0 &&
                      ((b = HA(w.attribs, e)), w.children.length > 1)
                    ) {
                      var l;
                      (((l = o) !== null && l !== void 0) || (o = new Map()),
                        o.set(w, b));
                    }
                    b && (h = !1);
                  }
              }
            }
            !h &&
              LA.has(d.name) &&
              (h =
                d.name === "math" && e.xmlMode !== "foreign"
                  ? "math"
                  : "foreign");
            const { name: y, children: p } = d,
              f = !h && OA.has(y);
            let m = `<${y}${QA(d.attribs, e, h)}`;
            if (
              p.length === 0 &&
              (h
                ? e.selfClosingTags !== !1 || (h !== !0 && y === "br")
                : e.selfClosingTags && f)
            )
              m += h ? "/>" : " />";
            else if (((m += ">"), p.length === 1 && p[0].type === Ca))
              ((m += Qa(p[0], e, h)), f || (m += `</${y}>`));
            else if (p.length > 0) {
              const w = f ? "" : `</${y}>`;
              (r < t.length
                ? ((s = { nodes: t, index: r, mode: n, close: a, parent: s }),
                  (a = w))
                : (a = w + a),
                (t = p),
                (r = 0),
                (n = h));
            } else f || (m += `</${y}>`);
            i += m;
            continue t;
          }
          case ba:
            (r < t.length &&
              ((s = { nodes: t, index: r, mode: n, close: a, parent: s }),
              (a = "")),
              (t = u.children),
              (r = 0));
            continue t;
          default:
            i += UA(u, e, n);
        }
      }
      if (((i += a), !s)) return i;
      ({ nodes: t, index: r, mode: n, close: a, parent: s } = s);
    }
  }
  function UA(t, e, n) {
    switch (t.type) {
      case Xu:
        return `<${t.data}>`;
      case zu:
        return `<!--${t.data}-->`;
      case iA:
        return `<![CDATA[${t.children[0].data}]]>`;
      case Ca:
        return Qa(t, e, n);
    }
  }
  function Qa(t, e, n) {
    var i;
    const r = t.data || "";
    return ((i = e.encodeEntities) !== null && i !== void 0
      ? i
      : e.decodeEntities) !== !1 && !(!n && t.parent && NA.has(t.parent.name))
      ? (n || e.encodeEntities !== "utf8" ? xa : TA)(r)
      : r;
  }
  function xA(t) {
    return t.replaceAll('"', "&quot;");
  }
  function HA(t, e) {
    for (const i in t) {
      var n;
      if (!Object.hasOwn(t, i) || i.toLowerCase() !== "encoding") continue;
      let r = String(t[i]);
      return (
        ((n = e.encodeEntities) !== null && n !== void 0
          ? n
          : e.decodeEntities) === !1 && (r = DA(r)),
        r === "text/html" || r === "application/xhtml+xml" || KA.test(r)
      );
    }
    return !1;
  }
  function QA(t, e, n) {
    var i, r;
    if (!t) return "";
    const a =
        ((i = e.encodeEntities) !== null && i !== void 0
          ? i
          : e.decodeEntities) === !1
          ? xA
          : n || e.encodeEntities !== "utf8"
            ? xa
            : $A,
      s = typeof n == "string",
      o = !!((r = e.emptyAttrs) !== null && r !== void 0 ? r : n);
    let c = "";
    for (const u in t) {
      var l;
      if (!Object.hasOwn(t, u)) continue;
      const d = t[u],
        h = s && (l = RA.get(u)) !== null && l !== void 0 ? l : u;
      c +=
        !o && (d == null || d === "")
          ? ` ${h}`
          : ` ${h}="${a(d == null ? "" : String(d))}"`;
    }
    return c;
  }
  function Ya(t, e) {
    return MA(t, e);
  }
  function YA(t, e) {
    return At(t) ? t.children.map((n) => Ya(n, e)).join("") : "";
  }
  function JA(t) {
    return Ii(t, "getText");
  }
  function Ja(t) {
    return Ii(t, "textContent");
  }
  function Za(t) {
    return Array.isArray(t)
      ? t.map(Za).join("")
      : Ii(t.type === wt.Root ? t.children : t, "innerText");
  }
  function Ii(t, e) {
    let n = Array.isArray(t) ? t : ja(t, e);
    if (typeof n == "string") return n;
    let i = n.length;
    if (i === 0) return "";
    let r = "",
      a = i > 1024 ? [] : void 0;
    const s = [],
      o = [],
      c = [];
    let l = 0,
      u = 0;
    for (;;) {
      if (u >= i) {
        if (l === 0) return a ? a.join("") : r;
        ((n = s[--l]), (u = o[l]), (i = c[l]));
        continue;
      }
      const d = n[u++];
      if (d === void 0) continue;
      const h = ja(d, e);
      typeof h == "string"
        ? a
          ? h.length > 0 && a.push(h)
          : (r += h)
        : h.length > 0 &&
          (u < i && ((s[l] = n), (o[l] = u), (c[l++] = i)),
          (n = h),
          (i = n.length),
          (u = 0),
          !a && i > 1024 && (a = [r]));
    }
  }
  function ja(t, e) {
    return dn(t)
      ? t.data
      : e === "getText"
        ? tt(t)
          ? t.name === "br"
            ? `
`
            : t.children
          : fa(t)
            ? t.children
            : ""
        : e === "textContent"
          ? !_u(t) && At(t)
            ? t.children
            : ""
          : (t.type === wt.Tag || fa(t)) && At(t)
            ? t.children
            : "";
  }
  function ZA(t) {
    const e = Xa(ed, t);
    if (!e) return null;
    const n = e.name === "feed",
      i = n ? "entry" : "item",
      r = [],
      a = [e.children],
      s = [0];
    for (; a.length > 0; ) {
      const o = a.length - 1;
      if (s[o] >= a[o].length) {
        (a.pop(), s.pop());
        continue;
      }
      const c = a[o][s[o]++];
      tt(c) && c.name === i
        ? r.push(c)
        : At(c) && (a.push(c.children), s.push(0));
    }
    return n ? jA(e, r) : qA(e, r);
  }
  function jA(t, e) {
    const n = t.children,
      i = {
        type: "atom",
        items: e.map((o) => {
          const { children: c } = o,
            l = { media: qa(c) };
          (yt(l, "id", "id", c), yt(l, "title", "title", c));
          const u = za(c);
          u && (l.link = u);
          const d = Pt("summary", c) || Pt("content", c);
          d && (l.description = d);
          const h = Pt("published", c) || Pt("updated", c);
          return (h && (l.pubDate = new Date(h)), l);
        }),
      };
    (yt(i, "id", "id", n), yt(i, "title", "title", n));
    const r = za(n);
    (r && (i.link = r), yt(i, "description", "subtitle", n));
    const a = Pt("updated", n);
    a && (i.updated = new Date(a));
    const s = VA(n);
    return (s && (i.author = s), i);
  }
  function VA(t) {
    for (const r of t) {
      if (!tt(r) || r.name !== "author") continue;
      const a = Va(r);
      if (a) return a;
    }
    const e = [];
    let n = t,
      i = 0;
    for (;;) {
      if (i === n.length) {
        const s = e.pop();
        if (!s) return;
        ({ children: n, index: i } = s);
        continue;
      }
      const r = n[i++];
      if (tt(r)) {
        const { name: s } = r;
        if (s === "entry" || s === "feed") continue;
        if (s === "author") {
          if (n !== t) {
            const o = Va(r);
            if (o) return o;
          }
          continue;
        }
      } else if (!At(r)) continue;
      const a = r.children;
      a.length !== 0 &&
        (i < n.length && e.push({ children: n, index: i }), (n = a), (i = 0));
    }
  }
  function Va(t) {
    const e = [t];
    let n = !1,
      i = "";
    for (let r = e.pop(); r; r = e.pop()) {
      if (
        (n
          ? dn(r) && (i += r.data)
          : tt(r) && r.name === "email" && ((n = !0), (e.length = 0)),
        !At(r))
      )
        continue;
      const { children: a } = r;
      for (let s = a.length - 1; s >= 0; s--) {
        const o = a[s];
        (!tt(o) || o.name !== "author") && e.push(o);
      }
    }
    return ts(i);
  }
  function qA(t, e) {
    var n, i;
    const r =
        (n =
          (i = Xa("channel", t.children)) === null || i === void 0
            ? void 0
            : i.children) !== null && n !== void 0
          ? n
          : [],
      a = {
        type: t.name.substr(0, 3),
        id: "",
        items: e.map((o) => {
          const { children: c } = o,
            l = { media: qa(c) };
          (yt(l, "id", "guid", c),
            yt(l, "title", "title", c),
            yt(l, "link", "link", c),
            yt(l, "description", "description", c));
          const u = Pt("pubDate", c) || Pt("dc:date", c);
          return (u && (l.pubDate = new Date(u)), l);
        }),
      };
    (yt(a, "title", "title", r),
      yt(a, "link", "link", r),
      yt(a, "description", "description", r));
    const s = Pt("lastBuildDate", r);
    return (
      s && (a.updated = new Date(s)),
      yt(a, "author", "managingEditor", r, !0),
      a
    );
  }
  const XA = ["url", "type", "lang"],
    zA = [
      ["fileSize", Number.parseInt],
      ["bitrate", Number.parseFloat],
      ["framerate", Number.parseFloat],
      ["samplingrate", Number.parseFloat],
      ["channels", Number.parseInt],
      ["duration", Number.parseFloat],
      ["height", Number.parseInt],
      ["width", Number.parseInt],
    ];
  function qa(t) {
    return fn("media:content", t).map((e) => {
      const { attribs: n } = e,
        i = { medium: n.medium, isDefault: !!n.isDefault };
      for (const r of XA) {
        const a = n[r];
        a && (i[r] = a);
      }
      for (const [r, a] of zA) {
        const s = n[r];
        s && (i[r] = a(s, 10));
      }
      return (n.expression && (i.expression = n.expression), i);
    });
  }
  function Xa(t, e) {
    return fn(t, e, !0, 1)[0];
  }
  const td = "http://www.iana.org/assignments/relation/alternate";
  function za(t) {
    let e;
    for (const i of t) {
      var n;
      if (!tt(i) || i.name !== "link") continue;
      const { rel: r } = i.attribs;
      if (!r || r === "alternate" || r === td) return i.attribs.href;
      ((n = e) !== null && n !== void 0) || (e = i);
    }
    return e?.attribs.href;
  }
  function Pt(t, e, n = !1) {
    return ts(Ja(fn(t, e, n, 1)));
  }
  function ts(t) {
    const e = t.trim();
    return e.length === t.length ? e : ` ${e}`.slice(1);
  }
  function yt(t, e, n, i, r = !1) {
    const a = Pt(n, i, r);
    a && (t[e] = a);
  }
  function ed(t) {
    return ["rss", "feed", "rdf:RDF"].includes(t);
  }
  function nd(t) {
    if (t.length < 2) return t;
    const e = new Set(t),
      n = new Map();
    let i = 0;
    for (const r of e) {
      let a = r.parent;
      for (; a && !e.has(a) && !n.has(a); ) a = a.parent;
      const s = a !== null && (e.has(a) || n.get(a) === !0);
      for (let o = r.parent; o && o !== a; o = o.parent) n.set(o, s);
      s || (t[i] !== r && (t[i] = r), i++);
    }
    return (i !== t.length && (t.length = i), t);
  }
  var Et;
  (function (t) {
    ((t[(t.DISCONNECTED = 1)] = "DISCONNECTED"),
      (t[(t.PRECEDING = 2)] = "PRECEDING"),
      (t[(t.FOLLOWING = 4)] = "FOLLOWING"),
      (t[(t.CONTAINS = 8)] = "CONTAINS"),
      (t[(t.CONTAINED_BY = 16)] = "CONTAINED_BY"));
  })(Et || (Et = {}));
  function es(t, e) {
    if (t === e) return 0;
    const n = [],
      i = [];
    let r = At(t) ? t : t.parent;
    for (; r; ) (n.push(r), (r = r.parent));
    for (r = At(e) ? e : e.parent; r; ) (i.push(r), (r = r.parent));
    let a = n.length - 1,
      s = i.length - 1;
    for (; a >= 0 && s >= 0 && n[a] === i[s]; ) (a--, s--);
    if (a === n.length - 1) return Et.DISCONNECTED;
    const o = n[a + 1],
      c = o.children,
      l = a >= 0 ? n[a] : t,
      u = s >= 0 ? i[s] : e;
    return c.indexOf(l) > c.indexOf(u)
      ? o === e
        ? Et.FOLLOWING | Et.CONTAINED_BY
        : Et.FOLLOWING
      : o === t
        ? Et.PRECEDING | Et.CONTAINS
        : Et.PRECEDING;
  }
  function id(t) {
    const e = new Map();
    for (let n = 0; n < t.length; n++) n in t && e.set(t[n], n);
    if (((t = t.filter((n, i) => e.get(n) === i)), t.length >= 32)) {
      const n = [];
      t: for (const o of t) {
        let c = o;
        for (;;) {
          const { parent: l } = c;
          if (l === null) {
            n.push(c);
            continue t;
          }
          const u = e.get(l);
          if (u !== void 0) {
            typeof u == "number"
              ? e.set(l, u < 0 ? u - 1 : l)
              : u !== l && e.set(l, -2);
            continue t;
          }
          (e.set(l, c), (c = l));
        }
      }
      const i = [],
        r = new Map(),
        a = [],
        s = [];
      t: for (const o of n) {
        let c = o,
          l = e.get(o);
        for (;;) {
          for (; typeof l == "object" && l !== null && l !== c; )
            ((c = l), (l = e.get(c)));
          if (l == null) break t;
          let u = Number.POSITIVE_INFINITY;
          if (
            (typeof l == "number" && l < 0
              ? (u = -l)
              : (n.length > 1 && (r.set(c, o), e.set(c, i.length)),
                i.push(c),
                l !== c && (u = 0)),
            u > 0 && At(c))
          ) {
            const { children: h } = c,
              y = a.length;
            for (let p = 0; u > 0 && p < h.length; p++) {
              const f = h[p],
                m = e.get(f);
              if (m !== void 0) {
                if (m === null || f.parent !== c) break t;
                (e.set(f, null), a.push(f), s.push(m), u--);
              }
            }
            for (let p = y, f = a.length - 1; p < f; p++, f--) {
              const m = a[p];
              ((a[p] = a[f]), (a[f] = m));
              const w = s[p];
              ((s[p] = s[f]), (s[f] = w));
            }
          }
          const d = a.pop();
          if (d === void 0) continue t;
          ((c = d), (l = s.pop()));
        }
      }
      if (i.length === t.length)
        return n.length === 1
          ? i
          : (t.sort((o, c) =>
              r.get(o) === r.get(c) ? e.get(o) - e.get(c) : 0,
            ),
            t);
    }
    return (
      t.sort((n, i) => {
        const r = es(n, i);
        return r & Et.PRECEDING ? -1 : r & Et.FOLLOWING ? 1 : 0;
      }),
      t
    );
  }
  function ge(t) {
    if (
      (t.prev && (t.prev.next = t.next),
      t.next && (t.next.prev = t.prev),
      t.parent)
    ) {
      const e = t.parent.children,
        n = e.lastIndexOf(t);
      n !== -1 && e.splice(n, 1);
    }
    ((t.next = null), (t.prev = null), (t.parent = null));
  }
  function Ne(t, e) {
    if (!("children" in t)) return t === e;
    let n = t.children,
      i = 0,
      r;
    for (let s = e; s !== null && s !== t.parent; s = s.parent) {
      if (s === t) return !0;
      if (i === n.length) {
        const c = r?.pop();
        if (c === void 0) return !1;
        ((n = c), (i = 0));
      }
      const o = n[i++];
      if ("children" in o && o.children.length > 0)
        if (i === n.length) ((n = o.children), (i = 0));
        else {
          var a;
          (((a = r) !== null && a !== void 0) || (r = []), r.push(o.children));
        }
    }
    return !1;
  }
  function rd(t, e) {
    if (!Ne(e, t)) {
      if (
        (ge(e),
        (e.prev = t.prev),
        e.prev && (e.prev.next = e),
        (e.next = t.next),
        e.next && (e.next.prev = e),
        (e.parent = t.parent),
        e.parent)
      ) {
        const { children: n } = e.parent,
          i = n.lastIndexOf(t);
        if (i === -1) return;
        ((n[i] = e), (t.parent = null));
      }
      ((t.prev = null), (t.next = null));
    }
  }
  function ad(t, e) {
    if (!Ne(e, t))
      if (
        (ge(e),
        (e.next = null),
        (e.parent = t),
        t.children.push(e),
        t.children.length > 1)
      ) {
        const n = t.children[t.children.length - 2];
        ((n.next = e), (e.prev = n));
      } else e.prev = null;
  }
  function sd(t, e) {
    if (Ne(e, t)) return;
    ge(e);
    const { parent: n } = t,
      i = t.next;
    if (((e.next = i), (e.prev = t), (t.next = e), (e.parent = n), i)) {
      if (((i.prev = e), n)) {
        const r = n.children;
        r.splice(r.lastIndexOf(i), 0, e);
      }
    } else n && n.children.push(e);
  }
  function od(t, e) {
    if (!Ne(e, t))
      if (
        (ge(e),
        (e.parent = t),
        (e.prev = null),
        t.children.unshift(e),
        t.children.length === 1)
      )
        e.next = null;
      else {
        const [, n] = t.children;
        ((n.prev = e), (e.next = n));
      }
  }
  function cd(t, e) {
    if (Ne(e, t)) return;
    ge(e);
    const { parent: n } = t;
    if (n) {
      const i = n.children;
      i.splice(i.indexOf(t), 0, e);
    }
    (t.prev && (t.prev.next = e),
      (e.parent = n),
      (e.prev = t.prev),
      (e.next = t),
      (t.prev = e));
  }
  var ld = su({
    DocumentPosition: () => Et,
    append: () => sd,
    appendChild: () => ad,
    compareDocumentPosition: () => es,
    existsOne: () => Ku,
    filter: () => Re,
    find: () => ga,
    findAll: () => Mu,
    findOne: () => mi,
    getAttributeValue: () => pi,
    getChildren: () => pa,
    getElementById: () => ju,
    getElements: () => Zu,
    getElementsByClassName: () => Vu,
    getElementsByTagName: () => fn,
    getElementsByTagType: () => qu,
    getFeed: () => ZA,
    getInnerHTML: () => YA,
    getName: () => xu,
    getOuterHTML: () => Ya,
    getParent: () => wa,
    getSiblings: () => Wu,
    getText: () => JA,
    hasAttrib: () => Uu,
    innerText: () => Za,
    nextElementSibling: () => Hu,
    prepend: () => cd,
    prependChild: () => od,
    prevElementSibling: () => Qu,
    removeElement: () => ge,
    removeSubsets: () => nd,
    replaceElement: () => rd,
    testElement: () => Ju,
    textContent: () => Ja,
    uniqueSort: () => id,
  });
  const ud = /[-[\]{}()*+?.,\\^$|#\s]/g,
    Ad = /\s/;
  function ns(t) {
    return t.replace(ud, "\\$&");
  }
  const dd = new Set([
    "accept",
    "accept-charset",
    "align",
    "alink",
    "axis",
    "bgcolor",
    "charset",
    "checked",
    "clear",
    "codetype",
    "color",
    "compact",
    "declare",
    "defer",
    "dir",
    "direction",
    "disabled",
    "enctype",
    "face",
    "frame",
    "hreflang",
    "http-equiv",
    "lang",
    "language",
    "link",
    "media",
    "method",
    "multiple",
    "nohref",
    "noresize",
    "noshade",
    "nowrap",
    "readonly",
    "rel",
    "rev",
    "rules",
    "scope",
    "scrolling",
    "selected",
    "shape",
    "target",
    "text",
    "type",
    "valign",
    "valuetype",
    "vlink",
  ]);
  function qt(t, e) {
    return typeof t.ignoreCase == "boolean"
      ? t.ignoreCase
      : t.ignoreCase === "quirks"
        ? !!e.quirksMode
        : !e.xmlMode && dd.has(t.name);
  }
  const hd = {
    equals(t, e, n) {
      const { adapter: i } = n,
        { name: r } = e;
      let { value: a } = e;
      return qt(e, n)
        ? ((a = a.toLowerCase()),
          (s) => {
            const o = i.getAttributeValue(s, r);
            return (
              o != null &&
              o.length === a.length &&
              o.toLowerCase() === a &&
              t(s)
            );
          })
        : (s) => i.getAttributeValue(s, r) === a && t(s);
    },
    hyphen(t, e, n) {
      const { adapter: i } = n,
        { name: r } = e;
      let { value: a } = e;
      const { length: s } = a;
      return qt(e, n)
        ? ((a = a.toLowerCase()),
          function (c) {
            const l = i.getAttributeValue(c, r);
            return (
              l != null &&
              (l.length === s || l.charAt(s) === "-") &&
              l.substr(0, s).toLowerCase() === a &&
              t(c)
            );
          })
        : function (c) {
            const l = i.getAttributeValue(c, r);
            return (
              l != null &&
              (l.length === s || l.charAt(s) === "-") &&
              l.substr(0, s) === a &&
              t(c)
            );
          };
    },
    element(t, e, n) {
      const { adapter: i } = n,
        { name: r, value: a } = e;
      if (Ad.test(a)) return j;
      const s = new RegExp(`(?:^|\\s)${ns(a)}(?:$|\\s)`, qt(e, n) ? "i" : "");
      return function (c) {
        const l = i.getAttributeValue(c, r);
        return l != null && l.length >= a.length && s.test(l) && t(c);
      };
    },
    exists(t, { name: e }, { adapter: n }) {
      return (i) => n.hasAttrib(i, e) && t(i);
    },
    start(t, e, n) {
      const { adapter: i } = n,
        { name: r } = e;
      let { value: a } = e;
      const { length: s } = a;
      return s === 0
        ? j
        : qt(e, n)
          ? ((a = a.toLowerCase()),
            (o) => {
              const c = i.getAttributeValue(o, r);
              return (
                c != null &&
                c.length >= s &&
                c.substr(0, s).toLowerCase() === a &&
                t(o)
              );
            })
          : (o) => {
              var c;
              return (
                !!(
                  !((c = i.getAttributeValue(o, r)) === null || c === void 0) &&
                  c.startsWith(a)
                ) && t(o)
              );
            };
    },
    end(t, e, n) {
      const { adapter: i } = n,
        { name: r } = e;
      let { value: a } = e;
      const s = -a.length;
      return s === 0
        ? j
        : qt(e, n)
          ? ((a = a.toLowerCase()),
            (o) => {
              var c;
              return (
                ((c = i.getAttributeValue(o, r)) === null || c === void 0
                  ? void 0
                  : c.substr(s).toLowerCase()) === a && t(o)
              );
            })
          : (o) => {
              var c;
              return (
                !!(
                  !((c = i.getAttributeValue(o, r)) === null || c === void 0) &&
                  c.endsWith(a)
                ) && t(o)
              );
            };
    },
    any(t, e, n) {
      const { adapter: i } = n,
        { name: r, value: a } = e;
      if (a === "") return j;
      if (qt(e, n)) {
        const s = new RegExp(ns(a), "i");
        return function (c) {
          const l = i.getAttributeValue(c, r);
          return l != null && l.length >= a.length && s.test(l) && t(c);
        };
      }
      return (s) => {
        var o;
        return (
          !!(
            !((o = i.getAttributeValue(s, r)) === null || o === void 0) &&
            o.includes(a)
          ) && t(s)
        );
      };
    },
    not(t, e, n) {
      const { adapter: i } = n,
        { name: r } = e;
      let { value: a } = e;
      return a === ""
        ? (s) => !!i.getAttributeValue(s, r) && t(s)
        : qt(e, n)
          ? ((a = a.toLowerCase()),
            (s) => {
              const o = i.getAttributeValue(s, r);
              return (
                (o == null || o.length !== a.length || o.toLowerCase() !== a) &&
                t(s)
              );
            })
          : (s) => i.getAttributeValue(s, r) !== a && t(s);
    },
  };
  function fd(t, e, n) {
    const { adapter: i, xmlMode: r = !1 } = n,
      a = [],
      s = [e],
      o = [0];
    for (;;) {
      if (o[0] >= s[0].length) {
        if (s.length === 1) return a;
        (s.shift(), o.shift());
        continue;
      }
      const c = s[0][o[0]++];
      if (i.isTag(c) && (t(c) && a.push(c), r || i.getName(c) !== "template")) {
        const l = i.getChildren(c);
        l.length > 0 && (s.unshift(l), o.unshift(0));
      }
    }
  }
  function mn(t, e, n) {
    const { adapter: i, xmlMode: r = !1 } = n,
      a = [e],
      s = [0];
    for (;;) {
      if (s[0] >= a[0].length) {
        if (a.length === 1) return null;
        (a.shift(), s.shift());
        continue;
      }
      const o = a[0][s[0]++];
      if (i.isTag(o)) {
        if (t(o)) return o;
        if (r || i.getName(o) !== "template") {
          const c = i.getChildren(o);
          c.length > 0 && (a.unshift(c), s.unshift(0));
        }
      }
    }
  }
  function is(t, e) {
    const n = e.getSiblings(t);
    if (n.length <= 1) return [];
    const i = n.indexOf(t);
    return i === -1 || i === n.length - 1 ? [] : n.slice(i + 1).filter(e.isTag);
  }
  function xt(t, e) {
    const n = e.getParent(t);
    return n != null && e.isTag(n) ? n : null;
  }
  const rs =
      "input:is([type=text i],[type=search i],[type=url i],[type=tel i],[type=email i],[type=password i],[type=date i],[type=month i],[type=week i],[type=time i],[type=datetime-local i],[type=number i])",
    gd = {
      "any-link": ":is(a, area, link)[href]",
      link: ":any-link:not(:visited)",
      disabled: `:is(
        :is(button, input, select, textarea, optgroup, option)[disabled],
        optgroup[disabled] > option,
        fieldset[disabled]:not(fieldset[disabled] legend:first-of-type *)
    )`,
      enabled:
        ":is(button, input, select, textarea, optgroup, option, fieldset):not(:disabled)",
      checked:
        ":is(:is(input[type=radio], input[type=checkbox])[checked], :selected)",
      required: ":is(input, select, textarea)[required]",
      optional: ":is(input, select, textarea):not([required])",
      "read-only": `[readonly]:is(textarea, ${rs})`,
      "read-write": `:not([readonly]):is(textarea, ${rs})`,
      selected:
        "option:is([selected], select:not([multiple]):not(:has(> option[selected])) > :first-of-type)",
      checkbox: "[type=checkbox]",
      file: "[type=file]",
      password: "[type=password]",
      radio: "[type=radio]",
      reset: "[type=reset]",
      image: "[type=image]",
      submit: "[type=submit]",
      parent: ":not(:empty)",
      header: ":is(h1, h2, h3, h4, h5, h6)",
      button: ":is(button, input[type=button])",
      input: ":is(input, textarea, select, button)",
      text: "input:is(:not([type!='']), [type=text])",
    };
  function md() {
    return !0;
  }
  function pd() {
    return !1;
  }
  function wd(t) {
    const e = t[0],
      n = t[1] - 1;
    if (n < 0 && e <= 0) return pd;
    if (e === -1) return (a) => a <= n;
    if (e === 0) return (a) => a === n;
    if (e === 1) return n < 0 ? md : (a) => a >= n;
    const i = Math.abs(e),
      r = ((n % i) + i) % i;
    return e > 1 ? (a) => a >= n && a % i === r : (a) => a <= n && a % i === r;
  }
  const yd = new Set([9, 10, 12, 13, 32]),
    as = 48,
    bd = 57;
  function Cd(t) {
    switch (((t = t.trim().toLowerCase()), t)) {
      case "even":
        return [2, 0];
      case "odd":
        return [2, 1];
    }
    let e = 0,
      n = 0,
      i = s(),
      r = o();
    if (e < t.length && t.charAt(e) === "n") {
      var a;
      (e++,
        (n = i * ((a = r) !== null && a !== void 0 ? a : 1)),
        c(),
        e < t.length ? ((i = s()), c(), (r = o())) : (i = r = 0));
    }
    if (r === null || e < t.length)
      throw new Error(`n-th rule couldn't be parsed ('${t}')`);
    return [n, i * r];
    function s() {
      switch (t.charAt(e)) {
        case "-":
          return (e++, -1);
        case "+":
          e++;
      }
      return 1;
    }
    function o() {
      const l = e;
      let u = 0;
      for (; e < t.length && t.charCodeAt(e) >= as && t.charCodeAt(e) <= bd; )
        ((u = u * 10 + (t.charCodeAt(e) - as)), e++);
      return e === l ? null : u;
    }
    function c() {
      for (; e < t.length && yd.has(t.charCodeAt(e)); ) e++;
    }
  }
  function Ed(t) {
    return wd(Cd(t));
  }
  function pn(t, { adapter: e, cacheResults: n }, i) {
    if (n === !1 || typeof WeakMap > "u") return (s) => t(s) && i(s);
    const r = new WeakMap();
    function a(s) {
      const o = i(s);
      return (r.set(s, o), o);
    }
    return function (o) {
      if (!t(o)) return !1;
      if (r.has(o)) {
        var c;
        return (c = r.get(o)) !== null && c !== void 0 ? c : !1;
      }
      let l = o;
      do {
        const u = xt(l, e);
        if (u === null) return a(o);
        l = u;
      } while (!r.has(l));
      return r.get(l) ? a(o) : !1;
    };
  }
  function Sd(t, e) {
    if (t == null) return {};
    var n = {};
    for (var i in t)
      if ({}.hasOwnProperty.call(t, i)) {
        if (e.includes(i)) continue;
        n[i] = t[i];
      }
    return n;
  }
  function Id(t, e) {
    if (t == null) return {};
    var n,
      i,
      r = Sd(t, e);
    if (Object.getOwnPropertySymbols) {
      var a = Object.getOwnPropertySymbols(t);
      for (i = 0; i < a.length; i++)
        ((n = a[i]),
          e.includes(n) ||
            ({}.propertyIsEnumerable.call(t, n) && (r[n] = t[n])));
    }
    return r;
  }
  const kd = ["context", "rootFunc"];
  function wn(t) {
    const { context: e, rootFunc: n } = t;
    return Id(t, kd);
  }
  function vd(t, e) {
    if (e[0] !== "*" && e[0] !== t[0]) return !1;
    let n = 1;
    for (let i = 1; i < e.length; i++)
      if (e[i] !== "*") {
        for (; n < t.length && t[n] !== e[i]; )
          if (t[n++].length <= 1) return !1;
        if (n >= t.length) return !1;
        n++;
      }
    return !0;
  }
  const Dd = new RegExp("^(.+?)\\s+of\\s+(.+)$", "is");
  function yn(t, e) {
    return function (i, r, a, s, o) {
      const { adapter: c, equals: l } = a,
        u = e ? null : r.match(Dd),
        d = Ed(u ? u[1].trim() : r);
      if (d === j) return j;
      const h = u && o ? o(gi(u[2].trim()), wn(a), s) : void 0;
      if (h === j) return j;
      if (d === fe && !h) return (p) => xt(p, c) !== null && i(p);
      const y = h
        ? (p, f) => h(f)
        : e
          ? (p, f) => c.getName(f) === c.getName(p)
          : fe;
      return t
        ? function (f) {
            if (h && !h(f)) return !1;
            const m = c.getSiblings(f);
            let w = 0;
            for (let b = m.length - 1; b >= 0; b--) {
              const E = m[b];
              if (l(f, E)) break;
              c.isTag(E) && y(f, E) && w++;
            }
            return d(w) && i(f);
          }
        : function (f) {
            if (h && !h(f)) return !1;
            const m = c.getSiblings(f);
            let w = 0;
            for (const b of m) {
              if (l(f, b)) break;
              c.isTag(b) && y(f, b) && w++;
            }
            return d(w) && i(f);
          };
    };
  }
  const ki = {
    contains(t, e, n) {
      const { getText: i } = n.adapter;
      return pn(t, n, (r) => i(r).includes(e));
    },
    icontains(t, e, n) {
      const i = e.toLowerCase(),
        { getText: r } = n.adapter;
      return pn(t, n, (a) => r(a).toLowerCase().includes(i));
    },
    "nth-child": yn(!1, !1),
    "nth-last-child": yn(!0, !1),
    "nth-of-type": yn(!1, !0),
    "nth-last-of-type": yn(!0, !0),
    root(t, e, { adapter: n }) {
      return (i) => xt(i, n) === null && t(i);
    },
    scope(t, e, n, i) {
      const { equals: r } = n;
      return !i || i.length === 0
        ? ki.root(t, e, n)
        : i.length === 1
          ? (a) => r(i[0], a) && t(a)
          : (a) => i.includes(a) && t(a);
    },
    lang(t, e, { adapter: n }) {
      const i = e
        .split(",")
        .map((r) => r.trim())
        .filter((r) => r.length > 0)
        .map((r) =>
          r
            .replace(/^['"]|['"]$/g, "")
            .toLowerCase()
            .split("-"),
        );
      return function (a) {
        let s = a;
        for (; s != null; ) {
          var o;
          const c =
            (o = n.getAttributeValue(s, "xml:lang")) !== null && o !== void 0
              ? o
              : n.getAttributeValue(s, "lang");
          if (c != null) {
            if (!c) return i.some((d) => d[0] === "") && t(a);
            const u = c.toLowerCase().split("-");
            return i.some((d) => vd(u, d)) && t(a);
          }
          const l = n.getParent(s);
          s = l != null && n.isTag(l) ? l : null;
        }
        return i.some((c) => c[0] === "") && t(a);
      };
    },
    hover: vi("isHovered"),
    visited: vi("isVisited"),
    active: vi("isActive"),
  };
  function vi(t) {
    return function (n, i, { adapter: r }) {
      const a = r[t];
      return typeof a != "function"
        ? j
        : function (o) {
            return a(o) && n(o);
          };
    };
  }
  const Gd = /^[ \t\r\n]*$/,
    ss = {
      empty(t, { adapter: e }) {
        const n = e.getChildren(t);
        return (
          n.every((i) => !e.isTag(i)) && n.every((i) => Gd.test(e.getText(i)))
        );
      },
      "first-child"(t, { adapter: e, equals: n }) {
        if (e.prevElementSibling) return e.prevElementSibling(t) == null;
        const i = e.getSiblings(t).find((r) => e.isTag(r));
        return i != null && n(t, i);
      },
      "last-child"(t, { adapter: e, equals: n }) {
        const i = e.getSiblings(t);
        for (let r = i.length - 1; r >= 0; r--) {
          if (n(t, i[r])) return !0;
          if (e.isTag(i[r])) break;
        }
        return !1;
      },
      "first-of-type"(t, { adapter: e, equals: n }) {
        const i = e.getSiblings(t),
          r = e.getName(t);
        for (const a of i) {
          if (n(t, a)) return !0;
          if (e.isTag(a) && e.getName(a) === r) break;
        }
        return !1;
      },
      "last-of-type"(t, { adapter: e, equals: n }) {
        const i = e.getSiblings(t),
          r = e.getName(t);
        for (let a = i.length - 1; a >= 0; a--) {
          const s = i[a];
          if (n(t, s)) return !0;
          if (e.isTag(s) && e.getName(s) === r) break;
        }
        return !1;
      },
      "only-of-type"(t, { adapter: e, equals: n }) {
        const i = e.getName(t);
        return e
          .getSiblings(t)
          .every((r) => n(t, r) || !e.isTag(r) || e.getName(r) !== i);
      },
      "only-child"(t, { adapter: e, equals: n }) {
        return e.getSiblings(t).every((i) => n(t, i) || !e.isTag(i));
      },
    };
  function os(t, e, n, i) {
    if (n === null) {
      if (t.length > i)
        throw new Error(`Pseudo-class :${e} requires an argument`);
    } else if (t.length === i)
      throw new Error(`Pseudo-class :${e} doesn't have any arguments`);
  }
  function bn(t) {
    return t.type === "_flexibleDescendant" || Aa(t);
  }
  function $d(t) {
    const e = t.map(Di);
    for (let n = 1; n < t.length; n++) {
      const i = e[n];
      if (!(i < 0))
        for (let r = n; r > 0 && i < e[r - 1]; r--) {
          const a = t[r];
          ((t[r] = t[r - 1]),
            (t[r - 1] = a),
            (e[r] = e[r - 1]),
            (e[r - 1] = i));
        }
    }
  }
  function Fd(t) {
    switch (t.action) {
      case q.Exists:
        return 10;
      case q.Equals:
        return t.name === "id" ? 9 : 8;
      case q.Not:
        return 7;
      case q.Start:
        return 6;
      case q.End:
        return 6;
      case q.Any:
        return 5;
      case q.Hyphen:
        return 4;
      case q.Element:
        return 3;
    }
  }
  function Di(t) {
    switch (t.type) {
      case F.Universal:
        return 50;
      case F.Tag:
        return 30;
      case F.Attribute:
        return Math.floor(Fd(t) / (t.ignoreCase ? 2 : 1));
      case F.Pseudo:
        return t.data
          ? t.name === "has" || t.name === "contains" || t.name === "icontains"
            ? 0
            : Array.isArray(t.data)
              ? Math.max(
                  0,
                  Math.min(...t.data.map((e) => Math.min(...e.map(Di)))),
                )
              : 2
          : 3;
      default:
        return -1;
    }
  }
  function Gi(t) {
    return (
      t.type === F.Pseudo &&
      (t.name === "scope" ||
        (Array.isArray(t.data) && t.data.some((e) => e.some(Gi))))
    );
  }
  const cs = {};
  function Td(t) {
    return t.some((e) => e.length > 0 && (bn(e[0]) || e.some(Gi)));
  }
  const $i = (t, e, n, i, r) => {
      const a = r(e, wn(n), i);
      return a === fe ? t : a === j ? j : (s) => a(s) && t(s);
    },
    Fi = {
      is: $i,
      matches: $i,
      where: $i,
      not(t, e, n, i, r) {
        const a = r(e, wn(n), i);
        return a === j ? t : a === fe ? j : (s) => !a(s) && t(s);
      },
      has(t, e, n, i, r) {
        const { adapter: a } = n,
          s = wn(n);
        s.relativeSelector = !0;
        const o = e.some((d) => d.some(bn)) ? [cs] : void 0,
          c = Td(e),
          l = r(e, s, o);
        if (l === j) return j;
        if (o && l !== fe)
          return c
            ? (d) => {
                if (!t(d)) return !1;
                o[0] = d;
                const h = a.getChildren(d);
                return (
                  mn(
                    l,
                    l.shouldTestNextSiblings ? [...h, ...is(d, a)] : h,
                    n,
                  ) !== null
                );
              }
            : pn(
                t,
                n,
                (d) => ((o[0] = d), mn(l, a.getChildren(d), n) !== null),
              );
        const u = (d) => mn(l, a.getChildren(d), n) !== null;
        return c ? (d) => t(d) && u(d) : pn(t, n, u);
      },
    };
  function Bd(t, e, n, i, r) {
    var a;
    const { name: s, data: o } = e;
    if (Array.isArray(o)) {
      if (!(s in Fi)) throw new Error(`Unknown pseudo-class :${s}(${o})`);
      return Fi[s](t, o, n, i, r);
    }
    const c = (a = n.pseudos) === null || a === void 0 ? void 0 : a[s],
      l = typeof c == "string" ? c : gd[s];
    if (typeof l == "string") {
      if (o != null) throw new Error(`Pseudo ${s} doesn't have any arguments`);
      const u = gi(l);
      return Fi.is(t, u, n, i, r);
    }
    if (typeof c == "function") return (os(c, s, o, 1), (u) => c(u, o) && t(u));
    if (s in ki) return ki[s](t, o, n, i, r);
    if (s in ss) {
      const u = ss[s];
      return (os(u, s, o, 2), (d) => u(d, n, o) && t(d));
    }
    throw new Error(`Unknown pseudo-class :${s}`);
  }
  function Rd(t, e, n, i, r, a) {
    const { adapter: s, equals: o, cacheResults: c } = n;
    switch (e.type) {
      case F.PseudoElement:
        throw new Error("Pseudo-elements are not supported by css-select");
      case F.ColumnCombinator:
        throw new Error(
          "Column combinators are not yet supported by css-select",
        );
      case F.Attribute:
        if (e.namespace != null)
          throw new Error(
            "Namespaced attributes are not yet supported by css-select",
          );
        return (
          (!n.xmlMode || n.lowerCaseAttributeNames) &&
            (e.name = e.name.toLowerCase()),
          hd[e.action](t, e, n)
        );
      case F.Pseudo:
        return Bd(t, e, n, i, r);
      case F.Tag: {
        if (e.namespace != null)
          throw new Error(
            "Namespaced tag names are not yet supported by css-select",
          );
        let { name: l } = e;
        return (
          (!n.xmlMode || n.lowerCaseTags) && (l = l.toLowerCase()),
          function (d) {
            return s.getName(d) === l && t(d);
          }
        );
      }
      case F.Descendant: {
        if (!a || c === !1 || typeof WeakMap > "u")
          return function (d) {
            let h = d;
            for (; (h = xt(h, s)); ) if (t(h)) return !0;
            return !1;
          };
        const l = new WeakMap();
        return function (d) {
          let h = d,
            y;
          for (; (h = xt(h, s)); ) {
            const f = l.get(h);
            if (f === void 0) {
              var p;
              if (
                (((p = y) !== null && p !== void 0) || (y = { matches: !1 }),
                (y.matches = t(h)),
                l.set(h, y),
                y.matches)
              )
                return !0;
            } else return (y && (y.matches = f.matches), f.matches);
          }
          return !1;
        };
      }
      case "_flexibleDescendant":
        return function (u) {
          let d = u;
          do {
            if (t(d)) return !0;
            d = xt(d, s);
          } while (d);
          return !1;
        };
      case F.Parent:
        return function (u) {
          return s.getChildren(u).some((d) => s.isTag(d) && t(d));
        };
      case F.Child:
        return function (u) {
          const d = xt(u, s);
          return d !== null && t(d);
        };
      case F.Sibling:
        return function (u) {
          const d = s.getSiblings(u);
          for (const h of d) {
            if (o(u, h)) break;
            if (s.isTag(h) && t(h)) return !0;
          }
          return !1;
        };
      case F.Adjacent:
        return s.prevElementSibling
          ? function (u) {
              const d = s.prevElementSibling(u);
              return d != null && t(d);
            }
          : function (u) {
              const d = s.getSiblings(u);
              let h;
              for (const y of d) {
                if (o(u, y)) break;
                s.isTag(y) && (h = y);
              }
              return !!h && t(h);
            };
      case F.Universal:
        if (e.namespace != null && e.namespace !== "*")
          throw new Error(
            "Namespaced universal selectors are not yet supported by css-select",
          );
        return t;
    }
  }
  const Nd = { type: F.Descendant },
    Od = { type: "_flexibleDescendant" },
    Ld = { type: F.Pseudo, name: "scope", data: null };
  function Pd(t, { adapter: e }, n) {
    const i = !!n?.every((r) => r === cs || (e.isTag(r) && xt(r, e) !== null));
    for (const r of t) {
      if (!(r.length > 0 && bn(r[0]) && r[0].type !== F.Descendant))
        if (i && !r.some(Gi)) r.unshift(Nd);
        else continue;
      r.unshift(Ld);
    }
  }
  function ls(t, e, n) {
    for (const l of t) $d(l);
    const { context: i = n, rootFunc: r = fe } = e,
      a = Array.isArray(i),
      s = i && (Array.isArray(i) ? i : [i]);
    if (e.relativeSelector !== !1) Pd(t, e, s);
    else if (t.some((l) => l.length > 0 && bn(l[0])))
      throw new Error(
        "Relative selectors are not allowed when the `relativeSelector` option is disabled",
      );
    let o = !1,
      c = j;
    t: for (const l of t) {
      if (l.length >= 2) {
        const [h, y] = l;
        h.type !== F.Pseudo ||
          h.name !== "scope" ||
          (a && y.type === F.Descendant
            ? (l[1] = Od)
            : (y.type === F.Adjacent || y.type === F.Sibling) && (o = !0));
      }
      let u = r,
        d = !1;
      for (const h of l)
        if (((u = Rd(u, h, e, s, ls, d)), Di(h) === 0 && (d = !0), u === j))
          continue t;
      if (u === r) return r;
      c = c === j ? u : _d(c, u);
    }
    return ((c.shouldTestNextSiblings = o), c);
  }
  function _d(t, e) {
    return (n) => t(n) || e(n);
  }
  const us = (t, e) => t === e,
    As = { adapter: Ut(Ut({}, ld), {}, { isTag: tt }), equals: us };
  function Ti(t) {
    var e, n, i, r;
    const a = t ?? As;
    return (
      ((e = a.adapter) !== null && e !== void 0) || (a.adapter = As.adapter),
      ((n = a.equals) !== null && n !== void 0) ||
        (a.equals =
          (i = (r = a.adapter) === null || r === void 0 ? void 0 : r.equals) !==
            null && i !== void 0
            ? i
            : us),
      a
    );
  }
  function Kd(t, e, n) {
    const i = Ti(e),
      r = Bi(t, i, n);
    return r === j ? j : (a) => i.adapter.isTag(a) && r(a);
  }
  function Bi(t, e, n) {
    return ls(typeof t == "string" ? gi(t) : t, Ti(e), n);
  }
  function ds(t) {
    return function (n, i, r) {
      const a = Ti(r);
      typeof n != "function" && (n = Bi(n, a, i));
      const s = hs(i, a.adapter, n.shouldTestNextSiblings);
      return t(n, s, a);
    };
  }
  function hs(t, e, n = !1) {
    return (
      n && (t = Md(t, e)),
      Array.isArray(t) ? e.removeSubsets(t) : e.getChildren(t)
    );
  }
  function Md(t, e) {
    const n = Array.isArray(t) ? [...t] : [t],
      i = n.length;
    for (let r = 0; r < i; r++) {
      const a = is(n[r], e);
      n.push(...a);
    }
    return n;
  }
  const Wd = ds((t, e, n) =>
      t === j || !e || e.length === 0 ? [] : fd(t, e, n),
    ),
    Ud = ds((t, e, n) =>
      t === j || !e || e.length === 0 ? null : mn(t, e, n),
    );
  function xd(t, e, n) {
    return (typeof e == "function" ? e : Kd(e, n))(t);
  }
  function Ht(t) {
    return t[t.length - 1];
  }
  function Cn(t) {
    return t && t.nodeType === 1;
  }
  function fs(t, e) {
    return Cn(t) ? t.getAttribute(e) : void 0;
  }
  function Hd(t) {
    return ((t && t.rawTagName) || "").toLowerCase();
  }
  function Oe(t) {
    return t && t.childNodes;
  }
  function Ri(t) {
    return t ? t.parentNode : null;
  }
  function Qd(t) {
    return t.text;
  }
  function Yd(t) {
    let e = t.length,
      n,
      i,
      r;
    for (; --e > -1; ) {
      for (n = i = t[e], t[e] = null, r = !0; i; ) {
        if (t.indexOf(i) > -1) {
          ((r = !1), t.splice(e, 1));
          break;
        }
        i = Ri(i);
      }
      r && (t[e] = n);
    }
    return t;
  }
  function gs(t, e) {
    return e.some((n) => (Cn(n) ? t(n) || gs(t, Oe(n)) : !1));
  }
  function Jd(t) {
    const e = Ri(t);
    return e ? Oe(e) : [];
  }
  function Zd(t, e) {
    return fs(t, e) !== void 0;
  }
  function ms(t, e) {
    let n = null;
    for (let i = 0, r = e?.length; i < r && !n; i++) {
      const a = e[i];
      if (t(a)) n = a;
      else {
        const s = Oe(a);
        s && s.length > 0 && (n = ms(t, s));
      }
    }
    return n;
  }
  function jd(t, e) {
    const n = [],
      i = [];
    for (let r = e.length - 1; r >= 0; r--) i.push(e[r]);
    for (; i.length > 0; ) {
      const r = i.pop();
      if (!Cn(r)) continue;
      t(r) && n.push(r);
      const a = Oe(r);
      if (a) for (let s = a.length - 1; s >= 0; s--) i.push(a[s]);
    }
    return n;
  }
  const Xt = {
    isTag: Cn,
    getAttributeValue: fs,
    getName: Hd,
    getChildren: Oe,
    getParent: Ri,
    getText: Qd,
    removeSubsets: Yd,
    existsOne: gs,
    getSiblings: Jd,
    hasAttrib: Zd,
    findOne: ms,
    findAll: jd,
  };
  var ps = class {
      constructor(t = !1, e) {
        ((this.addClosingSlash = t),
          Array.isArray(e)
            ? (this.voidTags = e.reduce(
                (n, i) => n.add(i.toLowerCase()).add(i.toUpperCase()).add(i),
                new Set(),
              ))
            : (this.voidTags = [
                "area",
                "base",
                "br",
                "col",
                "embed",
                "hr",
                "img",
                "input",
                "link",
                "meta",
                "param",
                "source",
                "track",
                "wbr",
              ].reduce(
                (n, i) => n.add(i.toLowerCase()).add(i.toUpperCase()).add(i),
                new Set(),
              )));
      }
      formatNode(t, e, n) {
        const i = this.addClosingSlash,
          r = i && e && !e.endsWith(" ") ? " " : "",
          a = i ? `${r}/` : "";
        return this.isVoidElement(t.toLowerCase())
          ? `<${t}${e}${a}>`
          : `<${t}${e}>${n}</${t}>`;
      }
      isVoidElement(t) {
        return this.voidTags.has(t);
      }
    },
    $t = class rc extends he {
      clone() {
        return new rc(this._rawText, null);
      }
      constructor(e, n = null, i) {
        (super(n, i),
          (this.nodeType = 3),
          (this.rawTagName = ""),
          (this._rawText = e));
      }
      get rawText() {
        return this._rawText;
      }
      set rawText(e) {
        ((this._rawText = e),
          (this._trimmedRawText = void 0),
          (this._trimmedText = void 0));
      }
      get trimmedRawText() {
        return this._trimmedRawText !== void 0
          ? this._trimmedRawText
          : ((this._trimmedRawText = ws(this.rawText)), this._trimmedRawText);
      }
      get trimmedText() {
        return this._trimmedText !== void 0
          ? this._trimmedText
          : ((this._trimmedText = ws(this.text)), this._trimmedText);
      }
      get text() {
        var e, n;
        return /^(script|style)$/i.test(
          (e =
            (n = this.parentNode) === null || n === void 0
              ? void 0
              : n.rawTagName) !== null && e !== void 0
            ? e
            : "",
        )
          ? this.rawText
          : Ai(this.rawText);
      }
      get textContent() {
        return this.text;
      }
      set textContent(e) {
        var n, i;
        this.rawText = /^(script|style)$/i.test(
          (n =
            (i = this.parentNode) === null || i === void 0
              ? void 0
              : i.rawTagName) !== null && n !== void 0
            ? n
            : "",
        )
          ? e
          : hi(e);
      }
      get isWhitespace() {
        return /^(\s|&nbsp;)*$/.test(this.rawText);
      }
      toString() {
        return this.rawText;
      }
    };
  function ws(t) {
    let e = 0,
      n,
      i;
    for (; e >= 0 && e < t.length; )
      (/\S/.test(t[e]) &&
        (n === void 0 ? ((n = e), (e = t.length)) : ((i = e), (e = void 0))),
        n === void 0 ? e++ : e--);
    (n === void 0 && (n = 0), i === void 0 && (i = t.length - 1));
    const r = n > 0 && /[^\S\r\n]/.test(t[n - 1]),
      a = i < t.length - 1 && /[^\S\r\n]/.test(t[i + 1]);
    return (r ? " " : "") + t.slice(n, i + 1) + (a ? " " : "");
  }
  function Ni(t) {
    return Ai(t);
  }
  function Oi(t) {
    return /^(script|style)$/i.test(t.rawTagName);
  }
  function Li(t) {
    if (Oi(t)) return t.rawText;
    if (/^br$/i.test(t.rawTagName))
      return `
`;
    let e = "",
      n = "";
    for (const i of t.childNodes)
      i instanceof Pe
        ? ((e += Ni(n) + Li(i)), (n = ""))
        : i.nodeType === 8
          ? ((e += Ni(n)), (n = ""))
          : (n += i.rawText);
    return e + Ni(n);
  }
  const Pi = (t, e) => Object.prototype.hasOwnProperty.call(t, e),
    En = {
      xmlMode: !0,
      adapter: Xt,
      pseudos: {
        empty(t) {
          return !Xt.getChildren(t).some(
            (e) => Xt.isTag(e) || Xt.getText(e) !== "",
          );
        },
        enabled: ":not(:disabled)",
      },
    };
  function Le(t) {
    return yu(t);
  }
  const Vd = ["h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup"],
    qd = ["details", "dialog", "dd", "div", "dt"],
    Xd = ["fieldset", "figcaption", "figure", "footer", "form"],
    zd = ["table", "td", "tr"],
    th = [
      "address",
      "article",
      "aside",
      "blockquote",
      "br",
      "hr",
      "li",
      "main",
      "nav",
      "ol",
      "p",
      "pre",
      "section",
      "ul",
    ],
    _i = new Set();
  function eh(...t) {
    const e = (n) => {
      for (let i = 0; i < n.length; i++) {
        const r = n[i];
        (_i.add(r), _i.add(r.toUpperCase()));
      }
    };
    for (const n of t) e(n);
  }
  eh(Vd, qd, Xd, zd, th);
  var nh = class {
    _validate(t) {
      if (t === "")
        throw new Error(
          "DOMException in DOMTokenList.add: The token provided must not be empty.",
        );
      if (/[\t\n\f\r ]/.test(t))
        throw new Error(
          `DOMException in DOMTokenList.add: The token '${t}' contains HTML space characters, which are not valid in tokens.`,
        );
    }
    constructor(t = [], e = () => null) {
      ((this._set = new Set(t)), (this._afterUpdate = e));
    }
    add(...t) {
      (t.forEach((e) => this._validate(e)),
        t.forEach((e) => this._set.add(e)),
        this._afterUpdate(this));
    }
    replace(t, e) {
      if ((this._validate(e), this._set.has(t) && t !== e)) {
        const n = Array.from(this._set);
        this._set.clear();
        for (const i of n) this._set.add(i === t ? e : i);
      } else this._set.add(e);
      this._afterUpdate(this);
    }
    remove(...t) {
      let e = !1;
      for (const n of t) this._set.delete(n) && (e = !0);
      e && this._afterUpdate(this);
    }
    toggle(t, e) {
      this._validate(t);
      const n = this._set.has(t),
        i = e === void 0 ? !n : e;
      return (
        i !== n &&
          (i ? this._set.add(t) : this._set.delete(t), this._afterUpdate(this)),
        i
      );
    }
    contains(t) {
      return this._set.has(t);
    }
    get length() {
      return this._set.size;
    }
    values() {
      return this._set.values();
    }
    get value() {
      return Array.from(this._set.values());
    }
    toString() {
      return Array.from(this._set.values()).join(" ");
    }
    _reset(t) {
      this._set = new Set(t);
    }
  };
  function ys(t) {
    return t.split(/[\t\n\f\r ]+/).filter(Boolean);
  }
  var Pe = class Ze extends he {
    quoteAttribute(e) {
      return e == null ? "null" : `"${e.replace(/"/g, "&quot;")}"`;
    }
    constructor(e, n, i = "", r = null, a, s = new ps(), o = {}) {
      if (
        (super(r, a),
        (this.rawAttrs = i),
        (this.voidTag = s),
        (this._rawAttrsSeparator = " "),
        (this.nodeType = 1),
        (this.rawTagName = e),
        (this.rawAttrs = i || ""),
        (this._id = n.id || ""),
        (this.childNodes = []),
        (this._parseOptions = o),
        (this.classList = new nh(n.class ? ys(n.class) : [], (c) =>
          this.setAttribute("class", c.toString()),
        )),
        n.id && (i || (this.rawAttrs = `id="${n.id}"`)),
        n.class && !i)
      ) {
        const c = `class="${this.classList.toString()}"`;
        this.rawAttrs ? (this.rawAttrs += ` ${c}`) : (this.rawAttrs = c);
      }
    }
    removeChild(e) {
      const n = this.childNodes;
      return (
        (this.childNodes = n.filter((i) => i !== e)),
        this.childNodes.length !== n.length &&
          e.parentNode === this &&
          (e.parentNode = null),
        this
      );
    }
    exchangeChild(e, n) {
      return e === n || !this.childNodes.includes(e)
        ? this
        : (n.remove(),
          (this.childNodes = this.childNodes.map((i) => (i === e ? n : i))),
          (e.parentNode = null),
          (n.parentNode = this),
          this);
    }
    get tagName() {
      return this.rawTagName ? this.rawTagName.toUpperCase() : this.rawTagName;
    }
    set tagName(e) {
      this.rawTagName = e.toLowerCase();
    }
    get localName() {
      return this.rawTagName.toLowerCase();
    }
    get isVoidElement() {
      return this.voidTag.isVoidElement(this.localName);
    }
    get id() {
      return this._id;
    }
    set id(e) {
      this.setAttribute("id", e);
    }
    get rawText() {
      return /^br$/i.test(this.rawTagName)
        ? `
`
        : this.childNodes.reduce((e, n) => (e += n.rawText), "");
    }
    get textContent() {
      return Li(this);
    }
    set textContent(e) {
      const n = [new $t(Oi(this) ? e : hi(e), this)];
      this.childNodes = n;
    }
    get text() {
      return Li(this);
    }
    get structuredText() {
      let e = [];
      const n = [e];
      function i(r) {
        if (r.nodeType === 1)
          _i.has(r.rawTagName)
            ? (e.length > 0 && n.push((e = [])),
              r.childNodes.forEach(i),
              e.length > 0 && n.push((e = [])))
            : r.childNodes.forEach(i);
        else if (r.nodeType === 3)
          if (r.isWhitespace) e.length > 0 && (e.prependWhitespace = !0);
          else {
            let a = r.trimmedText;
            (e.prependWhitespace && ((a = ` ${a}`), (e.prependWhitespace = !1)),
              e.push(a));
          }
      }
      return (
        i(this),
        n
          .map((r) =>
            r
              .join("")
              .replace(/\s{2,}/g, " ")
              .trim(),
          )
          .join(
            `
`,
          )
          .replace(/\s+$/, "")
      );
    }
    toString() {
      return this.serialize([this]);
    }
    get innerHTML() {
      return this.serialize(this.childNodes);
    }
    serialize(e) {
      const n = [],
        i = [...e].reverse();
      for (; i.length > 0; ) {
        const r = i.pop();
        if (typeof r == "string") n.push(r);
        else if (r instanceof Ze) {
          const a = r.rawTagName;
          if (a) {
            const s = r.rawAttrs,
              o = s ? `${r._rawAttrsSeparator}${s}` : "";
            if (r.voidTag.isVoidElement(a.toLowerCase())) {
              n.push(r.voidTag.formatNode(a, o, ""));
              continue;
            }
            (n.push(`<${a}${o}>`), i.push(`</${a}>`));
          }
          for (let s = r.childNodes.length - 1; s >= 0; s--)
            i.push(r.childNodes[s]);
        } else n.push(r.toString());
      }
      return n.join("");
    }
    set innerHTML(e) {
      const n = Mi(this, e, this._parseOptions),
        i = n.childNodes.length ? n.childNodes : [new $t(e, this)];
      (Ft(i, this), Ft(this.childNodes, null), (this.childNodes = i));
    }
    set_content(e, n = {}) {
      if (e instanceof he) e = [e];
      else if (typeof e == "string") {
        n = Ut(Ut({}, this._parseOptions), n);
        const i = Mi(this, e, n);
        e = i.childNodes.length ? i.childNodes : [new $t(i.innerHTML, this)];
      }
      return (
        Ft(this.childNodes, null),
        Ft(e, this),
        (this.childNodes = e),
        this
      );
    }
    replaceWith(...e) {
      const n = this.parentNode;
      if (!n) return this;
      const i = e
          .map((a) => {
            if (a instanceof he) return [a];
            if (typeof a == "string") {
              const s = me(a, this._parseOptions);
              return s.childNodes.length ? s.childNodes : [new $t(a, this)];
            }
            return [];
          })
          .flat(),
        r = n.childNodes.findIndex((a) => a === this);
      return (
        Ft([this], null),
        (n.childNodes = [
          ...n.childNodes.slice(0, r),
          ...Ft(i, n),
          ...n.childNodes.slice(r + 1),
        ]),
        this
      );
    }
    get outerHTML() {
      return this.toString();
    }
    trimRight(e) {
      for (let n = 0; n < this.childNodes.length; n++) {
        const i = this.childNodes[n];
        if (i.nodeType === 1) i.trimRight(e);
        else {
          const r = i.rawText.search(e);
          r > -1 &&
            ((i.rawText = i.rawText.substr(0, r)),
            (this.childNodes.length = n + 1));
        }
      }
      return this;
    }
    get structure() {
      const e = [];
      let n = 0;
      function i(a) {
        e.push("  ".repeat(n) + a);
      }
      function r(a) {
        const s = a._id ? `#${a._id}` : "",
          o = a.classList.length ? `.${a.classList.value.join(".")}` : "";
        (i(`${a.rawTagName}${s}${o}`),
          n++,
          a.childNodes.forEach((c) => {
            c.nodeType === 1
              ? r(c)
              : c.nodeType === 3 && (c.isWhitespace || i("#text"));
          }),
          n--);
      }
      return (
        r(this),
        e.join(`
`)
      );
    }
    removeWhitespace() {
      let e = 0;
      (this.childNodes.forEach((i) => {
        if (i.nodeType === 3) {
          if (i.isWhitespace) return;
          i.rawText = i.trimmedRawText;
        } else i.nodeType === 1 && i.removeWhitespace();
        this.childNodes[e++] = i;
      }),
        (this.childNodes.length = e));
      const n = Object.keys(this.rawAttributes)
        .map((i) => {
          const r = this.quoteAttribute(this.rawAttributes[i]);
          return r === "null" || r === '""' ? i : `${i}=${r}`;
        })
        .join(" ");
      return (
        (this.rawAttrs = n),
        (this._rawAttrsSeparator = " "),
        delete this._rawAttrs,
        this
      );
    }
    querySelectorAll(e) {
      return Wd(e, this, En);
    }
    querySelector(e) {
      const n = Bi(e, En, this),
        i = hs(this, Xt, n.shouldTestNextSiblings);
      return Xt.findOne(n, i);
    }
    matches(e) {
      return xd(this, e, En);
    }
    getElementsByTagName(e) {
      const n = e.toUpperCase(),
        i = [],
        r = [];
      let a = this,
        s = 0;
      for (; s !== void 0; ) {
        let o;
        do o = a.childNodes[s++];
        while (s < a.childNodes.length && o === void 0);
        if (o === void 0) {
          ((a = a.parentNode), (s = r.pop()));
          continue;
        }
        o.nodeType === 1 &&
          ((e === "*" || o.tagName === n) && i.push(o),
          o.childNodes.length > 0 && (r.push(s), (a = o), (s = 0)));
      }
      return i;
    }
    getElementById(e) {
      const n = [];
      let i = this,
        r = 0;
      for (; r !== void 0; ) {
        let a;
        do a = i.childNodes[r++];
        while (r < i.childNodes.length && a === void 0);
        if (a === void 0) {
          ((i = i.parentNode), (r = n.pop()));
          continue;
        }
        if (a.nodeType === 1) {
          if (a._id === e) return a;
          a.childNodes.length > 0 && (n.push(r), (i = a), (r = 0));
        }
      }
      return null;
    }
    closest(e) {
      const n = new Map();
      let i = this,
        r = null;
      for (; i; ) (n.set(i, r), (r = i), (i = i.parentNode));
      for (i = this; i; ) {
        const a = Ud(
          e,
          i,
          Ut(
            Ut({}, En),
            {},
            {
              adapter: Ut(
                Ut({}, Xt),
                {},
                {
                  getChildren(s) {
                    const o = n.get(s);
                    return o ? [o] : [];
                  },
                  getSiblings(s) {
                    return [s];
                  },
                },
              ),
            },
          ),
        );
        if (a) return a;
        i = i.parentNode;
      }
      return null;
    }
    appendChild(e) {
      return (this.append(e), e);
    }
    get attrs() {
      if (this._attrs) return this._attrs;
      this._attrs = {};
      const e = this.rawAttributes;
      for (const n in e) {
        const i = e[n] || "";
        this._attrs[n.toLowerCase()] = Le(i);
      }
      return this._attrs;
    }
    get attributes() {
      const e = {},
        n = this.rawAttributes;
      for (const i in n) e[i] = Le(n[i] || "");
      return e;
    }
    get rawAttributes() {
      if (this._rawAttrs) return this._rawAttrs;
      const e = {};
      if (this.rawAttrs) {
        const n =
            /(=[^\t\n\f\r />=]*|[^\t\n\f\r />=]+)(?:[\t\n\f\r ]*=[\t\n\f\r ]*((?:'[^']*')|(?:"[^"]*")|[^\t\n\f\r ]*))?/g,
          i = new Set();
        let r;
        for (; (r = n.exec(this.rawAttrs)); ) {
          const a = r[1];
          if (a === "__proto__") continue;
          const s = /[A-Z]/.test(a)
            ? a.replace(/[A-Z]+/g, (c) => c.toLowerCase())
            : a;
          if (i.has(s)) continue;
          i.add(s);
          let o = r[2] || null;
          (o &&
            (o[0] === "'" || o[0] === '"') &&
            (o = o.slice(1, o.length - 1)),
            (e[a] = o));
        }
      }
      return ((this._rawAttrs = e), e);
    }
    removeAttribute(e) {
      const n = e.toLowerCase(),
        i = this.rawAttributes;
      for (const r of Object.keys(i)) r.toLowerCase() === n && delete i[r];
      return (
        this._attrs && delete this._attrs[n],
        (this._rawAttrsSeparator = " "),
        (this.rawAttrs = Object.keys(i)
          .map((r) => {
            const a = this.quoteAttribute(i[r]);
            return a === "null" || a === '""' ? r : `${r}=${a}`;
          })
          .join(" ")),
        n === "id" && (this._id = ""),
        e.toLowerCase() === "class" && this.syncClassList(),
        this
      );
    }
    syncClassList() {
      const e = this.rawAttributes,
        n = Object.keys(e).find((r) => r.toLowerCase() === "class"),
        i = n ? Le(e[n] || "") : "";
      this.classList._reset(ys(i));
    }
    hasAttribute(e) {
      return Pi(this.attrs, e.toLowerCase());
    }
    getAttribute(e) {
      const n = e.toLowerCase();
      return Pi(this.attrs, n) ? this.attrs[n] : void 0;
    }
    setAttribute(e, n) {
      if (arguments.length < 2)
        throw new Error("Failed to execute 'setAttribute' on 'Element'");
      const i = e.toLowerCase(),
        r = this.rawAttributes;
      for (const a in r)
        if (a.toLowerCase() === i) {
          e = a;
          break;
        }
      return (
        (r[e] = String(n)),
        this._attrs && (this._attrs[i] = Le(r[e])),
        (this._rawAttrsSeparator = " "),
        (this.rawAttrs = Object.keys(r)
          .map((a) => {
            const s = this.quoteAttribute(r[a]);
            return s === "null" || s === '""' ? a : `${a}=${s}`;
          })
          .join(" ")),
        i === "id" && (this._id = n),
        i === "class" && this.syncClassList(),
        this
      );
    }
    setAttributes(e) {
      (this._attrs && delete this._attrs,
        this._rawAttrs && delete this._rawAttrs,
        (this._rawAttrsSeparator = " "),
        (this.rawAttrs = Object.keys(e)
          .map((i) => {
            const r = e[i];
            return r === "null" || r === '""'
              ? i
              : `${i}=${this.quoteAttribute(String(r))}`;
          })
          .join(" ")));
      const n = Object.keys(e).find((i) => i.toLowerCase() === "id");
      return ((this._id = n ? e[n] : ""), this.syncClassList(), this);
    }
    insertAdjacentHTML(e, n) {
      if (arguments.length < 2) throw new Error("2 arguments required");
      const i =
        e === "afterbegin" || e === "beforeend"
          ? Mi(this, n, this._parseOptions)
          : me(n, this._parseOptions);
      if (e === "afterend") this.after(...i.childNodes);
      else if (e === "afterbegin") this.prepend(...i.childNodes);
      else if (e === "beforeend") this.append(...i.childNodes);
      else if (e === "beforebegin") this.before(...i.childNodes);
      else
        throw new Error(
          `The value provided ('${e}') is not one of 'beforebegin', 'afterbegin', 'beforeend', or 'afterend'`,
        );
      return this;
    }
    prepend(...e) {
      const n = Sn(e);
      (Ft(n, this), this.childNodes.unshift(...n));
    }
    append(...e) {
      const n = Sn(e);
      (Ft(n, this), this.childNodes.push(...n));
    }
    before(...e) {
      if (!this.parentNode) return;
      const n = Sn(e),
        i = this.parentNode.childNodes;
      (Ft(n, this.parentNode), i.splice(i.indexOf(this), 0, ...n));
    }
    after(...e) {
      if (!this.parentNode) return;
      const n = Sn(e),
        i = this.parentNode.childNodes;
      (Ft(n, this.parentNode), i.splice(i.indexOf(this) + 1, 0, ...n));
    }
    get nextSibling() {
      if (this.parentNode) {
        const e = this.parentNode.childNodes;
        let n = 0;
        for (; n < e.length; ) {
          const i = e[n++];
          if (this === i) return e[n] || null;
        }
        return null;
      }
    }
    get nextElementSibling() {
      if (this.parentNode) {
        const e = this.parentNode.childNodes;
        let n = 0,
          i = !1;
        for (; n < e.length; ) {
          const r = e[n++];
          if (i) {
            if (r instanceof Ze) return r || null;
          } else this === r && (i = !0);
        }
        return null;
      }
    }
    get previousSibling() {
      if (this.parentNode) {
        const e = this.parentNode.childNodes;
        let n = e.length;
        for (; n > 0; ) {
          const i = e[--n];
          if (this === i) return e[n - 1] || null;
        }
        return null;
      }
    }
    get previousElementSibling() {
      if (this.parentNode) {
        const e = this.parentNode.childNodes;
        let n = e.length,
          i = !1;
        for (; n > 0; ) {
          const r = e[--n];
          if (i) {
            if (r instanceof Ze) return r || null;
          } else this === r && (i = !0);
        }
        return null;
      }
    }
    get children() {
      const e = [];
      for (const n of this.childNodes) n instanceof Ze && e.push(n);
      return e;
    }
    get firstChild() {
      return this.childNodes[0];
    }
    get firstElementChild() {
      return this.children[0];
    }
    get lastChild() {
      return Ht(this.childNodes);
    }
    get lastElementChild() {
      return this.children[this.children.length - 1];
    }
    get childElementCount() {
      return this.children.length;
    }
    get classNames() {
      return this.classList.toString();
    }
    clone() {
      return me(this.toString(), this._parseOptions).firstChild;
    }
  };
  const bs =
      /<!--(?:-?>|[\s\S]*?--!?>|[\s\S]*)|<(\/?)([a-zA-Z][-.:0-9_a-zA-Z@\xB7\xC0-\xD6\xD8-\xF6\u00F8-\u03A1\u03A3-\u03D9\u03DB-\u03EF\u03F7-\u03FF\u0400-\u04FF\u0500-\u052F\u1D00-\u1D2B\u1D6B-\u1D77\u1D79-\u1D9A\u1E00-\u1E9B\u1F00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2126\u212A-\u212B\u2132\u214E\u2160-\u2188\u2C60-\u2C7F\uA722-\uA787\uA78B-\uA78E\uA790-\uA7AD\uA7B0-\uA7B7\uA7F7-\uA7FF\uAB30-\uAB5A\uAB5C-\uAB5F\uAB64-\uAB65\uFB00-\uFB06\uFB13-\uFB17\uFF21-\uFF3A\uFF41-\uFF5A\x37F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]*)((?:\s+[^>]*?(?:(?:'[^']*')|(?:"[^"]*"))?)*)\s*(\/?)>/gu,
    ih =
      /<!--(?:-?>|[\s\S]*?--!?>|[\s\S]*)|<!\[CDATA\[(?:[\s\S]*?\]\]>|[\s\S]*)|<(\/?)([a-zA-Z][-.:0-9_a-zA-Z@\xB7\xC0-\xD6\xD8-\xF6\u00F8-\u03A1\u03A3-\u03D9\u03DB-\u03EF\u03F7-\u03FF\u0400-\u04FF\u0500-\u052F\u1D00-\u1D2B\u1D6B-\u1D77\u1D79-\u1D9A\u1E00-\u1E9B\u1F00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2126\u212A-\u212B\u2132\u214E\u2160-\u2188\u2C60-\u2C7F\uA722-\uA787\uA78B-\uA78E\uA790-\uA7AD\uA7B0-\uA7B7\uA7F7-\uA7FF\uAB30-\uAB5A\uAB5C-\uAB5F\uAB64-\uAB65\uFB00-\uFB06\uFB13-\uFB17\uFF21-\uFF3A\uFF41-\uFF5A\x37F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]*)((?:\s+[^>]*?(?:(?:'[^']*')|(?:"[^"]*"))?)*)\s*(\/?)>/gu,
    rh = /(?:^|[\s"'/>])(?:id|class)\s*=/i,
    Cs =
      /(=[^\t\n\f\r />=]*|[^\t\n\f\r />=]+)(?:[\t\n\f\r ]*=[\t\n\f\r ]*((?:'[^']*')|(?:"[^"]*")|[^\t\n\f\r ]*))?/g;
  function ah(t) {
    let e = null;
    for (let i; (i = Cs.exec(t)); ) e = i;
    if (!e || e.index + e[0].length !== t.length) return !1;
    const n = e[2];
    return n !== void 0 && n[0] !== "'" && n[0] !== '"';
  }
  const Es = {
      address: !0,
      article: !0,
      aside: !0,
      blockquote: !0,
      details: !0,
      dialog: !0,
      div: !0,
      dl: !0,
      fieldset: !0,
      figcaption: !0,
      figure: !0,
      footer: !0,
      form: !0,
      h1: !0,
      h2: !0,
      h3: !0,
      h4: !0,
      h5: !0,
      h6: !0,
      header: !0,
      hgroup: !0,
      hr: !0,
      main: !0,
      menu: !0,
      nav: !0,
      ol: !0,
      p: !0,
      pre: !0,
      search: !0,
      section: !0,
      ul: !0,
      ADDRESS: !0,
      ARTICLE: !0,
      ASIDE: !0,
      BLOCKQUOTE: !0,
      DETAILS: !0,
      DIALOG: !0,
      DIV: !0,
      DL: !0,
      FIELDSET: !0,
      FIGCAPTION: !0,
      FIGURE: !0,
      FOOTER: !0,
      FORM: !0,
      H1: !0,
      H2: !0,
      H3: !0,
      H4: !0,
      H5: !0,
      H6: !0,
      HEADER: !0,
      HGROUP: !0,
      HR: !0,
      MAIN: !0,
      MENU: !0,
      NAV: !0,
      OL: !0,
      P: !0,
      PRE: !0,
      SEARCH: !0,
      SECTION: !0,
      UL: !0,
      li: !0,
      dt: !0,
      dd: !0,
      LI: !0,
      DT: !0,
      DD: !0,
      center: !0,
      dir: !0,
      listing: !0,
      plaintext: !0,
      summary: !0,
      xmp: !0,
      CENTER: !0,
      DIR: !0,
      LISTING: !0,
      PLAINTEXT: !0,
      SUMMARY: !0,
      XMP: !0,
    },
    St = {
      h1: !0,
      h2: !0,
      h3: !0,
      h4: !0,
      h5: !0,
      h6: !0,
      H1: !0,
      H2: !0,
      H3: !0,
      H4: !0,
      H5: !0,
      H6: !0,
    },
    sh = {
      li: { li: !0, LI: !0 },
      LI: { li: !0, LI: !0 },
      p: Es,
      P: Es,
      b: { div: !0, DIV: !0 },
      B: { div: !0, DIV: !0 },
      td: {
        td: !0,
        th: !0,
        tr: !0,
        tbody: !0,
        tfoot: !0,
        TD: !0,
        TH: !0,
        TR: !0,
        TBODY: !0,
        TFOOT: !0,
      },
      TD: {
        td: !0,
        th: !0,
        tr: !0,
        tbody: !0,
        tfoot: !0,
        TD: !0,
        TH: !0,
        TR: !0,
        TBODY: !0,
        TFOOT: !0,
      },
      th: {
        td: !0,
        th: !0,
        tr: !0,
        tbody: !0,
        tfoot: !0,
        TD: !0,
        TH: !0,
        TR: !0,
        TBODY: !0,
        TFOOT: !0,
      },
      TH: {
        td: !0,
        th: !0,
        tr: !0,
        tbody: !0,
        tfoot: !0,
        TD: !0,
        TH: !0,
        TR: !0,
        TBODY: !0,
        TFOOT: !0,
      },
      tr: { tr: !0, tbody: !0, tfoot: !0, TR: !0, TBODY: !0, TFOOT: !0 },
      TR: { tr: !0, tbody: !0, tfoot: !0, TR: !0, TBODY: !0, TFOOT: !0 },
      thead: { tbody: !0, tfoot: !0, TBODY: !0, TFOOT: !0 },
      THEAD: { tbody: !0, tfoot: !0, TBODY: !0, TFOOT: !0 },
      tbody: { tbody: !0, tfoot: !0, TBODY: !0, TFOOT: !0 },
      TBODY: { tbody: !0, tfoot: !0, TBODY: !0, TFOOT: !0 },
      h1: St,
      H1: St,
      h2: St,
      H2: St,
      h3: St,
      H3: St,
      h4: St,
      H4: St,
      h5: St,
      H5: St,
      h6: St,
      H6: St,
      dt: { dt: !0, dd: !0, DT: !0, DD: !0 },
      DT: { dt: !0, dd: !0, DT: !0, DD: !0 },
      dd: { dt: !0, dd: !0, DT: !0, DD: !0 },
      DD: { dt: !0, dd: !0, DT: !0, DD: !0 },
      option: { option: !0, optgroup: !0, OPTION: !0, OPTGROUP: !0 },
      OPTION: { option: !0, optgroup: !0, OPTION: !0, OPTGROUP: !0 },
      optgroup: { optgroup: !0, OPTGROUP: !0 },
      OPTGROUP: { optgroup: !0, OPTGROUP: !0 },
      rt: { rt: !0, rp: !0, RT: !0, RP: !0 },
      RT: { rt: !0, rp: !0, RT: !0, RP: !0 },
      rp: { rt: !0, rp: !0, RT: !0, RP: !0 },
      RP: { rt: !0, rp: !0, RT: !0, RP: !0 },
    },
    Ss = {
      li: { ul: !0, ol: !0, UL: !0, OL: !0 },
      LI: { ul: !0, ol: !0, UL: !0, OL: !0 },
      a: { div: !0, DIV: !0 },
      A: { div: !0, DIV: !0 },
      b: { div: !0, DIV: !0 },
      B: { div: !0, DIV: !0 },
      i: { div: !0, DIV: !0 },
      I: { div: !0, DIV: !0 },
      p: { div: !0, DIV: !0 },
      P: { div: !0, DIV: !0 },
      td: {
        tr: !0,
        table: !0,
        thead: !0,
        tbody: !0,
        tfoot: !0,
        TR: !0,
        TABLE: !0,
        THEAD: !0,
        TBODY: !0,
        TFOOT: !0,
      },
      TD: {
        tr: !0,
        table: !0,
        thead: !0,
        tbody: !0,
        tfoot: !0,
        TR: !0,
        TABLE: !0,
        THEAD: !0,
        TBODY: !0,
        TFOOT: !0,
      },
      th: {
        tr: !0,
        table: !0,
        thead: !0,
        tbody: !0,
        tfoot: !0,
        TR: !0,
        TABLE: !0,
        THEAD: !0,
        TBODY: !0,
        TFOOT: !0,
      },
      TH: {
        tr: !0,
        table: !0,
        thead: !0,
        tbody: !0,
        tfoot: !0,
        TR: !0,
        TABLE: !0,
        THEAD: !0,
        TBODY: !0,
        TFOOT: !0,
      },
      tr: {
        table: !0,
        thead: !0,
        tbody: !0,
        tfoot: !0,
        TABLE: !0,
        THEAD: !0,
        TBODY: !0,
        TFOOT: !0,
      },
      TR: {
        table: !0,
        thead: !0,
        tbody: !0,
        tfoot: !0,
        TABLE: !0,
        THEAD: !0,
        TBODY: !0,
        TFOOT: !0,
      },
      tbody: { table: !0, TABLE: !0 },
      TBODY: { table: !0, TABLE: !0 },
      tfoot: { table: !0, TABLE: !0 },
      TFOOT: { table: !0, TABLE: !0 },
      dt: { dl: !0, body: !0, html: !0, DL: !0, BODY: !0, HTML: !0 },
      DT: { dl: !0, body: !0, html: !0, DL: !0, BODY: !0, HTML: !0 },
      dd: { dl: !0, body: !0, html: !0, DL: !0, BODY: !0, HTML: !0 },
      DD: { dl: !0, body: !0, html: !0, DL: !0, BODY: !0, HTML: !0 },
      option: {
        select: !0,
        optgroup: !0,
        datalist: !0,
        SELECT: !0,
        OPTGROUP: !0,
        DATALIST: !0,
      },
      OPTION: {
        select: !0,
        optgroup: !0,
        datalist: !0,
        SELECT: !0,
        OPTGROUP: !0,
        DATALIST: !0,
      },
      optgroup: { select: !0, SELECT: !0 },
      OPTGROUP: { select: !0, SELECT: !0 },
      rt: { ruby: !0, RUBY: !0 },
      RT: { ruby: !0, RUBY: !0 },
      rp: { ruby: !0, RUBY: !0 },
      RP: { ruby: !0, RUBY: !0 },
    },
    Is = {
      p: {
        a: !0,
        audio: !0,
        del: !0,
        ins: !0,
        map: !0,
        noscript: !0,
        video: !0,
      },
    },
    Ki = "documentfragmentcontainer",
    oh =
      /^(?:script|noscript|style|pre|textarea|title|iframe|xmp|noembed|noframes)$/i,
    ch = /^plaintext$/i,
    lh = /^\s$/,
    uh = new Set([
      "plaintext",
      "textarea",
      "title",
      "iframe",
      "xmp",
      "noembed",
      "noframes",
      "script",
      "style",
      "noscript",
      "template",
      "math",
      "svg",
      "frameset",
    ]);
  function ks(t, e) {
    if (t === e) return !0;
    if (!t || t.length !== e.length) return !1;
    for (let n = 0; n < e.length; n++) {
      const i = t.charCodeAt(n),
        r = e.charCodeAt(n),
        a = i | 32;
      if (i !== r && (a !== (r | 32) || a < 97 || a > 122)) return !1;
    }
    return !0;
  }
  function Ah(t, e, n) {
    let i = t.indexOf("</", n);
    for (; i !== -1; ) {
      let r = 0;
      for (; r < e.length; ) {
        let s = t.charCodeAt(i + 2 + r);
        if ((s >= 65 && s <= 90 && (s += 32), s !== e.charCodeAt(r))) break;
        r++;
      }
      const a = t.charAt(i + 2 + e.length);
      if (r === e.length && (a === "/" || a === ">" || lh.test(a))) return i;
      i = t.indexOf("</", i + 2);
    }
    return -1;
  }
  function dh(t) {
    return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function vs(t, e = {}) {
    var n, i;
    const r = new ps(
        e == null || (n = e.voidTag) === null || n === void 0
          ? void 0
          : n.closingSlash,
        e == null || (i = e.voidTag) === null || i === void 0 ? void 0 : i.tags,
      ),
      a = t.includes("<![CDATA[");
    let s = a ? ih : bs;
    const o = e.blockTextElements,
      c = o ? new RegExp(`^(?:${Object.keys(o).map(dh).join("|")})$`, "i") : oh,
      l = o
        ? new Set(
            Object.keys(o)
              .filter((_) => o[_])
              .map((_) => _.toLowerCase()),
          )
        : void 0;
    function u(_) {
      return !l || l.has(_);
    }
    function d(_) {
      return c.test(_);
    }
    const h = (_, U) => [_ - v, U - v],
      y = new Pe(null, {}, "", null, [0, t.length], r, e);
    let p = y;
    const f = [y];
    let m = -1,
      w,
      b;
    t = `<${Ki}>${t}</${Ki}>`;
    const { lowerCaseTagName: E, fixNestedATags: I } = e,
      N = t.length - 28,
      v = 27;
    for (s.lastIndex = 0; (b = s.exec(t)); ) {
      let { 0: _, 1: U, 2: K, 3: V, 4: x } = b;
      const et = _.length,
        ht = s.lastIndex - et,
        lt = s.lastIndex;
      if (lt === t.length && _.startsWith("<![CDATA[")) {
        ((s = bs), (s.lastIndex = ht + 1));
        continue;
      }
      if (
        (x && !U && !r.isVoidElement(K) && ah(V) && ((V += x), (x = "")),
        m > -1 && m + et < lt)
      ) {
        const X = t.substring(m, ht);
        p.appendChild(new $t(X, null, h(m, ht)));
      }
      if (((m = s.lastIndex), a && _.startsWith("<![CDATA["))) {
        p.appendChild(new $t(_, null, h(ht, lt)));
        continue;
      }
      if (K !== Ki) {
        if (_[1] === "!") {
          if (e.comment) {
            const X = lt < t.length,
              J = X
                ? _.slice(4, _.endsWith("--!>") ? -4 : -3)
                : t.substring(ht + 4, N).replace(/(?:--!?|-)$/, "");
            p.appendChild(new la(J, null, h(ht, X ? lt : N)));
          }
          continue;
        }
        if ((E && (K = K.toLowerCase()), !U)) {
          const X = {};
          if (rh.test(V))
            for (let Rt; (Rt = Cs.exec(V)); ) {
              const { 1: g, 2: C } = Rt;
              if (g.length !== 2 && g.length !== 5) continue;
              const T = g.toLowerCase();
              if ((T === "id" || T === "class") && !Pi(X, T)) {
                const B =
                  C !== void 0 && (C[0] === "'" || C[0] === '"')
                    ? C.slice(1, C.length - 1)
                    : C || "";
                X[T] = B.includes("&") ? Le(B) : B;
              }
            }
          if (!x && !e.preserveTagNesting)
            for (
              var O;
              !((O = sh[p.rawTagName]) === null || O === void 0) && O[K];
            )
              (f.pop(), (p = Ht(f)));
          I &&
            (K === "a" || K === "A") &&
            (w !== void 0 && (f.splice(w), (p = Ht(f))), (w = f.length));
          const J = s.lastIndex,
            at = J - et,
            bt = new Pe(K, X, V.slice(1), null, h(at, J), r, e);
          if (
            (V && V[0] !== " " && (bt._rawAttrsSeparator = V[0]),
            (p = p.appendChild(bt)),
            f.push(p),
            ch.test(K))
          ) {
            const Rt = t.substring(J, N);
            (Rt.length > 0 && p.appendChild(new $t(Rt, null, h(J, N))),
              (m = s.lastIndex = t.length + 1));
          } else if (d(K)) {
            const Rt = E ? K : K.toLowerCase(),
              g = Ah(t, Rt, s.lastIndex),
              C = g === -1 ? -1 : t.indexOf(">", g) + 1,
              T = g === -1 || C === 0 ? N : g;
            if (u(Rt)) {
              const B = t.substring(J, T);
              B.length > 0 && p.appendChild(new $t(B, null, h(J, T)));
            }
            g === -1 || C === 0
              ? (m = s.lastIndex = t.length + 1)
              : ((m = s.lastIndex = C), (U = "/"));
          }
        }
        if (U || x || r.isVoidElement(K))
          for (;;)
            if (
              (w != null && (K === "a" || K === "A") && (w = void 0),
              ks(p.rawTagName, K))
            ) {
              ((p.range[1] = h(-1, Math.max(m, lt))[1]), f.pop(), (p = Ht(f)));
              break;
            } else {
              const X = p.tagName;
              if (Ss[X] && Ss[X][K]) {
                (f.pop(), (p = Ht(f)));
                continue;
              }
              const J = p.rawTagName ? p.rawTagName.toLowerCase() : "";
              if (Is[J]) {
                const at = K.toLowerCase();
                if (f.length > 1) {
                  const bt = f[f.length - 2];
                  if (
                    bt &&
                    bt.rawTagName &&
                    bt.rawTagName.toLowerCase() === at &&
                    !Is[J][at]
                  ) {
                    ((p.range[1] = h(-1, Math.max(m, lt))[1]),
                      f.pop(),
                      (p = Ht(f)));
                    continue;
                  }
                }
              }
              if (e.closeAllByClosing === !0) {
                let at;
                for (
                  at = f.length - 2;
                  at >= 0 && !ks(f[at].rawTagName, K);
                  at--
                );
                if (at >= 0) {
                  for (; f.length > at; )
                    ((p.range[1] = h(-1, Math.max(m, lt))[1]),
                      f.pop(),
                      (p = Ht(f)));
                  continue;
                }
              }
              break;
            }
      }
    }
    return f;
  }
  function me(t, e = {}) {
    const n = vs(t, e),
      [i] = n;
    for (; n.length > 1; ) {
      const r = n.pop(),
        a = Ht(n);
      (r &&
        uh.has(
          e.lowerCaseTagName ? r.rawTagName : r.rawTagName.toLowerCase(),
        )) ||
        (r.parentNode &&
          r.parentNode.parentNode &&
          (r.parentNode === a && r.tagName === a.tagName
            ? e.parseNoneClosedTags !== !0 &&
              (a.removeChild(r), Ds(r, a.parentNode), n.pop())
            : e.parseNoneClosedTags !== !0 && (a.removeChild(r), Ds(r, a))));
    }
    return i;
  }
  function Mi(t, e, n) {
    const i = n.blockTextElements && Object.keys(n.blockTextElements);
    if (!Oi(t) || (i && !i.some((a) => a.toLowerCase() === t.localName)))
      return me(e, n);
    const r = new Pe(null, {});
    return (e && r.append(e), r);
  }
  function Ds(t, e) {
    const n = t.childNodes;
    t.childNodes = [];
    for (const i of n) ((i.parentNode = null), e.appendChild(i));
  }
  function Sn(t) {
    return t.map((e) => (typeof e == "string" ? new $t(e) : (e.remove(), e)));
  }
  function Ft(t, e) {
    return t.map((n) => ((n.parentNode = e), n));
  }
  function hh(t, e = {}) {
    return vs(t, e).length === 1;
  }
  function ct(t, e = {}) {
    return me(t, e);
  }
  ((ct.parse = me),
    (ct.HTMLElement = Pe),
    (ct.CommentNode = la),
    (ct.valid = hh),
    (ct.Node = he),
    (ct.TextNode = $t),
    (ct.NodeType = ca));
  const rt = {
      [A.Epic]: "epicLoggedIn",
      [A.Steam]: "steamLoggedIn",
      [A.Fab]: "fabLoggedIn",
      [A.GOG]: "gogLoggedIn",
      [A.IndieGala]: "indieGalaLoggedIn",
      [A.PrimeGaming]: "primeGamingLoggedIn",
    },
    Wi = "primeGamingHasPrime";
  async function In(t) {
    await D(Wi, t);
  }
  function fh(t) {
    const e = t.querySelector("#global_actions");
    return e ? !!e.querySelector("#account_pulldown") : null;
  }
  function gh(t) {
    const e = t.querySelector(".header-top-user");
    return e
      ? !e.querySelector(".header-top-notlogged")
      : t.querySelector("#main-menu-user > .logged")
        ? !0
        : null;
  }
  const Gs = "epicSignInRecheckAt",
    mh = 720 * 6e4;
  function ph(t, e) {
    const n = typeof t == "string" ? Date.parse(t) : NaN;
    return Number.isNaN(n) || n > e.getTime() ? !0 : e.getTime() - n >= mh;
  }
  async function dt(t, e) {
    e !== null && (await D(rt[t], e));
  }
  const wh = "loginLinkOpened",
    yh = 10 * 6e4;
  function bh(t, e) {
    if (!t || typeof t != "object") return null;
    const { platform: n, at: i } = t;
    if (typeof i != "string" || !Object.values(A).includes(n)) return null;
    const r = e.getTime() - Date.parse(i);
    return r >= 0 && r <= yh ? n : null;
  }
  const $s = "steamClaimAttempts",
    Ui = "steamRefusedAt",
    Fs = 1380 * 6e4;
  function Ch(t, e) {
    const n = typeof t == "string" ? Date.parse(t) : NaN,
      i = e.getTime() - n;
    return i >= 0 && i < Fs ? new Date(n + Fs) : null;
  }
  const Ts =
    "https://store.steampowered.com/search/?sort_by=Price_ASC&maxprice=free&category1=998&specials=1&ndl=1";
  function Eh(t) {
    return fh(ct(t));
  }
  function Sh(t) {
    return ct(t).querySelector("div#search_result_container") !== null;
  }
  function Ih(t) {
    const e = new URL(t);
    return `${e.origin}${e.pathname}`;
  }
  function Bs(t) {
    if (!t) return null;
    try {
      const e = JSON.parse(t);
      return Array.isArray(e) ? e.filter((n) => Number.isInteger(n)) : null;
    } catch {
      return null;
    }
  }
  function kh(t) {
    const e = Bs(t.getAttribute("data-ds-tagids"));
    if (e === null) return {};
    const n = t.getAttribute("data-ds-descids"),
      i = n == null ? [] : Bs(n);
    return i === null ? { tagIds: e } : { tagIds: e, contentDescriptorIds: i };
  }
  function vh(t) {
    return (Dh(t) ?? 0) > 0;
  }
  function Dh(t) {
    const e =
      t.querySelector("[data-price-final]")?.getAttribute("data-price-final") ??
      "";
    return /^\d+$/.test(e) ? Number(e) : null;
  }
  function Gh(t) {
    const e = ct(t),
      n = (s) =>
        s ? new URL(s, "https://store.steampowered.com").toString() : "",
      i = e.querySelector("div#search_result_container"),
      r = i ? i.querySelectorAll("a.search_result_row") : [];
    if (r.length === 0) return null;
    const a = [];
    for (const s of r) {
      const o = s.getAttribute("href") ?? "",
        c = s.querySelector("span.title")?.text?.trim() ?? "",
        l = s.querySelector("img"),
        u =
          l?.getAttribute("src")?.trim() ||
          l?.getAttribute("data-src")?.trim() ||
          l?.getAttribute("data-lazy")?.trim() ||
          "",
        d = Ih(n(o));
      c &&
        li(A.Steam, d) &&
        !vh(s) &&
        a.push({
          link: d,
          img: u ? n(u) : "",
          title: c,
          platform: A.Steam,
          traits: kh(s),
        });
    }
    return a;
  }
  const $h = ["sent", "signed-out", "no-form", "failed"];
  async function Fh(t) {
    const e = document.querySelector(`form[name="add_to_cart_${t}"]`),
      n = e?.getAttribute("action");
    if (!e || !n) return "no-form";
    let i;
    try {
      i = new URL(n, document.baseURI);
    } catch {
      return "no-form";
    }
    if (
      i.origin !== "https://store.steampowered.com" ||
      !i.pathname.startsWith("/freelicense/")
    )
      return "no-form";
    const r = new URLSearchParams();
    for (const [a, s] of new FormData(e))
      typeof s == "string" && r.append(a, s);
    try {
      const a = await fetch(i.href, {
        method: "POST",
        body: r,
        credentials: "same-origin",
        signal: AbortSignal.timeout(3e4),
      });
      return a.redirected && new URL(a.url).pathname.startsWith("/login")
        ? "signed-out"
        : a.ok
          ? "sent"
          : "failed";
    } catch {
      return "failed";
    }
  }
  function Th(t) {
    return $h.find((e) => e === t) ?? "failed";
  }
  const Bh = "https://store.steampowered.com",
    Rh = /^\/agecheck\/(app|sub|bundle)\/(\d+)/;
  function Nh(t) {
    const e = Oh(t);
    return e !== null && Rh.test(e.pathname);
  }
  function Oh(t) {
    try {
      const e = new URL(t ?? "");
      return e.origin === Bh ? e : null;
    } catch {
      return null;
    }
  }
  const Lh = ["sent", "no-form", "failed"];
  function Ph() {
    const t = document.querySelector("#view_product_page_btn");
    if (!t) return "no-form";
    const e = (n, i) => {
      const r = document.getElementById(n);
      if (!(r instanceof HTMLSelectElement)) return;
      const a = i([...r.options]);
      a &&
        ((r.value = a.value),
        r.dispatchEvent(new Event("change", { bubbles: !0 })));
    };
    return (
      e("ageDay", (n) => n.find((i) => i.value === "1") ?? n[0]),
      e("ageMonth", (n) => n[0]),
      e(
        "ageYear",
        (n) =>
          n.find((i) => i.value === "1990") ??
          [...n].sort((i, r) => Number(i.value) - Number(r.value))[0],
      ),
      t.click(),
      "sent"
    );
  }
  function _h(t) {
    return Lh.find((e) => e === t) ?? "failed";
  }
  const Rs = "https://www.gog.com/",
    Kh = "gogGames",
    Mh = "https://www.gog.com/giveaway/status",
    Wh = "/icon/128.png",
    Uh = "https://www.gog.com/en/",
    xh =
      /<script id="gogcom-store-state" type="application\/json">([\s\S]*?)<\/script>/,
    Hh = "GIVEAWAY_SECTION";
  function zt(t) {
    return !t || typeof t != "object" || Array.isArray(t) ? null : t;
  }
  function kn(t, e) {
    for (const n of e) {
      const i = t[n];
      if (typeof i == "string" && i.trim()) return i.trim();
    }
    return "";
  }
  function Qh(t) {
    return t
      .split(/[_-]+/)
      .filter(Boolean)
      .map((e) => e.charAt(0).toUpperCase() + e.slice(1))
      .join(" ");
  }
  function Ns(t) {
    return zt(zt(t)?.body);
  }
  function Os(t) {
    return t.split("?")[0];
  }
  function Yh(t) {
    for (const [e, n] of Object.entries(t)) {
      if (!/\/v1\/pages\/[^/]+$/.test(Os(e))) continue;
      const i = Ns(n)?.sections;
      if (Array.isArray(i)) return i.map(zt).filter((r) => r !== null);
    }
    return null;
  }
  function Jh(t, e) {
    const n = Object.keys(t).find((i) => Os(i).endsWith(`/sections/${e}`));
    return n ? zt(Ns(t[n])?.properties) : null;
  }
  function Zh(t) {
    const e = Date.parse(t);
    return Number.isNaN(e) ? void 0 : new Date(e).toISOString();
  }
  function jh(t, e = new Date()) {
    const n = xh.exec(t);
    if (!n) throw new st("GOG's homepage has no store state");
    const i = zt(JSON.parse(n[1])),
      r = i ? Yh(i) : null;
    if (!i || !r) throw new st("GOG's homepage lists no page sections");
    const a = r.find((d) => d.sectionType === Hh)?.sectionId;
    if (typeof a != "string") return null;
    const s = Jh(i, a);
    if (!s)
      throw new st("GOG's homepage lists a giveaway section without its data");
    const o = zt(s.product);
    if (!o) return null;
    const c = Zh(kn(s, ["endDate"]));
    if (c && Date.parse(c) <= e.getTime()) return null;
    const l = kn(o, ["slug"]),
      u = kn(o, ["title"]) || Qh(l);
    return u
      ? {
          title: u,
          platform: A.GOG,
          link: l ? `https://www.gog.com/en/game/${l}` : Rs,
          img: kn(o, ["coverHorizontal", "image"]) || Wh,
          ...(c ? { endDate: c } : {}),
        }
      : null;
  }
  function Vh(t) {
    const e = t.trim();
    return e ? JSON.parse(e) : {};
  }
  const qh = {
    credentials: "include",
    headers: { Accept: "application/json" },
  };
  async function Ls(t = fetch) {
    const e = nt(await t(Uh, { credentials: "include" }), "GOG's homepage"),
      n = jh(await e.text()),
      i = await t(Mh, qh);
    if (i.status === 401 || i.status === 403)
      return { unauthorized: !0, game: n, isClaimed: !1 };
    if (i.status === 404) return { unauthorized: !1, game: n, isClaimed: !1 };
    nt(i, "GOG's giveaway status");
    const r = zt(Vh(await i.text()))?.isClaimed === !0;
    return {
      unauthorized: !1,
      game: n ? { ...n, claimed: r } : null,
      isClaimed: r,
    };
  }
  function Xh(t, e) {
    return !t || t.claimed !== void 0 || !Array.isArray(e)
      ? t
      : e.some(
            (i) =>
              i?.link === t.link && i.title === t.title && i.claimed === !0,
          )
        ? { ...t, claimed: !0 }
        : t;
  }
  async function zh(t) {
    return (
      (
        await P(Kh, (n) => {
          const i = Xh(t, n);
          return i ? [i] : [];
        })
      )?.[0] ?? null
    );
  }
  const tf = "epicSignOuts",
    ef = 336 * 60 * 6e4;
  function nf(t, e) {
    if (!Array.isArray(t)) return [];
    const n = e.getTime() - ef;
    return t
      .map((i) => (typeof i == "string" ? Date.parse(i) : NaN))
      .filter((i) => !Number.isNaN(i) && i > n && i <= e.getTime());
  }
  function rf(t, e) {
    return [
      ...nf(t, e).map((i) => new Date(i).toISOString()),
      e.toISOString(),
    ].slice(-10);
  }
  const Ps = [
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
  function af(t) {
    return Ps.find((e) => e.id === t);
  }
  function sf(t, e) {
    if (typeof e != "string") return !1;
    const n = af(t);
    if (!n) return !1;
    try {
      const i = new URL(e);
      return (
        i.protocol === "https:" &&
        n.hosts.some(
          (r) =>
            i.hostname === r ||
            (n.allowSubdomains === !0 && i.hostname.endsWith(`.${r}`)),
        )
      );
    } catch {
      return !1;
    }
  }
  function pe(t, e) {
    const n = new Set();
    return e.filter((i) =>
      i.providerId !== t || !sf(t, i.sourceUrl) || n.has(i.id)
        ? !1
        : (n.add(i.id),
          i.kind === "free-to-keep" ||
            i.kind === "free-to-play" ||
            i.kind === "unknown"),
    );
  }
  const _s = "https://itch.io/games/free",
    Ks = "https://itch.io/game-assets/free";
  function of(t, e = new Date(), n = 100) {
    const i = ct(t),
      r = e.toISOString(),
      a = [],
      s = new Set();
    for (const o of i.querySelectorAll("a.game_link, a[href]")) {
      const c = o.getAttribute("href");
      if (!c) continue;
      let l;
      try {
        l = new URL(c, _s);
      } catch {
        continue;
      }
      if (l.hostname !== "itch.io" && !l.hostname.endsWith(".itch.io"))
        continue;
      const u =
        o.getAttribute("title") ??
        o.getAttribute("data-title") ??
        o.querySelector(".title")?.text.trim() ??
        o.text.trim();
      if (!u || u.length > 300) continue;
      const d = `${l.hostname}${l.pathname}`.replace(/\/$/, "");
      if (s.has(d)) continue;
      s.add(d);
      const h =
        o.querySelector("img")?.getAttribute("src") ??
        o.querySelector("img")?.getAttribute("data-src");
      if (
        (a.push({
          id: d,
          providerId: "itch.io",
          title: u,
          sourceUrl: l.toString(),
          imageUrl: h ? new URL(h, l).toString() : void 0,
          kind: "unknown",
          description: o.querySelector(".description")?.text.trim() || void 0,
          discoveredAt: r,
        }),
        a.length >= n)
      )
        break;
    }
    return pe("itch.io", a);
  }
  async function cf(t = new Date()) {
    const e = await Zt(_s, { cache: "no-store" }, void 0, void 0);
    nt(e, "itch.io");
    const n = await e.text();
    return {
      providerId: "itch.io",
      checkedAt: t.toISOString(),
      items: of(n, t),
    };
  }
  async function lf(t = new Date()) {
    const e = await Zt(Ks, { cache: "no-store" }, void 0, void 0);
    nt(e, "itch.io assets");
    const n = await e.text();
    return {
      providerId: "itch.io-assets",
      checkedAt: t.toISOString(),
      items: uf(n, t),
    };
  }
  function uf(t, e = new Date(), n = 100) {
    const i = ct(t),
      r = [],
      a = new Set();
    for (const s of i.querySelectorAll("a.game_link, a[href]")) {
      const o = s.getAttribute("href");
      if (!o) continue;
      let c;
      try {
        c = new URL(o, Ks);
      } catch {
        continue;
      }
      if (c.hostname !== "itch.io" && !c.hostname.endsWith(".itch.io"))
        continue;
      const l =
        s.getAttribute("title") ??
        s.getAttribute("data-title") ??
        s.querySelector(".title")?.text.trim() ??
        s.text.trim();
      if (!l || l.length > 300) continue;
      const u = `${c.hostname}${c.pathname}`.replace(/\/$/, "");
      if (a.has(u)) continue;
      a.add(u);
      const d =
        s.querySelector("img")?.getAttribute("src") ??
        s.querySelector("img")?.getAttribute("data-src");
      if (
        (r.push({
          id: u,
          providerId: "itch.io-assets",
          title: l,
          sourceUrl: c.toString(),
          imageUrl: d ? new URL(d, c).toString() : void 0,
          kind: "unknown",
          discoveredAt: e.toISOString(),
        }),
        r.length >= n)
      )
        break;
    }
    return pe("itch.io-assets", r);
  }
  const Af = "https://www.gamerpower.com/api/giveaways";
  function df(t, e = new Date(), n = 100) {
    if (!Array.isArray(t)) return [];
    const i = e.toISOString(),
      r = [],
      a = new Set();
    for (const s of t) {
      if (typeof s != "object" || s === null || Array.isArray(s)) continue;
      const o = s;
      if (o.status !== "Active") continue;
      const c = typeof o.title == "string" ? o.title.trim() : "";
      if (!c || c.length > 300) continue;
      const l = typeof o.end_date == "string" ? o.end_date : void 0,
        u = l ? Date.parse(l) : NaN;
      if (Number.isFinite(u) && u <= e.getTime()) continue;
      const d =
        typeof o.gamerpower_url == "string"
          ? o.gamerpower_url
          : typeof o.open_giveaway_url == "string"
            ? o.open_giveaway_url
            : typeof o.open_giveaway == "string"
              ? o.open_giveaway
              : "";
      let h;
      try {
        h = new URL(d);
      } catch {
        continue;
      }
      if (
        h.protocol !== "https:" ||
        (h.hostname !== "gamerpower.com" && h.hostname !== "www.gamerpower.com")
      )
        continue;
      const y = o.id !== void 0 ? String(o.id) : h.toString();
      if (a.has(y)) continue;
      a.add(y);
      const p =
        typeof o.image == "string"
          ? o.image
          : typeof o.thumbnail == "string"
            ? o.thumbnail
            : void 0;
      if (
        (r.push({
          id: y,
          providerId: "gamerpower",
          title: c,
          sourceUrl: h.toString(),
          imageUrl: p,
          kind: "unknown",
          description:
            typeof o.description == "string" ? o.description : void 0,
          platforms:
            typeof o.platforms == "string"
              ? o.platforms
                  .split(",")
                  .map((f) => f.trim())
                  .filter(Boolean)
              : void 0,
          deadline: l,
          discoveredAt: i,
        }),
        r.length >= n)
      )
        break;
    }
    return pe("gamerpower", r);
  }
  async function hf(t = new Date()) {
    const e = await Zt(Af, { cache: "no-store" }, void 0, void 0);
    nt(e, "GamerPower");
    const n = await e.json();
    return {
      providerId: "gamerpower",
      checkedAt: t.toISOString(),
      items: df(n, t),
    };
  }
  const ff = "https://www.indiegamebundles.com/feed/";
  function xi(t) {
    return t
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#039;|&apos;/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }
  function we(t, e) {
    const n = t.match(
      new RegExp(`<${e}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${e}>`, "i"),
    );
    return n ? xi(n[1]) : "";
  }
  function gf(t, e = new Date(), n = 100) {
    const i = [],
      r = new Set();
    for (const a of t.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)) {
      const s = a[1],
        o = we(s, "title"),
        c = we(s, "link") || we(s, "guid");
      if (!o || !c) continue;
      let l;
      try {
        l = new URL(c);
      } catch {
        continue;
      }
      if (
        l.protocol !== "https:" ||
        (l.hostname !== "indiegamebundles.com" &&
          !l.hostname.endsWith(".indiegamebundles.com")) ||
        ![...s.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi)]
          .map((f) => xi(f[1]).toLowerCase())
          .some(
            (f) =>
              f.includes("free game") ||
              f.includes("free for a limited time") ||
              f.includes("giveaway"),
          )
      )
        continue;
      const h = we(s, "guid") || l.toString();
      if (r.has(h)) continue;
      r.add(h);
      const y = xi(we(s, "description")),
        p = we(s, "pubDate");
      if (
        (i.push({
          id: h,
          providerId: "indie-game-bundles",
          title: o,
          sourceUrl: l.toString(),
          kind: "unknown",
          description: y || void 0,
          discoveredAt: e.toISOString(),
          publishedAt: p || void 0,
        }),
        i.length >= n)
      )
        break;
    }
    return pe("indie-game-bundles", i);
  }
  async function mf(t = new Date()) {
    const e = await Zt(ff, { cache: "no-store" }, void 0, void 0);
    nt(e, "Indie Game Bundles");
    const n = await e.text();
    return {
      providerId: "indie-game-bundles",
      checkedAt: t.toISOString(),
      items: gf(n, t),
    };
  }
  const Ms = "https://kenney.nl/feed";
  function Ws(t) {
    return t
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#039;|&apos;/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }
  function _e(t, e) {
    const n = t.match(
      new RegExp(`<${e}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${e}>`, "i"),
    );
    return n ? Ws(n[1]) : "";
  }
  function pf(t, e = new Date(), n = 100) {
    const i = [],
      r = new Set();
    for (const a of t.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)) {
      const s = a[1],
        o = _e(s, "title"),
        c = _e(s, "link");
      if (!o || !c) continue;
      let l;
      try {
        l = new URL(c);
      } catch {
        continue;
      }
      if (
        l.protocol !== "https:" ||
        !["kenney.nl", "www.kenney.nl"].includes(l.hostname) ||
        !l.pathname.startsWith("/assets/")
      )
        continue;
      const u = _e(s, "guid") || l.pathname;
      if (r.has(u)) continue;
      r.add(u);
      const d = s.match(/<enclosure\b[^>]*\burl=["']([^"']+)["']/i)?.[1],
        h = _e(s, "description"),
        y = [...s.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi)]
          .map((p) => Ws(p[1]))
          .filter(Boolean);
      if (
        (i.push({
          id: u,
          providerId: "kenney-assets",
          title: o,
          sourceUrl: l.toString(),
          imageUrl: d ? new URL(d, Ms).toString() : void 0,
          kind: "unknown",
          description: h || void 0,
          tags: y.length ? y : void 0,
          discoveredAt: e.toISOString(),
          publishedAt: _e(s, "pubDate") || void 0,
        }),
        i.length >= n)
      )
        break;
    }
    return pe("kenney-assets", i);
  }
  async function wf(t = new Date()) {
    const e = await Zt(Ms, { cache: "no-store" }, void 0, void 0);
    nt(e, "Kenney");
    const n = await e.text();
    return {
      providerId: "kenney-assets",
      checkedAt: t.toISOString(),
      items: pf(n, t),
    };
  }
  const yf = "https://api.polyhaven.com/assets?type=hdris",
    bf = "https://polyhaven.com/license";
  function Us(t) {
    return typeof t == "object" && t !== null && !Array.isArray(t);
  }
  function Cf(t) {
    return Us(t);
  }
  function Ef(t, e = new Date(), n = 100) {
    if (!Us(t)) return [];
    const i = [];
    for (const [r, a] of Object.entries(t)) {
      if (!Cf(a)) continue;
      const s = a;
      if (!/^[a-z0-9_-]+$/.test(r)) continue;
      const o = typeof s.name == "string" ? s.name.trim() : "";
      if (!o || o.length > 300) continue;
      const c =
          typeof s.thumbnail_url == "string" &&
          /^https:\/\/cdn\.polyhaven\.com\//.test(s.thumbnail_url)
            ? s.thumbnail_url
            : void 0,
        l =
          typeof s.date_published == "number" &&
          Number.isFinite(s.date_published)
            ? s.date_published * 1e3
            : NaN,
        u =
          Number.isFinite(l) && Math.abs(l) <= 864e13
            ? new Date(l).toISOString()
            : void 0;
      if (
        (i.push({
          id: r,
          providerId: "poly-haven",
          title: o,
          sourceUrl: `https://polyhaven.com/a/${r}`,
          imageUrl: c,
          kind: "unknown",
          description:
            typeof s.description == "string" ? s.description : void 0,
          licenseName: "CC0",
          licenseUrl: bf,
          tags: Array.isArray(s.tags)
            ? s.tags.filter((d) => typeof d == "string")
            : void 0,
          assetCategory: typeof s.category == "string" ? s.category : "HDRI",
          publishedAt: u,
          discoveredAt: e.toISOString(),
        }),
        i.length >= n)
      )
        break;
    }
    return pe("poly-haven", i);
  }
  async function Sf(t = new Date()) {
    const e = await Zt(yf, { cache: "no-store" }, void 0, void 0);
    nt(e, "Poly Haven");
    const n = await e.json();
    return {
      providerId: "poly-haven",
      checkedAt: t.toISOString(),
      items: Ef(n, t),
    };
  }
  async function If({
    registry: t,
    requestedIds: e,
    enabled: n,
    cached: i,
    granted: r,
    now: a = new Date(),
    fetchers: s,
    save: o,
    reportFailure: c,
  }) {
    const l = t.filter(
      (u) => e.includes(u.id) && u.capability === "discover" && !!s[u.id],
    );
    await Promise.all(
      l.map(async (u) => {
        if (!(await n(u.enabledStorageKey)) || !z(u.accessToggle, r)) return;
        const d = await i(u.cacheStorageKey),
          h = d ? Date.parse(d.checkedAt) : NaN,
          y = a.getTime() - h;
        if (!(d?.providerId === u.id && y >= 0 && y < u.cacheTtlMs))
          try {
            const p = await s[u.id]();
            if (p.providerId !== u.id)
              throw new Error(
                `Provider ${u.id} returned cache for ${p.providerId}`,
              );
            await o(u.cacheStorageKey, p);
          } catch (p) {
            await c(u.id, p);
          }
      }),
    );
  }
  const Hi = "https://freebies.indiegala.com/",
    kf = /\/imgs\/devs\/freebies\/products\/([0-9a-f-]{36})\//i;
  function vf(t) {
    const e = kf.exec(t);
    return e ? e[1] : null;
  }
  function Df(t) {
    try {
      return new URL(t).pathname.replace(/^\/+|\/+$/g, "");
    } catch {
      return "";
    }
  }
  function Gf(t) {
    const n = ct(t).querySelectorAll(".products-col-inner"),
      i = [];
    for (const r of n) {
      const a = r.querySelector("a.fit-click")?.getAttribute("href") ?? "",
        s = Df(a),
        o = r.querySelector(".product-title")?.text?.trim() ?? "",
        c = r.querySelector("img")?.getAttribute("data-img-src") ?? "",
        l = c ? vf(c) : null;
      !s ||
        !o ||
        !l ||
        !li(A.IndieGala, a) ||
        i.push({
          productId: l,
          slug: s,
          game: { title: o, platform: A.IndieGala, link: a, img: c },
        });
    }
    return i;
  }
  const $f = [
    "claimed",
    "already-claimed",
    "signed-out",
    "unauthorized",
    "failed",
    "unreadable",
  ];
  function Ff(t) {
    return $f.find((e) => e === t) ?? null;
  }
  const vn = "indieGalaClaimed",
    Qi = "indieGalaClaimAttempts";
  function ye(t) {
    try {
      const e = new URL(t ?? "");
      if (e.origin !== new URL(Hi).origin) return null;
      const n = e.pathname.replace(/^\/+|\/+$/g, "");
      return n && !n.includes("/") ? n : null;
    } catch {
      return null;
    }
  }
  function xs(t, e) {
    if (e.length === 0) return t;
    const n = new Set(e);
    return t.map((i) => {
      const r = ye(i.link);
      return r !== null && n.has(r) ? { ...i, claimed: !0 } : i;
    });
  }
  async function Hs(t = fetch) {
    const e = "IndieGala's freebies page",
      n = await t(Hi, { credentials: "include" });
    if (n.status === 404) throw new mt(`${e} answered 404`);
    const r = await nt(n, e).text();
    return { freebies: Gf(r), loginState: gh(ct(r)) };
  }
  const Tf = "https://www.indiegala.com/",
    Qt = 1e3,
    Bf = [Qt, 3e3],
    Rf = [2e3, 5e3, 1e4];
  function Qs(t) {
    let e = t;
    if (
      (!Array.isArray(e) && t && typeof t == "object" && (e = t.results),
      !Array.isArray(e))
    )
      return null;
    const n = new Map();
    for (const i of e)
      i &&
        typeof i == "object" &&
        typeof i.uid == "string" &&
        n.set(i.uid.toLowerCase(), i.acquired === !0);
    return n;
  }
  function te(t) {
    return t.challenged ? "action" : t.status === 401 ? "signed-out" : null;
  }
  async function Nf(t, e, n, i, r) {
    if (t.length === 0) return { signedIn: null, results: [] };
    const a = (E, I = {}) => t.map((N) => ({ ...N, outcome: E, ...I })),
      s = await n({ kind: "states", uids: t.map((E) => E.uid) }),
      o = te(s);
    if (o) return { signedIn: o === "signed-out" ? !1 : null, results: a(o) };
    const c = s.status === 200 ? Qs(s.body) : null;
    if (!c)
      return {
        signedIn: null,
        results: a("failed", { step: "states", status: s.status }),
      };
    const l = t.filter((E) => !c.get(E.uid.toLowerCase())),
      u = l.length > 0 ? await Of(n, i) : null;
    if (u === "action" || u === "signed-out") {
      const E = t.map((I) => ({ ...I, outcome: l.includes(I) ? u : "owned" }));
      return { signedIn: u === "signed-out" ? !1 : null, results: E };
    }
    let d = null,
      h = !1;
    const y = () =>
        u !== "needed"
          ? Promise.resolve({ hold: null })
          : ((d ??= Lf(n, i).then((E) => ((h = E.hold === null), E))), d),
      p = [];
    let f = null,
      m = !1;
    const w = (E, I) =>
      m
        ? Promise.resolve({
            kind: "unfinished",
            note: "after an unsolved captcha",
          })
        : r(E, I).then((N) => ((m = N.kind === "captcha"), N));
    for (const E of t) {
      if (c.get(E.uid.toLowerCase())) {
        p.push({ ...E, outcome: "owned" });
        continue;
      }
      if (f) {
        p.push({ ...E, outcome: f });
        continue;
      }
      const I = await _f(E, e, {
        request: n,
        pause: i,
        beforeAdd: y,
        checkout: w,
      });
      ((I.outcome === "signed-out" ||
        I.outcome === "action" ||
        I.outcome === "terms") &&
        (f = I.outcome),
        p.push(I));
    }
    const b = !p.some((E) => E.outcome === "signed-out");
    return h
      ? { signedIn: b, results: p, acceptedAgreement: h }
      : { signedIn: b, results: p };
  }
  function Ys(t) {
    if (t.status !== 200 || !t.body || typeof t.body != "object") return null;
    const e = t.body.hasAcceptedBuyerTos;
    return typeof e != "string"
      ? null
      : e === "accepted"
        ? "accepted"
        : "needed";
  }
  async function Of(t, e) {
    await e(Qt);
    const n = await t({ kind: "account" });
    return te(n) ?? Ys(n);
  }
  async function Lf(t, e) {
    await e(Qt);
    const n = await t({ kind: "agreement" }),
      i = te(n);
    if (i) return { hold: i };
    const r = n.status === 200 ? Pf(n.body) : null;
    if (r === null)
      return { hold: "terms", step: "agreement", status: n.status };
    await e(Qt);
    const a = await t({ kind: "acceptAgreement", version: r }),
      s = te(a);
    if (s) return { hold: s };
    const o = a.status >= 200 && a.status <= 299;
    await e(Qt);
    const c = await t({ kind: "account" }),
      l = te(c);
    if (l) return { hold: l };
    const u = Ys(c);
    return u === "accepted" || (u === null && o)
      ? { hold: null }
      : o
        ? { hold: "terms", step: "account", status: c.status }
        : { hold: "terms", step: "accept", status: a.status };
  }
  function Pf(t) {
    if (!t || typeof t != "object") return null;
    const e = t.version,
      n = typeof e == "number" && Number.isInteger(e) && e >= 0 ? String(e) : e;
    return typeof n == "string" && /^[0-9A-Za-z._-]{1,40}$/.test(n) ? n : null;
  }
  async function _f(t, e, n) {
    const { request: i, pause: r, beforeAdd: a } = n,
      s = (h, y) => {
        const p = te(y);
        return p
          ? { ...t, outcome: p }
          : { ...t, outcome: "failed", step: h, status: y.status };
      };
    await r(Qt);
    const o = await i({ kind: "listing", uid: t.uid });
    if (o.status !== 200) return s("listing", o);
    if (!$l(o.body, t.uid))
      return { ...t, outcome: "failed", step: "listing", status: o.status };
    const c = Gl(o.body, e);
    if (!c) return { ...t, outcome: "not-free" };
    const l = await a();
    if (l.hold)
      return { ...t, outcome: l.hold, step: l.step, status: l.status };
    if (!c.isListedFree) return Kf(t, c, n);
    await r(Qt);
    const u = await i({ kind: "add", uid: t.uid, offerId: c.offerId });
    return u.status < 200 || u.status > 299
      ? s("add", u)
      : ((await Js(t, Bf, n)) ?? {
          ...t,
          outcome: "failed",
          step: "confirm",
          status: 200,
        });
  }
  async function Kf(t, e, n) {
    const i = await n.checkout(t, e);
    if (i.kind === "action" || i.kind === "signed-out")
      return { ...t, outcome: i.kind };
    const r = (s) => ({ ...t, outcome: s, step: "checkout", note: i.note });
    if (i.kind === "notFree") return r("not-free");
    if (i.kind === "captured") return r("unfinished");
    const a = await Js(t, i.kind === "ordered" ? Rf : [Qt], n);
    return a
      ? a.outcome === "claimed"
        ? a
        : { ...a, note: i.note }
      : i.kind === "changed"
        ? r("changed")
        : i.kind === "ordered"
          ? { ...t, outcome: "unfinished", step: "confirm", note: i.note }
          : r("unfinished");
  }
  async function Js(t, e, n) {
    for (const i of e) {
      await n.pause(i);
      const r = await n.request({ kind: "states", uids: [t.uid] });
      if (r.status !== 200) {
        const a = te(r);
        return a
          ? { ...t, outcome: a }
          : { ...t, outcome: "failed", step: "confirm", status: r.status };
      }
      if (Qs(r.body)?.get(t.uid.toLowerCase()))
        return { ...t, outcome: "claimed" };
    }
    return null;
  }
  function Mf(t) {
    return t.some((e) => e.outcome === "terms")
      ? "terms"
      : t.some((e) => e.outcome === "claimed" || e.outcome === "owned")
        ? "ok"
        : t.some((e) => e.outcome === "action")
          ? "action"
          : Zs(t)
            ? "changed"
            : Yi(t, "not-free")
              ? "notFree"
              : Yi(t, "unfinished")
                ? "unfinished"
                : null;
  }
  function Zs(t) {
    const e = (n) => n > 0 && n !== 407 && n !== 429 && n < 500;
    return t.find(
      (n) =>
        n.outcome === "changed" || (n.outcome === "failed" && e(n.status ?? 0)),
    );
  }
  function Yi(t, e) {
    return t.find(
      (n) => n.outcome === e && (e === "unfinished" || n.step === "checkout"),
    );
  }
  async function Wf(t) {
    const e = { status: 0, body: null, challenged: !1 };
    if (location.origin !== "https://www.fab.com") return e;
    const n = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
      i = /^[0-9a-f]{32}$/i,
      r = /^[0-9A-Za-z._-]{1,40}$/;
    let a,
      s = { cache: "no-store" };
    if (t.kind === "blade") a = "/i/blades/free_content_blade";
    else if (t.kind === "account") a = "/i/users/me";
    else if (t.kind === "agreement") a = "/i/eula/fab_eula";
    else if (t.kind === "acceptAgreement") {
      if (!r.test(t.version)) return e;
      ((a = "/i/eula/fab_eula/accept"),
        (s = {
          method: "POST",
          body: new URLSearchParams({ version: t.version }),
          redirect: "manual",
        }));
    } else if (t.kind === "states") {
      if (t.uids.length === 0 || !t.uids.every((l) => n.test(l))) return e;
      a = `/i/users/me/listings-states?${t.uids.map((l) => `listing_ids=${l}`).join("&")}`;
    } else if (t.kind === "listing") {
      if (!n.test(t.uid)) return e;
      a = `/i/listings/${t.uid}`;
    } else if (t.kind === "add") {
      if (!n.test(t.uid) || !i.test(t.offerId)) return e;
      ((a = `/i/listings/${t.uid}/add-to-library`),
        (s = {
          method: "POST",
          body: new URLSearchParams({ offer_id: t.offerId }),
          redirect: "manual",
        }));
    } else return e;
    const o = /(?:^|;\s*)fab_csrftoken=([^;]*)/.exec(document.cookie)?.[1],
      c = { accept: "application/json", "x-requested-with": "XMLHttpRequest" };
    o && (c["x-csrftoken"] = o);
    try {
      const l = await fetch(a, {
        ...s,
        credentials: "same-origin",
        headers: c,
        signal: AbortSignal.timeout(3e4),
      });
      if (l.type === "opaqueredirect") return e;
      const u = l.headers.get("cf-mitigated") === "challenge";
      let d = null;
      if ((l.headers.get("content-type") ?? "").includes("json"))
        try {
          d = await l.json();
        } catch {
          d = null;
        }
      const h = !!d && typeof d == "object" && !Array.isArray(d);
      if (t.kind === "account") {
        const y = h ? d.hasAcceptedBuyerTos : void 0;
        d = typeof y == "string" ? { hasAcceptedBuyerTos: y } : null;
      } else if (t.kind === "agreement") {
        const y = h ? d.version : void 0;
        d =
          typeof y == "string" || typeof y == "number" ? { version: y } : null;
      } else t.kind === "acceptAgreement" && (d = null);
      return { status: l.status, body: d, challenged: u };
    } catch {
      return e;
    }
  }
  function js(t) {
    const e = { status: 0, body: null, challenged: !1 };
    if (!t || typeof t != "object") return e;
    const { status: n, body: i, challenged: r } = t;
    return typeof n != "number" || !Number.isInteger(n)
      ? e
      : { status: n, body: i ?? null, challenged: r === !0 };
  }
  const Uf = [
    "network",
    "changed",
    "captcha",
    "action",
    "unfinished",
    "notFree",
  ];
  function xf(t) {
    return Uf.find((e) => e === t);
  }
  const Hf = [
    "healthEpicGetButtonMissing",
    "healthEpicCheckoutUnfinished",
    "healthEpicCaptcha",
    "healthEpicGate",
    "healthEpicSecurityCheck",
    "healthEpicNotFree",
    "healthEpicOrderUnchecked",
    "healthFabSecurityCheck",
    "healthFabTerms",
    "healthPrimeLinkAccount",
  ];
  function Qf(t) {
    return Hf.find((e) => e === t);
  }
  const Ji = 400;
  function Vs(t) {
    return typeof t != "string"
      ? void 0
      : t.replace(/\s+/g, " ").trim().slice(0, Ji) || void 0;
  }
  const qs = {
    [A.Epic]: "epicHealth",
    [A.Steam]: "steamHealth",
    [A.Fab]: "fabHealth",
    [A.GOG]: "gogHealth",
    [A.IndieGala]: "indieGalaHealth",
    [A.PrimeGaming]: "primeGamingHealth",
  };
  function It(t, e = "check") {
    return e === "check" ? qs[t] : qs[t].replace(/Health$/, "ClaimHealth");
  }
  function Ke(t) {
    return t instanceof Cr
      ? null
      : t instanceof jn
        ? "action"
        : t instanceof mt || Yf(t)
          ? "network"
          : "changed";
  }
  function Xs(t, e) {
    const n = Ke(e);
    if (n === null || n === "action") {
      console.info(`${t}: ${e instanceof Error ? e.message : String(e)}`);
      return;
    }
    console.error(`${t} failed:`, e);
  }
  function Yf(t) {
    return t instanceof DOMException
      ? t.name === "TimeoutError" || t.name === "AbortError"
      : t instanceof TypeError && /network|fetch/i.test(t.message);
  }
  const Jf = 1200 * 60 * 1e3,
    Zf = 7200 * 1e3,
    jf = 4320 * 60 * 1e3,
    Vf = 7200 * 1e3;
  function ee(t) {
    const e = t?.lastError;
    if (!e) return null;
    const n = t?.lastOkAt;
    return n && n >= e.at ? null : e;
  }
  function Me(t) {
    const e = ee(t);
    return !e || Zi(e, t) || Xf(e, t?.lastOkAt ?? null) ? null : e;
  }
  function Zi(t, e) {
    const n = e?.dismissedAt;
    return !!n && !Number.isNaN(Date.parse(n)) && t.at <= n;
  }
  function We(t) {
    return t.problem === "network"
      ? "network"
      : t.problem !== "changed"
        ? null
        : t.detailKey === "healthEpicGetButtonMissing"
          ? "missingButton"
          : !t.detailKey && t.since
            ? "oddAnswer"
            : null;
  }
  function qf(t, e) {
    return e === "check" && t.problem === "changed" && !t.detailKey
      ? "oddAnswer"
      : We(t);
  }
  function Xf(t, e) {
    const n = We(t);
    if (n === null || (n !== "missingButton" && !e)) return !1;
    const i = Date.parse(t.at) - Date.parse(t.since ?? t.at);
    return n === "network"
      ? i < Jf
      : i >= 0 && i < (n === "oddAnswer" ? Vf : Zf);
  }
  function zf(t, e, n) {
    const i = ee(t);
    return i && We(i) === e
      ? (i.since ?? i.at)
      : e === "missingButton"
        ? tg(zs(t), n)
        : n;
  }
  function zs(t) {
    const e = t.lastError;
    return e && We(e) === "missingButton" ? e : (t.coveredError ?? null);
  }
  function tg(t, e) {
    if (!t || We(t) !== "missingButton") return e;
    const n = Date.parse(e) - Date.parse(t.at);
    return n >= 0 && n < jf ? (t.since ?? t.at) : e;
  }
  const to = { lastOkAt: null, lastError: null };
  async function eo(t, e) {
    return await P(t, (i) => e(i ?? to));
  }
  async function Ue(t, e = new Date(), n = "check", i) {
    await eo(It(t, n), (r) => {
      const a = ee(r)?.game;
      return i && a && a !== i ? r : { ...r, lastOkAt: e.toISOString() };
    });
  }
  async function be(t, e, n, i = new Date(), r = "check", a) {
    const s =
        typeof n == "string"
          ? { detail: n }
          : { detail: n.note ?? "", detailKey: n.key },
      o = i.toISOString(),
      c = qf({ problem: e, ...s }, r);
    return eo(It(t, r), (l) => {
      const u = {
          problem: e,
          ...s,
          at: o,
          ...(c && { since: zf(l, c, o) }),
          ...(a && { game: a }),
        },
        { dismissedAt: d, dismissedWhy: h, coveredError: y, ...p } = l;
      return { ...p, lastError: u };
    });
  }
  async function _t(t, e, n, i = new Date(), r) {
    let a = !1;
    return (
      await P(It(t, e), (s) => {
        const o = ee(s);
        return !s || !o || Zi(o, s) || (r && !r(o))
          ? s
          : ((a = !0), { ...s, dismissedAt: i.toISOString(), dismissedWhy: n });
      }),
      a
    );
  }
  function eg(t) {
    const e = t.dismissedAt;
    return !e || Number.isNaN(Date.parse(e))
      ? null
      : t.dismissedWhy === "storeOff"
        ? e
        : t.dismissedWhy === "dismissed"
          ? (t.lastError?.at ?? null)
          : null;
  }
  async function ng(t, e, n, i, r = new Date()) {
    let a = "unchanged";
    return (
      await P(It(t, e), (s) => {
        const o = s ?? to,
          c = eg(o);
        if (c !== null && c >= i.toISOString()) return ((a = "setAside"), s);
        const l = ee(o);
        if (l && !Zi(l, o)) return s;
        a = "recorded";
        const { dismissedAt: u, dismissedWhy: d, coveredError: h, ...y } = o,
          { problem: p, detailKey: f, note: m, game: w } = n,
          b = zs(o);
        return {
          ...y,
          lastError: {
            problem: p,
            detail: m ?? "",
            detailKey: f,
            at: r.toISOString(),
            ...(w && { game: w }),
          },
          ...(b && { coveredError: b }),
        };
      }),
      a
    );
  }
  const ig = "_myFabCheckoutInjected",
    rg = new Set([
      "ordered",
      "notFree",
      "changed",
      "unfinished",
      "captcha",
      "captured",
    ]);
  function ag(t) {
    if (!t || typeof t != "object") return null;
    const { kind: e, note: n } = t;
    return typeof e != "string" || !rg.has(e)
      ? null
      : { kind: e, note: nn(typeof n == "string" ? n : "", Ji) };
  }
  const no = "https://store.steampowered.com/account/registerkey";
  function ji(t) {
    return `${no}?key=${encodeURIComponent(t)}`;
  }
  function sg(t) {
    return `${ji(t)}&l=english`;
  }
  function og(t) {
    return t === "activated" || t === "owned";
  }
  const cg = {
    invalid: "pendingReasonSteamInvalid",
    used: "pendingReasonSteamUsed",
    "rate-limited": "pendingReasonSteamRateLimited",
    region: "pendingReasonSteamRegion",
    "needs-base-game": "pendingReasonSteamNeedsBaseGame",
    "signed-out": "pendingReasonSteamSignedOut",
    failed: "pendingReasonSteamFailed",
  };
  function lg(t) {
    return cg[t];
  }
  function ug() {
    const t = document.getElementById("accept_ssa"),
      e = window.RegisterProductKey;
    return !t || typeof e != "function" ? !1 : ((t.checked = !0), e(), !0);
  }
  const io = "https://www.indiegala.com/library",
    ro = "https://www.indiegala.com";
  function Ag(t) {
    const e = ct(t).querySelector(".profile-private-page-library-tab-gameplay");
    if (!e) return null;
    const n = [];
    for (const i of e.querySelectorAll(
      ".profile-private-page-library-gift-item",
    )) {
      const r = i
          .querySelector('a[href*="/gift-bundle/"]')
          ?.getAttribute("href"),
        a = r ? new URL(r, ro) : null;
      if (a?.origin !== ro) continue;
      const o =
        i
          .querySelectorAll(".profile-private-page-library-gift-title-item")
          .find((c) => c.querySelector(".fa-unlock"))
          ?.querySelector("span")
          ?.text.trim() || null;
      n.push({ url: a.toString(), password: o });
    }
    return n;
  }
  async function dg(t = fetch) {
    const e = nt(
      await t(io, { credentials: "include" }),
      "IndieGala's library",
    );
    return Ag(await e.text());
  }
  function hg(t) {
    return /steam\s*key/i.test(t);
  }
  const Vi = "indieGalaKnownGifts",
    fg = "indieGalaLastSteamKey";
  async function ao(t) {
    await D(Vi, [...new Set(t.map((e) => e.url))]);
  }
  async function gg(t) {
    const e = await k(Vi);
    return (
      await ao([...t, ...(e ?? []).map((n) => ({ url: n, password: null }))]),
      e ? t.filter((n) => !e.includes(n.url)) : []
    );
  }
  const mg = [
      "activated",
      "owned",
      "invalid",
      "used",
      "rate-limited",
      "region",
      "needs-base-game",
      "signed-out",
      "failed",
    ],
    qi = (t) => (typeof t == "string" ? t : "");
  function pg(t) {
    const e = t ?? {},
      n = qi(e.key).trim();
    if (!n) return null;
    const i = mg.find((a) => a === e.outcome) ?? "failed",
      r = Array.isArray(e.products)
        ? e.products.filter((a) => typeof a == "string")
        : [];
    return {
      key: n,
      title: qi(e.title),
      outcome: i,
      products: r,
      message: qi(e.message),
    };
  }
  function wg(t) {
    return Array.isArray(t)
      ? t.flatMap((e) => {
          const n = e ?? {};
          return typeof n.title == "string" &&
            (n.key === null || typeof n.key == "string") &&
            typeof n.isSteam == "boolean"
            ? [{ title: n.title, key: n.key || null, isSteam: n.isSteam }]
            : [];
        })
      : [];
  }
  function yg(t) {
    return !!t && t.startsWith("https://www.indiegala.com/gift-bundle/");
  }
  async function so(t) {
    const e = t.products.join(", ") || t.title || "Steam key";
    if (og(t.outcome)) {
      const n = { title: e, outcome: t.outcome, at: new Date().toISOString() };
      return (
        await D(fg, n),
        await zr(t.key),
        t.outcome === "activated" &&
          (await ci(
            { platform: A.IndieGala, title: e, store: "Steam" },
            void 0,
          )),
        "done"
      );
    }
    return (
      await An({
        code: t.key,
        platform: "Steam",
        title: e,
        redeemUrl: ji(t.key),
        addedAt: new Date().toISOString(),
        reasonKey: lg(t.outcome),
      }),
      "pending"
    );
  }
  async function Dn(t, e, n, i = "") {
    await An({
      code: i,
      platform: "IndieGala",
      title: t,
      redeemUrl: e,
      addedAt: new Date().toISOString(),
      reasonKey: n,
    });
  }
  const Gn = "Steam key (IndieGala Wheel of Fortune)",
    bg = 3,
    Cg = 5e3;
  async function oo(t) {
    try {
      const e = await dg(t);
      return (
        e ||
          console.warn(
            "[steamKey] IndieGala's library has no G. Giveaway tab (signed out, or it changed)",
          ),
        e
      );
    } catch (e) {
      return (
        console.warn("[steamKey] IndieGala's library couldn't be read:", e),
        null
      );
    }
  }
  async function Eg(t) {
    const e = await oo(t);
    if (!e) return;
    const n = (await k(Vi)) ?? [];
    await ao([...e, ...n.map((i) => ({ url: i, password: null }))]);
  }
  async function Sg(t, e) {
    for (let n = 0; n < bg; n++) {
      n > 0 && (await e.wait(Cg));
      const i = await oo(e.fetchImpl),
        r = i ? await gg(i) : [];
      if (r.length > 0) {
        for (const a of r) await Ig(a, e);
        return "opened";
      }
      if (!hg(t)) return "none";
    }
    return (await Dn(Gn, io, "pendingReasonGiftNotShown"), "pending");
  }
  async function Ig(t, e) {
    try {
      await e.openTab(t.url, "revealGiftKey", { password: t.password });
    } catch (n) {
      (console.error("[steamKey] couldn't open the gift page:", n),
        await Dn(Gn, t.url, "pendingReasonGiftPageNotOpened"));
    }
  }
  async function kg(t, e, n) {
    if (e.length === 0) return (await Dn(Gn, t, "pendingReasonGiftNoKey"), !0);
    let i = !1;
    for (const r of e) {
      const a = r.title || Gn;
      if (!r.key || !r.isSteam) {
        const s = r.key
          ? "pendingReasonNotSteamKey"
          : "pendingReasonKeyNotShown";
        (await Dn(a, t, s, r.key ?? ""), (i = !0));
        continue;
      }
      await An({
        code: r.key,
        platform: "Steam",
        title: a,
        redeemUrl: ji(r.key),
        addedAt: new Date().toISOString(),
        reasonKey: "pendingReasonSteamUnfinished",
      });
      try {
        await n.openTab(sg(r.key), "activateSteamKey", { title: a });
      } catch (s) {
        (console.error("[steamKey] couldn't open Steam's activation page:", s),
          await so({ key: r.key, title: a, outcome: "failed", products: [] }),
          (i = !0));
      }
    }
    return i;
  }
  const vg = { unlinked: [], waitingForGog: [] },
    Dg = 4320 * 60 * 1e3;
  function Gg(t, e, n, i) {
    const r = t.filter((s) => e.includes(s.game)),
      a = ({ endDate: s }) => !!s && Date.parse(s) - i.getTime() > Dg;
    return {
      unlinked: r.filter((s) => s.needsAccountLink).map((s) => s.game),
      waitingForGog: r
        .filter(
          (s) =>
            n &&
            !s.needsAccountLink &&
            s.externalPlatform === "GOG" &&
            a(s.game),
        )
        .map((s) => s.game),
    };
  }
  const Xi = "primeGamingClaimReports";
  function $g(t, e, n) {
    return { ...t, [e]: n.toISOString() };
  }
  function Fg(t, e) {
    return Object.fromEntries(
      Object.entries(t ?? {}).filter(([n]) => e.has(n)),
    );
  }
  function Tg(t, e) {
    return Me(t)
      ? !1
      : !(
          ee(t) !== null &&
          (t?.dismissedWhy === "dismissed" || t?.dismissedWhy === "storeOff") &&
          e
        );
  }
  const Bg = 300 * 1e3;
  function Rg(t, e, n) {
    return !t || !(n.getTime() - Date.parse(t) >= Bg) ? !1 : !(e && e >= t);
  }
  function Ng(t) {
    return t.action ?? t.browserAction;
  }
  function co() {
    const t = Ng(S);
    return (
      t ||
        console.warn(
          "[badge] no action/browserAction namespace available; skipping badge update",
        ),
      t
    );
  }
  async function Og(t) {
    await co()?.setBadgeText({ text: t });
  }
  async function $n(t) {
    await co()?.setBadgeBackgroundColor({ color: t });
  }
  function xe(t, e) {
    return S.i18n.getMessage(t, e);
  }
  function lo() {
    return xe("catalogLocale").replace(/_/g, "-");
  }
  function Lg(t, e, n = [String(e)]) {
    const i = new Intl.PluralRules(lo()).select(e);
    if (i === "one") return xe(`${t}_one`, n);
    if (i !== "other") {
      const r = xe(`${t}_${i}`, n);
      if (r) return r;
    }
    return xe(`${t}_other`, n);
  }
  const Pg = 0,
    _g = 100;
  function Kg(t) {
    const e = /\/app\/(\d+)/.exec(t);
    return e ? Number(e[1]) : null;
  }
  function Mg(t) {
    const e = t?.total_reviews ?? 0,
      n = t?.total_positive ?? 0;
    return !Number.isFinite(e) || e <= 0 ? null : (n / e) * 100;
  }
  function Wg(t, e) {
    return e === null ? !0 : t === null ? !1 : t >= e;
  }
  function uo(t) {
    const e = /(\d{1,3})\s*%/.exec(t ?? "");
    if (!e) return null;
    const n = Number(e[1]);
    return n >= Pg && n <= _g ? n : null;
  }
  function Ug(t) {
    if (!t) return null;
    const e = ct(t),
      n = e.querySelector(".outlier_totals.global .game_review_summary"),
      i = uo(n?.getAttribute("data-tooltip-html"));
    if (i !== null) return i;
    const r =
      e.querySelector(".user_reviews_summary_row:has(.subtitle.all)") ??
      e
        .querySelectorAll(".user_reviews_summary_row")
        .find((a) => !!a.querySelector(".subtitle.all"));
    return uo(r?.getAttribute("data-tooltip-html"));
  }
  function xg(t) {
    return `https://store.steampowered.com/app/${t}/`;
  }
  async function Hg(t, e = fetch) {
    const n = await e(xg(t));
    if (!n.ok) throw new Error(`Steam app page HTTP ${n.status} for app ${t}`);
    return Ug(await n.text());
  }
  async function Qg(t, e = fetch) {
    try {
      const n = await Hg(t, e);
      if (n !== null) return n;
      console.info(
        `[reviews] app ${t}: no score on the store page — trying the API`,
      );
    } catch (n) {
      console.warn(
        `[reviews] app ${t}: store page unreadable — trying the API:`,
        n,
      );
    }
    return Jg(t, e);
  }
  function Yg(t) {
    return `https://store.steampowered.com/appreviews/${t}?json=1&language=all&purchase_type=all&num_per_page=0`;
  }
  async function Jg(t, e = fetch) {
    const n = await e(Yg(t));
    if (!n.ok)
      throw new Error(`Steam appreviews HTTP ${n.status} for app ${t}`);
    const i = await n.json();
    if (i?.success !== 1)
      throw new Error(
        `Steam appreviews reported success=${i?.success} for app ${t}`,
      );
    return Mg(i.query_summary);
  }
  const Zg = "https://api.steampowered.com/IStoreBrowseService/GetItems/v1/";
  function jg(t, e) {
    const n = {
      ids: t.map((i) => ({ appid: i })),
      context: { language: "english", country_code: e },
      data_request: { include_extra_details: !0 },
    };
    return `${Zg}?input_json=${encodeURIComponent(JSON.stringify(n))}`;
  }
  function Vg(t) {
    return qg(
      ct(t).querySelector("#application_config")?.getAttribute("data-config"),
    );
  }
  function qg(t) {
    if (!t) return null;
    try {
      const e = JSON.parse(t)?.COUNTRY;
      return typeof e == "string" && /^[A-Z]{2}$/.test(e) ? e : null;
    } catch {
      return null;
    }
  }
  function Xg(t) {
    const e = t?.response?.store_items;
    if (!Array.isArray(e))
      throw new Error("Steam's GetItems answered in an unexpected shape");
    const n = new Map();
    for (const i of e) {
      const r = i?.extra_details;
      if (
        i?.success !== 1 ||
        typeof i.appid != "number" ||
        typeof r != "object" ||
        r === null
      )
        continue;
      const a = r.content_survey_ai_notes;
      n.set(i.appid, typeof a == "string" && a.trim() !== "");
    }
    return n;
  }
  async function zg(t, e, n) {
    if (t.length === 0) return new Map();
    const i = await n(jg(t, e));
    if (!i.ok) throw new Error(`Steam's GetItems answered HTTP ${i.status}`);
    return Xg(await i.json());
  }
  function Ao(t, e) {
    return { ...t, traits: { ...t.traits, ...e } };
  }
  const tm = 1440 * 6e4;
  function em(t, e) {
    const n = Date.parse(t.ratingAt ?? "");
    return t.positivePercent !== void 0 && e.getTime() - n < tm;
  }
  function nm(t, e, n) {
    const i = e.find((a) => a?.link === t.link)?.traits;
    if (!i) return t;
    const r = {
      ...(em(i, n) && {
        positivePercent: i.positivePercent,
        ratingAt: i.ratingAt,
      }),
      ...(i.aiDisclosure !== void 0 && { aiDisclosure: i.aiDisclosure }),
    };
    return { ...t, traits: { ...r, ...t.traits } };
  }
  function ho(t, e) {
    const n = new Map();
    for (const i of t) {
      const r = Kg(i.link);
      i.claimed !== !0 && r !== null && !e(i.traits ?? {}) && n.set(i.link, r);
    }
    return n;
  }
  async function im(t, e, n, i) {
    const r = ho(t, (c) => c.positivePercent !== void 0),
      a = new Map();
    let s = 0;
    (await Promise.all(
      [...r].map(async ([c, l]) => {
        try {
          a.set(c, await e(l));
        } catch (u) {
          (s++, console.warn(`Steam's rating lookup failed for app ${l}:`, u));
        }
      }),
    ),
      s > 0 &&
        n.push(
          `the rating lookup failed for ${s} ${s === 1 ? "game" : "games"}`,
        ));
    const o = i.toISOString();
    return t.map((c) =>
      a.has(c.link)
        ? Ao(c, { positivePercent: a.get(c.link), ratingAt: o })
        : c,
    );
  }
  async function rm(t, e, n) {
    const i = ho(t, (r) => r.aiDisclosure !== void 0);
    if (i.size === 0) return t;
    try {
      const r = await e([...i.values()]);
      return t.map((a) => {
        const s = i.get(a.link),
          o = s === void 0 ? void 0 : r.get(s);
        return o === void 0 ? a : Ao(a, { aiDisclosure: o });
      });
    } catch (r) {
      return (
        console.warn("Steam's AI disclosure lookup failed:", r),
        n.push("the AI disclosure lookup failed"),
        t
      );
    }
  }
  async function am(t, e, n, i = new Date()) {
    const r = [];
    let a = t.map((s) => nm(s, e, i));
    return (
      n.rating && (a = await im(a, n.rating, r, i)),
      n.aiDisclosures && (a = await rm(a, n.aiDisclosures, r)),
      { games: a, failures: r }
    );
  }
  const zi = "skipAiDisclosed",
    fo = "skipMature",
    tr = "skipTags",
    go = "steamMinPositivePercent",
    sm = [zi, fo, tr, go],
    mo = [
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
    om = new Set([1, 2, 3, 4, 5]);
  function cm(t) {
    return mo.some((e) => e.key === t);
  }
  function lm(t, e) {
    const n = Array.isArray(t[tr]) ? t[tr].filter(cm) : [],
      i = t[go];
    return {
      aiDisclosed: t[zi] === !0 && e,
      mature: t[fo] === !0,
      minPositivePercent: typeof i == "number" && Number.isFinite(i) ? i : null,
      tags: [...new Set(n)],
    };
  }
  function um(t, e) {
    return t === A.Steam ? mo.find((n) => n.key === e)?.steamTagId : void 0;
  }
  function Fn(t, e) {
    const n = t.traits;
    if (!n || t.claimed === !0) return null;
    if (e.aiDisclosed && n.aiDisclosure === !0) return { rule: "ai" };
    if (e.mature && (n.contentDescriptorIds ?? []).some((a) => om.has(a)))
      return { rule: "mature" };
    if (
      e.minPositivePercent !== null &&
      n.positivePercent !== void 0 &&
      !Wg(n.positivePercent, e.minPositivePercent)
    )
      return { rule: "rating" };
    const i = n.tagIds ?? [],
      r = e.tags.find((a) => {
        const s = um(t.platform, a);
        return s !== void 0 && i.includes(s);
      });
    return r ? { rule: "tag", tag: r } : null;
  }
  function Am(t) {
    switch (t.rule) {
      case "ai":
        return "AI disclosure";
      case "mature":
        return "mature content";
      case "rating":
        return "rating";
      case "tag":
        return `tag ${t.tag}`;
    }
  }
  const er = { android: "Android", ios: "iOS" };
  function nr(t) {
    return `Epic's ${er[t]} store`;
  }
  const dm = /-(?:android|ios)-[0-9a-f]{6}$/i;
  function hm(t) {
    return dm.test(t);
  }
  const fm =
      "https://egs-platform-service.store.epicgames.com/api/v2/public/discover/home",
    gm = "freeGame";
  function mm(t) {
    const e = new URLSearchParams({
      count: "10",
      country: "US",
      locale: "en",
      platform: t,
      start: "0",
      store: "EGS",
    });
    return `${fm}?${e}`;
  }
  function ir(t) {
    const e = new Date(t.purchaseStateEffectiveDate ?? 0).getTime();
    return Number.isFinite(e) ? e : 0;
  }
  function pm(t, e) {
    const n = [...t].sort((a, s) => ir(a) - ir(s));
    if (n.length === 0) return null;
    const i = n.filter((a) => ir(a) <= e.getTime()).length,
      r = Math.max(i - 1, 0);
    return { current: n[r], next: n[r + 1] };
  }
  function wm(t, e) {
    const n = t.discount?.discountEndDate ?? e?.purchaseStateEffectiveDate;
    return n ? new Date(n).toISOString() : void 0;
  }
  function ym(t, e, n) {
    const i = t.content,
      r = i?.mapping?.slug?.trim(),
      a = i?.title?.trim(),
      s = pm(i?.purchase ?? [], n);
    if (!r || !a || s?.current.purchaseType !== "Claim") return null;
    const o = wm(s.current, s.next);
    return {
      title: `${a} (${er[e]})`,
      platform: A.Epic,
      link: `${$r}/p/${r}`,
      img:
        i?.media?.card16x9?.imageSrc ||
        i?.media?.appIcon?.imageSrc ||
        "/icon/128.png",
      ...(o ? { endDate: o } : {}),
      mobilePlatform: e,
    };
  }
  function bm(t, e, n) {
    const i = t?.data;
    if (!Array.isArray(i))
      throw new st(`${nr(e)} answered without its shelves`);
    const r = i.find((a) => a?.type === gm);
    if (!r) return [];
    if (!Array.isArray(r.offers))
      throw new st(`Epic's ${er[e]} free-games shelf has no offer list`);
    return r.offers.map((a) => ym(a, e, n)).filter((a) => a !== null);
  }
  async function Cm(t, e, n) {
    const i = nt(await t(mm(e)), nr(e));
    return bm(await i.json(), e, n);
  }
  const Em = "x-egs-edge-ip-country",
    Sm = 5e3,
    Im = /^[A-Z]{2}$/;
  async function km(t, e = Sm) {
    let n;
    const i = new Promise((r) => {
      n = setTimeout(() => {
        (console.warn(
          `Epic's store didn't name the visitor's country within ${e / 1e3} s`,
        ),
          r(null));
      }, e);
    });
    try {
      return await Promise.race([vm(t), i]);
    } catch (r) {
      return (
        console.warn("Could not read the country Epic's store sees:", r),
        null
      );
    } finally {
      clearTimeout(n);
    }
  }
  async function vm(t) {
    const e = await t(rl, { method: "HEAD" }),
      n = (e.headers.get(Em) ?? "").trim().toUpperCase();
    return Im.test(n)
      ? n
      : (console.warn(
          `Epic's store answered ${e.status} without the visitor's country`,
        ),
        null);
  }
  function Dm(t, e) {
    return (
      e !== null &&
      Array.isArray(t) &&
      t.some((n) => typeof n == "string" && n.toUpperCase() === e)
    );
  }
  const Gm = "https://store.epicgames.com/graphql",
    $m = 40,
    po = 5,
    Fm = "US",
    Tm = new Set(["BASE_GAME", "BUNDLE"]),
    Bm = `query searchStoreQuery($count: Int, $start: Int, $country: String!) {
  Catalog {
    searchStore(onSale: true, priceRange: "[0, 0]", count: $count, start: $start, sortBy: "currentPrice", sortDir: "ASC", country: $country) {
      elements {
        title description offerType productSlug countriesBlacklist
        categories { path }
        offerMappings { pageSlug pageType }
        catalogNs { mappings(pageType: "productHome") { pageSlug } }
        keyImages { type url }
        price(country: $country) { totalPrice { discountPrice originalPrice } lineOffers { appliedRules { endDate } } }
        promotions { promotionalOffers { promotionalOffers { startDate endDate discountSetting { discountPercentage } } } }
      }
      paging { count total }
    }
  }
}`;
  function Rm(t) {
    const e = t.price?.totalPrice,
      n = Tr(t);
    return (
      Tm.has(t.offerType ?? "") &&
      e?.discountPrice === 0 &&
      (e.originalPrice ?? 0) > 0 &&
      n !== "" &&
      !hm(n)
    );
  }
  function Nm(t) {
    return t.price?.lineOffers?.[0]?.appliedRules?.[0]?.endDate;
  }
  function Om(t, e) {
    const n = { ...ei(t, !1), epicSale: !0 },
      i = (t.promotions?.promotionalOffers?.length ?? 0) > 0,
      r = Nm(t),
      a = i || !r ? n : { ...n, endDate: new Date(r).toISOString() };
    return Dm(t.countriesBlacklist, e) ? { ...a, unavailable: !0 } : a;
  }
  function Lm(t) {
    const e = t,
      n = e?.data?.Catalog?.searchStore?.elements;
    if (!Array.isArray(n)) {
      const r = e?.errors?.[0]?.message,
        a = `Epic's store search answered without a game list${r ? `: ${r}` : ""}`;
      throw Pm(r) ? new mt(a) : new st(a);
    }
    const i = e?.data?.Catalog?.searchStore?.paging?.total;
    return { elements: n, total: typeof i == "number" ? i : n.length };
  }
  function Pm(t) {
    return (
      typeof t == "string" &&
      /Request failed with status code (401|403|429|5\d\d)\b/.test(t)
    );
  }
  async function _m(t, e) {
    const n = nt(
      await t(Gm, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: Bm,
          variables: { count: $m, country: Fm, start: e },
        }),
      }),
      "Epic's store search",
    );
    return Lm(await n.json());
  }
  async function Km(t, e = null) {
    let n = [];
    for (let r = 0; r < po; r++) {
      const a = await _m(t, n.length);
      if (
        ((n = [...n, ...a.elements]),
        a.elements.length === 0 || n.length >= a.total)
      )
        break;
      r === po - 1 &&
        console.warn(
          `Epic's store search lists ${a.total} offers; only the first ${n.length} were read`,
        );
    }
    const i = await e;
    return n.filter(Rm).map((r) => Om(r, i));
  }
  const wo = 15e3;
  function yo(t, e) {
    const n = t.searchSales
        ? [
            {
              name: "Epic's store search",
              lists: (r) => r.epicSale === !0,
              load: (r) => Km(r, km(r)),
            },
          ]
        : [],
      i = t.mobilePlatforms.map((r) => ({
        name: nr(r),
        lists: (a) => a.mobilePlatform === r,
        load: (a) => Cm(a, r, e),
      }));
    return [...n, ...i];
  }
  function Mm(t, e) {
    if (Ke(t) !== "network") return t;
    const n = t instanceof Error ? t.message : String(t);
    return new mt(`${e}: ${n}`, { cause: t });
  }
  function Wm(t, e, n) {
    const i = new AbortController();
    let r;
    const a = new Promise((o, c) => {
        r = setTimeout(() => {
          const l = new mt(`no answer within ${n / 1e3} s`);
          (i.abort(l), c(l));
        }, n);
      }),
      s = (o, c) => e(o, { ...c, signal: i.signal });
    return Promise.race([t.load(s), a]).finally(() => clearTimeout(r));
  }
  async function Um(t, e, n = wo) {
    const i = await Promise.allSettled(t.map((r) => Wm(r, e, n)));
    return {
      games: i.flatMap((r) => (r.status === "fulfilled" ? r.value : [])),
      failures: i.flatMap((r, a) =>
        r.status === "rejected" ? [Mm(r.reason, t[a].name)] : [],
      ),
      failedSources: t.filter((r, a) => i[a].status === "rejected"),
    };
  }
  function xm(t, e) {
    if (typeof t != "object" || t === null) return !1;
    const { title: n, link: i, endDate: r, platform: a } = t,
      s = typeof r == "string" ? Date.parse(r) : NaN;
    return (
      a === A.Epic &&
      typeof n == "string" &&
      typeof i == "string" &&
      s > e.getTime()
    );
  }
  function Hm(t, e) {
    return Array.isArray(t) ? t.filter((n) => xm(n, e)) : [];
  }
  function Qm(t, e) {
    return t.filter((n) => e.some((i) => i.lists(n)));
  }
  function Ce(t, e) {
    return !!t && new Date(t).toDateString() !== new Date(e).toDateString();
  }
  function Ym(t, e, n) {
    return Ce(t, e.toISOString()) ? n === null || e.getHours() >= n : !1;
  }
  function Jm(t) {
    const e = new Date(t);
    return (e.setHours(t.getHours() + 1, 0, 0, 0), e);
  }
  const Zm = 5;
  function jm(t, e, n) {
    switch (t.frequency) {
      case Mt.DAILY:
        return Ym(e, n, t.claimHour);
      case Mt.BROWSER_START:
        return Ce(e, n.toISOString());
      default:
        return (
          (n.getTime() - new Date(e).getTime()) / 6e4 >= ta[t.frequency] - Zm
        );
    }
  }
  const Ee = "epicUnlock",
    Tn = 6e4,
    Vm = 5 * 6e4,
    qm = 15 * 6e4,
    bo = 60 * 6e4;
  function rr(t) {
    const e = t.startDate ? Date.parse(t.startDate) : NaN;
    return Number.isNaN(e) || e <= 0 ? null : e;
  }
  function Xm(t, e, n) {
    const i = new Date(e).getTime();
    return t.some((r) => {
      const a = rr(r);
      return a !== null && a > i && a + Tn <= n.getTime();
    });
  }
  function zm(t, e, n = Math.random) {
    const i = t.flatMap((r) => {
      const a = rr(r);
      return a === null
        ? []
        : a + Tn > e.getTime()
          ? [a + Tn + n() * Vm]
          : e.getTime() - a < bo
            ? [e.getTime() + qm]
            : [];
    });
    return i.length > 0 ? Math.min(...i) : null;
  }
  function tp(t, e) {
    return t.some((n) => {
      const i = rr(n);
      return i !== null && i + Tn <= e.getTime() && e.getTime() < i + bo;
    });
  }
  function ep(t, e, n, i) {
    return jm(t, e, n) || Xm(i, e, n);
  }
  function Bn(t) {
    return t !== !1;
  }
  const np = [4, 5],
    ip = 6;
  function rp(t, e) {
    return t
      ? Ce(t, e.toISOString())
        ? (e.getTime() - new Date(t).getTime()) / (1440 * 60 * 1e3) >= ip
          ? !0
          : np.includes(e.getDay())
        : !1
      : !0;
  }
  const He = "checkFreeGames",
    Co = "retryAfterOffline";
  function Eo(t) {
    return typeof t == "number" && Number.isInteger(t) && t >= 0 && t <= 23
      ? t
      : null;
  }
  const Se = "firstClaim",
    ap = 30,
    Tt = "firstClaimAt";
  function sp(t) {
    return new Date(t.getTime() + ap * 60 * 1e3).toISOString();
  }
  function So(t, e, n) {
    if (t || typeof e != "string") return !1;
    const i = new Date(e).getTime();
    return !Number.isNaN(i) && n.getTime() < i;
  }
  const ne = {
      [A.Fab]: "fabCheck",
      [A.GOG]: "gogCheck",
      [A.IndieGala]: "indieGalaCheck",
      [A.PrimeGaming]: "primeGamingCheck",
    },
    Rn = [
      "steamCheck",
      "epicCheck",
      "fabCheck",
      "gogCheck",
      "indieGalaCheck",
      "primeGamingCheck",
    ],
    op = {
      steamCheck: A.Steam,
      epicCheck: A.Epic,
      fabCheck: A.Fab,
      gogCheck: A.GOG,
      indieGalaCheck: A.IndieGala,
      primeGamingCheck: A.PrimeGaming,
    };
  function ie(t) {
    return {
      claimSteam: t.steamCheck !== !1,
      claimEpic: t.epicCheck !== !1,
      claimFab: t.epicCheck !== !1 && t.fabCheck === !0,
      claimGog: t.gogCheck === !0,
      claimIndieGala: t.indieGalaCheck === !0,
      claimPrimeGaming: t.primeGamingCheck === !0,
    };
  }
  function cp(t) {
    const e = ie(t);
    return {
      [A.Steam]: e.claimSteam,
      [A.Epic]: e.claimEpic,
      [A.Fab]: e.claimFab,
      [A.GOG]: e.claimGog,
      [A.IndieGala]: e.claimIndieGala,
      [A.PrimeGaming]: e.claimPrimeGaming,
    };
  }
  function Nn(t, e) {
    const n = cp(t);
    return Object.keys(n).filter((i) => {
      const r = ne[i];
      return n[i] && (!r || z(r, e));
    });
  }
  function lp(t, e, n) {
    const i = lc[t] ?? [];
    if (t !== "primeGamingCheck") return [...i];
    const r = Nn(e, n),
      a = [
        ...(r.includes(A.Epic) ? ["primeGamingClaimEpic"] : []),
        ...(r.includes(A.GOG) ? ["primeGamingClaimGog"] : []),
      ];
    return [...i, ...a];
  }
  const Io = { android: "epicAndroidCheck", ios: "epicIosCheck" };
  function up(t, e, n) {
    const i = Object.keys(Io);
    return {
      searchSales: e && t.epicSalesCheck !== !1 && z("epicSalesCheck", n),
      mobilePlatforms: i.filter((r) => {
        const a = Io[r];
        return e && t[a] === !0 && z(a, n);
      }),
    };
  }
  const On = "claimProgress",
    ko = "epicNextClaimAt",
    Ap = "lastCheckAt";
  function vo(t) {
    return `${t.platform}|${t.link}|${t.title}`;
  }
  function dp(t) {
    if (!t) return null;
    const e = new Date(t);
    return Number.isFinite(e.getTime()) && e.getTime() > 0 ? e : null;
  }
  function hp(t, e) {
    const n = dp(t.endDate);
    return n !== null && n.getTime() <= e.getTime();
  }
  function Do(t, e = new Date()) {
    return t.filter((n) => !hp(n, e));
  }
  const Ln = "badgeSeenCounter",
    Go = "#d9534f",
    $o = "#50ca26",
    fp = "#2f80ed";
  function gp(t) {
    return t.needsYou
      ? { text: "!", color: Go }
      : t.claimedSinceSeen > 0
        ? { text: String(t.claimedSinceSeen), color: $o }
        : t.listOnly && t.waitingCount > 0
          ? { text: String(t.waitingCount), color: fp }
          : { text: "✓", color: $o };
  }
  function mp(t, e) {
    return Math.max(0, Xe(t) - Xe(e));
  }
  function pp(t, e = new Date()) {
    return Do(t, e).filter(
      (n) => !n.future && n.claimed !== !0 && n.unavailable !== !0,
    );
  }
  function wp(t, e, n, i = !0) {
    return Me(t) !== null || Me(e) !== null || (n === !1 && i);
  }
  function yp(t) {
    return Array.isArray(t) && t.some((e) => Xr(e) !== null);
  }
  function bp(t, e) {
    return Yt(t) && !e.has(t);
  }
  const Ie = {
      gog: {
        group: "gog",
        matches: ["https://www.gog.com/*"],
        runAt: "document_idle",
        allFrames: !1,
      },
      indiegala: {
        group: "indieGala",
        matches: ["https://freebies.indiegala.com/*"],
        runAt: "document_idle",
        allFrames: !1,
      },
      indiegalaWheel: {
        group: "indieGala",
        matches: ["https://www.indiegala.com/*"],
        runAt: "document_idle",
        allFrames: !1,
      },
      primegaming: {
        group: "primeGaming",
        matches: ["https://gaming.amazon.com/*", "https://luna.amazon.com/*"],
        extraMatches: oe.map((t) => ({ group: t, matches: [...Jt[t]] })),
        runAt: "document_idle",
        allFrames: !1,
      },
      microsoft: {
        group: "microsoft",
        matches: [
          "https://account.microsoft.com/billing/redeem*",
          "https://www.microsoft.com/store/purchase/buynowui/*",
        ],
        runAt: "document_idle",
        allFrames: !0,
      },
      legacygames: {
        group: "legacyGames",
        matches: [
          "https://promo.legacygames.com/*",
          "https://legacygames.com/amazon-luna-x-legacy-games-*",
        ],
        runAt: "document_idle",
        allFrames: !1,
      },
    },
    ar = Object.keys(Ie);
  function Fo(t) {
    const { matches: e, extraMatches: n = [] } = Ie[t];
    return [...e, ...n.flatMap((i) => i.matches)];
  }
  function Cp(t, e) {
    const { matches: n, extraMatches: i = [] } = Ie[t];
    return [...n, ...i.filter((r) => e.has(r.group)).flatMap((r) => r.matches)];
  }
  ar.flatMap(Fo);
  function Ep(t, e) {
    const n = e.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
    return new RegExp(`^${n}$`).test(t);
  }
  function Sp(t) {
    return t ? (ar.find((e) => Fo(e).some((n) => Ep(t, n))) ?? null) : null;
  }
  function Ip(t, e = new Set()) {
    const { runAt: n, allFrames: i } = Ie[t],
      r = Cp(t, e);
    return {
      id: t,
      js: [`content-scripts/${t}.js`],
      matches: r,
      runAt: n,
      allFrames: i,
      persistAcrossSessions: !1,
    };
  }
  function To(t) {
    return JSON.stringify({
      js: (t.js ?? []).map((e) => e.replace(/^\//, "")),
      matches: [...(t.matches ?? [])].sort(),
      runAt: t.runAt ?? "document_idle",
      allFrames: t.allFrames ?? !1,
    });
  }
  function kp(t, e) {
    const n = new Map(e.map((a) => [a.id, a])),
      i = [],
      r = [];
    for (const a of ar) {
      const s = n.get(a),
        o = t.has(Ie[a].group) ? Ip(a, t) : null;
      (s && o && To(s) === To(o)) || (s && i.push(a), o && r.push(o));
    }
    return { unregister: i, register: r };
  }
  async function vp(t, e) {
    const n = kp(e, await t.getRegisteredContentScripts());
    (n.unregister.length > 0 &&
      (await t.unregisterContentScripts({ ids: n.unregister })),
      n.register.length > 0 && (await t.registerContentScripts(n.register)));
  }
  function Dp(t, e, n) {
    return t ? !e.has(t) || n.has(t) : !1;
  }
  const Pn = (t) => pt(t.link) ?? "";
  function Bo(t) {
    return new Set(t.map(Pn));
  }
  function Ro(t, e, n) {
    const i = (a) => e.includes(Pn(a)),
      r = (a) => i(a) || a.unavailable === !0 || n.includes(Pn(a));
    return {
      isClaimed: i,
      isSettled: r,
      settledKeys: new Set(t.filter(r).map(Pn)),
    };
  }
  function re(t, e) {
    if (e) {
      if (t === A.Epic) return pt(e) ?? void 0;
      if (t === A.Steam) {
        const n = Ge(e);
        return n === null ? void 0 : String(n);
      }
      if (t === A.PrimeGaming) return Pc(e) ?? void 0;
    }
  }
  const Qe = "notifyNewGames",
    Gp = "notifications",
    Ye = "notifiedGames",
    No = "pendingNotificationsRequest",
    $p = 5;
  function Fp(t, e, n = new Date()) {
    return Do(t, n).filter((i) => !i.future && i.unavailable !== !0 && !e(i));
  }
  function Tp(t, e) {
    if (!Array.isArray(e)) return [];
    const n = new Set(e);
    return [...new Map(t.map((r) => [vo(r), r]))]
      .filter(([r]) => !n.has(r))
      .map(([, r]) => r);
  }
  function Oo(t, e) {
    const n = Array.isArray(t) ? t.filter((r) => typeof r == "string") : [],
      i = [...new Set(e.map(vo))].filter((r) => !n.includes(r));
    return [...n, ...i].slice(-300);
  }
  function Bp(t) {
    return t.slice(0, $p).map((e) => `${e.title} (${e.platform})`).join(`
`);
  }
  function Rp(t, e, n, i = gr) {
    if (!e || typeof t != "object" || t === null) return !1;
    const { requestedAt: r } = t;
    if (typeof r != "string") return !1;
    const a = n.getTime() - new Date(r).getTime();
    return a >= 0 && a <= i;
  }
  const Np = "4.4",
    Op = "whatsNewSeen";
  async function Lp() {
    await D(Op, Np);
  }
  const Pp = "https://svitspindler.com/free-game-claimer?welcome=1#setup",
    sr = "welcomePending",
    _p = (t) => t.split("-")[0].toLowerCase();
  function Kp(t, e = !0) {
    if (e) return t;
    const n = lo();
    if (!n || _p(n) === "en") return t;
    const i = new URL(t);
    return (i.searchParams.set("lang", n), i.toString());
  }
  const Mp = "https://svitspindler.com/uninstall";
  function Wp(t, e) {
    return "firefox";
  }
  function Up(t) {
    const e = new URLSearchParams({
      extension: t.extension,
      v: t.version,
      browser: t.browser,
    });
    return (
      t.browser !== "firefox" &&
        (e.set("lang", t.lang), t.installed && e.set("installed", t.installed)),
      `${Mp}?${e.toString()}`
    );
  }
  function xp(t) {
    return t.toISOString().slice(0, 10);
  }
  const Lo = "installedOn",
    Hp = "Free Digital Content Claimer";
  async function or() {
    try {
      const t = await k(Lo);
      await S.runtime.setUninstallURL(
        Up({
          extension: Hp,
          version: S.runtime.getManifest().version,
          browser: Wp(navigator.userAgent, !0),
          lang: S.i18n.getUILanguage(),
          installed: t ?? void 0,
        }),
      );
    } catch (t) {
      (console.error("Could not set the uninstall page:", t),
        await R("setUninstallPage", t).catch(() => {}));
    }
  }
  function _n(t) {
    try {
      const { protocol: e, host: n, pathname: i } = new URL(t);
      return e !== "https:"
        ? !1
        : n === "www.epicgames.com"
          ? i === "/id/login" || i.startsWith("/id/login/")
          : n === "store.epicgames.com" && i === "/login";
    } catch {
      return !1;
    }
  }
  const Po = 15e3,
    Kn = 3e5,
    _o = 3,
    Ko = "epicRecentOrders",
    Mo = 15 * 6e4,
    Bt = 3e3,
    Qp = 3e3;
  function Yp(t, e) {
    if (!t) return { slotMs: 0, windowMs: 0, answeredAt: e, reason: null };
    const n = Math.max(0, e - t.answeredAt);
    return {
      slotMs: t.slotMs + (t.reason === "slot" ? n : 0),
      windowMs: t.windowMs + (t.reason === "window" ? n : 0),
      answeredAt: e,
      reason: t.reason,
    };
  }
  function Wo(t, e) {
    return Array.isArray(t)
      ? t
          .filter((n) => typeof n == "number" && Number.isFinite(n))
          .filter((n) => n <= e && n >= e - Kn)
          .sort((n, i) => n - i)
      : [];
  }
  function Jp(t) {
    const { orders: e, lastCheckoutEndedAt: n, now: i } = t,
      r = n === null ? 0 : Math.min(Po, n + Po - i),
      a = e.length >= _o ? e[e.length - _o] + Kn - i : 0;
    return a <= 0 && r <= 0
      ? { waitMs: 0, reason: null }
      : a >= r
        ? { waitMs: a, reason: "window" }
        : { waitMs: r, reason: "spacing" };
  }
  function Uo(t, e) {
    return t === null || e - t > Kn ? null : Math.max(0, e - t);
  }
  function xo(t) {
    const {
        slotWaitedMs: e,
        windowWaitedMs: n,
        sinceCheckoutMs: i,
        ordersInWindow: r,
      } = t,
      a = (o) => Math.round(o / 1e3),
      s = (o) =>
        `${Math.floor(a(o) / 60)}:${String(a(o) % 60).padStart(2, "0")}`;
    return [
      e > 0 ? `waited ${a(e)} s for another Epic claim` : null,
      n > 0 ? `waited ${s(n)} for the order window` : null,
      i !== null ? `${a(i)} s after the last checkout` : null,
      `${r} ${r === 1 ? "order" : "orders"} in ${Kn / 6e4} min`,
    ]
      .filter((o) => o !== null)
      .join("; ");
  }
  function Zp(t, e, n) {
    if (!e) return t;
    const i = `${t}; `,
      r = n - i.length;
    return e.length <= r
      ? i + e
      : i + "…" + e.slice(e.length - Math.max(0, r - 1));
  }
  async function Ho(t, e, n = Mo, i = Bt) {
    let r = 0;
    for (; await t(); ) {
      if (r >= n) return "timed out";
      const a = Math.min(i, n - r);
      (await e(a), (r += a));
    }
    return "closed";
  }
  async function jp(t, e, n, i = Bt) {
    for (let r = t; r > 0; ) {
      await e();
      const a = Math.min(i, r);
      (await n(a), (r -= a));
    }
  }
  const ae = "listOnly";
  function Mn(t) {
    return t === !0;
  }
  const cr = "cardClaimAt",
    Vp = 1440 * 6e4;
  function qp(t, e, n, i) {
    if (!t) return !0;
    if (!e || typeof e != "object") return !1;
    const r = e[n],
      a = i.getTime() - (typeof r == "string" ? Date.parse(r) : NaN);
    return a >= 0 && a <= Vp;
  }
  const Qo = {
      [A.Epic]: "epicGames",
      [A.Steam]: "steamGames",
      [A.Fab]: "fabGames",
      [A.GOG]: "gogGames",
      [A.IndieGala]: "indieGalaGames",
    },
    Xp = Object.keys(Qo);
  function Yo(t) {
    return Xp.some((e) => e === t);
  }
  function zp(t, e) {
    return new Set(Nn(t, e).filter(Yo));
  }
  function tw(t) {
    if (typeof t != "object" || t === null) return null;
    const { platform: e, link: n } = t;
    return typeof n != "string" || !n || !Yo(e)
      ? null
      : { platform: e, link: n };
  }
  const ew = 15,
    Jo = 6e4,
    Zo = 100,
    nw = 5e3,
    jo = 1e3,
    iw = 1e4,
    Vo = 500,
    rw = 6e4,
    lr = 5e3,
    aw = 6e4,
    sw = 25 * 6e4,
    ow = 2e4,
    cw = "/fabCheckoutTab.js",
    lw = /^just a moment/i,
    uw = 60,
    Je = 1440 * 6e4;
  let se = !1;
  const ur = 5,
    Aw = 6e4,
    qo = "loginRecheckAt",
    dw = 12e4,
    hw = "#f0ad4e";
  let Wn = Promise.resolve();
  const fw = new Set(["claim", "retryEpicClaim", "claimListedGame"]);
  function gw(t) {
    return t?.target === "background" && fw.has(String(t.action));
  }
  const mw = new Set([
    "claim",
    "retryEpicClaim",
    "dismissHealthWarning",
    "claimListedGame",
    "updateFrequency",
    "updateActive",
    "recheckLogins",
    "refreshProviders",
  ]);
  function pw(t) {
    return t?.url !== void 0 && !t.url.startsWith(S.runtime.getURL("/"));
  }
  const Xo = {
      "signed out": "stopped after a claim tab found the account signed out",
      "list only": "stopped because list-only mode was switched on",
    },
    zo = {
      [A.Epic]: 0,
      [A.Steam]: 1,
      [A.Fab]: 2,
      [A.GOG]: 3,
      [A.IndieGala]: 4,
      [A.PrimeGaming]: 5,
    };
  function tc(t) {
    return t.flatMap((e) => {
      const n = Ot(e.link);
      return n === null ? [] : [{ uid: n, title: e.title, link: e.link }];
    });
  }
  function Ar(t) {
    const e = Array.isArray(t) ? t.filter((n) => typeof n == "string") : [];
    return new Set(e.map((n) => n.toLowerCase()));
  }
  function dr(t) {
    return (
      (Array.isArray(t) ? t : [])
        .map((n) => Ot(n?.link))
        .find((n) => n !== null) ?? null
    );
  }
  function Un(t) {
    const e = [t?.step, t?.status].filter((n) => n !== void 0).join(" ");
    return t?.note ? `${e}: ${t.note}` : e;
  }
  function ww(t) {
    return t.outcome === "terms"
      ? t.step
        ? `licence agreement not accepted (${Un(t)})`
        : "licence agreement not accepted"
      : t.outcome === "failed" || t.note !== void 0
        ? `${t.outcome} (${Un(t)})`
        : t.outcome;
  }
  function ec(t) {
    try {
      return new URL(t ?? "").host || null;
    } catch {
      return null;
    }
  }
  const yw = {
    isRunInProgress: !1,
    storeChecksThisRun: 0,
    runOutcomes: [],
    claimTabsThisRun: 0,
    unreachableStoresThisRun: 0,
    listOnlyThisRun: !1,
    pickQueue: Promise.resolve(),
    claimProgressHolder: null,
    epicCheckoutTabs: new Set(),
    fabCheckouts: new Map(),
    epicCheckoutHolder: null,
    lastEpicCheckoutEndedAt: null,
    epicClaimWaitNotes: new Map(),
    epicWindowWaitEnds: new Map(),
    epicGateTabs: new Set(),
    tabsAtGate: new Set(),
    tabsAtCheck: new Map(),
    tabInFront: null,
    tabsToShow: [],
    frontChanges: Promise.resolve(),
    gateWarningsSetAside: new Set(),
    gateWarningSince: new Map(),
    tabRemovalListener: null,
    gateCheckoutWatches: new Map(),
    gateTurnWaits: new Map(),
    stalledCheckoutReturnTabs: new Map(),
    isUserStartedRun: !1,
    userStartedClaimTabs: new Set(),
    main() {
      (this.watchErrors(),
        S.runtime.onStartup.addListener(() => this.handleStartup()),
        S.runtime.onMessage.addListener((e, n) => this.answerMessage(e, n)),
        S.runtime.onInstalled.addListener((e) => this.handleInstall(e)),
        S.storage.onChanged.addListener((e, n) => {
          this.handleStorageChange(e, n);
        }),
        S.alarms.onAlarm.addListener((e) => {
          e.name === He || e.name === Co
            ? this.checkIfActiveAndDue()
            : e.name === Se
              ? this.handleFirstClaimAlarm()
              : e.name === Ee && this.handleUnlockAlarm();
        }),
        S.permissions.onAdded.addListener((e) => {
          (this.syncContentScripts(),
            this.completePendingAccessRequest(),
            this.completePendingNotificationsRequest(),
            this.handleLunaSiteGranted(e));
        }),
        S.permissions.onRemoved.addListener(() => {
          this.syncContentScripts();
        }));
      const t = () => {};
      (S.tabs.onRemoved.addListener(t),
        S.tabs.onRemoved.removeListener(t),
        this.clearUnfinishedRun(),
        this.clearStoredEpicWait(),
        this.syncContentScripts(),
        this.initializeAlarms().catch(async (e) => {
          (console.error("initializeAlarms failed:", e),
            await R("initializeAlarms", e));
        }));
    },
    async clearUnfinishedRun() {
      try {
        if ((await k("isClaiming")) !== !0 || this.isRunInProgress) return;
        (await Promise.all([D("isClaiming", !1), D(On, null)]),
          await this.forgetCutShortEpicAttempt(),
          await G("the last run stopped before it ended"),
          this.isRunInProgress || (await this.showRunResult()));
      } catch (t) {
        (console.error("clearUnfinishedRun failed:", t),
          await R("clearUnfinishedRun", t));
      }
    },
    async forgetCutShortEpicAttempt() {
      const t = await this.openEpicProductKeys();
      await P("epicClaimAttempts", (e) => {
        const n = e && ul(e);
        return n && !t.has(pt(n) ?? "") ? Fr(e, n) : e;
      });
    },
    watchErrors() {
      const t = globalThis;
      (t.addEventListener?.("error", (e) => {
        const { error: n, message: i } = e;
        R("background", n ?? i);
      }),
        t.addEventListener?.("unhandledrejection", (e) => {
          R("background", e.reason);
        }));
    },
    readGrantedAccess() {
      return cc(S.permissions);
    },
    syncContentScripts() {
      return (
        (Wn = Wn.then(async () =>
          vp(S.scripting, await this.readGrantedAccess()),
        ).catch((t) => {
          (console.error("syncContentScripts failed:", t),
            R("syncContentScripts", t));
        })),
        Wn
      );
    },
    async completePendingAccessRequest() {
      try {
        const t = await k(fr),
          e = await this.readGrantedAccess(),
          n = Ac(t, e, new Date());
        if (!n) return;
        const i = await Z([...Rn]);
        for (const r of [n, ...lp(n, i, e)]) await D(r, !0);
        await D(fr, null);
      } catch (t) {
        (console.error("completePendingAccessRequest failed:", t),
          await R("completePendingAccessRequest", t));
      }
    },
    async checkIfActiveAndDue() {
      const t = await Z(["active", "claimFrequency", "claimHour"]);
      if (!Bn(t?.active)) return;
      const e = t.claimFrequency || Mt.DAILY;
      await this.checkAndClaimIfDue(e, Eo(t.claimHour));
    },
    async checkAndClaimIfDue(t, e = null) {
      if (!(se || this.isRunInProgress)) {
        se = !0;
        try {
          const n = new Date().toISOString(),
            i = await Z(["lastOpened", Tt, "futureGames", "epicCheck"]),
            r = i?.lastOpened;
          if (So(r, i?.[Tt], new Date())) return;
          const a = this.upcomingEpicGames(i?.futureGames, i?.epicCheck);
          (!r || ep({ frequency: t, claimHour: e }, r, new Date(), a)) &&
            !this.isRunInProgress &&
            (await this.getFreeGamesAndSetOpenedFlag(n));
        } finally {
          se = !1;
        }
      }
    },
    upcomingEpicGames(t, e) {
      return ie({ epicCheck: e }).claimEpic ? (Array.isArray(t) ? t : []) : [];
    },
    async getFreeGamesAndSetOpenedFlag(t) {
      if (
        (await this.getFreeGamesList(),
        this.storeChecksThisRun > 0 &&
          this.unreachableStoresThisRun === this.storeChecksThisRun)
      ) {
        await S.alarms.create(Co, { delayInMinutes: ew });
        return;
      }
      await D("lastOpened", t);
    },
    async handleFirstClaimAlarm() {
      if (this.isRunInProgress || se) {
        await S.alarms.create(Se, { delayInMinutes: ur });
        return;
      }
      (await D(Tt, null), await this.checkIfActiveAndDue());
    },
    async handleUnlockAlarm() {
      if (this.isRunInProgress || se) {
        await S.alarms.create(Ee, { delayInMinutes: ur });
        return;
      }
      se = !0;
      try {
        const t = await Z([
          "active",
          "lastOpened",
          Tt,
          "futureGames",
          "epicCheck",
        ]);
        if (!Bn(t?.active) || So(t?.lastOpened, t?.[Tt], new Date())) return;
        if (this.isRunInProgress) {
          await S.alarms.create(Ee, { delayInMinutes: ur });
          return;
        }
        const e = this.upcomingEpicGames(t?.futureGames, t?.epicCheck);
        if (!tp(e, new Date())) {
          await this.scheduleUnlockCheck();
          return;
        }
        await this.getFreeGamesAndSetOpenedFlag(new Date().toISOString());
      } finally {
        se = !1;
      }
    },
    async scheduleUnlockCheck() {
      try {
        const t = await Z([
            "active",
            "claimFrequency",
            "futureGames",
            "epicCheck",
          ]),
          e = this.upcomingEpicGames(t?.futureGames, t?.epicCheck),
          n =
            !Bn(t?.active) || t?.claimFrequency === Mt.BROWSER_START
              ? null
              : zm(e, new Date());
        if (n === null) {
          await S.alarms.clear(Ee);
          return;
        }
        const i = await S.alarms.get(Ee);
        if (i && i.scheduledTime > Date.now() && i.scheduledTime <= n) return;
        await S.alarms.create(Ee, { when: n });
      } catch (t) {
        await R("scheduleUnlockCheck", t);
      }
    },
    async initializeAlarms() {
      await this.scheduleUnlockCheck();
      const t = await Z(["lastOpened", Tt]),
        e = t?.[Tt],
        n = typeof e == "string" ? Date.parse(e) : NaN;
      !t?.lastOpened &&
        !Number.isNaN(n) &&
        !(await S.alarms.get(Se)) &&
        (await S.alarms.create(Se, { when: Math.max(n, Date.now() + Aw) }));
      const i = await Z(["active", "claimFrequency", "claimHour"]);
      if (!Bn(i?.active)) {
        try {
          await S.alarms.clear(He);
        } catch {}
        return;
      }
      const r = i.claimFrequency || Mt.DAILY;
      if (r === Mt.BROWSER_START) {
        try {
          await S.alarms.clear(He);
        } catch {}
        return;
      }
      const a = r === Mt.DAILY && Eo(i.claimHour) !== null,
        s = a ? uw : ta[r];
      if (s > 0) {
        try {
          const o = await S.alarms.get(He),
            c = !a || (o && new Date(o.scheduledTime).getMinutes() === 0);
          if (o && o.periodInMinutes === s && c) return;
        } catch {}
        await S.alarms.create(
          He,
          a
            ? { when: Jm(new Date()).getTime(), periodInMinutes: s }
            : { periodInMinutes: s },
        );
      }
    },
    async getFreeGamesList(
      t = !1,
      e = () => this.runFreeGamesChecks(t),
      n = "scheduled",
    ) {
      ((this.isRunInProgress = !0),
        (this.storeChecksThisRun = 0),
        (this.unreachableStoresThisRun = 0),
        (this.runOutcomes = []),
        (this.claimTabsThisRun = 0),
        (this.listOnlyThisRun = !1),
        (this.isUserStartedRun = n !== "scheduled"),
        await D(On, null),
        await D("isClaiming", !0),
        await this.setBadgeText("…"),
        await $n(hw));
      try {
        (await e(),
          this.storeChecksThisRun > 0 &&
            this.unreachableStoresThisRun < this.storeChecksThisRun &&
            (await D(Ap, new Date().toISOString()),
            await this.endFirstClaimWait()));
      } finally {
        this.isUserStartedRun = !1;
        try {
          (await Vr().catch((i) => R("addListedClaims", i)),
            await this.scheduleUnlockCheck(),
            await this.showRunResult(),
            await this.notifyNewGames(),
            await G(
              `run (${n}${this.listOnlyThisRun ? ", list only" : ""}): ${this.describeRun()}`,
            ));
        } finally {
          ((this.isRunInProgress = !1), await D("isClaiming", !1));
        }
      }
    },
    async endFirstClaimWait() {
      try {
        const { firstClaimAt: t, welcomePending: e } = await Z([Tt, sr]);
        if (t == null && e !== !0) return;
        (await D(Tt, null),
          await D(sr, !1),
          await S.alarms.clear(Se),
          (await k("lastOpened")) ||
            (await D("lastOpened", new Date().toISOString())));
      } catch (t) {
        (console.error("endFirstClaimWait failed:", t),
          await R("endFirstClaimWait", t));
      }
    },
    describeRun() {
      const t = [...this.runOutcomes]
          .sort((i, r) => zo[i.platform] - zo[r.platform])
          .map(({ platform: i, outcome: r }) => `${i} ${r}`),
        e = t.length > 0 ? t.join(", ") : "no store checked",
        n = this.claimTabsThisRun;
      return n > 0 ? `${e}; ${n} claim ${n === 1 ? "tab" : "tabs"}` : e;
    },
    async runFreeGamesChecks(t = !1) {
      const {
          steamCheck: e,
          epicCheck: n,
          fabCheck: i,
          gogCheck: r,
          indieGalaCheck: a,
          primeGamingCheck: s,
          indieGalaWheelCheck: o,
          [ae]: c,
        } = await Z([
          "steamCheck",
          "epicCheck",
          "fabCheck",
          "gogCheck",
          "indieGalaCheck",
          "primeGamingCheck",
          "indieGalaWheelCheck",
          ae,
        ]),
        l = ie({
          steamCheck: e,
          epicCheck: n,
          fabCheck: i,
          gogCheck: r,
          indieGalaCheck: a,
          primeGamingCheck: s,
        });
      this.listOnlyThisRun = Mn(c);
      const u = async () =>
          !this.listOnlyThisRun && !(await this.readListOnly()),
        d = await this.readGrantedAccess(),
        { claimSteam: h, claimEpic: y } = l,
        p = l.claimFab && z("fabCheck", d),
        f = l.claimGog && z("gogCheck", d),
        m = z("indieGalaCheck", d),
        w = l.claimIndieGala && m,
        b = w && o === !0 && z("indieGalaWheelCheck", d),
        E = l.claimPrimeGaming && z("primeGamingCheck", d);
      await Wn;
      const I = (N) => async (v) => {
        (console.error(`${N} failed:`, v), await R(N, v));
      };
      await Promise.all([
        this.runStoreCheck(A.Epic, y, async () =>
          this.getEpicGamesList(y && (await u()), t, y),
        ).catch(I("Epic track")),
        this.runOtherStores(
          {
            claimSteam: h,
            claimFab: p,
            claimGog: f,
            spinWheel: b,
            canReachIndieGala: m,
            claimIndieGala: w,
            claimPrimeGaming: E,
          },
          t,
          u,
        ).catch(I("other stores track")),
      ]);
    },
    async runOtherStores(t, e, n) {
      const {
        claimSteam: i,
        claimFab: r,
        claimGog: a,
        spinWheel: s,
        canReachIndieGala: o,
        claimIndieGala: c,
        claimPrimeGaming: l,
      } = t;
      if (
        (i && (await this.checkSteam(e, n)),
        r &&
          (await this.runStoreCheck(A.Fab, !0, async () =>
            this.getFabGamesList(await n(), e),
          )),
        a)
      )
        try {
          await this.checkGog(e, await n());
        } catch (u) {
          (console.error("checkGog failed:", u), await R("checkGog", u));
        }
      try {
        await this.checkIndieGalaWheel(s && (await n()));
      } catch (u) {
        (console.error("checkIndieGalaWheel failed:", u),
          await R("checkIndieGalaWheel", u));
      }
      o &&
        (await this.runStoreCheck(
          A.IndieGala,
          c,
          async () => this.getIndieGalaGamesList(c && (await n()), e),
          Hi,
        ));
      try {
        await this.checkPrimeGaming(l, e, await n());
      } catch (u) {
        l
          ? await this.recordStoreFailure(A.PrimeGaming, u)
          : console.error("checkPrimeGaming failed:", u);
      }
    },
    async checkSteam(t, e) {
      const n = await k(Ui),
        i = t ? null : Ch(n, new Date());
      if (i) {
        await ue(
          `${A.Steam}: refused a check, so not asked again before ${i.toISOString()}`,
          Je,
        );
        return;
      }
      await this.runStoreCheck(
        A.Steam,
        !0,
        async () => {
          try {
            await this.getSteamGamesList(await e(), t);
          } catch (r) {
            throw (
              r instanceof ze && (await D(Ui, new Date().toISOString())),
              r
            );
          }
          n != null && (await D(Ui, null));
        },
        Ts,
      );
    },
    async runStoreCheck(t, e, n, i) {
      try {
        (await n(), e && (await this.recordStoreOk(t)));
      } catch (r) {
        if (!e) {
          Xs(`${t} check`, r);
          return;
        }
        await this.recordStoreFailure(t, r);
        const a = r instanceof ze && t !== A.Steam;
        if (!i || (Ke(r) === "network" && !a)) return;
        try {
          await this.openTabAndSendActionToContent(i, "getFreeGames");
        } catch (s) {
          (console.error(`${t} fallback tab failed:`, s),
            await R(`${t} fallback tab`, s));
        }
      }
    },
    async unlessRunning(t) {
      if (!this.isRunInProgress) {
        this.isRunInProgress = !0;
        try {
          await t();
        } finally {
          this.isRunInProgress = !1;
        }
      }
    },
    async recordStoreOk(t, e = "OK") {
      (this.storeChecksThisRun++,
        (this.runOutcomes = [...this.runOutcomes, { platform: t, outcome: e }]),
        await Ue(t));
    },
    async recordStoreFailure(t, e) {
      Xs(`${t} check`, e);
      const n = Ke(e);
      if (!n) return this.recordStoreOk(t, "signed out");
      (this.storeChecksThisRun++,
        (this.runOutcomes = [...this.runOutcomes, { platform: t, outcome: n }]),
        n === "network" && this.unreachableStoresThisRun++);
      const i = e instanceof Error ? e.message : String(e);
      (await be(t, n, e instanceof jn ? { key: e.detailKey } : i),
        n === "action" && (await this.showProblemBadge()));
    },
    async settleRefusedCheck(t) {
      const e = await k(It(t, "check"));
      ee(e)?.problem === "network" &&
        (await Ue(t),
        await G(
          `${t}: refused the background's check, but listed its games in a tab`,
        ),
        this.isRunInProgress || (await this.showRunResult()));
    },
    async showProblemBadge() {
      (await $n(Go), await this.setBadgeText("!"));
    },
    async showRunResult() {
      try {
        const t = gp(await this.readRunResult());
        (await $n(t.color), await this.setBadgeText(t.text));
      } catch (t) {
        (console.error("showRunResult failed:", t),
          await R("showRunResult", t));
      }
    },
    async readRunResult() {
      const t = await this.readGrantedAccess(),
        e = Nn(await Z([...Rn]), t),
        n = await Z([
          ...e.flatMap((s) => [It(s, "check"), It(s, "claim"), rt[s]]),
          "counter",
          Ln,
          ae,
          Ct,
          ln,
          cr,
        ]),
        i = Mn(n[ae]),
        r = new Date();
      return {
        needsYou:
          e.some((s) =>
            wp(
              n[It(s, "check")] ?? null,
              n[It(s, "claim")] ?? null,
              n[rt[s]] ?? null,
              qp(i, n[cr], s, r),
            ),
          ) ||
          (e.includes(A.PrimeGaming) && bp(n[Ct], t)) ||
          yp(n[ln]),
        claimedSinceSeen: mp(n.counter, n[Ln]),
        listOnly: i,
        waitingCount: i ? await this.countWaitingGames(e) : 0,
      };
    },
    async countWaitingGames(t) {
      const e = await this.readSkipRules();
      return pp(await Fe(t)).filter((n) => Fn(n, e) === null).length;
    },
    async notifyNewGames() {
      try {
        const t = await Z([Qe, Ye]);
        if (t[Qe] !== !0) return;
        const e = await this.readNoticeableGames(),
          n = Tp(e, t[Ye]);
        (n.length > 0 &&
          (await this.mayNotify()) &&
          (await S.notifications.create({
            type: "basic",
            iconUrl: S.runtime.getURL("/icon/128.png"),
            title: Lg("newGamesNoticeTitle", n.length),
            message: Bp(n),
          })),
          await D(Ye, Oo(t[Ye], e)));
      } catch (t) {
        (console.error("notifyNewGames failed:", t),
          await R("notifyNewGames", t));
      }
    },
    async mayNotify() {
      return S.permissions.contains({ permissions: [Gp] });
    },
    async readNoticeableGames() {
      const t = Nn(await Z([...Rn]), await this.readGrantedAccess()),
        e = await this.readSkipRules();
      return Fp(await Fe(t), (n) => Fn(n, e) !== null);
    },
    async handleNotifySwitch(t) {
      try {
        const e =
          t && !this.isRunInProgress
            ? Oo(null, await this.readNoticeableGames())
            : null;
        await D(Ye, e);
      } catch (e) {
        (console.error("handleNotifySwitch failed:", e),
          await R("handleNotifySwitch", e));
      }
    },
    async completePendingNotificationsRequest() {
      try {
        const t = await k(No);
        if (!Rp(t, await this.mayNotify(), new Date())) return;
        (await D(Qe, !0), await D(No, null));
      } catch (t) {
        (console.error("completePendingNotificationsRequest failed:", t),
          await R("completePendingNotificationsRequest", t));
      }
    },
    async handleCounterChange() {
      this.isRunInProgress || (await this.showRunResult());
    },
    fetchStore(t, e) {
      const n = e?.signal ?? AbortSignal.timeout(this.storeRequestTimeoutMs);
      return Zt(t, { ...e, signal: n });
    },
    storeRequestTimeoutMs: rw,
    async claimGames(
      t,
      e = async () => !0,
      { pickedByUser: n = !1, beforeOpen: i } = {},
    ) {
      if (t.length === 0) return;
      const r = t.some((u) => u.platform === A.Epic);
      !n && r && (await this.pickQueue);
      const a = r ? A.Epic : t[0].platform,
        s = Array.from(new Map(t.map((u) => [u.link, u])).values()),
        o = !n && s.length >= 2,
        c = async () =>
          !n && (await this.readListOnly()) ? "list only" : null,
        l = async () => (await c()) ?? ((await e()) ? null : "signed out");
      try {
        for (let u = 0; u < s.length; u++) {
          const d = s[u],
            h = u === 0 ? await c() : await this.readyForNextClaim(l),
            y =
              !h && d.platform === A.Epic
                ? await this.waitForEpicTurn(u === 0 ? c : l)
                : null,
            p = h ?? y?.stop ?? null;
          if (p) {
            await G(`${d.platform}: ${Xo[p]}; ${s.length - u} not opened`);
            break;
          }
          let f;
          try {
            (n ||
              (this.claimTabsThisRun++,
              o &&
                this.takeClaimProgress(a, r) &&
                (await D(On, { current: u + 1, total: s.length }))),
              await i?.(d),
              (f = await this.openClaimTab(d)));
          } finally {
            y && (this.epicCheckoutHolder = f ?? null);
          }
          y &&
            f !== void 0 &&
            (await this.waitForEpicCheckout(
              f,
              d.link,
              y.note,
              n || this.isUserStartedRun,
            ));
        }
      } finally {
        o &&
          this.claimProgressHolder === a &&
          ((this.claimProgressHolder = null), await D(On, null));
      }
    },
    takeClaimProgress(t, e) {
      return (
        (e || this.claimProgressHolder === null) &&
          (this.claimProgressHolder = t),
        this.claimProgressHolder === t
      );
    },
    async openClaimTab(t) {
      try {
        return await this.openTabAndSendActionToContent(
          dl(t.link),
          "claimGames",
        );
      } catch (e) {
        console.error(
          `claimGames: failed to claim "${t.title}" (${t.link})`,
          e,
        );
        return;
      }
    },
    async readyForNextClaim(t) {
      const e = await t();
      return e || (await this.wait(Qp), t());
    },
    async waitForEpicTurn(t) {
      const e = { slot: 0, window: 0, spacing: 0 },
        n = {};
      try {
        for (;;) {
          const i = await t();
          if (i) return { stop: i, note: "" };
          await this.freeEpicSlotOfClosedTab();
          const r = await this.readEpicOrders(),
            a = this.now(),
            s =
              this.epicCheckoutHolder === null
                ? this.epicPacingWait(r, a)
                : { waitMs: Bt, reason: "slot" };
          if (s.waitMs <= 0 || s.reason === null) {
            this.epicCheckoutHolder = "opening";
            const c = Uo(this.lastEpicCheckoutEndedAt, a);
            return {
              stop: null,
              note: xo({
                slotWaitedMs: e.slot,
                windowWaitedMs: e.window,
                sinceCheckoutMs: c,
                ordersInWindow: r.length,
              }),
            };
          }
          s.reason === "window"
            ? await this.showEpicWindowWait(n, a + s.waitMs)
            : await this.endEpicWindowWait(n);
          const o = Math.min(s.waitMs, Bt);
          (await jp(
            o,
            () => this.keepWorkerAlive(),
            (c) => this.wait(c),
          ),
            (e[s.reason] += o));
        }
      } finally {
        await this.endEpicWindowWait(n);
      }
    },
    epicPacingWait(t, e) {
      return (
        this.lastEpicCheckoutEndedAt !== null &&
          this.lastEpicCheckoutEndedAt > e &&
          (this.lastEpicCheckoutEndedAt = e),
        Jp({
          orders: t,
          lastCheckoutEndedAt: this.lastEpicCheckoutEndedAt,
          now: e,
        })
      );
    },
    async showEpicWindowWait(t, e) {
      this.epicWindowWaitEnds.get(t) !== e &&
        (this.epicWindowWaitEnds.set(t, e), await this.storeEpicNextClaimAt());
    },
    async endEpicWindowWait(t) {
      this.epicWindowWaitEnds.delete(t) && (await this.storeEpicNextClaimAt());
    },
    async clearStoredEpicWait() {
      try {
        if ((await k(ko)) === null) return;
      } catch (t) {
        await R("clearStoredEpicWait", t);
      }
      await this.storeEpicNextClaimAt();
    },
    async storeEpicNextClaimAt() {
      const t = this.now(),
        e = [...this.epicWindowWaitEnds.values()].filter((n) => n > t);
      await D(ko, e.length === 0 ? null : Math.min(...e)).catch((n) =>
        R("storeEpicNextClaimAt", n),
      );
    },
    async freeEpicSlotOfClosedTab() {
      const t = this.epicCheckoutHolder;
      typeof t == "number" &&
        !(await this.isTabOpen(t)) &&
        this.endEpicCheckout(t, "closed");
    },
    async waitForEpicCheckout(t, e, n, i) {
      (this.epicClaimWaitNotes.set(t, n), this.syncTabRemovalListener());
      let r = null;
      try {
        r = await this.waitForEpicClaimTab(t, e, i);
      } finally {
        r !== "released" &&
          (this.epicClaimWaitNotes.delete(t),
          this.endEpicCheckout(t, r),
          this.syncTabRemovalListener());
      }
    },
    endEpicCheckout(t, e) {
      (this.epicCheckoutHolder === t && (this.epicCheckoutHolder = null),
        this.epicCheckoutTabs.delete(t) &&
          e === "closed" &&
          (this.lastEpicCheckoutEndedAt = this.now()));
    },
    async waitForEpicClaimTab(t, e, n) {
      n && this.userStartedClaimTabs.add(t);
      try {
        return await this.waitForClaimTabToClose(t, e);
      } finally {
        this.userStartedClaimTabs.delete(t);
      }
    },
    async waitForClaimTabToClose(t, e) {
      const n = () => this.epicGateTabs.has(t),
        i = await Ho(
          async () => !n() && (await this.isTabOpen(t)),
          (r) => this.wait(r),
        );
      return i === "closed" && n()
        ? (await G(
            `${A.Epic} claim ${W(e)}: waits for the user at a gate, so the next game goes on`,
          ),
          "released")
        : (i === "timed out" && (await this.logClaimTabStillOpen(e)), i);
    },
    async logClaimTabStillOpen(t) {
      const e = Mo / 6e4;
      await G(
        `${A.Epic} claim ${W(t)}: tab still open after ${e} minutes, so the next claim goes on`,
      );
    },
    async isTabOpen(t) {
      try {
        return (await S.tabs.get(t)) != null;
      } catch {
        return !1;
      }
    },
    async keepWorkerAlive() {
      try {
        await S.runtime.getPlatformInfo();
      } catch {}
    },
    async readSkipRules() {
      const [t, e] = await Promise.all([Z([...sm]), this.readGrantedAccess()]);
      return lm(t, z(zi, e));
    },
    steamTraitLookups(t, e) {
      const n = (i) => this.fetchStore(i);
      return {
        ...(t.minPositivePercent !== null && { rating: (i) => Qg(i, n) }),
        ...(t.aiDisclosed && { aiDisclosures: (i) => zg(i, e, n) }),
      };
    },
    async withoutSkipped(t, e, n) {
      const i = e.map((r) => Fn(r, n)).filter((r) => r !== null);
      if (i.length > 0) {
        const r = [...new Set(i.map(Am))].join(", "),
          a = `${t}: ${i.length} ${i.length === 1 ? "game" : "games"} skipped by your rules (${r})`;
        await ue(a, Je);
      }
      return e.filter((r) => Fn(r, n) === null);
    },
    async withSteamTraitsLogged(t, e, n) {
      const i = this.steamTraitLookups(await this.readSkipRules(), n ?? "US"),
        { games: r, failures: a } = await am(t, e, i);
      for (const s of a)
        await G(`${A.Steam}: ${s}, so no game was skipped for it`);
      return r;
    },
    async storeSteamPageList(t, e) {
      const n = (await k("steamGames")) || [],
        i = await this.withSteamTraitsLogged(t, n, e);
      return (
        await D("steamGames", ri(i, n)),
        await this.setAsideStaleSteamWarning(i),
        i
      );
    },
    keyFlowDeps() {
      return {
        openTab: async (t, e, n) => {
          await this.openTabAndSendActionToContent(t, e, n);
        },
        fetchImpl: (t, e) => this.fetchStore(t, e),
        wait: (t) => this.wait(t),
      };
    },
    async steamRegisterKey(t) {
      const [e] = await S.scripting.executeScript({
        target: { tabId: t },
        world: "MAIN",
        func: ug,
      });
      return e?.result === !0;
    },
    async steamAddFreeLicense(t, e, n) {
      let i;
      try {
        const [r] = await S.scripting.executeScript({
          target: { tabId: t },
          world: "MAIN",
          args: [e],
          func: Fh,
        });
        i = Th(r?.result);
      } catch (r) {
        (await R("steamAddFreeLicense", r), (i = "failed"));
      }
      return i !== "failed" || !(await this.isSteamGameOwned(n))
        ? i
        : (await G(
            `${A.Steam} claim ${W(n)}: Add to Account failed, but the game is in the library`,
          ),
          "sent");
    },
    async isSteamGameOwned(t) {
      const e = Ge(t);
      if (e === null) return !1;
      for (const n of [0, Ml]) {
        n > 0 && (await this.wait(n));
        const i = await this.loadSteamOwnedApps();
        if (i === null) return !1;
        if (i.has(e)) return !0;
      }
      return !1;
    },
    async steamPassAgeCheck(t) {
      const [e] = await S.scripting.executeScript({
        target: { tabId: t },
        world: "MAIN",
        func: Ph,
      });
      return _h(e?.result);
    },
    async openTabAndSendActionToContent(t, e, n) {
      const i = await S.tabs.create({ url: t, active: !1 });
      if (!i || !i.id) return;
      const r =
        n === void 0
          ? { target: "content", action: e }
          : { target: "content", action: e, data: n };
      try {
        (await this.waitForTabToLoad(i.id),
          t.includes("amazon.") && (await this.noteLunaSite(i.id)));
        try {
          await this.sendMessageWithRetry(i.id, r);
        } catch {
          await this.sendToLandedPage(i.id, t, r);
        }
        return i.id;
      } catch (a) {
        throw (
          await this.logUnansweredTab(t, e, i.id, a),
          await S.tabs.remove(i.id).catch(() => {}),
          a
        );
      }
    },
    async sendToLandedPage(t, e, n) {
      (await this.waitForTabToLoad(t),
        e.includes("amazon.") && (await this.noteLunaSite(t)));
      const i = await S.tabs.get(t).then(
          (a) => a?.url,
          () => {},
        ),
        r = Sp(i);
      (r &&
        (await S.scripting
          .executeScript({
            target: { tabId: t, allFrames: Ie[r].allFrames },
            files: [`content-scripts/${r}.js`],
          })
          .catch((a) =>
            console.warn(`Adding the ${r} script to tab ${t} failed:`, a),
          )),
        await this.sendMessageWithRetry(t, n));
    },
    async logUnansweredTab(t, e, n, i) {
      const r = await S.tabs.get(n).then(
          (c) => c?.url,
          () => {},
        ),
        a = W(t),
        s = r && W(r) !== a ? `; it was on ${W(r)}` : "",
        o = i instanceof Error ? i.message : String(i);
      await G(`${e} tab for ${a} got no answer${s} (${o})`);
    },
    async noteLunaSite(t) {
      try {
        const e = Dr((await S.tabs.get(t)).url);
        e && (await D(Ct, e));
      } catch (e) {
        console.warn("Reading a tab's Luna site failed:", e);
      }
    },
    async sendMessageWithRetry(t, e, n = 10, i = 300) {
      for (let r = 0; r < n; r++)
        try {
          return await S.tabs.sendMessage(t, e);
        } catch (a) {
          if (r === n - 1)
            throw (
              console.error(
                `sendMessageWithRetry: content script unreachable in tab ${t}`,
                a,
              ),
              a
            );
          await this.wait(i);
        }
    },
    answerMessage(t, e) {
      const n = this.receiveMessage(t, e);
      return gw(t) ? (n.catch(() => {}), Promise.resolve(void 0)) : n;
    },
    async receiveMessage(t, e) {
      try {
        return await this.handleMessage(t, e);
      } catch (n) {
        throw (await R(`message "${nn(String(t?.action), 40)}"`, n), n);
      }
    },
    async handleMessage(t, e) {
      if (t.target === "background" && !(mw.has(t.action) && pw(e)))
        if (t.action === "claim")
          await this.unlessRunning(() =>
            this.getFreeGamesList(!0, void 0, "Claim now"),
          );
        else if (t.action === "refreshProviders") {
          const n = t.data?.providerIds;
          if (!Array.isArray(n) || !n.every((i) => typeof i == "string"))
            return;
          await If({
            registry: Ps,
            requestedIds: n,
            enabled: async (i) => (await k(i)) === !0,
            cached: (i) => k(i),
            granted: await this.readGrantedAccess(),
            fetchers: {
              "itch.io": cf,
              "itch.io-assets": lf,
              gamerpower: hf,
              "indie-game-bundles": mf,
              "kenney-assets": wf,
              "poly-haven": Sf,
            },
            save: (i, r) => D(i, r),
            reportFailure: (i, r) => R(`provider "${i}" discovery`, r),
          });
        } else if (t.action === "retryEpicClaim")
          await this.unlessRunning(() => this.retryEpicClaim());
        else if (t.action === "dismissHealthWarning")
          await this.dismissHealthWarning(t.data?.platform, t.data?.at);
        else if (t.action === "claimListedGame")
          await this.claimListedGame(t.data);
        else if (t.action === "claimFreeGames") {
          const i = (
              Array.isArray(t.data?.freeGames) ? t.data.freeGames : []
            ).filter((h) => li(h?.platform, h?.link)),
            r = i.filter((h) => h.platform === A.IndieGala);
          r.length > 0 && (await this.storeIndieGalaList(r));
          const a = i.filter((h) => h.platform === A.Steam),
            s = typeof t.data?.country == "string" ? t.data.country : null,
            o = a.length > 0 ? await this.storeSteamPageList(a, s) : [];
          if (
            (r.length > 0 && (await this.settleRefusedCheck(A.IndieGala)),
            a.length > 0 && (await this.settleRefusedCheck(A.Steam)),
            t.data?.loggedIn === !1)
          )
            return;
          if (await this.readListOnly()) {
            const h = i.length;
            await G(
              `list only: ${h} ${h === 1 ? "game a store page listed was" : "games a store page listed were"} not claimed`,
            );
            return;
          }
          const c = await this.filterAccessibleGames(
              i.filter((h) => h.platform !== A.Steam),
            ),
            l = c.filter((h) => h.platform === A.IndieGala),
            d = [
              ...(await this.withoutSkipped(
                A.Steam,
                o,
                await this.readSkipRules(),
              )),
              ...c.filter((h) => h.platform !== A.IndieGala),
            ];
          (l.length > 0 && (await this.claimIndieGalaFreebies(l)),
            d.length > 0 && (await this.claimGames(d)));
        } else if (t.action === "indieGalaClaimResult") {
          const n = Ff(t.data?.outcome);
          n && (await this.recordIndieGalaClaimReport(n, e?.url));
        } else if (t.action === "steamAddFreeLicense") {
          const n = Number(t.data?.subId),
            i = e?.tab?.id,
            r = e?.url;
          return i == null ||
            !r?.startsWith("https://store.steampowered.com/") ||
            !Number.isInteger(n)
            ? "failed"
            : this.steamAddFreeLicense(i, n, r);
        } else if (t.action === "steamPassAgeCheck") {
          const n = e?.tab?.id;
          if (n == null || !Nh(e?.url)) return "failed";
          const i = await this.steamPassAgeCheck(n);
          return (
            await G(
              `${A.Steam} claim ${W(e?.url)}: ${i === "sent" ? "answered Steam's age check" : `Steam's age check not answered (${i})`}`,
            ),
            i
          );
        } else if (t.action === "updateFrequency")
          await this.initializeAlarms();
        else if (t.action === "updateActive")
          (await this.initializeAlarms(), await this.checkIfActiveAndDue());
        else if (t.action === "recheckLogins") await this.recheckLogins();
        else if (t.action === "reportHealth") {
          const n = t.data?.platform;
          if (!n) return;
          const i = W(e?.url),
            r = this.claimNote(e?.tab?.id, t.data?.note),
            a =
              n === A.PrimeGaming && typeof t.data.offerUrl == "string"
                ? t.data.offerUrl
                : void 0;
          if (t.data?.problem === void 0) {
            (await Ue(n, new Date(), "claim", a && re(n, a)),
              await G(`${n} claim ${i}: OK${r ? ` (${r})` : ""}`),
              this.isRunInProgress || (await this.showRunResult()));
            return;
          }
          const s = xf(t.data.problem);
          if (!s) return;
          (a && (await this.stampPrimeReport(a)),
            await this.recordClaimProblem(
              n,
              s,
              Qf(t.data?.detailKey),
              r,
              a ?? e?.url,
            ));
        } else if (t.action === "primeClaimNotTried")
          typeof t.data?.offerUrl == "string" &&
            (await this.stampPrimeReport(t.data.offerUrl));
        else if (t.action === "bringTabToFront") await this.showCheckTab(e);
        else {
          if (t.action === "fabCheckoutTask")
            return this.giveFabCheckoutTask(e);
          if (t.action === "fabCheckoutStarted") {
            const n = this.fabCheckoutTabOf(e);
            n !== null && this.epicCheckoutTabs.add(n);
          } else if (t.action === "fabCheckoutCaptcha") {
            if (this.fabCheckoutTabOf(e) === null) return;
            (await be(
              A.Fab,
              "captcha",
              { key: "healthEpicCaptcha" },
              new Date(),
              "claim",
            ),
              await this.showProblemBadge(),
              await this.showCheckTab(e));
          } else if (t.action === "fabCheckoutEnd") {
            const n = this.fabCheckoutTabOf(e),
              i = ag(t.data);
            n !== null && i && this.fabCheckouts.get(n)?.settle(i);
          } else if (t.action === "epicGateWaiting") {
            const n = e?.tab;
            if (n?.id == null) return;
            (this.epicGateTabs.add(n.id),
              this.tabsAtGate.add(n.id),
              this.syncTabRemovalListener(),
              this.epicCheckoutHolder === n.id &&
                ((this.epicCheckoutHolder = null),
                this.gateCheckoutWatches.delete(n.id)));
            const i = t.data?.hasBeenVisible !== !0 && t.data?.wasShown !== !0,
              r = t.data?.since;
            typeof r == "number" &&
              Number.isFinite(r) &&
              (this.gateWarningSince = new Map(this.gateWarningSince).set(
                n.id,
                r,
              ));
            const a = await this.showToUser(n.id, n.windowId, i);
            return (
              await this.keepGateWarning(n.id, e?.url, r, t.data?.note),
              {
                place: a,
                isWarningSetAside: this.gateWarningsSetAside.has(n.id),
              }
            );
          } else if (t.action === "epicGateLeft") {
            const n = e?.tab?.id;
            if (n == null) return;
            (await G(
              `${A.Epic} claim ${W(e?.url)}: the user left the page at Epic's gate`,
            ),
              await this.leaveGate(n));
          } else if (t.action === "epicCheckoutTurn") {
            const n = e?.tab?.id;
            return n == null
              ? void 0
              : (await this.stopNeedingUser(n),
                this.answerCheckoutTurn(n, e?.url));
          } else if (t.action === "showStalledCheckout") {
            const n = e?.tab;
            return n?.id == null || n.windowId == null
              ? "left"
              : this.showStalledCheckout(n.id, n.windowId);
          } else if (t.action === "epicClaimSignedOut")
            await this.recordEpicClaimSignedOut(e?.url, "");
          else if (t.action === "epicClaimPageLeft")
            (e?.tab?.id != null && (await this.stopNeedingUser(e.tab.id)),
              await this.handleEpicPageLeft(
                e?.tab?.id,
                e?.url,
                Vs(t.data?.note),
              ));
          else if (t.action === "epicClaimUnavailable") {
            const n = e?.url,
              i = n ? pt(n) : null;
            if (!i) return;
            (await this.addEpicProductKey(le, i),
              await G(
                `${A.Epic} claim ${W(n)}: not available in this account's region or platform, so not tried again while it's free`,
              ));
          } else if (t.action === "claimConfirmed") {
            const n = Zl(t.data);
            return n ? (await ci(n, e?.url), !0) : !1;
          } else if (t.action === "epicClaimNoProductPage")
            await G(
              `${A.Epic} claim ${W(e?.url)}: no product page, so tried again tomorrow`,
            );
          else if (t.action === "epicClaimPageError") {
            const n = t.data?.afterReload === !0 ? ", also after a reload" : "";
            await G(
              `${A.Epic} claim ${W(e?.url)}: Epic showed its "content unavailable" page${n}, so it is tried again later`,
            );
          } else if (t.action === "epicClaimNotFree")
            await G(
              `${A.Epic} claim ${W(e?.url)}: Epic's checkout showed a price, so no order was placed and it is tried again`,
            );
          else if (t.action === "epicClaimPriced")
            await G(
              `${A.Epic} claim ${W(e?.url)}: Epic's page sells it (no free "Get"), so it is tried again`,
            );
          else if (t.action === "steamClaimNoFreeOffer")
            await G(
              `${A.Steam} claim ${W(e?.url)}: no free offer on its page, so not claimed`,
            );
          else if (t.action === "epicCheckoutStarted") {
            const n = e?.tab?.id;
            n != null && this.epicCheckoutTabs.add(n);
          } else if (t.action === "epicOrderPlaced")
            await this.recordEpicOrder();
          else if (t.action === "epicClaimed") {
            const n = e?.url ? pt(e.url) : null;
            n &&
              (await this.addEpicProductKey(Kt, n),
              await Vr().catch((i) => R("addListedClaims", i)));
          } else {
            if (t.action === "pendingRedemption")
              return await this.changePendingRedemptions(t.data);
            if (t.action === "wheelSignedOut")
              (await D("indieGalaWheelLastCheck", null),
                await dt(A.IndieGala, !1));
            else if (t.action === "wheelSpun")
              (await Sg(String(t.data?.label ?? ""), this.keyFlowDeps())) ===
                "pending" && (await this.showProblemBadge());
            else if (t.action === "giftKeysRead") {
              const n = e?.url;
              if (!yg(n)) return;
              (await kg(n, wg(t.data?.keys), this.keyFlowDeps())) &&
                (await this.showProblemBadge());
            } else if (t.action === "steamRegisterKey") {
              const n = e?.tab?.id;
              if (n != null && e?.url?.startsWith(no))
                return this.steamRegisterKey(n);
            } else if (t.action === "steamKeyResult") {
              const n = pg(t.data);
              n &&
                (await so(n)) === "pending" &&
                (await this.showProblemBadge());
            } else if (t.action === "closeTab") {
              const n = e?.tab?.id;
              if (n != null) {
                await this.returnFromStalledCheckout(n, e?.tab?.active === !0);
                try {
                  await S.tabs.remove(n);
                } catch {}
              }
            }
          }
        }
    },
    async showStalledCheckout(t, e) {
      if (
        !this.userStartedClaimTabs.has(t) &&
        !(await this.isBrowserInBackground())
      )
        return "left";
      try {
        const [n] = await S.tabs.query({ active: !0, windowId: e });
        return n?.id != null && n.id !== t && this.isWaitingForUser(n.id)
          ? "left"
          : (n?.id != null &&
              n.id !== t &&
              this.stalledCheckoutReturnTabs.set(t, n.id),
            await S.tabs.update(t, { active: !0 }),
            "shown");
      } catch (n) {
        return (console.warn("showStalledCheckout failed:", n), "left");
      }
    },
    async answerCheckoutTurn(t, e) {
      await this.freeEpicSlotOfClosedTab();
      const n = await this.readEpicOrders(),
        i = this.now(),
        r = this.epicCheckoutHolder,
        a =
          r !== null && r !== t
            ? { waitMs: Bt, reason: "slot" }
            : this.epicPacingWait(n, i),
        s = Yp(this.gateTurnWaits.get(t), i);
      return a.waitMs <= 0 || a.reason === null
        ? ((this.epicCheckoutHolder = t),
          this.gateTurnWaits.delete(t),
          this.epicClaimWaitNotes.set(
            t,
            xo({
              slotWaitedMs: s.slotMs,
              windowWaitedMs: s.windowMs,
              sinceCheckoutMs: Uo(this.lastEpicCheckoutEndedAt, i),
              ordersInWindow: n.length,
            }),
          ),
          this.syncTabRemovalListener(),
          this.watchGateCheckout(t, e),
          await this.endEpicWindowWait(t),
          { waitMs: 0 })
        : (this.gateTurnWaits.set(t, { ...s, reason: a.reason }),
          this.syncTabRemovalListener(),
          a.reason === "window"
            ? await this.showEpicWindowWait(t, i + a.waitMs)
            : await this.endEpicWindowWait(t),
          { waitMs: a.waitMs });
    },
    changeFront(t) {
      const e = this.frontChanges.then(t);
      return ((this.frontChanges = e.catch(() => {})), e);
    },
    showToUser(t, e, n) {
      return this.changeFront(async () =>
        this.tabInFront === t ||
        (await this.passOverFrontIfDone(), this.tabInFront === t)
          ? "shown"
          : this.tabInFront !== null
            ? (this.tabsToShow.some((i) => i.tabId === t) ||
                (this.tabsToShow = [
                  ...this.tabsToShow,
                  { tabId: t, windowId: e },
                ]),
              "queued")
            : ((this.tabInFront = t),
              n && (await this.bringTabToFront(t, e)),
              "shown"),
      );
    },
    async passOverFrontIfDone() {
      const t = this.tabInFront;
      t === null ||
        (await this.isStillWaitingForUser(t)) ||
        ((this.tabInFront = null), await this.showNextTabNow());
    },
    async showNextTabNow() {
      for (; this.tabsToShow.length > 0; ) {
        const [t, ...e] = this.tabsToShow;
        if (
          ((this.tabsToShow = e), await this.isStillWaitingForUser(t.tabId))
        ) {
          ((this.tabInFront = t.tabId),
            await this.bringTabToFront(t.tabId, t.windowId));
          return;
        }
      }
    },
    async isStillWaitingForUser(t) {
      let e;
      try {
        e = (await Zn(S.tabs.get(t), lr)).url;
      } catch {
        return !1;
      }
      if (!this.isWaitingForUser(t)) return !1;
      const n = this.tabsAtCheck.get(t);
      return n == null || e === void 0 || W(e) === n
        ? !0
        : (this.forgetCheckTab(t), !1);
    },
    forgetCheckTab(t) {
      this.tabsAtCheck.has(t) &&
        ((this.tabsAtCheck = new Map(
          [...this.tabsAtCheck].filter(([e]) => e !== t),
        )),
        this.syncTabRemovalListener());
    },
    isWaitingForUser(t) {
      return this.tabsAtGate.has(t) || this.tabsAtCheck.has(t);
    },
    setGateWarningsAside(t, e) {
      if (t !== A.Epic) return;
      const n = e === void 0 ? 1 / 0 : Date.parse(e),
        i = [...this.tabsAtGate].filter(
          (r) => (this.gateWarningSince.get(r) ?? 1 / 0) <= n,
        );
      i.length !== 0 &&
        (this.gateWarningsSetAside = new Set([
          ...this.gateWarningsSetAside,
          ...i,
        ]));
    },
    claimNote(t, e) {
      const n = t == null ? void 0 : this.epicClaimWaitNotes.get(t),
        i = Vs(e);
      return n === void 0 ? i : Zp(n, i, Ji);
    },
    async keepGateWarning(t, e, n, i) {
      if (
        !(
          this.gateWarningsSetAside.has(t) ||
          typeof n != "number" ||
          !Number.isFinite(n)
        )
      )
        try {
          const r = await ng(
            A.Epic,
            "claim",
            {
              problem: "action",
              detailKey: "healthEpicGate",
              note: this.claimNote(t, i),
              game: re(A.Epic, e),
            },
            new Date(n),
          );
          (r === "setAside" &&
            (this.gateWarningsSetAside = new Set(this.gateWarningsSetAside).add(
              t,
            )),
            r === "recorded" &&
              !this.isRunInProgress &&
              (await this.showRunResult()));
        } catch (r) {
          await R("keepGateWarning", r);
        }
    },
    syncTabRemovalListener() {
      const t =
          this.epicClaimWaitNotes.size > 0 ||
          this.gateTurnWaits.size > 0 ||
          this.epicGateTabs.size > 0 ||
          this.tabsAtCheck.size > 0,
        e = this.tabRemovalListener;
      if (t && e === null) {
        const n = (i) => {
          this.handleTabRemoved(i);
        };
        ((this.tabRemovalListener = n), S.tabs.onRemoved.addListener(n));
      } else
        !t &&
          e !== null &&
          (S.tabs.onRemoved.removeListener(e),
          (this.tabRemovalListener = null));
    },
    async watchGateCheckout(t, e) {
      if (this.gateCheckoutWatches.has(t)) return;
      const n = {};
      this.gateCheckoutWatches.set(t, n);
      const i = () => this.gateCheckoutWatches.get(t) === n;
      try {
        const r = await Ho(
          async () => i() && (await this.isTabOpen(t)),
          (a) => this.wait(a),
        );
        if (!i()) return;
        r === "timed out"
          ? (await this.logClaimTabStillOpen(e),
            this.endEpicCheckout(t, "timed out"))
          : await this.endGateTab(t);
      } finally {
        i() && this.gateCheckoutWatches.delete(t);
      }
    },
    async handleTabRemoved(t) {
      (this.epicClaimWaitNotes.delete(t),
        this.gateTurnWaits.delete(t),
        await this.endEpicWindowWait(t),
        this.epicGateTabs.has(t) && (await this.endGateTab(t)),
        await this.stopNeedingUser(t));
    },
    async endGateTab(t) {
      (this.epicGateTabs.delete(t),
        this.endEpicCheckout(t, "closed"),
        await this.stopNeedingUser(t));
    },
    async leaveGate(t) {
      (this.endEpicCheckout(t, null), await this.stopNeedingUser(t));
    },
    async stopNeedingUser(t) {
      (this.tabsAtGate.delete(t),
        this.forgetCheckTab(t),
        this.gateWarningsSetAside.has(t) &&
          (this.gateWarningsSetAside = new Set(
            [...this.gateWarningsSetAside].filter((e) => e !== t),
          )),
        this.gateWarningSince.has(t) &&
          (this.gateWarningSince = new Map(
            [...this.gateWarningSince].filter(([e]) => e !== t),
          )),
        this.syncTabRemovalListener(),
        await this.changeFront(async () => {
          ((this.tabsToShow = this.tabsToShow.filter((e) => e.tabId !== t)),
            this.tabInFront === t &&
              ((this.tabInFront = null), await this.showNextTabNow()));
        }));
    },
    async isBrowserInBackground() {
      try {
        return (await S.windows.getLastFocused()).focused === !1;
      } catch {
        return !1;
      }
    },
    async returnFromStalledCheckout(t, e) {
      const n = this.stalledCheckoutReturnTabs.get(t);
      (this.stalledCheckoutReturnTabs.delete(t),
        !(n == null || !e) &&
          (await S.tabs
            .update(n, { active: !0 })
            .catch((i) =>
              console.warn("returnFromStalledCheckout failed:", i),
            )));
    },
    async showCheckTab(t) {
      const e = t?.tab;
      e?.id != null &&
        ((this.tabsAtCheck = new Map(this.tabsAtCheck).set(
          e.id,
          t?.url ? W(t.url) : null,
        )),
        this.syncTabRemovalListener(),
        this.tabInFront === e.id
          ? await this.bringTabToFront(e.id, e.windowId)
          : await this.showToUser(e.id, e.windowId, !0));
    },
    async bringTabToFront(t, e) {
      try {
        (await Zn(S.tabs.update(t, { active: !0 }), lr),
          e != null &&
            (await Zn(S.windows.update(e, { drawAttention: !0 }), lr)));
      } catch (n) {
        console.warn("bringTabToFront failed:", n);
      }
    },
    async filterAccessibleGames(t) {
      const e = await this.readGrantedAccess();
      return t.filter((n) => n.platform !== A.PrimeGaming || z(Lc(n.link), e));
    },
    wait(t) {
      return new Promise((e) => setTimeout(e, t));
    },
    now() {
      return Date.now();
    },
    async recordEpicOrder() {
      const t = this.now();
      await P(Ko, (e) => [...Wo(e, t), t]);
    },
    async readEpicOrders() {
      return Wo(await k(Ko), this.now());
    },
    async recordClaimProblem(t, e, n, i, r) {
      const a = await be(
        t,
        e,
        n ? { key: n, note: i } : (i ?? ""),
        new Date(),
        "claim",
        re(t, r),
      );
      (await G(
        `${t} claim ${W(r)}: ${e}${n ? ` ${n}` : ""}${i ? ` (${i})` : ""}`,
      ),
        Me(a) && (await this.showProblemBadge()));
    },
    async recordEpicClaimSignedOut(t, e) {
      (await dt(A.Epic, !1),
        await P("epicClaimAttempts", (n) => n && Fr(n, t)),
        await G(`${A.Epic} claim ${W(t)}: signed out${e}, so not claimed`),
        await this.showProblemBadge());
    },
    async handleEpicPageLeft(t, e, n) {
      const i = t == null ? null : await this.readLandedTab(t, e);
      if (t != null && i !== null && _n(i.url)) {
        (await this.recordEpicClaimSignedOut(
          e,
          ` after "Get"${n ? ` (${n})` : ""}`,
        ),
          await this.returnFromStalledCheckout(t, i.isActive),
          await S.tabs.remove(t).catch(() => {}));
        return;
      }
      const r = i === null ? "tab closed" : `landed on ${W(i.url)}`;
      await this.recordClaimProblem(
        A.Epic,
        "unfinished",
        "healthEpicCheckoutUnfinished",
        n ? `${n}; ${r}` : r,
        e,
      );
    },
    async readLandedTab(t, e) {
      for (let n = 0; ; n += Vo) {
        const i = await S.tabs.get(t).catch(() => null);
        if (!i) return null;
        const r = { url: i.url ?? "", isActive: i.active === !0 },
          a = r.url === "" || r.url === "about:blank";
        if (
          _n(r.url) ||
          (!a && r.url !== e && i.status === "complete") ||
          n >= iw
        )
          return r;
        await this.wait(Vo);
      }
    },
    async waitForTabToLoad(t, e = Jo) {
      const n = Date.now() + e;
      for (;;) {
        const i = await S.tabs.get(t);
        if (!i) throw new Error("tab not found");
        if (i.status === "complete" && i.url !== "about:blank") return;
        if (Date.now() >= n)
          throw new Error(`tab ${t} didn't load its page within ${e / 1e3}s`);
        await new Promise((r) => setTimeout(r, Zo));
      }
    },
    async handleStartup() {
      return (G("browser started"), await or(), this.checkIfActiveAndDue());
    },
    async handleStorageChange(t, e) {
      if (e !== "local") return;
      ("counter" in t && this.handleCounterChange(),
        Qe in t && this.handleNotifySwitch(t[Qe].newValue === !0),
        t.primeGamingCheck?.newValue === !0 &&
          t.primeGamingCheck.oldValue !== !0 &&
          this.handlePrimeSwitchOn(),
        t.fabCheck?.newValue === !0 &&
          t.fabCheck.oldValue !== !0 &&
          this.handleFabSwitchOn());
      const n = t[rt[A.Epic]];
      n?.oldValue === !0 &&
        n.newValue === !1 &&
        (await this.recordEpicSignOut());
      const i = Rn.filter((r) => t[r]?.newValue === !1).map((r) => op[r]);
      for (const r of i) await this.handleStoreSwitchOff(r);
      i.includes(A.Epic) &&
        !i.includes(A.Fab) &&
        (await this.handleStoreSwitchOff(A.Fab, "Epic's switch"));
    },
    async recordEpicSignOut() {
      try {
        await P(tf, (t) => rf(t, new Date()));
      } catch (t) {
        await R("recordEpicSignOut", t);
      }
    },
    async handleStoreSwitchOff(t, e = "its switch") {
      this.setGateWarningsAside(t);
      try {
        const n = await Promise.allSettled([
          _t(t, "check", "storeOff"),
          _t(t, "claim", "storeOff"),
        ]);
        ((await this.countSetAside(n, "handleStoreSwitchOff")) > 0 &&
          (await G(`${t} warnings set aside: ${e} went off`)),
          this.isRunInProgress || (await this.showRunResult()));
      } catch (n) {
        await R("handleStoreSwitchOff", n);
      }
    },
    async dismissHealthWarning(t, e) {
      if (!Object.values(A).includes(t)) return;
      const n = t,
        i = typeof e == "string" ? (r) => r.at <= e : void 0;
      this.setGateWarningsAside(n, typeof e == "string" ? e : void 0);
      try {
        const r = await Promise.allSettled([
          _t(n, "check", "dismissed", new Date(), i),
          _t(n, "claim", "dismissed", new Date(), i),
        ]);
        ((await this.countSetAside(r, "dismissHealthWarning")) > 0 &&
          (await G(`${n} warning dismissed`)),
          this.isRunInProgress || (await this.showRunResult()));
      } catch (r) {
        await R("dismissHealthWarning", r);
      }
    },
    async setAsideClaimWarningsAfterUpdate() {
      try {
        const t = await Promise.allSettled([
          _t(A.Epic, "claim", "update"),
          _t(A.Steam, "claim", "update"),
          _t(A.Fab, "claim", "update"),
          _t(A.PrimeGaming, "claim", "update"),
        ]);
        return (
          (await this.countSetAside(t, "setAsideClaimWarningsAfterUpdate")) > 0
        );
      } catch (t) {
        return (await R("setAsideClaimWarningsAfterUpdate", t), !1);
      }
    },
    async countSetAside(t, e) {
      let n = 0;
      for (const i of t)
        i.status === "rejected" ? await R(e, i.reason) : i.value && n++;
      return n;
    },
    async showUpdateBadge() {
      try {
        if ((await this.readRunResult()).needsYou)
          return await this.showProblemBadge();
      } catch (t) {
        await R("showUpdateBadge", t);
      }
      ($n("#50ca26"), this.setBadgeText(xe("badgeUpdated")));
    },
    async recheckEpicClaims() {
      const t = new Set(Gt(await k(Kt)));
      t.size !== 0 &&
        (await P(
          "epicClaimAttempts",
          (e) =>
            e &&
            Object.fromEntries(
              Object.entries(e).filter(([n]) => !t.has(pt(n) ?? "")),
            ),
        ),
        await D(Kt, []),
        await G(
          `${A.Epic}: ${t.size} ${t.size === 1 ? "game marked claimed is" : "games marked claimed are"} checked again`,
        ));
    },
    async handleInstall(t) {
      if (t.reason === "update") {
        const e = await this.setAsideClaimWarningsAfterUpdate();
        if (
          (await this.showUpdateBadge(),
          (await k(Ln)) == null && (await D(Ln, Xe(await k("counter")))),
          await G(`updated from ${t.previousVersion ?? "?"} to ${nc()}`),
          e &&
            (await G(
              `claim warnings from ${t.previousVersion ?? "?"} set aside after the update`,
            )),
          cl(t.previousVersion))
        ) {
          let n = 0;
          await P(le, (i) => ((n = Gt(i).length), n > 0 ? [] : i))
            .then(() =>
              n > 0
                ? G(
                    `cleared ${n} ${n === 1 ? "game" : "games"} held back by 4.3.0 and 4.3.1, to be tried again`,
                  )
                : void 0,
            )
            .catch((i) => R("resetEpicUnavailable", i));
        }
        (ll(t.previousVersion) &&
          (await this.recheckEpicClaims().catch((n) =>
            R("recheckEpicClaims", n),
          )),
          await tu().catch((n) => R("startClaimHistory", n)),
          await or());
      } else if (t.reason === "install") {
        await Lp().catch((n) => {
          (console.error("Could not mark What's new as seen:", n),
            R("markWhatsNewSeen", n));
        });
        const e = sp(new Date());
        (await D(Tt, e),
          await D(sr, !0),
          await S.alarms.create(Se, { when: Date.parse(e) }),
          await G(`installed ${nc()}; first claim ${e}`));
        try {
          await D(Lo, xp(new Date()));
        } catch (n) {
          await R("saveInstalledOn", n);
        }
        await or();
        try {
          await S.tabs.create({ url: Kp(Pp), active: !0 });
        } catch (n) {
          await R("openWelcomePage", n);
        }
        await this.listGamesAfterInstall();
      }
    },
    async getEpicGamesList(t = !0, e = !1, n = t) {
      const i = this.loadEpicExtras(n),
        s = (
          await nt(await this.fetchStore(il), "Epic's free-games API").json()
        )?.data?.Catalog?.searchStore?.elements;
      if (!Array.isArray(s))
        throw new st("Epic's free-games API answered without a game list");
      const { current: o, future: c } = fl(s),
        l = o.map((p) => ei(p, !1)),
        u = Hm(await k("epicGames"), new Date());
      (await D("epicGames", ni(l, u)),
        await D(
          "futureGames",
          c.map((p) => ei(p, !0)),
        ));
      const d = await i,
        h = ni(l, d.games);
      await D("epicGames", ni(l, [...d.games, ...Qm(u, d.failedSources)]));
      const y = d.failures.length === 0;
      if (
        (t
          ? await this.claimEpicGames(h, e, y)
          : y && (await this.tidyEpicListing(h)),
        d.failures.length > 0)
      )
        throw d.failures[0];
    },
    async listGamesAfterInstall() {
      try {
        const { epicCheck: t } = await Z(["epicCheck"]);
        if (!ie({ epicCheck: t }).claimEpic) return;
        await this.getEpicGamesList(!1, !1, !0);
      } catch (t) {
        (console.error("Could not list Epic's games after install:", t),
          await R("listGamesAfterInstall", t));
      }
    },
    async handleEpicSiteGranted(t) {
      const e = dc[A.Epic];
      this.isRunInProgress ||
        !t.origins?.some((n) => e.includes(n)) ||
        (await this.listGamesAfterInstall());
    },
    epicExtraTimeoutMs: wo,
    async loadEpicExtras(t) {
      try {
        const e = await Z([
            "epicSalesCheck",
            "epicAndroidCheck",
            "epicIosCheck",
          ]),
          n = yo(up(e, t, await this.readGrantedAccess()), new Date()),
          i = await Um(
            n,
            (r, a) => this.fetchStore(r, a),
            this.epicExtraTimeoutMs,
          );
        return (
          i.failures
            .slice(1)
            .forEach((r) => console.error("Epic check failed:", r)),
          i
        );
      } catch (e) {
        const n = yo(
          { searchSales: !0, mobilePlatforms: ["android", "ios"] },
          new Date(),
        );
        return { games: [], failures: [e], failedSources: n };
      }
    },
    async claimEpicGames(t, e, n = !0) {
      const i = async () => (await k(rt[A.Epic])) === !1,
        r = Bo(t),
        a = (v) => !n || r.has(v),
        s = Gt(await P(Kt, (v) => ti(v, a))),
        o = Gt(await P(le, (v) => ti(v, a))),
        { isClaimed: c, isSettled: l, settledKeys: u } = Ro(t, s, o);
      (n && t.every(l) && (await this.clearSettledEpicClaimWarning()),
        n && (await this.setAsideStaleClaimWarning(A.Epic, r, u)));
      const d = t.filter((v) => v.unavailable === !0 && !c(v));
      if (d.length > 0) {
        const v = d.map((O) => W(O.link)).join(", ");
        await ue(
          `${A.Epic}: not sold in this region by Epic's list, so no claim tab opened: ${v}`,
          Je,
        );
      }
      const h = await this.openEpicProductKeys(),
        y = (v) => h.has(pt(v.link) ?? ""),
        p = t.filter((v) => !l(v) && !y(v)),
        f = t.filter((v) => !l(v) && y(v));
      f.length > 0 &&
        (await ue(
          `${A.Epic}: not claimed while open in a tab: ${f.map((v) => v.title).join(", ")}`,
          Je,
        ));
      const m = new Date(),
        w = await P("epicClaimAttempts", (v) => (n && v ? ce(v, [], t, m) : v)),
        b = e ? p : De(p, w ?? {}, m, ol);
      let E = !1;
      if (!e && (await i())) {
        if (b.length === 0 || !ph(await k(Gs), m)) {
          await G(`${A.Epic}: signed out, so no claim tab opened`);
          return;
        }
        ((E = !0),
          await G(
            `${A.Epic}: recorded signed out, so the first claim tab checks the sign-in again`,
          ));
      }
      const I = p.length - b.length;
      I > 0 &&
        (await G(
          `${A.Epic}: ${I} ${I === 1 ? "game" : "games"} tried recently ${I === 1 ? "waits for its" : "wait for their"} retry`,
        ));
      const N = async (v) => {
        (E &&
          ((E = !1),
          await Sc({ [Gs]: new Date().toISOString(), [rt[A.Epic]]: null })),
          await this.stampClaimAttempt(
            "epicClaimAttempts",
            v.link,
            new Date().toISOString(),
          ));
      };
      b.length > 0 &&
        (await this.claimGames(b, async () => !(await i()), { beforeOpen: N }));
    },
    async tidyEpicListing(t) {
      const e = Bo(t),
        n = Gt(await P(le, (a) => ti(a, (s) => e.has(s)))),
        i = Gt(await k(Kt)),
        { settledKeys: r } = Ro(t, i, n);
      await this.setAsideStaleClaimWarning(A.Epic, e, r);
    },
    async setAsideStaleSteamWarning(t) {
      const e = (n) => new Set(n.map((i) => re(A.Steam, i.link) ?? ""));
      await this.setAsideStaleClaimWarning(
        A.Steam,
        e(t),
        e(t.filter((n) => n.claimed === !0)),
      );
    },
    async setAsideStaleClaimWarning(t, e, n) {
      try {
        const i = (await k(It(t, "claim")))?.lastError?.game;
        if (
          !Dp(i, e, n) ||
          (t === A.Epic && i && (await this.openEpicProductKeys()).has(i)) ||
          !(await _t(t, "claim", "gameGone", new Date(), (r) => r.game === i))
        )
          return;
        (await G(
          `${t} claim warning set aside: its game (${i}) is no longer listed or is settled`,
        ),
          this.isRunInProgress || (await this.showRunResult()));
      } catch (i) {
        await R("setAsideStaleClaimWarning", i);
      }
    },
    async clearSettledEpicClaimWarning() {
      const t = Me(await k(It(A.Epic, "claim")));
      !t ||
        t.problem === "notFree" ||
        (await this.openEpicProductKeys()).size > 0 ||
        (await Ue(A.Epic, new Date(), "claim"),
        await G(
          `${A.Epic}: every listed game is claimed or not available here, and no claim tab is open, so the claim warning (${t.problem}) is cleared`,
        ));
    },
    async retryEpicClaim() {
      const { epicCheck: t, [ae]: e } = await Z(["epicCheck", ae]);
      ie({ epicCheck: t }).claimEpic &&
        (await this.getFreeGamesList(
          !0,
          async () => {
            ((this.listOnlyThisRun = Mn(e)),
              await this.runStoreCheck(A.Epic, !0, () =>
                this.getEpicGamesList(!this.listOnlyThisRun, !0, !0),
              ));
          },
          "Try again",
        ));
    },
    async readListOnly() {
      return Mn(await k(ae));
    },
    claimListedGame(t) {
      const e = this.pickQueue.then(() => this.claimPickedGame(t));
      return ((this.pickQueue = e.catch(() => {})), e);
    },
    async claimPickedGame(t) {
      const e = tw(t);
      if (e) {
        if (!(await this.readListOnly()) && this.isRunInProgress) {
          await G(
            `${e.platform}: a game picked in the popup was not claimed, a run is going`,
          );
          return;
        }
        await this.claimPick(e);
      }
    },
    async claimPick(t) {
      const e = await k(Qo[t.platform]),
        n = Array.isArray(e)
          ? e.find((r) => r?.link === t.link && !r.future)
          : void 0;
      if (!n) {
        await G(
          `${t.platform}: a game picked in the popup is not in its list, so not claimed`,
        );
        return;
      }
      const i = await Z([
        "steamCheck",
        "epicCheck",
        "fabCheck",
        "gogCheck",
        "indieGalaCheck",
      ]);
      if (!zp(i, await this.readGrantedAccess()).has(t.platform)) {
        await G(
          `${t.platform}: a game picked in the popup was not claimed, the store is off or lacks site access`,
        );
        return;
      }
      (await this.recordListedClaim(t.platform, n)) &&
        (await P(cr, (r) => ({
          ...(r ?? {}),
          [t.platform]: new Date().toISOString(),
        })),
        await G(`${t.platform}: claiming ${W(n.link)}, picked in the popup`),
        t.platform === A.Fab
          ? await this.runFabClaimTab([n], { pickedByUser: !0 })
          : await this.claimGames([n], void 0, { pickedByUser: !0 }));
    },
    async recordListedClaim(t, e) {
      const n = new Date().toISOString();
      switch (t) {
        case A.Epic: {
          const i = pt(e.link),
            r = (await k(Kt)) ?? [];
          return i !== null &&
            (r.includes(i) || (await this.openEpicProductKeys()).has(i))
            ? !1
            : (await this.stampClaimAttempt("epicClaimAttempts", e.link, n),
              !0);
        }
        case A.IndieGala: {
          const i = ye(e.link),
            r = (await k(vn)) ?? [];
          return i === null || r.includes(i)
            ? !1
            : (await this.stampClaimAttempt(Qi, e.link, n), !0);
        }
        case A.Fab: {
          const i = Ot(e.link);
          return i === null || Ar(await k(sn)).has(i)
            ? !1
            : (await this.stampClaimAttempt(ii, e.link, n), !0);
        }
        case A.GOG: {
          if (e.claimed === !0) return !1;
          const i = { title: e.title, at: n };
          return (await D("gogClaimAttempt", i), !0);
        }
        case A.Steam:
          return e.claimed === !0
            ? !1
            : (await this.stampClaimAttempt($s, e.link, n), !0);
      }
    },
    async stampClaimAttempt(t, e, n) {
      await P(t, (i) => ({ ...(i ?? {}), [e]: n }));
    },
    async addEpicProductKey(t, e) {
      await P(t, (n) => {
        const i = Gt(n);
        return i.includes(e) ? n : [...i, e];
      });
    },
    async changePendingRedemptions(t) {
      if (typeof t != "object" || t === null) return !1;
      if ("remove" in t)
        return typeof t.remove == "string" && (await zr(t.remove));
      const e = "add" in t ? Xr(t.add) : null;
      return e !== null && (await An(e));
    },
    async openEpicProductKeys() {
      const t = await S.tabs.query({ url: "https://store.epicgames.com/*" });
      return new Set(
        t
          .filter((e) => !e.discarded)
          .map((e) => pt(e.url ?? ""))
          .filter((e) => e !== null),
      );
    },
    async getSteamGamesList(t = !0, e = !1) {
      const i = await nt(
        await this.fetchStore(Ts, { credentials: "include" }),
        "Steam's search page",
      ).text();
      if (!Sh(i)) throw new st("Steam's search page has no result list");
      Eh(i) === !0 && (await dt(A.Steam, !0));
      const r = Gh(i);
      if (!r) {
        (await D("steamGames", []), await this.setAsideStaleSteamWarning([]));
        return;
      }
      const a = (await k("steamGames")) || [],
        s = await this.loadSteamOwnedApps(),
        o = s ? xr(r, s) : ri(r, a),
        c = await this.withSteamTraitsLogged(o, a, Vg(i));
      (await D("steamGames", xl(c, s, a)),
        await this.setAsideStaleSteamWarning(c),
        t && (await this.claimSteamGames(c, e)));
    },
    async claimSteamGames(t, e = !1) {
      const n = t.filter((l) => !l.claimed),
        i = await this.withoutSkipped(A.Steam, n, await this.readSkipRules());
      if (i.length === 0) return;
      const r = async () => (await k(rt[A.Steam])) === !1,
        a = await r();
      if (!e && a) {
        await G(`${A.Steam}: signed out, so no claim tab opened`);
        return;
      }
      const s = new Date();
      let o = [];
      await P($s, (l) => {
        const u = l ?? {};
        return ((o = e ? i : De(i, u, s)), ce(u, o, t, s));
      });
      const c = i.length - o.length;
      (c > 0 &&
        (await G(
          `${A.Steam}: ${c} ${c === 1 ? "game" : "games"} tried less than a day ago ${c === 1 ? "waits for its" : "wait for their"} retry`,
        )),
        o.length > 0 &&
          (await this.claimGames(o, async () => a || !(await r()))));
    },
    async loadSteamOwnedApps() {
      try {
        const t = nt(
            await this.fetchStore(Kl, {
              credentials: "include",
              cache: "no-store",
            }),
            "Steam's ownership lookup",
          ),
          e = Ul(await t.json());
        return (
          e ||
            console.warn(
              "Steam's ownership lookup answered in an unexpected shape",
            ),
          e
        );
      } catch (t) {
        return (console.warn("Steam's ownership lookup failed:", t), null);
      }
    },
    async getGogGamesList(t = !0, e = !1) {
      const n = await Ls((s, o) => this.fetchStore(s, o)),
        i = await zh(n.game);
      if (n.unauthorized)
        throw new Cr("GOG giveaway status requires a signed-in session");
      if ((await dt(A.GOG, !0), !i || i.claimed === !0 || !t)) return;
      const r = new Date().toISOString(),
        a = await k("gogClaimAttempt");
      (!e && a?.title === i.title && !Ce(a.at, r)) ||
        (await D("gogClaimAttempt", { title: i.title, at: r }),
        await this.claimGames([i]));
    },
    async checkGog(t = !1, e = !0) {
      try {
        (await this.getGogGamesList(e, t), await this.recordStoreOk(A.GOG));
        return;
      } catch (i) {
        await this.recordStoreFailure(A.GOG, i);
      }
      const n = new Date().toISOString();
      if (!t) {
        if ((await k(rt[A.GOG])) === !1) return;
        const i = await k("gogLastTabCheck");
        if (i && !Ce(i, n)) return;
      }
      (await this.openTabAndSendActionToContent(Rs, "getFreeGames"),
        await D("gogLastTabCheck", n));
    },
    async getIndieGalaGamesList(t = !0, e = !1) {
      const { freebies: n, loginState: i } = await Hs((a, s) =>
        this.fetchStore(a, s),
      );
      if (
        (i === !0 && (await dt(A.IndieGala, !0)), n.length === 0 && i === null)
      )
        return;
      const r = n.map((a) => a.game);
      (await this.storeIndieGalaList(r),
        t && r.length > 0 && (await this.claimIndieGalaFreebies(r, e)));
    },
    async getFabGamesList(t = !0, e = !1) {
      let n;
      try {
        n = await _l((i, r) => this.fetchStore(i, r));
      } catch (i) {
        if (!(i instanceof ze)) throw i;
        (await G(
          `${A.Fab}: the free list answered 403, so a fab.com tab reads it`,
        ),
          await this.readFabPeriodInTab(t, e));
        return;
      }
      (await this.storeFabList(n),
        t && n.length > 0 && (await this.claimFabFreebies(n, e)));
    },
    async readFabPeriodInTab(t, e) {
      return this.withFabTab(async (n) => {
        const i = (await this.waitForFabPage(n))
          ? await this.fabPageRequest(n, { kind: "blade" })
          : null;
        if (!i || i.challenged)
          throw new jn(
            "Fab's free content list stayed behind Cloudflare's check in a fab.com tab",
            "healthFabSecurityCheck",
          );
        if (i.status !== 200)
          throw new mt(
            `Fab's free content list answered ${i.status} in a fab.com tab too`,
          );
        const r = Wr(i.body);
        if ((await this.storeFabList(r), t && r.length > 0)) {
          const a = tc(await this.selectFabClaims(r, e));
          a.length > 0 &&
            (this.claimTabsThisRun++,
            await this.claimFabInTab(n, a, {
              isPagePassed: !0,
              isUserStarted: e,
            }));
        }
        return r;
      });
    },
    async claimFabFreebies(t, e = !1) {
      if (!e && (await k(rt[A.Fab])) === !1) {
        const i = dr(t);
        try {
          i && (await this.recheckFabSignIn(i));
        } catch (r) {
          await R("Fab sign-in check", r);
        }
      }
      const n = await this.selectFabClaims(t, e);
      n.length > 0 &&
        (await this.runFabClaimTab(n, { pickedByUser: !1, isUserStarted: e }));
    },
    async selectFabClaims(t, e) {
      const n = new Set(t.map((l) => Ot(l.link))),
        i = Ar(
          await P(sn, (l) => {
            if (!Array.isArray(l)) return l;
            const u = l
              .filter((d) => typeof d == "string" && n.has(d.toLowerCase()))
              .map((d) => d.toLowerCase());
            return u.length === l.length && u.every((d, h) => d === l[h])
              ? l
              : u;
          }),
        );
      if (!e && (await k(rt[A.Fab])) === !1)
        return (await G(`${A.Fab}: signed out, so nothing claimed`), []);
      const r = t.filter((l) => {
          const u = Ot(l.link);
          return u !== null && !i.has(u);
        }),
        a = new Date();
      let s = [],
        o = !1;
      if (
        (await P(ii, async (l) => {
          const u = l ?? {};
          return (
            (s = e ? r : De(r, u, a)),
            (o = s.length > 0 && (await this.readListOnly())),
            o ? l : ce(u, s, t, a)
          );
        }),
        o)
      )
        return (
          await G(`${A.Fab}: ${Xo["list only"]}; ${s.length} not claimed`),
          []
        );
      const c = r.length - s.length;
      return (
        c > 0 &&
          (await G(
            `${A.Fab}: ${c} ${c === 1 ? "asset" : "assets"} tried less than a day ago ${c === 1 ? "waits for its" : "wait for their"} retry`,
          )),
        s
      );
    },
    async runFabClaimTab(t, { pickedByUser: e, isUserStarted: n = e }) {
      const i = tc(t);
      if (i.length !== 0) {
        e || this.claimTabsThisRun++;
        try {
          await this.withFabTab(async (r) =>
            this.claimFabInTab(r, i, {
              isPagePassed: await this.waitForFabPage(r),
              isUserStarted: n,
            }),
          );
        } catch (r) {
          if (!(r instanceof mt)) throw r;
          await G(`${A.Fab}: ${r.message}, so nothing was claimed`);
        }
      }
    },
    async withFabTab(t) {
      let e;
      try {
        try {
          if (
            ((e = (await S.tabs.create({ url: Tl, active: !1 }))?.id),
            e === void 0)
          )
            throw new Error("no tab id");
          await this.waitForTabToLoad(e);
        } catch (n) {
          throw new mt(
            `the fab.com tab did not load (${n instanceof Error ? n.message : String(n)})`,
          );
        }
        return await t(e);
      } finally {
        if (e !== void 0) {
          const n = await S.tabs.get(e).then(
            (i) => i?.active === !0,
            () => !1,
          );
          (await this.returnFromStalledCheckout(e, n),
            await S.tabs.remove(e).catch(() => {}));
        }
      }
    },
    async claimFabInTab(t, e, { isPagePassed: n, isUserStarted: i }) {
      const r = n
        ? await Nf(
            e,
            kl(await k(Il)),
            (a) => this.fabPageRequest(t, a),
            async (a) => {
              await this.wait(a);
            },
            (a, s) => this.checkoutFabAsset(t, a, s, i),
          )
        : {
            signedIn: null,
            results: e.map((a) => ({ ...a, outcome: "action" })),
          };
      await this.recordFabClaimRun(r);
    },
    async checkoutFabAsset(t, e, n, i) {
      (await this.waitForEpicTurn(async () => null),
        (this.epicCheckoutHolder = t),
        i && this.userStartedClaimTabs.add(t));
      try {
        const r = await this.openFabListingPage(t, e.uid);
        if (r !== "open") return r;
        const a = {
            uid: e.uid,
            licence: n.name ? { name: n.name, slug: n.slug } : null,
          },
          s = new Promise((o) =>
            this.fabCheckouts.set(t, { task: a, settle: o, isAsked: !1 }),
          );
        try {
          await S.scripting.executeScript({
            target: { tabId: t },
            files: [cw],
          });
        } catch (o) {
          return (
            await R("Fab checkout script", o),
            { kind: "unfinished", note: "checkout script not added" }
          );
        }
        return await this.waitForFabCheckoutEnd(t, s);
      } finally {
        (this.fabCheckouts.delete(t),
          this.userStartedClaimTabs.delete(t),
          this.endEpicCheckout(t, "closed"),
          await this.stopNeedingUser(t));
      }
    },
    async openFabListingPage(t, e) {
      try {
        await S.tabs.update(t, { url: Kr(e) });
      } catch {
        return { kind: "unfinished", note: "tab closed" };
      }
      const n = this.now() + Jo;
      for (;;) {
        const i = await S.tabs.get(t).then(
          (r) => (r?.status === "complete" ? (r.url ?? "") : ""),
          () => null,
        );
        if (i === null) return { kind: "unfinished", note: "tab closed" };
        if (Ot(i) === e) break;
        if (_n(i)) return { kind: "signed-out" };
        if (this.now() >= n)
          return {
            kind: "unfinished",
            note: `listing page did not load${i ? ` (${W(i)})` : ""}`,
          };
        await this.wait(Zo);
      }
      return (await this.waitForFabPage(t)) ? "open" : { kind: "action" };
    },
    giveFabCheckoutTask(t) {
      const e = t?.tab?.id,
        n = e == null || t?.frameId !== 0 ? void 0 : this.fabCheckouts.get(e);
      return e == null || !n || Ot(t?.url) !== n.task.uid
        ? null
        : (this.fabCheckouts.set(e, { ...n, isAsked: !0 }), n.task);
    },
    fabCheckoutTabOf(t) {
      const e = t?.tab?.id;
      return e == null || t?.frameId !== 0
        ? null
        : this.fabCheckouts.get(e)?.isAsked
          ? e
          : null;
    },
    async waitForFabCheckoutEnd(t, e) {
      const n = { end: null };
      e.then((i) => {
        n.end = i;
      });
      for (let i = 0; ; i += Bt) {
        const r = await this.readFabCheckoutTab(t);
        if (n.end) return n.end;
        if (r) return r;
        const a = this.fabCheckouts.get(t)?.isAsked === !0;
        if (a ? i >= sw : i >= ow)
          return (
            await S.tabs.update(t, { url: "about:blank" }).catch(() => {}),
            {
              kind: "unfinished",
              note: a
                ? "no answer from the checkout"
                : "checkout script did not start",
            }
          );
        await this.wait(Bt);
      }
    },
    async readFabCheckoutTab(t) {
      const e = await S.tabs.get(t).then(
        (n) => n?.url ?? "",
        () => null,
      );
      return e === null
        ? { kind: "unfinished", note: "tab closed" }
        : _n(e)
          ? { kind: "signed-out" }
          : e && ec(e) !== "www.fab.com"
            ? { kind: "unfinished", note: `landed on ${W(e)}` }
            : this.fabCheckouts.get(t)?.isAsked &&
                (await this.isFabCheckoutPageGone(t))
              ? { kind: "unfinished", note: `page replaced (${W(e)})` }
              : null;
    },
    async isFabCheckoutPageGone(t) {
      try {
        const [e] = await S.scripting.executeScript({
          target: { tabId: t },
          func: (n) => window[n] === !0,
          args: [ig],
        });
        return e?.result === !1;
      } catch {
        return !1;
      }
    },
    async waitForFabPage(t) {
      let e = !1;
      for (let n = 0; ; n += Bt) {
        if (!(await this.isFabPageChallenged(t, e)))
          return (e && (await this.waitForLandingPage(t)), !0);
        if (((e = !0), n >= aw)) return !1;
        await this.wait(Bt);
      }
    },
    async waitForLandingPage(t) {
      try {
        await this.waitForTabToLoad(t);
      } catch (e) {
        throw new mt(
          `the fab.com tab did not load after Cloudflare's check (${e instanceof Error ? e.message : String(e)})`,
        );
      }
    },
    async isFabPageChallenged(t, e) {
      try {
        const [n] = await S.scripting.executeScript({
          target: { tabId: t },
          func: () => document.title,
        });
        return typeof n?.result == "string" && lw.test(n.result.trim());
      } catch {
        return e && (await this.isTabOpen(t));
      }
    },
    async fabPageRequest(t, e) {
      const n = setInterval(() => {
        this.keepWorkerAlive();
      }, Bt);
      try {
        const [i] = await S.scripting.executeScript({
          target: { tabId: t },
          world: "MAIN",
          args: [e],
          func: Wf,
        });
        return js(i?.result);
      } catch (i) {
        return (await R("Fab page request", i), js(null));
      } finally {
        clearInterval(n);
      }
    },
    async recordFabClaimRun(t, e = new Date()) {
      (t.signedIn !== null && (await dt(A.Fab, t.signedIn)),
        t.acceptedAgreement &&
          (await G(
            `${A.Fab}: accepted Fab's licence agreement for the account, which Fab asks for before a first claim`,
          )),
        await this.markFabClaimed(
          t.results.filter(
            (r) => r.outcome === "claimed" || r.outcome === "owned",
          ),
        ));
      for (const r of t.results)
        (r.outcome === "claimed" &&
          (await ci({ platform: A.Fab, title: r.title }, r.link, e)),
          await G(`${A.Fab} claim ${W(r.link)}: ${ww(r)}`));
      t.results.some((r) => r.outcome === "signed-out") &&
        (await P(ii, () => ({})), await this.showProblemBadge());
      const n = Mf(t.results);
      if (n === null) return;
      if (n === "ok") {
        await Ue(A.Fab, e, "claim");
        return;
      }
      if (n === "terms") {
        (await be(A.Fab, "action", { key: "healthFabTerms" }, e, "claim"),
          await this.showProblemBadge());
        return;
      }
      if (n === "notFree" || n === "unfinished") {
        const r = Yi(t.results, n === "notFree" ? "not-free" : "unfinished"),
          a =
            n === "notFree"
              ? "healthEpicNotFree"
              : "healthEpicCheckoutUnfinished";
        (await be(A.Fab, n, { key: a, note: Un(r) }, e, "claim"),
          await this.showProblemBadge());
        return;
      }
      const i =
        n === "action" ? { key: "healthFabSecurityCheck" } : Un(Zs(t.results));
      (await be(A.Fab, n, i, e, "claim"), await this.showProblemBadge());
    },
    async markFabClaimed(t) {
      const e = t.map((n) => Ot(n.link)).filter((n) => n !== null);
      e.length !== 0 &&
        (await P(sn, (n) => {
          const i = Ar(n),
            r = e.filter((a) => !i.has(a));
          return r.length > 0 ? [...(Array.isArray(n) ? n : []), ...r] : n;
        }),
        await P(an, (n) => {
          if (!Array.isArray(n)) return n;
          const i = Ur(n, e);
          return i.some((r, a) => r.claimed !== n[a].claimed) ? i : n;
        }));
    },
    async storeFabList(t) {
      await P(an, async () => {
        const e = await k(sn);
        return Ur(
          t,
          Array.isArray(e) ? e.filter((n) => typeof n == "string") : [],
        );
      });
    },
    async claimIndieGalaFreebies(t, e = !1) {
      const n = async () => (await k(rt[A.IndieGala])) === !1,
        i = new Set(t.map((u) => ye(u.link))),
        r =
          (await P(vn, (u) => {
            const d = u?.filter((h) => i.has(h));
            return d && d.length !== u?.length ? d : u;
          })) ?? [];
      if (!e && (await n())) {
        await G(`${A.IndieGala}: signed out, so no claim tab opened`);
        return;
      }
      const a = t.filter((u) => ye(u.link) === null);
      a.length > 0 &&
        (await G(
          `${A.IndieGala}: ${a.length} listed ${a.length === 1 ? "freebie links" : "freebies link"} outside freebies.indiegala.com, not claimed`,
        ));
      const s = t.filter((u) => {
          const d = ye(u.link);
          return d !== null && !r.includes(d);
        }),
        o = new Date();
      let c = [];
      await P(Qi, (u) => {
        const d = u ?? {};
        return ((c = e ? s : De(s, d, o)), ce(d, c, t, o));
      });
      const l = s.length - c.length;
      (l > 0 &&
        (await G(
          `${A.IndieGala}: ${l} ${l === 1 ? "freebie" : "freebies"} tried less than a day ago ${l === 1 ? "waits for its" : "wait for their"} retry`,
        )),
        c.length > 0 && (await this.claimGames(c, async () => !(await n()))));
    },
    async storeIndieGalaList(t) {
      await P("indieGalaGames", async () => xs(t, (await k(vn)) ?? []));
    },
    async recordIndieGalaClaimReport(t, e) {
      const n = ye(e);
      if (!n) return;
      const i = W(e);
      if (t === "claimed" || t === "already-claimed") {
        (await P(vn, (a) => (a?.includes(n) ? a : [...(a ?? []), n])),
          await P("indieGalaGames", (a) => {
            if (!a) return a;
            const s = xs(a, [n]);
            return s.some((o, c) => o.claimed !== a[c].claimed) ? s : a;
          }),
          await G(
            `${A.IndieGala} claim ${i}: ${t === "claimed" ? "claimed" : "already in library"}`,
          ));
        return;
      }
      if (t === "signed-out") {
        (await dt(A.IndieGala, !1),
          await P(Qi, () => ({})),
          await G(`${A.IndieGala} claim ${i}: signed out, so not claimed`),
          await this.showProblemBadge());
        return;
      }
      const r =
        t === "unreadable" ? "failed, the page lacked what the claim needs" : t;
      await G(`${A.IndieGala} claim ${i}: ${r}, tried again in a day`);
    },
    async checkIndieGalaWheel(t) {
      if (!t) return;
      const e = new Date().toISOString(),
        n = await k("indieGalaWheelLastCheck");
      (n && !Ce(n, e)) ||
        ((await k(rt[A.IndieGala])) !== !1 &&
          (await Eg((i, r) => this.fetchStore(i, r)),
          await this.openTabAndSendActionToContent(Tf, "spinWheel"),
          await D("indieGalaWheelLastCheck", e)));
    },
    async checkPrimeGaming(t, e = !1, n = !0) {
      if (!t) return;
      const i = await this.lunaSiteOrigin();
      let r = null;
      try {
        ((r = await this.loadPrimeLookup(i)),
          await this.recordStoreOk(A.PrimeGaming));
      } catch (l) {
        const u = await this.missingLunaRegionalHost(l);
        if (u) {
          (console.info(
            `Prime Gaming: Amazon redirects to ${u}, which this extension has no access to`,
          ),
            await this.recordStoreOk(A.PrimeGaming),
            await D(Ct, u));
          return;
        }
        (console.warn(
          "Prime Gaming background lookup failed; falling back to the claims page",
        ),
          await this.recordStoreFailure(A.PrimeGaming, l));
      }
      const a = r && i === kt ? await this.ungrantedLunaSite() : null;
      if (a && r?.status === "signed-out") {
        await this.dropLunaSiteIfNotRedirected(a);
        return;
      }
      if (
        (a && (await D(Ct, null)),
        r?.status === "signed-out" &&
          (await dt(A.PrimeGaming, !1),
          await D(Wi, null),
          await D(
            "primeGamingGames",
            Gr(r.offers, i).map((l) => l.game),
          ),
          !e))
      )
        return;
      if (r?.status === "no-prime") {
        (console.info(
          "Prime Gaming: signed in without a Prime membership; nothing to claim",
        ),
          await dt(A.PrimeGaming, !0),
          await In(!1),
          await D("primeGamingGames", []));
        return;
      }
      if (r?.status === "ok") {
        await this.claimPrimeOffers(r.offers, e, i, n);
        return;
      }
      const s = new Date(),
        o = await k("primeGamingLastCheck");
      if (!e && !rp(o, s)) return;
      const c = i === kt ? Tc : `${i}/claims/home`;
      try {
        await this.openTabAndSendActionToContent(c, "getFreeGames");
      } catch (l) {
        console.warn("Prime Gaming's claims page got no answer:", l);
        return;
      }
      await D("primeGamingLastCheck", s.toISOString());
    },
    async ungrantedLunaSite() {
      const t = await k(Ct);
      return Yt(t) && !(await this.readGrantedAccess()).has(t) ? t : null;
    },
    async lunaSiteOrigin() {
      const t = await k(Ct);
      return Yt(t) && (await this.readGrantedAccess()).has(t)
        ? `https://${t}`
        : kt;
    },
    async missingLunaRegionalHost(t) {
      if (Ke(t) !== "network") return null;
      try {
        const e = await this.readGrantedAccess(),
          n = (s) => Yt(s) && !e.has(s),
          i = await k(Ct),
          r = await this.isRedirectedToRegionalLuna();
        if (n(i)) return i;
        if (!r || !(await this.isLunaRegionCheckDue())) return null;
        const a = await this.landingHostAfterStamp();
        return n(a) ? a : null;
      } catch (e) {
        return (
          console.warn(
            "Prime Gaming: finding the regional Luna site failed:",
            e,
          ),
          null
        );
      }
    },
    async dropLunaSiteIfNotRedirected(t) {
      try {
        if (
          !(await this.isLunaRegionCheckDue()) ||
          (await this.landingHostAfterStamp()) !== en ||
          (await this.ungrantedLunaSite()) !== t
        )
          return;
        (await D(Ct, null),
          await G(
            `${A.PrimeGaming}: ${en} no longer sends this browser to ${t}, so its site is no longer asked for`,
          ));
      } catch (e) {
        console.warn("Prime Gaming: checking the stored Luna site failed:", e);
      }
    },
    async isLunaRegionCheckDue() {
      const t = await k(vr);
      return t === null || !(Date.now() - new Date(t).getTime() < Kc);
    },
    async landingHostAfterStamp() {
      await D(vr, new Date().toISOString());
      try {
        return await this.findLunaLandingHost();
      } catch (t) {
        return (
          console.warn("Prime Gaming: the Luna claims tab failed:", t),
          null
        );
      }
    },
    lunaLandingSettleMs: nw,
    async findLunaLandingHost() {
      const t = await S.tabs.create({ url: qn, active: !1 });
      if (!t?.id) return null;
      const e = t.id;
      try {
        await this.waitForTabToLoad(e);
        const n = async () => ec((await S.tabs.get(e)).url);
        let i = await n();
        for (let r = this.lunaLandingSettleMs; r > 0 && !Yt(i); r -= jo)
          (await this.wait(Math.min(jo, r)), (i = await n()));
        return i;
      } finally {
        await S.tabs.remove(e).catch(() => {});
      }
    },
    primeRecheck: null,
    recheckPrimeLogin() {
      return (
        (this.primeRecheck ??= this.runPrimeRecheck().finally(() => {
          this.primeRecheck = null;
        })),
        this.primeRecheck
      );
    },
    async runPrimeRecheck(t) {
      t === void 0 && (t = await this.lunaSiteOrigin());
      let e;
      try {
        e = await this.loadPrimeLookup(t);
      } catch (n) {
        if (await this.recheckOnOpenLunaSite(t)) return;
        const i = await this.missingLunaRegionalHost(n);
        if (!i) throw n;
        await D(Ct, i);
        return;
      }
      if (e.status === "ok") (await dt(A.PrimeGaming, !0), await In(!0));
      else if (e.status === "no-prime")
        (await dt(A.PrimeGaming, !0), await In(!1));
      else {
        if (await this.recheckOnOpenLunaSite(t)) return;
        if (t === kt) {
          const n = await this.ungrantedLunaSite();
          n && (await this.dropLunaSiteIfNotRedirected(n));
        }
      }
    },
    async recheckOnOpenLunaSite(t) {
      const e = await this.openLunaSite();
      return !e || t !== kt
        ? !1
        : (await D(Ct, e),
          (await this.readGrantedAccess()).has(e) &&
            (await this.runPrimeRecheck(`https://${e}`)),
          !0);
    },
    async openLunaSite() {
      try {
        const t = await S.tabs.query({ url: oe.map((n) => `https://${n}/*`) }),
          [e] = [...t].sort(
            (n, i) => (i.lastAccessed ?? 0) - (n.lastAccessed ?? 0),
          );
        return Dr(e?.url);
      } catch (t) {
        return (
          console.warn("Prime Gaming: reading the open Luna tabs failed:", t),
          null
        );
      }
    },
    async handlePrimeSwitchOn() {
      try {
        if (
          this.isRunInProgress ||
          (await k("primeGamingCheck")) !== !0 ||
          !z(ne[A.PrimeGaming], await this.readGrantedAccess()) ||
          (await k(rt[A.PrimeGaming])) === !0
        )
          return;
        await this.recheckPrimeLogin();
      } catch (t) {
        (console.error("handlePrimeSwitchOn failed:", t),
          await R("handlePrimeSwitchOn", t));
      }
    },
    async handleLunaSiteGranted(t) {
      try {
        const e = await k(Ct);
        if (
          !Yt(e) ||
          !(t.origins ?? []).some((n) => Jt[e].includes(n)) ||
          this.isRunInProgress ||
          (await k("primeGamingCheck")) !== !0 ||
          !z(ne[A.PrimeGaming], await this.readGrantedAccess()) ||
          (await k(rt[A.PrimeGaming])) === !0
        )
          return;
        (await this.primeRecheck?.catch(() => {}),
          await this.recheckPrimeLogin());
      } catch (e) {
        (console.error("handleLunaSiteGranted failed:", e),
          await R("handleLunaSiteGranted", e));
      }
    },
    async handleFabSwitchOn() {
      try {
        if ((await k("fabCheck")) !== !0) return;
        for (const t of [Ic, kc]) await P(t, (e) => vc(e, A.Fab) ?? e);
      } catch (t) {
        (console.error("handleFabSwitchOn failed:", t),
          await R("handleFabSwitchOn", t));
      }
    },
    isRedirectedToRegionalLuna() {
      return zc((t, e) => this.fetchStore(t, e));
    },
    async loadPrimeLookup(t = kt) {
      const e = new URL(S.runtime.getURL("/")).host;
      return (
        await nl(S.declarativeNetRequest, e),
        qc((n, i) => this.fetchStore(n, i), t)
      );
    },
    async claimPrimeOffers(t, e = !1, n = kt, i = !0) {
      const r = Gr(t, n),
        a = r.map((m) => m.game);
      if (
        (await D("primeGamingGames", a),
        await dt(A.PrimeGaming, !0),
        await In(!0),
        await this.setAsideStalePrimeWarning(a),
        !i)
      )
        return;
      const s = await Z(Object.values(tn)),
        o = await this.readGrantedAccess(),
        c = [...Nc(s)].filter((m) => z(tn[m], o)),
        l = Vc(r, new Set(c)),
        u = new Date(),
        d =
          (await P("primeGamingClaimAttempts", (m) => ce(m ?? {}, [], a, u))) ??
          {},
        h = e ? vg : Gg(r, l, await this.isGogSignedOut(), u),
        y = l.filter(
          (m) => !h.unlinked.includes(m) && !h.waitingForGog.includes(m),
        );
      await this.reportPrimeProblems(h, y, d, u);
      const p = e ? y : De(y, d, u),
        f = async (m) => {
          await P("primeGamingClaimAttempts", (w) =>
            ce(w ?? {}, [m], a, new Date()),
          );
        };
      p.length > 0 && (await this.claimGames(p, void 0, { beforeOpen: f }));
    },
    async isGogSignedOut() {
      const { gogCheck: t, [rt[A.GOG]]: e } = await Z(["gogCheck", rt[A.GOG]]);
      return ie({ gogCheck: t }).claimGog && e === !1;
    },
    async setAsideStalePrimeWarning(t) {
      const e = (n) => new Set(n.map((i) => re(A.PrimeGaming, i.link) ?? ""));
      (await P(Xi, (n) => Fg(n, e(t))),
        await this.setAsideStaleClaimWarning(
          A.PrimeGaming,
          e(t),
          e(t.filter((n) => n.claimed === !0)),
        ));
    },
    async stampPrimeReport(t) {
      const e = re(A.PrimeGaming, t);
      e && (await P(Xi, (n) => $g(n, e, new Date())));
    },
    async reportPrimeProblems(t, e, n, i) {
      try {
        t.waitingForGog.length > 0 &&
          (await ue(
            `${A.PrimeGaming}: waiting for the GOG sign-in: ${t.waitingForGog.length} GOG`,
            Je,
          ));
        const r = (await k(Xi)) ?? {},
          a = (l) => r[re(A.PrimeGaming, l.link) ?? ""],
          s = e.filter((l) => Rg(n[l.link], a(l), i));
        for (const l of s)
          (await this.stampPrimeReport(l.link),
            await this.recordClaimProblem(
              A.PrimeGaming,
              "unfinished",
              void 0,
              `Amazon still lists it unclaimed after the try at ${n[l.link]}`,
              l.link,
            ));
        const o = await k(It(A.PrimeGaming, "claim")),
          c = t.unlinked.find((l) => Tg(o, a(l) !== void 0));
        if (c) {
          for (const l of t.unlinked) await this.stampPrimeReport(l.link);
          await this.recordClaimProblem(
            A.PrimeGaming,
            "action",
            "healthPrimeLinkAccount",
            c.store,
            c.link,
          );
        }
      } catch (r) {
        await R("reportPrimeProblems", r);
      }
    },
    async recheckFabSignIn(t) {
      const e = await this.fetchStore(t ? Nl(t) : Ol, {
        credentials: "include",
        cache: "no-store",
        redirect: "manual",
      });
      (await e.body?.cancel().catch(() => {}),
        e.status === 200 && (await dt(A.Fab, !0)));
    },
    async recheckLogins(t = new Date()) {
      const e = await k(qo),
        n = !!e && t.getTime() - new Date(e).getTime() < dw,
        i = this.isRunInProgress || n,
        r = n && !this.isRunInProgress ? bh(await k(wh), t) : null,
        a = (await k(rt[A.Fab])) === !1,
        s = i ? [r, a ? A.Fab : null].filter((m) => m !== null) : null;
      if (s?.length === 0) return;
      (!i || r !== null) && (await D(qo, t.toISOString()));
      const {
          epicCheck: o,
          fabCheck: c,
          gogCheck: l,
          indieGalaCheck: u,
          primeGamingCheck: d,
        } = await Z([
          "epicCheck",
          "fabCheck",
          "gogCheck",
          "indieGalaCheck",
          "primeGamingCheck",
        ]),
        h = ie({
          epicCheck: o,
          fabCheck: c,
          gogCheck: l,
          indieGalaCheck: u,
          primeGamingCheck: d,
        }),
        y = await this.readGrantedAccess(),
        p = (m, w) => this.fetchStore(m, w),
        f = [
          [
            A.Fab,
            h.claimFab && z(ne[A.Fab], y),
            async () => {
              const m = dr(await k(an)) ?? dr(await k($e));
              await this.recheckFabSignIn(m);
            },
          ],
          [
            A.GOG,
            h.claimGog && z(ne[A.GOG], y),
            async () => {
              (await Ls(p)).unauthorized || (await dt(A.GOG, !0));
            },
          ],
          [
            A.IndieGala,
            h.claimIndieGala && z(ne[A.IndieGala], y),
            async () => {
              const { loginState: m } = await Hs(p);
              m === !0 && (await dt(A.IndieGala, !0));
            },
          ],
          [
            A.PrimeGaming,
            h.claimPrimeGaming && z(ne[A.PrimeGaming], y),
            () => this.recheckPrimeLogin(),
          ],
        ];
      for (const [m, w, b] of f)
        if (!(!w || (s !== null && !s.includes(m))))
          try {
            const E = (await k(rt[m])) === !0,
              I = m === A.PrimeGaming && (await k(Wi)) === !1;
            if (E && !I) continue;
            await b();
          } catch (E) {
            console.error(`recheckLogins failed for ${m}:`, E);
          }
    },
    async setBadgeText(t) {
      await Og(t);
    },
  };
  function nc() {
    try {
      return S.runtime.getManifest().version;
    } catch {
      return "?";
    }
  }
  const bw = ac(yw);
  function Sw() {}
  function xn(t, ...e) {}
  const Cw = {
    debug: (...t) => xn(console.debug, ...t),
    log: (...t) => xn(console.log, ...t),
    warn: (...t) => xn(console.warn, ...t),
    error: (...t) => xn(console.error, ...t),
  };
  let hr;
  try {
    ((hr = bw.main()),
      hr instanceof Promise &&
        console.warn(
          "The background's main() function return a promise, but it must be synchronous",
        ));
  } catch (t) {
    throw (Cw.error("The background crashed on startup!"), t);
  }
  return hr;
})();
