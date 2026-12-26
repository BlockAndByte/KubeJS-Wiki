---
title: Create a named player head
topic_id: core.server.stack-head
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-head.example
section: Server scripts
related:
  - core.server.stack-head-hash
  - core.server.stack-head-base64
  - core.server.stack-head-url
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Item.playerHead(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'Steve'` | Name used to identify the entry. |

`head.toItemString()`

`Item.playerHead(name)` creates a stack for the supplied profile name. Inspect `toItemString()` for the stored data.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create a player head for Steve.
	const head = Item.playerHead('Steve')
	console.info('stack-head ' + (head.id + ' / ' + head.toItemString()))
})
```

## What it does

Creates a player head whose profile stores the name `Steve`. The script logs the stack without giving it to a player.
