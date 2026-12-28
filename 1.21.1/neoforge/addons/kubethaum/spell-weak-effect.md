---
title: "Cancel weak spell effects"
topic_id: addon.kubethaum.spell-weak-effect
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-weak-effect.example1
---

Suppress effects with power below 2.

Save this in `kubejs/server_scripts/spell-weak-effect.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellEffect(event => {
  if (event.getPower() < 2) event.cancel()
})
```

## What it does

The effect was canceled at power 1 and allowed at power 2.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
