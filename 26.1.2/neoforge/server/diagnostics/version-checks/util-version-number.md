---
title: Read the game version number
topic_id: core.server.util-version-number
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-version-number.example
section: Server scripts
related:
  - core.server.util-version-string
  - core.server.util-kube-version
  - core.server.util-game-version
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `Platform.minecraftVersion` when the server loads. The logged value describes this run.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-version-number ' + Platform.minecraftVersion)
})
```

## What it does

The numeric code for this build is `2601`.
