---
title: "Toggle text styles"
topic_id: core.server.format-text
kind: guide
folders:
  - server_scripts
examples:
  - core.server.format-text.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/format-text.js`

## Syntax

`Text.literal(name).bold().italic().underlined().strikethrough().obfuscated()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'Hello'` | Name used to identify the entry. |

`msg.bold(enabled).italic(enabled).underlined(enabled).strikethrough(enabled).obfuscated(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `bold.enabled` | `false` | Enables or disables bold lettering. |
| `italic.enabled` | `false` | Enables or disables italic lettering. |
| `underlined.enabled` | `false` | Controls the line beneath the text. |
| `strikethrough.enabled` | `false` | Controls the line through the text. |
| `obfuscated.enabled` | `false` | Controls whether the characters appear scrambled. |

`component.bold(false)` turns bold off. Omit the argument to enable it.

## Example

```javascript
// Toggle text styles.
ServerEvents.loaded(event => {
	// Enable the five styles.
	const msg = Text.literal('Hello')
		.bold()
		.italic()
		.underlined()
		.strikethrough()
		.obfuscated()
	// Save the enabled style for comparison.
	const active = msg.style
	// Disable each style.
	const off = msg
		.bold(false)
		.italic(false)
		.underlined(false)
		.strikethrough(false)
		.obfuscated(false).style
	// Attach the font, insertion and hover text.
	const label = Text.of('Hi').font('minecraft:uniform').insertion('insert').hover('note')
	// List the named colors.
	const colors = [
		'black',
		'darkBlue',
		'darkGreen',
		'darkAqua',
		'darkRed',
		'darkPurple',
		'gold',
		'gray',
		'darkGray',
		'blue',
		'green',
		'aqua',
		'red',
		'lightPurple',
		'yellow',
		'white'
	]
	// Compare the instance and static color helpers.
	const same = colors.every(
		k =>
			Text.of('name')[k]().style.color.serialize() ===
			Text[k]('name').style.color.serialize()
	)
	function action(c) {
		return c.style.clickEvent.action.name()
	}
	console.info(
		'styles ' +
			[
				active.isBold(),
				active.isItalic(),
				active.isUnderlined(),
				active.isStrikethrough(),
				active.isObfuscated()
			].join('/')
	)
	console.info(
		'clear ' +
			[
				off.isBold(),
				off.isItalic(),
				off.isUnderlined(),
				off.isStrikethrough(),
				off.isObfuscated()
			].join('/')
	)
	console.info(
		'extra ' +
			[
				label.style.font,
				label.style.insertion,
				label.style.hoverEvent.action.name,
				label.hasStyle(),
				label.hasSiblings()
			].join('/')
	)
	console.info(
		'colors ' +
			[same, Text.of('abc').red().noColor().style.color == null].join('/')
	)
	console.info(
		'click ' +
			[
				action(Text.of('a').clickRunCommand('/list')),
				action(Text.of('b').clickSuggestCommand('/list')),
				action(Text.of('c').clickCopy('ok')),
				action(Text.of('d').clickChangePage('2')),
				action(Text.of('e').clickOpenUrl('https://kubejs.com/')),
				action(Text.of('f').clickOpenFile('readme.txt'))
			].join('/')
	)
})
```

For bold gold text with italics turned off, replace `Text.of('Hi')` with `Text.of('Hi').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Calling `bold()`, `italic()`, `underlined()`, `strikethrough()` and `obfuscated()` enabled their style flags. Passing false to the same methods disabled them.
