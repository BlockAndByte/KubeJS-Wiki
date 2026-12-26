---
title: Override a special recipe flag
topic_id: core.server.override-a-special-recipe-flag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.override-a-special-recipe-flag.example
section: Server scripts
related:
  - core.server.register-a-recipe-mapping
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.ignoreSpecialFlag(serializerId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `serializerId` | `'minecraft:crafting_special_bookcloning'` | Recipe serializer whose special handling should change. |

`ServerEvents.specialRecipeSerializers(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.specialRecipeSerializers` fires. |

`event.ignoreSpecialFlag(serializerId)` changes how KubeJS treats the serializer. The original vanilla flag remains separate.

`event.ignoreSpecialFlag('minecraft:crafting_special_bookcloning')` Ignores the special flag for the book cloning recipe.

## Example

```javascript
// Handle ServerEvents.specialRecipeSerializers with the callback below.
ServerEvents.specialRecipeSerializers(event => {
	// Ignore special flag using the values below.
	event.ignoreSpecialFlag('minecraft:crafting_special_bookcloning')
})
```

## What it does

Tells the KubeJS recipe manager to treat book cloning as non-special. The vanilla recipe still reports its original special flag.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
