---
layout: layouts/project.njk
title: "Workmate"
subtitle: "A job search tool that does the legwork"
logo:
  src: /assets/workmate/workmate-logo.svg
  width: 1100
  height: 1100
meta:
  - "**Prototype**"
  - "Full-stack web app | Year: 2026"
  - "Built with: Next.js, React, TypeScript, PostgreSQL, Prisma, Playwright, Vitest"
contents: true
hero:
  - video: /assets/workmate/demo-narrated.mp4
    src: /assets/workmate/demo-narrated-poster.webp
    width: 1820
    height: 978
    alt: "Narrated screen recording with captions: tracking a job from a new posting, pasting in a job description that Workmate reads, writing a letter for it and marking it as applied"
order: 1
card_title: "Workmate"
card_summary: "A job search tool that does the legwork: it watches careers pages, tracks applications and scores how well each job fits."
card_meta: "Full-stack web app · 2026"
card_image: "/assets/workmate/workmate-share.jpg"
card_featured: true
description: "Workmate, a job search tool that watches careers pages, tracks applications and scores how well each job fits. A full-stack personal project by Isabell Nordmark."
social_description: "A job search tool that does the legwork: it watches careers pages, tracks applications and scores how well each job fits."
share_image: /assets/workmate/workmate-share.jpg
share_image_width: 1600
share_image_height: 1000
share_image_alt: "Workmate's list of tracked jobs, each with its status and match score"
styles:
  - /styling/workmate.css
scripts:
  - /projects/workmate/demo-viewer.js
---

{% section "Project Idea" %}

{% split %}
Much of a job search is busywork: checking various careers pages and job boards for new postings, keeping track of where you have applied, and reading lots of lengthy descriptions to find the few jobs that fit. Workmate takes care of that work, so that you can spend the time on what actually moves you toward your career goals.
{% column %}
{% callout %}
*What would the job search look like with a tool that puts the job seeker's needs at the centre?*
{% endcallout %}
{% endsplit %}

{% endsection %}


{% section "Problem" %}

{% half %}
As a recent graduate and a career changer I've found there to be a lot of friction in the job search process.
{% endhalf %}

{% split %}
#### Job Search Pain Points

<ol class="wm-pains">
<li id="pain-1">
<a class="wm-problem-number" href="#feature-1" aria-label="Problem 1: see how Workmate solves it">1</a>
<div>
<div class="wm-pain-head"><span class="wm-tag">Finding</span><a class="wm-back" href="#feature-1">↓ The solution</a></div>
<p>It is difficult and time consuming to surface relevant job opportunities</p>
<ul>
<li>Job postings are spread out on different job boards and company websites. On top of that, job seekers don't know if they are missing relevant postings due to opaque algorithms</li>
<li>Relevant info like experience levels and required skills are hidden within long job descriptions, which means job seekers spend a lot of time reading postings which are not relevant to them</li>
</ul>
</div>
</li>
<li id="pain-2">
<a class="wm-problem-number" href="#feature-2" aria-label="Problem 2: see how Workmate solves it">2</a>
<div>
<div class="wm-pain-head"><span class="wm-tag">Tracking</span><a class="wm-back" href="#feature-2">↓ The solution</a></div>
<p>It can be difficult to keep track of several ongoing processes, e.g. to remember to follow up on applications</p>
</div>
</li>
<li id="pain-3">
<a class="wm-problem-number" href="#feature-3" aria-label="Problem 3: see how Workmate solves it">3</a>
<div>
<div class="wm-pain-head"><span class="wm-tag">Documents</span><a class="wm-back" href="#feature-3">↓ The solution</a></div>
<p>Standard text editors aren't set up to handle variations of letters and CVs, which makes for a lot of juggling different documents</p>
</div>
</li>
</ol>
{% column %}
#### Out of scope

Some other possible problems to work on which I consider to be out of scope for this project at present
- Knowing which companies to apply to
- Goal setting and motivation
- Finding hidden jobs
- Networking

{% endsplit %}

{% endsection %}


{% section "Research" %}

{% half %}
I used the Foundation Sprint from Click (Knapp & Zeratsky, 2025) to shape this project.

#### I found three kinds of tools that already exist in this landscape

1. Job Boards (LinkedIn, Indeed, Glassdoor)
2. Trackers (CRMs, Notion, spreadsheets, kanban boards)
3. Manual habits (bookmarks, email alerts, job fairs, networking)
{% endhalf %}

