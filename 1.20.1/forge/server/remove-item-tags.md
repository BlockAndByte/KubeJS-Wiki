---
title: "Remove an item from all item tags"
topic_id: core.server.remove-item-tags
kind: reference
folders:
  - server_scripts
---

Calling `event.removeAllTagsFrom('minecraft:carrot')` removed carrots from the food tag and its nested reference. Apples remained. This call applies across item tags, so check recipes that use those tags.
