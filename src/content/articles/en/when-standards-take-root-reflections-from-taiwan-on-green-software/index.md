---
title: 'When Standards Take Root: Reflections from Taiwan on Green Software'
teaserText: How nine organizations are turning SCI from an open standard into real-world engineering practice.
date: 2026-12-10
published: true
summary: Drawing on SCI use cases presented in Taiwan, Navveen Balani explores how software carbon measurement can inform better engineering decisions.
mainImage: Reflections-from-Taiwan-2.png
mainImageAlt: 'Illustration in green tones on a black background. Two people examine a large folder marked with a magnifying glass. Lines connect it to four icons above (a hexagon, water drops, a lightning bolt and a bin) and to four panels below: a server rack, a document, a cloud and a code window with a leaf. Green Software Foundation logo in the corner'
featured: false
tags:
  - standards
authors:
  - fullName: Navveen Balani
    role: Executive Director
    company: Green Software Foundation
    companyWebsite: ''
    photo: ''
    socialMedia: []
translators: []
originBlogName: ''
publishedOriginUrl: ''
lang: en
---

In November, I visited Taipei for the 2026 Green Software Results Showcase, organized by Taiwan's Ministry of Digital Affairs (MODA). During the event, [nine companies presented how they had applied Software Carbon Intensity (SCI) to 18 software products.](https://moda.gov.tw/en/press/press-releases/21474)

Most of the SCI implementations presented were developed without the Green Software Foundation’s (GSF) direct involvement or prior awareness. For me, that is one of the most encouraging signs of an open standard taking root. But what interested me most was what happened after the score was calculated.

The teams used SCI to examine loading times, processing efficiency, AI workloads, and how performance relates to environmental impact. Some identified new ways to improve their software, while others discovered how much their measurement assumptions influenced the results.

Together, these experiences point to **a broader shift from measuring software carbon intensity as an isolated exercise to making it part of everyday software engineering.**

## **Measuring Software As the First Step**

Software engineering has always involved trade-offs between performance, reliability, security, scalability, and cost. These trade-offs influence architectural decisions, development practices, and how we evaluate software releases.

Historically, environmental impact has been less visible in these decisions, partly because software doesn’t consume electricity on its own. Workloads run on hardware, infrastructure, and services, and their energy use is often spread across multiple environments.

This is where SCI, standardized as ISO/IEC 21031:2024, provides a common measurement foundation.

By measuring software carbon emissions per functional unit, including operational and embodied emissions within the measurement boundary, SCI connects the resources software uses to the work it delivers. That work could be a completed transaction, an API request, or a document processed.

Measurement is an important first step, but it’s only useful if it helps us make better engineering decisions. In Taiwan, I saw organizations making it part of their engineering practice.

## **When Performance and Carbon Tell the Same Story**

MAKAR, a company that builds immersive 3D experiences, offered one example. 

As 3D models became larger and more complex, loading times were affecting the user experience. To address that, the engineering team introduced parallel model loading and improved cache retention. Rather than evaluating success only through performance improvements, such as speed and user experience, they also examined the environmental impact.

The results they reported showed that the optimizations reduced both execution time and carbon emissions per completed operation, with the scale of improvement varying across different workloads.

Faster software is not automatically greener. An optimization can cut execution time, but at the same time make the software draw more power while it runs. Whether it reduces total energy consumption depends on the workload, hardware, and execution characteristics.

By measuring both performance and carbon intensity, the team could evaluate whether improving the former also reduced the latter.

Other organizations applied similar thinking to their systems.

MiTAC Information Technology measured its own sustainability platform, identified emissions inventory exports as an energy hotspot, and used that insight to guide query optimization and caching. Trend Micro examined how detection exception rules could reduce the parsing and logging of trusted, low-risk network traffic, reporting a 17.57% SCI reduction in its test scenario. Fortune Information Systems and Galaxy Software Services both looked at making workflows more efficient, with Galaxy measuring the carbon intensity of its platforms and exploring batch processing as an alternative to individual operations.

