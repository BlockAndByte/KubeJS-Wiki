---
title: "Read the cost of inscribing a spell"
topic_id: addon.kubethaum.spell-inscribe
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-inscribe.example1
---

Read complexity and experience cost from the inscription summary.

Save this in `kubejs/server_scripts/spell-inscribe.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellInscribe(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellInscribe(event => {
  console.info('Inscription ' + event.getComplexity() + ' ' + event.getXp())
})
```

## What it does

The supplied summary logged complexity 12 and XP cost 4.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
