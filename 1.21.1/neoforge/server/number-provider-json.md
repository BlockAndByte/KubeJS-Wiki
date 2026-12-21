---
title: "Read number provider bounds"
topic_id: core.server.number-provider-json
kind: reference
folders:
  - server_scripts
---

Load `KubeJSCodecs` with `Java.loadClass("dev.latvian.mods.kubejs.codec.KubeJSCodecs")`. `KubeJSCodecs.numberProviderJson` serialized each tested input as a uniform distribution.

| Input | Minimum | Maximum |
| --- | --- | --- |
| `3` | 3 | 3 |
| `[2]` | 2 | 2 |
| `[1, 5]` | 1 | 5 |

A fixed number therefore has `min` and `max` fields with the same value.
