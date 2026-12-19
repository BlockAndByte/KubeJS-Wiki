---
title: "Read tag keys from a block state"
topic_id: core.server.tags-by-block
kind: reference
folders:
  - server_scripts
---

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. Both `Tags.byBlockState(state)` and `Tags.byBlock(block)` included the logs block tag for oak logs. The item tag with the same ID did not equal the block tag.