### Differentiation

<figure class="wm-figure">
<div class="wm-scales">
<div class="wm-legend" aria-hidden="true">
<span><span class="wm-dot wm-dot--linkedin">L</span>LinkedIn</span>
<span><span class="wm-dot wm-dot--indeed">I</span>Indeed</span>
<span><span class="wm-dot wm-dot--workmate">W</span>Workmate</span>
</div>
<div class="wm-scale" role="img" aria-label="Difficult (1) to Easy (5): LinkedIn 3, Indeed 3, Workmate 4">
<span class="wm-scale-end">Difficult</span>
<div class="wm-scale-track">
<span class="wm-dot wm-dot--linkedin" style="--v: 0.5; --nudge: -12px" title="LinkedIn: 3 of 5">L</span>
<span class="wm-dot wm-dot--indeed" style="--v: 0.5; --nudge: 12px" title="Indeed: 3 of 5">I</span>
<span class="wm-dot wm-dot--workmate" style="--v: 0.75" title="Workmate: 4 of 5">W</span>
</div>
<span class="wm-scale-end">Easy</span>
</div>
<div class="wm-scale" role="img" aria-label="Unfocused (1) to Focused (5): LinkedIn 1, Indeed 5, Workmate 5">
<span class="wm-scale-end">Unfocused</span>
<div class="wm-scale-track">
<span class="wm-dot wm-dot--linkedin" style="--v: 0" title="LinkedIn: 1 of 5">L</span>
<span class="wm-dot wm-dot--indeed" style="--v: 1; --nudge: -30px" title="Indeed: 5 of 5">I</span>
<span class="wm-dot wm-dot--workmate" style="--v: 1; --nudge: 2px" title="Workmate: 5 of 5">W</span>
</div>
<span class="wm-scale-end">Focused</span>
</div>
<div class="wm-scale" role="img" aria-label="Complex (1) to Simple (5): LinkedIn 1, Indeed 4, Workmate 2">
<span class="wm-scale-end">Complex</span>
<div class="wm-scale-track">
<span class="wm-dot wm-dot--linkedin" style="--v: 0" title="LinkedIn: 1 of 5">L</span>
<span class="wm-dot wm-dot--indeed" style="--v: 0.75" title="Indeed: 4 of 5">I</span>
<span class="wm-dot wm-dot--workmate" style="--v: 0.25" title="Workmate: 2 of 5">W</span>
</div>
<span class="wm-scale-end">Simple</span>
</div>
<div class="wm-scale" role="img" aria-label="Manual (1) to Automatic (5): LinkedIn 3, Indeed 3, Workmate 4">
<span class="wm-scale-end">Manual</span>
<div class="wm-scale-track">
<span class="wm-dot wm-dot--linkedin" style="--v: 0.5; --nudge: -12px" title="LinkedIn: 3 of 5">L</span>
<span class="wm-dot wm-dot--indeed" style="--v: 0.5; --nudge: 12px" title="Indeed: 3 of 5">I</span>
<span class="wm-dot wm-dot--workmate" style="--v: 0.75" title="Workmate: 4 of 5">W</span>
</div>
<span class="wm-scale-end">Automatic</span>
</div>
<div class="wm-scale" role="img" aria-label="Platform-Controlled (1) to User-Controlled (5): LinkedIn 1, Indeed 1, Workmate 5">
<span class="wm-scale-end">Platform-Controlled</span>
<div class="wm-scale-track">
<span class="wm-dot wm-dot--linkedin" style="--v: 0; --nudge: -12px" title="LinkedIn: 1 of 5">L</span>
<span class="wm-dot wm-dot--indeed" style="--v: 0; --nudge: 12px" title="Indeed: 1 of 5">I</span>
<span class="wm-dot wm-dot--workmate" style="--v: 1" title="Workmate: 5 of 5">W</span>
</div>
<span class="wm-scale-end">User-Controlled</span>
</div>
</div>
<figcaption class="fig_text">Figure: How LinkedIn, Indeed and Workmate compare on five scales from the Foundation Sprint.</figcaption>
</figure>

### Strongest Differentiators

I selected these as the strongest differentiators that I do not see the existing tools in the job search landscape combining. 

