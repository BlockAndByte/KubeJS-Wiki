---
title: "Check an ingredient after recipe synchronization"
topic_id: core.client.synced-ingredient-tests
kind: reference
folders:
  - client_scripts
---

On a separate client, the wildcard and Minecraft namespace filters matched a diamond hoe and an apple. The diamond ID pattern and Tools and Utilities tab matched only the hoe. All six ingredient IDs reached the client.

## Issues

`kubejs:custom` accepted both test items after synchronization. `kubejs:custom_predicate` accepted neither. Do not assume the server’s JavaScript callback is available to the client.
