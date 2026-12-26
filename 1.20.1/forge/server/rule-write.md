---
title: "Set and restore a game rule"
topic_id: core.server.rule-write
kind: guide
folders:
  - server_scripts
examples:
  - core.server.rule-write.example1
---

Save this in `kubejs/server_scripts/rule-write.js`. Start the server.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`rules.set(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'keepInventory'` | Key to look up or store. |
| `value` | `'true'` | Replacement value to store. |

Runs when the server finishes loading.

`rules.set('keepInventory', 'true')` Pass the rule name and true as a string.

## Example

```javascript
// Run this temporary change during server startup.
ServerEvents.loaded(event => {
	// Read the server game rules.
	const rules=event.server.gameRules
	// Save the original value as a string.
	const old=rules.kjs$getString('keepInventory')
	// Pass the rule name and true as a string.
	rules.set('keepInventory','true')
	// Read the current Boolean value.
	const flag=rules.kjs$getBoolean('keepInventory')
	// Pass the rule name and the original value to restore it.
	rules.set('keepInventory',old)
})
```

## What it does

The script turns on keepInventory, reads it back as true and restores the original value in the same callback. The setter takes a rule name and a string value.
