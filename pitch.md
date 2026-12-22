---
layout: default
title: Pitch me a problem
description: Tell Albina Wrobel about a marketing problem you want solved. A few short questions help her see what you're trying to grow and where it's stuck.
permalink: /pitch/
wide: true
---

<div class="pitch-page">
<div>
<h1>Pitch me a problem.</h1>

<p class="lede">Tell me what you're trying to grow and where it's stuck. Short answers are fine. You don't need marketing vocabulary.</p>
</div>

<div>
<form class="pitch-form" id="pitch-form" method="post" action="{{ site.pitch_form }}" data-endpoint="{{ site.pitch_form }}" data-email="{{ site.author.email }}">
  <input type="hidden" name="_subject" value="A problem for you to solve">
  <p class="trap" aria-hidden="true"><label>Leave this empty <input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></p>
  <div class="pair">
    <div class="field">
      <label for="f-name">Your name</label>
      <input type="text" id="f-name" name="name" required autocomplete="name">
    </div>
    <div class="field">
      <label for="f-email">Your email</label>
      <input type="email" id="f-email" name="email" required autocomplete="email">
    </div>
  </div>
  <div class="pair">
    <div class="field">
      <label for="f-org">What's it called? <span class="opt">(optional)</span></label>
      <input type="text" id="f-org" name="organization" autocomplete="organization">
    </div>
    <div class="field">
      <label for="f-type">What is it?</label>
      <select id="f-type" name="type" required>
        <option value="">Choose the closest fit</option>
        <option>A small business</option>
        <option>A nonprofit</option>
        <option>A public office or community group</option>
        <option>A startup</option>
        <option>Something else</option>
      </select>
    </div>
  </div>
  <div class="field">
    <label for="f-grow">What are you trying to grow?</label>
    <p class="hint" id="h-grow">For example customers, donations, event turnout, members or subscribers. A sentence or two is enough.</p>
    <textarea id="f-grow" name="what_to_grow" required aria-describedby="h-grow"></textarea>
  </div>
  <div class="field">
    <label for="f-stuck">Where is it stuck?</label>
    <p class="hint" id="h-stuck">What isn't working, or what you can't figure out. If you've noticed a pattern, even a small one, include it.</p>
    <textarea id="f-stuck" name="where_stuck" required aria-describedby="h-stuck"></textarea>
  </div>
  <div class="field">
    <label for="f-tried">What have you already tried? <span class="opt">(optional)</span></label>
    <p class="hint" id="h-tried">Tools, campaigns, people you've hired. What happened?</p>
    <textarea id="f-tried" name="already_tried" aria-describedby="h-tried"></textarea>
  </div>
  <div class="field">
    <label for="f-good">What would a good result look like? <span class="opt">(optional)</span></label>
    <p class="hint" id="h-good">A number, a date, or just how you'd know it worked.</p>
    <textarea id="f-good" name="good_result" aria-describedby="h-good"></textarea>
  </div>
  <div class="field">
    <label for="f-when">When do you need this by?</label>
    <select id="f-when" name="timeline">
      <option>No set date</option>
      <option>As soon as possible</option>
      <option>In the next month</option>
      <option>In the next few months</option>
    </select>
  </div>
  <button type="submit" class="button" id="pitch-send">Send my pitch</button>
  <p class="pitch-status" id="pitch-status" role="status" aria-live="polite"></p>
  <p class="fine">I'll read it and reply by email. Your answers go only to me. See the <a href="{{ '/privacy/' | relative_url }}">privacy page</a> for details.</p>
</form>

<div class="pitch-thanks" id="pitch-thanks" hidden>
  <h2>Thank you.</h2>
  <p>Your pitch is in. I'll read it and reply by email.</p>
</div>
</div>

</div>

<script src="{{ '/assets/js/pitch.js' | relative_url }}" defer></script>
