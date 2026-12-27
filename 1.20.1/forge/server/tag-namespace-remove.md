---
title: "Remove tag entries by namespace"
topic_id: core.server.tag-namespace-remove
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.tag-namespace-remove.example1
  - core.server.tag-namespace-remove.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/tag-namespace-remove.js`

## Syntax

`event.remove(tagId, filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tagId` | `'kubejs:toolset'` | Tag to remove matching entries from. |
| `filter` | `[/pickaxe$/, 'minecraft:flint']` | Limits which entries the call affects. |

`event.remove(tagId, filter)` accepts `@minecraft` for entries from the vanilla namespace. The startup file adds a marker for comparison.

## Examples

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => event.create('marker'))
```

`kubejs/server_scripts/tag-namespace-remove.js`

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	// Remove tag entries by namespace.
	event.add('kubejs:toolset', [
		/^minecraft:diamond_(hoe|pickaxe)$/,
		['minecraft:stick', 'minecraft:flint']
	])
	// Remove tag entries by namespace.
	event.remove('kubejs:toolset', [/pickaxe$/, 'minecraft:flint'])
	// Remove tag entries by namespace.
	event.add('kubejs:fruit', ['minecraft:apple', 'minecraft:melon_slice'])
	// Remove tag entries by namespace.
	event.add('kubejs:pantry', ['#kubejs:fruit', 'minecraft:carrot'])
	// Remove tag entries by namespace.
	event.remove('kubejs:pantry', '#kubejs:fruit')
	// Remove tag entries by namespace.
	event.add('kubejs:local', ['minecraft:stick', 'kubejs:marker'])
	// Remove tag entries by namespace.
	event.remove('kubejs:local', '@minecraft')
})
```

### Example with optional settings

Replace `event.create('marker')` with the following expression. Keep the rest of the chain in place.

`event.create('marker').rarity('rare').fireResistant().glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

Using `event.remove('kubejs:local', '@minecraft')` removed the vanilla stick while preserving the item registered under another namespace.
