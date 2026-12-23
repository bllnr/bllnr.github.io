---
layout: layouts/base.njk
title: "ROBUST | AI-Powered H&S Report Categorization"
social_title: "ROBUST | AI-Powered H&S Report Categorization"
description: "An AI-powered solution that automatically validates and categorizes Health & Safety incident reports, enabling data-driven decision making at IKEA."
social_description: "Transform safety data validation with AI-powered automated categorization for Health & Safety reports."
order: 3
card_title: "ROBUST"
card_summary: "Health & safety predictions for IKEA"
card_meta: "Team project · 2025"
card_image: "/assets/ikea_fig_half.svg"
styles:
  - /styling/robust.css
footer_note: "© 2025 ROBUST Project - Chalmers University of Technology"
---

<section class="rb-hero">
<div class="page rb-hero-inner">
<picture class="rb-hero-picture">
<source media="(max-width: 1000px)" srcset="/assets/ikea_fig_half.svg" />
<img src="/assets/ikea_fig.svg" alt="Safety Illustration" />
</picture>
<div class="rb-hero-text">
<h1>ROBUST</h1>
<p class="rb-hero-lead">An AI-powered solution that automatically categorizes Health &amp; Safety incident reports, enabling data-driven decision making for safer workplaces.</p>
<p class="project-meta"><strong>PROJECT: ROBUST</strong><br />Sustainable Digitalization in Practice (TEK830, 2025)</p>
</div>
</div>
</section>

{% section %}

{% sequence "The Context", "Why We Built This" %}

{% split %}
##### The Problem

Safety analysts currently spend significant time manually reviewing and correcting miscategorized incident reports. This repetitive work prevents them from focusing on meaningful analysis that could identify patterns, prevent future incidents, and improve workplace safety.
{% column %}
##### Our Solution

By leveraging Machine Learning technology, our tool automatically suggests Safety Areas in IKEAs Incident and Accidents reporting systems. This allows analysts to immediately begin their analysis with clean, accurate data, accelerating decision-making and improving overall safety outcomes.
{% endsplit %}

{% endsection %}

{% section "The Innovation" %}

{% callout %}
Our Machine Learning powered tool automatically suggests Safety Area Categories in Incident and Accident reporting
{% endcallout %}

{% sequence "The Advantages", "What ROBUST provides" %}

<div class="rb-cards rb-cards--plain">
<div class="rb-card">
<h5>Time Savings</h5>
<p>Correctly categorized reports frees analysts from unnecessary data wrangling, and provides more time to focus on meaningful analysis</p>
</div>
<div class="rb-card">
<h5>Enhanced Safety</h5>
<p>More accurate categorization leads to better insights and a safer work environment</p>
</div>
<div class="rb-card">
<h5>Sustainable Impact</h5>
<p>Aligns with IKEAs Sustainability Actions “<em>to continue to support secure, safe and healthy working conditions</em>”.</p>
</div>
</div>

{% sequence "The Workflow", "From Report to Prediction" %}

Here is how the system processes data in real-time to assist safety analysts. Each report is sorted into one of three Safety Areas: Health & Safety, Fire Safety or Environmental Safety. The report below is a made-up example.

##### How It Works

<ol class="rb-workflow">
<li>
<p>Coworker submits an Initial incident report</p>
<p class="rb-chip rb-chip--report">“Smoke came from a battery charger in the warehouse.”</p>
</li>
<li>
<p>Incident description is sent to the ROBUST system</p>
<p class="rb-chip rb-chip--model">ROBUST</p>
</li>
<li>
<p>ROBUST produces a Safety Area prediction, along with a confidence score</p>
<ul class="rb-areas">
<li class="rb-chip rb-chip--predicted">Fire Safety</li>
<li class="rb-chip">Health &amp; Safety</li>
<li class="rb-chip">Environmental Safety</li>
</ul>
</li>
<li>
<p>The Safety Area prediction is displayed as the default option in the incident reporting system.</p>
<div>
<p class="rb-chip rb-chip--field">Fire Safety</p>
<p class="rb-chip-hint">87% confidence</p>
</div>
</li>
<li>
<p>It is always possible for a coworker to change the Safety Area category, enabling human oversight.</p>
<p class="rb-chip rb-chip--field"><span><s>Fire Safety</s> Health &amp; Safety</span></p>
</li>
</ol>

{% endsection %}

{% section "Try It Yourself" %}

See how our AI-powered system identifies categories for Health & Safety reports.

<iframe class="rb-demo" src="/projects/robust/demo/demoPopup.html" title="Interactive Demo - Safety Classification System"></iframe>

