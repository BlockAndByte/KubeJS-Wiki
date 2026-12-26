---
title: Enable a potion charm
topic_id: addon.apotheosisjs.apotheosisjs-charm
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-charm.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Prepare a Swiftness charm with Apotheosis installed.

## Syntax

`ApothAffix.setCharmEnabled(stack, enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `swiftCharm` | Item stack to use. |
| `enabled` | `true` | Enables or disables the charm. |

Pass the potion ID to `ApothAffix.createPotionCharm`, then call `ApothAffix.setCharmEnabled(stack, enabled)`. Read the flag with `isCharmEnabled`.

## Example

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Create the charm and enable its effect.
	const swiftCharm = ApothAffix.createPotionCharm('minecraft:swiftness')
	// Stack, enabled.
	ApothAffix.setCharmEnabled(swiftCharm, true)
	console.info('Swiftness enabled ' + ApothAffix.isCharmEnabled(swiftCharm))
})
```

## What it does

The charm records the enabled state. The script does not equip the item or apply a potion to the player.
