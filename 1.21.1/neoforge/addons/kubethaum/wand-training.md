---
title: "Award one theory point per instant cast"
topic_id: addon.kubethaum.wand-training
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-training.example1
---

Start with an empty wand and an Instant Self → Heal focus. Try once, refill the wand and cast twice more. This awards repeatable points for instant casts, so use it in a test world.

Save this in `kubejs/server_scripts/wand-training.js`. Open a test world to load it. Use a wand without vis for the first attempt and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCasted(callback)`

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
ThaumaturgeEvents.spellCasted(event => {
  if (event.getStyleName() !== 'instant') return
  let player = event.getEntity()
  // Award a raw theory point after an instant cast.
  ThaumProgress.addKnowledge(player, 'theory', 'thaumaturge:alchemy', 1)
  console.info('Instant cast training')
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. A separate Instant Bolt test awarded a point for a sky miss and another for healing a cow. To exclude misses, [check the Heal target](wand-practice.md). The empty wand gave no points. Two funded casts raised the balance from zero to one and then two. This rewards casting even when the script makes no check for a successful hit.
