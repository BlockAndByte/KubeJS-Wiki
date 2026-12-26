---
title: Listen for value writes
topic_id: addon.commonjs.commonjs-watch
kind: guide
addon_id: commonjs
folders:
  - server_scripts
examples:
  - addon.commonjs.commonjs-watch.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use a temporary listener to inspect updates to a shared value.

## Syntax

`score.onChange(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(value, key) => { … }` | Receives the new value and the key that changed. |

`score.onChange(callback)` passes the value and key, in that order. Call the returned function to unsubscribe.

## Example

```javascript
// Create a shared value starting at one.
// Key, initial value.
const score = SyncValue('example_score', 1)

// Subscribe before writing to the value.
const stopWatching = score.onChange((value, key) => {
	console.info(key + ' received ' + value)
})

score.set(1)
score.set(2)
score.set(2)
stopWatching()
score.set(3)
```

## What it does

The server logs three messages with values 1, 2 and 2. Writing the same value again still triggers the callback. After unsubscribing, the final write stores 3 without another message.
