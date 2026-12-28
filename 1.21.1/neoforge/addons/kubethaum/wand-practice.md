---
title: "Award theory when Heal targets an entity"
topic_id: addon.kubethaum.wand-practice
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-practice.example1
---

Aim an Instant Bolt → Heal focus into open sky and then at an injured cow. The callback rewards each matching effect on an entity. It does not check how much health the target actually recovers.

Save this in `kubejs/server_scripts/wand-practice.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`ThaumProgress.addKnowledge(player, type, category, points)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `type` | `'theory'` | Kind of knowledge. |
| `category` | `'thaumaturge:alchemy'` | Research category ID. |
| `points` | `1` | Raw knowledge points. |

## Example

```javascript
ThaumaturgeEvents.spellEffect(event => {
  if (String(event.getPart()) !== 'thaumaturge:heal') return
  if (!event.getTarget().isEntity()) return
  let player = event.getCaster()
  // Reward the caster for targeting an entity with Heal.
  ThaumProgress.addKnowledge(player, 'theory', 'thaumaturge:alchemy', 1)
  console.info('Target practice')
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. Both casts consumed vis. The miss gave no points. The second cast gave the caster one point and raised the cow from 3 to 5.5 health.
