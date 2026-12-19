---
title: "Check whether a registry has default tags"
topic_id: core.startup.default-tag-flag
kind: reference
folders:
  - startup_scripts
---

Calling `builder.tag()` changed `builder.getRegistryType().hasDefaultTags` from false to true for the item registry. After data loading, the new ingredient tag matched the registered item. This flag applies to the registry as a whole.
