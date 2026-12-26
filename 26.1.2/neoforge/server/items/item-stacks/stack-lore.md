---
title: Add item lore
topic_id: core.server.stack-lore
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-lore.example
section: Server scripts
related:
  - core.server.stack-enchant
  - core.server.stack-lookup
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(value).withLore(lines)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |
| `lines` | `['Line one', 'Line two']` | Text lines to display. |

Pass one array of strings to `.withLore(lines)`. Each entry becomes a separate line.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe').withLore(['Line one', 'Line two'])
	console.info('lore ' + hoe.toItemString())
})
```

## What it does

The serialized hoe contained both lines in order.
