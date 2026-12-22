---
layout: '@/templates/BasePost.astro'
title: Building Got Cheap. Knowing Your User Did Not.
description: Jeff Patton went on Lenny's Podcast to talk about what AI is not changing. Here is what I took from it as an engineer, and a twenty minute user mapping exercise to run before you tell an agent to build anything.
pubDate: 2026-12-21T20:00:00.000Z
skill:
  name: map-the-user-story
  when: 'I am about to build a feature, product or prototype, or I ask you to build one, and nobody has yet said who it is for and what they do step by step.'
  brief: 'Run the user mapping exercise from the post with me before any code is written. Ask one question at a time. Name who is in the story, agents and other systems included. Write the outcome for them and the impact for us as separate things. Lay out their steps left to right, break each step down, and mark where it hurts today. Label every pain as seen, measured or guessed, and never invent users or evidence for me. Then sort the pieces into good, better and best, draw the smallest release that still gets the person to the end of the story, and write down what we will check after it ships. Show me the map as a table like the one in the post and keep it short. If most of the map is guesses, tell me to go talk to a user before we build.'
---

Lenny Rachitsky had Jeff Patton on his podcast for an episode called [A grounding conversation on what AI is not changing](https://www.lennysnewsletter.com/p/a-grounding-conversation-on-what). Patton wrote _User Story Mapping_ and has been coaching product teams for more than twenty years.

His argument, short version: nothing about what makes a product good has changed. A product works when it solves a problem for someone, they keep using it, and the company gets paid as a result. Building was never the hard part. Now agents have made building close to free, so we can arrive at the wrong thing sooner than ever. In his words: "AI allows us to do dumb things faster."

He is right. And I think engineers need to hear it more than product managers do, because we are the ones holding the agent. Nothing stands between an idea and a shipped feature anymore except us.

![Two pairs of bars. Building it used to take a long time and now takes very little. Knowing who it is for takes the same time as before.](/assets/images/map-the-user-first/cheap-build.svg)

## The Dancing Bear

Patton borrows a term from Alan Cooper: dancing bearware. Nobody at the circus thinks the bear is a good dancer. They are amazed that it dances at all.

That is the feeling of a vibe-coded app. I typed three sentences and a working thing appeared. The excitement is real, but it is about the fact that the thing exists. It says nothing about whether the thing is good, or whether anyone needs it.

He tells a story about a company with 2.65 million users, people who were in the product every day. The internal teams said a big new piece could not be done by the end of the year. Leadership found an outside firm that said it could be done with AI. It was. They shipped it, and the users hated it.

Then he tells one on himself. He built a Claude plugin for story mapping, his own method, based on what he thought people should do. He did not talk to the people who would use it first. When he finally sat down with them, he found a pile of things he had not thought about.

He has taught this for twenty years and he skipped it. I am going to assume I skip it too.

## The Two Things

Asked how he spots a good product team, Patton gives two tests.

1. **They spend time with the people who use the product.** Every week. If you have to open your calendar to remember the last time, it has been too long. You know it is enough when you can see a problem coming before it turns up in a support ticket.
2. **After they ship, they look at what happened.** Did anyone use it? Did it help? He says he walks into teams that are proud of a release and cannot answer either question.

Under both sits a model he has drawn for years: output, outcome, impact. Output is what you ship. Outcome is what gets better for the person using it. Impact is what your company gets because of that, and it shows up later.

![Three boxes joined by arrows: output is what you ship, outcome is what gets better for the person, impact is what the company gets because of it. Only output is nearly free now.](/assets/images/map-the-user-first/output-outcome-impact.svg)

Agents made output nearly free. They did nothing for the other two.

## Be the Doctor

Patton's oldest metaphor is the waiter and the doctor. A good waiter brings you what you ordered. Try that with a doctor. Walk in and name the prescription you want, and the doctor will ask where it hurts.

Here is what struck me. A coding agent is the best waiter ever hired. It will bring you whatever you order, fast, and tell you it was a great choice. So someone in the chain has to be the doctor. If you are the one typing the prompt, it is you.

![A line running from waiter, who brings what you ordered, to doctor, who asks where it hurts. Your coding agent sits at the waiter end. You need to be at the doctor end.](/assets/images/map-the-user-first/waiter-doctor.svg)

He goes further with the SOAP note, the format clinicians use: subjective, objective, assessment, plan, then come back and see what happened. Subjective is what you learn sitting with the person. Objective is the test results. Leaning on only one of them is malpractice.

I work in healthcare software, so that one landed. An agent that reads every review and support ticket gives you something close to the objective half. It was not in the room when a real person got stuck. You need both, and one of them still takes a person.

## The Map

Patton's tool for this is the story map, and it is simple. Left to right, it tells the story of what a person does, step by step. Top to bottom, it breaks each step into smaller pieces. Then you slice across it to find the smallest release that still works.

![A story map. Four steps run left to right across the top. Smaller cards hang under each step, marked good, better and best. A dashed line under the good row marks the first release.](/assets/images/map-the-user-first/story-map.svg)

He is clear that the name is not his. Screenwriters have done this with index cards in writers' rooms for decades.

Three things he said about it changed how I think about my own work.

**It takes minutes.** Thinking it through first does not mean six months of requirements. It means getting your head straight before you build. I have argued that [the spec is the job now](/blog/spec-driven-agentic-development). The map comes before the spec. The spec tells the agent what to build. The map is how you find out what is worth specifying.

**Drop the template.** "As a user, I want" is like the snowplow in skiing. It is a fine way to learn, and a bad sign if you are still doing it two years later. Who, what and why is enough.

**The document is a vacation photo.** A photo brings the whole trip back for the person who took it. To anyone else it is just a picture. A story or a ticket works the same way. It reminds the people who were in the conversation, and it cannot replace the conversation. Your agent was not on the trip either. So build the map with it, not for it.

## The Exercise

This takes about twenty minutes. Use paper, a doc or your agent. Do it before the first prompt that says "build."

**Warm up, once.** This comes from chapter four of Patton's book. Write down everything you did this morning from waking up to sitting down to work, one step per card. Lay the cards out left to right. Break one step into smaller ones. Mark where it went badly. Now move the cards around until they tell the story of your best morning. That is all mapping is.

**Then map the real thing.**

1. **Name who is in the story.** A real kind of person, not "the user." Include any agents or other systems that act in it. Patton treats them as users too, with their own steps and worries.
2. **Write the outcome and the impact separately.** Outcome: what gets better for that person. Impact: what we get if that happens. If you can only fill in the second one, stop here.
3. **Tell the story left to right.** Where it starts, where it ends, and each step the person takes in between. Start every step with a verb.
4. **Break each step down.** Under each step, list the smaller things the person does or needs. These are your candidate pieces of work.
5. **Mark where it hurts today.** Label each pain as seen (you watched it or a user told you), measured (you have data) or guessed. Guesses are fine. Unlabeled guesses are the problem.
6. **Play good, better, best.** For each piece, what is the good enough version, the better one and the best one?
7. **Draw the line.** Pick the smallest set of pieces that gets the person from the start of the story to the end with the outcome in hand. That is the first release.
8. **Decide what you will look at after.** Before you build, write down what you will check once it ships and when. Did anyone use it? Did they reach the end? Did the pain go away?

A finished map can be this small:

| | Finds the appointment | Picks a new time | Confirms |
| --- | --- | --- | --- |
| **Hurts today** | Has to call the clinic (seen) | Gets offered times they cannot make (guessed) | Never sure it went through (measured: repeat calls) |
| **Good** | Link in the reminder text | List of open times | Confirmation text |
| **Better** | Shows up after sign in | Filter by morning or afternoon | Calendar invite |
| **Best** | One tap from the reminder | Suggests times like their past visits | Tells the care team too |

Who: a patient who needs to move a visit. Outcome: they move it in under a minute without a phone call. Impact: fewer no-shows and fewer calls to the front desk. First release: the whole Good row. After two weeks, check how many reschedules happened without a call.

If most of the "hurts today" row says guessed, the next step is not a build. It is a conversation with a user.

## Do It With Your Agent

Patton points out that the models already know how to story map. Tell one what you are thinking of building and ask for it back as a story map. He also published his own [story mapping plugin for Claude](https://jpattonassociates.com/story-mapping-claude-plugin), which goes much deeper than this post.

Or use the button at the top of this page. Make It A Skill copies a prompt that has your agent run the exercise above with you, one question at a time, before it writes any code.

I added one rule to that skill. The agent is not allowed to invent the user. It can ask, it can organize, and it can notice a gap. It cannot know where it hurts. As Patton says, the model does not feel what you feel when you watch a customer struggle with your product.

## What Did Not Change

Building got cheap. Finding out who you are building for costs what it always did: time with a real person, every week, and a look back after you ship.

The bear can dance now. Somebody still has to ask who wanted a dancing bear.
