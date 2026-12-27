---
title: "Remove one item from all tags"
topic_id: core.server.remove-item-tags
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-item-tags.example1
---

Use this broad operation only when the item should lose every tag membership.

Save this in `kubejs/server_scripts/remove-item-tags.js`. Start the server or reopen the world.

## Syntax

`ServerEvents.tags(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects item tags. |
| `callback` | `event => { … }` | Edits the tags during data loading. |

`event.add(tag, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:first'` | Selects a test tag. |
| `item` | `'minecraft:poisonous_potato'` | Adds this member before removal. |

`event.add(tag, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:second'` | Selects a test tag. |
| `item` | `'minecraft:poisonous_potato'` | Adds this member before removal. |

`event.add(tag, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:second'` | Selects a test tag. |
| `item` | `'minecraft:potato'` | Adds this member before removal. |

`event.removeAllTagsFrom(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:poisonous_potato'` | Selects the item across tags. |

## Example

```javascript
// Edit item tags during data loading.
ServerEvents.tags('item', event => {
  // Add the poisonous potato to the first tag.
  event.add('kubejs:first', 'minecraft:poisonous_potato')
  // Put the same item in the second tag.
  event.add('kubejs:second', 'minecraft:poisonous_potato')
  // Keep a regular potato as a control.
  event.add('kubejs:second', 'minecraft:potato')
  event.removeAllTagsFrom('minecraft:poisonous_potato')
})
```

## What it does

The poisonous potato was absent from both test tags. The ordinary potato remained in the second tag. Other tags can also be affected.
