---
title: "Fill matching stacks before empty slots"
topic_id: core.server.insert-stacked
kind: reference
folders:
  - server_scripts
---

The Java helper classes are in `dev.latvian.mods.kubejs.item`. `insertItemStacked(view, stack, true)` simulated inserting four sticks without changing the inventory. With false, it filled slot 4 from 62 to 64 and put two sticks in slot 0. Both calls returned an empty remainder.
