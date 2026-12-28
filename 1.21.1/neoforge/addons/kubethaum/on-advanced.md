---
title: "Read the previous and new research stages"
topic_id: addon.kubethaum.on-advanced
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.on-advanced.example1
---

Install [Field Notes](field-notes.md) first. This listener filters out all other entry IDs. Use the [matching command example](skip-notes.md) to trigger the callback.

Save this in `kubejs/server_scripts/on-advanced.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.researchStageAdvanced(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.researchStageAdvanced(event => {
  if (String(event.research()) !== 'kubejs:field_notes') return
  console.info('Stages ' + event.previousStage() + ' ' + event.newStage())
})
```

## What it does

The server logged `Stages 0 2` when the test player changed progress through ThaumProgress.
