---
title: Get an advancement icon
topic_id: core.server.server-advancement-icon
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-advancement-icon.example
section: Server scripts
related:
  - core.server.player-advancement
  - core.server.server-advancement-children
  - core.server.player-advancement-cycle
  - core.server.server-advancement-text
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the tree result in tree.
	const tree = event.server.advancements.tree()
	// Read node for use below.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info('server-advancement-icon ' + node.display.icon.create().id)
})
```

## What it does

The icon template creates a stack of `minecraft:wooden_pickaxe`. The explicit `get` signature selects the identifier overload.
