---
title: Match a snow layer count
topic_id: addon.kubejs-ex-deorum.exdeorumkjs-snow
kind: guide
addon_id: kubejs-ex-deorum
folders:
  - server_scripts
examples:
  - addon.kubejs-ex-deorum.exdeorumkjs-snow.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use a text value for a numeric property passed to the generic state helper. This example adds a crucible heat source for a snow block with three layers.

> Ex Deorum 4.0 reports a missing `ExDeorumKubeJsPlugin` at startup. The separate ExDeorumKJS 2601.2.0 plugin loaded and the world opened with this example. Check both plugin entries in the log when diagnosing registration problems.

## Syntax

`event.recipes.exdeorum.crucible_heat_source(block, heat).state(property, value).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `ExDeorumKJS.block('minecraft:snow')` | Block to use. |
| `heat` | `5` | Heat value assigned to the block beneath the crucible. |
| `property` | `'layers'` | State property used to distinguish matching blocks. |
| `value` | `'3'` | Block state to use. |
| `id` | `'kubejs:pa_exstate_text'` | Recipe ID used to look up or replace this recipe. |

`state(property, value)` Use the string `'3'` for the snow layer count on the heat source predicate.

## Example

```javascript
// Register a heat source with a block state condition.
ServerEvents.recipes(event => {
	// Match exactly three snow layers.
	// Source, heat value.
	event.recipes.exdeorum.crucible_heat_source(
		ExDeorumKJS.block('minecraft:snow'),
		5
	// Property, value.
	).state('layers', '3').id('kubejs:pa_exstate_text')
})
```

## What it does

The registered predicate matched only the three-layer snow state. All other layer counts failed to match.

## Issues

> Passing the JavaScript number 3 to the generic state helper matched no snow states. The string '3' and an explicit Java integer both worked.
