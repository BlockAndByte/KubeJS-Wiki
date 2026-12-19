---
title: "Ignore stack tags"
topic_id: core.server.ignore-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ignore-nbt.example1
---

Look for `CORE1201 ignore-nbt` in the log.

Save this in `kubejs/server_scripts/ignore-nbt.js`. Start the server.

```javascript
// Ignore stack tags.
ServerEvents.loaded(event => {
	const basic = Item.of('minecraft:diamond_hoe')
	// Pass the enchantment and level.
	const tool = basic.enchant('minecraft:unbreaking', 2)
	const plain = Item.of('minecraft:stick')
	const marked = plain.withNBT({ grade: 1 })
	const extra = marked.withNBT({ counted: 2 })
	console.info(
		'CORE1201 ignore-nbt ignore ' +
			[
				marked.ignoreNBT().test(plain),
				marked.ignoreNBT().test(extra),
				marked.ignoreNBT().test(tool)
			].join('/') +
			' END'
	)
})
```

## What it does

The ingredient from `ignoreNBT()` matched a plain stick and a stick with extra fields. It rejected a hoe.
