---
title: "Create a research category"
topic_id: addon.kubethaum.category
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.category.example1
---

Base a category on the Alchemy style and give it an Aer formula.

Save this in `kubejs/server_scripts/category.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.category(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'kubejs:weather'` | Research category ID. |

`category.style(template)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `template` | `'thaumaturge:alchemy'` | Category whose style to reuse. |

`category.itemIcon(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:feather'` | Item to display as the icon. |

`category.index(order)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `order` | `30` | Category sort index. |

`category.formula(aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `aspect` | `'thaumaturge:aer'` | Aspect ID to use. |
| `amount` | `5` | Weight of this aspect in the formula. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  event.category('kubejs:weather')
    .style('thaumaturge:alchemy')
    .itemIcon('minecraft:feather')
    .noOverlay()
    .index(30)
    .noRequiredResearch()
    // Give Aer a weight of five.
    .formula('thaumaturge:aer', 5)
})
```

## What it does

The loaded category had index 30, no prerequisite, no overlay and a total formula weight of 5. The client icon was not checked.
