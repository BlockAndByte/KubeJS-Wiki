---
title: Register a ticking block entity
topic_id: core.startup.register-block-entity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-block-entity.example
section: Startup scripts
related:
  - core.server.world-barrel
  - core.server.world-entity-data
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Register a block entity in a startup script. The block entity runs on the server every 20 ticks.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:ticking_block'` | Registry name for the new entry. |
| `callback` | `info => { … }` | Configures the block entity attached to this block. |

`info.serverTicking()`

`info.tickFrequency(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `20` | Interval between updates, in game ticks. |

Enable `info.serverTicking()`, then set the interval with `info.tickFrequency(ticks)`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register example:ticking_block with the settings below.
	event.create('example:ticking_block').blockEntity(info => {
		info.serverTicking()
		info.tickFrequency(20)
	})
})
```

[Handle its ticks in a server script](../../../server/blocks/block-entity-callbacks/handle-block-entity-tick.md).

### Example with optional settings

Replace `event.create('example:ticking_block')` with the following expression. Keep the rest of the chain in place.

`event.create('example:ticking_block').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Registers `example:ticking_block` with a server-side block entity ticker that runs every 20 ticks.

Use `info.tickOffset(3)` to run the callback when the block entity’s tick counter leaves a remainder of three after division by 20.
