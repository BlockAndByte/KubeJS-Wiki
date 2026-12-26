---
title: Read a changed file in a callback
topic_id: addon.filesjs.filesjs-changes
kind: guide
addon_id: filesjs
folders:
  - server_scripts
examples:
  - addon.filesjs.filesjs-changes.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use FilesJS to read the new text when a script writes to a specific file.

## Syntax

`Files.fileChanged(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Handles changes to the watched file. |

`Files.fileChanged(callback)` supplies the path and updated content. The example accepts only changes to `kubejs/fjs_payload_temp.txt`.

## Example

```javascript
// Listen for writes to the sample file
Files.fileChanged(event => {
	if (String(event.path) !== 'kubejs/fjs_payload_temp.txt') return
	// Read the text supplied by FilesJS
	const text = event.content
	console.info(text)
})
```

## What it does

The callback receives the new text for both the first write and an overwrite with `writeFile`. Use `createFiles` to trigger the creation event instead.

## Issues

> On FilesJS 1.1.0, `event.getServer()` returned null during creation, changes and deletion. Use `event.getLevel().getServer()` to reach the server.
