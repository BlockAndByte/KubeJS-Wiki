---
title: "Match item components and charge for a research structure"
topic_id: addon.kubethaum.stage-components
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.stage-components.example1
---

Open a fresh test world with the script installed. The entry uses a marked stick, a marked brick and a two-block structure. Supply the marked items through your own pack recipes.

Save this in `kubejs/server_scripts/stage-components.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.create(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'kubejs:marked_stone'` | Research entry ID. |

`entry.category(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |

`entry.title(title)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `title` | `'Marked Stone'` | Title or translation key. |

`entry.position(column, row)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `column` | `9` | Horizontal position in the research tree. |
| `row` | `12` | Vertical position in the research tree. |

`entry.icon(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stone'` | Item to display as the icon. |

`stage.text(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'Obtain a marked stick and craft a marked brick.'`, `'Build a pair of stone blocks.'` | Page text or translation key. |

`stage.obtain(item, count, components)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | Item ID. |
| `count` | `2` | Required quantity. |
| `components` | `{ 'minecraft:custom_model_data': 17 }` | Data components to match on the item. |

`stage.craft(item, count, components)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:brick'` | Item ID. |
| `count` | `1` | Required quantity. |
| `components` | `{ 'minecraft:custom_model_data': 23 }` | Data components to match on the item. |

`entry.stage(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `stage => { ... }` | Receives the object to configure. |

`stage.construct(width, height, depth, cells, structureCost)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `width` | `2` | Number of cells along X. |
| `height` | `1` | Number of cells along Y. |
| `depth` | `1` | Number of cells along Z. |
| `cells` | `['minecraft:stone', 'minecraft:stone']` | Block IDs in the structure. |
| `structureCost` | `[{ aspect: 'thaumaturge:terra', amount: 3 }]` | Aspect amounts required for the structure. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  event.create('kubejs:marked_stone')
    .category('thaumaturge:alchemy')
    .title('Marked Stone')
    // Choose an unused location in the tree.
    .position(9, 12)
    .icon('minecraft:stone')
    .stage(stage => {
      stage.text('Obtain a marked stick and craft a marked brick.')
      // Require two sticks with the specified model data.
      stage.obtain('minecraft:stick', 2, { 'minecraft:custom_model_data': 17 })
      // Require one brick with a different model value.
      stage.craft('minecraft:brick', 1, { 'minecraft:custom_model_data': 23 })
    })
    .stage(stage => {
      stage.text('Build a pair of stone blocks.')
      // Assign a three-Terra cost to the two cells.
      stage.construct(2, 1, 1, ['minecraft:stone', 'minecraft:stone'], [{ aspect: 'thaumaturge:terra', amount: 3 }])
    })
})
```

## What it does

The loaded obtain and craft requirements accepted the matching model values and rejected plain items. The structure stored two stone cells and a cost of three Terra. The test inspected the loaded requirements and did not complete the structure.
