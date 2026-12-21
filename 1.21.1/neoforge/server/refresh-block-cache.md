---
title: "Refresh a cached block state"
topic_id: core.server.refresh-block-cache
kind: reference
folders:
  - server_scripts
---

A cached block can still describe the previous state after another reference changes that position. In the check, the first reference read stone. A second reference set a diamond block there, but the first still reported `minecraft:stone`.

If `b` is the original reference, call `b.clearCache()` before reading `b.id` again. It then returned `minecraft:diamond_block`.
