---
title: "Detect research completion"
topic_id: addon.kubethaum.on-completed
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.on-completed.example1
---

Install [Field Notes](field-notes.md) first. This listener filters out all other entry IDs. Use the [matching command example](finish-notes.md) to trigger the callback.

Save this in `kubejs/server_scripts/on-completed.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.researchCompleted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.researchCompleted(event => {
  if (String(event.research()) !== 'kubejs:field_notes') return
  console.info('Completed ' + event.research())
})
```

## What it does

The server logged `Completed kubejs:field_notes` when the test player changed progress through ThaumProgress.
