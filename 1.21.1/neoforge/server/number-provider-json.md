---
title: "Read number provider bounds"
topic_id: core.server.number-provider-json
kind: reference
folders:
  - server_scripts
---

A number supplies the same lower and upper bound. Two values supply the minimum and maximum in that order.

| Input | Minimum | Maximum |
| --- | --- | --- |
| `3` | 3 | 3 |
| `[2]` | 2 | 2 |
| `[1, 5]` | 1 | 5 |

A fixed number therefore has `min` and `max` fields with the same value.
