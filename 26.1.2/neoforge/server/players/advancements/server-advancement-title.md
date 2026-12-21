---
title: Read an advancement title
topic_id: core.server.server-advancement-title
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-advancement-title.example
section: Server scripts
related:
  - core.server.server-advancement-description
  - core.server.server-advancement-parent
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`node.title.string` reads the title alone. The lookup assumes that Stone Age is present in the server advancement tree.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Read the server advancement tree.
	const tree = event.server.advancements.tree()
	// Look up Stone Age by its resource identifier.
	const node = tree['get(net.minecraft.resources.Identifier)']('minecraft:story/mine_stone')
	console.info('server-advancement-title ' + node.title.string)
})
```

## What it does

The English title reads `Stone Age`. The explicit `get` signature selects the identifier overload.
