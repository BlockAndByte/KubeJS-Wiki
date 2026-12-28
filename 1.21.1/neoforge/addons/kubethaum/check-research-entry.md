---
title: "Check whether a research entry exists"
topic_id: addon.kubethaum.check-research-entry
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.check-research-entry.example1
---

Use `ThaumaturgeEvents.research` to check an ID before editing a research entry.

Save this in `kubejs/server_scripts/check-research-entry.js` and open a world.

## Syntax

`event.exists(entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entry` | `'thaumaturge:alumentum'` | Research ID to look up. |

## Example

```javascript
ThaumaturgeEvents.research(event => {
  console.info('Alumentum exists ' + event.exists('thaumaturge:alumentum'))
})
```

## What it does

The server logged `Alumentum exists true`. The same lookup returned `false` for `kubejs:absent`. This checks the research definition. Player progress is a separate question.
