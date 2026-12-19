---
title: "Check ingredient matches after JSON conversion"
topic_id: core.client.ingredient-json
kind: reference
folders:
  - client_scripts
---

The wildcard and Minecraft namespace ingredients kept accepting both the diamond hoe and the apple. The diamond ID pattern and the Tools and Utilities tab kept accepting only the hoe. These results compare the same two items before and after parsing the ingredient JSON.

## Issues

The plain `kubejs:custom` filter accepted the apple after conversion even though its original predicate rejected it. The UUID-backed `kubejs:custom_predicate` lost the hoe match and rejected both inputs. Keep essential matching logic out of a serialized JavaScript callback.
