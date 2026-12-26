---
title: "Set fishing rod strength"
topic_id: addon.kubejs-tfc.set-fishing-rod-strength
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.set-fishing-rod-strength.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_set-fishing-rod-strength.js`. Restart Minecraft.

## Syntax

`event.create(id, type).fishingStrength(value).smallBait()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:creek_rod'` | Registry name for the new entry. |
| `type` | `'tfc:fishing_rod'` | Selects the builder type. |
| `value` | `4` | Strength applied during fishing. |

`fishingStrength(value)` sets the rod strength. `smallBait()` selects the small bait option.

## Example

```javascript
// Register a fishing rod for small bait.
StartupEvents.registry('item', event => {
	// Supply a new item ID and the TerraFirmaCraft rod builder.
	event.create('kubejs:creek_rod', 'tfc:fishing_rod')
		.fishingStrength(4)
		.smallBait()
})
```

## What it does

The creek rod reported strength 4. A separate rod with a higher setting reported 8. These checks did not simulate catching a fish.
