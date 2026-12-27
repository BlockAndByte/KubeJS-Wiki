---
title: "Read an item builder translation key"
topic_id: core.startup.builder-translation-key
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.builder-translation-key.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/builder-translation-key.js`

## Syntax

`event.create(id).translationKey(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'gem'` | Registry name for the new entry. |
| `key` | `'custom.audit.gem'` | Translation key used to find the localized text. |

`gem.translationKey(key)` overrides the generated key. Read `builderTranslationKey` to compare it with the lamp’s default.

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
				// Read an item builder translation key.
				gem.newID('cut_', '_piece'),
				// Read an item builder translation key.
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

The lamp builder returned `item.kubejs.lamp` from `builderTranslationKey`. Setting `translationKey('custom.audit.gem')` changed the gem builder's key. The custom translation resolved to Translated Gem when read directly. The gem item itself kept `item.kubejs.gem` as its description ID and displayed that untranslated key. Generating an English language map from the builder produced one entry with the assigned name. The builder returned the custom translation key.
