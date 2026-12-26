---
title: Handle file and directory events
topic_id: addon.filesjs.handle-file-and-directory-events
kind: guide
addon_id: filesjs
folders:
  - server_scripts
examples:
  - addon.filesjs.handle-file-and-directory-events.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`Files.fileCreated(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when a new file appears in the watched location. |

`Files.fileCreated(callback)` receives the event after file creation. Read `event.path` inside the callback.

## Example

```javascript
Files.fileCreated(event => {
	console.info(event.path)
})
```

## What it does

Use `createFiles` to trigger the creation event. You can also listen for `fileChanged`, `fileDeleted`, `fileCopied`, `fileMoved`, `fileRenamed`, `filesMerged`, `directoryCreated`, and `directoryDeleted` when those operations run.
