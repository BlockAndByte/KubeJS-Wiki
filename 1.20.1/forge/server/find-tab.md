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

`kubejs/server_scripts/find-tab.js`

## Syntax

`Utils.findCreativeTab(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:combat'` | Identifies the entry. |

`Utils.findCreativeTab(id)` resolves a tab by its resource ID. Look for the `tab` log line.

## Example

```javascript
// Find a creative tab by ID.
ServerEvents.loaded(event => {
	// Prepare a command suggestion.
	const a = Text.clickEventOf({ action: 'suggest_command', value: '/help' })
	// Prepare a clipboard action.
	const b = Text.clickEventOf('copy_to_clipboard:minecraft:diamond')
	// Create the URL action.
	const c = Text.clickEventOf('https://minecraft.net/')
	// Attach the suggestion to Help.
	const d = Text.of({ text: 'Help', click: a, extra: ['!'] })
	// Resolve the Combat tab.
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

The display name of `Utils.findCreativeTab('minecraft:combat')` resolved to Combat on the server.
