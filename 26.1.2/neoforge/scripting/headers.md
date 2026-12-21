---
title: Script headers
topic_id: core.scripting.headers
kind: concept
folders:
  - server_scripts
examples:
  - core.scripting.headers.example
section: Scripting basics
related:
  - core.scripting.global
  - core.scripting.persistent-data
---

Script headers are special comments that control whether KubeJS loads a file and when it runs. Put them before the executable code so readers can find them immediately.

| Header | What it controls |
| --- | --- |
| `//priority: 10` | Higher priorities ran first. The tested files ran in order from 10 to 0 to −10. |
| `//ignored: true` | KubeJS skips the file. Use `false` to enable it again. |
| `//requires: minecraft` | Require a loaded mod. Repeat the header to require multiple mods. |
| `//packmode: example` | Match the `packmode` value in `kubejs/config/common.json`. |

## Syntax

`//requires: minecraft` and `//requires: kubejs`

Place each requirement on a separate line at the top of the script. The file loads only when both mods are present.

## Require multiple mods

Save the script as `kubejs/server_scripts/header-example.js` and start the server or reopen the world.

```javascript
//requires: minecraft
//requires: kubejs
console.info('Both required mods are loaded.')
```

## What it does

The server log shows the message when both required mods are loaded. A missing mod ID skipped the whole file and appeared in the log. A mismatched pack mode also skipped its file. The same script ran when the configuration matched.

Use different priorities when execution order matters. The tested order does not establish a general rule for equal priorities.

[Find script errors](../get-started/logs.md) or [choose a script folder](../get-started/script-folders.md).
