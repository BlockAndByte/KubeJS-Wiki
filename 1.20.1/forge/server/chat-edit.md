---
title: "Change a chat message before delivery"
topic_id: core.server.chat-edit
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chat-edit.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/chat-edit.js`

This example changes every decorated message while loaded. Use an isolated test server.

## Syntax

`event.setComponent(text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `Text.of('Second edit')` | Text to display. |

`event.setComponent(text)` changes the component during decoration. Compare the intermediate message with the final component.

## Example

```javascript
// Change a chat message before delivery.
PlayerEvents.chat(event => {
	console.info(
		'read ' +
			[event.component.string, typeof event.setMessage].join('/')
	)
})
// Edit during chat decoration.
PlayerEvents.decorateChat(event => {
	// Read the original component.
	const orig = event.component.string
	// Apply the first edit.
	event.setMessage(Text.of('First edit'))
	// Read the intermediate message.
	const now = event.message
	// Supply the final component.
	event.setComponent(Text.of('Second edit'))
	console.info('message ' + [orig, now, event.component.string].join('/'))
})
```

For bold gold text with italics turned off, replace `Text.of('First edit')` with `Text.of('First edit').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

During decoration, `event.setMessage(Text.of('First edit'))` changed the text read back from the event. Calling `event.setComponent(Text.of('Second edit'))` replaced it again. The subsequent chat handler received Second edit.

## Issues

> Despite the event type listed in the declaration, `PlayerEvents.chat` received an object without a setMessage method. Use `PlayerEvents.decorateChat` to edit the text.
