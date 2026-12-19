---
title: "Find recipe objects"
topic_id: core.server.find-recipes
kind: reference
folders:
  - server_scripts
---

The filter `{id: /^minecraft:(diamond|iron)_pickaxe$/}` matched the diamond and iron pickaxes. Calling `event.findRecipes(filter).size()` returned two.
