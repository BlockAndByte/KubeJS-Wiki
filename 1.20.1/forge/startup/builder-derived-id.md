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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/builder-derived-id.js`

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
				// Derive an ID from a registry entry.
				gem.newID('cut_', '_piece'),
				// Derive an ID from a registry entry.
				gem.newID('', '')
			].join('/') +
			' END'
	)
})
```

## What it does

On the gem builder, `newID('cut_', '_piece')` returned `kubejs:cut_gem_piece`. Empty prefix and suffix strings returned the original `kubejs:gem` ID. Passing empty strings to `newID()` preserved the ID. With `raw_` and `_2`, the path `spring_token` became `raw_spring_token_2` in the same namespace.
