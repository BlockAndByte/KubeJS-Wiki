---
title: "Parse a case-insensitive pattern"
topic_id: core.server.regex-parse
kind: reference
folders:
  - server_scripts
---

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.parseRegex('/stone/i')` matched `STONE`. `Helpers.toRegexString(pattern)` preserved the delimiters and flag. The global `Utils` object lacks `parseRegex()`.
