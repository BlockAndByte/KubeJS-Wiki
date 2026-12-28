---
title: "Read a knowledge balance during the award callback"
topic_id: addon.kubethaum.award-reader
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.award-reader.example1
---

Install [the Field Notes reward](stage-pay.md) with its prerequisites. Watch the server log when the reader advances.

Save this in `kubejs/server_scripts/award-reader.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.knowledgeGained(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`ThaumProgress.knowledgePoints(player, type, category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `type` | `'theory'` | Kind of knowledge. |
| `category` | `category` | Research category ID. |

## Example

```javascript
ThaumaturgeEvents.knowledgeGained(event => {
  if (String(event.getType()) !== 'THEORY') return
  let player = event.getEntity()
  let category = event.getCategory()
  // Read the recipient's balance during the callback.
  let points = ThaumProgress.knowledgePoints(player, 'theory', category)
  console.info('Reader balance ' + category + ' ' + event.getAmount() + ' ' + points)
})
```

## What it does

The Survival player started with no alchemy theory points. The event reported a two-point award while the balance was still zero. A later check showed two points, and another book click left the balance at two.
