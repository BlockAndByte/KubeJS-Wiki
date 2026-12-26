---
title: "Add a spell selection option"
topic_id: addon.isskjs.add-a-spell-selection-option
kind: guide
addon_id: isskjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.isskjs.add-a-spell-selection-option.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/startup_scripts/isskjs_add-a-spell-selection-option.js`. Restart Minecraft.

## Syntax

`addSelectionOption(data, group, slot)` adds a spell choice. The fourth argument requests a position in the list.

## Example

```javascript
// Supply two spell choices for players tagged extra_slots.
ISSEvents.spellSelection(event => {
	if (!event.player.tags.contains('extra_slots')) return
	// Look up the existing Firebolt spell.
	const spell = Java.loadClass('io.redspace.ironsspellbooks.api.registry.SpellRegistry').getSpell('irons_spellbooks:firebolt')
	// Build a selection entry from a spell and its level.
	const Data = Java.loadClass('io.redspace.ironsspellbooks.api.spells.SpellData')
	// Supply level one Firebolt, the slot group and slot index.
	event.addSelectionOption(new Data(spell, 1), 'extra', 0)
	// Supply level two Firebolt, the group, slot index and requested list position.
	event.addSelectionOption(new Data(spell, 2), 'extra', 1, 0)
})
```

## What it does

The server selection manager contained level one in slot zero and level two in slot one. This check did not cast either spell.

## Issues

> The fourth argument was replaced by the current list size, so the second spell was appended even when the requested position was zero.
