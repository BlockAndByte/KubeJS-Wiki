---
title: "Count values by key"
topic_id: core.server.counting-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.counting-map.example1
---

Save this in `kubejs/server_scripts/counting-map.js`. Start the server.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`map.add(key, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'stick'` | Entry whose count increases by the supplied amount. |
| `amount` | `4` | Amount added to the current count for this key. |

Runs when the server finishes loading.

`map.add('stick', 4)` Add four to the stick key.

## Example

```javascript
// Build a count table when the server starts.
ServerEvents.loaded(event => {
	// Create an empty counting map.
	const map=Utils.newCountingMap()
	// Set the stick key to three.
	map.set('stick',3)
	// Add four to the stick key.
	map.add('stick',4)
	// Add two to the apple key.
	map.add('apple',2)
	// Read the sum of the counts.
	const total=map.totalCount
	// Read the stick count.
	const qty=map.get('stick')
	// Count distinct keys.
	const keys=map.keys.size()
	// Remove all entries.
	map.clear()
})
```

## What it does

The stick count rose from three to seven. Adding two apples brought the total to nine across two keys. Clearing the map reset its size to zero.
