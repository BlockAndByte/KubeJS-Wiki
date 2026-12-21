---
title: "Find blocks in a tag"
topic_id: core.server.registry-filter
kind: reference
folders:
  - server_scripts
---

Use `Registry.of('minecraft:block').getValues('#minecraft:oak_logs')` to get the blocks in the oak logs tag. Keep the leading `#` for a tag. Passing `'minecraft:oak_log'` instead selected just one block.

The tag contained four entries, including oak logs and excluding birch logs. A missing tag produced an empty set. Check `isEmpty()` before calling `getRandom()` because an empty set returns `null`.
