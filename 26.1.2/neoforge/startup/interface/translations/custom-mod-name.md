---
title: Change a mod name in tooltips
topic_id: core.startup.custom-mod-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.custom-mod-name.example
section: Startup scripts
related:
  - core.client.translations
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Set the display name during startup. Restart the game after saving.

## Syntax

`Platform.getInfo(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft'` | Identifies the entry. |

`Platform.getInfo('minecraft')` Give Minecraft a custom display name

## Example

```javascript
// Give Minecraft a custom display name
Platform.getInfo('minecraft').name = 'Copper Valley'
```

## What it does

Jade resolves the Minecraft name to Copper Valley. Mod Name Tooltip includes it on a stick. In a separate run with REI, its name lookup returned Copper Valley for Minecraft and left KubeJS unchanged. The mod ID stays the same.

## Related tasks

- [Look up the original mod ID](../../../server/diagnostics/mod-information/util-mod-info.md)
