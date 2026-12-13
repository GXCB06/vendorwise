const __overview = [
  (0, V.jsxs)(`div`, {
    className: `vw-head`,
    children: [
      (0, V.jsxs)(`div`, {
        className: `min-w-0`,
        children: [
          (0, V.jsx)(`h1`, {
            className: `vw-greet`,
            children: (() => {
              let h = new Date().getHours(),
                f1 = (o?.name ?? ``).split(` `)[0];
              return h < 12
                ? n(`Good morning, ${f1}`, `สวัสดีตอนเช้า คุณ${f1}`)
                : h < 17
                  ? n(`Good afternoon, ${f1}`, `สวัสดีตอนบ่าย คุณ${f1}`)
                  : n(`Good evening, ${f1}`, `สวัสดีตอนเย็น คุณ${f1}`);
            })(),
          }),
          (0, V.jsx)(`p`, {
            className: `vw-head-sub`,
            children:
              v.length > 0
                ? n(
                    `You have ${v.length} things to look at today.`,
                    `วันนี้มี ${v.length} เรื่องที่ต้องดู`,
                  )
                : n(`Nothing needs you today.`, `วันนี้ยังไม่มีเรื่องที่ต้องดู`),
          }),
        ],
      }),
    ],
  }),
  (0, V.jsx)(wv, {
    className: `vw-tabs`,
    value: f,
    onChange: p,
    items: [
      [`today`, t(`ov_tab_today`), v.length],
      [`materials`, t(`ov_tab_materials`)],
      [`plans`, t(`ov_tab_plans`)],
      [`activity`, t(`ov_tab_activity`)],
    ],
  }),
  f === `today` &&
    (0, V.jsxs)(V.Fragment, {
      children: [
        (0, V.jsx)(`div`, {
          className: `vw-kpi4`,
          children: x.map((k1, j) => {
            let SL = {
                critical: n(`Critical`, `วิกฤต`),
                high: n(`High`, `สูง`),
                medium: n(`Medium`, `ปานกลาง`),
                low: n(`Low`, `ต่ำ`),
              },
              MN = (z) =>
                r(
                  e.materials.find((m0) => m0.id === z.materialId)?.name ?? {
                    en: z.materialId,
                    th: z.materialId,
                  },
                ),
              A1 = g.map((z) => z.supplier),
              MX = Math.max(1, ...u.materials.map((z) => z.gapDays)),
              VZ =
                j === 0
                  ? [...u.live]
                      .sort(
                        (a1, b1) => u.criticalEvents.includes(b1) - u.criticalEvents.includes(a1),
                      )
                      .map((z) =>
                        (0, V.jsx)(
                          `i`,
                          {
                            style: u.criticalEvents.some((c) => c.id === z.id)
                              ? { background: W.critical }
                              : void 0,
                          },
                          z.id,
                        ),
                      )
                  : j === 1
                    ? [...A1, ...e.suppliers.filter((s0) => !A1.includes(s0))].map((s0) =>
                        (0, V.jsx)(
                          `i`,
                          { style: A1.includes(s0) ? { background: W[s0.risk] } : void 0 },
                          s0.id,
                        ),
                      )
                    : j === 2
                      ? u.materials.map((z) =>
                          (0, V.jsx)(
                            `i`,
                            {
                              style: {
                                height: `${z.gapDays > 0 ? 35 + (65 * z.gapDays) / MX : 22}%`,
                                background: z.gapDays > 0 ? W.critical : void 0,
                              },
                            },
                            z.materialId,
                          ),
                        )
                      : [...u.pendingPlans]
                          .sort((a1, b1) => (b1.stage >= 4) - (a1.stage >= 4))
                          .map((z) =>
                            (0, V.jsx)(`i`, { className: z.stage >= 4 ? `on` : `draft` }, z.id),
                          ),
              PV =
                j === 0
                  ? u.criticalEvents.slice(0, 3).map((z) => [r(z.title), r(z.location)])
                  : j === 1
                    ? g.slice(0, 4).map((z) => [z.supplier.name, SL[z.supplier.risk]])
                    : j === 2
                      ? u.materials
                          .slice(0, 3)
                          .map((z) => [
                            MN(z),
                            z.gapDays > 0
                              ? n(`~${z.gapDays} days short`, `ขาดประมาณ ${z.gapDays} วัน`)
                              : n(`Covered`, `สต็อกยังพอ`),
                          ])
                      : u.pendingPlans.map((z) => [
                          h(z.eventId),
                          z.stage >= 4
                            ? n(`Ready to decide`, `พร้อมตัดสินใจ`)
                            : n(`Draft`, `แผนร่าง`),
                        ]);
            return (0, V.jsxs)(
              `button`,
              {
                className: cv(
                  `vw-k`,
                  `vw-k-` + j,
                  k1.value === 0 && `vw-k-zero`,
                  k1.sev && k1.value > 0 && `vw-k-s-` + k1.sev,
                ),
                onClick: k1.open,
                children: [
                  (0, V.jsxs)(`span`, {
                    className: `vw-k-label`,
                    children: [
                      k1.label,
                      k1.value === 0
                        ? (0, V.jsx)(`span`, { className: `vw-k-ok`, "aria-hidden": !0 })
                        : (0, V.jsx)(Ot, { className: `vw-k-go size-4`, "aria-hidden": !0 }),
                    ],
                  }),
                  (0, V.jsxs)(`span`, {
                    className: `vw-k-valrow`,
                    children: [
                      (0, V.jsx)(`span`, { className: `vw-k-val`, children: k1.value }),
                      k1.sev && k1.value > 0 && (0, V.jsx)(dv, { sev: k1.sev }),
                    ],
                  }),
                  VZ.length > 0 &&
                    (0, V.jsx)(`span`, {
                      className: `vw-viz vw-viz-` + j,
                      "aria-hidden": !0,
                      children: VZ,
                    }),
                  (0, V.jsx)(`span`, { className: `vw-k-foot`, children: k1.foot }),
                  PV.length > 0 &&
                    (0, V.jsx)(`span`, {
                      className: `vw-pv`,
                      role: `tooltip`,
                      children: PV.map(([q1, q2], qi) =>
                        (0, V.jsxs)(
                          `span`,
                          {
                            className: `vw-pv-row`,
                            children: [
                              (0, V.jsx)(`span`, { className: `vw-pv-t`, children: q1 }),
                              (0, V.jsx)(`span`, { className: `vw-pv-s`, children: q2 }),
                            ],
                          },
                          qi,
                        ),
                      ),
                    }),
                ],
              },
              k1.label,
            );
          }),
        }),
        (0, V.jsxs)(`div`, {
          className: `vw-grid`,
          children: [
            (0, V.jsxs)(O0, {
              className: `vw-card gap-0 py-0`,
              children: [
                (0, V.jsxs)(`div`, {
                  className: `vw-card-head`,
                  children: [
                    (0, V.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, V.jsxs)(`h2`, {
                          className: `vw-card-title`,
                          children: [
                            n(`Needs your attention`, `สิ่งที่ต้องดำเนินการ`),
                            v.length > 0 &&
                              (0, V.jsx)(`span`, { className: `vw-count`, children: v.length }),
                          ],
                        }),
                        (0, V.jsx)(`p`, {
                          className: `vw-help`,
                          children: n(
                            `Sorted by urgency. A plan only goes ahead after someone approves it.`,
                            `เรียงตามความเร่งด่วน แผนจะเริ่มก็ต่อเมื่อมีผู้อนุมัติ`,
                          ),
                        }),
                      ],
                    }),
                    v.length > 0 &&
                      (0, V.jsxs)(`button`, {
                        className: `vw-link`,
                        onClick: () => a(`actions`),
                        children: [
                          n(`View all ${v.length}`, `ดูทั้งหมด ${v.length}`),
                          (0, V.jsx)(Ot, { className: `size-3.5` }),
                        ],
                      }),
                  ],
                }),
                y.length === 0 &&
                  (0, V.jsx)(`p`, {
                    className: `px-5 py-8 text-center text-sm text-muted-foreground`,
                    children: n(
                      `Nothing waiting. You are up to date.`,
                      `ไม่มีงานค้าง ข้อมูลเป็นปัจจุบันแล้ว`,
                    ),
                  }),
                (0, V.jsx)(`ul`, {
                  className: `vw-att-list`,
                  children: y.map((e, vwI) =>
                    (0, V.jsxs)(
                      `li`,
                      {
                        className: `vw-att-row`,
                        children: [
                          (0, V.jsx)(`span`, {
                            className: `vw-att-ico`,
                            style: { "--c": W[e.sev] ?? W.medium },
                            children: (0, V.jsx)(e.icon, {
                              className: `size-4`,
                              "aria-hidden": !0,
                            }),
                          }),
                          (0, V.jsxs)(`div`, {
                            className: `min-w-0 flex-1`,
                            title: `${e.title} · ${e.reason}`,
                            children: [
                              (0, V.jsx)(`p`, { className: `vw-att-title`, children: e.title }),
                              (0, V.jsxs)(`p`, {
                                className: `vw-line`,
                                children: [
                                  e.kind &&
                                    (0, V.jsx)(`span`, { className: `vw-kind`, children: e.kind }),
                                  (0, V.jsx)(`span`, { className: `truncate`, children: e.reason }),
                                ],
                              }),
                              e.impact &&
                                (0, V.jsxs)(`p`, {
                                  className: cv(`vw-impact`, e.hot && `vw-impact-hot`),
                                  children: [
                                    (0, V.jsx)(`span`, {
                                      className: `vw-impact-k`,
                                      children: n(`Impact`, `ผลกระทบ`),
                                    }),
                                    (0, V.jsx)(`span`, {
                                      className: `truncate`,
                                      children: e.impact,
                                    }),
                                  ],
                                }),
                            ],
                          }),
                          (0, V.jsx)(dv, { sev: e.sev }),
                          (0, V.jsx)(`span`, {
                            className: `vw-time`,
                            children: e.at ? i(e.at) : ``,
                          }),
                          (0, V.jsx)(J, {
                            size: `sm`,
                            className: `vw-att-btn`,
                            variant: vwI === 0 ? `default` : `outline`,
                            onClick: e.onClick,
                            children: e.cta,
                          }),
                        ],
                      },
                      e.id,
                    ),
                  ),
                }),
              ],
            }),
            (0, V.jsxs)(`div`, {
              className: `vw-stack`,
              children: [
                (0, V.jsxs)(O0, {
                  className: `vw-card gap-0 py-0`,
                  children: [
                    (0, V.jsxs)(`div`, {
                      className: `vw-card-head`,
                      children: [
                        (0, V.jsx)(`h2`, {
                          className: `vw-card-title`,
                          children: n(`Live events`, `เหตุการณ์ล่าสุด`),
                        }),
                        (0, V.jsx)(`span`, {
                          className: `vw-meta`,
                          children: n(
                            `Latest ${Math.min(5, S.length)} of ${u.live.length}`,
                            `ล่าสุด ${Math.min(5, S.length)} จาก ${u.live.length} รายการ`,
                          ),
                        }),
                      ],
                    }),
                    S.length === 0 &&
                      (0, V.jsx)(`p`, {
                        className: `px-5 py-8 text-center text-sm text-muted-foreground`,
                        children: n(`No live events.`, `ไม่มีเหตุการณ์ที่ยังไม่คลี่คลาย`),
                      }),
                    (0, V.jsx)(`ol`, {
                      className: `vw-tl`,
                      children: S.slice(0, 5).map((x) =>
                        (0, V.jsx)(
                          `li`,
                          {
                            children: (0, V.jsxs)(`button`, {
                              className: `vw-tl-item`,
                              onClick: () => a(`impact`, x.id),
                              children: [
                                (0, V.jsx)(`span`, {
                                  className: `vw-tl-time`,
                                  children: i(x.detected),
                                }),
                                (0, V.jsx)(`span`, {
                                  className: `vw-tl-dot`,
                                  style: { "--c": W[Aa(u.scoreOf(x))] },
                                }),
                                (0, V.jsxs)(`span`, {
                                  className: `min-w-0 flex-1`,
                                  children: [
                                    (0, V.jsx)(`span`, {
                                      className: `block truncate text-sm font-medium`,
                                      children: r(x.title),
                                    }),
                                    (0, V.jsx)(`span`, {
                                      className: `block truncate text-xs text-muted-foreground`,
                                      children: r(x.location),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          x.id,
                        ),
                      ),
                    }),
                    S.length > 0 &&
                      (0, V.jsx)(`div`, {
                        className: `vw-card-foot`,
                        children: (0, V.jsxs)(`button`, {
                          className: `vw-link`,
                          onClick: () => a(`impact`),
                          children: [
                            n(
                              `See all ${u.live.length} in Impact Assessment`,
                              `ดูทั้ง ${u.live.length} รายการในหน้าประเมินผลกระทบ`,
                            ),
                            (0, V.jsx)(Ot, { className: `size-3.5` }),
                          ],
                        }),
                      }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
];
