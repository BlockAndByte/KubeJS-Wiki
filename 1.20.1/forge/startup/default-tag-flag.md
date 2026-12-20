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

`kubejs/startup_scripts/default-tag-flag.js`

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

Calling `builder.tag()` changed `builder.getRegistryType().hasDefaultTags` from false to true for the item registry. After data loading, the new ingredient tag matched the registered item. This flag applies to the registry as a whole.
