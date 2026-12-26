---
title: "Configure a pillager outpost finder"
topic_id: addon.kubejs-natures-aura.configure-a-pillager-outpost-finder
kind: guide
addon_id: kubejs-natures-aura
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-natures-aura.configure-a-pillager-outpost-finder.example1
---

Requires [KubeJS Nature’s Aura 1.0.3](overview.md).

Save this in `kubejs/startup_scripts/kubejs-natures-aura_configure-a-pillager-outpost-finder.js`. Restart Minecraft.

## Syntax

`event.create(id, type).setStructure(id).setColor(rgb).setRadius(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:outpost_finder'` | Registry name for the new entry. |
| `type` | `'naturesaura:structure_finder'` | Selects the builder type. |
| `setStructure.id` | `'minecraft:pillager_outpost'` | Identifies the entry. |
| `rgb` | `0x33CC66` | Combined red, green and blue colour value. |
| `value` | `24` | Radius of the affected area. |

Requires **Nature’s Aura 41.3**. `setStructure(id)` selects a structure, `setColor(rgb)` sets its color and `setRadius(value)` supplies the search radius.

## Example

```javascript
// Register a finder for pillager outposts.
StartupEvents.registry('item', event => {
	// Supply the new item ID and the structure finder builder.
	event.create('kubejs:outpost_finder', 'naturesaura:structure_finder')
		.setStructure('minecraft:pillager_outpost')
		.setColor(0x33CC66)
		.setRadius(24)
})
```

## What it does

All three settings were accepted and the resulting item registered as a structure finder. The search distance and in-game color are unverified.

## Issues

> On Nature’s Aura 41.10, startup failed because the finder constructor no longer accepts the radius.
