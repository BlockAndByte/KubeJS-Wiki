---
title: "Reuse the original component key"
topic_id: core.server.recipe-component-key-identity
kind: reference
folders:
  - server_scripts
---

Keep the key returned by the component builder. A new key named `label` missed the lookup and could not replace the original. Using the original key returned the previous label and changed the serialized label while preserving the group.
