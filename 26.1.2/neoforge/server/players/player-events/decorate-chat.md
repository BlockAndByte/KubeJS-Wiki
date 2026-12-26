---
title: Decorate a chat component
topic_id: core.server.decorate-chat
kind: guide
folders:
  - server_scripts
examples:
  - core.server.decorate-chat.example
section: Server scripts
related:
  - core.server.chat
  - core.server.clone
  - core.server.respawn
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.decorateChat(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.decorateChat` fires. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'[decorateChat] ' + event.message` | Content of the new text component. |

`Text.of('[decorateChat] ' + event.message)` Prefixes the message with [decorateChat] and creates a text component.

## Example

```javascript
// Handle PlayerEvents.decorateChat with the callback below.
PlayerEvents.decorateChat(event => {
	// Set component using the values below.
	event.component = Text.of('[decorateChat] ' + event.message)
	console.info(
		'decorateChat ' +
			event.username +
			' ' +
			event.message +
			' ' +
			event.component.string
	)
})
```

## What it does

Sets the component during decoration and reads it back with the `[decorateChat]` prefix. The original message text remains available.
