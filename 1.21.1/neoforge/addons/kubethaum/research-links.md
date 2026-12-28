---
title: "Connect a new entry to existing research"
topic_id: addon.kubethaum.research-links
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.research-links.example1
---

Add two parent requirements and a sibling to a new Alchemy entry.

Save this in `kubejs/server_scripts/research-links.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.create(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'kubejs:linked_notes'` | Research entry ID. |

`entry.category(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |

`entry.title(title)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `'Linked Notes'` | Title or translation key. |

`entry.position(column, row)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `column` | `8` | Horizontal position in the research tree. |
| `row` | `10` | Vertical position in the research tree. |

`entry.icon(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:paper'` | Item to display as the icon. |

`entry.parent(entry, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:hedge_alchemy'` | Research entry ID. |
| `stage` | `2` | Stage number for the condition or progress change. |

`entry.hiddenParent(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:alumentum'` | Research entry ID. |

`entry.sibling(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:base_alchemy'` | Research entry ID. |

`entry.flag(meta)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `meta` | `'hidden'` | Research metadata flag. |

`stage.text(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Follow the clues.'` | Page text or translation key. |

`entry.stage(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `stage => { ... }` | Receives the object to configure. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  event.create('kubejs:linked_notes')
    .category('thaumaturge:alchemy')
    .title('Linked Notes')
    // Choose an unused location in the tree.
    .position(8, 10)
    .icon('minecraft:paper')
    // Require a particular stage of the parent.
    .parent('thaumaturge:hedge_alchemy', 2)
    .hiddenParent('thaumaturge:alumentum')
    .sibling('thaumaturge:base_alchemy')
    .flag('hidden')
    .stage(stage => stage.text('Follow the clues.'))
})
```

## What it does

The entry stored two parents, one sibling and a hidden flag. The Hedge Alchemy parent specified stage 2. This check covers the stored links only.
