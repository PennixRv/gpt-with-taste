# Pennix Codex 接入

本 fork 固定上游提交和必要兼容差异，保留上游 MIT 许可。`pennix-source.json` 记录下游发行与上游身份；原生插件版本独立递增，不能以 recipe 版本代替。Ponytail 不修改、不关闭，实际报告合同在 Main／Sub 和三个 Steer 中共同保留；Trellis 继续拥有任务、接受和授权。

## 只读计划

在已经核验的完整发行目录运行 `node scripts/pennix-plan.mjs`，取得 JSON 数据。该入口复用上游 `pluginBundle`，仅把部署 marketplace 分离为 `pennix-gpt-with-taste`；不写配置、不装插件、不创建上游 installer receipt，也不授予 trust。

Lifecycle 验证发行来源、固定路径集合、内容摘要、当前 Node 命令、三事件和原生身份后唯一应用；Codex 管插件注册／缓存。不要另行运行上游 installer 管理同一目标。未知安装须先核对原 owner；不能按名称接管、混用两份事件层或手改缓存。

## 完整性与恢复

正式能力包括 Main／Sub、原生插件及 UserPromptSubmit／SubagentStart／PostToolUse 三事件。安装、启用、trust、事件适用和真实接收分别检查；脚本 emitted 不等于接收者得到上下文。Sub 文件不自动注册角色，当前宿主未发出的事件不能写成已验证。

Lifecycle 保留首次配置前基线及本次操作前状态；失败更新回到操作前完整发行，而不是无条件回到首次基线。停用 Hook 不等于卸载组件，prompt-only 更新也不是停用。源、Node 路径或 Hook 定义变化时重新核验精确信任，不改外部 trust。

## 跟随上游

在 `master` 普通 merge 明确的 upstream 提交，审阅必要作者差异，运行上游 build／build:check 和适用测试、计划测试后发布新下游版本。生成物由上游构建器更新；不要只改 dist 或旧 prompts。发布资产不可覆盖，旧发行须可取回。
