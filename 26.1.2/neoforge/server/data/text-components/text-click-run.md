---
title: Attach a command to text
topic_id: core.server.text-click-run
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-click-run.example
section: Server scripts
related:
  - core.server.text-click-link
  - core.server.text-hover
  - core.server.text-icons-actions
  - core.server.text-click-file
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).clickRunCommand(command)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Details'` | Content of the new text component. |
| `command` | `'/help'` | Command to run. |

Call `.clickRunCommand(command)` on a text label. Read `style.clickEvent` to inspect the stored action without activating it.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('Details').clickRunCommand('/help')
	console.info('text-click-run ' + line.style.clickEvent)
})
```

For bold gold text with italics turned off, replace `Text.of('Details')` with `Text.of('Details').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Attaches `RunCommand[command=/help]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
