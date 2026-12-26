---
title: Set machine addon tiers
topic_id: addon.kubejs-industrial-foregoing-neoforge.industrialforegoing-tiers
kind: guide
addon_id: kubejs-industrial-foregoing-neoforge
folders:
  - startup_scripts
examples:
  - addon.kubejs-industrial-foregoing-neoforge.industrialforegoing-tiers.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Use the tier helpers to configure an Industrial Foregoing addon item. Restart Minecraft after saving.

## Syntax

`event.create(id, type).speedTier(speedTier).efficiencyTier(efficiencyTier).processingTier(processingTier).rangeTier(rangeTier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:combined_addon'` | The registry name for the new entry. |
| `type` | `'industrialforegoing:addon'` | Selects the builder type. |
| `speedTier` | `2` | Tier controlling machine speed. |
| `efficiencyTier` | `2` | Tier controlling machine efficiency. |
| `processingTier` | `3` | Tier controlling processing capacity. |
| `rangeTier` | `5` | Tier controlling operating range. |

## Example

```javascript
// Register a machine addon with four settings.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Set each tier independently.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:combined_addon', 'industrialforegoing:addon')
		.speedTier(2)
		.efficiencyTier(2)
		.processingTier(3)
		.rangeTier(5)
})
```

## What it does

The item stores speed 3, efficiency 0.8, processing 4 and range 5. To measure each effect separately, we also installed individual upgrades in a latex processing unit. One cycle took 100 progress updates without upgrades, 51 with speed tier 1 and 70 with efficiency tier 3. Processing tier 1 doubled the output from one dry rubber to two and doubled both fluid costs. Installing all three of those upgrades together produced two dry rubber in 36 updates. On a plant sower, range tier 2 expanded the working area from 1 by 1 to 7 by 7.
