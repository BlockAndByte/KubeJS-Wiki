---
title: "Open a block inventory on right-click"
topic_id: core.startup.inventory-block
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.inventory-block.example1
---

Save this in `kubejs/startup_scripts/inventory-block.js`. Restart Minecraft and open a world.

## Syntax

`entity.rightClickOpensInventory(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'supplies'` | Identifies the entry. |

The ID must match the inventory created on the block entity. `supplies` has nine columns and one row. The direction list allows access from above.

## Example

```javascript
// Register a block that opens a small inventory.
StartupEvents.registry('block', event => {
	// Give the block one row of storage.
	event.create('supply_box').blockEntity(entity => {
		// Name the inventory, allow top access and set nine columns by one row.
		entity.inventory('supplies', ['up'], 9, 1)
		entity.rightClickOpensInventory('supplies')
	})
})
```

### Example with optional settings

Replace `event.create('supply_box')` with the following expression. Keep the rest of the chain in place.

`event.create('supply_box').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Right-clicking the supply box opens a menu with nine storage slots plus 36 player inventory slots.
