---
title: "Disable channeled focus inscription"
topic_id: addon.kubethaum.focus-style
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.focus-style.example1
---

Prepare a Channeled Self → Heal draft with all required crystals and levels. Press Inscribe, then change only the style to Instant and try again. The rule applies to all channeled drafts.

Save this in `kubejs/server_scripts/focus-style.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellInscribe(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellInscribe(event => {
  let style = event.getSpell().style().getSerializedName()
  if (style !== 'channeled') return
  console.info('Refused channeled draft')
  event.cancel()
})
```

## What it does

The test prepared the focus and spell draft in a focal manipulator for a Survival player with all research granted. The client pressed Inscribe. The rejected draft remained in the manipulator. The focus stayed blank and the player kept both crystals and ten levels. Changing to Instant allowed the inscription to finish and cost two levels.
