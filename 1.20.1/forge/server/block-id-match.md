---
title: "Compare a block with an identifier"
topic_id: core.server.block-id-match
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-id-match.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/block-id-match.js`

```javascript
// Compare a block with an identifier.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Compare a block with an identifier.
	const b = l.getBlock(0, 95, 0)
	b.set('minecraft:glowstone')
	// Compare a block with an identifier.
	const other = l.getBlock(1, 95, 0)
	other.set('minecraft:stone')
	const id = Utils.id('minecraft:glowstone')
	console.info(
		'CORE1201 eq ' +
			[
				// Compare a block with an identifier.
				b.specialEquals(id, false),
				// Compare a block with an identifier.
				b.specialEquals('minecraft:glowstone', true),
				// Compare a block with an identifier.
				b.specialEquals(other, true),
				b == 'minecraft:glowstone'
			].join('/') +
			' END'
	)
	console.info(
		// Compare a block with an identifier.
		'CORE1201 light ' + [b.getLight(), l.getBlock(0, 95, 0).getLight()].join('/') + ' END'
	)
})
```

## What it does

The expression `block == 'minecraft:glowstone'` matched glowstone. Its `specialEquals()` method accepted both the string and the resource identifier and rejected a neighboring stone block. The static `BlockContainerJS.checkSpecialEquality` helper matched glowstone by string ID and by resource identifier. It rejected stone with either flag setting. `block.toString()` returned `minecraft:stone` for stone and `minecraft:oak_log[axis=x]` for an oak log facing along X. Use `block.id` to compare just the identifier.
