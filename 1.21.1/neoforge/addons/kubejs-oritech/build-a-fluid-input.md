---
title: "Build a fluid input"
topic_id: addon.kubejs-oritech.build-a-fluid-input
kind: guide
addon_id: kubejs-oritech
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.build-a-fluid-input.example1
---

Requires [KubeJS Oritech 1.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-oritech_build-a-fluid-input.js`. Restart Minecraft.

## Syntax

`FluidInput.of(id, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:water'` | Identifier of the input fluid. |
| `amount` | `250` | Quantity of fluid in the stack. |

`FluidInput.of(id, amount)` builds an input stack. `FluidOutput.of(id, amount)` builds an output stack.

## Example

```javascript
// Inspect the result after the server loads.
ServerEvents.loaded(event => {
	// Specify water as the fluid and 250 as the amount.
	const water = FluidInput.of('minecraft:water', 250)
	console.info('Water amount: ' + water.amount)
})
```

## What it does

The input held 250 units of water. A separate output check returned 500 units of lava. Neither call adds a recipe by itself.
