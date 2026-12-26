---
title: Create a Minecraft identifier
topic_id: core.server.util-id-mc
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-mc.example
section: Server scripts
related:
  - core.server.util-id-default-flag
  - core.server.util-id-kjs
  - core.server.util-id-url
  - core.server.util-id-default
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ID.mc(mc)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mc` | `'diamond_hoe'` | Path used to build a Minecraft identifier. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('util-id-mc ' + ID.mc('diamond_hoe'))
})
```

## What it does

Builds the identifier `minecraft:diamond_hoe`.
