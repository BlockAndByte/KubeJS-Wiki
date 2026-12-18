---
title: Choose a recipe component
topic_id: core.compare-components
kind: reference
folders:
  - server_scripts
section: Server scripts
---

Use the ingredient codec when you want to preserve the ingredient type. For collections, decide whether a single value may stand in for a list.

| Component or option | What it accepts or reports |
| --- | --- |
| [Ingredient codec](recipe-part-codec.md) | Preserves the Ingredient type |
| [Plain list](recipe-part-list.md) | Does not write a single value directly |
| [List with orSelf](recipe-part-self.md) | Allows a single value |
| [Conditional list](recipe-part-conditional.md) | Allows conditional entries |
| [Conditional list or single](recipe-part-either-list.md) | Enables both options |
| [Ingredient map](recipe-part-map.md) | Ingredient keys and values |
| [Pattern key](recipe-part-pattern.md) | Characters mapped to ingredients |
| [Union](recipe-part-union.md) | An ingredient or an item stack |
