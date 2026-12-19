---
title: "Run a callback for matching values"
topic_id: core.server.on-match-do
kind: reference
folders:
  - server_scripts
---

The Java class dev.latvian.mods.kubejs.util.UtilsJS exposes onMatchDo. It returned a predicate that kept the original test result and called the consumer only for matches. With a threshold above two, only three and five reached the consumer.
