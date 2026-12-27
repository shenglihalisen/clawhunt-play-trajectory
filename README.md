# 商业化上线项目 · 游玩轨迹（失物招领站 v0.3）

一道「游戏类评测素材 · 游玩轨迹」交付：画面·操作·结果按时间对齐的录制，关联版本 tag 与场景 ID，可由公开游戏引擎确定性复现。

## 目录结构与格式
```
play-trajectory/
├── brief.md                   原始需求 R1–R10、合规边界
├── inputs/replay-spec.md      回放种子、版本、动作策略与对齐口径
├── solution/
│   ├── trajectory.jsonl       22 条动作事件（每行 frame/timestamp/screen/action/result 齐全）
│   ├── trajectory-frames.csv  600 帧逐帧对齐表（60fps × 10s）
│   ├── trajectory-summary.json 回放汇总与一致性校验
│   └── README.md              字段说明与复现命令
├── tools/record_trajectory.js 确定性轨迹生成器（Node.js 标准库，零依赖）
├── rubric.md / CHECKLIST.md / SUPPLY.md / PROVENANCE.md / LICENSE / CHECKSUMS.sha256
├── verification-evidence.json
└── .git/                      版本历史
```
全部文本 UTF-8、LF；无二进制依赖。

## 复现与验收
```sh
# 被评工程：https://github.com/shenglihalisen/clawhunt-game-lost-and-found (v0.3)
node tools/record_trajectory.js solution/trajectory .
```
实测输出：`rows=22, frames_simulated=220, items_handled=10, final_score=1155, final_sat=90, wrong_actions=2, three_elements_aligned=true`；`trajectory-frames.csv` 600 行。
