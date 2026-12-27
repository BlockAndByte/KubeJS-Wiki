---
title: Remove an item from a tag
topic_id: core.server.remove-item-tag-entry
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-item-tag-entry.example
section: Server scripts
related:
  - core.server.guide-collections-clear-event
  - core.server.guide-collections-clear-wrapper
  - core.server.guide-collections-clear-remove
  - core.server.guide-collections-clear-replace
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Pass an item tag ID and the item to `event.remove`. This example changes the vanilla planks tag, which may affect recipes that use that tag.

## Syntax

`event.remove(tag, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'minecraft:planks'` | Identifies the tag. |
| `item` | `'minecraft:birch_planks'` | Item or stack to use. |

`ServerEvents.tags(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when tags for this registry are loaded. |

`event.remove(tag, item)` removes one item from the named tag. Recipes that rely on the tag can lose that ingredient option.

`event.remove('minecraft:planks', 'minecraft:birch_planks')` ID, entry to remove.

## Example

```javascript
// Apply these tag changes when tags load or reload.
// Registry, tag callback.
ServerEvents.tags('item', event => {
	// Remove the entries matching this filter.
	// ID, entry to remove.
	event.remove('minecraft:planks', 'minecraft:birch_planks')
})
```

## What it does

Removes birch planks from the planks item tag while keeping oak planks in it.

Choose the tag you intend to edit. The 8.0.9 tag event has no `removeAllTagsFrom` helper. To keep the tag and remove just one member, use the targeted removal above.

## Related tasks

- [Clear the entire tag](guide-collections-clear-event.md)
