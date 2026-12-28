---
title: "Compare short and full wand charges"
topic_id: addon.kubethaum.wand-release
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-release.example1
---

Use a Charged Self → Heal focus. Tap Use briefly, then try a partial charge and a full charge. Read the pre-cast power in the server log.

Save this in `kubejs/server_scripts/wand-release.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  if (event.getStyleName() !== 'charged') return
  console.info('Release power ' + event.getPower())
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The partial charge restored 2.625 health for 67 centivis. The full charge cost 86 centivis. A one-tick tap produced no pre-cast message and spent no vis. Holding for six client ticks produced a weaker heal and spent less vis than the full charge. Holding for 24 ticks restored 3.25 health at power 1.5. These durations apply to the tested focus.
