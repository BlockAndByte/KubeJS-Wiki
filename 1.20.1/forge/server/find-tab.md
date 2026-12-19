---
title: "Find a creative tab by ID"
topic_id: core.server.find-tab
kind: guide
folders:
  - server_scripts
examples:
  - core.server.find-tab.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/find-tab.js`

```javascript
// Find a creative tab by ID.
ServerEvents.loaded(event => {
	const a = Text.clickEventOf({ action: 'suggest_command', value: '/help' })
	const b = Text.clickEventOf('copy_to_clipboard:minecraft:diamond')
	const c = Text.clickEventOf('https://minecraft.net/')
	const d = Text.of({ text: 'Help', click: a, extra: ['!'] })
	const tab = Utils.findCreativeTab('minecraft:combat')
	console.info(
		'CORE1201 click ' +
			[a.action.name(), a.value, b.action.name(), b.value, c.action.name()].join('/') +
			' END'
	)
	console.info(
		'CORE1201 styled ' +
			[
				d.string,
				d.style.clickEvent.value,
				Text.translatable('item.minecraft.diamond').string
			].join('/') +
			' END'
	)
	console.info('CORE1201 tab ' + [tab.displayName.string].join('/') + ' END')
})
```

## What it does

The display name of `Utils.findCreativeTab('minecraft:combat')` resolved to Combat on the server.
