---
title: "Remove a JSON file"
topic_id: core.server.json-null-write
kind: reference
folders:
  - server_scripts
---

JsonIO.write(path, null) deletes the file at that path. It does not store a JSON null value. A subsequent JsonIO.readJson(path) returned null. Repeating the write on the missing file caused no error.
