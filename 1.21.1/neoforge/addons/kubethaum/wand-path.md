---
title: "Trace the spell parts a wand executes"
topic_id: addon.kubethaum.wand-path
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-path.example1
---

Use a self-targeted healing focus. Each line in the server log identifies one spell part.

Save this in `kubejs/server_scripts/wand-path.js`. Open a test world to load it. Equip a wand with vis in all six primal aspects and a tier 3 focus set to Self → Heal (Instant). Start below full health and use the wand in Survival. Check `logs/kubejs/server.log`.

## Syntax

`ThaumaturgeEvents.spellNode(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellNode(event => {
  console.info('Wand node ' + event.getPart() + ' ' + event.getTargets().size())
})
```

## What it does

The test client used a prepared wand in Survival with all research granted and natural regeneration off. The player started at 8 health. The spell ran `thaumaturge:origin`, `thaumaturge:self` and `thaumaturge:heal` in order with one target each.
