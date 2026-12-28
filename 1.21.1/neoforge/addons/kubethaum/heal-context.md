---
title: "Read the aspect and color of a Heal effect"
topic_id: addon.kubethaum.heal-context
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.heal-context.example1
---

Cast Instant Self → Heal and inspect the server log. The last two fields check whether the cast context and the underlying target are present.

Save this in `kubejs/server_scripts/heal-context.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellEffect(event => {
  if (String(event.getPart()) !== 'thaumaturge:heal') return
  let aspect = event.getAspect()
  let color = event.getColor()
  let context = event.getContext()
  let target = event.getTarget().unwrap()
  console.info('Heal context ' + aspect + ' ' + color + ' ' + (context != null) + ' ' + (target != null))
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The effect fired for a self heal. The player gained 2.5 health and the wand spent 86 centivis. The log showed `Heal context thaumaturge:victus 14548997 true true`.
