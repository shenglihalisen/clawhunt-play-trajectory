# 逐条可判定验收清单（是 / 否）

| # | 验收标准 | 达标条件 | 复核方法 | 结果 |
|---|---|---|---|---|
| 1 | 标准1 一套「商业化上线项目·游玩轨迹」材料并附结构/格式说明 | brief.md、inputs/replay-spec.md、solution/（trajectory.jsonl、trajectory-frames.csv、trajectory-summary.json、README.md）、tools/record_trajectory.js、rubric.md 齐全 | `git ls-files` 与 MANIFEST.md 比对 | 是 |
| 2 | 标准1 结构与格式说明 | solution/README.md 列每个文件与字段含义，UTF-8，JSONL/CSV 格式明确 | 阅读 README | 是 |
| 3 | 标准2 工程能运行 / 轨迹三要素对齐 / 评审定位版本场景 | 被评工程 v0.3 在干净环境启动可玩；`three_elements_aligned=true`，600 帧 CSV 与 22 条事件行对齐；每行关联 tag=v0.3 与 scene_id | 运行生成器 + 浏览器复现 | 是 |
| 4 | 标准3 写明可供量 | SUPPLY.md 写明 ≥10 套同框架不同题材的游玩轨迹，每套 1-2 天 | 阅读 SUPPLY.md | 是 |
| 5 | 标准4 来源与授权 | PROVENANCE.md 列明 MIT/CC0-1.0，授权覆盖 AI 训练评测并允许改写，无个人信息与第三方素材 | 阅读 PROVENANCE.md、LICENSE | 是 |
