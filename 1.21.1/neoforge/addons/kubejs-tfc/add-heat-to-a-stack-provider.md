---
title: "Add heat to a stack provider"
topic_id: addon.kubejs-tfc.add-heat-to-a-stack-provider
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.add-heat-to-a-stack-provider.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_add-heat-to-a-stack-provider.js`. Restart Minecraft.

## Syntax

`TFC.isp.of(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:iron_ingot')` | Item stack to use. |

`output.addHeat(temperature)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `temperature` | `400` | Temperature assigned by the heat definition. |

`TFC.isp.of(stack)` starts an output provider. `addHeat(temperature)` attaches a heat modifier.

## Example

```javascript
// Inspect a provider for a heated output.
ServerEvents.loaded(event => {
	// Create the output stack provider.
	const output = TFC.isp.of(Item.of('minecraft:iron_ingot'))
	// Add one heat modifier to the provider.
	const heated = output.addHeat(400)
	console.info('Output modifiers: ' + heated.modifiers().size())
})
```

## What it does

The provider held one modifier. This example inspects the provider before a recipe uses it.
