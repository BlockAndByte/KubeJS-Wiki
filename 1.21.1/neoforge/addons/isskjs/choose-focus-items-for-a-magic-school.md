---
title: "Choose focus items for a magic school"
topic_id: addon.isskjs.choose-focus-items-for-a-magic-school
kind: guide
addon_id: isskjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.isskjs.choose-focus-items-for-a-magic-school.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/startup_scripts/isskjs_choose-focus-items-for-a-magic-school.js`. Restart Minecraft.

## Syntax

`event.create(id).setName(name).setDefaultFocusTag(id).addFocusItems(item).addFocusItemTags(tag).setPowerAttribute(powerAttribute).setResistanceAttribute(resistanceAttribute).setDefaultCastSound(defaultCastSound).setDamageType(damageType).requiresLearning().disableLooting()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:embers'` | Registry name for the new entry. |
| `name` | `Text.of('Embers')` | Name used to identify the entry. |
| `setDefaultFocusTag.id` | `'kubejs:ember_focus'` | Identifies the entry. |
| `item` | `'minecraft:blaze_rod'` | Item or stack to use. |
| `tag` | `'minecraft:logs'` | Identifies the tag. |
| `powerAttribute` | `'irons_spellbooks:fire_spell_power'` | Attribute that scales the school’s spell power. |
| `resistanceAttribute` | `'irons_spellbooks:fire_magic_resist'` | Attribute used to resist spells from this school. |
| `defaultCastSound` | `'minecraft:block.fire.ambient'` | Sound used when a spell supplies no cast sound of its own. |
| `damageType` | `'minecraft:in_fire'` | Damage type associated with this school. |

`setDefaultFocusTag(id)` selects the focus tag. `addFocusItems(item)` adds a specific item. `addFocusItemTags(tag)` includes a tag of items.

## Example

```javascript
// Register a magic school with a custom focus tag.
StartupEvents.registry('irons_spellbooks:schools', event => {
	// Give the school an ID and configure its focus items.
	event.create('kubejs:embers')
		.setName(Text.of('Embers'))
		.setDefaultFocusTag('kubejs:ember_focus')
		.addFocusItems('minecraft:blaze_rod')
		.addFocusItemTags('minecraft:logs')
		.setPowerAttribute('irons_spellbooks:fire_spell_power')
		.setResistanceAttribute('irons_spellbooks:fire_magic_resist')
		.setDefaultCastSound('minecraft:block.fire.ambient')
		.setDamageType('minecraft:in_fire')
		.requiresLearning()
		.disableLooting()
})
```

For bold gold text with italics turned off, replace `Text.of('Embers')` with `Text.of('Embers').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The Embers school accepted a blaze rod and an oak log as focuses and rejected a stick. The registered damage type was `minecraft:in_fire`. Learning and loot effects were not exercised.
