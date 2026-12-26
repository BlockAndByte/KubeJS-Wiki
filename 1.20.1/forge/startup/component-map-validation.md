---
title: "Validate a recipe map"
topic_id: core.startup.component-map-validation
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.component-map-validation.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/component-map-validation.js`

## Syntax

`c.checkEmpty(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `c.key('materials')` | Key to look up or store. |
| `value` | `c.read(null, x)` | Value to check with `checkEmpty`. |

Pass the component key and the value read from the input. An empty error string means validation succeeded.

## Example

```javascript
// Validate a recipe map.
StartupEvents.recipeSchemaRegistry(event => {
	// Choose the string component.
	const t = event.components.anyString()
	// Build an ordinary string map.
	const map = t.asMap(t)
	// Build a map of pattern symbols.
	const pattern = t.asPatternKey()
	function valid(c, x) {
		// Validate a recipe map.
		return c.checkEmpty(c.key('materials'), c.read(null, x)) === ''
	}
	// Use a boolean to check whether false counts as empty.
	const bool = event.components.bool()
	global.auditMap = [
		// Validate a recipe map.
		!valid(map, {}),
		// Validate a recipe map.
		valid(map, { metal: 'iron' }),
		// Validate a recipe map.
		!valid(pattern, {}),
		// Validate a recipe map.
		valid(pattern, { M: 'iron' }),
		// Validate a recipe map.
		valid(bool, false),
		// Validate a recipe map.
		valid(t, '')
	].join('/')
})
```

## What it does

An empty map failed checkEmpty for both asMap and asPatternKey. A single entry passed. The bool component accepted false, and anyString accepted an empty string.
