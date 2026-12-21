---
title: "Look up the jump statistic"
topic_id: core.server.stat-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stat-id.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/stat-id.js`

## Syntax

`Utils.getStat(stat)` resolves the vanilla statistic constant. The example also checks a rejected string lookup.

## Example

```javascript
// Look up the jump statistic.
ServerEvents.loaded(event => {
	// Parse the horizontal log state.
	const block = Utils.parseBlockState('minecraft:oak_log[axis=x]')
	// Build a stack from the item and the requested count.
	const stack = Item.of('minecraft:apple', 3)
	// Copy the apples.
	const independent = stack.copy()
	// Compare the utility copy.
	const copy = Utils.copy(stack)
	copy.count = 1
	var rejected = false
	try {
		Utils.getStat('minecraft:jump')
	} catch (e) {
		rejected = true
	}
	// Resolve the harp sound.
	const sound = Utils.getSound('minecraft:block.note_block.harp')
	// Prepare the flame particle.
	const p = Utils.particleOptions('minecraft:flame')
	// Resolve the jump statistic.
	const stat = Utils.getStat(Java.loadClass('net.minecraft.stats.Stats').JUMP)
	let calls = 0
	// Count lazy evaluations.
	const once = Utils.lazy(() => ++calls)
	// Look up the jump statistic.
	const ttl = Utils.expiringLazy(() => ++calls, 60000)
	console.info(
		'lazy ' +
			[
				calls,
				Number(once.get()),
				Number(once.get()),
				Number(ttl.get()),
				Number(ttl.get()),
				calls
			].join('/')
	)
	console.info(
		'lookup ' +
			[sound.location, stat.value, p.writeToString(), rejected].join('/')
	)
	console.info(
		'blocks ' +
			[String(block).includes('axis=x'), Utils.parseBlockState(null).isAir()].join(
				'/'
			)
	)
	console.info(
		'copy ' +
			[stack.count === 1, independent.count, copy.count].join('/')
	)
	console.info(
		'server ' +
			[
				Utils.getServer() === event.server,
				Utils.getRandom() === Utils.getRandom(),
				// Look up the jump statistic.
				Utils.randomOf(Utils.getRandom(), Utils.emptyList()) == null
			].join('/')
	)
})
```

## What it does

Use `Utils.getStat(Java.loadClass('net.minecraft.stats.Stats').JUMP)` to get the registered jump statistic. Its value was `minecraft:jump`. `PlayerStatsJS.statOf` accepted the registered `Stats.JUMP` constant and the resulting statistic object.

## Issues

> Passing the string `'minecraft:jump'` directly to `Utils.getStat` threw an exception in this Forge build. The same string and a freshly created `Utils.id('minecraft:jump')` each raised a NullPointerException in `PlayerStatsJS.statOf`. Use the registered constant.
