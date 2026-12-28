---
title: "Track the start of a focus inscription"
topic_id: addon.kubethaum.focus-start
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.focus-start.example1
---

Prepare an Instant Self → Heal spell on a blank tier 3 focus in the focal manipulator. Supply the required crystals and XP levels, then press Inscribe.

Save this in `kubejs/server_scripts/focus-start.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellInscribe(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellInscribe(event => {
  console.info('Inscribe cost ' + event.getComplexity() + ' ' + event.getXp())
})
```

## What it does

The test prepared the focus and spell draft in a focal manipulator for a Survival player with all research granted. The client pressed Inscribe. The draft used one Humanus and one Victus crystal. The attempt logged complexity 4 and an XP cost of two levels. The player went from ten levels to eight. The test checked the spell stored on the finished focus separately because the callback occurs before completion.
