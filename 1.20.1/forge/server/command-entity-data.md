---
title: "Target saved data on one entity"
topic_id: core.server.command-entity-data
kind: reference
folders:
  - server_scripts
---

`/kjs persistent_data entity @e[tag=harvest_target] merge {fruit:3,grain:8}` applied to the tagged armor stand in the test world. Removing `fruit` kept `grain` at 8. The player had no grain value. `remove *` cleared all saved keys on the selected stand. Choose the target carefully before using the wildcard.