All these applications highlighted an underlying engineering question:

**Can we deliver the same functionality, at the needed quality, with less compute waste and lower environmental impact?**

Understanding where resources are consumed and identifying opportunities to use them more effectively is where green software engineering meets good software engineering.

## **Why AI Needs Clearer Measurement Boundaries**

A different angle came from Big-O Information Intelligence. The company demonstrated a diagnostic application that uses feature selection and a decision engine, with the aim of reducing the information passed to a large language model (LLM) and avoiding unnecessary processing.

But measuring the environmental benefits is more complex. The initial SCI assessment covered the CPU-based decision engine, with external LLM inference outside the measurement boundary. That provided a useful baseline for the decision engine. Because feature selection itself requires computation and the AI model consumes resources, it didn’t show whether the complete workflow used less energy or produced fewer emissions. As a next step, the company identified a comparison of raw and reduced LLM inputs, including token consumption, cost, diagnostic quality, and overall computing emissions.

That example stresses why choosing the right boundary matters more as AI applications evolve beyond individual model calls toward multi-step workflows. A component-level measurement may be exactly what an engineering team needs to optimize one part of the system, while an end-to-end measurement may be more appropriate for evaluating a completed AI task. They answer different questions, and the boundary must be appropriate to the scope of the reported result.

By making the boundary explicit, we ensure a component-level result isn’t treated as the environmental footprint of the entire application. This is also a key consideration in the Foundation’s work on SCI for AI, which extends the SCI methodology to AI systems and functional units.

## **Same Software, Different Scores**

Several teams also looked more closely at their measurement methods.

Big-O Information Intelligence compared estimates under distinct hardware measurement boundaries and, depending on the assumptions and boundaries used, reported substantially different results.

An SCI score is only meaningful if we know how it was calculated. Did we measure energy directly or estimate it from utilization? Did we include idle energy? How were shared infrastructure resources allocated? Did we consider embodied emissions? What work did the functional unit represent?

These questions shape how we should interpret results and whether they can be compared across software versions, deployment environments, or organizations. Two systems reporting carbon intensity per transaction aren’t necessarily comparable if the transactions represent different work or the measurement boundaries are inconsistent. Similarly, a lower SCI score doesn’t necessarily demonstrate an improvement if the functional unit or calculation assumptions have changed between measurements.

Consistency and transparency are as important as the score itself.

This doesn’t mean organizations need perfect data to start measuring; their access to infrastructure telemetry, energy measurements, and hardware information will vary. What matters is establishing a defensible baseline, documenting the assumptions, and improving measurement quality when better information becomes available. That way the measurement becomes useful, repeatable, and credible.

## **Carbon as an Engineering Signal**

It was inspiring to hear organizations share their next steps, such as incorporating carbon alongside quality, security, and performance throughout the development lifecycle, tracking environmental improvements across releases, and exploring how to make environmental performance visible to customers.

A single measurement can establish a baseline, but software keeps changing. An optimization that improves efficiency today may not have the same effect several releases later. In performance and reliability, teams already handle this by establishing benchmarks, monitoring changes, and investigating performance drops.

When carbon intensity becomes another engineering signal, it can show teams whether a change increases energy consumption per transaction, whether an optimization reduces carbon intensity, or whether an architectural decision shifts emissions between components.

YouJue Intelligent Technology’s JENNIE CLAW AI agent platform is one example. The company demonstrated a carbon governance dashboard designed to calculate emissions per task. It can track emissions by department and task type, and the results can be used to set carbon budgets. This example shows how environmental measurement can inform product strategy as well as engineering decisions.

However, improving an SCI score doesn’t automatically reduce absolute emissions. As software usage grows, total environmental impact may increase even when individual operations become more efficient. That’s why both perspectives matter: improving the efficiency of the work software performs and understanding the total resources required to deliver it.

## **Why Ecosystem Collaboration Matters**

