---
title: Register a recipe mapping
topic_id: core.server.register-a-recipe-mapping
kind: guide
folders:
  - server_scripts
examples:
  - core.server.register-a-recipe-mapping.example
section: Server scripts
related:
  - core.server.override-a-special-recipe-flag
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.register(alias, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `alias` | `'kubejs:audit_smelting'` | Alternative name registered for the recipe type. |
| `type` | `'minecraft:smelting'` | Type of entry for which the handler is registered. |

`ServerEvents.recipeMappingRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipeMappingRegistry` fires. |

`event.register(alias, type)` associates the new name with an existing recipe type. The example adds a new ID alongside vanilla glass smelting.

`event.register('kubejs:audit_smelting', 'minecraft:smelting')` Alias, recipe type ID.

## Example

```javascript
// Handle ServerEvents.recipeMappingRegistry with the callback below.
ServerEvents.recipeMappingRegistry(event => {
	// Register using the values below.
	// Alias, recipe type ID.
	event.register('kubejs:audit_smelting', 'minecraft:smelting')
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Get recipe function using the values below.
	// Output, input.
	event
		.getRecipeFunction('kubejs:audit_smelting')('minecraft:glass', 'minecraft:sand')
		.id('kubejs:audit_mapped_glass')
})
```

## What it does

Creates a namespaced alias for the smelting helper. The resulting furnace recipe smelts sand into glass and rejects dirt.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Category, group, XP and duration | `.id('kubejs:audit_mapped_glass')` | `.category('blocks').group('garden').experience(0.5).time(80).id('kubejs:audit_mapped_glass')` |

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="cooking" %}
