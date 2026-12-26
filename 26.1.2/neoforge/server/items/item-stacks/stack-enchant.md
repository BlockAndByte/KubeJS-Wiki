---
title: Check an enchantment level
topic_id: core.server.stack-enchant
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-enchant.example
section: Server scripts
related:
  - core.server.stack-lore
  - core.server.stack-lookup
  - core.server.stack-like
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`hoe.hasEnchantment(id, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:unbreaking'` | Enchantment whose level should be applied or tested. |
| `level` | `2` | Minimum enchantment level the stack must have to match. |

Runs when the server finishes loading.

`hoe.hasEnchantment('minecraft:unbreaking', 2)` Enchantment, level.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Enchantment, level.
	const hoe = Item.of('minecraft:diamond_hoe').enchant('minecraft:unbreaking', 2)
	console.info(
		'enchant ' +
			// Enchantment, level.
			hoe.hasEnchantment('minecraft:unbreaking', 2) +
			' ' +
			// Enchantment, level.
			hoe.hasEnchantment('minecraft:unbreaking', 3) +
			' ' +
			hoe.enchantments
	)
})
```

## What it does

The hoe received Unbreaking II. Level two matches. Level three does not.
