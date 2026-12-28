---
title: "Log the creature healed by a bolt"
topic_id: addon.kubethaum.wand-creature
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-creature.example1
---

Aim an Instant Bolt → Heal focus at an injured cow. Read the target type from the server log.

Save this in `kubejs/server_scripts/wand-creature.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellEffect(event => {
  if (String(event.getPart()) !== 'thaumaturge:heal') return
  let hit = event.getTarget()
  if (!hit.isEntity()) return
  console.info('Healing target ' + hit.getEntity().type)
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The cow started at 3 health and finished at 5.5. The log identified the cow. Its health rose while the player stayed at 8 health.
