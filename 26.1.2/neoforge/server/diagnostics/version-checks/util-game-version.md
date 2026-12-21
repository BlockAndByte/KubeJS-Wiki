---
title: Read the Minecraft version
topic_id: core.server.util-game-version
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-game-version.example
section: Server scripts
related:
  - core.server.util-kube-version
  - core.server.util-version-string
  - core.server.util-version-number
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `Platform.mcVersion` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-game-version ' + Platform.mcVersion)
})
```

## What it does

Returns `26.1` on Minecraft 26.1.2. This value omits the patch number.
