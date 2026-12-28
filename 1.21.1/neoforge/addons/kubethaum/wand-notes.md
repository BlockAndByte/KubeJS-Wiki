---
title: "Require the second page of Field Notes to cast"
topic_id: addon.kubethaum.wand-notes
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-notes.example1
---

Install [Field Notes](field-notes.md). Try an Instant Self → Heal spell below full health with the entry locked, at stage zero and after [advancing with a book](book-sticks.md). This rule affects every cast that reaches the callback. Use this broad casting restriction only in a test world.

Save this in `kubejs/server_scripts/wand-notes.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`ThaumProgress.hasReachedStage(player, entry, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `'kubejs:field_notes'` | Research entry ID. |
| `stage` | `1` | Stage number for the condition or progress change. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  let player = event.getEntity()
  // Stage one is the second page of Field Notes.
  if (ThaumProgress.hasReachedStage(player, 'kubejs:field_notes', 1)) return
  console.info('Read the second page before casting')
  event.cancel()
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The test revoked Field Notes before the first cast, unlocked it, advanced it with two sticks and then revoked it again. The locked and stage-zero attempts left health and vis unchanged. At stage one the spell restored 2.5 health and consumed vis. Revoking the entry blocked the next cast.
