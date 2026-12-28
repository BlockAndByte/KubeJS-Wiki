---
title: "Change the power of a spell effect"
topic_id: addon.kubethaum.spell-effect
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-effect.example1
---

Adjust an effect when it reaches a target.

Save this in `kubejs/server_scripts/spell-effect.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellEffect(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.setPower(power)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `power` | `event.getPower() * 2` | New spell power. |

## Example

```javascript
ThaumaturgeEvents.spellEffect(event => {
  event.setPower(event.getPower() * 2)
})
```

## What it does

The effect carried power 3 before the callback and 6 afterward.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
