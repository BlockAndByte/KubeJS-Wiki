---
title: "Look up a block by registry ID"
topic_id: core.server.registry-lookup
kind: reference
folders:
  - server_scripts
---

Use `Registry.of('minecraft:block')` to get the block registry. With that registry stored in `r`, check `r.contains(id)` before looking up an unfamiliar ID.

| Call | Result |
| --- | --- |
| `r.contains('minecraft:oak_log')` | True |
| `r.get('minecraft:oak_log')` | The oak log block |
| `r.getId(block)` | The ID for that block |
| `r.getKey(block).location()` | The ID from the registry key |

The membership check returned false for an unknown block ID.
