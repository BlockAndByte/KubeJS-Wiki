---
title: "Set inventory attachment dimensions"
topic_id: core.startup.inventory-size-keys
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.inventory-size-keys.example1
---

Save this in `kubejs/startup_scripts/inventory-size-keys.js`. Restart the server.

## Syntax

`info.attach(type, options)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'inventory'` | Selects the type to use. |
| `options` | `{width:3,height:2,inputFilter:'minecraft:stick'}` | Settings for the attached capability. |

`info.attach('inventory', options)` sets dimensions and an input filter in an options object.

## Example

```javascript
// Register a block with an inventory.
StartupEvents.registry('block',event=>{
	// Give the toolbox block a block entity.
	event.create('toolbox').blockEntity(info=>{
		// Attach a three-column, two-row inventory that accepts sticks.
		info.attach('inventory',{width:3,height:2,inputFilter:'minecraft:stick'})
	})
})
```

### Example with optional settings

Replace `event.create('toolbox')` with the following expression. Keep the rest of the chain in place.

`event.create('toolbox').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Set `width` to the number of columns and `height` to the number of rows. Three columns and two rows created six slots. The inputFilter allowed sticks and rejected diamonds.

## Issues

> The inventory attachment description lists `xsize` and `ysize`. Supplying those keys alone failed. Use `width` and `height` instead.
