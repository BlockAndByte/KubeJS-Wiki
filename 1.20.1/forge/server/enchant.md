---
title: "Enchant a stack"
topic_id: core.server.enchant
kind: guide
folders:
  - server_scripts
examples:
  - core.server.enchant.example1
---

Look for `enchant` in the log.

Save this in `kubejs/server_scripts/enchant.js`. Start the server.

## Syntax

`basic.enchant(id, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:unbreaking'` | Enchantment whose level should be applied or tested. |
| `level` | `2` | Enchantment level to apply to the stack. |

`basic.enchant(enchant)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enchant` | `{ 'minecraft:efficiency': 3 }` | Enchantments and levels to apply. |

`stack.enchant(id, level)` returns an enchanted stack. The second example passes an object keyed by enchantment ID.

## Example

```javascript
// Enchant a stack.
ServerEvents.loaded(event => {
	// Start with an unenchanted hoe.
	const basic = Item.of('minecraft:diamond_hoe')
	// Pass the enchantment and level.
	const tool = basic.enchant('minecraft:unbreaking', 2)
	// Apply Efficiency III using a map.
	const other = basic.enchant({ 'minecraft:efficiency': 3 })
	console.info(
		'enchant enchant ' +
			[
				// Pass the enchantment and required level.
				tool.hasEnchantment('minecraft:unbreaking', 1),
				// Pass the enchantment and required level.
				tool.hasEnchantment('minecraft:unbreaking', 2),
				// Pass the enchantment and required level.
				tool.hasEnchantment('minecraft:unbreaking', 3),
				// Pass the enchantment and required level.
				basic.hasEnchantment('minecraft:unbreaking', 1)
			].join('/')
	)
	console.info(
		'enchant map ' +
			[
				// Pass the enchantment and required level.
				other.hasEnchantment('minecraft:efficiency', 3),
				other.enchantments.get('minecraft:efficiency')
			].join('/')
	)
})
```

## What it does

Use `stack.enchant('minecraft:unbreaking', 2)` to return an enchanted stack. The original hoe stayed unenchanted. Passing a map with `'minecraft:efficiency': 3` also applied the requested level.
