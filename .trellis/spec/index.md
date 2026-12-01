# Taste fork 开发规范

本仓库是上游 GPT with Taste 的最小兼容 fork，源码维护线为 master。规范依据当前作者源、构建器、安装器与测试，不把安装成功当作模型行为或信任已生效。

| 主题 | 入口 |
| --- | --- |
| 作者源、完整 Codex 计划及发行 | [codex-assets.md](codex-assets.md) |
| 共享思考方法 | [guides/index.md](guides/index.md) |

## Pre-Development Checklist

修改前读取 codex-assets.md、实际相关作者段落、生成器及测试。Trellis 任务状态由原生 Task CLI 写入，组件安装由 Lifecycle 管理。

## Quality Check

运行上游 build／build:check、适用 node 测试及计划测试，记录来源、生成一致性、原生安装回执与未运行项。正式发行从干净已提交源码构建，不能包含用户配置、凭据、会话或缓存。