<figure><img src="1795144828573.jpg" alt="Navveen Balani, Executive Director of the Green Software Foundation, with the TIER team in front of the Green Software Manifesto backdrop at the 2026 Green Software Results Showcase in Taipei."><figcaption>2026 Green Software Results Showcase, Taipei. Photo: Taiwan Institute of Economic Research (TIER)</figcaption></figure>

MODA's first Voluntary Green Software Pilot Program encourages companies to measure emissions and integrate environmental considerations into software development. At the showcase, [MODA, the Taiwan Institute of Economic Research (TIER), and the Taiwan Innovative Software and Services Association (TISSA) jointly released the Green Software Manifesto](https://moda.gov.tw/en/press/press-releases/21474), a moment I was honored to witness on behalf of GSF. MODA plans to promote a voluntary green software labeling scheme next.

The showcase brought together government, research institutions, industry associations, and technology companies. Participants from established software providers to startups shared experiences and discussed implementation challenges—a reminder that tools, education, and guidance can help an organization of any size begin measuring and improving its software.

Openfind Information Technology’s example showed how software carbon measurement can create business value. The company quantified and disclosed emissions associated with its MailCloud email services. As MODA highlighted, this supported customers’ sustainable procurement requirements and helped the company secure additional orders.

The potential for SCI extends beyond traditional software services. Systex Corporation, through Concord System Management Corp., applied SCI to the Penghu GO ferry ticketing system, bringing visibility to the environmental impact of the digital services supporting transportation.

Discussions also pointed to extending adoption to enterprise customers and industries such as healthcare and financial services.

Software providers influence how products are designed and optimized, enterprise customers how they are configured, deployed, and used, and infrastructure providers the environmental characteristics of the systems products run on. Understanding software's environmental impact increasingly requires collaboration across all three domains, and vendor-neutral standards and an open ecosystem are crucial to advancing it.

At the GSF, we help create shared foundations for consistent measurement practices to help identify opportunities for improvement. Real-world implementation informs the development of our standards and tools, making them more accessible and easier to apply. 

## **Beyond the First Score**

I left Taiwan encouraged by the enthusiasm and willingness of the organizations to consider how environmental performance could become part of their development practices.

Now, the opportunity is to move from calculating SCI to engineering with SCI.

**The value of software carbon measurement isn’t in the first number we calculate. It’s in the decisions we make because of it, and the improvements we can demonstrate over time.**

## **Thank You**

I’d like to express my sincere appreciation to TIER for inviting me to participate in the showcase and for the opportunity to share how the GSF is advancing software sustainability through open standards, policy, education, and community collaboration.

My thanks also go to MODA and TISSA for their leadership, collaboration, and support in bringing this initiative together.

Most importantly, I want to recognize all nine participating organizations that took the step of applying SCI to their software products and services: Trend Micro Incorporated; Galaxy Software Services Corporation; Openfind Information Technology, Inc.; Systex Corporation and its two subsidiaries, Concord System Management Corp., TAIWAN INFORMATION SERVICE TECHNOLOGY CO., LTD.; MiTAC Information Technology Corporation; Fortune Information Systems Corporation; BIG-O INFORMATION INTELLIGENCE CORP; YouJue Intelligent Technology; and MAKAR CO., LTD.

Their dedication to experimenting, sharing results, and discussing measurement challenges is what makes initiatives like this meaningful.

## **Join the Conversation**

Across the GSF community, our goal is to make software environmental measurement practical, transparent, and actionable.

If your organization is exploring how to apply SCI, integrate environmental metrics into software engineering, or improve the efficiency of software and AI systems, I’d welcome the conversation. Find out how to get involved in the GSF’s work at [greensoftware.foundation/membership](https://greensoftware.foundation/membership).

_These notes reflect my observations and reflections from the Taiwan Green Software Results Showcase. The examples and reported outcomes are drawn from presentations by participating organizations and, where indicated, the official MODA press release. The reported measurements and outcomes have not been independently verified by the GSF for this article. These reflections are intended to encourage discussion and do not represent a formal Green Software Foundation position._
