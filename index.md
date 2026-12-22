---
layout: default
wide: true
closing: true
---

<section class="hero">
<div class="hero-text">
<h1>I build the things I&nbsp;wish already existed.</h1>
<p>Hi, I’m Albina, a growth marketer and builder for anyone with something to grow.</p>
<div class="actions">
  <a class="button" href="{{ '/pitch/' | relative_url }}">Pitch me a problem</a>
  <a class="textlink" href="https://calendar.app.google/g2ttvPG2wvmBxpqDA" target="_blank" rel="noopener">Book a call</a>
</div>
</div>
<img class="hero-photo" src="{{ site.author.photo | relative_url }}" alt="Portrait of {{ site.author.name }}" width="720" height="720" fetchpriority="high">
</section>

<div class="body">

<section class="two" id="projects">
<h2>Building what’s missing</h2>
<div>
<div class="copy" markdown="1">

Some marketing problems need a model or software more than another off-the-shelf tool, so I build what's missing. [Zeloni]({{ '/projects/zeloni/' | relative_url }}) ([zeloni.app](https://zeloni.app)) lets email subscribers choose fewer emails instead of unsubscribing. You can read its own [about page](https://zeloni.app/about) too. I'm also building [a predictive model for marketing demand]({{ '/projects/predictive-demand-model/' | relative_url }}), which is still in progress.

</div>
<ul class="rows">
{%- assign projects = site.projects | sort: "order" %}
{%- for p in projects %}
  <li><a href="{{ p.url | relative_url }}"><span class="t">{{ p.title }}</span><span class="k">{{ p.status | split: "," | first }}</span></a></li>
{%- endfor %}
</ul>
</div>
</section>

<section class="two">
<h2>Where it started</h2>
<div>
<div class="copy" markdown="1">

When I was 15, my mom opened a dog daycare, right before COVID hit. Suddenly everything had to be digital, and my mom wasn't very tech-savvy, so I took over all of it, marketing included.

I didn't know anything about marketing. I learned by doing. I reframed our business model, came up with a customer acquisition strategy and a customer retention strategy, and together they generated six figures in revenue in the first year. I stayed for a little over three years before shifting my focus to school.

</div>
<div class="pets">
  <figure>
    <img src="{{ '/assets/img/lexa.jpg' | relative_url }}" alt="Lexa, a curly black dog, sitting on the train" width="420" height="420" loading="lazy">
    <figcaption><b>Lexa</b>Squirrels killed: 1&nbsp;(and&nbsp;counting)</figcaption>
  </figure>
  <figure>
    <img src="{{ '/assets/img/casper.jpg' | relative_url }}" alt="Casper, a white poodle, sitting upright in an armchair" width="420" height="420" loading="lazy">
    <figcaption><b>Casper</b>Might be a government spy.</figcaption>
  </figure>
</div>
</div>
</section>

<section class="two">
<h2>A detour through&nbsp;astrophysics</h2>
<div>
<div class="copy" markdown="1">

I spent two years studying astrophysics at York University. It trained me to model complex systems with math and test ideas against data, and that's still how I approach growth.

</div>
</div>
</section>

<section class="two">
<h2>Back to growth&nbsp;marketing</h2>
<div>
<div class="copy" markdown="1">

My next step was going back to growth marketing with local small businesses in my neighbourhood. Most of the owners were Gen X or boomers who, like my mom, weren't very tech-savvy. The goal was to build up their digital presence so they could take advantage of how the market had shifted.

Communication was my biggest challenge. My clients didn't trust the digital market, and they didn't know enough about it to see what it could do for them. I could build a solid strategy, but if I couldn't explain it in their terms and earn their trust first, it never got off the ground.

That taught me something I now build everything on: communication isn't a nice-to-have on top of the strategy. It's the foundation. If the people involved don't understand and believe in the plan, the plan doesn't exist.

</div>
</div>
</section>

<section class="two">
<h2>What I’m doing now</h2>
<div>
<div class="copy" markdown="1">

I'm taking a year off school to focus on growth marketing for businesses, organizations and startups. Every business needs its own model. My job is to help you find yours.

</div>
</div>
</section>

<section class="two" id="resources">
<div>
<h2>Free resources</h2>
<p class="side">Everything is open source, so use it however you like.</p>
</div>
<div>
{% include resource-featured.html %}
<p class="more-link"><a href="{{ '/resources/' | relative_url }}">All resources</a></p>
</div>
</section>

</div>
