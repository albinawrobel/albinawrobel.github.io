---
layout: default
title: Resources
description: Free, open-source articles, guides and tools on growth marketing by Albina Wrobel. Start with a few favourites or browse by category or type.
permalink: /resources/
---

# Articles, tools, and guides.

<p class="lede">Everything here is open source. Share it, quote it, make content from it, adapt it for your own work. I don't care as long as you make use of it.</p>

<section class="r-block">
<h2>Start here</h2>
{% include resource-start.html %}
</section>

<section class="r-block">
<h2>Browse by category</h2>
<div class="browse-rows">
{%- for g in site.data.industries -%}
  {%- assign g_posts = site.posts | where_exp: "p", "p.industry contains g.id" -%}
  {%- assign g_tools = site.pages | where: "tool", true | where_exp: "p", "p.industry contains g.id" -%}
  {%- assign g_ext = site.data.external | where_exp: "e", "e.industry contains g.id" -%}
  {%- assign total = g_posts.size | plus: g_tools.size | plus: g_ext.size -%}
  {%- if total > 0 %}
  <a class="browse-row" href="{{ '/resources/' | append: g.id | append: '/' | relative_url }}">
    <span class="br-main"><span class="br-name">{{ g.name }}</span><span class="br-desc">{{ g.intro }}</span></span>
    <span class="br-count">{{ total }} resources</span>
  </a>
  {%- endif -%}
{%- endfor %}
</div>
</section>

<section class="r-block">
<h2>Browse by format</h2>
<div class="browse-rows">
  {%- assign all_guides = site.posts | where: "type", "guide" -%}
  {%- assign all_articles = site.posts | where_exp: "p", "p.type != 'guide'" -%}
  {%- assign all_tools = site.pages | where: "tool", true -%}
  {%- assign x_g = site.data.external | where: "type", "guide" -%}
  {%- assign x_a = site.data.external | where: "type", "article" -%}
  {%- assign x_t = site.data.external | where: "type", "tool" -%}
  <a class="browse-row" href="{{ '/resources/guides/' | relative_url }}">
    <span class="br-main"><span class="br-name">Guides</span><span class="br-desc">Short, step-by-step playbooks you can use right away.</span></span>
    <span class="br-count">{{ all_guides.size | plus: x_g.size }} resources</span>
  </a>
  <a class="browse-row" href="{{ '/resources/articles/' | relative_url }}">
    <span class="br-main"><span class="br-name">Articles</span><span class="br-desc">Research and ideas on how growth and marketing work.</span></span>
    <span class="br-count">{{ all_articles.size | plus: x_a.size }} resources</span>
  </a>
  <a class="browse-row" href="{{ '/resources/tools/' | relative_url }}">
    <span class="br-main"><span class="br-name">Tools</span><span class="br-desc">Interactive tools that work out an answer for you.</span></span>
    <span class="br-count">{{ all_tools.size | plus: x_t.size }} resources</span>
  </a>
</div>
</section>
