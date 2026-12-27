---
title: "Give an item a formatted name"
topic_id: core.startup.formatted-item-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.formatted-item-name.example1
---

Save this in `kubejs/startup_scripts/formatted-item-name.js`. Restart the server.

## Syntax

`event.create(id).formattedDisplayName(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'lamp'` | Registry name for the new entry. |
| `text` | `Text.gold('Brass Lamp')` | Text to display. |

`event.create(id).formattedDisplayName().displayName(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'lantern'` | Registry name for the new entry. |
| `text` | `'Old Lantern'` | Name shown in game for the registered entry. |

`.formattedDisplayName(text)` supplies styled text directly. The lantern uses the no-argument form followed by `displayName`.

## Example

```javascript
// Register items at startup.
StartupEvents.registry('item',event=>{
	// Create a lamp with a formatted text component for its name.
	const lamp=event.create('lamp').formattedDisplayName(Text.gold('Brass Lamp'))
	// Enable the override first and then give the lantern a name.
	event.create('lantern').formattedDisplayName().displayName('Old Lantern')
})
```

### Example with optional settings

Replace `event.create('lamp')` with the following expression. Keep the rest of the chain in place.

`event.create('lamp').rarity('rare').fireResistant().glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The client showed Brass Lamp and Old Lantern even with language entries naming them Language Lamp and Language Lantern. Both forms took precedence.
