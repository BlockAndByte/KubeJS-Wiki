---
title: "Distinguish numbers from numeric strings"
topic_id: core.server.number-priority
kind: reference
folders:
  - server_scripts
---

When checking a numeric recipe component with `hasPriority`, pass a number if you want a numeric match. Integer, long, float and double ranges all gave priority to `4`. The string `'4'` did not get priority.

## What it does

A JSON number also matched. This check tells you which input the component prefers. It does not tell you whether a string can be converted later.
