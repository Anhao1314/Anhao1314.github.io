/* 声明台账 · 单一数据源
 * 本文件是视觉主页的全部事实。更新状态 = 改这里（未来可由 ClaimLedger 导出生成）。
 * s ∈ ● 已复现 | ◐ 有证据·样本小 | ○ 未证明 | ✕ 已证伪·在案 | ⚡︎ 争议中
 * approx: true 表示占位日期（渲染时带 ~），待接入 ClaimLedger 后消除。
 */
window.LEDGER_DATA = {
  domain: ["2026-08-01", "2026-11-05"],
  prehistory: "· · · ← 沉默 22 个月",
  credo: [
    "人负责定义值得解决的问题。",
    "AI 负责探索道路。",
    "真实证据决定保留什么。"
  ],
  handoff: "给 30 天后的我：只信带日期与来源的行；其余是草稿。",
  marks: {
    "●": "已复现",
    "◐": "有证据·样本小",
    "○": "未证明",
    "✕": "已证伪·在案",
    "⚡︎": "争议中"
  },
  legendNote: "● 至今无一行适用。",
  colophon: "口径：GitHub API 2026-11-05 快照 + 主页 README；带 ~ 为占位日期，待接入 ClaimLedger。只登记立了声明的仓库，未立声明者不上墙。结构与链接由 test_profile.py 校验。",
  claims: [
    {
      claim: "ClaimLedger：过期结论不再冒充现状",
      main: true, repo: "ClaimLedger",
      href: "https://github.com/Anhao1314/ClaimLedger",
      history: [
        { d: "2026-09-13", s: "○", t: "仓库建立，无基准" },
        { d: "2026-10-18", approx: true, s: "◐", t: "v0.10.0：24 合成会话 / 24 查询，过期命中 54%→0，冲突类 Recall@5 0.50" },
        { d: "2026-11-04", s: "◐", t: "v2 争议闭合、双时态、依赖回溯入 main（未进发布）" }
      ]
    },
    {
      claim: "FCode：模型只提案，每个事件落哈希链",
      repo: "FCode-FlowCredit",
      href: "https://github.com/Anhao1314/FCode",
      history: [{ d: "2026-10-10", s: "○", t: "实验中" }]
    },
    {
      claim: "lastgreen：完成需要「最后一次绿」的证据",
      repo: "lastgreen",
      href: "https://github.com/Anhao1314/lastgreen",
      history: [
        { d: "2026-10-05", s: "○", t: "仓库建立" },
        { d: "2026-10-20", s: "✕", t: "v0.1 试点 10 组配对：0 胜 9 平 1 负 → 未证明；v0.2 消融未运行" }
      ]
    },
    {
      claim: "go2w-locomotion：关节级 RL 可达实物",
      repo: "go2w-locomotion",
      href: "https://github.com/Anhao1314/go2w-locomotion",
      history: [
        { d: "2026-08-22", s: "◐", t: "MuJoCo 仿真达标（该线已归档）" },
        { d: "2026-10-27", s: "◐", t: "Isaac Lab 三种子达标；策略工件未公开；sim2real 未开始" }
      ]
    },
    {
      claim: "g1 试验台可支撑长时程任务",
      repo: "g1-mission-runtime",
      href: "https://github.com/Anhao1314/g1-mission-runtime",
      history: [{ d: "2026-10-06", s: "○", t: "试验台搭建中；长时程任务仍是目标而非结果" }]
    },
    {
      claim: "RL-Sentinel：训练失败可回放复查",
      repo: "RL-Sentinel",
      href: "https://github.com/Anhao1314/RL-Sentinel",
      history: [{ d: "2026-08-17", s: "◐", t: "工具可用；含规则漏检的负结果" }]
    },
    {
      claim: "flowcredit：风险结论可校准（PD / 预期损失）",
      repo: "flowcredit",
      href: "https://github.com/Anhao1314/flowcredit",
      history: [{ d: "2026-09-07", s: "◐", t: "确定性规则承载结论，模型提取需显式同意；PD 与 EL 仍为空" }]
    },
    {
      claim: "flowcredit-research：投研观点可追溯、修订留痕",
      repo: "flowcredit-research",
      href: null,
      history: [
        { d: "2026-09-20", approx: true, s: "◐", t: "仓库建立" },
        { d: "2026-10-15", approx: true, s: "✕", t: "盲测未通过，归档在案" }
      ]
    }
  ]
};
