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
  - core.server.rotate-mirror-stairs
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Block.facing.get('north')`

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
