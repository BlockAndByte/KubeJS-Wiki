---
title: "Read tag keys from a stack"
topic_id: core.server.tags-by-stack
kind: reference
folders:
  - server_scripts
---

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. Calling `Tags.byItemStack(stack).toList()` on an oak log included the logs item tag. Passing its item to `Tags.byItem()` or passing that item and its registry to `Tags.forType()` gave the same match.
