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

## Syntax

`Text.translatable(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'item.minecraft.diamond'` | Translation key used to find the localized text. |

`Text.translatable(key).string` reads the resolved text in the server environment.

## Example

```javascript
// Look up a translated item name.
ServerEvents.loaded(event => {
	// Suggest the help command.
	const a = Text.clickEventOf({ action: 'suggest_command', value: '/help' })
	// Create a clipboard action.
	const b = Text.clickEventOf('copy_to_clipboard:minecraft:diamond')
	// Prepare a link action.
	const c = Text.clickEventOf('https://minecraft.net/')
	// Attach the suggestion to Help.
	const d = Text.of({ text: 'Help', click: a, extra: ['!'] })
	// Look up the combat tab.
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
