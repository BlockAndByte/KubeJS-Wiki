---
title: "Trace a missed bolt by cast ID"
topic_id: addon.kubethaum.wand-sky
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-sky.example1
---

Aim an Instant Bolt → Heal focus into open sky. Then aim at an injured cow. Match the Bolt and Heal lines by cast ID in the server log.

Save this in `kubejs/server_scripts/wand-sky.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellNode(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellNode(event => {
  let part = String(event.getPart())
  if (part === 'thaumaturge:bolt' || part === 'thaumaturge:heal') {
    console.info('Bolt trace ' + event.getCastId() + ' ' + part)
  }
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The sky shot logged Bolt alone. The second cast logged Bolt and Heal with the same ID. Both shots spent vis. Only the second restored 2.5 health to the cow. A listener on Heal alone cannot detect this sky miss.
