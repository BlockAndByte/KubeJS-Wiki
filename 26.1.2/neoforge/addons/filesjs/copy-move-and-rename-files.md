---
title: Copy, move, and rename files
topic_id: addon.filesjs.copy-move-and-rename-files
kind: reference
addon_id: filesjs
folders:
  - server_scripts
section: Addons
---

Choose `copy(source, destination)` to keep the original, `move(source, destination)` to relocate it or `renameFile(source, destination)` to change its name. Supply the complete instance-relative path for each argument, including the destination directory when renaming.

`compareFiles(a, b)` and `getFileMD5(path)` matched for the source and its copy. `delete(path)` removed the test file.
