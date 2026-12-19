---
title: "Reuse an entity selector"
topic_id: core.server.entity-selector-identity
kind: reference
folders:
  - server_scripts
---

UtilsJS.entitySelector returned the same selector when given an existing selector or the same selector string twice. The pig selector kept its limit of one. Null and blank values resolved to the same default selector.
