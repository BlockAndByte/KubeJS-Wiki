---
title: "Read the difference between two mana values"
topic_id: addon.isskjs.read-the-difference-between-two-mana-values
kind: guide
addon_id: isskjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.isskjs.read-the-difference-between-two-mana-values.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/server_scripts/isskjs_read-the-difference-between-two-mana-values.js`. Restart Minecraft.

## Syntax

`oldMana` and `newMana` give the starting and proposed amounts. Subtract the old amount from the new one.

## Example

```javascript
// Inspect a proposed mana change without spending the player's mana.
PlayerEvents.loggedIn(event => {
	// Load the mana data type.
	const Data = Java.loadClass('io.redspace.ironsspellbooks.api.magic.MagicData')
	// Load the original event.
	const Change = Java.loadClass('io.redspace.ironsspellbooks.api.events.ChangeManaEvent')
	// Load the scripting wrapper.
	const Wrap = Java.loadClass('com.squoshi.irons_spells_js.event.ChangeManaEventJS')
	// Supply a player, separate mana data, original mana and proposed mana.
	const sample = new Wrap(new Change(event.player, new Data(), 20, 15))
	console.info('Mana difference: ' + (sample.newMana - sample.oldMana))
})
```

## What it does

A proposed change from 20 to 15 produced −5. The example uses separate mana data.
