---
title: "Choose between two tree placements"
topic_id: addon.worldjs.choose-between-two-tree-placements
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.choose-between-two-tree-placements.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_choose-between-two-tree-placements.js`. Restart Minecraft.

## Syntax

`event.create(id, type).featureTrue(id).featureFalse(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:sample_random_boolean_selector'` | Registry name for the new entry. |
| `type` | `'random_boolean_selector'` | Selects the builder type. |
| `featureTrue.id` | `'minecraft:oak_checked'` | Identifies the entry. |
| `featureFalse.id` | `'minecraft:birch_checked'` | Identifies the entry. |

`featureTrue(id)` and `featureFalse(id)` reference the placed features for the two possible outcomes.

## Example

```javascript
// Choose between two vanilla tree placements.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Use a new feature ID and the boolean selector builder.
	event.create('kubejs:sample_random_boolean_selector', 'random_boolean_selector')
		.featureTrue('minecraft:oak_checked')
		.featureFalse('minecraft:birch_checked')
})
```

## What it does

The true branch referenced the checked oak placement and the false branch referenced the checked birch placement. The check reads back the registered configuration. Placing it in a biome is a separate step.
