function p$() {
  let {
      state: e,
      t,
      tx: n,
      L: r,
      fmtDate: i,
      go: a,
      focus: o,
      dispatch: s,
      toast: c,
      can: l,
      rel: RL,
    } = H(),
    u = l(`event.update`),
    d = [...e.events].sort(
      (t, n) =>
        ka(e.assessments.find((e) => e.eventId === n.id).scores) -
        ka(e.assessments.find((e) => e.eventId === t.id).scores),
    ),
    [f, p] = (0, b.useState)(o && o.startsWith(`E`) ? o : d[0].id),
    [m, h] = (0, b.useState)(`what`),
    [g, _] = (0, b.useState)(null);
  (0, b.useEffect)(() => {
    o && o.startsWith(`E`) && p(o);
  }, [o]);
  let v = e.events.find((e) => e.id === f),
    y = e.assessments.find((e) => e.eventId === f),
    x = e.plans.find((e) => e.eventId === f),
    S = ka(y.scores),
    C = Aa(S),
    SC = (z) => ka(e.assessments.find((q) => q.eventId === z.id).scores),
    MAT = y.materials.map((q) => ({ ...q, m: e.materials.find((z) => z.id === q.materialId) })),
    SUP = y.exposure
      .map((q) => ({ ...q, s: e.suppliers.find((z) => z.id === q.supplierId) }))
      .filter((q) => q.s),
    HOTM = new Set(MAT.filter((q) => q.coverageGapDays > 0).map((q) => q.materialId)),
    supHot = (q) => q.s.materials.some((z) => HOTM.has(z)),
    fromSup = (q) => SUP.filter((z) => z.s.materials.includes(q.materialId)).map((z) => z.s.name),
    ANY = HOTM.size > 0,
    LR = (0, b.useRef)(null),
    [HL, setHL] = (0, b.useState)(null),
    [RS, setRS] = (0, b.useState)(S),
    PR = l$(v, y, x),
    CS = c$[PR.current - 1],
    [ALL, setALL] = (0, b.useState)(!1),
    [SP, setSP] = (0, b.useState)(!1),
    [SPO, setSPO] = (0, b.useState)(!1),
    [HVN, setHVN] = (0, b.useState)(null),
    [DX, setDX] = (0, b.useState)(!1),
    [HVB, setHVB] = (0, b.useState)(null),
    FXR = (0, b.useRef)(null),
    [WR, setWR] = (0, b.useState)([]),
    MN = (q) => (q.m ? r(q.m.name) : q.materialId),
    HOT = [...MAT]
      .filter((q) => q.coverageGapDays > 0)
      .sort((q1, q2) => q2.coverageGapDays - q1.coverageGapDays)[0],
    SUPV = SUP,
    MATV = MAT,
    HIDS = SUP.length - SUPV.length,
    FAC = [
      [`ia_severity`, y.scores.severity, 40],
      [`ia_likelihood`, y.scores.likelihood, 30],
      [`ia_bizimpact`, y.scores.impact, 30],
    ].map(([k0, v0, w0]) => ({ k: k0, v: v0, w: w0, pts: Math.round((v0 * w0) / 5) })),
    HIDM = MAT.length - MATV.length,
    FXE = [
      ...SUP.map((q) => ({ a: `ev`, c: `s${q.supplierId}`, h: supHot(q) })),
      ...SUP.flatMap((q) =>
        MAT.filter((m0) => q.s.materials.includes(m0.materialId)).map((m0) => ({
          a: `s${q.supplierId}`,
          c: `m${m0.materialId}`,
          h: m0.coverageGapDays > 0,
        })),
      ),
      ...MAT.map((m0) => ({ a: `m${m0.materialId}`, c: `us`, h: m0.coverageGapDays > 0 })),
    ],
    MK = (q) => {
      let nm = q.m ? q.m.name.en : ``,
        mm = nm.match(/\(([A-Z]{2,})\)/);
      return mm ? mm[1] : (/^[A-Z]{2,}\b/.exec(nm) || [])[0];
    },
    IMPL = y.impacts.map((q) => {
      let d = (q.detail?.en || ``).split(/[^A-Za-z]+/);
      return MAT.filter((z) => {
        let k0 = MK(z);
        return k0 && d.includes(k0);
      }).map((z) => z.materialId);
    }),
    FS = (() => {
      let B0 = HVN
        ? HVN === `ev` || HVN === `us`
          ? []
          : [HVN]
        : HVB != null && IMPL[HVB]
          ? IMPL[HVB].map((z) => `m${z}`)
          : [];
      if (!B0.length) return null;
      let s0 = new Set(B0),
        up = (z) =>
          FXE.filter((e0) => e0.c === z).forEach((e0) => {
            s0.has(e0.a) || (s0.add(e0.a), up(e0.a));
          }),
        dn = (z) =>
          FXE.filter((e0) => e0.a === z).forEach((e0) => {
            s0.has(e0.c) || (s0.add(e0.c), dn(e0.c));
          });
      B0.forEach((z) => {
        up(z), dn(z);
      });
      return s0;
    })(),
    GAPN = MAT.filter((q) => q.coverageGapDays > 0).length,
    ROLES = [
      [`Procurement Manager`, `ผู้จัดการฝ่ายจัดซื้อ`],
      [`Risk Manager`, `ผู้จัดการความเสี่ยง`],
      [`Administrator`, `ผู้ดูแลระบบ`],
      [`Procurement Officer`, `เจ้าหน้าที่จัดซื้อ`],
    ].filter((z) => (PR.next?.en || ``).includes(z[0])),
    EVI0 =
      {
        weather: pn,
        logistics: xi,
        infrastructure: qi,
        geophysical: Di,
        labor: Ui,
        geopolitical: zn,
        regulatory: ln,
      }[v.category] || Di;
  (0, b.useEffect)(() => {
    setALL(!1), setHVN(null), setHVB(null);
  }, [f]);
  (0, b.useEffect)(() => {
    let C0 = FXR.current;
    if (!C0) return;
    let calc = () => {
      if (getComputedStyle(C0).getPropertyValue(`--fx-wires`).trim() === `0`) {
        setWR([]);
        return;
      }
      let pos = (k0) => {
        let el = C0.querySelector(`[data-fx="${k0}"]`);
        if (!el) return null;
        let xx = 0,
          yy = 0,
          n0 = el;
        while (n0 && n0 !== C0) {
          (xx += n0.offsetLeft), (yy += n0.offsetTop), (n0 = n0.offsetParent);
        }
        return { x: xx, y: yy, w: el.offsetWidth, h: el.offsetHeight };
      };
      setWR(
        FXE.map((e0) => {
          let A0 = pos(e0.a),
            B0 = pos(e0.c);
          if (!A0 || !B0) return null;
          let x1 = A0.x + A0.w,
            y1 = A0.y + A0.h / 2,
            x2 = B0.x,
            y2 = B0.y + B0.h / 2,
            mx = (x1 + x2) / 2;
          return { ...e0, d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}` };
        }).filter(Boolean),
      );
    };
    calc();
    let ro = new ResizeObserver(calc);
    ro.observe(C0);
    return () => ro.disconnect();
  }, [f, MAT.length, SUP.length]);
  (0, b.useEffect)(() => {
    try {
      if (sessionStorage.getItem(`vw-ia-spot`)) return;
      sessionStorage.setItem(`vw-ia-spot`, `1`);
    } catch (e0) {}
    if (window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches) return;
    setSP(!0);
    let tm = setTimeout(() => setSP(!1), 2e3);
    return () => clearTimeout(tm);
  }, []);
  (0, b.useLayoutEffect)(() => {
    let el = LR.current?.querySelector(`[aria-current]`);
    el && setHL({ top: el.offsetTop, height: el.offsetHeight });
  }, [f, d.length]);
  (0, b.useEffect)(() => {
    if (window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches) {
      setRS(S);
      return;
    }
    let t0 = performance.now(),
      raf,
      st = (nw) => {
        let q = Math.min(1, (nw - t0) / 1100);
        setRS(Math.round(S * (1 - Math.pow(1 - q, 3))));
        q < 1 && (raf = requestAnimationFrame(st));
      };
    setRS(0);
    raf = requestAnimationFrame(st);
    return () => cancelAnimationFrame(raf);
  }, [f, S]);
  return (0, V.jsxs)(V.Fragment, {
    children: [
      (0, V.jsx)(uv, { title: t(`ia_title`), sub: t(`ia_sub`) }),
      (0, V.jsx)(`div`, {
        className: `lg:hidden mb-3 vw-ia-pickw`,
        children: (0, V.jsx)(vv, {
          label: t(`ia_pick`),
          value: f,
          onChange: p,
          options: d.map((e) => ({ value: e.id, label: `${r(e.title)} — ${r(e.location)}` })),
        }),
      }),
      (0, V.jsxs)(`div`, {
        className: `vw-ia`,
        children: [
          (0, V.jsxs)(`aside`, {
            className: `vw-ia-list`,
            "aria-label": n(`Disruptions`, `เหตุการณ์`),
            children: [
              (0, V.jsx)(`div`, {
                className: `vw-ia-lh`,
                children: n(
                  `${d.length} disruptions · sorted by risk score`,
                  `${d.length} เหตุการณ์ · เรียงตามคะแนนความเสี่ยง`,
                ),
              }),
              (0, V.jsxs)(`ul`, {
                ref: LR,
                children: [
                  (0, V.jsx)(`span`, {
                    className: `vw-ia-hl`,
                    "aria-hidden": !0,
                    style: HL ? { top: HL.top, height: HL.height } : { opacity: 0 },
                  }),
                  ...d.map((z) => {
                    let k = SC(z);
                    return (0, V.jsx)(
                      `li`,
                      {
                        children: (0, V.jsxs)(`button`, {
                          type: `button`,
                          onClick: () => p(z.id),
                          "aria-current": z.id === f ? `true` : void 0,
                          className: cv(`vw-ia-it`, z.id === f && `on`),
                          children: [
                            (0, V.jsx)(`span`, {
                              className: `vw-ia-bar`,
                              style: { background: z.status === `resolved` ? `#a1a1aa` : W[Aa(k)] },
                            }),
                            (0, V.jsxs)(`span`, {
                              className: `min-w-0 flex-1`,
                              children: [
                                (0, V.jsx)(`span`, { className: `vw-ia-t`, children: r(z.title) }),
                                (0, V.jsxs)(`span`, {
                                  className: `vw-ia-s`,
                                  children: [r(z.location), ` · `, RL(z.detected)],
                                }),
                              ],
                            }),
                            (0, V.jsx)(`span`, {
                              className: `vw-ia-k`,
                              title: t(`ia_overall`),
                              children: k,
                            }),
                          ],
                        }),
                      },
                      z.id,
                    );
                  }),
                ],
              }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            className: cv(`vw-ia-main`, SP && `spot`),
            children: [
              (0, V.jsxs)(O0, {
                className: `vw-ia-head gap-0 p-4`,
                children: [
                  (0, V.jsxs)(`div`, {
                    className: `vw-ia-hmain`,
                    children: [
                      (0, V.jsxs)(`div`, {
                        className: `vw-ia-hrow`,
                        children: [
                          (0, V.jsxs)(`div`, {
                            className: `vw-ia-ring`,
                            title: `${t(`ia_overall`)} ${S}/100`,
                            children: [
                              (0, V.jsxs)(`svg`, {
                                viewBox: `0 0 64 64`,
                                width: 64,
                                height: 64,
                                "aria-hidden": !0,
                                children: [
                                  (0, V.jsx)(`circle`, {
                                    cx: 32,
                                    cy: 32,
                                    r: 27,
                                    fill: `none`,
                                    style: { stroke: `var(--border)` },
                                    strokeWidth: 7,
                                  }),
                                  (0, V.jsx)(`circle`, {
                                    cx: 32,
                                    cy: 32,
                                    r: 27,
                                    fill: `none`,
                                    stroke: W[C],
                                    strokeWidth: 7,
                                    strokeLinecap: `round`,
                                    pathLength: 100,
                                    strokeDasharray: `${RS} 100`,
                                    transform: `rotate(-90 32 32)`,
                                  }),
                                ],
                              }),
                              (0, V.jsx)(`b`, { children: RS }),
                            ],
                          }),
                          (0, V.jsxs)(`div`, {
                            className: `min-w-0`,
                            children: [
                              (0, V.jsxs)(`div`, {
                                className: `flex flex-wrap items-center gap-2 text-xs text-muted-foreground`,
                                children: [
                                  (0, V.jsx)(D0, {
                                    variant: `outline`,
                                    className: `font-normal`,
                                    children: t(`cat_${v.category}`),
                                  }),
                                  (0, V.jsx)(`span`, { children: r(v.location) }),
                                  (0, V.jsx)(`span`, { children: `·` }),
                                  (0, V.jsx)(`span`, { children: i(v.detected, !0) }),
                                ],
                              }),
                              (0, V.jsxs)(`div`, {
                                className: `flex flex-wrap items-center gap-2.5 mt-1.5`,
                                children: [
                                  (0, V.jsx)(`h2`, {
                                    className: `text-xl font-semibold tracking-tight leading-tight`,
                                    children: r(v.title),
                                  }),
                                  (0, V.jsx)(dv, { sev: C, solid: !0 }),
                                  (0, V.jsxs)(`span`, {
                                    className: `text-sm text-muted-foreground tabular`,
                                    children: [
                                      t(`ia_overall`),
                                      ` `,
                                      (0, V.jsx)(`span`, {
                                        className: `font-semibold text-foreground`,
                                        children: S,
                                      }),
                                      `/100`,
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, V.jsx)(`p`, {
                        className: `vw-ia-bl`,
                        children: HOT
                          ? (0, V.jsxs)(V.Fragment, {
                              children: [
                                (0, V.jsx)(`em`, {
                                  children: n(
                                    `${MN(HOT)} could run short for ~${HOT.coverageGapDays} days`,
                                    `${MN(HOT)} อาจขาดประมาณ ${HOT.coverageGapDays} วัน`,
                                  ),
                                }),
                                n(
                                  ` because ${fromSup(HOT).join(`, `) || r(v.title)} is affected.`,
                                  ` เพราะ ${fromSup(HOT).join(`, `) || r(v.title)} ได้รับผลกระทบ`,
                                ),
                              ],
                            })
                          : MAT.length
                            ? n(
                                `${SUP.length} supplier${SUP.length === 1 ? ` is` : `s are`} exposed, but stock covers the affected materials for now.`,
                                `ซัพพลายเออร์ ${SUP.length} รายได้รับผลกระทบ แต่สต็อกวัตถุดิบยังพอในตอนนี้`,
                              )
                            : r(v.summary),
                      }),
                      (0, V.jsxs)(`div`, {
                        className: `vw-ia-actions`,
                        children: [
                          (0, V.jsxs)(Zy, {
                            open: SPO,
                            onOpenChange: setSPO,
                            children: [
                              (0, V.jsx)(kte, {
                                asChild: !0,
                                children: (0, V.jsxs)(`button`, {
                                  type: `button`,
                                  className: cv(`vw-ia-stagepill`, SPO && `on`),
                                  "aria-label": n(
                                    `Risk management stage: show details`,
                                    `ขั้นตอนบริหารความเสี่ยง: ดูรายละเอียด`,
                                  ),
                                  children: [
                                    (0, V.jsx)(`i`, {
                                      className: `vw-ia-stagepill-ring`,
                                      style: {
                                        "--p": `${((PR.complete ? 7 : PR.current) / 7) * 100}%`,
                                      },
                                      "aria-hidden": !0,
                                    }),
                                    PR.complete
                                      ? n(`All stages complete`, `ครบทุกขั้นตอนแล้ว`)
                                      : n(
                                          `Stage ${PR.current} of 7 · ${r(CS.name)}`,
                                          `ขั้นที่ ${PR.current}/7 · ${r(CS.name)}`,
                                        ),
                                    (0, V.jsx)(`span`, {
                                      className: `vw-ia-stagepill-car`,
                                      "aria-hidden": !0,
                                      children: `▾`,
                                    }),
                                  ],
                                }),
                              }),
                              (0, V.jsxs)(Qy, {
                                align: `start`,
                                sideOffset: 10,
                                className: `vw-ia-stpop`,
                                children: [
                                  (0, V.jsxs)(`div`, {
                                    className: `vw-ia-stpop-h`,
                                    children: [
                                      (0, V.jsx)(`small`, {
                                        children: n(
                                          `Risk management · ISO 31000`,
                                          `บริหารความเสี่ยง · ISO 31000`,
                                        ),
                                      }),
                                      (0, V.jsx)(`b`, {
                                        children: PR.complete
                                          ? n(`All 7 stages complete`, `ครบทั้ง 7 ขั้นตอนแล้ว`)
                                          : n(
                                              `Stage ${PR.current} of 7`,
                                              `ขั้นที่ ${PR.current} จาก 7`,
                                            ),
                                      }),
                                    ],
                                  }),
                                  (0, V.jsx)(`ol`, {
                                    className: `vw-ia-stpop-bar`,
                                    children: c$.map((q) =>
                                      (0, V.jsx)(
                                        `li`,
                                        {
                                          className: `is-${PR.states[q.n]}`,
                                          title: `${q.n}. ${r(q.name)}`,
                                          style: { animationDelay: `${q.n * 0.04}s` },
                                        },
                                        q.n,
                                      ),
                                    ),
                                  }),
                                  (0, V.jsxs)(`div`, {
                                    className: `vw-ia-stpop-now`,
                                    children: [
                                      (0, V.jsx)(`span`, {
                                        className: `vw-ia-stpop-n`,
                                        children: PR.complete
                                          ? (0, V.jsx)(Wt, { className: `size-3.5` })
                                          : PR.current,
                                      }),
                                      (0, V.jsxs)(`div`, {
                                        className: `min-w-0`,
                                        children: [
                                          (0, V.jsx)(`b`, { children: r(CS.name) }),
                                          (0, V.jsx)(`p`, { children: r(CS.what) }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, V.jsxs)(`dl`, {
                                    className: `vw-ia-stpop-dl`,
                                    children: [
                                      (0, V.jsx)(`dt`, { children: n(`Next step`, `ขั้นต่อไป`) }),
                                      (0, V.jsx)(`dd`, { children: r(PR.next) }),
                                      !PR.complete &&
                                        (0, V.jsx)(`dt`, {
                                          children: n(`Needed`, `สิ่งที่ต้องมี`),
                                        }),
                                      !PR.complete && (0, V.jsx)(`dd`, { children: r(CS.needs) }),
                                    ],
                                  }),
                                  (0, V.jsxs)(`button`, {
                                    type: `button`,
                                    className: `vw-ia-stpop-go`,
                                    onClick: () => {
                                      setSPO(!1);
                                      let d0 = document.getElementById(`vw-ia-iso`);
                                      d0 &&
                                        ((d0.open = !0),
                                        setTimeout(
                                          () =>
                                            d0.scrollIntoView({
                                              behavior: `smooth`,
                                              block: `center`,
                                            }),
                                          60,
                                        ));
                                    },
                                    children: [
                                      n(`See all 7 steps`, `ดูขั้นตอนทั้ง 7`),
                                      (0, V.jsx)(`span`, { "aria-hidden": !0, children: `↓` }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, V.jsxs)(`div`, {
                            className: `vw-ia-status`,
                            children: [
                              (0, V.jsx)(`span`, { children: n(`Status`, `สถานะ`) }),
                              (0, V.jsxs)(`div`, {
                                className: cv(`vw-ia-seg`, !u && `ro`),
                                role: `radiogroup`,
                                "aria-label": t(`ev_setStatus`),
                                title: u
                                  ? t(`ev_setStatus`)
                                  : n(`View only for your role`, `บทบาทของคุณดูได้อย่างเดียว`),
                                style: {
                                  "--i": Math.max(
                                    0,
                                    [`active`, `monitoring`, `resolved`].indexOf(v.status),
                                  ),
                                },
                                children: [
                                  (0, V.jsx)(`span`, {
                                    className: `vw-ia-seg-th`,
                                    "aria-hidden": !0,
                                  }),
                                  ...[`active`, `monitoring`, `resolved`].map((q) =>
                                    (0, V.jsx)(
                                      `button`,
                                      {
                                        type: `button`,
                                        role: `radio`,
                                        "aria-checked": v.status === q,
                                        disabled: !u,
                                        className: cv(v.status === q && `on`),
                                        onClick: () => {
                                          v.status !== q &&
                                            (s({ type: `eventStatus`, id: v.id, status: q }),
                                            c(`${r(v.title)} → ${t(`ev_${q}`)}`));
                                        },
                                        children: t(`ev_${q}`),
                                      },
                                      q,
                                    ),
                                  ),
                                ],
                              }),
                            ],
                          }),
                          x
                            ? (0, V.jsxs)(hv, {
                                variant: `primary`,
                                onClick: () => a(`actions`, x.id),
                                children: [t(`ia_toActions`), ` `, (0, V.jsx)(Ot, { size: 15 })],
                              })
                            : (0, V.jsxs)(hv, {
                                variant: `primary`,
                                onClick: () => _(y.exposure[0]?.supplierId ?? null),
                                children: [(0, V.jsx)(di, { size: 15 }), ` `, t(`sup_requestBtn`)],
                              }),
                        ],
                      }),
                    ],
                  }),
                  (0, V.jsxs)(`div`, {
                    className: cv(`vw-ia-big`, HOT && `hot`),
                    children: [
                      (0, V.jsx)(`b`, {
                        children: HOT
                          ? n(`${HOT.coverageGapDays} days`, `${HOT.coverageGapDays} วัน`)
                          : SUP.length,
                      }),
                      (0, V.jsx)(`span`, {
                        children: HOT
                          ? n(`material gap`, `วัตถุดิบขาดช่วง`)
                          : n(
                              SUP.length === 1 ? `supplier exposed` : `suppliers exposed`,
                              `ซัพพลายเออร์ที่เสี่ยง`,
                            ),
                      }),
                    ],
                  }),
                ],
              }),
              (0, V.jsxs)(
                `div`,
                {
                  className: `vw-ia-spine`,
                  children: [
                    (0, V.jsxs)(`section`, {
                      className: cv(`vw-ia-sec`),
                      children: [
                        (0, V.jsx)(`span`, {
                          className: `vw-ia-num`,
                          "aria-hidden": !0,
                          children: `1`,
                        }),
                        (0, V.jsxs)(`details`, {
                          className: `vw-ia-det`,
                          children: [
                            (0, V.jsxs)(`summary`, {
                              children: [
                                (0, V.jsxs)(`span`, {
                                  className: `min-w-0 flex-1`,
                                  children: [
                                    (0, V.jsx)(`b`, { children: t(`ia_q1`) }),
                                    (0, V.jsx)(`span`, {
                                      className: `vw-ia-sum`,
                                      children: r(v.summary),
                                    }),
                                  ],
                                }),
                                (0, V.jsx)(f$, { kind: `confirmed` }),
                                (0, V.jsx)(`span`, { className: `vw-ia-chev`, "aria-hidden": !0 }),
                              ],
                            }),
                            (0, V.jsxs)(`div`, {
                              className: `vw-ia-detbody`,
                              children: [
                                (0, V.jsx)(`p`, {
                                  className: `text-sm leading-snug`,
                                  children: r(v.summary),
                                }),
                                (0, V.jsx)(`ul`, {
                                  className: `space-y-1.5 mt-3 text-sm`,
                                  children: y.confirmed.map((e, t) =>
                                    (0, V.jsxs)(
                                      `li`,
                                      {
                                        className: `flex gap-2 text-muted-foreground`,
                                        children: [
                                          (0, V.jsx)(en, {
                                            size: 14,
                                            className: `text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5`,
                                          }),
                                          r(e),
                                        ],
                                      },
                                      t,
                                    ),
                                  ),
                                }),
                                (0, V.jsxs)(`div`, {
                                  className: `vw-ia-ass`,
                                  children: [
                                    (0, V.jsxs)(`div`, {
                                      className: `vw-ia-ass-h`,
                                      children: [
                                        (0, V.jsx)(`span`, { children: t(`ia_assumptions`) }),
                                        (0, V.jsx)(f$, { kind: `assumption` }),
                                      ],
                                    }),
                                    y.assumptions.length === 0
                                      ? (0, V.jsx)(`p`, {
                                          className: `text-muted-foreground text-sm`,
                                          children: `—`,
                                        })
                                      : (0, V.jsx)(`ul`, {
                                          className: `space-y-2 text-sm`,
                                          children: y.assumptions.map((e, t) =>
                                            (0, V.jsxs)(
                                              `li`,
                                              {
                                                className: `flex gap-2 text-foreground/80`,
                                                children: [
                                                  (0, V.jsx)(nn, {
                                                    size: 14,
                                                    className: `text-muted-foreground shrink-0 mt-0.5`,
                                                  }),
                                                  (0, V.jsx)(`i`, { children: r(e) }),
                                                ],
                                              },
                                              t,
                                            ),
                                          ),
                                        }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, V.jsxs)(`section`, {
                      className: cv(`vw-ia-sec`, `focus`),
                      children: [
                        (0, V.jsx)(`span`, {
                          className: `vw-ia-num`,
                          "aria-hidden": !0,
                          children: `2`,
                        }),
                        (0, V.jsxs)(`div`, {
                          className: `vw-ia-focus`,
                          children: [
                            SP &&
                              (0, V.jsx)(`span`, {
                                className: `vw-ia-spotbadge`,
                                children: n(`Start here`, `ดูตรงนี้ก่อน`),
                              }),
                            (0, V.jsxs)(`div`, {
                              className: `vw-ia-ch-h`,
                              children: [
                                (0, V.jsxs)(`div`, {
                                  children: [
                                    (0, V.jsx)(`h3`, {
                                      children: n(`How it affects us`, `กระทบเราอย่างไร`),
                                    }),
                                    (0, V.jsx)(`p`, {
                                      children: n(
                                        `From the event to your suppliers, the materials they send you, and what it could cost the business.`,
                                        `จากเหตุการณ์ ไปถึงซัพพลายเออร์ วัตถุดิบที่เขาส่งให้เรา และผลที่อาจเกิดกับธุรกิจ`,
                                      ),
                                    }),
                                  ],
                                }),
                                (0, V.jsx)(f$, { kind: `exposure` }),
                              ],
                            }),
                            (0, V.jsxs)(
                              `div`,
                              {
                                className: `vw-ia-flow vw-ia-flow4`,
                                children: [
                                  (0, V.jsxs)(`div`, {
                                    className: `vw-ia-bsw3`,
                                    children: [
                                      (0, V.jsxs)(`div`, {
                                        className: `vw-ia-sub`,
                                        children: [
                                          (0, V.jsx)(`b`, {
                                            children: n(`Business impact`, `ผลต่อธุรกิจ`),
                                          }),
                                          (0, V.jsx)(`small`, {
                                            children: n(
                                              `What this could mean for us`,
                                              `สิ่งที่อาจเกิดกับเรา`,
                                            ),
                                          }),
                                        ],
                                      }),
                                      (0, V.jsx)(`div`, {
                                        className: `vw-ia-bk`,
                                        style: { "--n": y.impacts.length || 1 },
                                        children: y.impacts.map((q, qi) => {
                                          let I0 = Ppe[q.kind],
                                            L0 = IMPL[qi] || [];
                                          return (0, V.jsxs)(
                                            `div`,
                                            {
                                              title: q.detail ? r(q.detail) : void 0,
                                              tabIndex: L0.length ? 0 : void 0,
                                              onMouseEnter: L0.length ? () => setHVB(qi) : void 0,
                                              onMouseLeave: L0.length ? () => setHVB(null) : void 0,
                                              onFocus: L0.length ? () => setHVB(qi) : void 0,
                                              onBlur: L0.length ? () => setHVB(null) : void 0,
                                              className: cv(
                                                `vw-ia-bk-it`,
                                                L0.length && `linked`,
                                                HVB === qi && `on`,
                                              ),
                                              style: { animationDelay: `${0.2 + qi * 0.07}s` },
                                              children: [
                                                (0, V.jsxs)(`span`, {
                                                  className: `vw-ia-bk-l`,
                                                  children: [
                                                    I0 &&
                                                      (0, V.jsx)(I0, {
                                                        className: `size-4 shrink-0`,
                                                      }),
                                                    t(`imp_${q.kind}`),
                                                  ],
                                                }),
                                                (0, V.jsx)(`b`, {
                                                  className: `vw-ia-bk-v`,
                                                  children: r(q.estimate),
                                                }),
                                              ],
                                            },
                                            qi,
                                          );
                                        }),
                                      }),
                                    ],
                                  }),
                                  (0, V.jsxs)(`div`, {
                                    className: `vw-ia-pathbox vw-ia-fxbox`,
                                    children: [
                                      (0, V.jsxs)(`div`, {
                                        className: `vw-ia-sub`,
                                        children: [
                                          (0, V.jsx)(`b`, {
                                            children: n(
                                              `How it reaches us`,
                                              `ผลกระทบมาถึงเราได้อย่างไร`,
                                            ),
                                          }),
                                          (0, V.jsx)(`small`, {
                                            children: n(
                                              `Point at a box to see why it is affected`,
                                              `ชี้ที่กล่องเพื่อดูว่าทำไมถึงได้รับผลกระทบ`,
                                            ),
                                          }),
                                        ],
                                      }),
                                      (0, V.jsxs)(`div`, {
                                        ref: FXR,
                                        className: cv(`vw-ia-fx`, FS && `focus`),
                                        onMouseLeave: () => setHVN(null),
                                        children: [
                                          (0, V.jsx)(`svg`, {
                                            className: `vw-ia-fxw`,
                                            "aria-hidden": !0,
                                            children: WR.map((w0, wi) =>
                                              (0, V.jsx)(
                                                `path`,
                                                {
                                                  d: w0.d,
                                                  className: cv(
                                                    w0.h && `hot`,
                                                    FS &&
                                                      (FS.has(w0.a) && FS.has(w0.c) ? `on` : `off`),
                                                  ),
                                                  style: { animationDelay: `${0.35 + wi * 0.03}s` },
                                                },
                                                wi,
                                              ),
                                            ),
                                          }),
                                          (0, V.jsxs)(`div`, {
                                            className: `vw-ia-fxcap`,
                                            children: [
                                              (0, V.jsx)(`i`, {
                                                className: `vw-ia-capn`,
                                                children: `1`,
                                              }),
                                              n(`Event`, `เหตุการณ์`),
                                            ],
                                          }),
                                          (0, V.jsxs)(`div`, {
                                            className: `vw-ia-fxcap`,
                                            children: [
                                              (0, V.jsx)(`i`, {
                                                className: `vw-ia-capn`,
                                                children: `2`,
                                              }),
                                              n(
                                                `Suppliers hit · ${SUP.length}`,
                                                `ซัพพลายเออร์ที่โดน · ${SUP.length} ราย`,
                                              ),
                                            ],
                                          }),
                                          (0, V.jsxs)(`div`, {
                                            className: `vw-ia-fxcap`,
                                            children: [
                                              (0, V.jsx)(`i`, {
                                                className: `vw-ia-capn`,
                                                children: `3`,
                                              }),
                                              n(
                                                `Materials we receive · ${MAT.length}`,
                                                `วัตถุดิบที่เราได้รับ · ${MAT.length} รายการ`,
                                              ),
                                            ],
                                          }),
                                          (0, V.jsxs)(`div`, {
                                            className: `vw-ia-fxcap`,
                                            children: [
                                              (0, V.jsx)(`i`, {
                                                className: `vw-ia-capn`,
                                                children: (0, V.jsx)(Ot, { className: `size-3` }),
                                              }),
                                              n(`Destination`, `ปลายทาง`),
                                            ],
                                          }),
                                          (0, V.jsx)(`div`, {
                                            className: `vw-ia-fxcol`,
                                            children: (0, V.jsxs)(`div`, {
                                              tabIndex: 0,
                                              "data-fx": `ev`,
                                              onMouseEnter: () => setHVN(`ev`),
                                              onFocus: () => setHVN(`ev`),
                                              onBlur: () => setHVN(null),
                                              className: cv(
                                                `vw-ia-fn`,
                                                `ev`,
                                                ANY && `hot`,
                                                FS && (FS.has(`ev`) ? `on` : `off`),
                                                HVN === `ev` && `cur`,
                                              ),
                                              children: [
                                                (0, V.jsxs)(`span`, {
                                                  className: `vw-ia-nh`,
                                                  children: [
                                                    (0, V.jsx)(EVI0, { className: `vw-ia-ni` }),
                                                    (0, V.jsx)(`b`, { children: r(v.title) }),
                                                  ],
                                                }),
                                                (0, V.jsx)(`small`, { children: r(v.location) }),
                                                (0, V.jsxs)(`span`, {
                                                  className: `vw-ia-fn-tip`,
                                                  role: `tooltip`,
                                                  children: [
                                                    (0, V.jsx)(`b`, { children: r(v.title) }),
                                                    (0, V.jsx)(`span`, { children: r(v.summary) }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          }),
                                          (0, V.jsx)(`div`, {
                                            className: `vw-ia-fxcol`,
                                            children: SUP.map((q) =>
                                              (0, V.jsxs)(
                                                `button`,
                                                {
                                                  type: `button`,
                                                  onClick: () => a(`suppliers`, q.s.id),
                                                  "data-fx": `s${q.supplierId}`,
                                                  onMouseEnter: () => setHVN(`s${q.supplierId}`),
                                                  onFocus: () => setHVN(`s${q.supplierId}`),
                                                  onBlur: () => setHVN(null),
                                                  className: cv(
                                                    `vw-ia-fn`,
                                                    `vw-ia-link`,
                                                    supHot(q) && `hot`,
                                                    FS &&
                                                      (FS.has(`s${q.supplierId}`) ? `on` : `off`),
                                                    HVN === `s${q.supplierId}` && `cur`,
                                                  ),
                                                  children: [
                                                    (0, V.jsxs)(`span`, {
                                                      className: `vw-ia-nh`,
                                                      children: [
                                                        (0, V.jsx)(q.kind === `route` ? ki : jn, {
                                                          className: `vw-ia-ni`,
                                                        }),
                                                        (0, V.jsx)(`b`, { children: q.s.name }),
                                                      ],
                                                    }),
                                                    (0, V.jsxs)(`small`, {
                                                      children: [
                                                        (0, V.jsx)(`i`, {
                                                          className: `vw-ia-dot`,
                                                          style: { background: W[q.s.risk] },
                                                        }),
                                                        t(`ia_${q.kind}`),
                                                      ],
                                                    }),
                                                    (0, V.jsxs)(`span`, {
                                                      className: `vw-ia-fn-tip`,
                                                      role: `tooltip`,
                                                      children: [
                                                        (0, V.jsx)(`b`, { children: q.s.name }),
                                                        (0, V.jsx)(`span`, {
                                                          children: q.reason
                                                            ? r(q.reason)
                                                            : t(`ia_${q.kind}`),
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                },
                                                q.supplierId,
                                              ),
                                            ),
                                          }),
                                          (0, V.jsx)(`div`, {
                                            className: `vw-ia-fxcol`,
                                            children:
                                              MAT.length === 0
                                                ? (0, V.jsx)(`div`, {
                                                    className: `vw-ia-none`,
                                                    children: `—`,
                                                  })
                                                : MAT.map((q) =>
                                                    (0, V.jsxs)(
                                                      `div`,
                                                      {
                                                        tabIndex: 0,
                                                        "data-fx": `m${q.materialId}`,
                                                        onMouseEnter: () =>
                                                          setHVN(`m${q.materialId}`),
                                                        onFocus: () => setHVN(`m${q.materialId}`),
                                                        onBlur: () => setHVN(null),
                                                        className: cv(
                                                          `vw-ia-fn`,
                                                          q.coverageGapDays > 0 && `hot`,
                                                          FS &&
                                                            (FS.has(`m${q.materialId}`)
                                                              ? `on`
                                                              : `off`),
                                                          HVN === `m${q.materialId}` && `cur`,
                                                        ),
                                                        children: [
                                                          (0, V.jsxs)(`span`, {
                                                            className: `vw-ia-nh`,
                                                            children: [
                                                              (0, V.jsx)(
                                                                q.coverageGapDays > 0 ? zr : Vr,
                                                                { className: `vw-ia-ni` },
                                                              ),
                                                              (0, V.jsx)(`b`, { children: MN(q) }),
                                                            ],
                                                          }),
                                                          (0, V.jsx)(`span`, {
                                                            className:
                                                              q.coverageGapDays > 0
                                                                ? `vw-ia-gap`
                                                                : `vw-ia-ok`,
                                                            children:
                                                              q.coverageGapDays > 0
                                                                ? t(`ia_gap`, {
                                                                    n: q.coverageGapDays,
                                                                  })
                                                                : t(`ia_nogap`),
                                                          }),
                                                          (0, V.jsxs)(`span`, {
                                                            className: `vw-ia-fn-tip`,
                                                            role: `tooltip`,
                                                            children: [
                                                              (0, V.jsx)(`b`, { children: MN(q) }),
                                                              (0, V.jsx)(`span`, {
                                                                children:
                                                                  [
                                                                    q.effect ? r(q.effect) : ``,
                                                                    q.m?.usedIn
                                                                      ? ` · ${r(q.m.usedIn)}`
                                                                      : ``,
                                                                  ].join(``) || `—`,
                                                              }),
                                                            ],
                                                          }),
                                                        ],
                                                      },
                                                      q.materialId,
                                                    ),
                                                  ),
                                          }),
                                          (0, V.jsx)(`div`, {
                                            className: `vw-ia-fxcol`,
                                            children: (0, V.jsxs)(`div`, {
                                              tabIndex: 0,
                                              "data-fx": `us`,
                                              onMouseEnter: () => setHVN(`us`),
                                              onFocus: () => setHVN(`us`),
                                              onBlur: () => setHVN(null),
                                              className: cv(
                                                `vw-ia-fn`,
                                                `us`,
                                                ANY && `hot`,
                                                FS && (FS.has(`us`) ? `on` : `off`),
                                                HVN === `us` && `cur`,
                                              ),
                                              children: [
                                                (0, V.jsx)(Rt, { className: `vw-ia-ni` }),
                                                (0, V.jsx)(`b`, {
                                                  children: n(`Our company`, `บริษัทเรา`),
                                                }),
                                                (0, V.jsx)(`small`, {
                                                  children: ANY
                                                    ? n(`supply at risk`, `ของเข้าเสี่ยงขาด`)
                                                    : n(`supply covered`, `ของเข้ายังพอ`),
                                                }),
                                                (0, V.jsxs)(`span`, {
                                                  className: `vw-ia-fn-tip`,
                                                  role: `tooltip`,
                                                  children: [
                                                    (0, V.jsx)(`b`, {
                                                      children: n(`Our company`, `บริษัทเรา`),
                                                    }),
                                                    (0, V.jsx)(`span`, {
                                                      children: ANY
                                                        ? n(
                                                            `${GAPN} of ${MAT.length} material${MAT.length === 1 ? `` : `s`} could run short.`,
                                                            `วัตถุดิบ ${GAPN} จาก ${MAT.length} รายการอาจขาด`,
                                                          )
                                                        : n(
                                                            `Affected materials are covered by stock for now.`,
                                                            `วัตถุดิบที่ได้รับผลกระทบยังมีสต็อกพอในตอนนี้`,
                                                          ),
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          }),
                                        ],
                                      }),
                                      (0, V.jsxs)(`div`, {
                                        className: `vw-ia-legend`,
                                        children: [
                                          ANY &&
                                            (0, V.jsx)(`span`, {
                                              className: `hot`,
                                              children: n(
                                                `Path that causes the shortage`,
                                                `เส้นทางที่ทำให้ของขาด`,
                                              ),
                                            }),
                                          (0, V.jsx)(`span`, {
                                            children: n(
                                              `Affected, but stock is enough for now`,
                                              `ได้รับผลกระทบ แต่ยังมีของพอในตอนนี้`,
                                            ),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              f,
                            ),
                          ],
                        }),
                      ],
                    }),
                    (0, V.jsxs)(`section`, {
                      className: cv(`vw-ia-sec`),
                      children: [
                        (0, V.jsx)(`span`, {
                          className: `vw-ia-num`,
                          "aria-hidden": !0,
                          children: `3`,
                        }),
                        (0, V.jsxs)(`details`, {
                          className: `vw-ia-det`,
                          children: [
                            (0, V.jsxs)(`summary`, {
                              children: [
                                (0, V.jsxs)(`span`, {
                                  className: `min-w-0 flex-1`,
                                  children: [
                                    (0, V.jsx)(`b`, { children: t(`ia_risk`) }),
                                    (0, V.jsx)(`span`, {
                                      className: `vw-ia-sum`,
                                      children: `${t(`ia_overall`)} ${S}/100 · ${FAC.map((q) => `${t(q.k)} ${q.v}/5`).join(` · `)}`,
                                    }),
                                  ],
                                }),
                                (0, V.jsx)(`span`, { className: `vw-ia-chev`, "aria-hidden": !0 }),
                              ],
                            }),
                            (0, V.jsxs)(`div`, {
                              className: `vw-ia-detbody`,
                              children: [
                                (0, V.jsxs)(`div`, {
                                  className: `vw-ia-score2`,
                                  children: [
                                    (0, V.jsxs)(`div`, {
                                      className: `vw-ia-band`,
                                      children: [
                                        (0, V.jsx)(`div`, {
                                          className: `vw-ia-band-pin`,
                                          style: { left: `${Math.min(100, Math.max(0, S))}%` },
                                          children: (0, V.jsx)(`b`, {
                                            style: { background: W[C] },
                                            children: S,
                                          }),
                                        }),
                                        (0, V.jsx)(`div`, {
                                          className: `vw-ia-band-bar`,
                                          children: [`low`, `medium`, `high`, `critical`].map((z) =>
                                            (0, V.jsx)(
                                              `i`,
                                              {
                                                className: cv(z, C === z && `cur`),
                                                style: { background: W[z] },
                                              },
                                              z,
                                            ),
                                          ),
                                        }),
                                        (0, V.jsx)(`div`, {
                                          className: `vw-ia-band-lab`,
                                          children: [`low`, `medium`, `high`, `critical`].map((z) =>
                                            (0, V.jsx)(
                                              `span`,
                                              {
                                                className: C === z ? `cur` : void 0,
                                                style: C === z ? { color: W[z] } : void 0,
                                                children: t(`sev_${z}`),
                                              },
                                              z,
                                            ),
                                          ),
                                        }),
                                        (0, V.jsx)(`div`, {
                                          className: `vw-ia-band-tk`,
                                          children: [0, 40, 60, 80, 100].map((z) =>
                                            (0, V.jsx)(
                                              `span`,
                                              { style: { left: `${z}%` }, children: z },
                                              z,
                                            ),
                                          ),
                                        }),
                                      ],
                                    }),
                                    (0, V.jsxs)(`p`, {
                                      className: `vw-ia-band-sum`,
                                      children: [
                                        n(`Level: `, `อยู่ในระดับ `),
                                        (0, V.jsx)(`b`, {
                                          style: { color: W[C] },
                                          children: t(`sev_${C}`),
                                        }),
                                        C === `critical`
                                          ? n(
                                              ` · ${S - 80} points above the critical line`,
                                              ` · เกินเกณฑ์วิกฤต ${S - 80} คะแนน`,
                                            )
                                          : (() => {
                                              let TH = { low: 40, medium: 60, high: 80 }[C],
                                                NX = {
                                                  low: `medium`,
                                                  medium: `high`,
                                                  high: `critical`,
                                                }[C];
                                              return n(
                                                ` · ${TH - S} points below ${t(`sev_${NX}`)}`,
                                                ` · อีก ${TH - S} คะแนนถึงระดับ${t(`sev_${NX}`)}`,
                                              );
                                            })(),
                                      ],
                                    }),
                                    (0, V.jsx)(`div`, {
                                      className: `vw-ia-fbars`,
                                      children: FAC.map((q, j) =>
                                        (0, V.jsxs)(
                                          `div`,
                                          {
                                            className: `vw-ia-fbar`,
                                            children: [
                                              (0, V.jsxs)(`div`, {
                                                className: `vw-ia-fbar-l`,
                                                children: [
                                                  (0, V.jsx)(`b`, { children: t(q.k) }),
                                                  (0, V.jsx)(`small`, {
                                                    children: n(
                                                      `${q.v}/5 · max ${q.w}`,
                                                      `${q.v}/5 · เต็ม ${q.w}`,
                                                    ),
                                                  }),
                                                ],
                                              }),
                                              (0, V.jsx)(`div`, {
                                                className: `vw-ia-fbar-tw`,
                                                children: (0, V.jsx)(`div`, {
                                                  className: `vw-ia-fbar-t`,
                                                  style: { width: `${(q.w / 40) * 100}%` },
                                                  children: (0, V.jsx)(`i`, {
                                                    style: {
                                                      width: `${(q.pts / q.w) * 100}%`,
                                                      animationDelay: `${0.2 + j * 0.15}s`,
                                                    },
                                                  }),
                                                }),
                                              }),
                                              (0, V.jsx)(`b`, {
                                                className: `vw-ia-fbar-v`,
                                                children: q.pts,
                                              }),
                                            ],
                                          },
                                          q.k,
                                        ),
                                      ),
                                    }),
                                  ],
                                }),
                                (0, V.jsx)(`p`, {
                                  className: `text-xs text-muted-foreground mt-4 pt-3 border-t`,
                                  children: t(`ia_formula`),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, V.jsxs)(`section`, {
                      className: cv(`vw-ia-sec`),
                      children: [
                        (0, V.jsx)(`span`, {
                          className: `vw-ia-num`,
                          "aria-hidden": !0,
                          children: `4`,
                        }),
                        (0, V.jsxs)(`details`, {
                          id: `vw-ia-iso`,
                          className: `vw-ia-det`,
                          children: [
                            (0, V.jsxs)(`summary`, {
                              children: [
                                (0, V.jsxs)(`span`, {
                                  className: `min-w-0 flex-1`,
                                  children: [
                                    (0, V.jsx)(`b`, {
                                      children: n(
                                        `Risk management steps (ISO 31000)`,
                                        `ขั้นตอนบริหารความเสี่ยง (ISO 31000)`,
                                      ),
                                    }),
                                    (0, V.jsx)(`span`, {
                                      className: `vw-ia-sum`,
                                      children: PR.complete
                                        ? n(`All stages complete`, `ครบทุกขั้นตอนแล้ว`)
                                        : n(
                                            `Stage ${PR.current} of 7 · now: ${r(CS.name)}`,
                                            `ขั้นที่ ${PR.current} จาก 7 · ตอนนี้: ${r(CS.name)}`,
                                          ),
                                    }),
                                  ],
                                }),
                                (0, V.jsx)(`span`, { className: `vw-ia-chev`, "aria-hidden": !0 }),
                              ],
                            }),
                            (0, V.jsxs)(`div`, {
                              className: `vw-ia-detbody`,
                              children: [
                                (() => {
                                  let DN = c$.filter((q) => PR.states[q.n] === `done`),
                                    UP = c$.filter((q) => PR.states[q.n] === `upcoming`),
                                    BL = PR.states[PR.current] === `blocked`;
                                  return (0, V.jsxs)(`div`, {
                                    className: `vw-ia-ck`,
                                    children: [
                                      (0, V.jsx)(`div`, {
                                        className: `vw-ia-acc`,
                                        "aria-hidden": !0,
                                        children: c$.map((q, qi) => {
                                          let st = PR.states[q.n],
                                            cur = st === `current` || st === `blocked`;
                                          return (0, V.jsxs)(
                                            b.Fragment,
                                            {
                                              children: [
                                                qi > 0 &&
                                                  (0, V.jsx)(`i`, {
                                                    className: cv(
                                                      `vw-ia-acc-ln`,
                                                      st !== `upcoming` && `on`,
                                                    ),
                                                  }),
                                                cur
                                                  ? (0, V.jsxs)(`span`, {
                                                      className: cv(
                                                        `vw-ia-acc-cur`,
                                                        st === `blocked` && `blocked`,
                                                      ),
                                                      children: [
                                                        (0, V.jsx)(`em`, {
                                                          children: st === `blocked` ? `!` : q.n,
                                                        }),
                                                        r(q.name),
                                                      ],
                                                    })
                                                  : (0, V.jsx)(`span`, {
                                                      className: cv(`vw-ia-acc-d`, st),
                                                      "data-n": r(q.name),
                                                      children:
                                                        st === `done`
                                                          ? (0, V.jsx)(Wt, {
                                                              className: `size-3.5`,
                                                            })
                                                          : q.n,
                                                    }),
                                              ],
                                            },
                                            q.n,
                                          );
                                        }),
                                      }),
                                      (0, V.jsxs)(`ol`, {
                                        className: `vw-ia-cl`,
                                        "aria-label": n(
                                          `Risk process, ISO 31000:2018 guideline`,
                                          `ขั้นตอนบริหารความเสี่ยงตามแนวทาง ISO 31000:2018`,
                                        ),
                                        children: [
                                          DN.length > 0 &&
                                            (0, V.jsxs)(`li`, {
                                              className: `done`,
                                              children: [
                                                (0, V.jsx)(`span`, {
                                                  className: `vw-ia-cl-ic`,
                                                  children: (0, V.jsx)(Wt, {
                                                    className: `size-3.5`,
                                                  }),
                                                }),
                                                (0, V.jsxs)(`div`, {
                                                  className: `min-w-0`,
                                                  children: [
                                                    (0, V.jsxs)(`button`, {
                                                      type: `button`,
                                                      className: `vw-ia-cl-tg`,
                                                      "aria-expanded": DX,
                                                      onClick: () => setDX(!DX),
                                                      children: [
                                                        (0, V.jsx)(`u`, {
                                                          children: n(
                                                            `${DN.length} step${DN.length === 1 ? `` : `s`} done`,
                                                            `เสร็จแล้ว ${DN.length} ขั้น`,
                                                          ),
                                                        }),
                                                        (0, V.jsx)(`span`, {
                                                          className: `vw-ia-cl-names`,
                                                          children:
                                                            ` · ` +
                                                            DN.map((q) => r(q.name)).join(` → `),
                                                        }),
                                                        (0, V.jsx)(Kt, {
                                                          className: cv(
                                                            `size-3.5 shrink-0 vw-ia-cl-chev`,
                                                            DX && `open`,
                                                          ),
                                                        }),
                                                      ],
                                                    }),
                                                    DX &&
                                                      (0, V.jsx)(`ol`, {
                                                        className: `vw-ia-cl-sub`,
                                                        children: DN.map((q) =>
                                                          (0, V.jsxs)(
                                                            `li`,
                                                            {
                                                              children: [
                                                                (0, V.jsx)(`b`, {
                                                                  children: r(q.name),
                                                                }),
                                                                (0, V.jsx)(`span`, {
                                                                  children: r(q.what),
                                                                }),
                                                              ],
                                                            },
                                                            q.n,
                                                          ),
                                                        ),
                                                      }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          !PR.complete &&
                                            (0, V.jsxs)(`li`, {
                                              className: cv(`now`, BL && `blocked`),
                                              "aria-current": `step`,
                                              children: [
                                                (0, V.jsx)(`span`, {
                                                  className: `vw-ia-cl-ic`,
                                                  children: BL ? `!` : PR.current,
                                                }),
                                                (0, V.jsxs)(`div`, {
                                                  className: `min-w-0 flex-1`,
                                                  children: [
                                                    (0, V.jsxs)(`div`, {
                                                      className: `vw-ia-cl-h`,
                                                      children: [
                                                        (0, V.jsx)(`h4`, { children: r(CS.name) }),
                                                        (0, V.jsx)(`small`, {
                                                          children: n(
                                                            `Stage ${PR.current} of 7 · now`,
                                                            `ขั้นที่ ${PR.current} จาก 7 · ตอนนี้`,
                                                          ),
                                                        }),
                                                      ],
                                                    }),
                                                    (0, V.jsx)(`p`, {
                                                      className: `vw-ia-cl-what`,
                                                      children: r(CS.what),
                                                    }),
                                                    (0, V.jsxs)(`dl`, {
                                                      className: `vw-ia-cl-dl`,
                                                      children: [
                                                        (0, V.jsx)(`dt`, {
                                                          children: n(`Next step`, `ขั้นต่อไป`),
                                                        }),
                                                        (0, V.jsx)(`dd`, { children: r(PR.next) }),
                                                        (0, V.jsx)(`dt`, {
                                                          children: n(`Needed`, `สิ่งที่ต้องมี`),
                                                        }),
                                                        (0, V.jsx)(`dd`, { children: r(CS.needs) }),
                                                        ROLES.length > 0 &&
                                                          (0, V.jsx)(`dt`, {
                                                            children: n(
                                                              `Who can do this`,
                                                              `ใครทำได้`,
                                                            ),
                                                          }),
                                                        ROLES.length > 0 &&
                                                          (0, V.jsx)(`dd`, {
                                                            className: `vw-ia-roles`,
                                                            children: ROLES.map((z) =>
                                                              (0, V.jsx)(
                                                                `span`,
                                                                {
                                                                  className: `vw-ia-role`,
                                                                  children: n(z[0], z[1]),
                                                                },
                                                                z[0],
                                                              ),
                                                            ),
                                                          }),
                                                      ],
                                                    }),
                                                    (0, V.jsx)(`div`, {
                                                      className: `vw-ia-cl-cta`,
                                                      children: x
                                                        ? (0, V.jsxs)(hv, {
                                                            variant: `primary`,
                                                            onClick: () => a(`actions`, x.id),
                                                            children: [
                                                              t(`ia_toActions`),
                                                              ` `,
                                                              (0, V.jsx)(Ot, { size: 15 }),
                                                            ],
                                                          })
                                                        : (0, V.jsxs)(hv, {
                                                            variant: `primary`,
                                                            onClick: () =>
                                                              _(y.exposure[0]?.supplierId ?? null),
                                                            children: [
                                                              (0, V.jsx)(di, { size: 15 }),
                                                              ` `,
                                                              t(`sup_requestBtn`),
                                                            ],
                                                          }),
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          UP.map((q) =>
                                            (0, V.jsxs)(
                                              `li`,
                                              {
                                                className: `up`,
                                                title: r(q.what),
                                                children: [
                                                  (0, V.jsx)(`span`, {
                                                    className: `vw-ia-cl-ic`,
                                                    children: q.n,
                                                  }),
                                                  (0, V.jsx)(`span`, {
                                                    className: `vw-ia-cl-up`,
                                                    children: r(q.name),
                                                  }),
                                                ],
                                              },
                                              q.n,
                                            ),
                                          ),
                                          PR.complete &&
                                            (0, V.jsxs)(`li`, {
                                              className: `now`,
                                              children: [
                                                (0, V.jsx)(`span`, {
                                                  className: `vw-ia-cl-ic`,
                                                  children: (0, V.jsx)(Wt, {
                                                    className: `size-3.5`,
                                                  }),
                                                }),
                                                (0, V.jsxs)(`div`, {
                                                  className: `min-w-0 flex-1`,
                                                  children: [
                                                    (0, V.jsx)(`h4`, {
                                                      children: n(
                                                        `All stages complete`,
                                                        `ครบทุกขั้นตอนแล้ว`,
                                                      ),
                                                    }),
                                                    (0, V.jsx)(`p`, {
                                                      className: `vw-ia-cl-what`,
                                                      children: r(PR.next),
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                        ],
                                      }),
                                    ],
                                  });
                                })(),
                                (0, V.jsx)(d$, { className: `mt-3` }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                f,
              ),
            ],
          }),
        ],
      }),
      (0, V.jsx)(YQ, { open: !!g, onClose: () => _(null), supplierId: g ?? void 0, eventId: f }),
    ],
  });
}
