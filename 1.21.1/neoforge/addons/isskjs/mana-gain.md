---
title: "Detect the first increase in mana"
topic_id: addon.isskjs.mana-gain
kind: guide
addon_id: isskjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.isskjs.mana-gain.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/server_scripts/isskjs_mana-gain.js`. Restart Minecraft.

## Syntax

`ISSEvents.changeMana(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ISSEvents.changeMana` fires. |

`ISSEvents.changeMana(callback)` exposes `oldMana` and `newMana`. The flag limits logging to the first increase across all players since script load.

## Example

```javascript
// Watch for the first increase in mana after the server starts.
let loggedMana = false

// Read both mana amounts from the spell event.
ISSEvents.changeMana(event => {
	if (loggedMana || event.newMana <= event.oldMana) return
	loggedMana = true
	console.info('Mana increased for ' + event.player.username)
})
```

## What it does

The player regenerated mana after it was emptied. The server logged one increase with the player’s name.
