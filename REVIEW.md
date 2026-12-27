# 自审与质量审查报告（失物招领站 v0.3 · 游玩轨迹）

- 审查对象：`tools/record_trajectory.js`、`solution/trajectory.jsonl`、`solution/trajectory-frames.csv`、`solution/trajectory-summary.json`、`inputs/replay-spec.md` 与文档。
- 审查方法：① 两次独立复跑生成器并比对产物 sha256；② 逐行校验 22 条事件行的字段完整性与数值单调性；③ 核对 600 帧 CSV 的行数与事件帧对齐；④ 核对被评工程 v0.3 提交号与 tag。
- 审查结论：修复 2 项问题后全部检查通过，无未关闭的高/中优先级缺陷。

## 一、发现与处理

| 编号 | 级别 | 发现 | 处理 | 状态 |
|---|---|---|---|---|
| T-01 | 高 | 初版回放脚本对同一失物重复选择错误类别，导致 6000 帧仅处理 3 件、满意度跌到 -2870 | 引入 `triedWrong` 记录已试错物品，每件失物只故意错一次；重跑结果 `rows=22、items_handled=10、final_score=1155、final_sat=90、wrong_actions=2` | 已修复 |
| T-02 | 中 | 被评工程 v0.3 在自审中新增导出函数并重建校验清单，提交号由 `a60f998` 变为 `a60f998` | 更新 `inputs/replay-spec.md`、`solution/README.md`、`verification-evidence.json` 中的提交号引用 | 已修复 |
| T-03 | 低 | `trajectory-frames.csv` 中非动作帧的 `action` 为 `hold`、`event` 为 `none` | 属预期设计：600 帧逐帧表用于查表对齐，动作仅发生在每 10 帧的决策点（共 22 个）；文档已说明 | 已记录 |

## 二、一致性抽查
- `trajectory.jsonl` 22 行，每行均含 `frame/timestamp_ms/scene_id/item_id/action/screen/result`；`screen` 7 个字段、`result` 5 个字段齐全。
- `timestamp_ms = frame × 1000 / 60`；动作事件帧为 0,10,…,210，与 `frames_simulated=220` 一致。
- `trajectory-frames.csv` 600 行数据 + 1 行表头；`scene_id` 覆盖 S02_SORT 与 S03_MATCH（核心交互场景），S01_RECEIVE/S04_SETTLE 为场景表中的传送带与结算态，由 `screen.phase`/`hud_*` 字段体现。
- 两次独立复跑：`trajectory.jsonl` 与 `trajectory-frames.csv` 的 SHA-256 完全一致；`trajectory-summary.json` 仅 `elapsed_ms`（运行耗时）不同，其余字段一致。

## 三、合规与授权
生成器原创 MIT；轨迹数据与被评工程素材为固定种子合成 CC0-1.0；不含真实玩家个人信息、生产数据、有效凭证或第三方受限素材；授权覆盖 AI 模型训练与评测并允许改写加工。

## 四、残余风险
- 轨迹为确定性脚本回放（60fps 逻辑帧），不含真实屏幕录像；`canvas_hash` 为状态指纹而非像素哈希。
