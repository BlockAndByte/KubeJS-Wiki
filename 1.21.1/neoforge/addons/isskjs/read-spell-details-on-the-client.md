---
title: "Read spell details on the client"
topic_id: addon.isskjs.read-spell-details-on-the-client
kind: guide
addon_id: isskjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.isskjs.read-spell-details-on-the-client.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/startup_scripts/isskjs_read-spell-details-on-the-client.js`. Restart Minecraft.

## Syntax

`event.create(id).setSchool(school).setMaxLevel(maxLevel).setMinRarity(minRarity).setCastType(castType).setCastTime(ticks).onPreClientCast(callback).onClientCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:client_flare'` | Registry name for the new entry. |
| `school` | `'irons_spellbooks:fire'` | Spell school used by the spell. |
| `maxLevel` | `2` | Highest permitted level. |
| `minRarity` | `'common'` | Lowest rarity allowed. |
| `castType` | `'long'` | Casting behavior used when the player casts the spell. |
| `ticks` | `20` | Time in ticks to finish casting. |
| `onPreClientCast.callback` | `context => { … }` | Runs on the client before casting starts. |
| `onClientCast.callback` | `context => { … }` | Runs on the client during casting. |

`onPreClientCast(callback)` receives the casting hand and player magic data. `onClientCast(callback)` receives the cast data. Both provide the caster, world and spell level.

## Example

```javascript
// Register a spell with client callbacks before and during a cast.
StartupEvents.registry('irons_spellbooks:spells', event => {
	// Define a two-level fire spell for checking client callbacks.
	event.create('kubejs:client_flare')
		.setSchool('irons_spellbooks:fire')
		.setMaxLevel(2)
		.setMinRarity('common')
		.setCastType('long')
		.setCastTime(20)
		.onPreClientCast(context => {
			console.info('Casting hand: ' + context.hand)
		})
		.onClientCast(context => {
			console.info('Client level: ' + context.spellLevel)
		})
})
```

## What it does

Direct client dispatch reported the main hand and level two. The cast data was null for this test. This does not check delivery from another player.
