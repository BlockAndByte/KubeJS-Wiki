---
title: Look up a block item
topic_id: core.server.stack-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-block.example
section: Server scripts
related:
  - core.server.stack-dye-tooltip
  - core.server.stack-speed
  - core.server.stack-find
  - core.server.stack-name
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`stone.registry.getKey(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `stone.item` | Name used to identify the entry. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stone = Item.of('minecraft:stone')
	console.info(
		'registry ' +
			stone.registry.getKey(stone.item) +
			' ' +
			stone.asHolder().value() +
			' ' +
			stone.block
	)
})
```

## What it does

Resolves stone through the registry and holder and reads the corresponding stone block.
