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

`kubejs/startup_scripts/registry-wrapper-flags.js`

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	const R = Java.loadClass('dev.latvian.mods.kubejs.registry.RegistryInfo')
	const b = event.create('oak_token')
	const info = b.getRegistryType()
	const before = info.hasDefaultTags
	b.tag('kubejs:materials')
	console.info(
		'flags ' +
			[
				before,
				info.hasDefaultTags,
				info.languageKeyPrefix,
				R.MOB_EFFECT.languageKeyPrefix,
				info.autoWrap,
				R.CUSTOM_STAT.autoWrap,
				R.BLOCK.autoWrap
			].join('/')
	)
})
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const required = c.anyString().key('name').exclude()
	const optional = c.anyString().key('kind').optional('wood').exclude()
	console.info(
		'keys ' +
			[
				required.excluded,
				required.includeInAutoConstructors(),
				optional.excluded,
				optional.includeInAutoConstructors()
			].join('/')
	)
})
```

## What it does

`RegistryInfo.ITEM.autoWrap` and `RegistryInfo.CUSTOM_STAT.autoWrap` were false. `RegistryInfo.BLOCK.autoWrap` was true. The item registry used `item` as its language key prefix and the effect registry used `effect`. On an isolated registry, `fireRegistryEvent()` delivered one additional callback. `registerObjects()` visited zero entries before a builder was added and one afterward. A `for...of` loop saw that same ID. This checks the callback and builder collection only.
