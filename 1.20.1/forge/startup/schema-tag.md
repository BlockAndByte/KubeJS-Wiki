---
title: "Read and write tag identifiers"
topic_id: core.startup.schema-tag
kind: reference
folders:
  - startup_scripts
---

The block, item, fluid, entity type and biome tag components accepted IDs prefixed with `#` and wrote the ID without that prefix. Their priority checks distinguished a tag from a plain ID. A custom tag component targeting the item registry did the same.
