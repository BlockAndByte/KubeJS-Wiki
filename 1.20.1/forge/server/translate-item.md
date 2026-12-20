---
title: "Look up a translated item name"
topic_id: core.server.translate-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.translate-item.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/translate-item.js`

```javascript
// Look up a translated item name.
ServerEvents.loaded(event => {
	const a = Text.clickEventOf({ action: 'suggest_command', value: '/help' })
	const b = Text.clickEventOf('copy_to_clipboard:minecraft:diamond')
	const c = Text.clickEventOf('https://minecraft.net/')
	const d = Text.of({ text: 'Help', click: a, extra: ['!'] })
	const tab = Utils.findCreativeTab('minecraft:combat')
	console.info(
		'click ' +
			[a.action.name(), a.value, b.action.name(), b.value, c.action.name()].join('/')
	)
	console.info(
		'styled ' +
			[
				d.string,
				d.style.clickEvent.value,
				Text.translatable('item.minecraft.diamond').string
			].join('/')
	)
	console.info('tab ' + [tab.displayName.string].join('/'))
})
```

## What it does

The server resolved `Text.translatable('item.minecraft.diamond').string` to Diamond in English.
