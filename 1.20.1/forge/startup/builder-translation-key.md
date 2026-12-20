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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/builder-translation-key.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('item', event => {
	const lamp = event.create('lamp').formattedDisplayName(Text.gold('Brass Lamp'))
	event.create('lantern').formattedDisplayName().displayName('Old Lantern')
	const gem = event.create('gem').translationKey('custom.audit.gem')
	console.info(
		'CORE1201 keys ' +
			[
				lamp.builderTranslationKey,
				gem.builderTranslationKey,
				// Read an item builder translation key.
				gem.newID('cut_', '_piece'),
				// Read an item builder translation key.
				gem.newID('', '')
			].join('/') +
			' END'
	)
})
```

## What it does

The lamp builder returned `item.kubejs.lamp` from `builderTranslationKey`. Setting `translationKey('custom.audit.gem')` changed the gem builder's key. The custom translation resolved to Translated Gem when read directly. The gem item itself kept `item.kubejs.gem` as its description ID and displayed that untranslated key. Generating an English language map from the builder produced one entry with the assigned name. The builder returned the custom translation key.
