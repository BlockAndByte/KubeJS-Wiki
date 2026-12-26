---
title: "Give groundcover a collision shape"
topic_id: addon.kubejs-tfc.give-groundcover-a-collision-shape
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.give-groundcover-a-collision-shape.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_give-groundcover-a-collision-shape.js`. Restart Minecraft.

## Syntax

`chip.collision()`

`chip.withPreexistingItem(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:raw_iron'` | Item or stack to use. |

`collision()` enables collision. `withPreexistingItem(item)` supplies an existing item and skips creating a new block item.

## Example

```javascript
// Make a piece of ore without registering a separate block item.
StartupEvents.registry('block', event => {
	// Supply the block ID and the TFC groundcover builder.
	const chip = event.create('kubejs:iron_chip', 'tfc:groundcover')
	chip.ore()
	chip.withPreexistingItem('minecraft:raw_iron')
	chip.collision()
	chip.hardness(2)
})
```

## What it does

The block’s `asItem()` returned air. The iron chip had a collision shape and a destroy speed of 2. A twig created without collision had an empty collision shape.
