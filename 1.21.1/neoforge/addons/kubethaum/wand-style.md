---
title: "Log the casting style of an equipped focus"
topic_id: addon.kubethaum.wand-style
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-style.example1
---

Cast an instant spell from a wand with a tier 3 focus. Look in the KubeJS server log for the focus ID and casting style.

Save this in `kubejs/server_scripts/wand-style.js`. Open a test world to load it. Equip a wand with vis in all six primal aspects and a tier 3 focus set to Self → Heal (Instant). Start below full health and use the wand in Survival. Check `logs/kubejs/server.log`.

## Syntax

`ThaumaturgeEvents.spellCasted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellCasted(event => {
  console.info('Wand cast ' + event.getFocus().id + ' ' + event.getStyleName())
})
```

## What it does

The test client used a prepared wand in Survival with all research granted and natural regeneration off. The player started at 8 health. The server logged `Wand cast thaumaturge:focus_3 instant` after the player used the wand.
