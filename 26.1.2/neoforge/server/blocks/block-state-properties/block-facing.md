---
title: Read block directions
topic_id: core.server.block-facing
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-facing.example
section: Server scripts
related:
  - core.server.guide-light-glowstone-emission
  - core.server.world-state
  - core.server.guide-light-stone-dampening
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Block.facing.get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'north'` | Selects the entry to read. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'block-facing ' + (Block.facing.get('north') + ' ' + Block.facing.get('up'))
	)
})
```

## What it does

Looks up north and up in the facing map.