<div class="wm-cards wm-differentiators">
<div class="wm-card">
<h4>Platform-Controlled vs User-Controlled</h4>
<p class="wm-card-aside">Whose side the product is on</p>
<p>Does the user decide which postings they see? Potential issues are:</p>
<ul>
<li>Does the service use an unknown algorithm (perhaps tailored to drive engagement or profit) or does the user set the filters?</li>
<li>Can an employer pay the platform to promote their postings?</li>
</ul>
</div>
<div class="wm-card">
<h4>Manual vs. Automatic</h4>
<p class="wm-card-aside">Finding, tracking and documents in one place</p>
<ul>
<li>Can the user stay in one service to both find jobs, prepare their applications and track their progress?</li>
<li>Can some of the manual work of application prep be automated, e.g. tailoring resumes?</li>
</ul>
</div>
</div>

<figure class="wm-figure">
<div class="wm-matrix" role="img" aria-label="Positioning matrix. User-controlled and manual: spreadsheets, job CRMs, paper notebook, Notion and kanban. User-controlled and automatic: Workmate. Platform-controlled and automatic: email job alerts, Indeed, LinkedIn. Platform-controlled and manual: job fairs.">
<span class="wm-matrix-top">User-controlled ↑</span>
<span class="wm-matrix-left">← Manual</span>
<div class="wm-matrix-plot">
<div class="wm-quadrant">
<span class="wm-chip">Spreadsheets</span>
<span class="wm-chip">Job CRMs</span>
<span class="wm-chip">Paper notebook</span>
<span class="wm-chip">Notion &amp; kanban</span>
</div>
<div class="wm-quadrant">
<span class="wm-chip wm-chip--workmate">Workmate</span>
</div>
<div class="wm-quadrant">
<span class="wm-chip">Job fairs</span>
</div>
<div class="wm-quadrant">
<span class="wm-chip">Email job alerts</span>
<span class="wm-chip">Indeed</span>
<span class="wm-chip">LinkedIn</span>
</div>
</div>
<span class="wm-matrix-right">Automatic →</span>
<span class="wm-matrix-bottom">Platform-controlled ↓</span>
</div>
<figcaption class="fig_text">Figure: Where existing tools sit between manual and automatic, and between platform- and user-controlled. Only Workmate sits in the upper right quadrant, being both User-controlled and Automatic.</figcaption>
</figure>

{% endsection %}


{% section "Decisions" %}

### Design Principles

{% half %}
From the differentiators I formulated the following Design Principles
{% endhalf %}

<div class="wm-cards">
<div class="wm-card">
<h4>Side with the user</h4>
<p>When the interests of somebody else conflict with those of the user, the user comes first. The user should enjoy transparency, privacy, fairness and empowerment.</p>
<p class="wm-card-aside">This doesn't mean doing anything and everything the user asks for. Our ultimate goal is to help them find a suitable job, not to fulfill every request.</p>
</div>
<div class="wm-card">
<h4>Workmate does the legwork</h4>
<p>Workmate provides everything the user needs to evaluate which opportunities are most relevant out of everything on offer, and tools to make sure no opportunity slips through.</p>
<p class="wm-card-aside">This doesn't mean that everything should always be automated. Workmate gathers, organizes and reminds while the user makes the final call.</p>
</div>
<div class="wm-card">
<h4>The user does the thinking</h4>
<p>The job search should be done mindfully. AI may be used to read and extract facts, but not to write for the user or to replace their decision making.</p>
<p class="wm-card-aside">This doesn't mean leaving busywork to the user.</p>
</div>
</div>

### Target Users

{% half %}
The most likely users for Workmate are new grads, career changers and bilingual job seekers, or someone who is more than one of these. Each group has its own needs, and the features meet them in different ways.
{% endhalf %}

