# Sierra Stars

Math and English practice for California third graders. It covers the skills on the state test (CAASPP / Smarter Balanced) and goes well past it. This is an independent project, not affiliated with the State of California or Smarter Balanced.

## How to use it

### For kids

1. Type a nickname, pick an animal, and press **Start climbing**.
2. Press the big **Start with** button, or choose any skill and level from the list.
3. Answer the question and press **Check**. If you miss, you get a hint and a second try.
4. Finish the round to earn stars. Your animal climbs the mountain as you collect them.
5. Open the **Fix-it box** to try missed questions again.
6. Tap your star count at the top to see badges and unlock new animals.

Not sure how a skill works? Press **See a tip** under its name.

### For grown-ups

- **Where to start:** Test Level is grade 3. Move to Harder after two or three stars, then to Much Harder.
- **See progress:** tap the animal at the top right for scores by skill.
- **Practice tests:** about 25 questions, no hints, with answers explained at the end. The result is practice, not a predicted score.
- **Official examples:** cards marked ◆ open real sample questions on the Smarter Balanced website, so your child can see the real test's wording and screens. Those questions are copyrighted, so they are linked, not copied. All other questions here are original.
- **Show me how to solve one like this:** a drawer under every practice question shows a different problem solved one step at a time. In math, **Another example** makes a new one each time. It costs no points, and it is turned off in practice tests. The Writing desk has one too, which shows how a writer builds a piece.
- **More than one way:** many math examples can be solved again with **Show me another way**. The way that fits the numbers best comes first. The **Ways to solve** page has all 11 ways, with new examples.
- **Full writing tasks:** the Writing desk has an opinion, an informational, and a story task in the format of the state test: two sources, notes, three questions, and then a piece several paragraphs long. Work saves as you go, so it can take more than one day.
- **Short writing prompts:** 54 topics: six each of opinion, explaining, and story at every level. **Pick one for me** chooses one that is not finished yet.
- **Writing desk:** the app cannot grade writing by itself. **Send for assessment** makes a file with the writing and grading instructions that you can share or email, then give to an AI chat. It was tested with Claude Sonnet 5.6 and Claude Haiku 5.5, and not yet with ChatGPT.
- **More than one child:** tap the animal, then **Add a player**.
- **Another device:** tap the animal, then **Copy link**, and open that link on the other device. Stars and points are combined. Repeat this whenever you want to update the other device.
- **Phone or tablet:** use "Add to Home Screen" in the browser menu. After the first visit, it also works offline.

## Points and stars

| Level | Points per question |
|---|---|
| Test Level (grade 3) | 10 |
| Harder (top of grade 3 into 4) | 20 |
| Much Harder (grades 4 to 5, puzzle style) | 40 |

A second-try answer counts as half. A round earns 1 star at 60%, 2 at 80%, and 3 at 90%.

## Privacy

The app has no accounts, ads or trackers. The ◆ official example links open the Smarter Balanced website, which has its own privacy policy and visitor tracking. The app never sends writing anywhere; a grown-up chooses whether to share the assessment file, which leaves out the nickname. Progress is saved only in the browser on each device, so clearing browser data erases it. A transfer link contains the nickname and scores, so share it only with yourself.

## Changing the questions

There is no build step. Math templates are in `js/math.js`. Passages, English questions and writing prompts are in `js/ela.js`, `js/ela-more.js` and `js/prompts.js`. Full writing tasks are in `js/ptasks.js`. Links to official examples are in `js/official.js`. Run `node test.js` after a change.
