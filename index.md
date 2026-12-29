---
layout: home
title: KubeJS Wiki
kind: home
topic_id: portal.home
---

# KubeJS Wiki

Find a working script for your Minecraft version and mod loader. Each edition lists the core features and integrations checked for that version.

## Choose your Minecraft version

{% for entry in site.data.releases %}
- [**{{ entry[1].label }}** *KubeJS {{ entry[1].latest_tested | default: entry[1].kubejs }}*]({{ entry[1].path | relative_url }})
{% endfor %}

Bookmark this page to find the latest releases, or bookmark an article to keep its Minecraft version.

{% for hub in site.data.topic_map['tasks.advanced-hackery'] %}[Advanced Hackery for {{ site.data.releases[hub[0]].label }}]({{ hub[1] | relative_url }}) · {% endfor %}[All current pages]({{ '/all-pages.txt' | relative_url }})

## How we check examples

Examples are based on checks in the game environment shown on each page. Some use excerpts from longer tests. Check the setup instructions for companion files or required items. A result for one version doesn't establish that the same script works on another. Look under **What it does** for the expected result and **Issues** for confirmed limitations.
