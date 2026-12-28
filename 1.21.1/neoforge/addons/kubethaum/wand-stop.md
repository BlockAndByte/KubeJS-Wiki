---
title: "Block wand casts while holding a book"
topic_id: addon.kubethaum.wand-stop
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-stop.example1
---

Hold a book in your off hand and use a charged wand in your main hand. Remove the book to allow casting again.

Save this in `kubejs/server_scripts/wand-stop.js`. Open a test world to load it. Equip a wand with vis in all six primal aspects and a tier 3 focus set to Self → Heal (Instant). Start below full health and use the wand in Survival. Compare with an empty off hand. This rule applies to all matching casts while the script is installed.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  if (event.getEntity().getOffhandItem().id !== 'minecraft:book') return
  console.info('Blocked wand cast')
  event.cancel()
})
```

## What it does

The test client used a prepared wand in Survival with all research granted and natural regeneration off. The player started at 8 health. With the book equipped, the player stayed at 8 health and the wand spent no vis. With an empty off hand the spell restored 2.5 health and spent 86 centivis.
