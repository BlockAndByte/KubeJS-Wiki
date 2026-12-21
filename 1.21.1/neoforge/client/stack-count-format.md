---
title: "Read abbreviated stack counts"
topic_id: core.client.stack-count-format
kind: reference
folders:
  - client_scripts
---

The KubeJS client formatter shortens large stack counts. With Alt released, it drops the fractional part.

| Count | Formatted text |
| ---: | --- |
| 9,999 | 9999 |
| 10,000 | 10K |
| 10,999 | 10K |
| 2,000,000 | 2M |
| 2,147,483,647 | 2B |

## What it does

The formatter returns text. A label of `10K` can represent more than 10,000 items.
