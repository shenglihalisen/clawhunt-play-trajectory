# 回放规格与对齐口径

- 被评工程：`https://github.com/shenglihalisen/clawhunt-game-lost-and-found`，tag `v0.3`（commit `f70fb42`），源文件 `src/game.js` 导出 `window.__LOST_AND_FOUND__`。
- 种子：`20261227`，固定步长 60fps（每 10 帧一个动作决策点，即 6 次/秒）。
- 动作策略：正常情况下对每件失物先选正确类别（`chooseCategory`），再选正确认领人（`chooseClaim`）；对 `pos % 4 === 3` 的失物故意先选错一次类别再纠正，以记录错误分支的满意度变化与恢复路径。
- 对齐口径：每个动作事件在 `frame` 与 `timestamp_ms = frame * 1000 / 60` 上同时记录动作前的 `screen` 与动作后的 `result`；`trajectory-frames.csv` 将该时刻状态扩展到全部 600 帧，使画面状态（HUD/场景/Canvas 指纹）、操作、结果三层可按帧号与时间查表对齐。
- 版本与场景：`design/scenes.md` 定义 S01_RECEIVE / S02_SORT / S03_MATCH / S04_SETTLE；本局覆盖 S02_SORT 与 S03_MATCH 两个核心交互场景及 S01_RECEIVE（传送带状态）与 S04_SETTLE（结算）。
