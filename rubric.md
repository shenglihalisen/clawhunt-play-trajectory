# 验收 rubric（可判定 是 / 否）

## 一、视觉 / 画面状态（Visual）
| 编号 | 达标条件（是/否） | 复核方法 |
|---|---|---|
| V1 | `trajectory.jsonl` 每行 `screen` 含 7 个字段（hud_score/hud_day/hud_done/hud_sat/item_name/phase/canvas_hash）且非空 | Python 逐行检查 |
| V2 | `trajectory-frames.csv` 恰好 600 行数据、表头齐全、无空字段 | `wc -l` + csv 解析 |
| V3 | 画面状态随得分/进度推进单调合理（hud_done 从 0 增至 9，hud_sat 仅因错误下降） | 按行核对 |

## 二、功能 / 操作与对齐（Functional）
| 编号 | 达标条件（是/否） | 复核方法 |
|---|---|---|
| F1 | `action` 仅含 `chooseCategory:<cat>` 与 `chooseClaim:<owner>`，参数合法 | 逐行正则检查 |
| F2 | 每条动作事件同时记录动作前 screen、动作本身与动作后 result，三者 frame/timestamp_ms 一致 | Python 逐行检查 |
| F3 | 轨迹关联 `tag=v0.3` 与 `scene_id`，可按 `design/scenes.md` 定位版本场景 | 查看 summary.json 与 replay-spec.md |
| F4 | 含正确与错误两类操作结果（sort_ok / sort_wrong / return_ok） | 统计 `result.outcome` |

## 三、定量（Quantitative）
| 编号 | 达标条件（是/否） | 复核方法 |
|---|---|---|
| Q1 | `rows=22`、`frames_simulated=220`、`items_handled=10` | `trajectory-summary.json` |
| Q2 | `final_score=1155`、`final_sat=90`、`wrong_actions=2` | 同上 |
| Q3 | `three_elements_aligned=true` | 同上 |
| Q4 | 两次复跑产出 `trajectory.jsonl` 与 `trajectory-frames.csv` 字节完全一致 | `sha256sum` 比对 |
| Q5 | `external_requests=0`、`console_errors=0`；生成器零第三方依赖 | 阅读源码与 `node --version` |

## 四、反向检查
- 删除 `solution/trajectory.jsonl` 或 `trajectory-frames.csv`：V1/V2 不通过。
- 若 `three_elements_aligned=false` 或 `items_handled<10`：F2/Q1 不通过。
