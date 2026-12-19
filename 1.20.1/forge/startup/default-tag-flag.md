---
title: "Check whether a registry has default tags"
topic_id: core.startup.default-tag-flag
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.default-tag-flag.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/default-tag-flag.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('item', event => {
	const R = Java.loadClass('dev.latvian.mods.kubejs.registry.RegistryInfo')
	const b = event.create('oak_token')
	const info = b.getRegistryType()
	const before = info.hasDefaultTags
	b.tag('kubejs:materials')
	console.info(
		'CORE1201 flags ' +
			[
				before,
				info.hasDefaultTags,
				info.languageKeyPrefix,
				R.MOB_EFFECT.languageKeyPrefix,
				info.autoWrap,
				R.CUSTOM_STAT.autoWrap,
				R.BLOCK.autoWrap
			].join('/') +
			' END'
	)
})
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const required = c.anyString().key('name').exclude()
	const optional = c.anyString().key('kind').optional('wood').exclude()
	console.info(
		'CORE1201 keys ' +
			[
				required.excluded,
				required.includeInAutoConstructors(),
				optional.excluded,
				optional.includeInAutoConstructors()
			].join('/') +
			' END'
	)
})
```

## What it does

Calling `builder.tag()` changed `builder.getRegistryType().hasDefaultTags` from false to true for the item registry. After data loading, the new ingredient tag matched the registered item. This flag applies to the registry as a whole.