{% endsection %}

{% section "Presentation" %}

<p class="rb-slides-link"><a href="https://drive.google.com/file/d/1mBULm9MT1PMWSZp3zfr7V3uxkfBjjPEe/view?usp=sharing" target="_blank" rel="noopener noreferrer">→ See slides</a></p>

<div class="rb-presentation">
<video src="/projects/robust/project-assets/FinalVideo_Team1.mp4" class="project-image-lead" controls playsinline preload="metadata" aria-label="Presentation"></video>
</div>

{% endsection %}

{% section "Theory of Change" %}

From outputs to measurable outcomes, culminating in real-world impact

<div class="rb-cards rb-flow">
<div class="rb-card">
<h4>Outputs</h4>
<p class="rb-card-aside">What we deliver</p>
<p class="rb-metric"><span class="rb-metric-value">30,000</span> AI predictions per year</p>
<ul>
<li>2 per IKEA Industry employee</li>
<li>Automated Safety Area categorizations</li>
</ul>
</div>
<div class="rb-card">
<h4>Outcomes</h4>
<p class="rb-card-aside">Measurable improvements</p>
<p class="rb-metric"><span class="rb-metric-value">85→90%</span> Accuracy improvement</p>
<ul>
<li>+1,500 correct reports/year</li>
<li>125 hours saved annually</li>
<li>3 days faster routing</li>
</ul>
</div>
<div class="rb-card">
<h4>Impact</h4>
<p class="rb-card-aside">Real-world change</p>
<p class="rb-metric"><span class="rb-metric-value">Safer Workplaces</span> Fewer and less severe incidents</p>
<ul>
<li>Proactive prevention measures</li>
<li>Improved employee well-being</li>
<li>Data-driven safety culture</li>
</ul>
</div>
</div>

{% endsection %}

{% section "Next Steps" %}

Building toward excellence

<ol class="rb-roadmap">
<li>
<h3>Performance Improvements</h3>
<ol class="rb-steps">
<li><h4>Ground Truth Labeling</h4><p>By local domain experts</p></li>
<li><h4>Location Parameters</h4><p>Include precise context</p></li>
<li><h4>Low Confidence Targeting</h4><p>Focus on edge cases</p></li>
</ol>
</li>
<li class="rb-milestone">
<div>
<p class="project-meta">Milestone</p>
<h3>Ready to Launch</h3>
</div>
<p>90% Recall for all Safety Areas</p>
</li>
<li>
<h3>User Feedback Loop</h3>
<div>
<p>Improve model performance iteratively</p>
<ul class="rb-loop">
<li>Collect</li>
<li>Learn</li>
<li>Improve</li>
<li>Repeat</li>
</ul>
</div>
</li>
<li>
<h3>New Capabilities</h3>
<ol class="rb-steps">
<li><h4>Category Suggestions</h4><p>Incident vs. Accident classification</p></li>
<li><h4>Sub-Category Intelligence</h4><p>Near-miss, Unsafe Behavior, and more</p></li>
</ol>
</li>
</ol>

{% endsection %}

{% section "Technical Overview" %}

How ROBUST works, how we keep it safe, and how we measure performance.

<div class="rb-topics">
<div class="rb-topic">
<div>
<h3>Technical Architecture</h3>
<p class="rb-card-aside">How the system processes a report and returns a suggestion.</p>
</div>
<div>
<h4>Input and Encoding</h4>
<ul>
<li>Users supply a short description of an incident in any language.</li>
</ul>
</div>
<div>
<h4>Modeling and Serving</h4>
<ul>
<li>Existing functionality in the accident reporting system is used to make an API call to ROBUST.</li>
<li>A lightweight classifier uses embeddings to predict the most likely Safety Area category and a confidence score.</li>
<li>The Safety Area prediction is pre-selected in the accident reporting system.</li>
<li>The confidence score is displayed with the prediction for transparency.</li>
</ul>
</div>
</div>
<div class="rb-topic">
<div>
<h3>Safety and Privacy</h3>
<p class="rb-card-aside">Measures we take to protect people and their data.</p>
</div>
<div>
<h4>Data Handling</h4>
<ul>
<li>Translation of training data, as well as machine learning training has been done locally, to prevent exposure of private and proprietary information.</li>
</ul>
</div>
<div>
<h4>Governance and Human Oversight</h4>
<ul>
<li>The coworker always has the ability to select another Safety Area.</li>
<li>When a low-confidence prediction is produced it is not forwarded to the incident reporting system. This ensures that in the event of a low quality prediction being made, a human always makes the call.</li>
</ul>
</div>
</div>
<div class="rb-topic">
<div>
<h3>Performance and Scalability</h3>
<p class="rb-card-aside">How our product performs and how it scales in IKEAs organization.</p>
</div>
<div>
<h4>Model Performance</h4>
<ul>
<li>We aim for high performance. Our first milestone is 90% Recall (True Positive Rate).</li>
<li>We have a number of practical steps planned to improve performance, and ensure continued improvement beyond the milestone.</li>
</ul>
</div>
<div>
<h4>Scalability</h4>
<ul>
<li>ROBUST is scalable across global operations.</li>
<li>Our system is trained on a dataset containing incident reports in IKEA Industry factory languages, e.g. Polish and Portuguese.</li>
<li>The underlying LLM technology supports yet more languages. Early tests have been successful for incident reports in languages outside of the training data. This enables easy transition to new markets.</li>
<li>Lightweight technology that does not require high amount of compute power, and leverages features in IKEAs current Incident &amp; Accident Reporting system for easy deployment across the organization.</li>
</ul>
</div>
</div>
</div>