<figure class="wm-figure">
<table class="wm-needs">
<caption class="visually-hidden">Which Workmate features meet the needs of each user group</caption>
<thead>
<tr>
<td></td>
<th scope="col"><span class="wm-problem-number">1</span><span>Finding</span></th>
<th scope="col"><span class="wm-problem-number">2</span><span>Tracking</span></th>
<th scope="col"><span class="wm-problem-number">3</span><span>Documents</span></th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">New grad</th>
<td data-label="Finding"><ul><li>Wants to find entry-level roles in a specific field</li><li>Needs to tell real entry-level roles from “junior” postings that ask for years of experience</li><li>May not know which job titles to search for, only what they studied</li><li>Has little network to hear about jobs through, so relies on postings from many sites</li></ul></td>
<td data-label="Tracking"><ul><li>May need to apply to a larger number of jobs, so a tracker is handy</li><li>Needs reminders to follow up, and to see progress through rejections and silence</li><li>Has many deadlines and interview dates to keep in one place</li></ul></td>
<td data-label="Documents"><ul><li>Likely many versions of documents, for several roles within a field</li><li>Has to tailor coursework, thesis work and internships to each role</li><li>Needs to know which version went to which employer</li></ul></td>
</tr>
<tr>
<th scope="row">Career changer</th>
<td data-label="Finding"><ul><li>Wants entry-level roles in a new field, and may still be interested in more senior roles in their old one</li><li>Needs to see which of their skills carry over to the new field, and which are missing</li></ul></td>
<td data-label="Tracking"><ul><li>Often searches while still employed, so has little time for manual tracking</li><li>Needs to remember which version of their story they told to which employer</li></ul></td>
<td data-label="Documents"><ul><li>Needs a CV for each direction, kept apart and easy to tell apart</li></ul></td>
</tr>
<tr>
<th scope="row">Bilingual</th>
<td data-label="Finding"><ul><li>Needs to be able to get information from job postings in two different languages</li><li>Needs the same role recognised under its Swedish and English titles, such as Projektledare and Project Manager</li><li>May be new to the Swedish job market and its job titles</li></ul></td>
<td data-label="Tracking"><ul><li>Needs to know which language to apply in, which the posting's own language hints at</li></ul></td>
<td data-label="Documents"><ul><li>Likely many versions of documents, with applications in two languages</li></ul></td>
</tr>
</tbody>
</table>
<figcaption class="fig_text">Figure: The needs of each user group, and the feature that meets them.</figcaption>
</figure>

### Hypotheses

{% half %}
The hypotheses follow the format from Jake Knapp and John Zeratsky's Foundation Sprint, described in their book *Click*: "If we help *[customer]* solve *[problem]* with *[approach]*, they will choose it over *[competitors]* because our solution is *[differentiation]*." Filling in the blanks sums up who the product is for, what it does and why it should win, as a single claim that a prototype can test.
{% endhalf %}

<div class="wm-cards">
<div class="wm-card wm-hypothesis">
<div class="wm-label"><span class="wm-problem-number">1</span><span class="wm-tag">Finding</span></div>
<p>
If we help <em>job seekers</em>
solve <em>the problem of finding relevant job opportunities</em>
with <em>a tool that watches company careers pages and job boards</em>
they will choose it over <em>LinkedIn and Indeed</em>
because our solution is <em>transparent, informative and on their side</em>
</p>
</div>
<div class="wm-card wm-hypothesis">
<div class="wm-label"><span class="wm-problem-number">2</span><span class="wm-tag">Tracking</span></div>
<p>
If we help <em>job seekers</em>
solve <em>keeping track of job applications</em>
with <em>a tool that automates busy work</em>
they will choose it over <em>spreadsheets, paper notebooks, text editors, Kanban and Notion</em>
because our solution is <em>low-effort and can help them make sure no opportunity slips away</em>
</p>
</div>
</div>

{% endsection %}

{% section "Outcome: The Prototype" %}

<p>This is how Workmate solves the problems of <a class="wm-tag wm-tag-link" href="#feature-1"><span class="wm-problem-number">1</span>Finding</a>, <a class="wm-tag wm-tag-link" href="#feature-2"><span class="wm-problem-number">2</span>Tracking</a> and <a class="wm-tag wm-tag-link" href="#feature-3"><span class="wm-problem-number">3</span>Documents</a> in the job search.</p>

<div class="wm-feature" id="feature-1">
<div class="wm-feature-head">
<h4 class="wm-label"><span class="wm-problem-number">1</span>Finding</h4>
<a class="wm-back" href="#pain-1">↑ The problem</a>
</div>
<div class="wm-map-head" aria-hidden="true"><span>Pain point</span><span>What Workmate does</span></div>
<ul class="wm-map">
<li><span class="wm-pain">Job postings are spread out on different job boards and company websites. On top of that, job seekers don't know if they are missing relevant postings due to opaque algorithms</span><span class="wm-fix">Lets users follow companies they are interested in, and see all the opportunities they offer within their work area</span>
{% figure src="/assets/workmate/job-sites.webp", large="/assets/workmate/job-sites-large.webp", alt="Job sites: careers pages Workmate watches, each with its sector, size and how many new postings were found", caption="Figure: The careers pages Workmate watches, and how many new postings each one has." %}
</li>
</ul>
<div class="wm-map-head" aria-hidden="true"><span>Pain point</span><span>What Workmate does</span></div>
<ul class="wm-map">
<li><span class="wm-pain">Relevant info like experience levels and required skills are hidden within long job descriptions, which means job seekers spend a lot of time reading postings which are not relevant to them</span><span class="wm-fix">Reads experience levels, location and required skills from job posts, and provides a score that indicates how well the job suits your experience at a glance</span>
{% figure src="/assets/workmate/postings.webp", large="/assets/workmate/postings-large.webp", alt="New postings with match score, field, level and years of experience asked for, and the skills the user has", caption="Figure: New postings, ranked by match, with the level, years of experience and skills each one asks for." %}
</li>
</ul>
</div>

