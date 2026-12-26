---
title: "Set a block entity tick interval"
topic_id: core.startup.block-entity-frequency
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-entity-frequency.example1
---

Save this in `kubejs/startup_scripts/block-entity-frequency.js`. Restart Minecraft and open a world.

## Syntax

`entity.tickFrequency(interval)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `interval` | `5` | Time between calls. |

`entity.tickOffset(tickOffset)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tickOffset` | `2` | Initial offset within the block entity update interval. |

`interval` is the number of ticks between callbacks. `tickOffset(2)` sets the first callback at tick two.

## Example

```javascript
// Register a block with a ticking block entity.
StartupEvents.registry('block', event => {
	// Run the server callback every five ticks, starting at tick two.
	event.create('timer_block').blockEntity(entity => {
		entity.serverTicking()
		entity.tickFrequency(5)
		entity.tickOffset(2)
	})
})
```

## What it does

The timer block enables server ticks. A separate `BlockEvents.blockEntityTick` listener observed ticks 2, 7 and 12 for cycles 0, 1 and 2.
