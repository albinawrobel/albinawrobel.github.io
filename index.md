---
layout: default
---

<section class="hero">
<h1>I find what's really holding your growth back, and build the fix.</h1>
<p class="lede">Growth marketer and builder for anyone with something to grow.</p>

<h2 class="ask">What are you trying to grow?</h2>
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
    <a class="button" href="https://calendar.app.google/g2ttvPG2wvmBxpqDA" target="_blank" rel="noopener">Book a call</a>
    <a class="button secondary" href="mailto:{{ site.author.email }}?subject=Let's%20talk">Email me</a>
  </div>
</div>
</section>

<section class="build">
<div class="build-text">
<h2>Current projects</h2>
<ul class="projects">
  <li>
    <h3>A predictive model for marketing demand</h3>
    <p>In progress. A forecast of how fast a new product will be adopted, and where. It's built on the Bass diffusion model, which splits adoption into an innovation coefficient (people who find you on their own) and an imitation coefficient (people who hear about you from others). Those parameters are estimated with nonlinear regression on search-volume time series, with seasonal decomposition and geographic diffusion layered on top. Every version is backtested against past launches and scored on forecast error, so its accuracy is a number, not a claim.</p>
  </li>
  <li>
    <h3><a href="https://zeloni.app" target="_blank" rel="noopener">Zeloni</a></h3>
    <p>People often unsubscribe because changing how often they get emails means leaving their inbox. Zeloni adds a one-tap frequency choice inside Klaviyo emails, so subscribers can choose fewer emails instead of leaving. Built from scratch, live, and open to its first pilot brands.</p>
  </li>
  <li>
    <h3>Free tools and writing</h3>
    <p>Calculators, guides and articles on growth and email marketing, <a href="{{ '/resources/' | relative_url }}">here</a> and on the <a href="https://zeloni.app/blog" target="_blank" rel="noopener">Zeloni blog</a>.</p>
  </li>
</ul>
</div>

<div class="curve-card" id="curve">
  <h3>Try it: how an idea catches on</h3>
  <p class="curve-sub">A product, a program, a campaign or a cause. Move the sliders.</p>
  <svg viewBox="0 0 640 400" role="img" aria-label="An S-shaped curve showing how many people have joined over time" id="curve-svg">
    <line x1="56" y1="350" x2="616" y2="350" class="ax"/>
    <line x1="56" y1="350" x2="56" y2="30" class="ax"/>
    <text x="48" y="354" class="tk" text-anchor="end">0%</text>
    <text x="48" y="194" class="tk" text-anchor="end">50%</text>
    <text x="48" y="40" class="tk" text-anchor="end">100%</text>
    <text x="336" y="388" class="tk" text-anchor="middle">time since launch</text>
    <path id="curve-path" d="" class="cv"/>
    <circle id="curve-dot" cx="0" cy="0" r="9" class="dt" visibility="hidden"/>
    <text id="curve-label" x="0" y="0" class="lb" visibility="hidden">fastest growth</text>
  </svg>
  <div class="ctl">
    <label for="sl-p">Found on its own</label>
    <input type="range" id="sl-p" min="0.004" max="0.06" step="0.002" value="0.02">
    <div class="hint"><span>Rare</span><span>Common</span></div>
  </div>
  <div class="ctl">
    <label for="sl-q">Spread by word of mouth</label>
    <input type="range" id="sl-q" min="0.05" max="0.6" step="0.01" value="0.3">
    <div class="hint"><span>Rare</span><span>Common</span></div>
  </div>
  <div class="presets">
    <button type="button" class="preset" data-p="0.05" data-q="0.1">Mostly found on its own</button>
    <button type="button" class="preset" data-p="0.02" data-q="0.3">A bit of both</button>
    <button type="button" class="preset" data-p="0.006" data-q="0.45">Mostly word of mouth</button>
  </div>
  <p class="readout" id="curve-read" aria-live="polite"></p>
  <p class="curve-note">An illustration of the idea, not output from my model.</p>
</div>
</section>

<section class="about">
<div class="tabs" role="tablist" aria-label="About me">
  <button type="button" role="tab" id="tab-work" aria-controls="tp-work" aria-selected="true">How I work</button>
  <button type="button" role="tab" id="tab-story" aria-controls="tp-story" aria-selected="false" tabindex="-1">My story</button>
</div>

<div class="tabpanel" role="tabpanel" id="tp-work" aria-labelledby="tab-work">
<ol class="steps">
  <li><h3>Find the real problem.</h3><p>What looks like the problem usually isn't. Low sales might be a messaging problem, and a messaging problem might be an audience problem.</p></li>
  <li><h3>Check what already exists.</h3><p>If a proven tool or approach fits, I use it. There's no reason to rebuild what works.</p></li>
  <li><h3>Build what's missing.</h3><p>When nothing fits, I build the solution, whether that's a strategy, a system or software.</p></li>
  <li><h3>Measure it.</h3><p>If we can't tell whether it worked, we haven't solved anything yet.</p></li>
</ol>
</div>

<div class="tabpanel" role="tabpanel" id="tp-story" aria-labelledby="tab-story" hidden>
<ol class="timeline">
  <li><span class="when">Age 15</span><p>My mom opened a dog daycare right before COVID hit. She wasn't very tech-savvy, so I took over everything digital, including marketing. I didn't know anything about marketing, so I learned by doing: I reframed our business model and built a customer acquisition and retention strategy that generated <strong>six figures in revenue in the first year</strong>. I stayed for over three years.</p></li>
  <li><span class="when">Astrophysics</span><p>I studied astrophysics at York University for two years. It trained me to model complex systems with math and test ideas against data, and that's still how I approach growth.</p></li>
  <li><span class="when">Local businesses</span><p>I went back to growth marketing with small businesses in my neighbourhood. Most of the owners were Gen X or boomers who, like my mom, weren't very tech-savvy. Communication was the hardest part: they didn't trust the digital market and didn't know enough about it to see what it could do for them, so even a great strategy went nowhere if I couldn't explain it in their terms. That's where I learned communication isn't extra. It's the foundation every strategy is built on.</p></li>
  <li><span class="when">Now</span><p>I work as a growth marketer and build the tools I wish already existed.</p></li>
</ol>
<p class="belief-line">The best way to learn is by doing.</p>
</div>
</section>

<section class="cta-block">
<h2>You don't need to know marketing.</h2>
<p>You don't need marketing experience or the right vocabulary to reach out. Tell me what you're trying to grow and where it's stuck. The worst case is a short call where you leave with a clearer next step.</p>
<div class="actions">
  <a class="button" href="https://calendar.app.google/g2ttvPG2wvmBxpqDA" target="_blank" rel="noopener">Book a call</a>
  <a class="button secondary" href="mailto:{{ site.author.email }}?subject=Let's%20talk">Email me</a>
</div>
</section>

<script src="{{ '/assets/js/home.js' | relative_url }}" defer></script>
