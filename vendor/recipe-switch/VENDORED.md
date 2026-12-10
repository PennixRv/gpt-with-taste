# Vendored recipe-switch

Source: recipe-switch
Source commit: `a42c35ea2120052ea9406211de91ad695c576822`

This export contains bin/, src/ (including vendor/), plugins/, LICENSE and the
runtime package metadata. The CLI's ui command points to the full recipe-switch
checkout; UI assets, tests and development scripts are omitted.

The Taste fork adds statement offsets to the bundled TOML parser and uses
them in `src/vendor/toml-key.mjs` so the installer and switch agree on key
identity without reserializing config files. Carry this patch forward when
refreshing the pinned source unless the upstream export already includes it.

Refresh from the recipe-switch checkout:

```sh
node scripts/vendor.mjs <targetDir>
```
