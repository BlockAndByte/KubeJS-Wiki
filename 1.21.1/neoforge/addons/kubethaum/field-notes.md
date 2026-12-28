---
title: "Create a research entry"
topic_id: addon.kubethaum.field-notes
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.field-notes.example1
---

Add a three-stage entry to Alchemy. Use unoccupied coordinates in your own research tree.

Save this in `kubejs/server_scripts/field-notes.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.create(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'kubejs:field_notes'` | Research entry ID. |

`entry.category(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |

`entry.title(title)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `'Field Notes'` | Title or translation key. |

`entry.position(column, row)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `column` | `9` | Horizontal position in the research tree. |
| `row` | `9` | Vertical position in the research tree. |

`entry.icon(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:book'` | Item to display as the icon. |

`stage.text(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'First page'`, `'Second page'`, `'Last page'` | Page text or translation key. |

`stage.obtain(item, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | Item ID. |
| `count` | `2` | Required quantity. |

`entry.stage(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `stage => { ... }` | Receives the object to configure. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  event.create('kubejs:field_notes')
    .category('thaumaturge:alchemy')
    .title('Field Notes')
    // Place the entry at column 9 and row 9.
    .position(9, 9)
    .icon('minecraft:book')
    .stage(stage => {
      stage.text('First page')
      // Require two sticks to advance.
      stage.obtain('minecraft:stick', 2)
    })
    .stage(stage => stage.text('Second page'))
    .stage(stage => stage.text('Last page'))
})
```

## What it does

The loaded entry had the book icon, three stages and an obtain requirement on the first stage. A fresh player could unlock it but could not advance with an empty inventory.
