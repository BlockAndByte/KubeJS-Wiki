---
title: "Require a structure in a research stage"
topic_id: addon.kubethaum.construct
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.construct.example1
---

Define a two-block construction for a research page.

Save this in `kubejs/server_scripts/construct.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.create(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'kubejs:stone_arch'` | Research entry ID. |

`entry.category(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |

`entry.title(title)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `'Stone Pair'` | Title or translation key. |

`entry.position(column, row)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `column` | `9` | Horizontal position in the research tree. |
| `row` | `10` | Vertical position in the research tree. |

`entry.icon(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stone'` | Item to display as the icon. |

`stage.text(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Place two stone blocks together.'` | Page text or translation key. |

`stage.construct(width, height, depth, cells)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `width` | `2` | Number of cells along X. |
| `height` | `1` | Number of cells along Y. |
| `depth` | `1` | Number of cells along Z. |
| `cells` | `['minecraft:stone', 'minecraft:stone']` | Block IDs in the structure. |

`entry.stage(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `stage => { ... }` | Receives the object to configure. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  event.create('kubejs:stone_arch')
    .category('thaumaturge:alchemy')
    .title('Stone Pair')
    // Choose an unused location in the tree.
    .position(9, 10)
    .icon('minecraft:stone')
    .stage(stage => {
      stage.text('Place two stone blocks together.')
      // Supply one block ID for each cell.
      stage.construct(2, 1, 1, ['minecraft:stone', 'minecraft:stone'])
    })
})
```

## What it does

The first stage stored a 2 × 1 × 1 structure containing two stone cells. Building recognition was not tested.
