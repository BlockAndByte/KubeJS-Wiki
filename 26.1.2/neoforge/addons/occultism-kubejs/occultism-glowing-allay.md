---
title: Give a summoned allay a glowing outline
check_scope: Ritual completion only
topic_id: addon.occultism-kubejs.occultism-glowing-allay
kind: guide
addon_id: occultism-kubejs
folders:
  - server_scripts
examples:
  - addon.occultism-kubejs.occultism-glowing-allay.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Keep the ingredients and pentacle of the existing allay resurrection ritual. Change the entity data that Occultism applies when it summons the allay.

```javascript
// Give the allay a visible outline when the ritual summons it.
ServerEvents.recipes(event => {
	// Select the existing allay resurrection ritual.
	const id = 'occultism:ritual/resurrect_allay'
	// Copy the ritual before replacing it.
	// Filter, recipe callback.
	event.forEachRecipe({ id: id }, recipe => {
		// Preserve the original ingredients and ritual settings.
		const data = JSON.parse(String(recipe.json))
		data.entity_nbt = data.entity_nbt || {}
		data.entity_nbt.Glowing = true
		// Remove the original definition.
		event.remove({ id: id })
		// Register the new definition under the original ID.
		event.custom(data).id(id)
	})
})
```

## What it does

The ritual’s completion step summoned one allay with the Glowing flag set. Minecraft’s selector for glowing allays matched it. Only the completion step was called directly. The pentacle layout and sacrifice remain unchecked.
