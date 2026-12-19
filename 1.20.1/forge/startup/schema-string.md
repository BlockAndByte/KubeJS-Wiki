---
title: "Validate a recipe string"
topic_id: core.startup.schema-string
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-string.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/schema-string.js`

```javascript
// Validate a recipe string.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	function accepts(comp, value) {
		try {
			// Validate a recipe string.
			return String(comp.read(null, value)) === value
		} catch (e) {
			return false
		}
	}
	const custom = c.filteredString({
		error: 'expected yes',
		filter: s => String(s) === 'yes'
	})
	console.info(
		'CORE1201 empty ' +
			[
				// Validate a recipe string.
				accepts(c.anyString(), ''),
				// Validate a recipe string.
				accepts(c.nonEmptyString(), ''),
				// Validate a recipe string.
				accepts(c.nonEmptyString(), ' '),
				// Validate a recipe string.
				accepts(c.nonBlankString(), ' '),
				// Validate a recipe string.
				accepts(c.nonBlankString(), 'apple')
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 id ' +
			[
				// Validate a recipe string.
				accepts(c.id(), 'minecraft:apple'),
				// Validate a recipe string.
				accepts(c.id(), 'Bad Name'),
				// Validate a recipe string.
				accepts(custom, 'yes'),
				// Validate a recipe string.
				accepts(custom, 'no')
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 flag ' +
			[
				// Validate a recipe string.
				c.bool().read(null, true),
				// Validate a recipe string.
				c.bool().read(null, false),
				// Validate a recipe string.
				c.character().read(null, 'AB')
			].join('/') +
			' END'
	)
})
```

## What it does

The `anyString` component accepted an empty string. The `nonEmptyString` component rejected an empty string but accepted one space. The `nonBlankString` component rejected that space. The ID component accepted `minecraft:apple` and rejected `Bad Name`. The character component read only the first character of `AB`.
