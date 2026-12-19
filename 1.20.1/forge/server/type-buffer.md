---
title: "Append a type description to a buffer"
topic_id: core.server.type-buffer
kind: reference
folders:
  - server_scripts
---

Pass a Java `StringBuilder` to `type.build(buffer)` to keep the existing text and append the description. Primitive, array, fixed tuple, map, union and object descriptions all worked. Add your own separators between calls.
