---
title: "Give each block face its own inventory"
topic_id: core.startup.sided-inventories
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.sided-inventories.example1
---

Save this in `kubejs/startup_scripts/sided-inventories.js`. Restart Minecraft and open a world.

## Syntax

`entity.inventory(name, sides, width, height)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'supplies'` | A name for this inventory on the block entity. |
| `sides` | `['up']` | Faces where the capability is available. |
| `width` | `3` | Horizontal size of the area. |
| `height` | `2` | Vertical size of the area. |

`entity.inventory(name, faces, columns, rows, filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'handles'` | A name for this inventory on the block entity. |
| `faces` | `['down']` | Allow access through the bottom of the block. |
| `columns` | `2` | Two slots across. |
| `rows` | `1` | One row of slots. |
| `filter` | `'minecraft:stick'` | Accept sticks. The top inventory omits this argument. |

## Example

```javascript
// Register a block with separate inventories on two faces.
StartupEvents.registry('block', event => {
	// Give the sorting box a block entity to store its items.
	event.create('sorting_box').blockEntity(entity => {
		// Name the top inventory, select its face and give it three columns and two rows.
		entity.inventory('supplies', ['up'], 3, 2)
		// Name the lower inventory, select its face and give it two columns, one row and a stick filter.
		entity.inventory('handles', ['down'], 2, 1, 'minecraft:stick')
	})
})
```

### Example with optional settings

Replace `event.create('sorting_box')` with the following expression. Keep the rest of the chain in place.

`event.create('sorting_box').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The sorting box exposes six slots from above and two from below. A stick inserted through the bottom stayed in the lower inventory. The top inventory stayed empty, and the bottom rejected a diamond.
