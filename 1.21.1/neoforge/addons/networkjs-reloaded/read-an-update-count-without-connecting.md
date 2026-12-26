---
title: "Read an update count without connecting"
topic_id: addon.networkjs-reloaded.read-an-update-count-without-connecting
kind: guide
addon_id: networkjs-reloaded
section: Addons
folders:
  - server_scripts
examples:
  - addon.networkjs-reloaded.read-an-update-count-without-connecting.example1
---

Requires [NetworkJS-Reloaded 1.2.0](overview.md).

Save this in `kubejs/server_scripts/networkjs-reloaded_read-an-update-count-without-connecting.js`. Restart Minecraft.

## Syntax

`PostgresResult.okUpdate(count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `count` | `4` | Number of entries or units. |

`PostgresResult.okUpdate(count)` creates a local result with the supplied update count.

## Example

```javascript
// Check a result without opening a database connection.
ServerEvents.loaded(event => {
	// Simulate an update that affected four rows.
	const result = PostgresResult.okUpdate(4)
	if (result.isOk()) console.info('Rows changed: ' + result.updateCount)
})
```

## What it does

The example logged four changed rows. It creates a sample result in memory and sends no query. A separate failed result preserved its error message.
