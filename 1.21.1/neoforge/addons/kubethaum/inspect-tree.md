---
title: "Inspect raw research data"
topic_id: addon.kubethaum.inspect-tree
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.inspect-tree.example1
---

Read a research category and entry during the research event.

Save this in `kubejs/server_scripts/inspect-tree.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.research(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.getCategory(category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |

`event.get(field)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `field` | `'thaumaturge:hedge_alchemy'` | JSON field to check. |

`category.has(field)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `field` | `'background'` | JSON field to check. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  let category = event.getCategory('thaumaturge:alchemy')
  let entry = event.get('thaumaturge:hedge_alchemy')
  console.info('Research data ' + category.has('background') + ' ' + entry.get('column'))
})
```

## What it does

Alchemy had a background field and Hedge Alchemy occupied column -2. The script leaves both objects unchanged.
