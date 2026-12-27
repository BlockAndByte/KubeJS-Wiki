---
title: "Choose the soil a crop needs"
topic_id: core.startup.field-crop
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.field-crop.example1
---

Save this in `kubejs/startup_scripts/field-crop.js`. Restart Minecraft and open a world.

## Syntax

`builder.survive((state, level, pos) => boolean)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `state` | `state` | The crop block state. This example only reads the soil. |
| `level` | `level` | The world containing the crop. |
| `pos` | `pos` | The crop position. Use `pos.below()` to locate its support. |

## Example

```javascript
// Register a crop and its seed item.
StartupEvents.registry('block', event => {
	// Give the crop four stages, from age 0 to age 3.
	event.create('field_crop', 'crop')
		.age(3)
		// Read the crop state, world and position to check the soil below.
		.survive((state, level, pos) => {
			// Look up the block supporting this crop.
			const soil = level.getBlockState(pos.below()).block
			return soil == Block.getBlock('minecraft:farmland')
		})
})
```

### Example with optional settings

Replace `event.create('field_crop', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('field_crop', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The crop has four age values, 0 through 3. The survival check accepts farmland and rejects both stone and dirt. Its seed item is `kubejs:field_crop_seeds`. This example supplies the survival rule and leaves the crop artwork up to the resource pack.

## Related tasks

- [Change seed drops](crop-seed-drops.md)
