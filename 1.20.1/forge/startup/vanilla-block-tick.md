---
title: "Give an existing block a random tick"
topic_id: core.startup.vanilla-block-tick
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.vanilla-block-tick.example1
---

Save this in `kubejs/startup_scripts/vanilla-block-tick.js`. Restart the server.

## Syntax

`block.setIsRandomlyTicking(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `true` | Controls whether the block receives random ticks. |

`block.setIsRandomlyTicking(true)` enables random ticks. The callback replaces affected granite with diorite.

## Example

```javascript
// Handle changes to existing blocks.
BlockEvents.modification(event => {
	// Select granite and supply its modification callback.
	event.modify('minecraft:granite',block => {
		block.soundType='wood'
		block.setIsRandomlyTicking(true)
		block.randomTickCallback=ctx=>ctx.block.set('minecraft:diorite')
	})
})
```

To combine settings for `minecraft:granite`, add these lines at the start of the `block => { … }` callback.

- `block.destroySpeed = 4`
- `block.explosionResistance = 18`

## What it does

Granite reported wood sounds and random ticking. Invoking the tick changed the block to diorite.
