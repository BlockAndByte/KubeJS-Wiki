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

`kubejs/server_scripts/block-id-match.js`

## Syntax

`b.specialEquals(value, flag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `id` | Other value to compare with the current object. |
| `flag` | `false` | Comparison option supplied to the equality check. See the tested matches below. |

`b.specialEquals(value, flag)` compares the block with another value. The example also tries direct equality with an ID string.

## Example

```javascript
// Compare a block with an identifier.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Compare a block with an identifier.
	const b = l.getBlock(0, 95, 0)
	b.set('minecraft:glowstone')
	// Compare a block with an identifier.
	const other = l.getBlock(1, 95, 0)
	other.set('minecraft:stone')
	// Build the glowstone identifier.
	const id = Utils.id('minecraft:glowstone')
	console.info(
		'eq ' +
			[
				// Compare a block with an identifier.
				b.specialEquals(id, false),
				// Compare a block with an identifier.
				b.specialEquals('minecraft:glowstone', true),
				// Compare a block with an identifier.
				b.specialEquals(other, true),
				b == 'minecraft:glowstone'
			].join('/')
	)
	console.info(
		// Compare a block with an identifier.
		'light ' + [b.getLight(), l.getBlock(0, 95, 0).getLight()].join('/')
	)
})
```

## What it does

The expression `block == 'minecraft:glowstone'` matched glowstone. Its `specialEquals()` method accepted both the string and the resource identifier and rejected a neighboring stone block. The static `BlockContainerJS.checkSpecialEquality` helper matched glowstone by string ID and by resource identifier. It rejected stone with either flag setting. `block.toString()` returned `minecraft:stone` for stone and `minecraft:oak_log[axis=x]` for an oak log facing along X. Use `block.id` to compare just the identifier.
