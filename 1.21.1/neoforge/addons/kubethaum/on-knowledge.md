---
title: "Read a knowledge gain"
topic_id: addon.kubethaum.on-knowledge
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.on-knowledge.example1
---

Log the amount and category for theory gains. See [Set and add theory points](alchemy-points.md) for a way to trigger it.

Save this in `kubejs/server_scripts/on-knowledge.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.knowledgeGained(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.knowledgeGained(event => {
  if (String(event.getType()) !== 'THEORY') return
  console.info('Gained ' + event.getCategory() + ' ' + event.getAmount())
})
```

## What it does

Awarding five theory points logged `Gained thaumaturge:alchemy 5`.
