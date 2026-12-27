# 游玩轨迹 · 结构与格式说明

## 目录结构
```
play-trajectory/
├── brief.md                        原始需求 R1–R10
├── inputs/
│   └── replay-spec.md              回放种子、版本、动作策略与对齐口径
├── solution/
│   ├── trajectory.jsonl            22 条动作事件行（每行画面/操作/结果三要素齐全）
│   ├── trajectory-frames.csv       600 帧逐帧对齐表（60fps × 10s）
│   ├── trajectory-summary.json     回放汇总与一致性校验
│   └── README.md                   字段说明与复现命令
├── tools/record_trajectory.js      确定性轨迹生成器（Node.js，零依赖）
├── rubric.md / CHECKLIST.md / MANIFEST.md / PROVENANCE.md / LICENSE / CHECKSUMS.sha256
├── verification-evidence.json      生成结果实测输出
└── .git/                           版本历史（tag v0.1 / v0.2）
```

## 字段说明
- `trajectory.jsonl`（UTF-8，每行一个 JSON 对象）：`frame`（帧号）、`timestamp_ms`（毫秒，按 60fps 计算）、`scene_id`、`item_id`、`action`、`screen{hud_score,hud_day,hud_done,hud_sat,item_name,phase,canvas_hash}`、`result{score,sat,pos,phase,outcome}`。
- `trajectory-frames.csv`（UTF-8，逗号分隔）：`frame,timestamp_ms,scene_id,item_id,hud_score,hud_day,hud_done,hud_sat,item_name,phase,canvas_hash,action,event,result_score,result_sat`，每 10 帧对应一个动作事件行，其余帧为 `hold` / `none`。

## 复现命令
```sh
# 被评工程（公开仓库，tag v0.3）
git clone https://github.com/shenglihalisen/clawhunt-game-lost-and-found.git game
cd game && git checkout v0.3
# 回到本包目录后运行生成器（参数：输出前缀、工作区根目录）
node tools/record_trajectory.js solution/trajectory .
```
同种子 20261227 两次运行产出完全一致：`rows=22, frames_simulated=220, items_handled=10, final_score=1155, final_sat=90, wrong_actions=2`。
