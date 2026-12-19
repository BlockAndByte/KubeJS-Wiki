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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/chat-edit.js`

```javascript
// Change a chat message before delivery.
PlayerEvents.chat(event => {
	console.info(
		'CORE1201 read ' +
			[event.component.string, typeof event.setMessage].join('/') +
			' END'
	)
})
PlayerEvents.decorateChat(event => {
	const orig = event.component.string
	event.setMessage(Text.of('First edit'))
	const now = event.message
	event.setComponent(Text.of('Second edit'))
	console.info('CORE1201 message ' + [orig, now, event.component.string].join('/') + ' END')
})
```

## What it does

During decoration, `event.setMessage(Text.of('First edit'))` changed the text read back from the event. Calling `event.setComponent(Text.of('Second edit'))` replaced it again. The subsequent chat handler received Second edit.

## Issues

Despite the event type listed in the declaration, `PlayerEvents.chat` received an object without a setMessage method. Use `PlayerEvents.decorateChat` to edit the text.
