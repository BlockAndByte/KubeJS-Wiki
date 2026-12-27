---
title: Build a titled notification
topic_id: core.server.text-notice-title
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-notice-title.example
section: Server scripts
related:
  - core.server.text-notice-message
  - core.server.text-notice-shadow
  - core.server.text-notice-icon
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Text.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Garden'` | Content of the new text component. |

Runs when the server finishes loading.

`Notification.ofTitle(Text.of('Garden'), Text.of('Ready'))` Title, text.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Title, text.
	const note = Notification.ofTitle(Text.of('Garden'), Text.of('Ready'))
	console.info('text-notice-title ' + note.text().string.split('\n').join(' / '))
})
```

For bold gold text with italics turned off, replace `Text.of('Garden')` with `Text.of('Garden').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The title and body are separated by a newline. The example prints them as `Garden / Ready`. This example inspects the data without displaying a notification.
