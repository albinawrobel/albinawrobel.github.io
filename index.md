---
layout: default
---

<section class="hero">
<h1>I build the things I wish already existed.</h1>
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
<p class="browse-by">Or browse by industry: <a href="{{ '/resources/' | relative_url }}#everyone">Marketing for everyone</a>, <a href="{{ '/resources/' | relative_url }}#ecommerce">E-commerce and email</a>, <a href="{{ '/resources/' | relative_url }}#tech-startups">Tech startups</a>.</p>
</section>

<section class="pitch pitch-band" id="pitch">
<div class="band-in">
<h2>What are you trying to grow?</h2>
<p class="pitch-lede">Pick the closest fit to see where growth usually gets stuck there. Or skip ahead and pitch me a problem.</p>
<div class="split">
<div class="pills" role="group" aria-label="Pick the closest fit">
  <button type="button" class="pill" data-k="business" aria-pressed="false">A small business</button>
  <button type="button" class="pill" data-k="nonprofit" aria-pressed="false">A nonprofit</button>
  <button type="button" class="pill" data-k="community" aria-pressed="false">A public office or community group</button>
  <button type="button" class="pill" data-k="startup" aria-pressed="false">A startup</button>
  <button type="button" class="pill" data-k="other" aria-pressed="false">Something else</button>
</div>

<div class="answer" aria-live="polite">
  <div class="panel" id="panel-none">
    <p class="a-prompt">Pick the closest fit and I'll show you where growth usually gets stuck there, what I'd look at first, and what it could become.</p>
  </div>
  <div class="panel" id="panel-business" hidden>
    <div class="a-grid">
      <div><p class="a-label">Where it usually gets stuck</p><p class="a-big">Plenty of effort, but no clear sense of which part is actually bringing people in.</p></div>
      <div><p class="a-label">What I'd look at first</p><p>Where your best customers really came from, and why they chose you over the shop down the street.</p></div>
      <div><p class="a-label">What it could become</p><p>A plan you can run in an hour or two a week, and a simple way to tell whether it's working.</p></div>
    </div>
  </div>
  <div class="panel" id="panel-nonprofit" hidden>
    <div class="a-grid">
      <div><p class="a-label">Where it usually gets stuck</p><p class="a-big">People believe in the cause, but don't know what you need from them.</p></div>
      <div><p class="a-label">What I'd look at first</p><p>Who already shows up and why, and where the next ten supporters would come from.</p></div>
      <div><p class="a-label">What it could become</p><p>A simple plan your team can run, and a clear picture of what's working.</p></div>
    </div>
  </div>
  <div class="panel" id="panel-community" hidden>
    <div class="a-grid">
      <div><p class="a-label">Where it usually gets stuck</p><p class="a-big">Plenty of people would take part, but most never hear about it in a way that sounds like it's for them.</p></div>
      <div><p class="a-label">What I'd look at first</p><p>Who you're reaching now, who you're missing, and which channels the missing people actually use.</p></div>
      <div><p class="a-label">What it could become</p><p>Plain-language communication that earns trust, and a way to see who's engaging.</p></div>
    </div>
  </div>
  <div class="panel" id="panel-startup" hidden>
    <div class="a-grid">
      <div><p class="a-label">Where it usually gets stuck</p><p class="a-big">You've built something, and you're not sure who it's for or how to get it in front of them.</p></div>
      <div><p class="a-label">What I'd look at first</p><p>Whether the problem is the product or the way it reaches people, since the fix is different for each.</p></div>
      <div><p class="a-label">What it could become</p><p>A focused plan for your first users, and real feedback from the market.</p></div>
    </div>
  </div>
  <div class="panel" id="panel-other" hidden>
    <div class="a-grid">
      <div><p class="a-label">Where it usually gets stuck</p><p class="a-big">Growth problems rarely look the way they first appear.</p></div>
      <div><p class="a-label">What I'd look at first</p><p>What you're trying to grow, who it's for, and what's actually in the way.</p></div>
      <div><p class="a-label">What it could become</p><p>A clearer picture of the real problem, and a next step, even if it's a short one.</p></div>
    </div>
  </div>
  <div class="actions">
    <a class="button" href="{{ '/pitch/' | relative_url }}">Pitch me a problem</a>
    <a class="button secondary" href="https://calendar.app.google/g2ttvPG2wvmBxpqDA" target="_blank" rel="noopener">Book a call</a>
  </div>
</div>
</div>
</div>
</section>

<script src="{{ '/assets/js/home.js' | relative_url }}" defer></script>
