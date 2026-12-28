---
title: "Check research when a charged wand releases"
topic_id: addon.kubethaum.charge-notes
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.charge-notes.example1
---

Install [Field Notes](field-notes.md). Use Charged Self → Heal below full health. Change the research while the player holds Use, then release after a full charge. This rule applies to charged spells.

Save this in `kubejs/server_scripts/charge-notes.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`ThaumProgress.isKnown(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `'kubejs:field_notes'` | Research entry ID. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  if (event.getStyleName() !== 'charged') return
  let player = event.getEntity()
  // Check this player's entry when the spell is about to cast.
  if (ThaumProgress.isKnown(player, 'kubejs:field_notes')) return
  console.info('Charged spell blocked')
  event.cancel()
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The test changed research during each 24-tick charge. Revoking the entry during the first charge prevented healing and vis loss. Unlocking it during the second charge allowed the spell to restore 3.25 health and spend vis.
