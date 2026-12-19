---
title: "Check whether an item builder registered an item"
topic_id: core.server.builder-vs-registration
kind: reference
folders:
  - server_scripts
---

The default factory’s `createBuilder(id)` returned a builder carrying the requested ID. That ID was absent from both the builder map and the live item registry. An item created through `StartupEvents.registry('item', …)` appeared in both and the registrar returned the builder’s item.
