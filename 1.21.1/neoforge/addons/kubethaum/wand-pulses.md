---
title: "Log each pulse of a channeled wand"
topic_id: addon.kubethaum.wand-pulses
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-pulses.example1
---

Hold Use with a Channeled Self → Heal focus for about a second. Watch the server log while holding the wand and after releasing it.

Save this in `kubejs/server_scripts/wand-pulses.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCasted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellCasted(event => {
  if (event.getStyleName() !== 'channeled') return
  console.info('Channel pulse ' + event.getFocus().id)
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. A 24-tick hold produced six pulses, restored about 8.16 health and spent 96 centivis. The server logged multiple pulses while the player held Use. Health rose and vis fell before release. Both values stayed steady over a further 20 ticks after release.
