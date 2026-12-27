---
title: "Clear one item tag"
topic_id: core.server.clear-one-tag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.clear-one-tag.example1
---

Remove all members from one tag while keeping another tag intact.

Save this in `kubejs/server_scripts/clear-one-tag.js`. Start the server or reopen the world.

## Syntax

`ServerEvents.tags(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects item tags. |
| `callback` | `event => { … }` | Edits the tags during data loading. |

`event.add(tag, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:orchard'` | Selects a test tag. |
| `item` | `'minecraft:apple'` | Adds this member before removal. |

`event.add(tag, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:orchard'` | Selects a test tag. |
| `item` | `'minecraft:carrot'` | Adds this member before removal. |

`event.add(tag, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:control'` | Selects a test tag. |
| `item` | `'minecraft:apple'` | Adds this member before removal. |

`event.removeAll(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:orchard'` | Selects the tag to empty. |

## Example

```javascript
// Edit item tags during data loading.
ServerEvents.tags('item', event => {
  // Add the apple to the tag that will be cleared.
  event.add('kubejs:orchard', 'minecraft:apple')
  // Add the carrot to the tag that will be cleared.
  event.add('kubejs:orchard', 'minecraft:carrot')
  // Keep the apple in a second tag as a control.
  event.add('kubejs:control', 'minecraft:apple')
  event.removeAll('kubejs:orchard')
})
```

## What it does

After loading, neither the apple nor the carrot belonged to the orchard tag. The apple remained in the control tag.

## Related tasks

- [Compare removing an item from every tag](remove-item-tags.md)
