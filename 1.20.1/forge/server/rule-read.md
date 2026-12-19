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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/rule-read.js`

```javascript
// Read typed game rules.
ServerEvents.loaded(event => {
	const rules = event.server.gameRules
	const old = rules.kjs$getString('keepInventory')
	const speed = rules.kjs$getInt('randomTickSpeed')
	// Read typed game rules.
	rules.set('keepInventory', 'true')
	// Read typed game rules.
	rules.set('randomTickSpeed', '7')
	const flag = rules.kjs$getBoolean('keepInventory')
	const now = rules.kjs$getInt('randomTickSpeed')
	const wrong = rules.kjs$getBoolean('randomTickSpeed')
	// Read typed game rules.
	rules.set('keepInventory', old)
	// Read typed game rules.
	rules.set('randomTickSpeed', String(speed))
	// Read typed game rules.
	rules.set('missingRule', 'true')
	console.info(
		'CORE1201 rule ' +
			[
				flag,
				now,
				wrong,
				rules.kjs$getString('keepInventory') === old,
				rules.kjs$getInt('randomTickSpeed') === speed
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 unknown ' +
			[
				rules.get('missingRule') == null,
				rules.kjs$getBoolean('missingRule'),
				rules.kjs$getInt('missingRule'),
				rules.kjs$getString('missingRule') === ''
			].join('/') +
			' END'
	)
})
```

## What it does

Use `rules.kjs$getInt('randomTickSpeed')` for the integer and `rules.kjs$getBoolean('keepInventory')` for the switch. After setting randomTickSpeed to 7 the integer getter returned 7 and the Boolean getter returned false. For an unknown name, `rules.get()` with that name returned null and the typed readers returned zero, false and an empty string.
