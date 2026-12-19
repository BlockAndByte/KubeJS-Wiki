---
title: "Enchant a stack"
topic_id: core.server.enchant
kind: guide
folders:
  - server_scripts
examples:
  - core.server.enchant.example1
---

Look for `CORE1201 enchant` in the log.

Save this in `kubejs/server_scripts/enchant.js`. Start the server.

```javascript
// Enchant a stack.
ServerEvents.loaded(event => {
	const basic = Item.of('minecraft:diamond_hoe')
	// Pass the enchantment and level.
	const tool = basic.enchant('minecraft:unbreaking', 2)
	const other = basic.enchant({ 'minecraft:efficiency': 3 })
	console.info(
		'CORE1201 enchant enchant ' +
			[
				// Pass the enchantment and required level.
				tool.hasEnchantment('minecraft:unbreaking', 1),
				// Pass the enchantment and required level.
				tool.hasEnchantment('minecraft:unbreaking', 2),
				// Pass the enchantment and required level.
				tool.hasEnchantment('minecraft:unbreaking', 3),
				// Pass the enchantment and required level.
				basic.hasEnchantment('minecraft:unbreaking', 1)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 enchant map ' +
			[
				// Pass the enchantment and required level.
				other.hasEnchantment('minecraft:efficiency', 3),
				other.enchantments.get('minecraft:efficiency')
			].join('/') +
			' END'
	)
})
```

## What it does

Use `stack.enchant('minecraft:unbreaking', 2)` to return an enchanted stack. The original hoe stayed unenchanted. Passing a map with `'minecraft:efficiency': 3` also applied the requested level.
