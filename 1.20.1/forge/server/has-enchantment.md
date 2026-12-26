---
title: "Check an enchantment level"
topic_id: core.server.has-enchantment
kind: guide
folders:
  - server_scripts
examples:
  - core.server.has-enchantment.example1
---

Look for `has-enchantment` in the log.

Save this in `kubejs/server_scripts/has-enchantment.js`. Start the server.

## Syntax

`tool.hasEnchantment(id, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:unbreaking'` | Enchantment whose level should be applied or tested. |
| `level` | `1` | Minimum enchantment level the stack must have to match. |

`basic.hasEnchantment(id, level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:unbreaking'` | Enchantment whose level should be applied or tested. |
| `level` | `1` | Minimum enchantment level the stack must have to match. |

`tool.hasEnchantment(id, level)` checks the minimum level. The example compares three thresholds for Unbreaking II.

## Example

```javascript
// Check an enchantment level.
ServerEvents.loaded(event => {
	// Start with an unenchanted hoe.
	const basic = Item.of('minecraft:diamond_hoe')
	// Pass the enchantment and level.
	const tool = basic.enchant('minecraft:unbreaking', 2)
	console.info(
		'has-enchantment enchant ' +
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
})
```

## What it does

A hoe with Unbreaking II passed `hasEnchantment` for levels one and two and failed for three. The level argument sets a minimum.
