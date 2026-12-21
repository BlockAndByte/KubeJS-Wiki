---
title: "Count values by key"
topic_id: core.server.counting-map
kind: reference
folders:
  - server_scripts
---

Store the result of `Utils.newCountingMap()` in `map`. Run the operations below in order. Each key has its own count.

## Syntax

| Operation | Result |
| --- | --- |
| `map.set('a', 2)` | Start key a at two. |
| `map.add('a', 3)` | Increase the count for a to five. |
| `map.add('b', 4)` | Give key b a count of four. |
| `map.get('a')` | Read five. |
| `map.size` | Read two distinct keys. |
| `map.totalCount` | Read nine across both keys. |
| `map.clear()` | Remove all keys. The size drops to zero. |

The callback for `map.forEach` receives an entry. Read `entry.value` for the count.
