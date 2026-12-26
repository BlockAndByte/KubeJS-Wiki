---
title: "Set loot weight and quality"
topic_id: addon.lootjs.set-loot-weight-and-quality
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.set-loot-weight-and-quality.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_set-loot-weight-and-quality.js`. Restart Minecraft.

## Syntax

`reward.withWeight(weight).withQuality(quality)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `weight` | `9` | Relative weight when choosing among entries. |
| `quality` | `4` | Quality used with luck to adjust loot weight. |

`withWeight(weight)` sets the base weight. `withQuality(quality)` supplies the quality value used in luck calculations.

## Example

```javascript
// Set the weight and quality on a loot entry.
ServerEvents.loaded(event => {
	// Prepare one diamond hoe as the potential reward.
	const reward = LootEntry.of('minecraft:diamond_hoe')
	reward.withWeight(9).withQuality(4)
	console.info('Weight and quality: ' + reward.weight + '/' + reward.quality)
})
```

## What it does

The reward stored a weight of nine and quality of four. Its chance of selection also depends on the other entries and the loot context.
