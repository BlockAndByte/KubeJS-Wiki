---
title: "Award theory on a specific research stage change"
topic_id: addon.kubethaum.stage-pay
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.stage-pay.example1
---

Install [Field Notes](field-notes.md) and [the book trigger](book-sticks.md). Unlock the entry. Use a book with one stick, with three sticks and again after reaching the second page.

Save this in `kubejs/server_scripts/stage-pay.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.researchStageAdvanced(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`ThaumProgress.addKnowledge(player, type, category, points)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `reader` | Player whose state is read or changed. |
| `type` | `'theory'` | Kind of knowledge. |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |
| `points` | `2` | Raw knowledge points. |

## Example

```javascript
ThaumaturgeEvents.researchStageAdvanced(event => {
  if (String(event.research()) !== 'kubejs:field_notes') return
  if (event.previousStage() !== 0 || event.newStage() !== 1) return
  let reader = event.player()
  // Give two theory points to the player who advanced.
  ThaumProgress.addKnowledge(reader, 'theory', 'thaumaturge:alchemy', 2)
})
```

## What it does

The Survival player started with no alchemy theory points. Only the successful transition from stage zero to one awarded two points. The failed attempt and repeat click did not change the balance.

## Issues

In a separate trial, `Scanning.addKnowledge` returned `true` but the measured theory balance stayed at zero. The points went to the [aspect pool](scan-award.md). Use `ThaumProgress.addKnowledge` for the category balance.
