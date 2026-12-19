---
title: "Remove an NBT file"
topic_id: core.server.nbt-null-write
kind: reference
folders:
  - server_scripts
---

NBTIO.write(path, null) deletes the file at that path. NBTIO.read then returned null. Repeating the deletion when the file was already absent caused no error.
