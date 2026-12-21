---
title: Prepare a custom effect charm
topic_id: addon.apotheosisjs.apotheosisjs-charm-custom
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-charm-custom.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Build an enabled Speed charm with Apotheosis installed.

## Syntax

`ApothAffix.createCustomPotionCharm(effectId, durationTicks, amplifier, enabled)` builds a Speed charm with 300 ticks, amplifier 1 and the enabled flag set.

## Example

```javascript
// Build a custom potion charm when a player joins.
PlayerEvents.loggedIn(event => {
	// Supply the effect, duration in ticks, amplifier and enabled flag.
	// Effect ID, duration ticks, amplifier, enabled.
	const speed = ApothAffix.createCustomPotionCharm('minecraft:speed', 300, 1, true)
	console.info('Custom charm enabled ' + ApothAffix.isCharmEnabled(speed))
})
```

## What it does

The returned charm reports that it is enabled. The example checks the item state without equipping it.
