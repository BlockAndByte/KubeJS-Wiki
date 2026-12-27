---
title: "Set movement factors on a block"
topic_id: core.startup.block-movement
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-movement.example1
---

Save this in `kubejs/startup_scripts/block-movement.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`event.create(id).unbreakable().requiresTool(enabled).slipperiness(value).speedFactor(speedFactor).jumpFactor(jumpFactor)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'ledge'` | Registry name for the new entry. |
| `enabled` | `false` | Controls whether collecting drops requires the correct tool. |
| `value` | `0.75` | Controls how easily entities slide across the block. |
| `speedFactor` | `0.5` | Movement speed multiplier while on the block. |
| `jumpFactor` | `1.25` | Multiplier applied to jump height. |

`.slipperiness(value)` controls friction. Movement speed and jump factors are independent.

## Example

```javascript
// Select the block registry and provide the callback.
StartupEvents.registry('block', event => {
	// Register the ledge as unbreakable.
	event.create('ledge').unbreakable().requiresTool(false)
		.slipperiness(0.75).speedFactor(0.5).jumpFactor(1.25)
})
```

### Example with optional settings

Replace `event.create('ledge')` with the following expression. Keep the rest of the chain in place.

`event.create('ledge').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The ledge reported friction 0.75, speed factor 0.5 and jump factor 1.25.
