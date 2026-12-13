function yb() {
  let { state: e, t, tx: n, L: r, rel: i, go: a, focus: o } = H(),
    s = vb(),
    c = o
      ? e.events.some((e) => e.id === o)
        ? { kind: `event`, id: o }
        : e.suppliers.some((e) => e.id === o)
          ? { kind: `supplier`, id: o }
          : null
      : null,
    [l, u] = (0, b.useState)(c),
    [d, f] = (0, b.useState)(c?.kind === `supplier` ? `suppliers` : `events`),
    p = (e, t) => l?.kind === e && l.id === t,
    m = `w-full text-left px-4 py-2.5 flex items-center gap-3 hover:bg-muted/50 transition-colors`,
    SB = d2(),
    [RG, setRG] = (0, b.useState)(0),
    [NOW] = (0, b.useState)(() => Date.now()),
    INR = (z) => RG === 0 || (z.status !== `resolved` && NOW - Date.parse(z.detected) <= RG * 36e5),
    EV = e.events.filter(INR),
    LIVEN = (h0) =>
      e.events.filter(
        (z) => z.status !== `resolved` && (h0 === 0 || NOW - Date.parse(z.detected) <= h0 * 36e5),
      ).length;
  (0, b.useEffect)(() => {
    let pv = SB.open;
    SB.setOpen(!1);
    return () => SB.setOpen(pv);
  }, []);
  return (0, V.jsxs)(`div`, {
    className: `vw-radar`,
    children: [
      (0, V.jsx)(gb, {
        fill: !0,
        className: `vw-gb`,
        suppliers: e.suppliers,
        events: EV,
        selected: l,
        onSelect: u,
      }),
      (0, V.jsxs)(`div`, {
        className: `vw-rd-side`,
        children: [
          (0, V.jsxs)(`div`, {
            className: `vw-rd-title`,
            children: [
              (0, V.jsx)(`h1`, { children: t(`nav_map`) }),
              (0, V.jsx)(`p`, {
                children: n(
                  `Where your suppliers are and where disruptions are happening.`,
                  `ตำแหน่งซัพพลายเออร์และเหตุการณ์ที่อาจกระทบห่วงโซ่อุปทาน`,
                ),
              }),
            ],
          }),
          (0, V.jsxs)(`div`, {
            className: `vw-rd-period`,
            role: `group`,
            "aria-label": n(`Time range`, `ช่วงเวลา`),
            children: [
              (0, V.jsx)(`span`, {
                className: `vw-rd-plabel`,
                children: n(`Events from`, `เหตุการณ์ในช่วง`),
              }),
              (0, V.jsx)(`div`, {
                className: `vw-rd-pchips`,
                children: [
                  [24, n(`24 h`, `24 ชม.`)],
                  [72, n(`3 days`, `3 วัน`)],
                  [168, n(`7 days`, `7 วัน`)],
                  [0, n(`All`, `ทั้งหมด`)],
                ].map(([h0, L0]) =>
                  (0, V.jsxs)(
                    `button`,
                    {
                      type: `button`,
                      "aria-pressed": RG === h0,
                      className: cv(`vw-rd-chip`, RG === h0 && `on`),
                      onClick: () => setRG(h0),
                      children: [
                        L0,
                        (0, V.jsx)(`span`, { className: `vw-rd-n`, children: LIVEN(h0) }),
                      ],
                    },
                    h0,
                  ),
                ),
              }),
            ],
          }),
          (0, V.jsxs)(O0, {
            className: `vw-rd-list min-w-0 min-h-0 py-0 gap-0`,
            children: [
              (0, V.jsx)(`div`, {
                className: `border-b px-3 py-2.5 shrink-0`,
                children: (0, V.jsx)(wv, {
                  value: d,
                  onChange: f,
                  items: [
                    [`events`, t(`map_events`)],
                    [`suppliers`, t(`map_suppliers`)],
                  ],
                }),
              }),
              (0, V.jsxs)(N0, {
                className: `p-0 flex-1 min-h-0 overflow-y-auto scroll-thin`,
                children: [
                  d === `events` &&
                    (s.eventsRanked.filter(INR).length === 0
                      ? (0, V.jsx)(`p`, {
                          className: `px-4 py-8 text-center text-sm text-muted-foreground`,
                          children: n(`No live disruptions.`, `ไม่มีเหตุขัดข้องที่ยังไม่คลี่คลาย`),
                        })
                      : (0, V.jsx)(`ul`, {
                          className: `divide-y`,
                          children: s.eventsRanked
                            .filter(INR)
                            .map((e) =>
                              (0, V.jsx)(
                                `li`,
                                {
                                  children: (0, V.jsxs)(`button`, {
                                    onClick: () => u({ kind: `event`, id: e.id }),
                                    "aria-pressed": p(`event`, e.id),
                                    className: cv(m, p(`event`, e.id) && `bg-accent`),
                                    children: [
                                      (0, V.jsx)(`span`, {
                                        className: `size-2 rounded-full shrink-0`,
                                        style: { background: W[Aa(s.scoreOf(e))] },
                                      }),
                                      (0, V.jsxs)(`span`, {
                                        className: `min-w-0 flex-1`,
                                        children: [
                                          (0, V.jsx)(`span`, {
                                            className: `block text-sm font-medium truncate`,
                                            children: r(e.title),
                                          }),
                                          (0, V.jsxs)(`span`, {
                                            className: `block text-xs text-muted-foreground truncate`,
                                            children: [r(e.location), ` · `, i(e.detected)],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                },
                                e.id,
                              ),
                            ),
                        })),
                  d === `suppliers` &&
                    (0, V.jsx)(`ul`, {
                      className: `divide-y`,
                      children: s.suppliers.map(({ supplier: e }) =>
                        (0, V.jsx)(
                          `li`,
                          {
                            children: (0, V.jsxs)(`button`, {
                              onClick: () => u({ kind: `supplier`, id: e.id }),
                              "aria-pressed": p(`supplier`, e.id),
                              className: cv(m, p(`supplier`, e.id) && `bg-accent`),
                              children: [
                                (0, V.jsx)(`span`, {
                                  className: `size-2 rounded-full shrink-0`,
                                  style: { background: W[e.risk] },
                                }),
                                (0, V.jsxs)(`span`, {
                                  className: `min-w-0 flex-1`,
                                  children: [
                                    (0, V.jsx)(`span`, {
                                      className: `block text-sm font-medium truncate`,
                                      children: e.name,
                                    }),
                                    (0, V.jsxs)(`span`, {
                                      className: `block text-xs text-muted-foreground truncate`,
                                      children: [r(e.city), ` · `, t(`sup_${e.status}`)],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          e.id,
                        ),
                      ),
                    }),
                ],
              }),
              (0, V.jsx)(`div`, {
                className: `border-t px-2 py-1.5 shrink-0`,
                children: (0, V.jsx)(J, {
                  variant: `ghost`,
                  size: `sm`,
                  className: `w-full`,
                  onClick: () => a(d === `events` ? `impact` : `suppliers`),
                  children:
                    d === `events`
                      ? n(`Open impact assessment`, `เปิดการประเมินผลกระทบ`)
                      : n(`Open supplier list`, `เปิดรายชื่อซัพพลายเออร์`),
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
