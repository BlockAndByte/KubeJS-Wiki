---
title: "Create a chemical stack"
topic_id: addon.kubejs-mekanism.create-a-chemical-stack
kind: guide
addon_id: kubejs-mekanism
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-mekanism.create-a-chemical-stack.example1
---

Requires [KubeJS Mekanism 2101.1.7-build.18](overview.md).

Save this in `kubejs/server_scripts/kubejs-mekanism_create-a-chemical-stack.js`. Restart Minecraft.

## Syntax

`MekanismChemical.of(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'mekanism:hydrogen'` | Identifier of the chemical. |

`MekanismChemical.stack(holder, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `holder` | `hydrogen` | Holder from which to create the stack. |
| `amount` | `250` | Quantity to apply. |

`of(id)` resolves a chemical holder. `stack(holder, amount)` builds a chemical stack. `ingredientStack(ingredient, amount)` sets an amount for matching.

## Example

```javascript
// Read a chemical stack when the server loads.
ServerEvents.loaded(event => {
	// Look up hydrogen in the chemical registry.
	const hydrogen = MekanismChemical.of('mekanism:hydrogen')
	// Use the hydrogen holder and an amount of 250.
	const gas = MekanismChemical.stack(hydrogen, 250)
	console.info('Hydrogen amount: ' + gas.amount)
})
```

## What it does

The stack contained 250 units of hydrogen. A 250-unit hydrogen ingredient accepted it and rejected 249 units.

On this build, `ingredientIntersection([hydrogen, oxygen])` accepted either chemical and rejected chlorine. The helper constructs a compound ingredient. Do not rely on its name to require both matches.
