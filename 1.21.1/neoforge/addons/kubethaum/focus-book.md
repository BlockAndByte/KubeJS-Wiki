---
title: "Require a book for tier 3 focus inscription"
topic_id: addon.kubethaum.focus-book
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.focus-book.example1
---

Prepare an Instant Self → Heal draft in a focal manipulator with a blank tier 3 focus, one Humanus crystal, one Victus crystal and ten XP levels. Press Inscribe without a book and then with a book in the off hand. This rule applies to every tier 3 focus.

Save this in `kubejs/server_scripts/focus-book.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellInscribe(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellInscribe(event => {
  if (event.getFocus().id !== 'thaumaturge:focus_3') return
  if (event.getEntity().getOffhandItem().id === 'minecraft:book') return
  console.info('Inscribe blocked')
  event.cancel()
})
```

## What it does

The test prepared the focus and spell draft in a focal manipulator for a Survival player with all research granted. The client pressed Inscribe. The first attempt left the focus blank and preserved both crystals and all ten levels. With a book equipped the same draft finished, consuming both crystals and two levels.