<div class="wm-feature" id="feature-2">
<div class="wm-feature-head">
<h4 class="wm-label"><span class="wm-problem-number">2</span>Tracking</h4>
<a class="wm-back" href="#pain-2">↑ The problem</a>
</div>
<div class="wm-map-head" aria-hidden="true"><span>Pain point</span><span>What Workmate does</span></div>
<ul class="wm-map">
<li><span class="wm-pain">It can be difficult to keep track of several ongoing processes, e.g. to remember to follow up on applications</span><span class="wm-fix">Tracks your ongoing applications, reminds you about follow up and keeps track of interview dates.</span></li>
</ul>
</div>

<figure class="wm-video">
<video src="/assets/workmate/tracking.mp4" poster="/assets/workmate/tracking-poster.webp" width="1440" height="900" autoplay muted loop playsinline controls preload="metadata" aria-label="Screen recording: tracked jobs shown as a list, a board, a table and a priority matrix, then one job opened"></video>
<figcaption class="fig_text">Video: The same jobs as a list, a board, a table and a priority matrix of urgency and match. Opening a job shows its reminder, documents, dates and pay in one place.</figcaption>
</figure>

<div class="wm-feature" id="feature-3">
<div class="wm-feature-head">
<h4 class="wm-label"><span class="wm-problem-number">3</span>Documents</h4>
<a class="wm-back" href="#pain-3">↑ The problem</a>
</div>
<div class="wm-map-head" aria-hidden="true"><span>Pain point</span><span>What Workmate does</span></div>
<ul class="wm-map">
<li><span class="wm-pain">Standard text editors aren't set up to handle variations of letters and CVs, which makes for a lot of juggling different documents</span><span class="wm-fix">Includes a document editor for CVs and letters with tools to help you tailor applications for each role</span></li>
</ul>
</div>

{% figure src="/assets/workmate/documents.webp", large="/assets/workmate/documents-large.webp", alt="The documents editor: a library of CVs and letters filtered by language, an English CV being edited, and its preview", caption="Figure: The documents editor, with CVs and letters in Swedish and English and a preview of the CV being tailored." %}

#### Some other features of Workmate

<div class="wm-wide">

- Local data only
  - Following the design principle of Privacy all user data is stored locally on their machine
- Easy CV import
  - Reads the user's pdf CV to create their in-app CV
  - Records work and educational experience, hard and soft skills, contact details
  - Can handle one and two column layouts as well as creative designs
- Bilingual app (Swedish and English):
  - Interface language options
  - Can extract data from job postings in both languages
    - Reads job titles, skill requirements, experience level
  - The user can prepare applications in both languages

</div>

{% endsection %}


{% section "Challenges" %}

While working on this project I've found there to be some challenges. The most important have concerned the categorization of job postings into occupations, and extracting relevant data from job postings. Getting this right is crucial. Incorrectly categorizing postings or misrepresenting their content can mean the job seeker missing out on opportunities.

