---
title: List, copy, merge, and archive files
topic_id: addon.filesjs.list-copy-merge-and-archive-files
kind: reference
addon_id: filesjs
folders:
  - server_scripts
section: Addons
---

Use `createDirectory` for folders and `createFiles` for files. `listFiles`, `listDirectories`, `listFilesRecursively`, and `getFileInfo` reported the new entries and file size.

`copyFiles(source, destination, '*.txt')` copied the text file and skipped JSON. `mergeFiles(paths, output)` combined two text files. `createZip(directory, output)` created an archive whose text entry matched the source.

`saveScript(path, content)` appended the `.js` extension and wrote the supplied content with a generated header. `backupFile(path)` created a timestamped backup under `kubejs/backups/`.
