---
title: "Leave a tint layer unchanged"
topic_id: core.client.null-tint
kind: guide
folders:
  - client_scripts
examples:
  - core.client.null-tint.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/null-tint.js`

```javascript
// Leave a tint layer unchanged.
let t = 0
ClientEvents.tick(event => {
	if (++t === 24) {
		var Block = Java.loadClass('dev.latvian.mods.kubejs.client.BlockTintFunctionWrapper')
		var ItemTint = Java.loadClass(
			'dev.latvian.mods.kubejs.client.ItemTintFunctionWrapper'
		)
		var Maps = Java.loadClass('dev.latvian.mods.kubejs.block.MapColorHelper')
		var state = Item.of('minecraft:stone').item.block.defaultBlockState()
		var stick = Item.of('minecraft:stick')
		var block = new Block((s, l, p, i) => (i === 1 ? Color.of(0xff0000) : null))
		var item = new ItemTint((s, i) => (i === 1 ? Color.of(0x0000ff) : null))
		console.info(
			'CORE1201 default ' +
				[
					// Leave a tint layer unchanged.
					block.getColor(state, null, null, 0),
					// Leave a tint layer unchanged.
					item.getColor(stick, 0),
					block.function() != null,
					item.function() != null
				].join('/') +
				' END'
		)
		console.info(
			'CORE1201 custom ' +
				[
					// Leave a tint layer unchanged.
					block.getColor(state, null, null, 1) & 0xffffff,
					// Leave a tint layer unchanged.
					item.getColor(stick, 1) & 0xffffff
				].join('/') +
				' END'
		)
		var vector = Maps.NAME_MAP.get('grass').rgb()
		console.info(
			'CORE1201 grass ' +
				[vector.x(), vector.y(), vector.z()].map(v => Math.round(v * 255)).join('/') +
				' END'
		)
	}
})
```

## What it does

Returning null from the block and item tint callbacks produced white, the neutral tint. For a different layer, the block callback returned red and the item callback returned blue. Passing a null value to the block or item tint factory returned null. Passing a color produced a tint function with that color.
