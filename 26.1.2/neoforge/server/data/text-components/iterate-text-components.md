---
title: Read nested text components
topic_id: core.server.iterate-text-components
kind: guide
folders:
  - server_scripts
examples:
  - core.server.iterate-text-components.example
section: Server scripts
related:
  - core.server.text-translatable
  - core.server.text-iterate
  - core.server.text-icons-components
  - core.server.text-click-page
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click purple concrete with your main hand and read the server log.

## Syntax

`message.asIterable()`

`Text.of(value).asIterable()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'solo'` | Content of the new text component. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:purple_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`message.asIterable()` visits each component. Read `message.string` once if you only want the complete text.

The hand check skips offhand clicks.

## Example

```javascript
// Run the check when a player uses purple concrete.
// Match minecraft:purple_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:purple_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Build a message with a nested ending.
	const ending = Text.of('two').append(Text.of('three'))
	// Attach the ending to the first part.
	const message = Text.of('one').append(ending)
	// Collect the complete string at each position.
	const strings = []
	for (const part of message.asIterable()) strings.push(part.string)
	console.info('RESULT textparts.nested ' + strings.join('/'))
	// Check a single component as well.
	const single = []
	for (const part of Text.of('solo').asIterable()) single.push(part.string)
	console.info('RESULT textparts.single ' + single.join('/'))
	console.info('RESULT textparts.root ' + message.string)
})
```

For bold gold text with italics turned off, replace `Text.of('two')` with `Text.of('two').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

`asIterable()` visits the root and then the nested text components. Each component’s `.string` includes that component’s children. This example logs `onetwothree/twothree/three`. Joining those strings would repeat the ending. For the complete message once, call `getString()` on the root. A single component produces one entry.
