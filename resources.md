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

<div class="r-two">

<section class="r-block">
<h2>By topic</h2>
<div class="mini-list">
{%- for g in site.data.industries -%}
  {%- assign g_posts = site.posts | where_exp: "p", "p.industry contains g.id" -%}
  {%- assign g_tools = site.pages | where: "tool", true | where_exp: "p", "p.industry contains g.id" -%}
  {%- assign g_ext = site.data.external | where_exp: "e", "e.industry contains g.id" -%}
  {%- assign total = g_posts.size | plus: g_tools.size | plus: g_ext.size -%}
  {%- if total > 0 %}
  <a href="{{ '/resources/' | append: g.id | append: '/' | relative_url }}"><span class="n">{{ g.name }}</span><span class="c">{{ total }}</span></a>
  {%- endif -%}
{%- endfor %}
</div>
</section>

<section class="r-block">
<h2>By format</h2>
<div class="mini-list">
  {%- assign all_guides = site.posts | where: "type", "guide" -%}
  {%- assign all_articles = site.posts | where_exp: "p", "p.type != 'guide'" -%}
  {%- assign all_tools = site.pages | where: "tool", true -%}
  {%- assign x_g = site.data.external | where: "type", "guide" -%}
  {%- assign x_a = site.data.external | where: "type", "article" -%}
  {%- assign x_t = site.data.external | where: "type", "tool" -%}
  <a href="{{ '/resources/guides/' | relative_url }}"><span class="n">Guides</span><span class="c">{{ all_guides.size | plus: x_g.size }}</span></a>
  <a href="{{ '/resources/articles/' | relative_url }}"><span class="n">Articles</span><span class="c">{{ all_articles.size | plus: x_a.size }}</span></a>
  <a href="{{ '/resources/tools/' | relative_url }}"><span class="n">Tools</span><span class="c">{{ all_tools.size | plus: x_t.size }}</span></a>
</div>
</section>

</div>
