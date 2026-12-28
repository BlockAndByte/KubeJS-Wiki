---
title: "Redirect a healing bolt from a cow to yourself"
topic_id: addon.kubethaum.wand-route
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-route.example1
---

Cast an Instant Bolt → Heal spell at an injured cow with an apple in your off hand. Remove the apple and cast again. When the first target at the Heal node is a cow, the rule replaces the entire target list with the caster. It also applies to other spells that reach this node.

Save this in `kubejs/server_scripts/wand-route.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellNode(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`targets.addEntity(recipient, hitDirection)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipient` | `caster` | Entity to target when the spell misses. |
| `hitDirection` | `hit.getDirection()` | Direction vector from the original miss. |

## Example

```javascript
ThaumaturgeEvents.spellNode(event => {
  if (String(event.getPart()) !== 'thaumaturge:heal') return
  let caster = event.getCaster()
  if (!caster || caster.getOffhandItem().id !== 'minecraft:apple') return
  let targets = event.getTargets()
  if (targets.size() === 0) return
  let hit = targets.getAll().get(0)
  if (!hit.isEntity() || String(hit.getEntity().type) !== 'minecraft:cow') return
  targets.clear()
  // Retain the bolt direction and make the caster the only target.
  targets.addEntity(caster, hit.getDirection())
  console.info('Routed healing')
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. With the apple, the player gained 2.5 health and the cow stayed at 3. Without the apple, the cow gained 2.5 health and the player stayed at 10.5.
