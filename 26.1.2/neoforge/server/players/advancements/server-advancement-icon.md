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

## Syntax

`node.display.icon.create()` makes a stack from the icon template. The lookup assumes that Stone Age is present in the server advancement tree.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Read the server advancement tree.
	const tree = event.server.advancements.tree()
	// Look up Stone Age by its resource identifier.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info('server-advancement-icon ' + node.display.icon.create().id)
})
```

## What it does

The icon template creates a stack of `minecraft:wooden_pickaxe`. The explicit `get` signature selects the identifier overload.
