---
title: Normalize event names
topic_id: core.server.string-event
kind: guide
folders:
  - server_scripts
examples:
  - core.server.string-event.example
section: Server scripts
related:
  - core.server.util-regex
  - core.server.string-number
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`StringUtils.stripIdForEvent(stripIdForEvent)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stripIdForEvent` | `'minecraft:diamond_hoe'` | Identifier to convert to an event name by replacing the namespace separator with a dot. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'string-event ' +
			(StringUtils.stripIdForEvent('minecraft:diamond_hoe') +
				' ' +
				StringUtils.stripEventName('PlayerEvents.loggedIn') +
				' ' +
				StringUtils.getUniqueId({ item: 'minecraft:stick' }))
	)
})
```

## What it does

Replaces the ID separator with a dot, leaves `PlayerEvents.loggedIn` unchanged, and prints an ID generated from the supplied JSON.
