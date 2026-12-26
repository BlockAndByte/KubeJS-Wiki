---
title: Change the entity data in a ritual
topic_id: addon.occultism-kubejs.occultism-ritual-data
kind: guide
addon_id: occultism-kubejs
folders:
  - server_scripts
examples:
  - addon.occultism-kubejs.occultism-ritual-data.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Keep the original rain ritual and add a custom data field to its summon settings. Use a compound object for `entity_nbt`.

## Syntax

`event.custom(data).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `data` | Data supplied to the call. |
| `id` | `id` | Sets the recipe identifier. |

Change `data.entity_nbt.RitualSource` on a copy of the recipe JSON. Remove the old entry and use `event.custom(data).id(id)` to register the copy under its original ID.

## Example

```javascript
// Replace the rain ritual under its existing ID.
ServerEvents.recipes(event => {
	// Find the installed recipe before removing it.
	const id = 'occultism:ritual/summon_afrit_rain_weather'
	// Copy the existing ingredients and settings.
	// Filter, recipe callback.
	event.forEachRecipe({ id: id }, recipe => {
		// Preserve other entity data while adding a marker.
		const data = JSON.parse(String(recipe.json))
		data.entity_nbt = data.entity_nbt || {}
		data.entity_nbt.RitualSource = 'rain'
		// Remove only the original recipe.
		event.remove({ id: id })
		// Register the edited version.
		event.custom(data).id(id)
	})
})
```

## What it does

The recipe manager reads `rain` from `entity_nbt.RitualSource` under the original ID. This checks the recipe data only. The marker has no built-in gameplay effect.
