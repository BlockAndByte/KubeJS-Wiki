---
title: "Read the configured power of a Heal node"
topic_id: addon.kubethaum.heal-setting
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.heal-setting.example1
---

Cast Instant Self → Heal with the default power, then with power set to two. Compare the values in the server log.

Save this in `kubejs/server_scripts/heal-setting.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.getSetting(setting)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `setting` | `'power'` | Setting key defined by the current spell part. |

## Example

```javascript
ThaumaturgeEvents.spellEffect(event => {
  if (String(event.getPart()) !== 'thaumaturge:heal') return
  console.info('Heal setting ' + event.getSetting('power'))
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The default Heal node reported one. A second cast with power set to two reported two. Both casts spent wand vis and healed the player.
