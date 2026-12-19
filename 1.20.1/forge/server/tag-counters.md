---
title: "Count changes to an item tag"
topic_id: core.server.tag-counters
kind: reference
folders:
  - server_scripts
---

Read `event.totalAdded` and `event.totalRemoved` before and after the edit. Three additions and one successful removal raised the counts by three and one. Removing an absent item had no effect. Clearing the remaining two entries raised the removal count to three.
