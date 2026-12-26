---
title: "Build a SAG Mill output from a tag"
topic_id: addon.kubejs-enderio.build-a-sag-mill-output-from-a-tag
kind: guide
addon_id: kubejs-enderio
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.build-a-sag-mill-output-from-a-tag.example1
---

Requires [KubeJS Ender IO 1.21.1-0.14.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/kubejs-enderio_build-a-sag-mill-output-from-a-tag.js`. Restart Minecraft.

## Syntax

`SagMillOutput.ofTag(tag, count, chance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'minecraft:logs'` | Identifies the tag. |
| `count` | `2` | Number of items selected from the tag. |
| `chance` | `0.5` | Chance of producing this result, expressed as a fraction. |

`ofTag(tag, count)` uses a chance of 1. Pass a third argument to set the chance.

## Example

```javascript
// Inspect a tag-based SAG Mill output.
ServerEvents.loaded(event => {
	// Use the logs tag, a count of two and a 50% output chance.
	const result = SagMillOutput.ofTag('minecraft:logs', 2, 0.5)
	console.info('Log count: ' + result.itemStack.count)
})
```

## What it does

The output resolved to two items from the logs tag with a chance of 0.5. The example constructs an output without registering a recipe.
