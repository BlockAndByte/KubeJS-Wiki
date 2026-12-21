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

## Syntax

`node.getChildren()` lists immediate children. The lookup assumes that Stone Age is present in the server advancement tree.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Read the server advancement tree.
	const tree = event.server.advancements.tree()
	// Look up Stone Age by its resource identifier.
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
