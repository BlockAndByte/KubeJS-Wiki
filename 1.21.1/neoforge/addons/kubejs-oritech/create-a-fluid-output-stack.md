---
title: "Create a fluid output stack"
topic_id: addon.kubejs-oritech.create-a-fluid-output-stack
kind: guide
addon_id: kubejs-oritech
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.create-a-fluid-output-stack.example1
---

Requires [KubeJS Oritech 1.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-oritech_create-a-fluid-output-stack.js`. Restart Minecraft.

## Syntax

`FluidOutput.of(fluid, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fluid` | `'minecraft:lava'` | Fluid to use. |
| `amount` | `500` | Quantity of fluid in the stack. |

`FluidOutput.of(fluid, amount)` takes a fluid ID and a quantity.

## Example

```javascript
// Check the amount on an output stack.
ServerEvents.loaded(event => {
	// Select lava and request an output amount of 500.
	const lava = FluidOutput.of('minecraft:lava', 500)
	console.info('Lava output: ' + lava.amount)
})
```

## What it does

The output held 500 units of lava. It was created in memory without adding a recipe.
