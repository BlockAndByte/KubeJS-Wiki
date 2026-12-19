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

```javascript
Files.fileCreated(event => {
	console.info(event.path)
})
```

Use `createFiles` to trigger the creation event. You can also listen for `fileChanged`, `fileDeleted`, `fileCopied`, `fileMoved`, `fileRenamed`, `filesMerged`, `directoryCreated`, and `directoryDeleted` when those operations run.
