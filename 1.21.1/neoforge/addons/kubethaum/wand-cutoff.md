---
title: "Stop a channeled spell at half health"
topic_id: addon.kubethaum.wand-cutoff
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-cutoff.example1
---

Hold Use with a Channeled Self → Heal focus. This rule stops all channeled spells when the caster reaches half health or more. Try it in a test world.

Save this in `kubejs/server_scripts/wand-cutoff.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  if (event.getStyleName() !== 'channeled') return
  let caster = event.getEntity()
  if (caster.health < caster.maxHealth / 2) return
  event.cancel()
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The wand spent 32 centivis from 8 starting health and 80 centivis from 4 starting health. Starting at 8 health, two healing pulses took the player just past 10. The next pulse was canceled. Health and vis stayed unchanged for the rest of the hold. Starting over at 4 health allowed more pulses.
