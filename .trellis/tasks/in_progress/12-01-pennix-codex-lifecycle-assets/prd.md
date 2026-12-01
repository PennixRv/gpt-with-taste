# Taste 最小兼容 fork 与完整 Codex 资产

## Goal

根合同 W3，D17 已授权；严格 Ponytail/Trellis 兼容、只读原生计划、固定完整插件资产、来源许可及正式发行。

## Requirements

- 继承根协调任务已接受合同 `37c0b5d78c7345b8a94baa039640a9aec2a5fd699259e05d3281abffd976de72` 的 W3，以及 D17“现在严格推进到最后真实重装并保持git干净”的实施授权；不重启用户需求访谈。
- 严格保留 Ponytail，在实际作者源适配 Main／Sub／三个 Steer 的冲突；保留上游构建和三事件语义，不制造 Codex 未声明的 AgentNotify。
- 复用 pluginBundle 输出只读数据计划，提供完整固定资产、来源及许可；由 Lifecycle 唯一应用，Codex 管注册／缓存，不让两个安装器同时写入。
- 保留 upstream/master 与最小可审阅源码差异，正式发行和回退可取回，不发布 npm。

## Acceptance Criteria

- [ ] A1：五个活跃文本共同兼容明确报告合同、Trellis 阶段与真实工具，生成物一致。
- [ ] A2：只读计划完整且确定，使用独立 fork marketplace 身份，包含精确 Hook 定义与文件。
- [ ] A3：生成、上游适用测试及新计划测试通过，正确保留许可和固定来源。
- [ ] A4：正式不可覆盖发行可由 Lifecycle 精确消费，源、版本和产物分别可核验。

## Notes

- 本包范围、方案及实施批准均继承根 D16/D17；不修改上游安装器的写入协议，不改 Ponytail、根项目角色或用户信任。执行结果记 `execution.md`。

## 验收覆盖

| 接受条件 | 工作包 | Owner | 验证入口 | 交付证据 | 停止条件 |
| --- | --- | --- | --- | --- | --- |
| A1 | W3 文本 | Taste fork | build/check 和兼容检查 | execution.md | 活跃文本冲突或越过授权 |
| A2 | W3 计划 | Taste fork | plan tests | execution.md | 有写入或路径／身份不一致 |
| A3 | W3 验证 | Taste fork | 上游适用 node tests | execution.md | 构建漂移或必要回归失败 |
| A4 | W3 发行 | Taste fork | CI/Release/资产核验 | execution.md | 来源不明或资产不可取回 |

## 实施步骤

- [ ] 1.1 最小修改作者源、生成完整受影响资产并验证兼容。
- [ ] 1.2 增加只读原生计划、完整打包与身份测试。
- [ ] 1.3 沿 master 提交、受控 CI 发行并移交真实来源。
