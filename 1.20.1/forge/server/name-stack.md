---
title: "Name a stack"
topic_id: core.server.name-stack
kind: guide
folders:
  - server_scripts
examples:
  - core.server.name-stack.example1
---

Look for `CORE1201 name-stack` in the log.

Save this in `kubejs/server_scripts/name-stack.js`. Start the server.

```javascript
// Name a stack.
ServerEvents.loaded(event => {
	const basic = Item.of('minecraft:diamond_hoe')
	// Pass the enchantment and level.
	const tool = basic.enchant('minecraft:unbreaking', 2)
	const named = tool.withName('Garden')
	const lore = named.withLore(['First', 'Second'])
	console.info(
		'CORE1201 name-stack name ' +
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

The stack returned from `tool.withName('Garden')` showed Garden as its hover name. The original tool still had no custom name.
