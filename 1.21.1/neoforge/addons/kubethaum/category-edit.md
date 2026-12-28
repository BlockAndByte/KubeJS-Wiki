---
title: "Change the order of an existing research category"
topic_id: addon.kubethaum.category-edit
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.category-edit.example1
---

Move Alchemy to a different sort index and give it a research prerequisite.

Save this in `kubejs/server_scripts/category-edit.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.editCategory(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |

`category.index(order)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `order` | `24` | Category sort index. |

`category.requireResearch(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:first_steps'` | Research entry ID. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  event.editCategory('thaumaturge:alchemy')
    .index(24)
    .requireResearch('thaumaturge:first_steps')
})
```

## What it does

The registry reported index 24 and the new required research ID. This check did not measure the client layout.
