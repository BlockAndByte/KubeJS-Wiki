---
title: Run code on a tick interval
topic_id: core.server.run-code-on-a-tick-interval
kind: guide
folders:
  - server_scripts
examples:
  - core.server.run-code-on-a-tick-interval.example
section: Server scripts
related:
  - core.server.server-task-again
  - core.server.server-task-ticks
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Count calls to `ServerEvents.tick` and use the remainder operator to select every twentieth tick.

## Syntax

`ServerEvents.tick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.tick` fires. |

`event.server.persistentData.putInt(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'example_elapsed_ticks'` | Name under which the value is stored. |
| `value` | `elapsedTicks` | Value stored under the specified key. |

Runs on each server tick.

`event.server.persistentData.putInt('example_elapsed_ticks', elapsedTicks)` Key, value.

## Example

```javascript
// Set the initial elapsed ticks value.
let elapsedTicks = 0
// Run this handler on each matching game tick.
ServerEvents.tick(event => {
	elapsedTicks++
	if (elapsedTicks % 20 === 0) {
		// Get the server associated with this event.
		// Key, value.
		event.server.persistentData.putInt('example_elapsed_ticks', elapsedTicks)
	}
})
```

## What it does

Writes the elapsed tick count to server persistent data at multiples of 20. The counter starts when the script loads.

[Community example that inspired this script](https://github.com/liopyu/ussr/blob/main/kubejs/server_scripts/servertick.js)
