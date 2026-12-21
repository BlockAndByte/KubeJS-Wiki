---
title: "Make an independent item stack"
topic_id: core.server.copy-stack
kind: guide
folders:
  - server_scripts
examples:
  - core.server.copy-stack.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/copy-stack.js`

## Syntax

`stack.copy()` creates an independent stack. Compare its count with the original after the change.

## Example

```javascript
// Make an independent item stack.
ServerEvents.loaded(event => {
	// Parse the log with its axis along X.
	const block = Utils.parseBlockState('minecraft:oak_log[axis=x]')
	// Build a stack from the item and the requested count.
	const stack = Item.of('minecraft:apple', 3)
	// Copy the apples independently.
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
	// Look up the jump statistic.
	const stat = Utils.getStat(Java.loadClass('net.minecraft.stats.Stats').JUMP)
	let calls = 0
	// Count lazy evaluations.
	const once = Utils.lazy(() => ++calls)
	// Make an independent item stack.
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
				// Make an independent item stack.
				Utils.randomOf(Utils.getRandom(), Utils.emptyList()) == null
			].join('/')
	)
})
```

## What it does

Use `stack.copy()` to keep an independent count. A copy of three apples kept all three when the original changed to one.

## Issues

> `Utils.copy(stack)` returned a shared stack in this test. Changing the count through that reference also changed the original.
