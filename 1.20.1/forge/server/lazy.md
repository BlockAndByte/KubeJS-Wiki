---
title: "Cache a calculated value"
topic_id: core.server.lazy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.lazy.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/lazy.js`

## Syntax

`Utils.lazy(supplier)` wraps a function. Reuse the returned object to access its cached result.

## Example

```javascript
// Cache a calculated value.
ServerEvents.loaded(event => {
	// Parse a horizontal log.
	const block = Utils.parseBlockState('minecraft:oak_log[axis=x]')
	// Build a stack from the item and the requested count.
	const stack = Item.of('minecraft:apple', 3)
	// Copy the apple stack.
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
	// Cache one counter increment.
	const once = Utils.lazy(() => ++calls)
	// Cache a calculated value.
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
				// Cache a calculated value.
				Utils.randomOf(Utils.getRandom(), Utils.emptyList()) == null
			].join('/')
	)
})
```

## What it does

Read a supplier with `Utils.lazy(supplier).get()`. Save the lazy object and call its `get()` method again to reuse the result. Both the normal and expiring versions called their suppliers only once across two immediate reads. Expiration itself was not measured.
