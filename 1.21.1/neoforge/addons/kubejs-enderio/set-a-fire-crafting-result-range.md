---
title: "Set a fire crafting result range"
topic_id: addon.kubejs-enderio.set-a-fire-crafting-result-range
kind: guide
addon_id: kubejs-enderio
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.set-a-fire-crafting-result-range.example1
---

Requires [KubeJS Ender IO 1.21.1-0.14.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/kubejs-enderio_set-a-fire-crafting-result-range.js`. Restart Minecraft.

## Syntax

`FireCraftingResult.of(item, minimum, maximum, chance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `Item.of('minecraft:flint')` | Item or stack to use. |
| `minimum` | `2` | Lower bound of the range. |
| `maximum` | `4` | Upper bound of the range. |
| `chance` | `0.5` | Chance of producing this result, expressed as a fraction. |

`FireCraftingResult.of(stack)` uses the stack count. A second argument sets a fixed count. Supply minimum and maximum counts for a range, followed by an optional chance.

## Example

```javascript
// Inspect the result after the server loads.
ServerEvents.loaded(event => {
	// Use flint, a minimum of two, a maximum of four and a one-in-two chance.
	const result = FireCraftingResult.of(Item.of('minecraft:flint'), 2, 4, 0.5)
	console.info('Flint range: ' + result.minCount() + '-' + result.maxCount())
})
```

## What it does

The result stored a minimum of 2, maximum of 4 and chance of 0.5. Without the final argument, the chance was 1. This example only constructs the result.
