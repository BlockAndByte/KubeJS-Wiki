---
title: "Detect a research unlock"
topic_id: addon.kubethaum.on-unlocked
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.on-unlocked.example1
---

Install [Field Notes](field-notes.md) first. This listener filters out all other entry IDs. Use the [matching command example](open-notes.md) to trigger the callback.

Save this in `kubejs/server_scripts/on-unlocked.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.researchUnlocked(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.researchUnlocked(event => {
  if (String(event.research()) !== 'kubejs:field_notes') return
  console.info('Unlocked ' + event.research())
})
```

## What it does

The server logged `Unlocked kubejs:field_notes` when the test player changed progress through ThaumProgress.
