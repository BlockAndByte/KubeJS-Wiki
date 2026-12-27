---
title: "Filter an item tag with a regular expression"
topic_id: core.server.filter-planks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.filter-planks.example1
---

Save this in `kubejs/server_scripts/filter-planks.js`. Restart Minecraft and open a world.

## Syntax

`event.remove(tag, pattern)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'minecraft:planks'` | The item tag to edit. |
| `pattern` | <code>/^minecraft:(oak&#124;bamboo)_planks$/</code> | Pattern used to select matching entries. |

## Example

```javascript
// Edit item tags when the server loads its data.
ServerEvents.tags('item', event => {
	// Remove only oak and bamboo planks from the vanilla planks tag.
	event.remove('minecraft:planks', /^minecraft:(oak|bamboo)_planks$/)
})
```

## What it does

Oak and bamboo planks leave the tag. Dark oak and birch remain. Recipes using this tag may accept fewer items.

## Related tasks

- [Remove one item across tags](remove-item-tags.md)
