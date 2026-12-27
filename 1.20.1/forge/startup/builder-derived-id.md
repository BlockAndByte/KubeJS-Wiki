---
title: "Derive an ID from a registry entry"
topic_id: core.startup.builder-derived-id
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.builder-derived-id.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/builder-derived-id.js`

## Syntax

`gem.newID(prefix, suffix)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `prefix` | `'cut_'` | Text placed before the generated resource name. |
| `suffix` | `'_piece'` | Text appended to the generated resource name. |

`gem.newID(prefix, suffix)` adds text before and after the item path.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	// Register a lamp with a styled name.
	const lamp = event.create('lamp').formattedDisplayName(Text.gold('Brass Lamp'))
	// Set a separate name on the lantern.
	event.create('lantern').formattedDisplayName().displayName('Old Lantern')
	// Override the translation key of the gem.
	const gem = event.create('gem').translationKey('custom.audit.gem')
	console.info(
		'keys ' +
			[
				lamp.builderTranslationKey,
				gem.builderTranslationKey,
				// Derive an ID from a registry entry.
				gem.newID('cut_', '_piece'),
				// Derive an ID from a registry entry.
				gem.newID('', '')
			].join('/')
	)
})
```

### Example with optional settings

Replace `event.create('gem')` with the following expression. Keep the rest of the chain in place.

`event.create('gem').rarity('rare').fireResistant().glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

On the gem builder, `newID('cut_', '_piece')` returned `kubejs:cut_gem_piece`. Empty prefix and suffix strings returned the original `kubejs:gem` ID. Passing empty strings to `newID()` preserved the ID. With `raw_` and `_2`, the path `spring_token` became `raw_spring_token_2` in the same namespace.
