---
title: "Build a weighted result"
topic_id: addon.occultism-kubejs.build-a-weighted-result
kind: guide
addon_id: occultism-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.occultism-kubejs.build-a-weighted-result.example1
---

Requires [Occultism KubeJS 1.21.1-neoforge-1.11.0](overview.md).

Save this in `kubejs/server_scripts/occultism-kubejs_build-a-weighted-result.js`. Restart Minecraft.

## Syntax

`WeightedRecipeResult.of(item, count, weight)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `diamond` | Item or stack to use. |
| `count` | `2` | Number of units in the resulting stack or ingredient. |
| `weight` | `7` | Relative weight when choosing among entries. |

`of(item, count, weight)` sets the number of items and the relative weight. The two-argument form changes only the count.

## Example

```javascript
// Create a weighted recipe result.
ServerEvents.loaded(event => {
	// Start with a single diamond.
	const diamond = 'minecraft:diamond'
	// Supply the base item, stack count and relative weight.
	const result = WeightedRecipeResult.of(diamond, 2, 7)
	console.info('Weighted count: ' + result.stack.count)
})
```

## What it does

The result contained two diamonds and had weight seven. Weight is relative to the other choices.

## Issues

Pass the item ID directly to `WeightedRecipeResult.of(id, count, weight)`. Passing the object returned by `ofString()` back into `of()` failed during item conversion in this build.
