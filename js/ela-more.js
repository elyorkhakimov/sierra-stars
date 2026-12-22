/* More Test Level English, shaped to match the length and question styles of the official samples.
   All text is original. Two-part rows: { two: [questionA, right, [wrong], questionB, right, [wrong]], why, hint } */
(function (root) {
  'use strict';
  const SS = root.SS, E = SS.ela;
  const P = t => t.trim().split('\n\n').map(x => `<p>${x.trim()}</p>`).join('');
  const quote = s => `Read this from the passage.<br><i>${s}</i><br>`;

  E.passages.story[0].push(
    { id: 'st1c', title: 'The Lost-and-Found Club', text: P(`
On his first day at Birch Street School, Dev ate lunch by himself. On his second day, he did it again. On the third day it rained, so everyone had to stay inside. Dev wandered down the hall and stopped beside a large wooden box. The sign on it said LOST AND FOUND.

The box was so full that the lid would not close. Dev saw a green mitten, a silver water bottle, and a stuffed rabbit with one ear. He picked up the rabbit. Its fur was worn flat, the way fur gets when somebody has hugged it for years.

"Somebody misses you," Dev told the rabbit.

"Are you talking to a toy?" asked a voice. A girl with a yellow raincoat was standing behind him.

Dev's ears grew warm. He almost put the rabbit back. Instead, he held it up. "I think it belongs to a little kid," he said. "Look how old it is. I want to find out who."

The girl studied the rabbit. Then she grinned. "I'm Carmen," she said. "I know all the kindergarten teachers. Come on!"

They went to the first kindergarten room, but nobody there had lost a rabbit. They went to the second room. A small boy with red eyes looked up from his drawing. He dropped his crayon and ran straight at them.

"Button!" he cried. He pressed the rabbit to his cheek and would not let go.

"He has been sad since Monday," the teacher whispered. "Thank you."

Dev and Carmen walked back to the box without talking. Dev felt as if he had swallowed a small, warm sun.

"There are a lot of things in here," Carmen said at last.

"I know," said Dev. He was already reaching for the silver water bottle. On the bottom, in tiny letters, someone had written J. Ruiz.

"Julia Ruiz! She's in fourth grade," said Carmen. "Let's go!"

By the end of the week, they had returned eleven things. A boy named Theo asked if he could help, because he was good at reading messy names. Then Theo brought his cousin. The four of them made a sign for the wall. It said, LOST SOMETHING? ASK US.

On Friday, the principal stopped by the box. She could see the bottom of it for the first time all year. "What do you call yourselves?" she asked.

Everyone looked at Dev. He thought about the first two days of school and the long, quiet table where he had sat.

"The Lost-and-Found Club," he said. "We find where things belong."

"That is a good name," said the principal. She looked at the four of them, sitting shoulder to shoulder on the floor. "I would say it works on more than mittens."

The bell rang for lunch. Carmen pulled Dev to his feet. "Hurry up," she said. "Theo is saving us seats."`), qs: [
      { two: ['Which sentence best tells how Dev changes in the story?', 'He goes from being alone to having friends.', ['He goes from being careful to being careless.', 'He goes from liking school to missing his old school.', 'He goes from being quiet to being angry.'], 'Which detail from the passage best supports your answer in part A?', '"Theo is saving us seats."', ['On the third day it rained, so everyone had to stay inside.', 'The box was so full that the lid would not close.', '"I know all the kindergarten teachers."']], why: 'At first Dev eats lunch by himself. At the end, friends are saving him a seat.', hint: 'Compare lunch at the start of the story with lunch at the end.' },
      [quote('Its fur was worn flat, the way fur gets when somebody has hugged it for years.') + 'What does this sentence help the reader understand?', 'Someone loves the rabbit very much.', ['The rabbit was made to look flat.', 'The rabbit has been in the box for years.', 'Dev has a rabbit just like it.'], 'Years of hugs mean that the toy is important to someone.', 'Why would someone hug a toy for years?'],
      [quote('Dev felt as if he had swallowed a small, warm sun.') + 'What does this sentence tell the reader about Dev?', 'He feels happy inside about helping.', ['He has eaten something too hot.', 'He has a fever and should go home.', 'He is tired of walking around the school.'], 'The author compares a good feeling to warmth. Dev has just seen the boy get his rabbit back.', 'What just happened? How would that make you feel?'],
      ['Which details show that Dev looks <b>closely</b> at things to solve a problem? Pick two choices.', ['He notices that the rabbit is old and worn.', 'He finds tiny letters on the bottom of the bottle.'], ['He eats lunch by himself.', 'He walks back to the box without talking.', 'He thinks about the first two days of school.'], 'Both details are clues that help him find the owners.', 'Look for the places where Dev finds a clue.'],
      ['What does the principal most likely mean when she says, "I would say it works on more than mittens"?', 'The club has helped the children find where they belong too.', ['The club should start to look for lost coats.', 'The children need to clean the box again.', 'The club has found more mittens than anything else.'], 'Dev says the club finds "where things belong." The principal sees that the children now belong together.', 'What does she look at just before she says this?'],
      ['What is the most likely reason the author tells about lunch at both the beginning and the end of the story?', 'to show how much things have changed for Dev', ['to show that the school serves good food', 'to explain why the rain stopped', 'to show that Dev is always hungry'], 'The same time of day feels very different once Dev has friends.', 'How are the two lunches different?']] },
    { id: 'st1d', title: 'The Three Bells of Tarrow', text: P(`
Long ago, the village of Tarrow stood on a steep hill above the sea. Fog often covered the water, and ships could not see the rocks. So the people decided to hang a bell on the hill. When fog came, the bell would ring, and the sailors would know to turn away.

Three bell makers came to the village. "Whoever makes the best bell will be paid in gold," said the mayor. "You have until the new moon."

The first bell maker was named Orrin. "The best bell is the most beautiful bell," he said. He covered his bell with silver birds and golden leaves. People walked for miles just to look at it.

The second bell maker was named Hesta. "The best bell is the biggest bell," she said. She made a bell as large as a hay wagon. Ten oxen had to pull it up the hill.

The third bell maker was a young woman named Wren. She did not begin to work. Instead, she walked down to the harbor and sat with the sailors. "What do you hear when you are out in the fog?" she asked them.

"Wind," said one. "Waves," said another. An old sailor rubbed his chin. "Low sounds get lost in the roar of the waves," he said. "But I can always hear the gulls. Their cry is high and sharp. It cuts right through."

Wren thanked them. Then she went home and made a bell. It was small and plain, and it was gray as a stone. When she carried it up the hill in her arms, some of the people laughed.

On the night of the new moon, a thick fog rolled in. "Now we shall see," said the mayor. The people went down to the harbor and climbed into boats. They rowed out until they could no longer see the shore.

First, Orrin's bell was rung. The silver and gold were so heavy on its sides that it only went <i>tunk</i>. No one in the boats heard a thing.

Next, Hesta's bell was rung. It made a deep, low boom. But the waves were booming too, and no one could tell one from the other.

Last, Wren's bell was rung. <i>Ting! Ting! Ting!</i> The sound was high and sharp, like the cry of a gull. It flew over the waves and into every boat. The people turned their heads all at once and pointed. "There!" they shouted. "The hill is there!"

The mayor held out the bag of gold to Wren. "How did you know what to make?" he asked. "Yours was the smallest bell, and the plainest."

"I did not know," said Wren. "So I asked the people who would need it."

The small gray bell still hangs on the hill at Tarrow. Orrin's bell stands in the village square, where people like to look at it. And children play hide-and-seek inside of Hesta's.`), qs: [
      { two: ['What lesson does this story teach?', 'To help people, first find out what they need.', ['Working quickly is better than working slowly.', 'Beautiful things are never useful.', 'A big prize makes people work harder.'], 'Which sentence from the passage best supports your answer in part A?', '"So I asked the people who would need it."', ['"The best bell is the most beautiful bell," he said.', 'Ten oxen had to pull it up the hill.', 'People walked for miles just to look at it.']], why: 'Wren wins because she listens to the sailors before she begins to work.', hint: 'What does Wren do that the others do not do?' },
      ['Why can no one hear <b>Hesta\'s</b> bell from the boats?', 'Its low sound is mixed up with the sound of the waves.', ['It is too heavy for anyone to ring.', 'It is covered with silver and gold.', 'It is hung in the village square.'], 'The passage says that the waves were booming too, and no one could tell the sounds apart.', 'Reread what the old sailor says about low sounds.'],
      [quote('"Their cry is high and sharp. It cuts right through."') + 'What does the phrase <b>cuts right through</b> mean?', 'can be heard over other noises', ['tears a hole in something', 'hurts the sailors\' ears', 'ends very quickly'], 'The sailor can hear the gulls even when the waves are loud.', 'What is the sailor comparing the gulls with?'],
      ['How are Orrin and Hesta <b>alike</b>?', 'They both decide what is best without asking the sailors.', ['They both make small bells.', 'They both laugh at the mayor.', 'They both give their gold to Wren.'], 'Each one begins with an idea about "the best bell," and neither one talks to the people who will use it.', 'What does each one say before starting to work?'],
      ['What is the most likely reason the author included the last paragraph?', 'to show that each bell found a use that fits it', ['to show that Wren was sorry she won', 'to explain how bells are made', 'to show that the village stopped having fog'], 'The beautiful bell is looked at, the huge bell is played in, and the useful bell guides ships.', 'What happens with each bell at the end?'],
      ['Which words best describe Wren? Pick two choices.', ['thoughtful', 'curious'], ['boastful', 'careless', 'greedy'], 'She thinks before she works, and she asks good questions.', 'Think about what she does at the harbor.']] },
    { id: 'st1e', title: 'Goat Duty', text: P(`
"It is only for one weekend," said Aunt Rae. She handed Nico a list, a bucket, and the end of a rope. On the other end of the rope was a goat.

The goat was named Professor. He had a white beard and yellow eyes, and he looked at Nico as if Nico had given the wrong answer.

"How hard can it be?" Nico said to his sister, Lena. Nico liked to do things fast. He stuffed the list into his back pocket without reading it.

"Maybe we should look at that," said Lena.

"It's a goat," said Nico. "Goats eat grass. We have grass." He tied the rope to the porch and went in to have breakfast.

Ten minutes later, there was a crash. Nico ran outside. The rope was on the ground, chewed in two. The flowerpots were on their sides. Professor stood on top of the picnic table. A pink flower hung out of the corner of his mouth.

"Get down!" yelled Nico. He clapped his hands. He waved his arms. Professor chewed slowly and did not move at all.

Nico tried to pull him. Professor sat. Nico tried to push him. Professor leaned back, and Nico ended up in the dirt. Then Professor hopped down, trotted past Nico, and pulled something out of his back pocket.

"My list!" said Nico. But it was too late. Half of it was gone.

Lena picked up the half that was left and smoothed it out. "Listen to this," she said. "'Number four. Professor chews rope. Use the chain. Number five. Professor will not move if you shout. Sing to him.'"

Nico brushed the dirt off his knees. "Sing?" he said.

"That is what it says."

Nico looked up and down the street. No one was watching. He cleared his throat and began to sing the only song he could think of, which was "Happy Birthday."

Professor's ears went up. He took one step. Then he took another. Nico walked backward across the yard, singing, and the goat followed him like a puppy. They went past the flowerpots, around the table, and through the gate of the pen. Lena closed the gate behind them and hooked it with the chain.

"Well," said Nico, out of breath. "That was easy."

Lena looked at the flowers, the table, and the dirt on her brother's shirt. She raised one eyebrow.

"All right," said Nico. "It would have been easy." He held out his hand. "May I please see the list?"

He read all of what was left, from top to bottom. Then he read it again. After that, he called Aunt Rae to ask about numbers one, two, and three.

"Number one," said Aunt Rae, and Nico could hear her smile over the phone, "is 'Read the whole list before you start.'"`), qs: [
      { two: ['Which sentence best describes Nico at the <b>beginning</b> of the story?', 'He rushes into a job without getting ready.', ['He is afraid of animals.', 'He is angry with his sister.', 'He asks for help whenever he needs it.'], 'Which detail from the passage best supports your answer in part A?', 'He stuffed the list into his back pocket without reading it.', ['He had a white beard and yellow eyes.', 'No one was watching.', 'Nico brushed the dirt off his knees.']], why: 'Nico thinks the job will be easy, so he does not read the directions.', hint: 'What does Nico do with the list?' },
      ['Which event happens <b>right after</b> Professor eats half of the list?', 'Lena reads the half that is left.', ['Professor chews the rope.', 'Nico goes in to have breakfast.', 'Nico calls Aunt Rae.'], 'Lena picks up the half that is left and reads numbers four and five aloud.', 'Go back to the words "Half of it was gone."'],
      [quote('He looked at Nico as if Nico had given the wrong answer.') + 'What does this sentence help the reader picture?', 'The goat has a serious look, like a strict teacher.', ['The goat is asking Nico a question.', 'Nico is taking a test at school.', 'Nico does not know the goat\'s name.'], 'The goat is named Professor, and a professor is a teacher. The author is being funny.', 'Think about the goat\'s name.'],
      ['Why does Lena raise one eyebrow?', 'She does not agree that the job was easy.', ['She is surprised that the goat can sing.', 'She wants to keep the goat.', 'She did not hear what Nico said.'], 'She looks at the mess first. It shows that the job was not easy at all.', 'What does she look at just before that?'],
      ['How does Nico show that he has learned something? Pick two choices.', ['He reads the list two times.', 'He calls to ask about the missing part.'], ['He says that goats eat grass.', 'He claps his hands and yells.', 'He ties the rope to the porch.'], 'At the end he is careful with the directions that he skipped at the start.', 'Look at the last three paragraphs.'],
      ['Why is it funny that number one is "Read the whole list before you start"?', 'It is exactly what Nico did not do.', ['Goats cannot read lists.', 'Aunt Rae forgot to write it.', 'Lena had read it aloud already.'], 'If Nico had read the list first, he could have skipped all of the trouble.', 'What was Nico\'s first mistake?']] }
  );

  E.passages.info[0].push(
    { id: 'in1c', title: 'Ten Days to California', text: P(`
Today, a message can travel around the world in a second. In 1860, it was very different. A letter from the East could take many weeks to reach California. It might go by ship or by a slow stagecoach. People in California waited and waited for news from home.

Three businessmen had a bold idea. They would send mail across the West on fast horses. They called it the Pony Express.

<b>How It Worked</b>

The trail was almost 2,000 miles long. It began in St. Joseph, Missouri, and ended in Sacramento, California. No horse could run that far, and no rider could either. So the owners built stations along the trail, about 10 to 15 miles apart.

A rider would gallop to a station and jump off his tired horse. A fresh horse was ready and waiting. The rider threw the mail onto the new horse and raced away. This took only about two minutes! After 75 miles or more, a new rider took over. It was like a giant relay race. The mail kept moving day and night, and it could reach California in about ten days.

<b>A Clever Bag</b>

The mail was carried in a leather cover called a mochila. It fit over the saddle and had a pocket at each corner. The rider sat on top of it to hold it in place. To change horses, the rider just pulled off the mochila and threw it over the next saddle. Nothing had to be tied or untied.

Every bit of weight slowed a horse down. For this reason, letters were written on very thin paper. The company also looked for riders who were small and light.

<b>A Hard Job</b>

Riders crossed deserts, rivers, and snowy mountains. They rode in the dark and through storms. Some stations were lonely places with only one or two workers and nothing else for miles. Still, the riders almost always got the mail through.

<b>The End of the Trail</b>

The Pony Express was fast, but it cost a lot of money to run. The owners had to pay for riders, station workers, and hundreds of horses. At first, it cost five dollars to send one small letter. That was a great deal of money at the time, so most people could not use it.

Then something even faster came along. Workers were putting up telegraph wires across the country. A telegraph could send a message through a wire in minutes. In October of 1861, the wires from the East and the West were joined. The Pony Express closed that same month. It had lasted only about a year and a half.

Even so, people never forgot it. Statues of the riders stand in both St. Joseph and Sacramento. The Pony Express is still remembered as a story of speed, courage, and a very good idea.`), qs: [
      { two: ['What is the main idea of the section "How It Worked"?', 'Changing horses and riders kept the mail moving quickly.', ['The trail ended in Sacramento, California.', 'Horses need to rest after they run.', 'Riders liked to race against each other.'], 'Which sentence from the passage best supports your answer in part A?', 'A fresh horse was ready and waiting.', ['The trail was almost 2,000 miles long.', 'It might go by ship or by a slow stagecoach.', 'Statues of the riders stand in both St. Joseph and Sacramento.']], why: 'The section explains how fresh horses and new riders let the mail go day and night.', hint: 'What are most of the sentences in that section about?' },
      [quote('It was like a giant relay race.') + 'Why does the author compare the Pony Express to a relay race?', 'to help readers see how each rider passed the mail to the next', ['to show that the riders wanted to win a prize', 'to show that the riders ran on foot', 'to explain that the riders all began at the same time'], 'In a relay race, each runner does one part and then hands something on.', 'What happens in a relay race?'],
      ['Why were letters written on very thin paper?', 'Lighter mail let the horses go faster.', ['Thick paper was not made in Missouri.', 'Thin paper was easier to read in the dark.', 'Thin paper kept the letters dry.'], 'The passage says that every bit of weight slowed a horse down.', 'Look under "A Clever Bag."'],
      ['How do the headings, such as "A Clever Bag," help someone who reads this passage?', 'They tell what each section is about.', ['They list the names of the riders.', 'They show the order of the stations.', 'They give the author\'s opinion of the mail.'], 'Each heading tells you the topic of the part that follows it.', 'Read one heading and then the section below it.'],
      ['Why did the Pony Express come to an end? Pick two choices.', ['It cost a lot of money to run.', 'The telegraph could send messages faster.'], ['The riders kept losing the mail.', 'People no longer wanted news from home.', 'The trail was washed away by a storm.'], 'Both reasons are in the section "The End of the Trail."', 'Look under the last heading.'],
      ['What does the first paragraph help the reader understand?', 'why people wanted a faster way to send mail', ['how the riders were chosen', 'what a mochila looks like', 'why the telegraph was invented'], 'It tells about the problem: letters took many weeks to arrive.', 'What problem does the paragraph describe?']] },
    { id: 'in1d', title: 'Listening to the Ground', text: P(`
The dishes rattle. The lamp swings. The floor seems to roll like a boat. Then, just as quickly, everything is still. It was an earthquake!

Thousands of earthquakes happen in California every year. Most of them are so small that nobody feels them. How do we know that they happened? Scientists have learned to listen to the ground.

<b>What Makes the Ground Shake?</b>

The outside of the Earth is made of giant pieces of rock called plates. The plates fit together like the pieces of a puzzle. They are always moving, but they move very slowly. In a year, most of them move only about as much as your fingernails grow.

Sometimes the edges of two plates get stuck. The plates keep pushing, and the push builds up for a long time. At last, the rock slips. All of that push is let go at once, and the ground shakes.

A crack where blocks of rock slide past each other is called a fault. The most famous one in California is the San Andreas Fault. It is about 800 miles long.

<b>Machines That Listen</b>

Scientists use a machine called a seismometer to measure how the ground moves. It can feel shaking that is much too small for a person to notice. The machine makes a line on a screen or on paper. When the ground is quiet, the line is nearly flat. When the ground shakes, the line jumps up and down. Bigger jumps mean stronger shaking.

One machine can tell that there was an earthquake. When scientists compare three or more machines in different places, they can find out where it began.

<b>A Few Seconds of Warning</b>

No one can tell exactly when an earthquake will happen. But a warning can sometimes reach people before the strongest shaking does. This works because an earthquake sends out two main kinds of waves. The first kind is fast and weak. The second kind is slower and stronger.

When machines feel the fast waves, computers quickly send a message to phones in the area. The warning may come only a few seconds early. That does not sound like much. But a few seconds is enough time to move away from a window or get under a table. It is enough time to slow down a train.

<b>What You Can Do</b>

If you feel shaking, remember three words: drop, cover, and hold on. Drop to your hands and knees. Cover your head and neck, and get under a strong table if you can. Hold on until the shaking stops.

Many schools in California practice these steps every October. It takes only a minute, and it helps everyone stay calm. We cannot stop the ground from moving. We can listen to it, learn from it, and be ready.`), qs: [
      { two: ['Which statement tells the main idea of the whole passage?', 'We cannot stop earthquakes, but we can study them and be ready.', ['Most earthquakes are too small to feel.', 'The San Andreas Fault is very long.', 'Phones are the best way to learn about science.'], 'Which sentence from the passage best supports your answer in part A?', 'We can listen to it, learn from it, and be ready.', ['The lamp swings.', 'The plates fit together like the pieces of a puzzle.', 'It is about 800 miles long.']], why: 'Each section is about how earthquakes work, how we study them, or how to stay safe.', hint: 'Which choice fits every section, and not just one?' },
      ['Why does the author most likely begin with the dishes, the lamp, and the floor?', 'to help readers imagine being in an earthquake', ['to explain how to clean a kitchen', 'to show that the story is about a boat', 'to teach how a seismometer works'], 'The short sentences make you feel as if you are there.', 'How does the first paragraph make you feel?'],
      [quote('In a year, most of them move only about as much as your fingernails grow.') + 'What does this sentence help the reader understand?', 'how slowly the plates move', ['how small the plates are', 'why fingernails keep growing', 'how to measure an earthquake'], 'Fingernails grow so slowly that you cannot see it happen.', 'Do your nails grow quickly or slowly?'],
      ['What does a line that <b>jumps up and down a lot</b> tell scientists?', 'The ground is shaking strongly.', ['The machine is broken.', 'The ground is quiet.', 'An earthquake will happen tomorrow.'], 'The passage says that bigger jumps mean stronger shaking.', 'Look under "Machines That Listen."'],
      ['How can a warning reach people <b>before</b> the strongest shaking?', 'Machines feel the fast, weak waves first.', ['Scientists know the exact day of each earthquake.', 'Trains carry the message to each city.', 'The strongest waves are the fastest.'], 'The fast waves come first, so computers can send a message before the slow, strong waves arrive.', 'There are two kinds of waves. Which one comes first?'],
      ['Which section would <b>best</b> help someone who wants to know how to stay safe?', 'What You Can Do', ['What Makes the Ground Shake?', 'Machines That Listen', 'Listening to the Ground'], 'That section gives three steps: drop, cover, and hold on.', 'Which heading is about your own actions?']] },
    { id: 'in1e', title: 'From Wax to Rainbow: How Crayons Are Made', text: P(`
Pick up a crayon and look at it. It is smooth, it is bright, and it has a neat paper label. A single crayon looks simple. But it takes many steps, and some clever machines, to make one.

<b>Hot Wax</b>

Crayons are made mostly of wax. At the factory, the wax begins as a clear, hot liquid. It is stored in big tanks that keep it warm so that it does not get hard. Pipes carry the wax into the building, where workers pour it into large kettles.

<b>Adding the Color</b>

Next comes the color. It is a fine powder called pigment. Workers measure each powder with great care. If they add too much or too little, the crayons will not match the ones that were made the day before. The powder and the wax are mixed until there are no lumps. Another powder is added to make the crayons strong, so that they do not snap when you press down.

<b>Into the Mold</b>

Now the colored wax is ready to take its shape. A mold is a block with many holes in it, and each hole is shaped like a crayon. Hot wax is poured over the top and fills up all of the holes. Cool water runs around the mold. In just a few minutes, the wax gets hard. Then the crayons are pushed up out of the holes, all standing in rows like tiny soldiers.

A worker looks them over. Are any of them chipped? Are any of them bent? Those crayons are not thrown away. They are melted down and used again. Even the extra wax on top of the mold is scraped off and saved.

<b>Dressed and Boxed</b>

A machine wraps a paper label around each crayon. The label tells the name of the color. It also makes the crayon stronger, because the paper is wrapped around it two times.

At this point, each batch of crayons is all one color. How do they get mixed together? A sorting machine does the job. Each color goes into its own slot. The machine drops one of each color into line, and then the whole line slides into a box. A big factory can make millions of crayons in one day.

<b>A Long History</b>

Crayons were not always so easy to get. Long ago, artists had to make their own colored sticks, and good ones cost a lot. In the early 1900s, companies began to sell small boxes of wax crayons that were safe for children. A box of eight colors cost only a nickel.

Today you can buy boxes with more than 100 colors. But the main idea has not changed. It still begins with warm wax, a scoop of color, and somebody who is ready to draw.`), qs: [
      { two: ['Which statement about the crayon factory is supported by the passage?', 'The factory tries not to waste wax.', ['The factory makes only eight colors.', 'The factory makes all of its crayons by hand.', 'The factory throws away most of its crayons.'], 'Which sentence from the passage best supports your answer in part A?', 'They are melted down and used again.', ['Crayons are made mostly of wax.', 'A machine wraps a paper label around each crayon.', 'It is a fine powder called pigment.']], why: 'Broken crayons are melted, and extra wax is scraped off and saved.', hint: 'What happens to crayons that are chipped or bent?' },
      ['What happens right <b>after</b> the hot wax is poured into the mold?', 'Cool water helps the wax get hard.', ['Workers mix in the pigment.', 'A machine wraps the labels.', 'The crayons are sorted into boxes.'], 'The section "Into the Mold" says that cool water runs around the mold and the wax gets hard.', 'Look under "Into the Mold."'],
      [quote('Then the crayons are pushed up out of the holes, all standing in rows like tiny soldiers.') + 'What does the phrase <b>like tiny soldiers</b> tell the reader?', 'The crayons are lined up straight and neat.', ['The crayons are ready to fight.', 'The crayons are painted green.', 'The crayons are very heavy.'], 'Soldiers stand in straight, even rows.', 'How do soldiers stand?'],
      ['What is <b>pigment</b>?', 'a powder that gives the wax its color', ['a tank that keeps the wax warm', 'a block with holes in it', 'a machine that sorts the crayons'], 'The passage says the color is "a fine powder called pigment."', 'Find the word under "Adding the Color."'],
      ['What does the paper label do? Pick two choices.', ['It tells the name of the color.', 'It makes the crayon stronger.'], ['It keeps the wax warm.', 'It makes the color brighter.', 'It shows the price of the crayon.'], 'Both facts are under "Dressed and Boxed."', 'Look under "Dressed and Boxed."'],
      ['How is most of the passage organized?', 'It tells the steps of making crayons in order.', ['It compares crayons with paints.', 'It gives reasons to buy new crayons.', 'It tells a story about one worker.'], 'It goes from hot wax, to color, to the mold, to the box.', 'Read only the headings, in order.']] }
  );

  E.passages.listen[0].push(
    { id: 'li1b', listen: true, title: 'The Island That Whistles', text: P(`
Imagine that your friend lives on the other side of a deep valley. You want to ask her to come to dinner. You have no phone. If you shout, the wind carries your words away. If you walk, it will take you two hours. What could you do?

On the island of La Gomera, in Spain, people found an answer. They whistle!

This is not just whistling a tune. It is a whole language, made of long and short sounds, and high and low sounds. A person can whistle, "Come to the house," or "Bring the goats," and somebody far away will understand it. A whistle can travel much farther than a shout. On a calm day, it can be heard two miles away.

For hundreds of years, farmers and shepherds used the language to talk across the valleys. Then roads were built, and telephones came. Fewer and fewer people whistled. The islanders began to worry that the language would be lost.

So they made a plan. Today, every child on the island learns to whistle at school. The students practice words in class, just as you might practice spelling. Thanks to them, the hills of La Gomera are still full of voices that sound like birds.`), qs: [
      { two: ['What is the most likely reason the author made this presentation?', 'to tell about an unusual way that people talk to each other', ['to teach listeners how to call a goat', 'to show that phones do not work well', 'to ask people to move to an island'], 'Which detail best supports your answer in part A?', 'It is a whole language, made of long and short sounds.', ['Roads were built on the island.', 'You want to ask your friend to come to dinner.', 'The wind carries your words away.']], why: 'The whole presentation is about a language made of whistles.', hint: 'What was most of the presentation about?' },
      ['Why did fewer people use the whistling language over time?', 'Roads and telephones made it easier to reach each other.', ['The valleys became too quiet.', 'The birds copied the whistles.', 'The farmers forgot where they lived.'], 'After the roads and telephones came, people did not need to whistle.', 'What two new things came to the island?'],
      ['How did the islanders keep the language from being lost?', 'They teach it to children at school.', ['They wrote it on signs along the roads.', 'They closed the telephone office.', 'They moved closer together.'], 'Every child on the island learns to whistle at school.', 'What was their plan?'],
      ['Which question can a listener answer after hearing the presentation?', 'How far can a whistle be heard on a calm day?', ['How many people live on the island?', 'Who was the first person to whistle?', 'What do the goats eat?'], 'The speaker says it can be heard two miles away.', 'Which answer did you hear?']] },
    { id: 'li1c', listen: true, title: 'The Ice Harvest', text: P(`
On a hot day, you can open the freezer and take out some ice. But what did people do before there were freezers? They cut their ice from frozen lakes!

In cold places, the work began in the middle of winter. First, workers cleared the snow off the lake. Next, they marked the ice in squares, like a giant checkerboard. Then they cut out the blocks with long saws. Horses helped to pull the heavy blocks to shore.

The ice was stored in a special building called an icehouse. The walls were thick, and there were few windows. Workers packed sawdust, which is made of tiny bits of wood, all around the blocks. The sawdust kept the warm air out. Packed this way, some of the ice would last all summer long!

In town, the iceman drove from house to house with a wagon. He carried in a block of ice and put it inside a wooden box in the kitchen. The box kept milk, meat, and butter cold. Children loved to follow the wagon in July. If they were lucky, the iceman gave them a chip of ice to suck on.

Later, people bought electric refrigerators, and the ice wagons went away. But some grandparents and great-grandparents still call the refrigerator "the icebox."`), qs: [
      ['What did workers do right <b>after</b> they cleared the snow off the lake?', 'They marked the ice in squares.', ['They packed the ice in sawdust.', 'They drove the wagon to town.', 'They pulled the blocks to shore.'], 'The steps were: clear the snow, mark the squares, then cut the blocks.', 'Think about the giant checkerboard.'],
      ['How did the sawdust help?', 'It kept warm air away from the ice.', ['It made the ice taste better.', 'It helped the saws cut faster.', 'It kept the horses from slipping.'], 'The speaker says that the sawdust kept the warm air out, so the ice did not melt.', 'What makes ice melt?'],
      { two: ['Which conclusion is supported by the presentation?', 'Ice was special to children in the summer.', ['Children did most of the work on the lake.', 'Ice was only used for drinks.', 'Every house had its own icehouse.'], 'Which detail best supports your answer in part A?', 'Children loved to follow the wagon in July.', ['Horses helped to pull the heavy blocks to shore.', 'The walls were thick, and there were few windows.', 'Later, people bought electric refrigerators.']], why: 'Following the wagon just for a chip of ice shows how much they enjoyed it.', hint: 'What did the children do when the wagon came?' },
      ['Why do some older people still call a refrigerator "the icebox"?', 'People once kept food cold in a box with a block of ice.', ['Refrigerators are made of ice.', 'The iceman sold refrigerators.', 'The box was kept on the lake.'], 'The wooden box with ice inside did the job that a refrigerator does now.', 'Where did the iceman put the block of ice?']] }
  );

  E.bank.vocab[0].push(
    ['Read the sentences.<br><i>The bridge is <b>fragile</b>. Only one person may cross at a time.</i><br>What does <b>fragile</b> most likely mean?', 'easily broken', ['very long', 'newly painted', 'hard to find'], 'If only one person may cross at a time, the bridge might break.'],
    ['Read the sentence.<br><i>The news spread through the school like wildfire.</i><br>What does the phrase <b>like wildfire</b> tell the reader?', 'The news traveled very fast.', ['The news was about a fire.', 'The news made people warm.', 'The news was not true.'], 'A wildfire moves quickly, and so did the news.'],
    ['Read the dictionary entry.<br><b>light</b> 1. not heavy 2. not dark in color 3. a lamp<br>Which sentence uses <b>meaning 1</b>?', 'The basket was light, so Ana carried it easily.', ['Please turn on the light.', 'He wore a light blue shirt.', 'The light by the bed is broken.'], 'If it was easy to carry, it was not heavy.'],
    ['A student wants to use a more exact word.<br><i>The kitten <b>went</b> under the sofa when it heard the thunder.</i><br>Which word is the best choice?', 'darted', ['moved', 'got', 'was'], '"Darted" shows that the kitten moved fast because it was scared.'],
    ['Read the sentences.<br><i>At first, Sam was <b>puzzled</b> by the map. After Dad explained it, Sam understood.</i><br>What does <b>puzzled</b> mean?', 'confused', ['excited', 'bored', 'proud'], 'Later he understood, so at first he did not.'],
    ['Which words could replace <b>said</b> to show that a person is speaking very <b>quietly</b>? Pick two choices.', ['whispered', 'murmured'], ['shouted', 'announced', 'cheered'], 'People whisper and murmur in soft voices.'],
    ['The suffix <b>-ful</b> means "full of." What does <b>joyful</b> mean?', 'full of joy', ['without joy', 'joy again', 'a small joy'], 'joy + -ful = full of joy.'],
    ['Read the sentence.<br><i>Grandpa has a green thumb, and his garden is the best on the street.</i><br>What does <b>has a green thumb</b> mean?', 'is good at growing plants', ['got paint on his hand', 'hurt his thumb', 'likes the color green'], 'It is a saying. The clue is that his garden is the best on the street.']
  );
  E.bank.grammar[0].push(
    ['Choose the two sentences that use verbs correctly.', ['The boys were late for the bus.', 'She has written two letters.'], ['We was going to the store.', 'He runned to the gate.', 'They has a new puppy.'], '"The boys were" and "she has written" are correct.'],
    ['Which sentence has a mistake in <b>verb tense</b>?', 'Last night, I finish my book and turned off the light.', ['Tomorrow, we will visit the farm.', 'Yesterday, the baby laughed at the dog.', 'Right now, Ivan is eating a pear.'], '"Last night" is in the past, so it should be "finished."'],
    ['Where should a comma go?<br><i>"Mina can you help me?" asked Joe.</i>', 'after Mina', ['after can', 'after help', 'after asked'], 'Use a comma after the name of the person you are talking to: "Mina, can you help me?"'],
    ['Which sentence has a mistake in <b>punctuation</b>?', 'Where did you put my shoes.', ['I found your shoes under the bed.', 'Look out for the puddle!', 'Do you want to come along?'], 'It is a question, so it needs a question mark.'],
    ['Of all the runners, Tess is the ____.', 'fastest', ['faster', 'most fast', 'fast'], 'To compare more than two, use -est.'],
    ['Which sentence is spelled correctly?', 'We were hoping to see a rainbow.', ['We were hopeing to see a rainbow.', 'We were hopping to sea a rainbow.', 'We where hoping to see a rainbow.'], 'Drop the e in "hope" before you add -ing.'],
    ['Which is the best way to join these sentences?<br><i>It started to snow. We put on our boots.</i>', 'It started to snow, so we put on our boots.', ['It started to snow, or we put on our boots.', 'It started to snow we put on our boots.', 'It started to snow, but we put on our boots.'], '"So" shows that one thing happened because of the other.'],
    ['Which book title is written correctly?', 'The Secret of the Old Barn', ['the Secret of the old Barn', 'The secret of the old barn', 'The Secret Of The Old barn'], 'Capitalize the first word and the important words in a title.']
  );
  E.bank.edit[0].push(
    ['A student is writing a report about <b>sea turtles</b>. The student is looking for information about <b>what turtles eat</b>. Which sentence has information the student can use?', 'Green sea turtles munch on seagrass.', ['Sea turtles lay eggs in the sand.', 'Some sea turtles live for more than 50 years.', 'A sea turtle can swim many miles.'], 'It is the only sentence about food.'],
    ['A student is writing a report about <b>baby owls</b>. Choose the two sentences that have information the student can use.', ['Young owls stay in the nest for several weeks.', 'The parents bring food to the hungry owlets.'], ['Owls can turn their heads very far.', 'Some owls live in the desert.', 'An owl\'s feathers help it fly quietly.'], 'Both sentences tell about young owls.'],
    ['A student is writing a report about the <b>history of bicycles</b>. Which source would most likely have the best information?', 'an article called "Two Hundred Years on Two Wheels"', ['a store page called "Bikes on Sale Now"', 'a story called "My Magic Bicycle"', 'a map called "Bike Paths in Our City"'], 'The title shows that the article covers bicycles over a long time.'],
    ['A student wrote this opinion.<br><i>Dogs make the best pets for families.</i><br>Which sentence best <b>supports</b> the opinion?', 'Dogs can learn to play with children and follow rules.', ['My neighbor has a brown dog.', 'Some people like cats more.', 'Dogs come in many sizes.'], 'It gives a reason why dogs are good for families.'],
    ['Read the draft.<br><i>Hummingbirds are amazing. They can fly backward. They can stay in one place in the air. ____</i><br>Which sentence is the best <b>conclusion</b>?', 'No other bird flies quite like a hummingbird.', ['Robins are red and brown.', 'They can fly backward.', 'Next, I will tell about their nests.'], 'It sums up the main point about how they fly.'],
    ['Read the draft.<br><i>First, fill the pot with soil. Then push the seed into the soil. ____, water it a little.</i><br>Which word belongs in the blank?', 'Finally', ['Instead', 'Because', 'Although'], '"Finally" shows the last step.'],
    ['A student wants to add <b>dialogue</b> to this story.<br><i>Marco found his lost kitten. He was very happy.</i><br>Which sentence is the best choice?', '"There you are!" cried Marco, hugging the kitten.', ['Marco was happy and glad.', 'The kitten was gray.', 'Marco had looked for the kitten.'], 'It lets the reader hear how happy Marco is.'],
    { two: ['Read the notes from two sources.<br><b>Source 1:</b> <i>Bats eat thousands of insects in one night.</i><br><b>Source 2:</b> <i>Some bats carry pollen from flower to flower.</i><br>Which idea do <b>both</b> sources support?', 'Bats are helpful.', ['Bats are scary.', 'Bats sleep all day.', 'Bats can hear well.'], 'Which source would help a farmer who has <b>too many bugs</b>?', 'Source 1', ['Source 2', 'Neither source']], why: 'Eating insects and carrying pollen are both helpful. Only Source 1 is about insects.', hint: 'What good thing do the bats do in each source?' }
  );
})(typeof window !== 'undefined' ? window : globalThis);
