---
title: "Merge chest data"
topic_id: core.server.merge-block-data
kind: reference
folders:
  - server_scripts
---

Read the chest compound from `block.entityData`, change the name and assign the compound back. Calling `block.mergeEntityData({Lock: 'key'})` afterward preserved the name and the three flints in the first slot.
