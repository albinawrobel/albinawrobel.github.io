---
layout: default
---

<section class="hero">
<h1>I build the things I&nbsp;wish already existed.</h1>
<p class="lede">Growth marketer and builder for anyone with something to grow.</p>
<p class="intro">When a marketing problem needs a model or software instead of another off-the-shelf tool, I make it. Pitch me a marketing problem and I'll tell you whether it needs a strategy, a system or something built.</p>
<div class="actions">
  <a class="button" href="{{ '/pitch/' | relative_url }}">Pitch me a problem</a>
  <a class="button secondary" href="https://calendar.app.google/g2ttvPG2wvmBxpqDA" target="_blank" rel="noopener">Book a call</a>
</div>
</section>

<section class="proj-block" id="projects">
<h2>Current projects</h2>
{% assign projects = site.projects | sort: "order" %}
{% include project-items.html items=projects limit=1 %}
{% include curve.html %}
{% include project-items.html items=projects offset=1 %}
</section>

<section class="about" id="how-i-work">
<h2>How I work</h2>
<p class="about-intro">Three things shape how I approach a problem. I learned marketing by doing it for real customers, astrophysics trained me to model systems with math, and I build software. So I start by finding the real problem, use what already exists if it fits, build what's missing, and check whether it worked.</p>
<ol class="timeline">
  <li><span class="when">Age 15</span><p>My mom opened a dog daycare right before COVID hit. She wasn't very tech-savvy, so I took over everything digital, including marketing. I didn't know anything about marketing, so I learned by doing: I reframed our business model and built a customer acquisition and retention strategy that generated <strong>six figures in revenue in the first year</strong>. I stayed for over three years.</p></li>
  <li><span class="when">Astrophysics</span><p>I studied astrophysics at York University for two years. It trained me to model complex systems with math and test ideas against data, and that's still how I approach growth.</p></li>
  <li><span class="when">Local businesses</span><p>I went back to growth marketing with small businesses in my neighbourhood. Most of the owners were Gen X or boomers who, like my mom, weren't very tech-savvy. Communication was the hardest part: they didn't trust the digital market and didn't know enough about it to see what it could do for them, so even a great strategy went nowhere if I couldn't explain it in their terms. That's where I learned communication isn't extra. It's the foundation every strategy is built on.</p></li>
  <li><span class="when">Now</span><p>I take on marketing problems for businesses, organizations and startups, and when the right tool doesn't exist, I build it.</p></li>
</ol>
<figure class="quote"><blockquote>“You learn by doing, and by falling over.”</blockquote><figcaption>— Richard Branson</figcaption></figure>
</section>

<section class="explore" id="resources">
<h2>Explore resources</h2>
<p class="explore-lede">Free articles, guides and tools on growth and marketing. Everything is open source, so use it however you like.</p>
{% include resource-featured.html %}
<p class="see-more"><a href="{{ '/resources/' | relative_url }}">Explore all resources</a></p>
<p class="browse-by">Or browse by industry: <a href="{{ '/resources/everyone/' | relative_url }}">Marketing for everyone</a>, <a href="{{ '/resources/ecommerce/' | relative_url }}">E-commerce and email</a>, <a href="{{ '/resources/tech-startups/' | relative_url }}">Tech startups</a>.</p>
</section>

<section class="pitch-band" id="pitch">
<div class="band-in">
<h2>What are you trying to grow?</h2>
<p class="pitch-lede">Tell me what it is and where it's stuck. I'll tell you whether it needs a strategy, a system or something built.</p>
<a class="button" href="{{ '/pitch/' | relative_url }}">Pitch me a problem</a>
</div>
</section>

<script src="{{ '/assets/js/home.js' | relative_url }}" defer></script>
