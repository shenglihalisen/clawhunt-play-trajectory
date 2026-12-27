# 原始需求：商业化上线项目 · 游玩轨迹（游戏类评测素材）

## 委托背景
本单采集「游玩轨迹」一类游戏评测素材（一单交一件）：画面·操作·结果按时间对齐的录制，须关联版本与场景。本方案基于我方原创、公开可运行的 HTML5 游戏「失物招领站」v0.3，按固定种子 20261227 用确定性回放生成一整局（10 件失物）的逐帧轨迹数据：画面状态（HUD、场景、当前失物、Canvas 状态指纹）、操作（分类/认领选择与时间戳）、结果（得分、满意度、状态迁移）三层按帧对齐，任何复核者可用随包脚本从公开游戏仓库逐帧复现。

## 功能需求（R1–R10）
| 编号 | 需求 | 判定方式 |
|---|---|---|
| R1 | 轨迹三要素（画面/操作/结果）按时间与帧号对齐 | `trajectory.jsonl` 每行均含 frame、timestamp_ms、screen、action、result |
| R2 | 逐帧采样 600 帧（60fps × 10 秒） | `trajectory-frames.csv` 600 行数据 |
| R3 | 关联版本 tag 与场景 ID | 每行标注 `tag=v0.3` 与 `scene_id`（S02_SORT / S03_MATCH / S01_RECEIVE / S04_SETTLE） |
| R4 | 覆盖完整一局 10 件失物 | `items_handled=10`，`final_score=1155` |
| R5 | 含正确与错误两类操作，结果可区分 | `wrong_actions=2`，`final_sat=90` |
| R6 | 画面状态含 HUD 数值、当前失物、阶段与 Canvas 状态指纹 | `screen` 对象字段齐全 |
| R7 | 操作含具体动作与参数（分类类别/认领人） | `action` 字段为 `chooseCategory:<cat>` / `chooseClaim:<owner>` |
| R8 | 结果含得分、满意度、推进后的 pos 与阶段 | `result` 对象字段齐全 |
| R9 | 全部合成数据可追溯、可复现 | `node tools/record_trajectory.js solution/trajectory .` 复跑产出一致 |
| R10 | 附结构与格式说明、可供量与授权 | README.md / SUPPLY.md / PROVENANCE.md |

## 合规边界
轨迹数据由公开游戏引擎按固定种子合成，不含真实玩家个人信息、真实生产数据、有效凭证或第三方受限素材；授权覆盖 AI 模型训练与评测并允许改写加工。
