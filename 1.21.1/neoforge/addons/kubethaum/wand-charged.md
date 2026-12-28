---
title: "Read the power of a charged wand spell"
topic_id: addon.kubethaum.wand-charged
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-charged.example1
---

Set the casting style to Charged. Hold Use until the spell is fully charged, then release it. Check the KubeJS server log for the power at release.

Save this in `kubejs/server_scripts/wand-charged.js`. Open a test world to load it. Equip a wand with vis in all six primal aspects and a tier 3 focus set to Self → Heal (Charged). Start below full health and use the wand in Survival.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  if (event.getStyleName() !== 'charged') return
  console.info('Charged power ' + event.getPower())
})
```

## What it does

The test client used a prepared wand in Survival with all research granted and natural regeneration off. The player started at 8 health. The player held Use for 24 client ticks. Before release, health and vis were unchanged. Releasing the wand logged `Charged power 1.5` and restored 3.25 health and spent 86 centivis.
