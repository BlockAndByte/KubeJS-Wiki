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

`kubejs/startup_scripts/filtered-string.js`

## Syntax

`c.filteredString(filteredString)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filteredString` | `{ error: 'expected yes', filter: s => String(s) === 'yes' }` | Validation rules and error message for the string component. |

Set the message in `error` and supply a function in `filter`. The last two values on the `id` line show whether `yes` and `no` passed.

## Example

```javascript
// Apply a custom string rule.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	function accepts(comp, value) {
		try {
			// Apply a custom string rule.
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
			].join('/')
	)
	console.info(
		'id ' +
			[
				// Apply a custom string rule.
				accepts(c.id(), 'minecraft:apple'),
				// Apply a custom string rule.
				accepts(c.id(), 'Bad Name'),
				// Apply a custom string rule.
				accepts(custom, 'yes'),
				// Apply a custom string rule.
				accepts(custom, 'no')
			].join('/')
	)
	console.info(
		'flag ' +
			[
				// Apply a custom string rule.
				c.bool().read(null, true),
				// Apply a custom string rule.
				c.bool().read(null, false),
				// Apply a custom string rule.
				c.character().read(null, 'AB')
			].join('/')
	)
})
```

## What it does

The component returned by `event.components.filteredString({error:'expected yes', filter:s=>String(s)==='yes'})` accepted yes and rejected no.
