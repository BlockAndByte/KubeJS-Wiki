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

`kubejs/startup_scripts/schema-string.js`

## Syntax

`c.nonBlankString()`

Check the `empty` line to see the difference between an empty string and one containing a space.

## Example

```javascript
// Validate a recipe string.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	function accepts(comp, value) {
		try {
			// Validate a recipe string.
			return String(comp.read(null, value)) === value
		} catch (e) {
			return false
		}
	}
	// Accept only the exact string yes.
	const custom = c.filteredString({
		error: 'expected yes',
		filter: s => String(s) === 'yes'
	})
	console.info(
		'empty ' +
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
			].join('/')
	)
	console.info(
		'id ' +
			[
				// Validate a recipe string.
				accepts(c.id(), 'minecraft:apple'),
				// Validate a recipe string.
				accepts(c.id(), 'Bad Name'),
				// Validate a recipe string.
				accepts(custom, 'yes'),
				// Validate a recipe string.
				accepts(custom, 'no')
			].join('/')
	)
	console.info(
		'flag ' +
			[
				// Validate a recipe string.
				c.bool().read(null, true),
				// Validate a recipe string.
				c.bool().read(null, false),
				// Validate a recipe string.
				c.character().read(null, 'AB')
			].join('/')
	)
})
```

## What it does

The `anyString` component accepted an empty string. The `nonEmptyString` component rejected an empty string but accepted one space. The `nonBlankString` component rejected that space. The ID component accepted `minecraft:apple` and rejected `Bad Name`. The character component read only the first character of `AB`.
