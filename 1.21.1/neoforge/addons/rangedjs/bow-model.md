---
title: "Generate bow pulling models"
topic_id: addon.rangedjs.bow-model
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.rangedjs.bow-model.example1
---

Tested with [RangedJS 1.3.2+1.21.1](overview.md).

Save this in `kubejs/client_scripts/rangedjs_bow-model.js`. Restart Minecraft.

## Syntax

`event.easyBowModel(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:field_bow'` | Identifies the entry. |

`easyBowModel(id)` generates model data for a bow ID. Provide the matching item, base texture and pulling textures separately. This example only generates assets.

## Example

```javascript
// Generate client assets after mod resources using this callback.
ClientEvents.generateAssets('after_mods', event => {
	// Build the item model for the field bow.
	event.easyBowModel('kubejs:field_bow')
})
```

## What it does

RangedJS 1.3.2 and KubeJS build 381 registered both a bow and a crossbow in the same test. The earlier startup failure below concerns RangedJS 1.3.1.

The generated field bow model had three pulling overrides. The last referenced the third pulling model, ending in `bow_pulling_2`.

## Issues

> Registering a new bow with the `bow` item builder stopped Minecraft during startup on RangedJS 1.3.1 with KubeJS 2101.7.2-build.381. Both a bare bow and a bow with custom durability failed because `ProjectileWeaponItemBuilder` expected a missing `UseAnim anim` field. The client model helper worked independently.
