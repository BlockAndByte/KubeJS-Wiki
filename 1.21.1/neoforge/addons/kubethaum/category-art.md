---
title: "Set research category artwork"
topic_id: addon.kubethaum.category-art
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.category-art.example1
---

Reuse Thaumaturge textures for the icon, background and overlay of a custom category.

Save this in `kubejs/server_scripts/category-art.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.category(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'kubejs:craft_notes'` | Research category ID. |

`category.icon(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'thaumaturge:textures/item/alumentum.png'` | Texture to use for the category icon. |

`category.background(texture)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `texture` | `'thaumaturge:textures/gui/gui_research_back_3_smooth.png'` | Texture resource ID, including the file extension. |

`category.overlay(texture)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `texture` | `'thaumaturge:textures/gui/gui_researchbook_overlay.png'` | Texture resource ID, including the file extension. |

`category.index(order)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `order` | `31` | Category sort index. |

`category.formula(aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `aspect` | `'thaumaturge:ignis'` | Aspect ID to use. |
| `amount` | `1` | Weight of this aspect in the formula. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  event.category('kubejs:craft_notes')
    .icon('thaumaturge:textures/item/alumentum.png')
    .background('thaumaturge:textures/gui/gui_research_back_3_smooth.png')
    .overlay('thaumaturge:textures/gui/gui_researchbook_overlay.png')
    .index(31)
    // Give Ignis a weight of one.
    .formula('thaumaturge:ignis', 1)
})
```

## What it does

The registry stored the icon, background and overlay resource IDs. The test did not inspect the rendered page.
