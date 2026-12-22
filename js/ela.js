/* English Language Arts bank. All passages are original.
   Question rows: [prompt, correct, [wrong, wrong, wrong], why, hint?]
   "Choose all" rows: [prompt, [correct, correct], [wrong, ...], why, hint?] */
(function (root) {
  'use strict';
  const SS = root.SS;
  const P = t => t.trim().split('\n\n').map(x => `<p>${x.trim()}</p>`).join('');

  const passages = {
  /* ================= STORIES ================= */
  story: [[
    { id: 'st1a', title: 'The Borrowed Kite', text: P(`
Rosa found the kite in the hall closet, behind the winter coats. It was red with a long yellow tail. "That was mine when I was your age," said Grandpa. "You may borrow it, but take good care of it."

At the park, the wind was strong. The kite leaped into the sky and danced above the trees. Rosa laughed. Then a gust pulled hard, and the string slipped out of her fingers. The kite sailed away and landed high in an oak tree. When it finally came down, one side was torn.

Rosa's stomach felt like a knot. She thought about putting the kite back in the closet without saying anything. Grandpa might not look for a long time. She walked home slowly, dragging her feet.

Grandpa was in the kitchen. Rosa took a deep breath. "I let go of the string," she said, "and your kite got torn. I'm sorry."

Grandpa turned the kite over in his hands. Then he pointed to a patch near the top. "See this? I tore it on a fence when I was nine. My father helped me fix it." He opened a drawer and took out some tape and a scrap of blue cloth. "Now it will have two patches and two stories."

That evening they worked side by side. The next day, the red kite flew again, with a bright blue patch shining in the sun.`), qs: [
      ['Why does Rosa walk home slowly?', 'She is worried about telling Grandpa what happened.', ['She is tired from climbing the oak tree.', 'She wants to fly the kite a little longer.', 'She does not remember the way home.'], 'Her stomach "felt like a knot," and she thinks about hiding the kite. Those clues show that she is worried.', 'Look at how Rosa feels right before she walks home.'],
      ['What does the phrase <b>"felt like a knot"</b> tell you about Rosa?', 'She felt nervous.', ['She was hungry.', 'She felt sick from running.', 'Her string was tangled.'], 'A tight, twisted feeling in your stomach is a way to describe being nervous.', 'She has just torn something that belongs to someone else.'],
      ['Which sentence from the story best shows that Rosa is honest?', '"I let go of the string," she said, "and your kite got torn."', ['Rosa found the kite in the hall closet, behind the winter coats.', 'Grandpa might not look for a long time.', 'The next day, the red kite flew again.'], 'She tells the truth even though she could have hidden the kite.', 'Being honest means telling the truth. Where does she do that?'],
      ['Why does Grandpa show Rosa the old patch?', 'To show that he once made a mistake with the kite too', ['To prove that the kite was never any good', 'To ask Rosa to buy him a new kite', 'To show where the string should be tied'], 'He says he tore it on a fence when he was nine. This helps Rosa feel better.', 'What does Grandpa say about the patch?'],
      ['What lesson does this story teach?', 'It is best to tell the truth about a mistake.', ['Never borrow things from your family.', 'Old toys are better than new ones.', 'Only fly a kite when there is no wind.'], 'Rosa tells the truth, and then she and Grandpa fix the problem together.', 'Think about what Rosa decides to do and how it turns out.']] },
    { id: 'st1b', title: 'Coyote and the Quiet Pond', text: P(`
Coyote loved the sound of his own voice. He sang at sunrise. He sang at noon. He sang so loudly at night that the owls covered their ears.

One hot afternoon, Coyote came to a pond where Turtle was resting on a log. "Listen to my newest song!" said Coyote.

"Not now," whispered Turtle. "The pond is speaking."

Coyote laughed. "Ponds cannot speak!" And he sang his song from beginning to end.

The next day Coyote was thirsty. He ran to the creek, but it was dry. He ran to the spring, but it was dry too. At last he came back to the pond. It was only mud. "Where did the water go?" he cried. "And where is everyone?"

Turtle poked her head out of the mud. "The pond told us yesterday," she said. "The frogs stopped croaking. The bubbles from the spring grew slower and slower. Those who listened moved to the lake over the hill this morning. I stayed behind to tell you."

Coyote opened his mouth to answer. Then he closed it. He stood very still. From far away came a small sound: *plip, plip, plop.*

"Is that the lake?" he whispered.

"Now you are listening," said Turtle. And the two of them set off over the hill, without singing a single note.`.replace(/\*(.+?)\*/, '<i>$1</i>')), qs: [
      ['What does Turtle mean when she says, "The pond is speaking"?', 'The pond is giving clues that it is drying up.', ['A fish in the pond is telling a story.', 'She can hear Coyote singing across the water.', 'She wants Coyote to sing to the pond.'], 'Later she explains the clues: the frogs were quiet and the bubbles slowed down.', 'Reread what Turtle says after the pond turns to mud.'],
      ['What is Coyote like at the <b>beginning</b> of the story?', 'He cares more about singing than about listening.', ['He is shy around the other animals.', 'He worries about finding water.', 'He is always helping his friends.'], 'He sings all day and does not listen to Turtle.', 'What does Coyote do when Turtle says "Not now"?'],
      ['How does Coyote <b>change</b> by the end?', 'He learns to be quiet and pay attention.', ['He learns a longer song.', 'He becomes angry with Turtle.', 'He decides to live alone.'], 'He closes his mouth, stands still, and hears the lake.', 'Look at the last four paragraphs.'],
      ['Which detail shows that Turtle is kind?', 'She stayed behind to tell Coyote where to go.', ['She was resting on a log.', 'She poked her head out of the mud.', 'She heard the bubbles in the spring.'], 'Turtle could have left with the others, but she waited to help.', 'Which choice shows her doing something for someone else?'],
      ['What is the central message of the story?', 'You can learn important things by listening.', ['Singing is a waste of time.', 'Lakes are better than ponds.', 'Animals should live in groups.'], 'The animals who listened found water. Coyote found it when he finally listened.', 'What did the animals who left in time do that Coyote did not?']] }
  ], [
    { id: 'st2a', title: 'The Second-Best Pie', text: P(`
Every August, the town of Alder Creek held a pie contest, and every August, Mr. Bell won it. His peach pie was famous. People said the crust could make a grown man weep.

This year, ten-year-old Tomas entered too. He had practiced for six weeks. The first pie had been soup. The second could have been used to patch a road. But by the sixth week, his little sister asked for thirds.

On the morning of the contest, Tomas carried his blackberry pie to the long table and set it beside Mr. Bell's. Mr. Bell was patting his pockets and frowning. "My cinnamon," he muttered. "I always dust the top with cinnamon just before the judging. I must have left it at home." He lived eleven miles away. The judges were already picking up their forks.

Tomas looked at the small tin in his own basket. Without cinnamon, Mr. Bell's pie would be plain. Without cinnamon, Mr. Bell might not win.

Tomas turned the tin over in his hands twice. Then he held it out. "You can use mine," he said.

Mr. Bell looked at the tin, and then at Tomas, for a long moment. "Thank you," he said quietly.

When the ribbons were handed out, the blue one went to the peach pie, and the red one went to the blackberry. Tomas clapped until his palms stung. Mr. Bell walked over, unpinned the blue ribbon from his apron, and studied it.

"Forty years I've been baking," he said, "and nobody at this table ever helped me before. Come by on Saturday. I'll show you what I do with the crust." He winked. "But bring your own cinnamon."`), qs: [
      ['What does the author mean by saying the second pie "could have been used to patch a road"?', 'The pie was very hard.', ['The pie was black in color.', 'The pie was made for road workers.', 'The pie was too big for the pan.'], 'Roads are patched with hard material. The author is joking about how tough the pie was.', 'What would something need to be like to fix a hole in a road?'],
      ['Why does Tomas turn the tin over in his hands <b>twice</b> before he offers it?', 'He is deciding between winning and helping.', ['He is checking that it is really cinnamon.', 'He is trying to open the lid.', 'He is showing it to the judges.'], 'The paragraph before shows him thinking that Mr. Bell might not win without it. It is a hard choice.', 'What was Tomas thinking just before this?'],
      ['Which sentence best shows that Tomas is happy for Mr. Bell?', '"Tomas clapped until his palms stung."', ['"He had practiced for six weeks."', '"Tomas carried his blackberry pie to the long table."', '"Tomas looked at the small tin in his own basket."'], 'Clapping that hard shows real happiness for someone else.', 'Find what Tomas does after the ribbons are given.'],
      ['Why does Mr. Bell most likely invite Tomas to come on Saturday?', 'He respects how Tomas acted and wants to help him in return.', ['He needs someone to bring him cinnamon.', 'He wants to find out what is in the blackberry pie.', 'He is planning to stop baking.'], 'He says nobody had ever helped him before, and then offers to share his crust secret.', 'What does he say right before the invitation?'],
      ['Which statement best tells the <b>theme</b> of the story?', 'Doing the right thing can be worth more than winning.', ['If you practice enough, you will always win.', 'It is important to pack carefully.', 'Older people are better at baking.'], 'Tomas gives up an advantage and gets second place, but he gains a friend and a teacher.', 'Tomas did not get first place. Did the story end badly for him?']] },
    { id: 'st2b', title: 'Lantern Night', text: P(`
<i>Scene: A small apartment. The lights are out. Rain taps on the window. JUN sits by the door in a coat. GRANDMA stands at the kitchen counter.</i>

<b>JUN:</b> It isn't fair. We waited a whole year for the lantern parade.

<b>GRANDMA:</b> The rain did not ask us first. It never does.

<b>JUN:</b> And now the power is out too. This is the worst night ever.

<b>GRANDMA:</b> <i>(opening a drawer)</i> Hmm. When I was small, the river flooded on Lantern Night. No parade. No street, even!

<b>JUN:</b> <i>(looking up)</i> What did you do?

<b>GRANDMA:</b> My brother sulked by the door in his coat. <i>(She looks at JUN's coat.)</i> And my mother cut up a paper bag.

<i>GRANDMA sets paper, scissors and a flashlight on the table. JUN does not move. Then, slowly, JUN takes off the coat and picks up the scissors.</i>

<b>JUN:</b> Could we make a fish?

<b>GRANDMA:</b> We could make a whole river of them.

<i>Time passes. Paper fish hang from strings across the room. JUN turns on the flashlight, and huge fish shadows swim over the walls. There is a knock. JUN opens the door. MRS. ORTIZ and her two children stand in the dark hallway.</i>

<b>MRS. ORTIZ:</b> We saw something moving in your window. Is it... fish?

<b>JUN:</b> <i>(grinning)</i> It's the parade. Come in! It starts right here.`), qs: [
      ['How can you tell that this is a <b>play</b> and not a regular story?', 'It has stage directions and the speakers\' names before their lines.', ['It has characters who solve a problem.', 'It has a grandmother in it.', 'It takes place at night.'], 'Stories can have characters and problems too. Speaker names and stage directions belong to plays.', 'Look at how the words are set up on the page.'],
      ['Why does Grandma look at Jun\'s coat when she talks about her brother?', 'Jun is acting the same way her brother did.', ['She thinks Jun\'s coat is too small.', 'She wants to give the coat to her brother.', 'She is cold and wants to wear it.'], 'Her brother "sulked by the door in his coat," just as Jun is doing now.', 'Where is Jun sitting at the start? What is Jun wearing?'],
      ['In this play, what does <b>sulked</b> most likely mean?', 'was quiet and grumpy', ['danced happily', 'fell asleep', 'worked quickly'], 'Jun is upset about the parade and sits by the door. Grandma is comparing the two.', 'Think about how Jun feels at the start.'],
      ['Which action is the <b>turning point</b>, when Jun\'s feelings begin to change?', 'Jun takes off the coat and picks up the scissors.', ['Rain taps on the window.', 'Mrs. Ortiz knocks on the door.', 'Grandma opens a drawer.'], 'Until then Jun is stuck feeling bad. Taking off the coat shows Jun is ready to try something new.', 'When does Jun stop complaining and join in?'],
      ['What does Jun mean by "It\'s the parade... It starts right here"?', 'Jun has made a new celebration to share with others.', ['The city moved the parade to their building.', 'Jun is trying to trick Mrs. Ortiz.', 'The rain stopped and the street parade began.'], 'The fish and shadows became their own Lantern Night, and Jun invites the neighbors to join.', 'What is happening on the walls of the room?']] }
  ], [
    { id: 'st3a', title: 'The Mapmaker\'s Apprentice', text: P(`
Old Ines was the finest mapmaker on the coast, and she had one rule: draw only what you have seen. Her apprentice, Pell, found the rule maddening.

"There is a gap here," said Pell, tapping the blank space north of Gull Point. "Captain Roe told us there is a harbor. Why can't I draw it?"

"Did you see it?" asked Ines, without raising her eyes.

"Captain Roe saw it."

"Then Captain Roe may draw it."

That week a merchant came to the shop. She needed a map by morning, and she would pay double for one with no empty spaces. "A blank spot makes a crew nervous," she said. Ines was away, and the coins were heavy and bright. Pell thought of the leaking roof and of the thin soup they had eaten since spring. So Pell dipped the pen and drew a harbor, with neat little waves and an anchor to show safe water. It was, Pell thought, the most beautiful part of the map.

When Ines returned, Pell showed her the coins. She did not touch them. She only asked, "What does an anchor mean, on a map of ours?"

Pell began to answer, and stopped. An anchor meant *you may trust your life to this place.* The room seemed to tilt.

Pell ran the whole way to the docks. The merchant's ship was already untying. "The harbor!" Pell shouted. "I never saw it! I don't know that it's there!"

The merchant's face went hard. She took back her coins, every one, and she said some things about the shop that would be repeated in every port from there to Gull Point. Then she took a pen, crossed out the harbor, and sailed.

Pell climbed the hill with empty pockets, expecting to be sent home. Ines was at the table. She had laid out a fresh sheet, two pens, and two packed bags.

"The roof will leak a while longer," she said. "But there is a boat going north on Thursday. I think it is time that somebody saw that harbor."`.replace(/\*(.+?)\*/, '<i>$1</i>')), qs: [
      ['Why does Ines ask what an anchor means instead of scolding Pell?', 'She wants Pell to discover how serious the mistake is.', ['She has forgotten what the symbol means.', 'She thinks the anchor was drawn badly.', 'She wants to know how much the map sold for.'], 'As Pell begins to answer, Pell realizes that sailors might trust their lives to a harbor that may not exist.', 'What happens to Pell while trying to answer the question?'],
      ['What does the sentence "The room seemed to tilt" show?', 'Pell is shocked to realize what could happen.', ['An earthquake is shaking the shop.', 'The leaking roof is falling in.', 'Pell is dizzy from hunger.'], 'It is figurative. The feeling comes right after Pell understands what the anchor promises.', 'Is the room really moving?'],
      ['Which details explain why Pell was tempted to draw the harbor? Choose all that apply.', ['The roof was leaking and the soup was thin.', 'The merchant offered to pay double.'], ['Ines told Pell to finish the map.', 'Pell had once visited Gull Point.', 'Captain Roe asked for a copy.'], 'The shop needed money, and the merchant offered a lot of it.', 'What was Pell thinking about when the merchant showed the coins?'],
      ['What do the "two packed bags" show about Ines?', 'She forgives Pell and still wants to teach Pell.', ['She is sending Pell away for good.', 'She is leaving the shop because of the merchant.', 'She plans to find the merchant and get the coins back.'], 'Two bags and two pens mean they are going together, to see the harbor and draw it honestly.', 'How many pens are there? Who are they for?'],
      ['Which statement best expresses the theme?', 'Being trusted matters more than money or good looks.', ['Beautiful work is always the best work.', 'Never do business with strangers.', 'Rules should be broken when people need help.'], 'Pell\'s harbor was beautiful and paid well, but it was not true. Pell gives up the money to protect the sailors.', 'What did Pell give up at the docks, and why?'],
      ['How does the ending connect to Ines\'s rule from the beginning?', 'They will go to see the harbor so that they can draw it truthfully.', ['Ines gives up her rule because it cost too much.', 'Pell will teach the rule to Captain Roe.', 'The rule is no longer needed because the map was sold.'], 'The rule was "draw only what you have seen." Now somebody will see it.', 'Reread the first and last paragraphs together.']] },
    { id: 'st3b', title: 'Two Poems About Fog', text: `<h4>Morning Thief</h4><p class="poem">The fog came in on burglar's feet<br>and stole the far end of the street.<br>It pocketed the church, the park,<br>the hill, the bridge. It left no mark.</p><p class="poem">I stood there guarding what was mine:<br>one step, one gate, one washing line.<br>Then, bold as brass, the sun walked in<br>and made it give back everything.</p><h4>What the Fog Said</h4><p class="poem">Hush. I am only the sea<br>come up the hill to visit.<br>I have wrapped your roof in wool.<br>It is not lost. Don't miss it.</p><p class="poem">All day you look at far-off things,<br>at towers, ships and weather.<br>Come see this leaf. This spider's thread.<br>We'll look at it together.</p>`, qs: [
      ['In "Morning Thief," what does the fog "steal"?', 'The view of things that are far away', ['Clothes from the washing line', 'Money from the church', 'The speaker\'s front gate'], 'The church, park, hill and bridge are hidden by fog, so it is as if they were taken.', 'What happens to buildings when thick fog rolls in?'],
      ['Who is <b>speaking</b> in "What the Fog Said"?', 'The fog', ['The sea captain', 'A spider', 'A child on a hill'], 'The title and the word "I" tell you: "I am only the sea come up the hill to visit."', 'Read the title again.'],
      ['How are the two poems <b>different</b>?', 'The first treats fog as a robber, and the second treats it as a gentle visitor.', ['The first is about night, and the second is about noon.', 'The first is about the sea, and the second is about the sun.', 'The first says fog is real, and the second says it is a dream.'], '"Burglar\'s feet" and "stole" make fog sound sneaky. "Hush," "visit" and "wrapped" make it sound kind.', 'List the action words used for the fog in each poem.'],
      ['What does the second poem suggest is <b>good</b> about fog?', 'It helps you notice small things nearby.', ['It keeps ships safe.', 'It makes houses warmer.', 'It waters the leaves.'], 'You can\'t see far, so the fog invites you to look at a leaf and a spider\'s thread.', 'Reread the last four lines.'],
      ['In the first poem, what happens when "the sun walked in"?', 'The fog clears and everything can be seen again.', ['The speaker goes inside to rest.', 'The thief is taken to jail.', 'The street is stolen again.'], 'The sun made the fog "give back everything." The hidden things come back into view.', 'What does sunshine do to fog?']] }
  ]],

  /* ================= INFORMATION ================= */
  info: [[
    { id: 'in1a', title: 'Sea Otters: Small Animals, Big Job', text: P(`
Sea otters live along the coast of California. They float on their backs, rest in groups, and often wrap themselves in seaweed so that they do not drift away while they sleep.

<b>Staying Warm</b>

The ocean is cold, and sea otters do not have a thick layer of fat like whales and seals do. Instead, they have the thickest fur of any animal. In some spots, there are close to a million hairs in one square inch! The fur traps air, and the air keeps cold water away from the otter's skin. Otters spend hours each day cleaning their fur. Dirty fur cannot hold air well.

<b>Tools for Dinner</b>

Otters eat crabs, clams, and sea urchins. Many of these foods have hard shells. To open one, an otter may place a rock on its chest and bang the shell against it. Very few animals use tools like this.

<b>Helping the Kelp</b>

Sea urchins eat kelp, a giant seaweed that grows in underwater forests. Fish and many other animals live in the kelp. If there are too many urchins, they can eat a whole kelp forest. Because otters eat urchins, they help the kelp grow. When otters are healthy, the kelp forest and all the animals in it have a better chance to be healthy too.`), qs: [
      ['What is the <b>main idea</b> of the section "Helping the Kelp"?', 'By eating urchins, otters protect kelp forests.', ['Kelp is a giant seaweed.', 'Fish like to hide in kelp.', 'Sea urchins have hard shells.'], 'The other choices are small facts. The whole section explains how otters help kelp.', 'What are most of the sentences in that section about?'],
      ['Why do sea otters spend so much time cleaning their fur?', 'Clean fur holds air, and the air keeps them warm.', ['Clean fur helps them hide from urchins.', 'Clean fur helps them open shells.', 'Clean fur helps them float in groups.'], 'The passage says that the fur traps air and that dirty fur cannot hold air well.', 'Look under the heading "Staying Warm."'],
      ['Under which heading would you look to find out how otters open clams?', 'Tools for Dinner', ['Staying Warm', 'Helping the Kelp', 'Sea Otters: Small Animals, Big Job'], 'That section tells how an otter uses a rock to break shells.', 'Clams are food.'],
      ['What would most likely happen if there were <b>no otters</b> in a kelp forest?', 'There would be more urchins and less kelp.', ['There would be more kelp and fewer fish.', 'The urchins would move onto land.', 'The kelp would grow faster.'], 'Otters eat urchins. Without otters, urchins could increase and eat the kelp.', 'What do otters eat? What does that animal eat?'],
      ['Which facts tell how otters are <b>different</b> from most animals? Choose all that apply.', ['They use rocks as tools.', 'They have the thickest fur of any animal.'], ['They sleep.', 'They eat other animals.', 'They live near a coast.'], 'The passage says very few animals use tools, and that no animal has thicker fur.', 'Look for words like "very few" and "of any animal."']] },
    { id: 'in1b', title: 'How the Cable Car Got Its Start', text: P(`
San Francisco is a city of steep hills. In the 1860s, horses pulled streetcars full of people up those hills. It was hard, dangerous work. When the streets were wet, the horses could slip and fall.

A man named Andrew Hallidie made strong wire rope. People say that he saw a terrible accident in which horses slipped on a hill, and that he decided to find a better way. His idea was to put a long loop of moving cable under the street. A steam engine would pull the cable around and around. The cars would not need horses or engines of their own. Each car would just grab the cable and be pulled along.

In August of 1873, Hallidie tested his first cable car on Clay Street. It worked! Soon other companies built cable car lines too, and people could build homes on hills that had been too steep to reach easily.

Here is how a cable car works. First, the driver, called a grip, pulls a lever. Next, the lever closes a clamp around the moving cable. Then the car begins to move with the cable. To stop, the grip lets go of the cable and uses the brakes.

Today, electric motors move the cables instead of steam. But riders can still climb the same hills in much the same way that people did long ago.`), qs: [
      ['What <b>problem</b> did Andrew Hallidie want to solve?', 'It was dangerous for horses to pull cars up steep hills.', ['There were not enough horses in the city.', 'Wire rope cost too much money.', 'Steam engines were too noisy.'], 'The first paragraph tells how the horses could slip and fall.', 'Look at the first two paragraphs.'],
      ['What happens right <b>after</b> the grip pulls the lever?', 'A clamp closes around the cable.', ['The car begins to move.', 'The brakes are used.', 'The steam engine starts.'], 'The steps are: pull the lever, the clamp closes, then the car moves.', 'Look for the words First, Next, and Then.'],
      ['In this passage, what is a <b>grip</b>?', 'The person who drives the cable car', ['A type of steam engine', 'A steep street', 'The loop of cable'], 'The passage says "the driver, called a grip."', 'Find the word in the fourth paragraph.'],
      ['How did cable cars change San Francisco?', 'People could build homes on very steep hills.', ['The hills were made flat.', 'People stopped using streets.', 'Everyone bought a horse.'], 'The third paragraph says people could build on hills that had been too steep to reach easily.', 'Look at what happened after 1873.'],
      ['What is one thing that is <b>different</b> about cable cars today?', 'Electric motors move the cables.', ['Horses pull the cars.', 'The cars do not climb hills.', 'The cables are above the street.'], 'The last paragraph says electric motors are used instead of steam.', 'Look for the word "Today."']] }
  ], [
    { id: 'in2a', title: 'The Forest That Needs Fire', text: P(`
Giant sequoias are the largest trees on Earth. They grow in only one natural place: the western slopes of the Sierra Nevada mountains in California. Some have been alive for more than 3,000 years. You might think that the worst thing that could happen to such a tree is a fire. The truth is more surprising.

A sequoia's cones can hang on the tree, closed and green, for twenty years. Each cone holds about 200 seeds, and each seed is as light as a flake of oatmeal. The heat of a fire dries the cones. They open, and seeds rain down onto the ground.

Fire helps in other ways as well. It burns away fallen leaves and branches, so the seeds can reach bare soil. It also clears out smaller trees that would block the sunlight. Meanwhile, the grown sequoias are protected by spongy bark that can be up to two feet thick.

For about a hundred years, people put out every fire in these forests as fast as they could. They meant to protect the trees. But without small fires, few young sequoias sprouted. Dead wood and crowded smaller trees piled up. When fires did come, they had so much fuel that they burned far hotter than before. Since 2020, some of these fires have been so fierce that they killed thousands of large sequoias.

Today, park workers sometimes set small fires on purpose. They choose cool, damp days and watch the flames closely. It may look strange to see a ranger lighting a fire in a forest. For the sequoias, it can be a kind of rescue.`), qs: [
      ['What is the main idea of the whole passage?', 'Small fires help sequoias, but very hot fires can harm them.', ['Sequoias are the largest and oldest trees on Earth.', 'Park workers should put out every fire.', 'Sequoia cones can stay closed for twenty years.'], 'The passage explains how fire helps, and also what went wrong when small fires were stopped.', 'Which choice covers the beginning, middle and end?'],
      ['Why does the author compare a seed to "a flake of oatmeal"?', 'To help readers picture how light the seed is', ['To show that the seeds can be eaten', 'To explain the color of the seeds', 'To show that the seeds are cooked by fire'], 'The sentence says each seed "is as light as" a flake of oatmeal.', 'Read the words right before the comparison.'],
      ['What was an <b>unexpected</b> result of putting out every fire?', 'Fuel built up, and later fires burned hotter.', ['Sequoias began to grow in other states.', 'More young sequoias sprouted.', 'The bark of the sequoias became thinner.'], 'People meant to protect the trees, but dead wood and small trees piled up.', 'Look at the fourth paragraph, after the word "But."'],
      ['In what ways does a small fire help sequoia seeds grow? Choose <b>all</b> that apply.', ['It opens the cones.', 'It clears the ground so seeds reach the soil.', 'It lets in more sunlight.'], ['It makes the bark thicker.', 'It waters the soil.'], 'Paragraphs 2 and 3 name all three ways.', 'Check paragraphs 2 and 3. There is more than one.'],
      ['Why does the author end by calling the small fires "a kind of rescue"?', 'To show that something that looks harmful can help', ['To say that rangers must save people from fires', 'To suggest that the rangers are making a mistake', 'To show that all fires are safe'], 'The author points out that it "may look strange," but it helps the trees.', 'How does this link to "The truth is more surprising" at the start?']] },
    { id: 'in2b', title: 'Should Our School Start a No-Car Friday?', text: `<h4>Yes, Let's Walk! <span class="by">by Dana R.</span></h4>` + P(`
Every morning, more than eighty cars crowd the street in front of our school. The line is slow, the air smells bad, and crossing the street feels unsafe. I think we should have a No-Car Friday. On that day, students would walk, bike, or ride the bus.

Walking is good exercise. My class tracked our mornings for a month. On days when we walked, more of us said we felt awake at the first bell. Fewer cars would also make the air cleaner. It is only one day a week, and we can all do one day.`) + `<h4>A Good Idea With a Problem <span class="by">by Marcus T.</span></h4>` + P(`
I like fresh air as much as anyone. But No-Car Friday would not be fair to everybody. My family lives four miles from school, and no bus comes to our street. My neighbor uses a wheelchair, and part of the road has no sidewalk.

There is a better plan. Cars could drop students off at the park, two blocks away. Then everyone could walk the last part together, with grown-ups helping. The street by the school would be clear, and nobody would be left out.`), qs: [
      ['What do Dana and Marcus <b>agree</b> about?', 'Having fewer cars in front of the school would be good.', ['Every student can walk all the way to school.', 'The school should buy more buses.', 'No-Car Friday is fair to everyone.'], 'Dana wants fewer cars, and Marcus\'s plan would also clear the street by the school.', 'What would happen to the street in each plan?'],
      ['What is Marcus\'s <b>main reason</b> for being against No-Car Friday?', 'Some students cannot get to school without a car.', ['He does not like to walk.', 'Fridays are too busy.', 'The park is too far from the school.'], 'He gives two examples: a family with no bus and a neighbor whose road has no sidewalk.', 'Look for the word "fair."'],
      ['Which detail does Dana use to support the idea that walking helps students <b>at school</b>?', 'Students who walked said they felt awake at the first bell.', ['More than eighty cars crowd the street.', 'It is only one day a week.', 'The line is slow.'], 'Feeling awake at the first bell is about being ready to learn.', 'Which detail is about how students feel in class?'],
      ['How does Marcus try to solve <b>both</b> problems?', 'Cars stop at the park, and everyone walks the last two blocks.', ['Students bike instead of riding in cars.', 'The school starts later on Fridays.', 'Families take turns driving.'], 'This clears the street and still lets families drive if they need to.', 'Reread his second paragraph.'],
      ['Which sentence is an <b>opinion</b>?', 'I think we should have a No-Car Friday.', ['My family lives four miles from school.', 'No bus comes to our street.', 'My class tracked our mornings for a month.'], 'An opinion tells what someone thinks. The others can be checked.', 'Which one could you not look up or measure?']] }
  ], [
    { id: 'in3a', title: 'The Clever Slime', text: P(`
Imagine a yellow blob in a dark, damp forest. It has no eyes, no mouth, and no brain. It is not an animal, a plant, or a fungus. It is a slime mold called *Physarum*, and it can solve a maze.

In 2000, scientists in Japan put pieces of *Physarum* in a small maze. The pieces grew until they filled every path. Then the scientists put food at two spots, the entrance and the exit. Over the next several hours, the slime mold pulled itself out of the dead ends. At last, only one thick yellow tube remained, and it followed the shortest path between the two bits of food.

How can something without a brain do that? The answer lies in how it moves. A slime mold is one giant cell with liquid flowing back and forth inside it. When one part touches food, it pulses faster, and more liquid flows that way. Tubes with a strong flow grow thicker. Tubes with a weak flow shrink. No part of the blob knows the plan. Simple rules, repeated many times, add up to a smart result.

Another team tried something bolder. They placed oat flakes on a dish in the pattern of the cities around Tokyo and set a slime mold in the center. In about a day, it had linked the flakes with a web of tubes. The web looked strikingly similar to the real railway system, which engineers had spent many years designing.

Does this mean that a slime mold is intelligent? Scientists disagree. Some say that intelligence means solving problems, and the slime mold clearly does that. Others argue that a river also finds an easy path downhill, yet nobody calls a river clever. Perhaps the most useful thing about the slime mold is not that it answers our question, but that it makes us ask a better one: what do we really mean by "smart"?`.replace(/\*(.+?)\*/g, '<i>$1</i>')), qs: [
      ['What happened <b>after</b> the scientists put food at two spots in the maze?', 'The slime mold left the dead ends and kept only the shortest path.', ['The slime mold grew until it filled every path.', 'The slime mold ate the walls of the maze.', 'The slime mold split into two equal pieces.'], 'It had already filled the maze before the food was added. Afterward it shrank to one tube.', 'Watch the order of events in paragraph 2.'],
      ['Which idea best explains how the slime mold finds a path?', 'Tubes with more flow grow thicker, and the others shrink.', ['It remembers mazes it has seen before.', 'It smells the exit with a tiny nose.', 'One part of the cell gives orders to the rest.'], 'Paragraph 3 says that no part knows the plan. Flow makes some tubes grow and others shrink.', 'Reread paragraph 3.'],
      ['Why do some scientists mention a <b>river</b>?', 'To show that finding an easy path does not prove intelligence', ['To show where slime molds live', 'To prove that rivers can solve mazes', 'To explain how liquid gets into the cell'], 'A river finds a path too, but we do not call it clever. So perhaps the slime mold is not clever either.', 'Are these scientists for or against calling the slime mold smart?'],
      ['Which detail best supports the idea that the slime mold\'s result was <b>impressive</b>?', 'Its web looked like a railway system that took engineers many years to design.', ['It was placed in the center of the dish.', 'The scientists used oat flakes.', 'It lives in dark, damp forests.'], 'Matching years of engineering in about a day shows how remarkable the result was.', 'What was the web compared with?'],
      ['In the last paragraph, what is the author\'s <b>point of view</b>?', 'The slime mold is valuable because it makes us think about what "smart" means.', ['The slime mold is definitely smarter than a person.', 'Scientists should stop studying slime molds.', 'The question of intelligence has been fully answered.'], 'The last sentence says the most useful thing is that it "makes us ask a better" question.', 'Look at the sentence that begins with "Perhaps."'],
      ['How is the passage mostly <b>organized</b>?', 'It describes surprising experiments, explains them, and then raises a question.', ['It lists steps for growing a slime mold at home.', 'It tells the life story of one scientist.', 'It compares slime molds with mushrooms.'], 'Paragraphs 1 and 2 show the surprise, 3 explains, 4 adds another experiment, and 5 raises a question.', 'Give each paragraph a two-word title.']] },
    { id: 'in3b', title: 'The Silent Passengers', text: P(`
Picture a wooden ship arriving in San Francisco Bay in the 1850s, after months at sea. The crew unloads crates of tea and cloth. Nobody notices the passengers clinging to the hull below the water: barnacles, worms, and tiny crabs that have never lived in California before.

Ships have carried stowaways like these for as long as there have been ships. Later, vessels began to pump seawater into tanks to keep themselves steady, a practice called taking on *ballast*. When a ship pumped the water out in another harbor, it also poured out whatever was living in it. A single tank could hold thousands of drifting creatures.

Most newcomers die quickly. The water is too cold, too fresh, or too full of enemies. But now and then one finds a harbor with plenty of food and nothing that wants to eat it. Then its numbers can explode. The overbite clam, first noticed in San Francisco Bay in 1986, is smaller than a thumbnail. Within a few years there were so many that, together, they filtered much of the tiny floating food out of the northern part of the bay. Small fish that depended on that food became harder to find.

Scientists call such a species *invasive*. The word does not simply mean "from somewhere else." Honeybees came to California from elsewhere, and farmers are glad to have them. A species is invasive when it spreads and causes harm.

Removing an invasive species from open water is nearly impossible, so many rules now focus on the journey. Ships must often trade their ballast water far out at sea or clean it before they reach the coast. It is not exciting work. When it succeeds, nothing happens at all, and that is exactly the point.`.replace(/\*(.+?)\*/g, '<i>$1</i>')), qs: [
      ['What does <b>stowaways</b> mean in the second paragraph?', 'Creatures that travel on a ship without anyone knowing', ['Workers who load crates of tea', 'Tools used to clean a hull', 'Sailors who steer at night'], 'The first paragraph says nobody notices the animals clinging to the hull.', 'Who are "stowaways like these"?'],
      ['How is a honeybee different from an <b>invasive</b> species, according to the passage?', 'It came from elsewhere, but it is helpful, not harmful.', ['It has always lived in California.', 'It arrived in ballast water.', 'It is too small to cause harm.'], 'The author uses honeybees to show that "from somewhere else" is not the same as invasive.', 'What does a species have to do in order to be called invasive?'],
      ['What is the <b>cause</b> of small fish becoming harder to find?', 'Clams filtered out much of the food that the fish needed.', ['Ships ran into the fish.', 'The clams ate the fish.', 'The bay became too cold.'], 'The clams took the tiny floating food, so the fish that depended on it had less.', 'What do overbite clams take out of the water?'],
      ['What does the author mean by "When it succeeds, nothing happens at all, and that is exactly the point"?', 'Good prevention means that no new harmful species arrive.', ['Cleaning ballast water does not work.', 'The rules are not important.', 'Scientists have stopped checking the ships.'], 'If the rules work, there is no invasion to see. "Nothing" is the goal.', 'What are the rules trying to stop?'],
      ['Why do the rules focus on ships <b>before</b> they reach the coast?', 'It is almost impossible to remove a species once it has spread in open water.', ['Ships are easier to see at sea.', 'Harbors have no clean water.', 'Most newcomers do well in a new place.'], 'The last paragraph says removal is "nearly impossible," so stopping the arrival is better.', 'Look at the first sentence of the last paragraph.']] }
  ]],

  /* ================= LISTENING ================= */
  listen: [[
    { id: 'li1a', listen: true, title: 'Bee School', text: P(`
Welcome to the community garden. My name is Mr. Park, and I take care of the beehives. Before we visit the bees, I want to share three rules.

Rule one: move slowly. Bees do not like quick movements. If a bee lands on you, stay still. It is probably just resting, and it will fly away soon.

Rule two: stay behind the yellow rope. The bees fly in and out of the front of the hive, and we do not want to block their door.

Rule three: use a quiet voice. Bees cannot hear the way we do, but they can feel shaking, and loud groups tend to stomp.

Now, why do we keep bees in a vegetable garden? When bees visit flowers to drink nectar, they carry a yellow dust called pollen from one flower to another. That helps the plants make fruit. Last year, before we had bees, we picked forty pumpkins. This year, we picked more than ninety!

After our visit, each of you will taste a spoonful of honey. All right, slow feet, everyone. Let's go.`), qs: [
      ['What should you do if a bee lands on you?', 'Stay still', ['Brush it away', 'Run behind the rope', 'Call out for help'], 'Mr. Park says to stay still because it is probably just resting.', 'Think about rule one.'],
      ['Why must visitors stay behind the yellow rope?', 'So they do not block the bees\' door', ['So they do not step on pumpkins', 'So they can hear Mr. Park', 'So they do not spill the honey'], 'The bees fly in and out of the front of the hive.', 'Think about rule two.'],
      ['Why does Mr. Park tell about the forty pumpkins and the ninety pumpkins?', 'To show that bees help the garden grow more food', ['To show that pumpkins are easy to grow', 'To invite people to buy a pumpkin', 'To teach how to count pumpkins'], 'There were more pumpkins in the year with bees.', 'What changed between the two years?'],
      ['What will happen <b>after</b> the visit to the hives?', 'Everyone will taste honey.', ['Everyone will plant flowers.', 'Everyone will pick pumpkins.', 'Everyone will learn three more rules.'], 'He says each person will taste a spoonful of honey.', 'It is something sweet.']] }
  ], [
    { id: 'li2a', listen: true, title: 'A Letter Under the Floor', text: P(`
When the workers pulled up the old library floor, they found a tin box. Inside was a letter, dated June 1931. The librarian, Ms. Okafor, read it aloud to our class.

"To whoever finds this," it began. "My name is Walter, and I am eleven. My father is laying this floor. Work is hard to find now, and he is proud to have it. I am supposed to be sweeping, but I am writing to you instead. I want to know three things. Do you still have to share one book between two people? Has anyone gone to the moon, or is that still silly? And does the big window still catch the light at four o'clock? That is my favorite place to read."

Nobody said anything for a moment. Then Ms. Okafor looked up at the clock. It was five minutes to four.

We all walked over to the big window and waited. At four o'clock, a long yellow stripe of sun slid across the floor and stopped at our shoes.

The next day, we wrote a letter of our own. We answered all of Walter's questions. Then we added three new ones, sealed the box, and gave it to the workers to put beneath the new floor.`), qs: [
      ['Why did the class walk over to the window?', 'To see whether the light still came in at four o\'clock', ['To watch the workers finish the floor', 'To look for another tin box', 'To get away from the noise'], 'Walter had asked whether the window still caught the light at four o\'clock.', 'What time was it? What had Walter asked?'],
      ['What can you tell about life when Walter wrote the letter?', 'Jobs were hard to find.', ['Libraries had not been built yet.', 'People had already gone to the moon.', 'Every child had plenty of books.'], 'Walter says work is hard to find and that his father is proud to have a job.', 'What did he say about his father?'],
      ['Why was it quiet for a moment after the letter was read?', 'The students were moved by the letter from long ago.', ['The students were not paying attention.', 'The students were told not to speak.', 'The students were writing down the answers.'], 'The letter felt real and personal, so everyone paused to think.', 'How would you feel, hearing a message like that?'],
      ['Why did the class add three <b>new</b> questions?', 'They wanted people in the future to answer them, as they had answered Walter.', ['They did not know the answers to Walter\'s questions.', 'They wanted Walter to write back.', 'The workers asked them to do it.'], 'They put the box back under the floor for someone to find one day, just as Walter had done.', 'Where did they put the letter?']] }
  ], [
    { id: 'li3a', listen: true, title: 'The Case Against Homework Robots', text: P(`
Good afternoon. My name is Imani, and today I will argue that our school should not buy homework robots.

Let me begin with what the other team got right. The robots are patient. They never get tired, and they can explain a problem fifty times. I agree with all of that.

But consider what happened at Hill Street School. They used the robots for one year. Homework scores went up by twenty points. That sounds wonderful, until you look at the tests, which students take without a robot. Those scores did not change at all. The robots were not helping students learn. They were helping students finish.

There is a difference. When I learned to ride a bike, my aunt held the seat. If she had never let go, I would have looked like an expert, and I would have learned nothing.

Now, the other team may say that we could simply use the robots less. Perhaps. But the robots cost nine thousand dollars. For the same money, we could open the library after school every day, with two teachers to help. A teacher knows when to hold the seat, and a teacher knows when to let go.

Thank you.`), qs: [
      ['What evidence does Imani use to show that the robots did <b>not</b> help students learn?', 'Homework scores rose, but test scores stayed the same.', ['Students at Hill Street School did not like the robots.', 'The robots became tired after fifty problems.', 'Test scores went down by twenty points.'], 'Students did better only when the robot was there to help.', 'She compares two kinds of scores.'],
      ['Why does Imani tell the story about the <b>bike</b>?', 'To show that too much help can keep you from learning', ['To show that her aunt was a teacher', 'To suggest that students should ride to school', 'To prove that robots cannot ride bikes'], 'If her aunt had never let go, Imani would not have learned to balance by herself.', 'In the story, who is like the robot?'],
      ['Why does Imani begin by saying what the other team "got right"?', 'To show that she is being fair and has listened to them', ['To admit that she has lost the debate', 'To confuse the audience', 'To change the topic'], 'Agreeing with good points makes her sound fair, so listeners trust the rest of her argument.', 'How does it make you feel about Imani as a speaker?'],
      ['What does Imani want the school to do <b>instead</b>?', 'Open the library after school with teachers to help', ['Buy cheaper robots', 'Stop giving homework', 'Use the robots only for tests'], 'She says the same money could pay for the library and two teachers.', 'What else could nine thousand dollars buy?'],
      ['At the end, what does "a teacher knows when to let go" mean?', 'A good teacher knows when a student is ready to work alone.', ['A good teacher gives up on hard problems.', 'A good teacher holds the bike.', 'A good teacher ends class on time.'], 'It connects to the bike story: letting go lets the learner do it alone.', 'Think back to her aunt.']] }
  ]]
  };

  /* ================= SINGLE QUESTIONS ================= */
  const bank = {
  vocab: [[
    ['The path was so <b>narrow</b> that we had to walk one behind the other. What does <b>narrow</b> mean?', 'not wide', ['very long', 'covered in mud', 'easy to see'], 'If you must walk one behind the other, there is no room side by side.'],
    ['The prefix <b>re-</b> means "again." What does <b>rebuild</b> mean?', 'build again', ['build badly', 'build before', 'not build'], 're- + build = build again.'],
    ['The prefix <b>un-</b> means "not." Which word means "not safe"?', 'unsafe', ['safely', 'safest', 'resafe'], 'un- + safe = not safe.'],
    ['The suffix <b>-less</b> means "without." What does <b>fearless</b> mean?', 'without fear', ['full of fear', 'fear again', 'a little fear'], 'fear + -less = without fear.'],
    ['After hiking all day without lunch, the campers were <b>famished</b>. What does <b>famished</b> mean?', 'very hungry', ['very sleepy', 'very happy', 'very cold'], 'The clue is "without lunch."'],
    ['Which word could best replace <b>big</b> in this sentence, to show something even bigger?<br>The <b>big</b> whale swam under the boat.', 'enormous', ['tall', 'medium', 'heavy'], 'Enormous means very, very big.'],
    ['Ben has a <b>bat</b> and a glove for the game. In which sentence does <b>bat</b> have a <b>different</b> meaning?', 'A bat flew out of the cave.', ['She swung the bat hard.', 'The wooden bat cracked.', 'Put the bat next to the ball.'], 'In that sentence, a bat is a flying animal.'],
    ['Mia let the cat out of the bag about the party. What does "let the cat out of the bag" mean?', 'told a secret', ['lost a pet', 'opened a gift', 'made a mess'], 'It is a saying. It does not mean a real cat.'],
    ['Which word is the <b>opposite</b> of <b>ancient</b>?', 'new', ['old', 'broken', 'far'], 'Ancient means very old, so the opposite is new.'],
    ['The desert is <b>arid</b>. It gets almost no rain. What does <b>arid</b> mean?', 'very dry', ['very sandy', 'very hot', 'very empty'], 'The next sentence explains it: almost no rain.'],
    ['Which words belong to the same family as <b>sign</b>? Choose all that apply.', ['signal', 'signature'], ['sing', 'sigh', 'shine'], 'Signal and signature both have "sign" in them and are about marks or messages.'],
    ['Which word shows the <b>strongest</b> feeling?', 'furious', ['annoyed', 'upset', 'bothered'], 'Furious means extremely angry.']
  ], [
    ['The puppy was <b>reluctant</b> to enter the water. It put in one paw, pulled it out, and whined. What does <b>reluctant</b> mean?', 'not wanting to', ['excited to', 'too small to', 'trained to'], 'Pulling back its paw and whining shows the puppy did not want to go in.'],
    ['The prefix <b>mis-</b> means "wrongly." What did Lena do if she <b>misjudged</b> the distance?', 'She guessed the distance wrong.', ['She measured it twice.', 'She forgot the distance.', 'She made the distance shorter.'], 'mis- + judged = judged wrongly.'],
    ['"The classroom was a zoo before the bell rang." What does this sentence mean?', 'The classroom was noisy and wild.', ['There were animals in the classroom.', 'The class was going on a trip.', 'The classroom was outdoors.'], 'It is a metaphor. It compares a noisy room to a zoo.'],
    ['The root <b>port</b> means "carry." Which word means "able to be carried"?', 'portable', ['report', 'sport', 'portion'], 'port (carry) + -able (able to be).'],
    ['Which sentence uses a <b>simile</b>?', 'The lake was as smooth as glass.', ['The lake was smooth and blue.', 'The lake sparkled in the sun.', 'We rowed across the smooth lake.'], 'A simile compares two things using "like" or "as."'],
    ['The mayor\'s speech was <b>brief</b>. It took less than two minutes. Which word is the best <b>synonym</b> for <b>brief</b>?', 'short', ['boring', 'loud', 'clever'], 'Less than two minutes tells you it was short.'],
    ['Which words describe someone who is <b>careful with money</b> in a <b>nice</b> way? Choose all that apply.', ['thrifty', 'sensible'], ['stingy', 'greedy', 'selfish'], 'Thrifty and sensible sound good. Stingy, greedy and selfish sound unkind.'],
    ['"I was so tired that I could have slept for a year!" Why does the speaker say this?', 'To exaggerate how tired the speaker was', ['To give a fact about sleep', 'To explain a long illness', 'To set an alarm'], 'This is hyperbole, a big exaggeration used to make a point.'],
    ['Read the dictionary entry.<br><b>current</b> <i>noun</i> 1. water or air that moves in one direction. <i>adjective</i> 2. happening now.<br>Which sentence uses <b>meaning 2</b>?', 'Our current teacher is Mr. Lee.', ['The current pulled the raft away.', 'Swim across the current, not against it.', 'A warm current flows past the island.'], 'He is the teacher now.'],
    ['The storm <b>demolished</b> the old barn. Only a pile of boards was left. What does <b>demolished</b> mean?', 'completely destroyed', ['slightly damaged', 'blew past', 'covered with snow'], 'Only a pile of boards was left.']
  ], [
    ['The senator\'s answer was deliberately <b>ambiguous</b>, so both sides believed that she agreed with them. What does <b>ambiguous</b> mean?', 'able to be understood in more than one way', ['full of angry words', 'much too long', 'completely untrue'], 'Both sides could read their own meaning into it.'],
    ['The root <b>chron</b> means "time." What does a <b>chronological</b> list do?', 'It puts events in time order.', ['It puts words in ABC order.', 'It ranks things by size.', 'It groups things by color.'], 'chron = time, so a chronological list goes in time order.'],
    ['<b>Seed</b> is to <b>tree</b> as <b>egg</b> is to:', 'bird', ['nest', 'shell', 'breakfast'], 'A seed grows into a tree. An egg grows into a bird.'],
    ['<b>Thermometer</b> is to <b>temperature</b> as <b>scale</b> is to:', 'weight', ['length', 'kitchen', 'number'], 'A thermometer measures temperature. A scale measures weight.'],
    ['"Oh, wonderful," said Theo, as the last wheel fell off his cart. What does Theo really mean?', 'He is unhappy and is being sarcastic.', ['He is glad the wheel came off.', 'He thinks the cart looks better.', 'He has not noticed the wheel.'], 'Losing the wheel is bad news, so he means the opposite of what he says. This is called irony.'],
    ['The roots <b>bio</b> (life) and <b>graph</b> (write), with <b>auto</b> (self), make <b>autobiography</b>. What is it?', 'the story of a person\'s life, written by that person', ['a book about cars', 'a book about living things', 'a life story written by a friend'], 'self + life + write.'],
    ['Ravi was <b>meticulous</b>. He measured each board three times and sanded every corner. Which words are close in meaning to <b>meticulous</b>? Choose all that apply.', ['careful', 'thorough'], ['careless', 'speedy', 'cheerful'], 'Measuring three times and sanding every corner shows great care.'],
    ['"The old house <b>groaned</b> as the wind <b>pushed</b> its way in." Which kind of figurative language is this?', 'personification', ['simile', 'rhyme', 'alliteration'], 'The house and the wind are given human actions.'],
    ['Which word has the most <b>negative</b> feeling?', 'nosy', ['curious', 'interested', 'wondering'], 'All four are about wanting to know. "Nosy" makes it sound rude.'],
    ['The new evidence <b>undermined</b> his story, and people began to doubt him. What does <b>undermined</b> mean here?', 'made weaker', ['made longer', 'dug a hole beneath', 'supported'], 'People began to doubt him, so his story became weaker.']
  ]],
  grammar: [[
    ['Which sentence is written correctly?', 'The children are playing outside.', ['The children is playing outside.', 'The childrens are playing outside.', 'The children be playing outside.'], '"Children" means more than one, so it needs "are."'],
    ['Yesterday, we ____ to the museum.', 'went', ['go', 'goed', 'gone'], '"Yesterday" shows the past. The past of "go" is "went."'],
    ['Which word is an <b>adverb</b>?<br>The turtle walked slowly across the road.', 'slowly', ['turtle', 'walked', 'road'], '"Slowly" tells how the turtle walked.'],
    ['Which sentence uses capital letters correctly?', 'We visited Yosemite in July.', ['We visited yosemite in July.', 'We visited Yosemite in july.', 'we visited Yosemite in July.'], 'Names of places and months start with a capital letter, and so do sentences.'],
    ['Which sentence shows that <b>one</b> dog has a ball?', 'The dog\'s ball is red.', ['The dogs ball is red.', 'The dogs\' ball is red.', 'The dogs ball\'s is red.'], 'For one owner, add an apostrophe and then s.'],
    ['Which sentence uses quotation marks and commas correctly?', '"Please sit down," said Dad.', ['"Please sit down" said, Dad.', 'Please sit down, "said Dad."', '"Please sit down, said Dad."'], 'Quotation marks go around only the spoken words, and the comma goes inside.'],
    ['This box is ____ than that one.', 'heavier', ['heavy', 'heaviest', 'more heavier'], 'To compare two things, use -er.'],
    ['I wanted to play, ____ it was raining.', 'but', ['or', 'so', 'if'], '"But" joins two ideas that do not go together easily.'],
    ['Which word is spelled correctly?', 'cried', ['cryed', 'cryd', 'criyed'], 'For cry, change the y to i and add -ed.'],
    ['Which is the correct plural of <b>leaf</b>?', 'leaves', ['leafs', 'leafes', 'leavs'], 'Change the f to v and add -es.'],
    ['Ana and Luis brought ____ lunches to the park.', 'their', ['there', 'they\'re', 'them'], '"Their" shows that the lunches belong to them.'],
    ['Which address is written correctly?', 'Fresno, California', ['Fresno California,', 'fresno, California', 'Fresno, california'], 'Put a comma between the city and the state, and capitalize both.']
  ], [
    ['Which is a <b>complete sentence</b>?', 'After lunch, we cleaned the tables.', ['After we ate our lunch.', 'The students at the long table.', 'Cleaning the tables after lunch.'], 'It has a subject (we), a verb (cleaned) and a complete thought.'],
    ['Which sentence is a <b>run-on</b>?', 'The bell rang we ran outside.', ['The bell rang, and we ran outside.', 'When the bell rang, we ran outside.', 'We ran outside at the bell.'], 'Two complete sentences are pushed together with no comma or joining word.'],
    ['Each of the boys ____ a helmet.', 'has', ['have', 'having', 'are having'], 'The subject is "each," which means one at a time. So use "has."'],
    ['Which sentence shows that <b>several</b> teachers share a room?', 'The teachers\' room is upstairs.', ['The teacher\'s room is upstairs.', 'The teachers room is upstairs.', 'The teachers room\'s upstairs.'], 'For a plural that ends in s, put the apostrophe after the s.'],
    ['While I ____ my teeth, the lights went out.', 'was brushing', ['am brushing', 'will brush', 'have brushed'], '"Was brushing" shows an action that was going on in the past when something else happened.'],
    ['Which sentence puts the adjectives in the best order?', 'She found a small red leather bag.', ['She found a red leather small bag.', 'She found a leather small red bag.', 'She found a leather red small bag.'], 'Size comes first, then color, then material.'],
    ['Which words complete the sentence correctly?<br>____ going to leave ____ coats over ____.', 'They\'re / their / there', ['Their / they\'re / there', 'There / their / they\'re', 'They\'re / there / their'], 'They\'re = they are. Their = belongs to them. There = a place.'],
    ['Which sentences are written correctly? Choose all that apply.', ['Its tail is long.', 'It\'s raining again.'], ['It\'s tail is long.', 'Its raining again.'], '"It\'s" means "it is." "Its" shows that something belongs to it.'],
    ['Which sentence is the clearest?', 'When Sam met Leo, Sam was tired.', ['When Sam met Leo, he was tired.', 'He was tired when Sam met Leo.', 'Sam met Leo, and he was tired.'], 'In the others, "he" could be either person.'],
    ['Which sentence uses commas correctly?', 'We packed apples, bread, and cheese.', ['We packed, apples, bread, and cheese.', 'We packed apples bread, and cheese.', 'We packed apples, bread, and, cheese.'], 'Commas separate the items in a list.']
  ], [
    ['Which sentence is correct?', 'The box of old photographs is on the shelf.', ['The box of old photographs are on the shelf.', 'The boxes of old photographs is on the shelf.', 'The box of old photographs were on the shelf.'], 'The subject is "box," not "photographs." One box is.'],
    ['Which sentence has a <b>misplaced</b> part that makes it sound silly?', 'Covered in mustard, Eli ate the hot dog.', ['Eli ate the hot dog, which was covered in mustard.', 'Eli ate the mustard-covered hot dog.', 'The hot dog that Eli ate was covered in mustard.'], 'As written, it sounds as if Eli is covered in mustard!'],
    ['By the time we arrived, the movie ____.', 'had already started', ['has already started', 'already starts', 'will already start'], 'Use "had" for something that happened before another past event.'],
    ['Neither the coach nor the players ____ ready.', 'were', ['was', 'is', 'has been'], 'With "neither... nor," the verb matches the closer subject, "players."'],
    ['Which sentence uses <b>who</b> or <b>whom</b> correctly?', 'The girl who won the race is my cousin.', ['The girl whom won the race is my cousin.', 'The girl which won the race is my cousin.', 'Whom is at the door?'], 'Use "who" for the person doing the action. She won the race.'],
    ['Which sentence keeps its verbs in the same pattern?', 'Nina likes hiking, swimming, and reading.', ['Nina likes hiking, to swim, and reading.', 'Nina likes to hike, swimming, and to read.', 'Nina likes hiking, swimming, and to read.'], 'All three words end in -ing. This is called parallel structure.'],
    ['Which sentence uses a <b>semicolon</b> correctly?', 'The sky turned gray; a storm was coming.', ['The sky; turned gray a storm was coming.', 'The sky turned gray; because of a storm.', 'The sky turned; gray and stormy.'], 'A semicolon joins two complete sentences that are closely related.'],
    ['Between you and ____, this puzzle is hard.', 'me', ['I', 'myself', 'mine'], 'After "between," use "me."'],
    ['How many <b>verbs</b> are in this sentence?<br>The fox froze, sniffed the air, and slipped into the tall grass.', '3', ['1', '2', '4'], 'froze, sniffed, slipped'],
    ['Which sentences use commas correctly? Choose all that apply.', ['My brother, who is six, loves trains.', 'Before we eat, Grandma, please sit down.'], ['Before we eat Grandma, please sit down.', 'My brother who is six, loves trains.'], 'Extra information gets a comma on both sides, and so does the name of a person you are talking to. Poor Grandma!']
  ]],
  edit: [[
    ['A student is writing about why recess is important. Which sentence is the best <b>opening</b>?', 'Every student needs time to run and play.', ['I had a sandwich for lunch.', 'Then we went back to class.', 'The bell is loud.'], 'It tells the reader what the writing will be about.'],
    ['Which sentence does <b>not</b> belong?', 'My uncle drives a blue truck.', ['Penguins are birds that cannot fly.', 'They use their wings to swim.', 'Their feathers keep them warm in icy water.'], 'The other sentences are all about penguins.'],
    ['Which word best connects these ideas?<br>First, mix the flour and water. ____, knead the dough.', 'Next', ['Because', 'However', 'But'], '"Next" shows the order of the steps.'],
    ['Which sentence adds the best <b>detail</b> to this one?<br>The beach was beautiful.', 'Silver waves rolled over the warm sand.', ['The beach was very nice.', 'I like beaches.', 'We drove there in a car.'], 'It helps the reader picture the beach.'],
    ['You want to find out how tall giraffes grow. Which source would be best?', 'An animal encyclopedia', ['A story about a talking giraffe', 'A map of Africa', 'A dictionary'], 'An encyclopedia gives facts about animals.'],
    ['A report has the heading <b>What Owls Eat</b>. Which fact belongs under it?', 'Many owls hunt mice at night.', ['Owls can turn their heads very far.', 'Some owls nest in trees.', 'Baby owls are called owlets.'], 'It is the only fact about food.'],
    ['Which is the best <b>closing</b> sentence for a letter asking for a class pet?', 'For these reasons, I hope you will let us have a class pet.', ['Hamsters can be brown or white.', 'My first reason is that pets teach us to be kind.', 'What do hamsters eat?'], 'A closing reminds the reader of the main point.'],
    ['Which reasons support this opinion? Choose all that apply.<br><b>Our town needs a skate park.</b>', ['Skaters would have a safe place to practice.', 'Children could exercise there after school.'], ['My skateboard is green.', 'The town was built long ago.'], 'Good reasons explain why the park is needed.'],
    ['You need to find the page that tells about <b>volcanoes</b> in a long science book. Where should you look?', 'The index', ['The cover', 'The author\'s name', 'The glossary'], 'The index lists topics in ABC order with page numbers.'],
    ['Which sentence best joins these two?<br>The dog was wet. The dog shook itself.', 'The wet dog shook itself.', ['The dog was wet the dog shook.', 'The dog shook and wet.', 'Wet the dog, it shook itself.'], 'It is short, clear, and keeps both ideas.']
  ], [
    ['Which change makes this sentence more exact?<br>The man went into the building.', 'The firefighter raced into the smoky bakery.', ['The man went quickly into the building.', 'The man went into the big building.', 'The nice man went into the building.'], 'Exact nouns and strong verbs paint a clearer picture.'],
    ['A student claims: <b>Our library should stay open later.</b> Which is the <b>strongest</b> evidence?', 'In a survey, 45 of 60 students said they need a quiet place after 4:00.', ['Libraries are great.', 'My friend likes to read.', 'The library has a blue door.'], 'Numbers from a survey are facts that support the claim.'],
    ['Which note is in the student\'s <b>own words</b>?<br>Source: "Monarch butterflies travel up to 3,000 miles to reach their winter homes."', 'Monarchs may fly about 3,000 miles to spend winter somewhere else.', ['Monarch butterflies travel up to 3,000 miles to reach their winter homes.', 'Monarch butterflies travel to reach their winter homes.', 'Butterflies are pretty insects.'], 'It keeps the fact but does not copy the sentence.'],
    ['Which transition fits best?<br>Many people think bats are blind. ____, bats can see quite well.', 'In fact', ['For example', 'As a result', 'In the same way'], '"In fact" introduces something that corrects a wrong idea.'],
    ['Put the sentences in the best order.<br><b>1.</b> By noon, the bread was golden.<br><b>2.</b> Early that morning, Papa mixed the dough.<br><b>3.</b> While it rose, we set the table.', '2, 3, 1', ['1, 2, 3', '3, 1, 2', '2, 1, 3'], 'Mix the dough, let it rise, then it bakes until golden.'],
    ['Which websites would be the most trustworthy for a report about earthquakes? Choose all that apply.', ['A government science agency', 'A university\'s earth science page'], ['An online store that sells tents', 'A stranger\'s joke page'], 'Experts who study earthquakes give reliable facts.'],
    ['Which sentence should be <b>removed</b> from this paragraph?<br>(1) Bicycles save money. (2) They do not need gas. (3) My cousin fell off a pony once. (4) Repairs are often cheap.', 'Sentence 3', ['Sentence 1', 'Sentence 2', 'Sentence 4'], 'The pony has nothing to do with how bicycles save money.'],
    ['Which sentence has the best tone for a letter to a <b>principal</b>?', 'We would be grateful if you would consider our idea.', ['Hey, you have to do this!', 'This is gonna be so cool.', 'You never listen to us.'], 'A letter to a principal should be polite and formal.'],
    ['Which line of <b>dialogue</b> best shows that a character is impatient?', '"Are we there yet? You said five minutes an hour ago!"', ['"What a lovely view," said Kim.', '"Could you pass the map, please?"', '"I think it is Tuesday," said Kim.'], 'Asking again and complaining about time shows impatience.']
  ], [
    ['A writer claims: <b>"Everyone loves summer."</b> What is the main weakness of this claim?', 'It cannot be true of every single person.', ['It is too short.', 'It is about a season.', 'It has no question mark.'], 'Words like "everyone" and "always" are easy to prove wrong with one example.'],
    ['Ice cream sales and sunburns both go up in July. A student writes, "Ice cream causes sunburn." What is wrong with this reasoning?', 'Both have another cause: hot, sunny weather.', ['Ice cream is not sold in July.', 'Sunburns do not happen in summer.', 'The student needs a longer sentence.'], 'Two things can happen together without one causing the other.'],
    ['Which sentence best <b>combines</b> these ideas?<br>The bridge was old. The bridge was strong. It survived the flood.', 'Although the bridge was old, it was strong enough to survive the flood.', ['The bridge was old and strong and it survived and there was a flood.', 'The bridge was old because it survived the strong flood.', 'Surviving the flood, old and strong, the bridge it was.'], '"Although" shows the contrast between being old and being strong.'],
    ['Which question would lead to the best <b>research report</b>?', 'How do wildfires change the animals living in a forest?', ['Are forests nice?', 'What is the word for a forest fire?', 'Have you ever seen a forest?'], 'It is focused, needs evidence, and cannot be answered in one word.'],
    ['Which sentence <b>shows</b> that Dev is nervous instead of just telling it?', 'Dev wiped his palms on his jeans and read the first line again.', ['Dev was very nervous.', 'Dev felt nervous about his speech.', 'It was a nervous moment for Dev.'], 'Sweaty hands and rereading let the reader figure out the feeling.'],
    ['A paragraph says that school gardens teach science. Which facts would best support it? Choose all that apply.', ['Students measure plant growth each week and graph it.', 'Classes test which soil helps seeds sprout fastest.'], ['The garden fence was painted green.', 'Many students like carrots.', 'The garden is near the gym.'], 'Measuring, graphing and testing are science skills.'],
    ['Source A says a bridge opened in 1936. Source B says 1937. What should a careful researcher do?', 'Check another reliable source to find out which is right', ['Use the later date', 'Write 1936 and a half', 'Leave out all of the dates'], 'When sources disagree, look for more evidence.'],
    ['Which is the best <b>answer to an opposing view</b> in an essay for longer recess?', 'Some worry about lost class time, but rested students often finish work faster.', ['People who disagree are wrong.', 'Recess is fun, and I like it.', 'Recess should be longer because it should be longer.'], 'It names the other side\'s worry and then gives a reason.'],
    ['Read this sentence.<br>"The committee made a decision about the cancellation of the picnic."<br>Which revision is the most <b>direct</b>?', 'The committee canceled the picnic.', ['A decision about canceling was made by the committee.', 'The picnic cancellation decision happened.', 'The committee was deciding on a decision to cancel.'], 'One strong verb, "canceled," replaces a string of extra words.']
  ]]
  };

  /* ================= WRITING ================= */
  const writing = [[
    { id: 'w1a', kind: 'Opinion', min: 40, prompt: 'Should students be allowed to choose their own seats in class? Write your opinion and give at least two reasons.', checks: ['My first sentence tells my opinion.', 'I gave at least two reasons.', 'I used a linking word, such as because, also, or for example.', 'I ended by reminding the reader of my opinion.', 'I checked capitals, periods, and spelling.'] },
    { id: 'w1b', kind: 'Story', min: 40, prompt: 'You open your backpack at school and find something surprising inside. Write a story about what happens next.', checks: ['I told who is in the story and where it happens.', 'My events are in an order that makes sense.', 'I used details that help the reader picture it.', 'My story has an ending.', 'I checked capitals, periods, and spelling.'] }
  ], [
    { id: 'w2a', kind: 'Explaining', min: 70, prompt: 'Read "Sea Otters: Small Animals, Big Job" or "The Forest That Needs Fire" in Reading for Facts. Explain how one living thing depends on something else in nature. Use details from the passage.', checks: ['I named my topic in the first sentence or two.', 'I used at least two facts from the passage.', 'I put the facts in my own words.', 'I explained how the facts fit together.', 'I used at least two linking words.', 'I checked capitals, commas, and spelling.'] },
    { id: 'w2b', kind: 'Story', min: 70, prompt: 'Write a story in which someone makes a mistake and then has to decide whether to tell the truth. Include dialogue.', checks: ['I showed the problem near the beginning.', 'I used dialogue with quotation marks.', 'I showed what the character feels and thinks.', 'The character changes or learns something.', 'I used strong, exact verbs.', 'I checked capitals, commas, and spelling.'] }
  ], [
    { id: 'w3a', kind: 'Argument', min: 110, prompt: 'Some people say every child should learn to cook before finishing elementary school. Do you agree? Write an argument. Include what someone on the other side might say, and answer them.', checks: ['I stated a clear claim.', 'I gave at least three reasons, with an example for each.', 'I described the other side fairly.', 'I answered the other side with a reason.', 'I put each main idea in its own paragraph.', 'My ending is more than a copy of my beginning.', 'I read it aloud and fixed what sounded wrong.'] },
    { id: 'w3b', kind: 'Story', min: 110, prompt: 'Write a story told by something that cannot talk, such as a bridge, an old coat, or a school bus. What has it seen? What does it want?', checks: ['The reader can figure out who is telling the story.', 'The narrator has its own way of speaking.', 'The narrator wants something, and it matters.', 'I showed feelings instead of just naming them.', 'I used a simile, a metaphor, or personification.', 'The ending connects to the beginning.', 'I read it aloud and fixed what sounded wrong.'] }
  ]];

  const DEFAULT_HINTS = { vocab: 'Look for clues in the other words. Try each choice in the sentence.', grammar: 'Read each choice aloud. Listen for the one that sounds and looks right.', edit: 'Think about what the reader needs. Which choice does that job best?' };
  function build(row, id, hint) {
    if (row.two) return Object.assign(SS.two(...row.two, row.hint || hint, row.why), { id });
    const [q, right, wrong, why, h] = row;
    const o = Array.isArray(right) ? SS.multi(q, right, wrong, h || hint, why) : SS.mc(q, right, wrong, h || hint, why);
    o.id = id; return o;
  }
  SS.ela = {
    passages, bank, writing,
    bankQs: (skill, lv) => bank[skill][lv].map((r, i) => build(r, `${skill}${lv}-${i}`, DEFAULT_HINTS[skill])),
    passageQs: p => p.qs.map((r, i) => build(r, `${p.id}-${i}`, 'Go back to the passage and look for the part that answers this.'))
  };
})(typeof window !== 'undefined' ? window : globalThis);
