---
title: "Redirect a missed spell to its caster"
topic_id: addon.kubethaum.spell-miss
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-miss.example1
---

Use this only in a test world with harmless spells. This affects every single-target miss and can redirect harmful effects to the caster.

Save this in `kubejs/server_scripts/spell-miss.js`. Open a test world to load it.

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
  let targets = event.getTargets()
  if (targets.size() !== 1) return
  let hit = targets.getAll().get(0)
  if (!hit.isMiss()) return
  let caster = event.getCaster()
  if (!caster) return
  targets.clear()
  // Use the caster as the target and preserve the incoming direction.
  targets.addEntity(caster, hit.getDirection())
})
```

## What it does

The miss became an entity hit on the caster. A block hit remained a block hit.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
