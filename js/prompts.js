/* Short writing prompts: 3 levels x 3 kinds x 6 topics. The first six prompts live in ela.js; the rest are here.
   Rows: [name, prompt, passage ids (optional)]. The order sets the saved id, so add new rows only at the end of a list. */
(function (root) {
  'use strict';
  const SS = root.SS, KINDS = [['Opinion', 'Explaining', 'Story'], ['Opinion', 'Explaining', 'Story'], ['Argument', 'Explaining', 'Story']], MIN = [40, 70, 110];
  const old = {}; SS.ela.writing.flat().forEach(w => { old[w.id] = w; });
  const E1 = 'I checked capitals, periods, and spelling.', E2 = 'I checked capitals, commas, and spelling.', E3 = 'I read it aloud and fixed what sounded wrong.';
  const CHECKS = [{
    Opinion: old.w1a.checks, Story: old.w1b.checks,
    Explaining: ['My first sentence tells what I am explaining.', 'I gave at least two facts or steps.', 'I put them in an order that makes sense.', 'I used linking words, such as first, also, or because.', 'I wrote an ending sentence.', E1]
  }, {
    Opinion: ['My opinion is clear in the first sentence or two.', 'I gave at least three reasons.', 'I explained each reason with a detail or an example.', 'I used at least two linking words.', 'My ending reminds the reader why it matters.', E2], Story: old.w2b.checks,
    Explaining: ['I named my topic in the first sentence or two.', 'I grouped ideas that belong together.', 'I used exact facts, examples, or steps.', 'I explained any word the reader may not know.', 'I used at least two linking words.', E2]
  }, {
    Argument: old.w3a.checks, Story: old.w3b.checks,
    Explaining: ['My beginning makes the reader curious and tells my main idea.', 'Each paragraph is about one part of the main idea.', 'I explained how or why, and did not only list facts.', 'I used an example or a comparison to make a hard idea clear.', 'I used exact words for my topic.', 'My ending tells why the topic matters.', E3]
  }];
  const FROM = ['I named my topic at the beginning.', 'I used at least two facts from the passage.', 'I put the facts in my own words.', 'I explained how the facts fit together.', 'I used at least two linking words.', E2];
  const NEW = [{
    Opinion: [
      ['The Best Season', 'Which season of the year is the best one? Write your opinion and give at least two reasons.'],
      ['Class Pet', 'Should every classroom have a pet? Write your opinion and give at least two reasons.'],
      ['Book or Movie', 'Is it better to read a story in a book or to watch it as a movie? Write your opinion and give at least two reasons.'],
      ['Field Trip', 'Your class can go to a zoo, a beach, or a science museum. Which trip should the class choose? Give at least two reasons.'],
      ['Chores at Home', 'Should children have to do chores at home? Write your opinion and give at least two reasons.']],
    Explaining: [
      ['How to Do It', 'Think of something you know how to do well, such as making a snack or playing a game. Explain how to do it so that someone new could try.'],
      ['An Animal I Know', 'Choose an animal that you know a lot about. Explain where it lives, what it eats, and what makes it special.'],
      ['A Day at School', 'A new student is starting at your school tomorrow. Explain what happens during a school day so that the student knows what to expect.'],
      ['Ten Days to California', 'Explain how the Pony Express moved mail so quickly. Use details from the passage.', ['in1c']],
      ['How Crayons Are Made', 'Explain the steps for making a crayon. Use details from the passage.', ['in1e']],
      ['Staying Safe', 'Choose one place, such as a pool, a street, or a kitchen. Explain how children can stay safe there.']],
    Story: [
      ['The Tiny Door', 'You find a tiny door at the bottom of a tree. It is open just a little. Write a story about what happens next.'],
      ['The Lost Dog', 'A lost dog follows a child home from the park. Write a story about how the child tries to find its owner.'],
      ['Snowed In', 'A family wakes up, and the snow is as high as the windows. Write a story about their day.'],
      ['The Wrong Lunch', 'Two students pick up each other\'s lunch by mistake. Write a story about what they find and what they do.'],
      ['A Very Small Day', 'One morning, a child wakes up as small as a mouse. Write a story about what happens.']]
  }, {
    Opinion: [
      ['No-Car Friday', 'Should a school have a No-Car Friday? Read what two students think. Then write your own opinion. Use details from what they said.', ['in2b']],
      ['Longer Recess', 'Some schools want to make recess longer and the school day longer too. Is that a good trade? Give at least three reasons and explain each one.'],
      ['Money for the Park', 'Your town has money for one new thing in the park: a skate area, a garden, or a stage for shows. Which one should it build? Think about who would use it.'],
      ['Screen-Free Day', 'Should families have one day each week with no screens? Give at least three reasons and an example for each.'],
      ['A Holiday for Someone', 'Choose a person or a kind of worker who should have a special day. Tell why, and how people should celebrate it.'],
      ['Teams or Alone', 'Do students learn more when they work in a group or when they work alone? Give at least three reasons and explain each one.']],
    Explaining: [
      ['Listening to the Ground', 'Explain what causes earthquakes and how scientists learn about them. Use details from the passage.', ['in1d']],
      ['Up the Hill', 'Explain why San Francisco needed cable cars and how a cable car works. Use details from the passage.', ['in1b']],
      ['Then and Now', 'Choose something people do today, such as cooking, traveling, or sending messages. Explain how it was different long ago and what changed.'],
      ['Rules of the Game', 'Choose a sport or a game. Explain the goal, the most important rules, and one smart plan for winning.'],
      ['What Plants Need', 'Explain what a plant needs to grow and what might happen if one of those things is missing.']],
    Story: [
      ['The Unfair Game', 'Two best friends are on different teams for the big game. One of them sees the other one cheat. Write a story about what happens. Include dialogue.'],
      ['The Power Goes Out', 'The lights go out all over the city, and the neighbors come outside. Write a story in which people who never talked before have to work together.'],
      ['The New Kid\'s Secret', 'A new student never talks about where they came from. Write a story in which someone finds out why. Include dialogue.'],
      ['The Map in the Book', 'Someone finds a hand-drawn map inside a library book. One part of it is torn off. Write a story about the search for the missing part.'],
      ['Afraid to Try', 'Write a story about someone who is afraid to do something and finds a surprising way to be brave. Show how the feeling changes.']]
  }, {
    Argument: [
      ['Robots and Homework', 'Should students be allowed to use a computer helper to do homework? Write an argument. Include what someone on the other side might say, and answer them.'],
      ['Zoos', 'Some people say zoos help animals. Others say wild animals should not be kept in zoos. What do you think? Write an argument, and answer the other side.'],
      ['Who Makes the Rules?', 'Should students help to make the rules at their school? Write an argument. Include one problem that your idea might cause and how to solve it.'],
      ['Prizes for Reading', 'Some schools give prizes to students who read many books. Does this help children love reading? Write an argument, and answer the other side.'],
      ['Space or the Sea', 'Should people spend more money to explore space or to explore the deep ocean? Write an argument. Include what the other side might say, and answer them.']],
    Explaining: [
      ['The Clever Slime', 'Explain how something with no brain can solve a maze. Then tell whether you would call it "smart," and why. Use details from the passage.', ['in3a']],
      ['The Silent Passengers', 'Explain how a living thing can cause harm in a new place even though it was harmless in its old one. Use details from the passage.', ['in3b']],
      ['Two Kinds of Helpers', 'Read both passages. Sea otters help the kelp forest, and fire helps the sequoias. Explain how these two are alike and how they are different.', ['in1a', 'in2a']],
      ['Cause and Effect', 'Choose one small change, such as a town planting many trees or a river drying up. Explain what might happen next, and what might happen because of that.'],
      ['An Idea You Cannot See', 'Explain an idea that you cannot see or touch, such as fairness, courage, or trust. Use examples to help a younger child understand it.'],
      ['How a Problem Gets Solved', 'Choose a problem in your school or town, such as litter or traffic. Explain what causes it and compare two ways to solve it.']],
    Story: [
      ['Two Sides', 'Write about one argument two times. First, let one character tell what happened. Then let the other character tell it. The reader should understand both.'],
      ['The Last Page First', 'Begin your story with this sentence: "That was the last time anyone saw the blue bicycle." Then go back in time and tell how it happened.'],
      ['The Impossible Choice', 'Write a story in which a character must choose between two things that are both right, such as keeping a promise and helping a friend. Show how hard it is.'],
      ['A Rule of Magic', 'Invent a kind of magic with one strict rule. Write a story in which a character is tempted to break the rule. What does it cost?'],
      ['Without Saying It', 'Write a scene in which someone is very sad or very proud, but no one ever uses the word for the feeling. Show it with actions, dialogue, and setting.']]
  }];
  const FIRST = { w1a: 'Choosing Seats', w1b: 'The Backpack Surprise', w2a: 'Nature Needs Nature', w2b: 'Telling the Truth', w3a: 'Learning to Cook', w3b: 'If Things Could Talk' };
  Object.keys(FIRST).forEach(id => { old[id].name = FIRST[id]; });
  Object.assign(old.w2a, { src: ['in1a', 'in2a'], prompt: 'Read one or both passages. Explain how one living thing depends on something else in nature. Use details from the passage.' });
  SS.ela.writing = KINDS.map((ks, l) => ks.flatMap(k => [
    ...SS.ela.writing[l].filter(w => w.kind === k),
    ...NEW[l][k].map(([name, prompt, src], i) => ({ id: `w${l + 1}${k[0].toLowerCase()}${i + 1}`, kind: k, name, prompt, src, min: MIN[l], checks: src && k === 'Explaining' && l < 2 ? FROM : src && k === 'Explaining' ? [...CHECKS[l][k].slice(0, 2), 'I used at least three facts from the passage, in my own words.', ...CHECKS[l][k].slice(2)] : CHECKS[l][k] }))
  ]));
})(typeof window !== 'undefined' ? window : globalThis);
