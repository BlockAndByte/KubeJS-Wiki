---
title: "Read a configuration fallback"
topic_id: core.server.property-defaults
kind: reference
folders:
  - server_scripts
---

Both `CommonProperties` and `DevProperties` stored the first fallback for a missing key in memory. A later call with another fallback returned the original value. For example, the string stayed `birch` when the next request supplied `oak`. The Boolean overload read uppercase `TRUE` as false. Use lowercase `true` for enabled settings.
