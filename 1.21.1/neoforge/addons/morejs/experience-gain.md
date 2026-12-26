---
title: "Double positive experience gains"
topic_id: addon.morejs.experience-gain
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.experience-gain.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_experience-gain.js`. Restart Minecraft.

## Syntax

`MoreJS.playerXpChange(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Handles changes to a player’s experience points. |

`MoreJS.playerXpChange(callback)` exposes the signed point change through `event.amount`. Only positive amounts pass the condition.

## Example

```javascript
// Double positive experience gains and leave deductions alone.
MoreJS.playerXpChange(event => {
	if (event.amount > 0) event.amount *= 2
})
```

## What it does

A gain of three points became six. Removing one point then left a net gain of five.
