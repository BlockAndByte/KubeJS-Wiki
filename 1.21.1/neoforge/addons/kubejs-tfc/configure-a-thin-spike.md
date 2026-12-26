---
title: "Configure a thin spike"
topic_id: addon.kubejs-tfc.configure-a-thin-spike
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.configure-a-thin-spike.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_configure-a-thin-spike.js`. Restart Minecraft.

## Syntax

`spike.dripParticle(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:dripping_water'` | Identifies the entry. |

`spike.tipModel(model)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `model` | `'minecraft:block/pointed_dripstone_down_tip'` | Model resource to use. |

`dripParticle(id)` selects a particle by ID. `tipModel(model)` selects the block model for the tip.

## Example

```javascript
// Configure the particle and tip model of a thin spike.
StartupEvents.registry('block', event => {
	// Supply a new block ID and the TFC thin spike builder.
	const spike = event.create('kubejs:mist_spike', 'tfc:thin_spike')
	spike.dripChance(0.25)
	spike.dripTemperature(5)
	spike.dripParticle('minecraft:dripping_water')
	spike.tipModel('minecraft:block/pointed_dripstone_down_tip')
})
```

## What it does

Both the ID form and a particle supplier registered thin spikes. Only registration was checked. Particle timing and the appearance of the tip were not measured.
