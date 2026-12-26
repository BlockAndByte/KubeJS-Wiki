---
title: "Weight two placed tree features"
topic_id: addon.worldjs.weight-two-placed-tree-features
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.weight-two-placed-tree-features.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_weight-two-placed-tree-features.js`. Restart Minecraft.

## Syntax

`event.create(id, type).features(entries)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:wood_choice'` | Registry name for the new entry. |
| `type` | `'worldjs:weighted_random_selector'` | Selects the builder type. |
| `entries` | `[{ weight: 3, value: 'minecraft:oak_checked' }, { weight: 1, value: 'minecraft:birch_checked' }]` | Features to include at the selected generation step. |

`features(entries)` takes a list of choices. Each `weight` is a relative share and each `value` is a placed feature ID.

## Example

```javascript
// Choose between two existing placed tree features.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Name the feature and choose the WorldJS weighted selector.
	event.create('kubejs:wood_choice', 'worldjs:weighted_random_selector')
		.features([
			// Give the oak feature three shares.
			{ weight: 3, value: 'minecraft:oak_checked' },
			// Give the birch feature one share.
			{ weight: 1, value: 'minecraft:birch_checked' }
		])
})
```

## What it does

The selector contained oak with weight three and birch with weight one. These are selection weights. Successful tree placement also depends on the site.
