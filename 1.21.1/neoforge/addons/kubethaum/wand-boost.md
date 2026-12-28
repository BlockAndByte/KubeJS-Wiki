---
title: "Double healing power with an off-hand emerald"
topic_id: addon.kubethaum.wand-boost
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-boost.example1
---

Use an emerald in the off hand to boost only the Heal spell part.

Save this in `kubejs/server_scripts/wand-boost.js`. Open a test world to load it. Equip a wand with vis in all six primal aspects and a tier 3 focus set to Self → Heal (Instant). Start below full health and use the wand in Survival. Compare with an empty off hand. This rule applies to all matching casts while the script is installed.

## Syntax

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.setPower(power)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `power` | `event.getPower() * 2` | New spell power. |

## Example

```javascript
ThaumaturgeEvents.spellEffect(event => {
  if (String(event.getPart()) !== 'thaumaturge:heal') return
  if (event.getCaster().getOffhandItem().id !== 'minecraft:emerald') return
  event.setPower(event.getPower() * 2)
  console.info('Healing boosted')
})
```

## What it does

The test client used a prepared wand in Survival with all research granted and natural regeneration off. The player started at 8 health. The heal restored 4 health with an emerald and 2.5 with an empty off hand. Both casts spent 86 centivis.
