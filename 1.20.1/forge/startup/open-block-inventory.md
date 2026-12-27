---
title: "Open a block inventory on right-click"
topic_id: core.startup.open-block-inventory
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.open-block-inventory.example1
---

Save this in `kubejs/startup_scripts/open-block-inventory.js`. Restart the server.

## Syntax

`info.rightClickOpensInventory()`

Links the interaction to the attached inventory. The example creates nine columns and one row.

## Example

```javascript
// Register a custom block at startup.
StartupEvents.registry('block',event=>{
	// Name the block Tool Box and use oak planks on its faces.
	event.create('tool_box').displayName('Tool Box').textureAll('minecraft:block/oak_planks').blockEntity(info=>{
		// Create an inventory nine slots wide and one row high.
		info.inventory(9,1)
		// Open this inventory when the player uses the block.
		info.rightClickOpensInventory()
	})
})
```

### Example with optional settings

Replace `event.create('tool_box')` with the following expression. Keep the rest of the chain in place.

`event.create('tool_box').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Right-clicking Tool Box opens a single row of nine slots above the player inventory. A diamond hoe placed in the first slot on the server appeared in that slot on the client.
