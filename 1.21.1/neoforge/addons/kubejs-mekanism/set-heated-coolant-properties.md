---
title: "Set heated coolant properties"
topic_id: addon.kubejs-mekanism.set-heated-coolant-properties
kind: guide
addon_id: kubejs-mekanism
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-mekanism.set-heated-coolant-properties.example1
---

Requires [KubeJS Mekanism 2101.1.7-build.18](overview.md).

Save this in `kubejs/startup_scripts/kubejs-mekanism_set-heated-coolant-properties.js`. Restart Minecraft.

## Syntax

`event.create(id).heatedCoolant(cooled, enthalpy, conductivity, temperature)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:warm_sample'` | Registry name for the new entry. |
| `cooled` | `'mekanism:sodium'` | Chemical produced when this coolant cools. |
| `enthalpy` | `10` | Heat exchanged during the coolant transition. |
| `conductivity` | `0.5` | Controls how readily the coolant transfers heat. |
| `temperature` | `750` | Optional temperature of the heated coolant. Defaults to 100,000. |

`heatedCoolant(cooled, enthalpy, conductivity, temperature)` defines the cooled variant and heat transfer properties. Omitting the temperature sets it to 100,000.

## Example

```javascript
// Register a heated chemical for Mekanism.
StartupEvents.registry('mekanism:chemical', event => {
	// Supply the cooled chemical, thermal enthalpy, conductivity and temperature.
	event.create('kubejs:warm_sample').heatedCoolant('mekanism:sodium', 10, 0.5, 750)
})
```

## What it does

The registered chemical referenced sodium and stored an enthalpy of 10, conductivity of 0.5 and temperature of 750. This checks registration only.
