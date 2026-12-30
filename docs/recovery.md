# Restore the previous Codex instructions

Use the same clone and Codex home that performed the installation. If you installed the optional plugin, its recorded Codex CLI must be available even for the preview; otherwise add `--codex "/absolute/path/to/codex"` to both commands:

本文仅恢复独立安装器拥有的目标；Pennix Lifecycle受管目标使用[其原生恢复入口](pennix.md)，
不将两套receipt或恢复器混用。先核源clone、准确home、有效receipt、原生CLI及所需认证是否仍可用，
并保全冲突编辑。卸载或停用插件不等于恢复首次指令、文件及配置基线；receipt丢失时不能凭
Git源码重建这些机器本地事实。下面的预览必须先通过，才执行相同目标的恢复。

```sh
node scripts/install.mjs --restore --home "/absolute/path/to/.codex" --dry-run
node scripts/install.mjs --restore --home "/absolute/path/to/.codex"
```

The installer restores the original `model_instructions_file` assignment, retaining a line separator when later content needs one, or removes it if originally absent. It restores previous bytes at managed file targets and removes files it created. Other config keys, user Hooks and later unrelated changes remain.

The installer and bundled recipe switch use the same TOML parser to recognize
quoted or escaped spellings of this key. They preserve surrounding text,
including unrelated multiline values. If the document is malformed, fix the
reported line and retry; no config or receipt is written on that error.

Plugin recovery removes `gpt-with-taste@gpt-with-taste-local` and its owned marketplace through Codex's normal remove commands. Review any Hook trust you approved through Codex `/hooks`; the installer does not change trust records. Prompt-only and legacy-only recovery do not require the plugin CLI.

Cursor恢复使用`node scripts/install-cursor.mjs --restore --dry-run --project /absolute/repo`
预览原项目目标，通过后去掉`--dry-run`执行；用户目录安装则使用原来的`--home`，不互换范围。
它依赖该clone中的Cursor receipt及未冲突目标，不能用Codex的`--home`或恢复命令代替。

Repeated installs and source updates keep the original recovery baseline. The receipt's `source.prompts` and `source.hooks` entries describe successful component installations; recovery uses the original saved settings and bytes. Older receipts remain usable, subject to the Hook placement requirement below. Successful recovery marks the single `.gpt-with-taste/install-receipt.json` as restored. A later install starts a new baseline. Keep this private receipt and the clone until recovery is no longer needed. Restore runs locally, including when offline.

## Older Hook receipts

To migrate a receipt-managed user Hook installation, rerun `node scripts/install.mjs --home "/absolute/path/to/.codex" --hooks`. The installer retires only its recorded event-and-exact-command groups before enabling the plugin, preventing duplicate reminders. Their original recovery values remain in the receipt, and unrelated Hooks stay in place.

Restore returns those groups to their original pre-install values, not to the intermediate legacy installation. For each retired group, migration records its zero-based event-array position as `hookGroups[].restoreIndex`. A matching Hook that existed before the first installation returns to that slot, including slot zero; later-added user groups retain their values and relative order. Refreshing the plugin retains the saved position. Original managed file and instruction-line baselines are preserved across migration. You can also restore an unmigrated old receipt directly without the new plugin sources or Codex plugin CLI.

An older receipt may already have retired a pre-existing group without recording its position (`after: null` with a non-null `before`). Restore refuses to append it at a guessed location and stops before changing files, the receipt or plugin registration. Keep the receipt and use a reliable pre-migration backup to determine the correct slot, or explicitly choose a new placement yourself, then record that zero-based `restoreIndex` in the affected receipt entry before retrying. The same reconciliation is needed if user deletions have left fewer groups than the saved index requires. Groups originally absent (`before: null`) need no position to remain absent.

## If recovery reports drift

For an applied installation, recovery checks managed files, the instruction line, receipt-owned legacy Hook groups and the plugin's registered root, enabled state and recorded cache bytes before replacing them. For an interrupted `applying` or `restoring` operation, it also accepts the recorded partial states, including a missing or disabled plugin, so recovery can finish. A conflicting user edit stops recovery; reconcile the named item before retrying.

Keep the receipt. Save wanted edits, reconcile the named item with the installed state recorded there, and rerun restore. Unrelated config lines and other Hook groups need no reconciliation. Managed source bytes are in `files[].after`; their original bytes are in `files[].before` (`null` means absent). Plugin cache bytes are recorded separately in `plugin.cacheFiles`; Codex removes its own installed cache through the CLI.

An interrupted operation remains marked `applying` or `restoring`. Rerun `--restore`; it accepts recorded original, installed and interrupted-update states, including a partially removed plugin. File replacements re-read their targets first, so concurrent file edits produce a conflict rather than a silent overwrite. CLI failures keep the recovery receipt for another attempt.

If the receipt is lost, Git can recover repository source but cannot reconstruct previous machine-local values or overwritten target bytes. Re-select the earlier instruction file manually; do not delete unrelated config, marketplaces or Hook files.
