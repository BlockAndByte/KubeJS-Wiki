---
title: "Count values by key"
topic_id: core.server.counting-map
kind: reference
folders:
  - server_scripts
---

Store the result of `Utils.newCountingMap()` in `map`. Run the operations below in order. Each key has its own count.

## Syntax

`map.set(key, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'a'` | Entry to initialize. |
| `count` | `2` | Starting count. |

`map.add(key, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'a'`, then `'b'` | Entry to increment. |
| `amount` | `3`, then `4` | The first addition raises a to five. The second gives b a count of four. |

`map.get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'a'` | Selects the count to read. Returns five. |

`map.size` reports two keys and `map.totalCount` reports nine.

`map.clear()`

Removes every key and returns the size to zero.

The callback for `map.forEach` receives an entry. Read `entry.value` for the count.
