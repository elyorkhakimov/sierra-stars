/* Full writing tasks in the format of the state test's performance task:
   a classroom scenario, two sources, notes, three research questions (Part 1), and a full piece of writing (Part 2).
   All sources are original. match rows: [idea, in source 1?, in source 2?] */
(function (root) {
  'use strict';
  const P = t => t.trim().split('\n\n').map(x => `<p>${x.trim()}</p>`).join('');
  const FACTS = ['uses details or facts from the sources', 'puts the information in your own words, except when you use quotation marks', 'gives the title or number of the source for the facts you use'];
  root.SS.ptasks = [
  { id: 'pt1', kind: 'Opinion', name: 'Fish Tank or Garden?', blurb: 'Read about two classroom projects. Then write which one is better and why.', min: 100,
    scene: 'Your class has won a prize! The principal will pay for one new project for your classroom. The class can choose a fish tank or an indoor garden. You want to learn more before you decide. You have found two sources about these projects.',
    sources: [
      { title: 'A Fish Tank in the Classroom', intro: 'This article tells what it is like to have a fish tank in a classroom.', text: P(`
Walk into Room 12 in the morning, and you will see a crowd around the back table. The students are not looking at a book or a game. They are watching six small fish swim through a tiny forest of green plants.

A fish tank can teach many lessons. Students can see how living things depend on each other. The fish need clean water, food, and oxygen, which is a gas that animals breathe. Live plants in the tank help by adding oxygen to the water. Snails eat bits of leftover food. Students can draw what they see, measure how much the fish grow, and keep a science journal.

Fish can help people feel calm, too. In one study, scientists asked people to watch a large fish tank for several minutes. The people's hearts began to beat more slowly, and many of them said that they felt better. Some teachers let students sit near the tank when they are upset or need a quiet minute.

Still, a fish tank is a lot of work. A new tank must run for a few weeks before it is ready for many fish. The fish must be fed a small amount of food each day. If they get too much, the extra food makes the water dirty. Part of the water must be changed every week or two, and the filter must be cleaned. A filter is a machine that keeps the water clear.

There are other problems to think about. A tank, a light, a heater, and a filter can cost more than one hundred dollars. The filter must stay plugged in all the time. Someone has to take care of the fish on long vacations. Also, fish are for looking at and not for holding. Some students may wish for a pet that they can touch.

Even so, many classes say the work is worth it. When everyone has a job, the work goes quickly. One student feeds the fish. Another checks how warm the water is. Another writes in the journal. "The fish count on us," said one third grader. "That makes me want to do a good job."`) },
      { title: 'Growing a Garden Indoors', intro: 'This article explains how a class can grow plants inside the classroom.', text: P(`
You do not need a yard to have a garden. All you need is a sunny window, some pots, and a class that likes to get its hands dirty.

An indoor garden is easy to start. Students fill pots with soil, plant the seeds, and add water. Some plants grow quickly. Radishes can be ready to pick in about four weeks. Lettuce takes a little longer. Herbs, such as basil and mint, smell wonderful and can be picked again and again.

Gardens are full of science and math. Students can test what happens when one plant gets more light than another. They can measure the plants each week and make a graph. They can learn how a seed becomes a plant, and how that plant makes new seeds.

There is another good thing about a garden. You can eat it! Studies have shown that children who help to grow vegetables are more likely to try them. One class in a cold, snowy town had a salad party in the middle of February. Every student tasted the lettuce, even the ones who had said, "I don't like salad."

A garden does not cost very much. Seeds, soil, and pots may cost less than thirty dollars. Some classes save money by using empty milk cartons for pots.

Gardens can have problems, though. Most vegetables need about six hours of bright light each day. If the classroom does not have a sunny window, the class must buy a special lamp. Plants can die if they get too much water or too little. Small flies sometimes live in wet soil. And a garden takes patience. For the first week or so, there is nothing to look at but dirt.

Plants also need care when school is closed. They can be fine for a weekend, but someone must water them during a long vacation. Some students take the pots home and bring them back later.

"I check my plant first thing every morning," said a student named Marcus. "Yesterday there was nothing. Today there was a tiny green loop coming out of the soil. I yelled so loud that everybody ran over."`) }],
    match: [['Someone must take care of the project when school is closed for a long time.', true, true], ['The project can help people feel calm.', true, false], ['Students may try new foods because of the project.', false, true]],
    matchWhy: 'Both sources talk about long vacations. Only Source #1 tells about the study in which people felt calmer. Only Source #2 tells about children trying vegetables.',
    short: [
      { q: 'Both projects can help students learn science. Explain how. Give one detail from Source #1 and one detail from Source #2. For each detail, include the source title or number.', key: ['Source #1: students can see how living things depend on each other, measure the fish, or keep a science journal.', 'Source #2: students can test light, measure plants, make a graph, or learn how seeds grow.', 'The answer names the source for each detail.'] },
      { q: 'Which source has the most useful information about how much a project costs? Explain why. Support your answer with at least two details from that source.', key: ['Either source can be right if the reason is clear.', 'Source #1: a tank, light, heater, and filter can cost more than $100.', 'Source #2: seeds, soil, and pots may cost less than $30, milk cartons save money, and a lamp may be needed.'] }],
    assign: 'Your class is going to vote next week. Before the vote, each student will write an opinion paper for the class to read. Write a paper that gives your opinion about which project would be better for your classroom: a fish tank or an indoor garden. State your opinion clearly. Support it with reasons, and with details from the sources. Your paper will be read by your classmates, your teacher, and the principal.',
    remember: ['has a clear opinion', 'is well organized and stays on the topic', 'has an introduction and a conclusion', 'uses linking words', ...FACTS, 'follows the rules of spelling, punctuation, and grammar'], piece: 'opinion paper' },

  { id: 'pt2', kind: 'Informational', name: 'How Animals Survive Winter', blurb: 'Read about animals that rest and animals that travel. Then write an article that explains how they survive.', min: 100,
    scene: 'Your class is learning about how animals live in different seasons. Your teacher asks each student to find out more about winter. You wonder how wild animals stay alive when it is cold and there is little to eat. You have found two sources about animals in winter.',
    sources: [
      { title: 'The Big Sleep', intro: 'This article explains how some animals rest through the winter.', text: P(`
When winter comes, you can put on a coat and eat a bowl of hot soup. Wild animals cannot do that. In many places, the ground is covered with snow, and there are few plants or insects to eat. Some animals have a surprising answer to this problem. They rest until spring.

This long rest is called hibernation. It is much deeper than the sleep you have at night. An animal's heart beats more slowly. It takes fewer breaths. Its body gets cooler. All of these changes help the animal save energy, so it can live for a long time without food.

Animals must get ready for the big sleep. In the fall, they eat as much as they can. The extra food turns into fat, and their bodies use the fat all winter long. They also look for a safe place, such as a cave, a hollow log, or a hole under the ground.

The Arctic ground squirrel is one of the champions of hibernation. It lives in the far north, where winter is very long. It stays in its underground nest for seven or eight months of the year! Its body can become colder than ice. Every few weeks, the squirrel shivers until it warms up. Then it cools down and rests again.

Black bears rest in winter too, but they are not like the squirrel. Their bodies cool down only a little, and they can wake up quickly if there is danger. Still, a bear may go for months without eating or drinking. Mother bears even have their cubs during this time. The tiny cubs drink milk and stay warm in the den until spring.

The wood frog may be the strangest of all. It hides under leaves on the forest floor. When the air gets very cold, much of the water in the frog's body turns to ice. Its heart stops beating. It looks like a small, frozen stone. But a special kind of sugar in its body protects it. When spring comes, the frog thaws, its heart starts again, and it hops away.

Hibernation can be dangerous. If an animal does not store enough fat, it may not live until spring. If people wake it up, it uses energy that it needs. That is why it is important to leave resting animals alone.`) },
      { title: 'Time to Travel', intro: 'This article describes animals that move to a new place for the winter.', text: P(`
Some animals do not stay to face the winter. They leave! When animals travel from one place to another as the seasons change, it is called migration. They go to find food, warmer weather, or a safe place to have their young. When spring comes, they go back.

Gray whales make one of the longest trips of any mammal. In the summer, they feed in the cold waters near Alaska. In the fall, they start to swim south. They travel along the coast of California until they reach the warm, quiet bays of Mexico. There, the mother whales have their babies. In the spring, the whales swim north again. The whole trip is about 10,000 miles or more. People stand on the cliffs of California each winter and watch them pass.

Even small animals can travel a long way. A monarch butterfly weighs less than a penny. Yet some monarchs fly as far as 3,000 miles to reach the mountains of Mexico. Others spend the winter along the coast of California. They hang together in trees in big groups. When thousands of them are resting, they look like orange and brown leaves.

The Arctic tern travels the farthest of all. This small white bird flies from the top of the world to the bottom, and then back again. It may fly more than 25,000 miles in one year.

How do animals find their way? Scientists are still learning about this. Some animals use the sun and the stars. Some birds follow rivers and mountains. Others can feel which way is north, as if they had a compass inside.

Before they leave, many animals eat extra food. The fat in their bodies gives them energy for the trip. Even so, the journey is hard. There may be storms along the way. Animals can get tired or lost. Some of the places where they stop to rest and eat have been turned into roads and buildings.

People can help. In some California towns, visitors must be quiet near the butterfly trees. Some ships slow down when whales are near. When people protect the places that animals need, more of them can finish the trip.`) }],
    match: [['Animals eat extra food before winter so that their bodies store fat.', true, true], ['Some animals travel thousands of miles.', false, true], ['An animal\'s heart may beat more slowly in winter.', true, false]],
    matchWhy: 'Both sources say that animals eat extra food and use the fat for energy. Only Source #2 is about long trips. Only Source #1 is about slower hearts.',
    short: [
      { q: 'Explain why winter can be dangerous for wild animals. Give two reasons, one from Source #1 and one from Source #2. For each reason, include the source title or number.', key: ['Source #1: there is little food, an animal may not store enough fat, or it may be woken up and lose energy.', 'Source #2: there may be storms, animals can get tired or lost, or places to rest may be gone.', 'The answer names the source for each reason.'] },
      { q: 'Source #1 describes how the wood frog lives through the winter. How is what the monarch butterfly does in Source #2 different? Support your answer with two details from the sources.', key: ['The frog stays in one place, under leaves, and partly freezes.', 'The monarch travels, as far as 3,000 miles, and rests in trees with other monarchs.', 'The answer tells how the two are different and does not only describe one.'] }],
    assign: 'Your teacher is making a display for the school library called "Winter in the Wild." You decide to write an informational article about how animals survive the winter. Using both sources, develop a main idea. Choose the most important information to support it. Your article will be read by other students, teachers, and parents.',
    remember: ['has a clear main idea', 'is well organized and stays on the topic', 'has an introduction and a conclusion', 'uses linking words', ...FACTS, 'follows the rules of spelling, punctuation, and grammar'], piece: 'informational article' },

  { id: 'pt3', kind: 'Story', name: 'The Lighthouse', blurb: 'Read about life at a lighthouse long ago. Then write a story about a child who lives there.', min: 100,
    scene: 'Your class is learning about how people lived long ago. Your teacher shows you a picture of an old lighthouse standing on a rock in the sea. You wonder what it was like to live there. You have found two sources about lighthouses.',
    sources: [
      { title: 'Keeping the Light', intro: 'This article tells about the work of a lighthouse keeper.', text: P(`
Long ago, ships did not have computers or radar to guide them. At night, a captain might not see the rocks until it was too late. So people built tall towers near the water and put a bright light at the top. The light told sailors, "Be careful! There is land here."

Today, most lighthouses run by themselves. But for many years, each one needed a person to take care of it. This person was called a keeper.

A keeper's day began before the sun came up. First, the keeper climbed the stairs to put out the lamp. Some towers had more than two hundred steps! Then it was time to clean. The lamp burned oil, and the smoke left black dust on everything. The keeper had to wipe the dust from the glass and polish the metal until it was shiny.

The most important part of the light was the lens. A lens is a piece of glass that bends light. A lighthouse lens was made of many pieces of glass that fit together like a giant jewel. It gathered the light of one small lamp and made it into a strong beam. On a clear night, sailors could see it from many miles away.

When the sun went down, the keeper lit the lamp. The work was not over yet. The keeper had to cut the burned end off the wick, which is the string that soaks up the oil. If the wick was not cut, the light became smoky and dim. In many lighthouses, the lens turned around and around. It was moved by a heavy weight on a chain, like the inside of a big clock. Every few hours, the keeper had to wind the chain back up. If the keeper fell asleep, the light might stop turning.

Fog was a special problem, because sailors could not see the light at all. Then the keeper had to ring a bell or blow a horn. Sometimes the fog stayed for days, and no one got much sleep.

Keepers also wrote in a book called a log. They wrote about the weather, the ships that passed, and anything strange that happened. Some of these books are still in museums. A page might say only, "Strong wind all night. Light kept burning."`) },
      { title: 'A Childhood on the Rocks', intro: 'This article describes what life was like for families who lived at lighthouses.', text: P(`
Imagine that your home is on a tiny island. There is no store, no school, and no one next door. The waves are so loud that you have to shout. For some children long ago, this was everyday life. Their mother or father was a lighthouse keeper.

Many families lived in a small house beside the tower. Everything they needed came by boat. The boat brought flour, oil, letters, and news. In good weather, it might come every few weeks. In winter, storms could keep it away for a month or more. Families had to plan carefully so that they did not run out of food. Many kept chickens, a goat, or a cow. Some even carried soil to the island in sacks so that they could grow a garden.

Children learned to read and write at the kitchen table. Some lighthouses got a special treat. A wooden box full of library books came on the boat. When the next boat came, the box was traded for a new one.

Children had jobs too. They fed the animals, carried oil, and helped to polish the glass. Older children learned how to light the lamp in case the keeper became sick. They also had fun. They fished from the rocks, looked for shells, and gave names to the seals.

Storms could be frightening. Wind shook the windows, and waves crashed against the walls. In the worst storms, some families climbed up into the tower, because it was the strongest place to be.

Sometimes people in boats needed help. One of the most famous helpers was a girl named Ida Lewis. Her family lived at a lighthouse in Rhode Island. When Ida was a teenager, her father became very sick, so she helped to take care of the light. She was also very good at rowing. She used her small, heavy boat to save people who had fallen into the cold water. Over the years, she saved at least eighteen people. Later, she became the keeper herself.

Life at a lighthouse could be lonely, but many children missed it after they moved away. They remembered the stars, the birds, and the sound of the sea. Most of all, they remembered the light, turning and turning, while everyone else was asleep.`) }],
    match: [['The people at a lighthouse had to polish the glass.', true, true], ['Bad weather could keep the supply boat from coming.', false, true], ['The keeper had to wind up a chain during the night.', true, false]],
    matchWhy: 'Source #1 says the keeper cleaned the glass, and Source #2 says children helped to polish it. Only Source #2 tells about the supply boat. Only Source #1 tells about the chain.',
    short: [
      { q: 'Explain why living at a lighthouse could be hard. Give two reasons, one from Source #1 and one from Source #2. For each reason, include the source title or number.', key: ['Source #1: climbing many steps, cleaning black dust, waking up to wind the chain, or losing sleep in the fog.', 'Source #2: no store or school, boats that could not come, frightening storms, or being lonely.', 'The answer names the source for each reason.'] },
      { q: 'Which source would be more helpful to someone who wants to write about a <b>child</b> at a lighthouse? Explain why. Support your answer with at least two details.', key: ['Source #2 is the stronger choice, because it is about children and families.', 'Details could be lessons at the kitchen table, jobs, fishing, naming seals, the library box, or Ida Lewis.', 'The answer explains why the details would help a writer.'] }],
    assign: 'Your class is making a book of stories about life long ago. You decide to write a story about a child who lives at a lighthouse. Tell about an adventure that happens one night when something goes wrong. Use details from the sources to make the characters, the setting, and the events seem real. Use dialogue and description. Your story will be read by parents, teachers, and other students.',
    remember: ['has a clear plot with events in an order that makes sense', 'has characters, a setting, and a problem', 'uses dialogue and description', 'uses details from the sources to make the story better', 'has an ending that fits', 'uses clear language', 'follows the rules of spelling, punctuation, and grammar'], piece: 'story' }];
})(typeof window !== 'undefined' ? window : globalThis);
