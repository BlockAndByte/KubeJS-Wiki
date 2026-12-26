---
title: Copy enchantments
topic_id: core.server.stack-copy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-copy.example
section: Server scripts
related:
  - core.server.stack-ingredient
  - core.server.stack-count
  - core.server.stack-types
  - core.server.stack-sized
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.of(value).enchant(id, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |
| `id` | `'minecraft:unbreaking'` | Enchantment whose level should be applied or tested. |
| `level` | `2` | Enchantment level to apply to the stack. |

`Item.of(value).enchant(enchant)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:iron_hoe'` | Item ID or stack used to create the stack. |
| `enchant` | `hoe.enchantments` | Enchantments and levels to apply. |

`.enchant(hoe.enchantments)` applies the source stack’s enchantments to the receiving stack.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Enchantment, level.
	const hoe = Item.of('minecraft:diamond_hoe').enchant('minecraft:unbreaking', 2)
	// Create the item stack used below.
	const copy = Item.of('minecraft:iron_hoe').enchant(hoe.enchantments)
	console.info('copy ' + copy.toItemString())
})
```

## What it does

The iron hoe received Unbreaking II from the diamond hoe.
