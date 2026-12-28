---
title: "Detect spell effects that hit the caster"
topic_id: addon.kubethaum.wand-heal
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-heal.example1
---

Check whether an effect targets the caster.

Save this in `kubejs/server_scripts/wand-heal.js`. Open a test world to load it. Equip a wand with vis in all six primal aspects and a tier 3 focus set to Self → Heal (Instant). Start below full health and use the wand in Survival. Check `logs/kubejs/server.log`.

## Syntax

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellEffect(event => {
  let target = event.getTarget()
  if (!target.isEntity()) return
  if (target.getEntity() === event.getCaster()) console.info('Self effect ' + event.getPart())
})
```

## What it does

The test client used a prepared wand in Survival with all research granted and natural regeneration off. The player started at 8 health. The server logged `Self effect thaumaturge:heal`. The player went from 8 to 10.5 health with natural regeneration off. The wand spent 86 centivis.
