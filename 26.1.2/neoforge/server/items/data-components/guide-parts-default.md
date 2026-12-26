---
title: Read a tool’s base speed modifier
topic_id: core.server.guide-parts-default
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-default.example
section: Server scripts
related:
  - core.server.guide-parts-read
  - core.server.stack-reset-components
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |

Runs when the server finishes loading.

`Item.of('minecraft:diamond_hoe')` Create the item stack used below.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe')
	console.info('Read a tools base speed modifier = ' + stack.baseAttackSpeed)
})
```

## What it does

The diamond hoe reports `0` for this getter. The value belongs to the item, not the player’s total speed.
