---
title: Schedule a backup
topic_id: addon.filesjs.schedule-a-backup
kind: reference
addon_id: filesjs
folders:
  - server_scripts
section: Addons
---

`FilesJS.scheduleBackup(path, 3)` makes a one-shot backup after the delay specified by the second argument, here three server ticks. The backup matched the source exactly and triggered `Files.fileBackupCreated`.
