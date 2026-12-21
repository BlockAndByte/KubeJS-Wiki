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

## Syntax

`builder.getRegistryType()` exposes the registry flags. The second callback separately checks recipe keys and is independent of the item flags.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	// Load the registry metadata.
	const R = Java.loadClass('dev.latvian.mods.kubejs.registry.RegistryInfo')
	// Register an oak token.
	const b = event.create('oak_token')
	// Read the item registry metadata.
	const info = b.getRegistryType()
	// Record the flag before adding the tag.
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
// Check recipe key exclusion separately.
StartupEvents.recipeSchemaRegistry(event => {
	// Get the schema components.
	const c = event.components
	// Exclude a required name.
	const required = c.anyString().key('name').exclude()
	// Exclude a kind with a default value.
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
