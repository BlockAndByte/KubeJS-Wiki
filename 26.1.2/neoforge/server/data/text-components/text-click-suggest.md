---
title: Suggest a command
topic_id: core.server.text-click-suggest
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-click-suggest.example
section: Server scripts
related:
  - core.server.text-font
  - core.server.text-insertion
  - core.server.text-bold
  - core.server.text-italic
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).clickSuggestCommand(command)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Details'` | Content of the new text component. |
| `command` | `'/help'` | Command placed in chat for the player to edit or submit. |

Call `.clickSuggestCommand(command)` on a text label. Read `style.clickEvent` to inspect the stored action without activating it.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('Details').clickSuggestCommand('/help')
	console.info('text-click-suggest ' + line.style.clickEvent)
})
```

For bold gold text with italics turned off, replace `Text.of('Details')` with `Text.of('Details').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Attaches `SuggestCommand[command=/help]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
