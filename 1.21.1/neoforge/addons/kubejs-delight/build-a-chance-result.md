---
title: "Build a chance result"
topic_id: addon.kubejs-delight.build-a-chance-result
kind: guide
addon_id: kubejs-delight
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-delight.build-a-chance-result.example1
---

Requires [KubeJS Delight 1.21.1-1.1.6](overview.md).

Save this in `kubejs/server_scripts/kubejs-delight_build-a-chance-result.js`. Restart Minecraft.

## Syntax

`ChanceResult.of(stack, chance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:melon_slice')` | Item stack to use. |
| `chance` | `0.5` | Chance of producing this result, expressed as a fraction. |

`ChanceResult.of(stack, chance)` accepts a fractional chance. `ChanceResult.of(stack)` uses the default chance for a single stack.

## Example

```javascript
// Inspect the result after the server loads.
ServerEvents.loaded(event => {
	// Give a melon slice a one-in-two chance as a result.
	const result = ChanceResult.of(Item.of('minecraft:melon_slice'), 0.5)
	console.info('Slice chance: ' + result.chance())
})
```

## What it does

The explicit chance was 0.5. The single-stack form returned 1. No recipe changes are made.
