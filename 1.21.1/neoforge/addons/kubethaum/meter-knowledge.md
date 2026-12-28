---
title: "Trace knowledge awards during a dirt scan"
topic_id: addon.kubethaum.meter-knowledge
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.meter-knowledge.example1
---

Watch the KubeJS server log while using a Thaumometer on previously unscanned dirt. Tap briefly, then complete a scan and try the same block again. Test in a quiet world because this listener logs every knowledge award.

Save this in `kubejs/server_scripts/meter-knowledge.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.knowledgeGained(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.knowledgeGained(event => {
  let type = event.getType()
  let category = event.getCategory()
  console.info('Knowledge award ' + type + ' ' + category + ' ' + event.getAmount())
})
```

## What it does

In Survival, the completed scan changed dirt from scannable to ineligible. No knowledge award appeared for the tap, scan or repeat. Only the control logged `Knowledge award THEORY thaumaturge:alchemy 1`. The test checked the scan state separately from the knowledge log. A final one-point alchemy theory grant served as a positive control.
