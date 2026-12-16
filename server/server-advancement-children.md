---
layout: wiki
title: "Find a child advancement"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the tree result in tree.
	const tree = event.server.getAdvancements().tree()
	// Read node for use below.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info(
		'server-advancement-children ' +
			node
				.getChildren()
				.toArray()
				.some(child => String(child.getId()) === 'minecraft:story/upgrade_tools')
	)
})
```

## What it does

The children of Stone Age include `minecraft:story/upgrade_tools`. The explicit `get` signature selects the identifier overload.
