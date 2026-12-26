---
title: "Read typed game rules"
topic_id: core.server.rule-read
kind: guide
folders:
  - server_scripts
examples:
  - core.server.rule-read.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/rule-read.js`

## Syntax

`rules.kjs$getInt(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'randomTickSpeed'` | Name used to identify the entry. |

`rules.kjs$getInt(name)` reads a numeric rule. Use `kjs$getBoolean` for flags. The example temporarily changes and restores two rules.

## Example

```javascript
// Read typed game rules.
ServerEvents.loaded(event => {
	// Get the game rules.
	const rules = event.server.gameRules
	// Save the original inventory rule.
	const old = rules.kjs$getString('keepInventory')
	// Save the current tick speed.
	const speed = rules.kjs$getInt('randomTickSpeed')
	// Read typed game rules.
	rules.set('keepInventory', 'true')
	// Read typed game rules.
	rules.set('randomTickSpeed', '7')
	// Read the updated flag.
	const flag = rules.kjs$getBoolean('keepInventory')
	// Read the updated speed.
	const now = rules.kjs$getInt('randomTickSpeed')
	// Try the boolean accessor on a numeric rule.
	const wrong = rules.kjs$getBoolean('randomTickSpeed')
	// Read typed game rules.
	rules.set('keepInventory', old)
	// Read typed game rules.
	rules.set('randomTickSpeed', String(speed))
	// Read typed game rules.
	rules.set('missingRule', 'true')
	console.info(
		'rule ' +
			[
				flag,
				now,
				wrong,
				rules.kjs$getString('keepInventory') === old,
				rules.kjs$getInt('randomTickSpeed') === speed
			].join('/')
	)
	console.info(
		'unknown ' +
			[
				rules.get('missingRule') == null,
				rules.kjs$getBoolean('missingRule'),
				rules.kjs$getInt('missingRule'),
				rules.kjs$getString('missingRule') === ''
			].join('/')
	)
})
```

## What it does

Use `rules.kjs$getInt('randomTickSpeed')` for the integer and `rules.kjs$getBoolean('keepInventory')` for the switch. After setting randomTickSpeed to 7 the integer getter returned 7 and the Boolean getter returned false. For an unknown name, `rules.get()` with that name returned null and the typed readers returned zero, false and an empty string.
