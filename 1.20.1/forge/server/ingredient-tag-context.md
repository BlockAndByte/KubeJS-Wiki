---
title: "Read a tag during recipe loading"
topic_id: core.server.ingredient-tag-context
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-tag-context.example1
---

Save this in `kubejs/server_scripts/ingredient-tag-context.js`. Start the server.

## Syntax

`event.add(tag, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'forge:fruit_bowl'` | The tag to change. |
| `entry` | `['minecraft:apple','minecraft:melon_slice']` | The entry to include in the tag. |

## Example

```javascript
// Edit item tags when server data loads.
ServerEvents.tags('item',event=>{
	// Add apple and melon slice to the fruit bowl tag.
	event.add('forge:fruit_bowl',['minecraft:apple','minecraft:melon_slice'])
})
```

## What it does

The Java `TagContext.INSTANCE` held apple and melon slice during recipe loading, before `areTagsBound()` became true. The registry-backed context after startup contained the same two items and rejected a stick. The example defines the item tag used for this comparison.
