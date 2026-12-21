---
title: "Compare recipe viewer callbacks"
topic_id: core.client.viewer-events
kind: reference
folders:
  - client_scripts
---

Use `RecipeViewerEvents` in a client script. Each column shows which callbacks ran with that viewer installed on its own. A dash means the integration has no corresponding call in the inspected source. To hide the diamond hoe while keeping its crafting recipe, see [Hide an item in a recipe viewer](hide-viewer-entry.html).

## Registration

| Client call | REI | JEI | EMI |
| --- | --- | --- | --- |
| `RecipeViewerEvents.addEntries('item', callback)` | Yes | Yes | Yes |
| `RecipeViewerEvents.addInformation('item', callback)` | Yes | Yes | Yes |
| `RecipeViewerEvents.groupEntries('item', callback)` | Yes | — | — |
| `RecipeViewerEvents.registerSubtypes('item', callback)` | Yes | Yes | — |
| `RecipeViewerEvents.removeCategories(callback)` | Yes | Yes | Yes |
| `RecipeViewerEvents.removeEntries('item', callback)` | Yes | Yes | Yes |
| `RecipeViewerEvents.removeEntriesCompletely('item', callback)` | Yes | Yes | Yes |
| `RecipeViewerEvents.removeRecipes(callback)` | Yes | Yes | — |

The `'item'` argument selects the entry type. For category and recipe removal, pass just the callback. In particular, `removeRecipes` does not take an item type.

## Inside the callback

The methods below ran on the event objects supplied by the viewers marked **Yes** above. The brackets around a value indicate a list. A filter selects the entries to change.

| Callback | Method and arguments |
| --- | --- |
| `addEntries` | `event.add([stack])` takes a list of item stacks. |
| `removeEntries` or `removeEntriesCompletely` | `event.remove(filter)` selects entries by filter. |
| `addInformation` | `event.add(filter, lines)` takes a filter and a list of text lines. |
| `removeCategories` | `event.remove([categoryId])` takes viewer category IDs. |
| `removeRecipes` | `event.remove([recipeId])` takes recipe IDs. Use `event.removeFromCategory(categoryId, [recipeId])` to specify the category first. |
| `registerSubtypes` | `event.useComponents(filter)` accepts an optional second argument, a list of component IDs. For a custom subtype key, `event.register(filter, interpreter)` takes a function that returns the key. |
| `groupEntries` | `event.group(filter, groupId, description)` takes the entries to group, an ID for the group and its display text. |

For crafting, JEI accepted `minecraft:crafting`. REI required its own category identifier. The working REI call used `BuiltinPlugin.CRAFTING.getIdentifier()` from `me.shedaniel.rei.plugin.common.BuiltinPlugin`.

These callbacks reject `cancel`, `exit` and `success`, both without arguments and with `true`. Use the event methods above. The checks confirm which calls ran. Only the linked item example also checks the resulting index and server recipe.
