---
title: "Award alchemy theory when Field Notes unlocks"
topic_id: addon.kubethaum.notes-theory
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.notes-theory.example1
---

Install [Field Notes](field-notes.md) and [the dirt scan trigger](dirt-notes.md). Use a Thaumometer on dirt with a player who has neither scanned dirt nor unlocked the entry.

Save this in `kubejs/server_scripts/notes-theory.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.researchUnlocked(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`ThaumProgress.addKnowledge(player, type, category, points)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `type` | `'theory'` | Kind of knowledge. |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |
| `points` | `5` | Raw knowledge points. |

## Example

```javascript
ThaumaturgeEvents.researchUnlocked(event => {
  if (String(event.research()) !== 'kubejs:field_notes') return
  let player = event.player()
  // Add five raw points to the player's alchemy theory.
  ThaumProgress.addKnowledge(player, 'theory', 'thaumaturge:alchemy', 5)
  console.info('Awarded Field Notes theory')
})
```

## What it does

The Survival player started with no alchemy theory points. A short tap left the balance at zero. A full scan unlocked the entry and raised the balance to five. Using the meter again left it at five. Revoking and unlocking the entry again can trigger another award.
