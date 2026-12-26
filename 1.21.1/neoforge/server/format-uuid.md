---
title: "Format a UUID without hyphens"
topic_id: core.server.format-uuid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.format-uuid.example1
---

Save this in `kubejs/server_scripts/format-uuid.js`. Restart Minecraft and open a world.

## Syntax

`UUID.toString(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `id` | Identifies the entry. |

A UUID object. The example parses a fixed identifier with a hyphen between each group.

## Example

```javascript
// Compare the two text formats for a UUID when a player joins.
PlayerEvents.loggedIn(event => {
	// Read the same example identifier on every server.
	const id = UUID.fromString('12345678-1234-5678-1234-567812345678')
	console.info(String(id))
	console.info(UUID.toString(id))
})
```

## What it does

The first log entry uses `String(id)` and keeps the hyphens. The second uses `UUID.toString(id)` and prints `12345678123456781234567812345678`. Both represent the same identifier.
