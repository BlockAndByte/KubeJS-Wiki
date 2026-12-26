---
title: "Create a spellbook with Fireball"
topic_id: addon.isskjs.create-a-spellbook-with-fireball
kind: guide
addon_id: isskjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.isskjs.create-a-spellbook-with-fireball.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/startup_scripts/isskjs_create-a-spellbook-with-fireball.js`. Restart Minecraft.

## Syntax

`setMaxSpellSlots(count)` sets capacity. `addSpell(id, level)` puts a spell in the book.

## Example

```javascript
// Register a spellbook with Fireball in its first slot.
StartupEvents.registry('item', event => {
	// Supply the item ID and the spellbook builder type.
	event.create('kubejs:ember_book', 'irons_spells_js:spellbook')
		.setMaxSpellSlots(4)
		// Supply the spell ID and its level.
		.addSpell('irons_spellbooks:fireball', 2)
		.setAffinitySpell('irons_spellbooks:fireball')
		// Supply the attribute ID, bonus and addition operation.
		.addAttribute('irons_spellbooks:max_mana', 25, 'add_value')
})
```

## What it does

The book had four slots and one active spell, Fireball at level two. The affinity and mana settings registered. Their effects while equipped still need testing.
