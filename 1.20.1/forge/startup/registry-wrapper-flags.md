---
title: "Read automatic wrapping settings"
topic_id: core.startup.registry-wrapper-flags
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.registry-wrapper-flags.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/registry-wrapper-flags.js`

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

`RegistryInfo.ITEM.autoWrap` and `RegistryInfo.CUSTOM_STAT.autoWrap` were false. `RegistryInfo.BLOCK.autoWrap` was true. The item registry used `item` as its language key prefix and the effect registry used `effect`. On an isolated registry, `fireRegistryEvent()` delivered one additional callback. `registerObjects()` visited zero entries before a builder was added and one afterward. A `for...of` loop saw that same ID. This checks the callback and builder collection only.