<div class="wm-challenges">
<article class="wm-challenge">
<div class="wm-challenge-why">
<h4 class="wm-label"><span class="wm-problem-number">1</span>Web site scraping</h4>
<p class="wm-challenge-kicker">Why it's hard</p>
<p>Careers sites look very different and can change over time. They can also have text elements such as boilerplate text or previews of several postings on one posting page, which can trip up the job description parser.</p>
</div>
<div class="wm-challenge-how">
<p class="wm-challenge-kicker">How Workmate handles it</p>
<ul>
<li>Workmate has rules which handle common careers page formats, and can handle many unknown page formats.</li>
<li>Scraping and parsing will need ongoing effort to maintain. I have processes in place for this, such as a <a class="wm-demo-link" href="/assets/workmate/posting-health-demo.html" target="_blank" rel="noopener" data-title="Posting health dashboard (sample data)">daily health check for failed scrapes and failed parsings</a>, which tracks number of jobs placed in the wrong occupation, the wrong experience level and more.</li>
<li>Workmate lets the user know if it can't reach a site or can't find job postings and thus needs to be checked manually. Among possible situations where this is needed could be if the site does not allow scraping or if the user has entered the wrong URL.</li>
</ul>
<a class="wm-demo-link wm-demo-thumb" href="/assets/workmate/posting-health-demo.html" target="_blank" rel="noopener" data-title="Posting health dashboard (sample data)"><img src="/assets/workmate/posting-health.webp" width="1200" height="800" alt="Posting health dashboard: postings detected, sites failing and failing silently, and a table of sites sorted by days since their last good read" loading="lazy" decoding="async"><span>Open the health check dashboard (sample data)</span></a>
</div>
</article>
<article class="wm-challenge">
<div class="wm-challenge-why">
<h4 class="wm-label"><span class="wm-problem-number">2</span>Job description parsing</h4>
<p class="wm-challenge-kicker">Why it's hard</p>
<p>Job descriptions can vary in their format, and information in the job description needs to be read in its context. The parser needs to be able to tell apart a company with 20 years of experience in a field and one that requires an applicant to have such experience. I wanted the app to work in both English and Swedish too, which adds another layer of complexity.</p>
</div>
<div class="wm-challenge-how">
<p class="wm-challenge-kicker">How Workmate handles it</p>
<p>I first tried using a local LLM to read postings and created structured output, but found that it didn't perform well enough and that it ran slowly on a laptop. I replaced the LLM with pure rules based reading of posts, which turned out to be quicker and more accurate. Before parsing a posting its language is determined. The parser then looks for relevant job data in context based on common writing patterns. This also suits my other goals, like ease of use (user doesn't need to install a local LLM) and low use of resources.</p>
</div>
</article>
<article class="wm-challenge">
<div class="wm-challenge-why">
<h4 class="wm-label"><span class="wm-problem-number">3</span>Matching job postings to occupations</h4>
<p class="wm-challenge-kicker">Why it's hard</p>
<p>It (often) isn't as easy as looking at the title and placing the job posting in a field</p>
<ul>
<li>Job titles can be new and unique</li>
<li>The same job title can be used for very different roles</li>
<li>One job title can hide inside another (General Manager)</li>
<li>Sometimes one posting is for several different roles</li>
<li>Some postings do not name a job title "Join Our ✨Cool✨ Company"</li>
</ul>
</div>
<div class="wm-challenge-how">
<p class="wm-challenge-kicker">How Workmate handles it</p>
<p>To match job postings to their relevant occupations Workmate uses a combination of <a href="https://esco.ec.europa.eu/" target="_blank" rel="noopener">ESCO (European Skills, Competences, Qualifications and Occupations)</a> from the European Commission and the <a href="https://data.arbetsformedlingen.se/dataset/employment-market-taxonomy/" target="_blank" rel="noopener">JobTech Taxonomy</a> from Swedish Public Employment Service. As a base for its own job taxonomy Workmate uses the structure of the JobTech taxonomy and its skills, amended with job titles and skills from the ESCO.</p>
<ul>
<li>Titles from postings are compared to those in the Workmate Job Taxonomy for placement, and the skills mentioned in the posting are compared to those paired with skills for occupations in the ESCO and JobTech. This helps Workmate place postings with ambiguous titles, e.g. to discern whether [X] Architect is a job in software or in building design.</li>
<li>Additionally, Workmate learns skills from placed occupations to apply in placing new postings.</li>
</ul>
</div>
</article>
</div>

{% endsection %}


{% section "Next steps" %}

<p>The prototype is ready for beta testing. My plan is to recruit a few job seekers with the right profile and let them use the program to gather their feedback, and to determine whether the hypotheses are correct by answering</p>

<ul class="wm-checklist">
<li>Right customer?</li>
<li>Right problem?</li>
<li>Right approach?</li>
<li>Will they switch?</li>
<li>Right differentiation?</li>
<li>Does it click?</li>
</ul>

I also have a lot of ideas for features to add, like better reminders (so far it is only a list inside the application), or forwarding emails to the app to update the status of tracked jobs.

{% endsection %}
