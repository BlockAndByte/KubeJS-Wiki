---
title: "Filter a list of entities"
topic_id: core.server.filter-entities
kind: reference
folders:
  - server_scripts
---

Use `nearby.filterSelector('@e[type=minecraft:cow]')` to select cows. To retain KubeJS list methods when using a predicate, select `nearby['filter(java.util.function.Predicate)'](e => e.type === 'minecraft:pig')`. Only the pig inside the original search box matched.
