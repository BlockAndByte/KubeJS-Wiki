---
title: "Set a crop shape for each age"
topic_id: core.startup.crop-shape
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.crop-shape.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/crop-shape.js`

## Syntax

`event.create(id, type).age(maximum, callback).crop(itemId, count).dropSeed(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'stalk'` | Registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `maximum` | `3` | Upper bound of the range. |
| `callback` | `shapes => { … }` | Defines the shape of the crop at each growth stage. |
| `itemId` | `'minecraft:carrot'` | Item harvested from this crop. |
| `count` | `1` | Quantity of the crop produced. |
| `enabled` | `false` | Controls whether the crop drops seeds. |

`.age(maximum, callback)` includes age zero. Supply the age first, then the two corners of its shape.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	event
		// The first argument names the entry. The second selects its builder.
		.create('stalk', 'crop')
		// Set a crop shape for each age.
		.age(3, shapes => {
			// Set a crop shape for each age.
			shapes.shape(0, 0, 0, 0, 16, 2, 16)
			// Set a crop shape for each age.
			shapes.shape(1, 0, 0, 0, 16, 4, 16)
			// Set a crop shape for each age.
			shapes.shape(2, 0, 0, 0, 16, 8, 16)
			// Set a crop shape for each age.
			shapes.shape(3, 0, 0, 0, 16, 14, 16)
			if (shapes.getShapes().size() !== 4) throw Error('Missing crop shapes')
		})
		// Set a crop shape for each age.
		.crop('minecraft:carrot', 1)
		.dropSeed(false)
})
```

## What it does

A maximum age of three produced four states. The measured shapes grew from 2 to 4, 8 and 14 sixteenths of a block. This test measured shape height only.
