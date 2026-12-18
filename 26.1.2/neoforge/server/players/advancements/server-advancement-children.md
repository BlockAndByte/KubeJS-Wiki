---
title: Find a child advancement
topic_id: core.server.server-advancement-children
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-advancement-children.example
section: Server scripts
related:
  - core.server.server-advancement-display
  - core.server.player-advancement
  - core.server.server-advancement-icon
  - core.server.player-advancement-cycle
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the tree result in tree.
	const tree = event.server.advancements.tree()
	// Read node for use below.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info(
		'server-advancement-children ' +
			node
				.getChildren()
				.toArray()
				.some(child => String(child.id) === 'minecraft:story/upgrade_tools')
	)
})
```

## What it does

The children of Stone Age include `minecraft:story/upgrade_tools`. The explicit `get` signature selects the identifier overload.