{% endsection %}

{% section "Design Thinking" %}

Our innovation addresses key design principles to ensure meaningful and sustainable impact

<div class="rb-cards rb-cards--two rb-cards--plain">
<div class="rb-card">
<h4>Usability<svg class="rb-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg></h4>
<p class="rb-card-aside">Who &amp; What</p>
<ul>
<li><strong>Users:</strong> Manufacturing Team Leaders at IKEA who categorize incident and accident reports</li>
<li><strong>Stakeholders:</strong> Safety analysts at IKEA who process incident and accident reports</li>
<li><strong>Problem:</strong> Incorrect categorization delaying, and taking time away from, meaningful analysis</li>
<li><strong>Solution:</strong> Automated categorization delivers clean data, making analysis and prevention the focus</li>
</ul>
</div>
<div class="rb-card">
<h4>Feasibility<svg class="rb-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg></h4>
<p class="rb-card-aside">How We Build It</p>
<ul>
<li>Machine learning models trained on IKEA safety report data</li>
<li>Natural language processing to understand report context and content</li>
<li>Integration with existing safety reporting systems</li>
<li>User interface enabling correct categorization</li>
</ul>
</div>
<div class="rb-card">
<h4>Viability<svg class="rb-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg></h4>
<p class="rb-card-aside">IKEA alignment</p>
<ul>
<li>Directly supports IKEA's commitment to employee safety and well-being</li>
<li>Enables data-driven decision making in safety operations</li>
<li>Multi-language solution scalable across IKEA's global operations and facilities</li>
<li>Contributes to operational excellence and continuous improvement culture</li>
</ul>
</div>
<div class="rb-card">
<h4>Sustainability<svg class="rb-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path></svg></h4>
<p class="rb-card-aside">Impact and Considerations</p>
<ul>
<li><strong>Social:</strong> Safer work environment through better data analysis and incident prevention</li>
<li><strong>Environmental:</strong> Fewer accidents lead to less waste and downtime</li>
<li><strong>Economic:</strong> Increased analyst productivity and reduced operational costs</li>
<li><strong>Risks:</strong> Ensuring algorithm accuracy; maintaining data privacy and security</li>
</ul>
</div>
</div>

{% endsection %}

{% section "Personas" %}

Meet the people behind the data, the colleagues using ROBUST to make IKEA Industry locations safer

<div class="rb-personas">
<article class="rb-persona">
<header>
<img src="/projects/robust/project-assets/man.png" alt="" />
<div>
<h4>Sam Trygg</h4>
<p class="rb-card-aside">Team Leader at IKEA Industries Hultsfred</p>
</div>
</header>
<blockquote>
<p>I am responsible for continued safety reporting when a team mate has reported an incident or accident. While I have received some safety training to help me determine the correct Safety Area of a report, I often come up against situations when the correct category isn't completely obvious. Often I have a lot of pressing issues to attend to, and don't really have time to check the manual. On the other hand, I care about my team members and feel strongly about safety. <strong>I want to get the reports right, so that accidents can be prevented.</strong></p>
</blockquote>
<div class="rb-persona-after">
<h5>With ROBUST:</h5>
<p>ROBUST has been really useful, by providing helpful suggestions for Safety Area categorizations, so that I need to spend less time second guessing, and can get on to making sure that things run smoothly on the factory floor.</p>
</div>
</article>
<article class="rb-persona">
<header>
<img src="/projects/robust/project-assets/woman.png" alt="" />
<div>
<h4>Kim Säker</h4>
<p class="rb-card-aside">Health &amp; Safety Data Analyst at IKEA Industries Kazlu Ruda</p>
</div>
</header>
<blockquote>
<p>I review accident and incident reports from factory workers and prepare insights for leadership to act on. Even though I feel highly motivated by the impact my work can have on creating a safer, more sustainable workplace, I feel a lot of frustration. This frustration comes from me <strong>having to spend a large portion of my time re-checking, cleaning, and reclassifying data</strong> before I can produce insights for management. This reduces the time I have to identify trends, design preventive measures, and recommend improvements that could prevent future incidents.</p>
</blockquote>
<div class="rb-persona-after">
<h5>With ROBUST:</h5>
<p>My experience with ROBUST has been very positive. Now I can trust the data quality from the start and spend much more time on meaningful analysis and proactive safety improvements.</p>
</div>
</article>
</div>

