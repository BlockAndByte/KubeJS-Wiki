---
title: "Set a processing output chance"
topic_id: addon.kubejs-create.set-a-processing-output-chance
kind: guide
addon_id: kubejs-create
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-create.set-a-processing-output-chance.example1
---

Requires [KubeJS Create 2101.3.1-build.18](overview.md).

Save this in `kubejs/server_scripts/kubejs-create_set-a-processing-output-chance.js`. Restart Minecraft.

## Syntax

`CreateProcessingOutput.of(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('create:iron_sheet')` | Item stack to use. |

`CreateProcessingOutput.of(stack)` uses a chance of 1. Pass a second argument to specify the chance as a fraction.

## Example

```javascript
// Inspect the result after the server loads.
ServerEvents.loaded(event => {
	// Wrap an iron sheet as a guaranteed processing result.
	const output = CreateProcessingOutput.of(Item.of('create:iron_sheet'))
	console.info('Sheet chance: ' + output.chance)
})
```

## What it does

The iron sheet kept its item ID. Omitting the chance returned 1 and passing 0.5 returned 0.5. This builds an output without registering a recipe.
