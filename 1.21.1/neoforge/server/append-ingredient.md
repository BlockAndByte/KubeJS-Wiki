---
title: "Append to a recipe ingredient list"
topic_id: core.server.append-ingredient
kind: reference
folders:
  - server_scripts
---

An append function on the `ingredients` key keeps the existing list and adds the supplied ingredients at the end. A set operation on `result` changes the output independently.

## What it does

The vanilla book recipe started with three paper entries and one leather entry. Appending one ingredient increased the list length from four to five. Restoring the saved list and result left the loaded recipe with four ingredients and its book output.
