---
title: "Check whether a depleted wand reaches spellCast"
topic_id: addon.kubethaum.wand-dry
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-dry.example1
---

Try an Instant Self → Heal spell on an empty wand, then replenish all six primal aspects and try again. Check the server log for each attempt.

Save this in `kubejs/server_scripts/wand-dry.js`. Open a test world to load it. Use a wand without vis for the first attempt and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  console.info('Precast focus ' + event.getFocus().id)
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The empty wand returned `FAIL`. After a refill the client returned `SUCCESS`. Only the funded attempt reached the pre-cast callback. The empty wand did not heal the player. After replenishment, the same focus restored 2.5 health.
