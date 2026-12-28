---
title: "Inspect a spell target and caster"
topic_id: addon.kubethaum.spell-trace
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-trace.example1
---

Log the active spell part and check the entity hit before applying an effect.

Save this in `kubejs/server_scripts/spell-trace.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.isAlly(entity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entity` | `target.getEntity()` | Entity to inspect. |

## Example

```javascript
ThaumaturgeEvents.spellEffect(event => {
  let target = event.getTarget()
  if (!target.isEntity()) return
  let caster = event.getCaster()
  let same = target.getEntity() === caster
  let ally = event.isAlly(target.getEntity())
  console.info('Hit ' + event.getPart() + ' ' + same + ' ' + ally)
})
```

## What it does

The controlled hit targeted its own caster and the context classified that entity as an ally.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
