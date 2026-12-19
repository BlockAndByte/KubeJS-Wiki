---
title: "Apply a custom string rule"
topic_id: core.startup.filtered-string
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.filtered-string.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/filtered-string.js`

```javascript
// Apply a custom string rule.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	function accepts(comp, value) {
		try {
			// Apply a custom string rule.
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
				// Apply a custom string rule.
				accepts(c.anyString(), ''),
				// Apply a custom string rule.
				accepts(c.nonEmptyString(), ''),
				// Apply a custom string rule.
				accepts(c.nonEmptyString(), ' '),
				// Apply a custom string rule.
				accepts(c.nonBlankString(), ' '),
				// Apply a custom string rule.
				accepts(c.nonBlankString(), 'apple')
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 id ' +
			[
				// Apply a custom string rule.
				accepts(c.id(), 'minecraft:apple'),
				// Apply a custom string rule.
				accepts(c.id(), 'Bad Name'),
				// Apply a custom string rule.
				accepts(custom, 'yes'),
				// Apply a custom string rule.
				accepts(custom, 'no')
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 flag ' +
			[
				// Apply a custom string rule.
				c.bool().read(null, true),
				// Apply a custom string rule.
				c.bool().read(null, false),
				// Apply a custom string rule.
				c.character().read(null, 'AB')
			].join('/') +
			' END'
	)
})
```

## What it does

The component returned by `event.components.filteredString({error:'expected yes', filter:s=>String(s)==='yes'})` accepted yes and rejected no.
