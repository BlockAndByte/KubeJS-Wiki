---
title: Change a chat component
topic_id: core.server.chat
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chat.example
section: Server scripts
related:
  - core.server.decorate-chat
  - core.server.clone
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`PlayerEvents.chat(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.chat` fires. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'[chat] ' + event.message` | Content of the new text component. |

`Text.of('[chat] ' + event.message)` Prefixes the message with [chat] and creates a text component.

## Example

```javascript
// Handle PlayerEvents.chat with the callback below.
PlayerEvents.chat(event => {
	// Set component using the values below.
	event.component = Text.of('[chat] ' + event.message)
	console.info(
		'chat ' +
			event.username +
			' ' +
			event.message +
			' ' +
			event.component.string
	)
})
```

## What it does

Sets and reads back a component prefixed with `[chat]`. This example replaces the component with plain text.

## Related tasks

- [Change the displayed message](decorate-chat.md)
- [Restrict a command](../../utilities/commands/add-a-player-command.md)
- [Allow a public command](../../utilities/commands/add-a-public-command.md)
