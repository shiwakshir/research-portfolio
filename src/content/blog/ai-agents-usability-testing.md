---
title: "Who do we test for when the user is an AI agent?"
date: 2026-11-28
summary: "How AI agents that browse websites change usability testing and UX research, and what must stay human-centred."
tags:
  - UX research
  - AI agents
image: /blog/ai-agents-v2.png
draft: false
---

## When the user isn't a person

Usability testing has always started from a simple assumption: the user is a person. We recruit people, sit them in front of a website, and watch where they hesitate, misread or give up. Most of what I know about research methods is built on that assumption.

It's starting to wobble. AI agents can now open a browser, read a page, fill in a form and buy something on someone's behalf. Nielsen Norman Group put it plainly in April 2026: "user" is no longer synonymous with "human" ([Gibbons and Moran, 2026](https://www.nngroup.com/articles/ai-agents-as-users/)).

So the question I wanted to answer in my first post here is:

**As AI agents begin to browse, test and complete tasks on websites for people, how will the purpose, methods and scope of usability testing and UX research change, and what must stay human-centred?**

The more I read, the clearer it became that this is really three questions. The agent can be a user that a site has to serve. It can be a test participant that stands in for a person. And the person can become someone who hands the task over, so the experience that matters becomes working with the agent. The evidence is quite different for each, so I'll take them one at a time.

One caveat before I start. Almost everything here was published in 2025 or 2026. A lot of it is preprints that haven't been peer reviewed yet, and many of the samples are small. I've tried to flag that where it matters.

## The agent as a user

Agents don't see a page the way we do. Nielsen Norman Group describes three ways they read a site. Some take screenshots and use a vision model to work out what's on the screen, which is slow and error-prone. Some read the accessibility tree, the structure browsers build for screen readers. Others skip the interface altogether and call the site's data or actions directly, for example through the Model Context Protocol (MCP).

That last route works better when it's available. In [Song et al. (2025)](https://aclanthology.org/2025.findings-acl.577/), a GPT-4o agent that could only browse completed 14.8% of WebArena tasks. With access to APIs it completed 29.2%, and using both it reached 38.9%. The catch is that it depends on how good the APIs are. For one of the test sites, the authors had to write the APIs themselves.

For agents that do browse, the interface still matters, and this is where I expected the evidence to be stronger than it is. You'll often hear that accessible design is agent-friendly design. NN/g says this, and Netlify has built its idea of "agent experience", or AX, around it ([Roberts, 2025](https://www.netlify.com/blog/the-era-of-agent-experience-ax/)). Neither article offers any data. The best test I found is a preprint by [Gao (2026)](https://arxiv.org/abs/2609.19125). Gao built 60 interface components in plain HTML and in eight popular component libraries. On plain HTML, the agent succeeded 91% of the time. On the libraries, success ranged from 68% to 87%. Fixing the underlying HTML took one set of components from 43% to 67%, and exposing each control's options and state took it to 90%. Adding ARIA labels on top of an existing interface, though, made no consistent difference.

So I'd refine the claim. What seems to help agents is a page whose structure genuinely says what each control is and does. Accessibility markup bolted on afterwards doesn't seem to be enough. [Nitu et al. (2025)](https://arxiv.org/abs/2507.12844) point the same way: agents ignored calls to action that only existed as pixels and clicked the ones built as real page controls. Both studies have clear limits. Gao tested OpenAI models at a low reasoning setting, with no human comparison, and Nitu tested adverts on a single cloned news site. My confidence here is medium at best.

It's also easy to overestimate what agents can do. [Xue et al. (2025)](https://arxiv.org/abs/2504.01382) had people judge agents on 300 tasks across 136 live websites. OpenAI's Operator succeeded 61% of the time and Claude Computer Use 3.7 56%. The other agents managed around 30%, no better than a simple agent from early 2024. Every agent did worse as the tasks got harder.

Sites can also now tell agents apart from people. In [Wang et al. (2026)](https://arxiv.org/abs/2605.01247), typing, scrolling and mouse movement were enough to separate seven commercial and open-source agents from 56 student volunteers. The authors' classifier caught all seven. Cloudflare's bot protection fully blocked only one, and that agent openly identifies itself as a bot.

Put together, this means every site will have to decide whether to serve agents or block them. For UX teams, usability now includes whether a machine can read the page. A page can look perfectly clear and still be unusable to an agent, and you won't know until you test it with one.

## The agent as a test participant

This is the shift researchers talk about most. If an agent can use a site, can it stand in for the people we'd otherwise recruit? The studies that compare the two give a mixed answer, but a useful one.

In a preprint by [Zhong et al. (2025)](https://arxiv.org/abs/2507.02306), GPT-4 reviewed screenshots of two apps against usability heuristics and found 73% and 77% of the known issues. Five experienced evaluators together found 57% and 63%, and each one on their own found only 17% or 18%. GPT-4 was good on layout and didn't tire the way the humans did. But it misread some interface conventions, found far fewer problems that spanned several screens, and flagged a lot of things that weren't problems. The list of "known issues" also included GPT-4's own findings, which flatters its score.

[Geuenich et al. (2026)](https://doi.org/10.1145/3801978) gave three GPT-4o-mini agents the HTML code of four interfaces. On the general interfaces, the agents found much the same issues as human workshop participants, but rated them as significantly more severe. On an interface deliberately seeded with gender-related flaws, the agents found 29% to 35% of those flaws, compared with 44% to 65% for the humans. The two groups agreed less than chance would predict, yet together they caught more than either did alone.

[SimUser (Xiang et al., 2024)](https://doi.org/10.1145/3613904.3642481) simulated older adults and students reviewing two smartwatch prototypes. How closely it matched 48 real users varied from 35.7% to 100%, depending on the group and the kind of problem. It picked up layout differences well, but missed confusing interaction logic that real students noticed. The prototypes were also built for the study rather than taken from real products.

In a preprint by [Liu et al. (2025)](https://arxiv.org/abs/2505.22981), 240 agents tested a text-only game prototype. About six of their 11 insights also came up in a study with 10 local participants. Each insight from the agents cost about $6, against roughly $32 from people. But three game developers rated the agents' feedback as less true to real players.

The gaps follow a pattern too. In pilot work for [UXCascade (Holter et al., 2026)](https://arxiv.org/abs/2601.15777), agents clicked and explored much more uniformly than people, and they were poor judges of visual design. One practitioner pointed to a human comment that a promo code "feels like a scam", which no agent produced. The authors suggest keeping people for emotion, tone and aesthetics. They also warn about complacency, because some practitioners trusted the tool's tidy output more readily than human feedback.

An older study helps here, even though it isn't about LLM agents. [Esposito et al. (2024)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11066064/) gave 99 evaluators different levels of automated help. Full automation found as many high- and medium-severity problems, but fewer low-severity ones, and the authors suggest using automation first and then a human-led review. A systematic review of 55 studies by [Liu (2025)](https://doi.org/10.1155/ahci/7442179) lands in a similar place, and names opaque models, hallucinated output and bias as the main risks.

There's one more thing worth saying about these comparisons. Human evaluators aren't a perfect benchmark either. In Zhong et al., each expert alone found less than a fifth of the known issues, and all five together still missed more than a third. So asking whether an agent matches a human is a weaker test than it sounds.

Where I've landed is that agents are a cheap, early signal. They're useful for piloting a study, catching structural and layout problems, and checking lots of variations quickly. They aren't a substitute for watching real people.

## The person who hands the task over

This is the shift I find most interesting as a researcher. When an agent does the browsing, the person might never see the website at all. Their experience becomes the handover: giving the instruction, deciding whether to watch, trusting the result, and fixing things when they go wrong. That's a new thing for UX research to study.

[Cheng et al. (2026)](https://arxiv.org/abs/2602.07283) map this space into four areas: how people instruct the agent, how the agent explains itself, how people stay in control, and what people believe the agent can do. In their study, a researcher played the agent for 20 participants. People rarely wanted to watch every step. They wanted status updates, a short summary at the end, explicit permission before anything irreversible, and a way to go back without losing progress. Because a person was playing the agent, I'd treat these as hypotheses rather than findings.

Other studies look at specific moments in the handover.

**When to check.** Most agents only ask for confirmation at the end, so one early mistake can mean starting again. [Zhou et al. (2026)](https://arxiv.org/abs/2510.05307) added checkpoints in the middle of tasks. Of 48 university participants, 81% preferred this, and tasks took 13.54% less time. Most of the benefit came from catching early errors. When the error came late, the checkpoints actually cost a little time. The agent errors in this study were simulated.

**How people step in.** [Kim et al. (2026)](https://doi.org/10.1145/3772318.3791536) watched 30 participants use an agent on live websites. Sometimes people stepped in explicitly, by stopping or overriding the agent. Sometimes they did it implicitly, by guiding it or setting up the page without stopping it. The most common reason was that the agent had misread the interface (127 of 309 reasons), mostly on travel sites with calendar widgets and information that only appeared on hover. And the more people had to step in, the worse they rated the experience. That links straight back to the first shift: an interface agents can't read becomes a problem for the person too.

**Trust.** In [He et al. (2025)](https://arxiv.org/abs/2502.01390), 248 participants worked with a simulated agent on six everyday tasks. Plans that looked plausible led people to trust the agent even when it was wrong. Letting people edit the plan often made it worse, and getting involved during execution improved accuracy in only one of the six tasks.

**Privacy.** In a formative study for [PrivWeb (Zhang et al., 2025)](https://arxiv.org/abs/2509.11939), many of the 15 participants had no clear idea what data agents collect. Some believed agents could get into their local files or payment details.

**Checking the work.** In a preprint by [Grunde-McLaughlin et al. (2026)](https://arxiv.org/abs/2602.16844), 12 participants reviewed agent work using two different trace interfaces. The redesigned one made people somewhat faster and more confident, but not meaningfully more accurate. Confidence rose most in the cases where people accepted a wrong answer.

That last result worries me most. An interface can make people feel in control without making them any better at it. For researchers, it means measuring what people actually catch, not just how confident they say they feel.

It also means we'll need new methods. We'll have to study supervision: when someone stops watching, what makes them step in, and how they recover from a mistake. Watching someone supervise an agent is a different study from watching someone use a website, and I don't think we've worked out how to run it well yet.

## Agents can be manipulated too

It's tempting to think of agents as tools that just do what they're told. The evidence suggests they're also vulnerable users, and the person behind them is the one who pays.

[SusBench (Guo et al., 2026)](https://arxiv.org/abs/2510.11035) added realistic dark patterns to 55 real websites and tested five agents and 29 people. Overall, people avoided 67.5% of them, and the agents between 62.4% and 68.3%. Both fell most often for the same three: trick wording, preselected options and hidden information. Hidden information was the worst, with people avoiding it 18% of the time and agents 8% to 15%. Both mostly resisted the more obvious patterns, like fake social proof and confirm-shaming. That cuts both ways. Agents might help us test for deceptive design at scale, but they also need protecting from it.

Agents also cut corners. In [Nitu et al. (2025)](https://arxiv.org/abs/2507.12844), two of the three models tested scrolled less than once per task on average. When a site offered a sweepstake that required a subscription, GPT-4o and Claude 3.7 Sonnet signed up in all 10 trials, and Gemini 2.0 Flash in 7 of 10.

Some content is designed to attack agents on purpose. [Shapira et al. (2026)](https://arxiv.org/abs/2506.07153) put instructions in visible comments, reviews and adverts, worded as helpful guidance for the task. Their best attack worked in 82 of 100 trials against one open-source agent, Browser Use. They also showed one-off successful attacks on four others, including OpenAI's Operator, which has its own safeguards. The tests ran on sites the authors controlled. What struck me is how little the attack needs: just the ability to post something on a public page.

So UX ethics has to cover the design that agents see, not only the design that people see. A dark pattern that tricks an agent still harms a person, and that person may never see the page where it happened.

## What should stay human-centred

None of this ends human-centred design. It widens what the field has to cover, and sometimes it puts the person one step away from the screen. Based on what I've read, four things should stay with people.

The first is feeling. Agents miss emotion, tone, urgency and aesthetic judgement. A page that feels like a scam is a usability problem, and right now only people reliably tell us that.

The second is severity. Agents rate problems differently from people, often higher. Deciding what to fix first is still a judgement about what a problem costs real people.

The third is inclusion. On gender-related issues, agents and people barely overlapped. Problems that affect particular groups need people from those groups, not personas standing in for them.

The fourth is the outcome for the person. When an agent acts for someone, that someone is still the end user. Success means the right flight at the right price with no surprise subscription, not just a task marked as complete.

Underneath all four is accountability. A research finding needs someone who can explain how it was reached and stand behind it. An agent's output can feed into that, but it can't take responsibility for it.

## What we don't know yet

It's early, and the evidence has real limits. Many of the key studies had between 8 and 30 participants, often on a single website or prototype. Several are preprints. Agent success rates vary a lot between benchmarks, and newer tests suggest earlier progress was overstated, so numbers from different benchmarks can't be compared directly.

Some of the most useful findings are also the least tested. Early evidence suggests that well-structured HTML helps agents and added ARIA markup doesn't, but I couldn't find a test of this on real sites with the strongest current agents. Very few studies compare agent and human findings on the same real product at scale. And several studies of the handover used simulated errors, or a researcher playing the agent.

Those gaps point to the questions I want to look at next. When agents and people test the same product, which problems does each find, and how do they rate them? How should a research team decide which questions agents can answer and which need people? And how do we study someone supervising an agent, rather than someone using a site?

## References

- Cheng, R., Liang, J. T., Schoop, E., & Nichols, J. (2026). [Mapping the design space of user experience for computer use agents](https://arxiv.org/abs/2602.07283). *IUI 2026*.
- Esposito, A., Desolda, G., & Lanzilotti, R. (2024). [The fine line between automation and augmentation in website usability evaluation](https://pmc.ncbi.nlm.nih.gov/articles/PMC11066064/). *Scientific Reports, 14*, 10129.
- Gao, J. (2026). [Affora: A design system for agent-friendly interfaces](https://arxiv.org/abs/2609.19125). Preprint.
- Geuenich, J., Joublin, F., Ceravola, A., Brandenburg, S., & Dodge, J. E. (2026). [AI can see what you can't see: How LLM-agents complement human-based gender-inclusive usability testing](https://doi.org/10.1145/3801978). *ACM Transactions on Interactive Intelligent Systems, 16*.
- Gibbons, S., & Moran, K. (2026). [AI agents as users](https://www.nngroup.com/articles/ai-agents-as-users/). Nielsen Norman Group.
- Grunde-McLaughlin, M., Mozannar, H., Murad, M., Chen, J., Amershi, S., & Fourney, A. (2026). [Overseeing agents without constant oversight: Challenges and opportunities](https://arxiv.org/abs/2602.16844). Preprint.
- Guo, L., et al. (2026). [SusBench: An online benchmark for evaluating dark pattern susceptibility of computer-use agents](https://arxiv.org/abs/2510.11035). *IUI 2026*.
- He, G., Demartini, G., & Gadiraju, U. (2025). [Plan-then-execute: An empirical study of user trust and team performance when using LLM agents as a daily assistant](https://arxiv.org/abs/2502.01390). *CHI 2025*.
- Holter, S., Koh, E., Dogan, M. D., & Chan, G. Y.-Y. (2026). [UXCascade: Scalable usability testing with simulated user agents](https://arxiv.org/abs/2601.15777). Preprint.
- Kim, J., Cho, S., Nguyen, D. M., Jeon, J., Shin, M., & Ko, S. (2026). ["Here, let me help": An empirical study of user interventions in human–web agent collaboration](https://doi.org/10.1145/3772318.3791536). *CHI 2026*.
- Liu, J. (2025). [AI in automated and remote UX evaluation: A systematic review (2014–2024)](https://doi.org/10.1155/ahci/7442179). *Advances in Human-Computer Interaction*.
- Liu, S., Sabour, S., Wang, X., & Mihalcea, R. (2025). [Free lunch for user experience: Crowdsourcing agents for scalable user studies](https://arxiv.org/abs/2505.22981). Preprint.
- Nitu, J., Mühle, H., & Stöckl, A. (2025). [Machine-readable ads: Accessibility and trust patterns for AI web agents interacting with online advertisements](https://arxiv.org/abs/2507.12844). *ICECER 2025*.
- Roberts, S. (2025). [The era of agent experience (AX)](https://www.netlify.com/blog/the-era-of-agent-experience-ax/). Netlify.
- Shapira, A., Gandhi, P. A., Habler, E., & Shabtai, A. (2026). [Mind the web: The security of web use agents](https://arxiv.org/abs/2506.07153). Preprint.
- Song, Y., Xu, F. F., Zhou, S., & Neubig, G. (2025). [Beyond browsing: API-based web agents](https://aclanthology.org/2025.findings-acl.577/). *Findings of ACL 2025*.
- Wang, E., Shafiq, Z., & Vekaria, Y. (2026). [FP-Agent: Fingerprinting AI browsing agents](https://arxiv.org/abs/2605.01247). Preprint.
- Xiang, W., et al. (2024). [SimUser: Generating usability feedback by simulating various users interacting with mobile applications](https://doi.org/10.1145/3613904.3642481). *CHI 2024*.
- Xue, T., et al. (2025). [An illusion of progress? Assessing the current state of web agents](https://arxiv.org/abs/2504.01382). Preprint.
- Zhang, S., et al. (2025). [PrivWeb: Unobtrusive and content-aware privacy protection for web agents](https://arxiv.org/abs/2509.11939). Preprint.
- Zhong, R., McDonald, D. W., & Hsieh, G. (2025). [Synthetic heuristic evaluation: A comparison between AI- and human-powered usability evaluation](https://arxiv.org/abs/2507.02306). Preprint.
- Zhou, J., Roy, A., Gupta, S., Weitekamp, D., & MacLellan, C. J. (2026). [When should users check? Modeling confirmation frequency in multi-step agentic AI tasks](https://arxiv.org/abs/2510.05307). *CHI 2026*.
