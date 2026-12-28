---
title: "Compare projectile launch and impact times"
topic_id: addon.kubethaum.wand-flight
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-flight.example1
---

Aim an Instant Projectile → Heal focus at an injured creature. Compare the server tick at launch with the one at impact.

Save this in `kubejs/server_scripts/wand-flight.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCasted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellCasted(event => {
  console.info('Launch tick ' + event.getEntity().tickCount)
})
ThaumaturgeEvents.spellEffect(event => {
  if (String(event.getPart()) !== 'thaumaturge:heal') return
  if (!event.getTarget().isEntity()) return
  console.info('Heal tick ' + event.getCaster().tickCount)
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. From six blocks away, the projectile launched at tick 46 and healed the cow at tick 54. The cow gained health after the launch callback. The two log lines use the same caster tick counter. Test one cast at a time because this logger observes every cast.
