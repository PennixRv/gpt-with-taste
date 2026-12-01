# 作者源与 Codex 资产

## 修改与生成

行为来源为 `recipe/recipe.toml`、`recipe/*.md`；`src/build.mjs` 和 `scripts/build.mjs` 编译到 `dist/` 及旧 `prompts/`。修改 Main／Sub 或 Steer 后运行 `node scripts/build.mjs`，再用 `node scripts/build.mjs --check` 验证。不要只编辑生成物；`scripts/build.test.mjs` 验证确定性、来源清单及目标间同步。

保留上游六个位置槽和对应宿主适配。Codex 当前使用 Main／Sub 以及 user／sub／agent Steer，Independent 不自动注册为 Codex 角色。Ponytail 的明确报告合同在五个活跃槽中保留；Trellis 拥有阶段、接受与授权，子角色只使用实际声明的工具和父报告入口。不要靠 Hook 顺序解决文本冲突。

## 原生插件与只读计划

`src/codex-plugin.mjs::pluginBundle` 组装原生 marketplace、插件清单、Hook 模块、三个 Steer 和 hooks.json。事件／matcher 的权威为 `src/hooks-overlay.mjs::ROUTES` 与 `hooks/local-tools.mjs`；`hooks/steer.mjs` 保留子身份、初始去重及实际 wait receipt／mailbox 语义。改动须覆盖 `hooks/steer.test.mjs` 与适用原生插件测试。

`scripts/pennix-plan.mjs` 复用组装器，只给 Lifecycle 纯数据：11 个精确目标、内容与 SHA-256、Main／Sub 引用、独立 `pennix-gpt-with-taste` 身份。它不写配置、不安装、不创建 installer receipt、不批准命令。新增依赖文件须同步完整发行和计划测试，不把任意 argv／目标路径交给消费者执行。

上游 installer 的独立身份与原有恢复仍保留，但不能和 Lifecycle 同时管理一个目标。Lifecycle 管明确文件、字段及精确信任；Codex 管注册与缓存。安装、启用、trust、事件派发与实际接收分别核验；不手改缓存或复用未知信任。

## 发行与验证

上游 recipe、下游发行、原生 plugin manifest 版本分别记录。`pennix-source.json` 固定上游来源与下游发行；行为资产变更须审阅是否递增 plugin 版本，不能靠同版缓存残留证明更新。上游原历史不重写，普通 merge 后复核最小作者差异。

`scripts/pack-pennix.mjs` 只在干净已提交源码上打包固定 Codex 成员及 SOURCE.json；Linux/GNU tar 是发行构建环境，不是安装时引入的新依赖。包不含项目 Trellis、其他宿主运行时、秘密或安装状态。`.github/workflows/pennix-release.yml` 用受控 tag 和仓内 token 创建不可覆盖发行，不发布 npm。

最低检查：`npm run build:check`、`npm test`、`node --test scripts/pennix-plan.test.mjs`；具备真实 Codex CLI 时运行 `npm run test:codex-plugin`。合成输入和 consumer fixture 只能证明所覆盖协议，真实模型、角色有效上下文与事件送达另留证。失败先看完整错误，保留首次失败，不修改协议保护来使夹具通过。
