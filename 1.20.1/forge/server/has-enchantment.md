---
title: "Check an enchantment level"
topic_id: core.server.has-enchantment
kind: guide
folders:
  - server_scripts
examples:
  - core.server.has-enchantment.example1
---

Look for `CORE1201 has-enchantment` in the log.

Save this in `kubejs/server_scripts/has-enchantment.js`. Start the server.

```javascript
// Check an enchantment level.
ServerEvents.loaded(event => {
	const basic = Item.of('minecraft:diamond_hoe')
	// Pass the enchantment and level.
	const tool = basic.enchant('minecraft:unbreaking', 2)
	console.info(
		'CORE1201 has-enchantment enchant ' +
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
})
```

## What it does

A hoe with Unbreaking II passed `hasEnchantment` for levels one and two and failed for three. The level argument sets a minimum.
