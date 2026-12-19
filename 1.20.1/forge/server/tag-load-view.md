---
title: "Compare loaded tag entries to the live registry"
topic_id: core.server.tag-load-view
kind: reference
folders:
  - server_scripts
---

A `TagContext` created with `fromLoadResult()` held the same plank entries as the source registry and matched oak planks. Its `areTagsBound()` returned false. `TagContext.usingRegistry()` returned true. Both contexts treated the missing tag as empty.
