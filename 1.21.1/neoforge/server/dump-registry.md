---
title: "List the IDs in a registry"
topic_id: core.server.dump-registry
kind: reference
folders:
  - server_scripts
---

Run `/kubejs dump registry minecraft:dimension` to list the dimensions registered on the server. The last line gives the total number of entries.

| Dimension | ID |
| --- | --- |
| Overworld | `minecraft:overworld` |
| Nether | `minecraft:the_nether` |
| End | `minecraft:the_end` |

These were the three entries in the test world. Use the IDs from your own world when a mod adds dimensions.
