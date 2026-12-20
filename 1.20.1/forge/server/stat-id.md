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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/stat-id.js`

```javascript
// Look up the jump statistic.
ServerEvents.loaded(event => {
	const block = Utils.parseBlockState('minecraft:oak_log[axis=x]')
	// Pass the item and count or data.
	const stack = Item.of('minecraft:apple', 3)
	const independent = stack.copy()
	const copy = Utils.copy(stack)
	copy.count = 1
	var rejected = false
	try {
		Utils.getStat('minecraft:jump')
	} catch (e) {
		rejected = true
	}
	const sound = Utils.getSound('minecraft:block.note_block.harp')
	const p = Utils.particleOptions('minecraft:flame')
	const stat = Utils.getStat(Java.loadClass('net.minecraft.stats.Stats').JUMP)
	let calls = 0
	const once = Utils.lazy(() => ++calls)
	// Look up the jump statistic.
	const ttl = Utils.expiringLazy(() => ++calls, 60000)
	console.info(
		'CORE1201 lazy ' +
			[
				calls,
				Number(once.get()),
				Number(once.get()),
				Number(ttl.get()),
				Number(ttl.get()),
				calls
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 lookup ' +
			[sound.location, stat.value, p.writeToString(), rejected].join('/') +
			' END'
	)
	console.info(
		'CORE1201 blocks ' +
			[String(block).includes('axis=x'), Utils.parseBlockState(null).isAir()].join(
				'/'
			) +
			' END'
	)
	console.info(
		'CORE1201 copy ' +
			[stack.count === 1, independent.count, copy.count].join('/') +
			' END'
	)
	console.info(
		'CORE1201 server ' +
			[
				Utils.getServer() === event.server,
				Utils.getRandom() === Utils.getRandom(),
				// Look up the jump statistic.
				Utils.randomOf(Utils.getRandom(), Utils.emptyList()) == null
			].join('/') +
			' END'
	)
})
```

## What it does

Use `Utils.getStat(Java.loadClass('net.minecraft.stats.Stats').JUMP)` to get the registered jump statistic. Its value was `minecraft:jump`. `PlayerStatsJS.statOf` accepted the registered `Stats.JUMP` constant and the resulting statistic object.

## Issues

Passing the string `'minecraft:jump'` directly to `Utils.getStat` threw an exception in this Forge build. The same string and a freshly created `Utils.id('minecraft:jump')` each raised a NullPointerException in `PlayerStatsJS.statOf`. Use the registered constant.
