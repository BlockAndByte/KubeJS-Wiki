---
title: "Check the spell level before casting"
topic_id: addon.isskjs.check-the-spell-level-before-casting
kind: guide
addon_id: isskjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.isskjs.check-the-spell-level-before-casting.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/startup_scripts/isskjs_check-the-spell-level-before-casting.js`. Restart Minecraft.

## Syntax

`checkPreCastConditions(callback)` expects a boolean. `onPreCast(callback)` handles the start of a cast.

## Example

```javascript
// Restrict a practice spell to its second level.
StartupEvents.registry('irons_spellbooks:spells', event => {
	// Create a two-level fire spell.
	event.create('kubejs:signal_fire')
		.setSchool('irons_spellbooks:fire')
		.setMinRarity('common')
		.setMaxLevel(2)
		.setCastType('long')
		.setCastTime(20)
		.checkPreCastConditions(context => {
			return context.spellLevel == 2 && context.spell != null &&
				context.entity.level == context.level && context.playerMagicData != null
		})
		.onPreCast(context => {
			if (context.playerMagicData && context.entity.level == context.level) {
				context.entity.addTag('fire_' + context.spellLevel)
			}
		})
		// Receive the spell level and caster, then return a list of tooltip lines.
		.setUniqueInfo((level, caster) => [Text.of('Fire level ' + level)])
		.setStartSound('minecraft:block.note_block.bell')
		.setFinishSound('minecraft:block.note_block.chime')
})
```

## What it does

The server condition returned false for level one and true for level two. Calling the pre-cast hook at level two added the `fire_2` tag. Both sound IDs were checked without listening to audio.
