---
title: Create a file click event
topic_id: core.server.text-click-file
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-click-file.example
section: Server scripts
related:
  - core.server.text-icons-status
  - core.server.text-clear-color
  - core.server.text-lore
  - core.server.text-literal
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.of(value).clickOpenFile(path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'Details'` | Content of the new text component. |
| `path` | `'latest.log'` | Location of the resource or file. |

Call `.clickOpenFile(path)` on a text label. Read `style.clickEvent` to inspect the stored action without activating it.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Build the text component used below.
	const line = Text.of('Details').clickOpenFile('latest.log')
	console.info('text-click-file ' + line.style.clickEvent)
})
```

For bold gold text with italics turned off, replace `Text.of('Details')` with `Text.of('Details').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

Attaches `OpenFile[path=latest.log]` to the label `Details`. The script inspects the click event on the server without sending the label to a client or triggering the action.
