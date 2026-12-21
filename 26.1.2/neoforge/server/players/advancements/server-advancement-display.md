---
title: Check advancement display data
topic_id: core.server.server-advancement-display
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-advancement-display.example
section: Server scripts
related:
  - core.server.player-advancement
  - core.server.server-advancement-children
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`node.hasDisplay()` checks whether display information exists. The lookup assumes that Stone Age is present in the server advancement tree.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Read the server advancement tree.
	const tree = event.server.advancements.tree()
	// Look up Stone Age by its resource identifier.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info('server-advancement-display ' + node.hasDisplay())
})
```

## What it does

Stone Age has display information, so the check returns `true`. The explicit `get` signature selects the identifier overload.
