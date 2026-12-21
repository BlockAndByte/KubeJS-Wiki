---
title: Read the game version string
topic_id: core.server.util-version-string
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-version-string.example
section: Server scripts
related:
  - core.server.util-version-number
  - core.server.util-kube-version
  - core.server.util-game-version
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `Platform.minecraftVersionString` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-version-string ' + Platform.minecraftVersionString)
})
```

## What it does

The version string is `26.1` on this Minecraft 26.1.2 instance.
