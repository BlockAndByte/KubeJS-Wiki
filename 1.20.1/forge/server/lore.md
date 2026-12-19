---
title: "Set item lore"
topic_id: core.server.lore
kind: guide
folders:
  - server_scripts
examples:
  - core.server.lore.example1
---

Look for `CORE1201 lore` in the log.

Save this in `kubejs/server_scripts/lore.js`. Start the server.

```javascript
// Set item lore.
ServerEvents.loaded(event => {
	const basic = Item.of('minecraft:diamond_hoe')
	// Pass the enchantment and level.
	const tool = basic.enchant('minecraft:unbreaking', 2)
	const named = tool.withName('Garden')
	const lore = named.withLore(['First', 'Second'])
	console.info(
		'CORE1201 lore name ' +
			[
				named.hoverName.string,
				tool.hasCustomHoverName(),
				lore.hoverName.string,
				lore.nbt.display.Lore.size()
			].join('/') +
			' END'
	)
})
```

## What it does

Calling `named.withLore(['First', 'Second'])` stored two lore lines under `display.Lore` and retained the custom name.
