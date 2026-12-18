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

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the tree result in tree.
	const tree = event.server.advancements.tree()
	// Read node for use below.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info('server-advancement-display ' + node.hasDisplay())
})
```

## What it does

Stone Age has display information, so the check returns `true`. The explicit `get` signature selects the identifier overload.