{% endsection %}

{% section "Data Integration Ecosystem" %}

ROBUST can be integrated with IKEA datasets to reveal patterns, drive insights, and reinforce systems thinking across operations.

{% split %}
##### Personnel Systems Link

- Measure safety impact on sick leave statistics
- Track worker satisfaction and retention rates
- Optimize training based on incident patterns
{% column %}
##### Cross-Functional Intelligence

By connecting H&S data with personnel systems, we create a comprehensive view of workplace safety that enables proactive risk management and data-driven decision making across all IKEA operations.

Data Integration could later be extended to include data systems such as Production Data and Energy Data, to provide even deeper insight.
{% endsplit %}

{% endsection %}

{% section "References" %}

Resources and research supporting our innovation

### Validation & Research

Our approach is informed by user interviews and early prototype testing. We've identified key pain points in the current manual process and validated that automated categorization can likely save analysts several hours each week, time that can be redirected toward proactive safety initiatives and in depth data analysis.

<div class="rb-cards rb-sources">
<div>
<h4>Client research</h4>
<ul>
<li><a href="https://www.ikea.com.tw/en/about/climate-environment/strategy" target="_blank" rel="noopener noreferrer">IKEA Sustainability Strategy 2025-2030</a></li>
<li><a href="https://www.ikea.com/global/en/our-business/how-we-work/iway-our-supplier-code-of-conduct/" target="_blank" rel="noopener noreferrer">IKEA IWAY Supplier Code of Conduct</a></li>
<li>IKEA Q&amp;A Session (with Annelie Himmler-Olausson, 19 September 2025)</li>
</ul>
</div>
<div>
<h4>Interviews</h4>
<ul>
<li>Professor in the Work Environment field</li>
<li>Solutions Architect in Automotive Engineering</li>
<li>Logistics Manager with incident reporting responsibilities</li>
<li>HR representative with specialty in incident and accidents</li>
<li>Warehouse worker for building scaffolds</li>
</ul>
</div>
<div>
<h4>Supporting Materials</h4>
<ul>
<li><a href="https://www.ilo.org/resource/news/nearly-3-million-people-die-work-related-accidents-and-diseases" target="_blank" rel="noopener noreferrer">Nearly 3 million people die of work-related accidents and diseases each year (ILO)</a></li>
<li><a href="https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Accidents_at_work_statistics" target="_blank" rel="noopener noreferrer">There were 3 286 fatal accidents at work in the EU in 2022 (Eurostat)</a></li>
<li><a href="https://eandt.theiet.org/2019/10/10/lack-reliable-data-workplace-risk-putting-employees-danger" target="_blank" rel="noopener noreferrer">Lack of reliable data on workplace risk putting employees in danger</a></li>
</ul>
</div>
</div>

{% endsection %}

{% section "Our Team" %}

Meet the innovators behind ROBUST

<ul class="rb-team">
<li><img src="/projects/robust/project-assets/guy_brown.png" alt="" class="rb-portrait" />Viktor Eriksson</li>
<li><img src="/projects/robust/project-assets/gal_blonde.png" alt="" class="rb-portrait" />Isabell Nordmark</li>
<li><img src="/projects/robust/project-assets/guy_blonde.png" alt="" class="rb-portrait" />Thomas Mathiassen</li>
<li><img src="/projects/robust/project-assets/gal_brunette1.png" alt="" class="rb-portrait" />Tilda Alm</li>
<li><img src="/projects/robust/project-assets/guy_blonde.png" alt="" class="rb-portrait" />Filip Hansson</li>
<li><img src="/projects/robust/project-assets/gal_brunette2.png" alt="" class="rb-portrait" />Rima Safady</li>
</ul>

{% endsection %}
