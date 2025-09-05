/* ==========================================================
   WOULD YOU RATHER? — Kindergarten / Kids / Teens / Halloween
   by Maria Khachatryan
   ========================================================== */

/* ---------- Elements ---------- */
const $menu = document.getElementById('menu');
const $select = document.getElementById('select');
const $game = document.getElementById('game');

const $playBtn = document.getElementById('playBtn');
const $kgBtn = document.getElementById('kgBtn');
const $kidsBtn = document.getElementById('kidsBtn');
const $teensBtn = document.getElementById('teensBtn');
const $halloweenBtn = document.getElementById('halloweenBtn');

const $backToMenu1 = document.getElementById('backToMenu1');
const $backToMenu2 = document.getElementById('backToMenu2');

const $spinBtn = document.getElementById('spinBtn');
const $leftEmoji = document.getElementById('leftEmoji');
const $leftText  = document.getElementById('leftText');
const $rightEmoji= document.getElementById('rightEmoji');
const $rightText = document.getElementById('rightText');

const $categoryTag = document.getElementById('categoryTag');
const $counter = document.getElementById('counter');
const $modeTag = document.getElementById('modeTag');

/* ---------- Emoji backgrounds ---------- */
const BG_EMOJIS = [
  // foods
  "🍕","🍔","🍟","🌭","🍿","🍗","🥐","🥨","🥞","🍣","🍤","🍜","🍝","🥗","🍎","🍌",
  "🍓","🍉","🍇","🍍","🍑","🍰","🧁","🍪","🍫","🍩","🍦","🥤","🧃",
  // animals
  "🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮","🐷","🐸","🐵",
  "🐔","🐧","🐦","🐤","🦉","🦅","🦄","🐢","🐬","🐠","🦋","🐞",
  // home / school
  "🛏️","🛁","🚿","🍽️","🧹","🧺","🧼","🧽","🧴","🪥","🧸","🕯️","🪑","🖼️","📺",
  "📱","💻","🎧","📷","📚","✏️","🖊️","🧪","🧩",
  // halloween spices
  "🎃","👻","🧙","🧛","🧟","🦇","🕷️","🕸️","🍬","🌕"
];

function scatterEmojis(sectionEl){
  const bg = sectionEl.querySelector('.emoji-bg');
  if(!bg) return;
  bg.innerHTML = '';
  const count = Math.min(80, Math.floor(window.innerWidth/12));
  for(let i=0;i<count;i++){
    const s = document.createElement('span');
    s.textContent = BG_EMOJIS[(Math.random()*BG_EMOJIS.length)|0];
    const x = Math.random()*100, y = Math.random()*100, r = (Math.random()*360)|0;
    s.style.left = x+'%'; s.style.top = y+'%'; s.style.setProperty('--r', r+'deg');
    bg.appendChild(s);
  }
}
[$menu,$select,$game].forEach(scatterEmojis);
addEventListener('resize', () => [$menu,$select,$game].forEach(scatterEmojis));

/* ---------- Helpers ---------- */
const P = (category, lE, lT, rE, rT) => ({
  category,
  left: {emoji:lE, text:lT},
  right:{emoji:rE, text:rT}
});

/* ---------- DATA: Kindergarten (100, A1 — вручную) ---------- */
const KG = [
  P('animals','🐶','Have a dog','🐱','Have a cat'),
  P('animals','🐰','Have a rabbit','🐹','Have a hamster'),
  P('animals','🐢','Have a turtle','🐠','Have a fish'),
  P('animals','🐦','See a bird','🦋','See a butterfly'),
  P('animals','🐸','Touch a frog','🐞','Touch a ladybug'),
  P('animals','🦆','Feed a duck','🐥','Feed a chick'),
  P('animals','🐴','Ride a horse','🦒','See a giraffe'),
  P('food','🍎','Eat an apple','🍌','Eat a banana'),
  P('food','🍓','Eat strawberries','🍇','Eat grapes'),
  P('food','🍕','Eat pizza','🍔','Eat a burger'),
  P('food','🍟','Eat fries','🍿','Eat chips'),
  P('food','🍪','Eat cookies','🧁','Eat cupcakes'),
  P('food','🍦','Eat ice cream','🍰','Eat cake'),
  P('food','🥛','Drink milk','🧃','Drink juice'),
  P('food','💧','Drink water','🥤','Drink soda'),
  P('food','🌭','Eat a hot dog','🌮','Eat a taco'),
  P('food','🍉','Eat watermelon','🍍','Eat pineapple'),
  P('daily','🚿','Take a shower','🛁','Take a bath'),
  P('daily','🛏️','Go to bed early','🌙','Go to bed late'),
  P('daily','🧸','Play with toys','📚','Read a book'),
  P('daily','🧹','Help clean','🧺','Help with laundry'),
  P('daily','🧼','Wash hands','🪥','Brush teeth'),
  P('daily','🎧','Listen to music','🎤','Sing a song'),
  P('daily','🖍️','Draw with crayons','🖌️','Paint a picture'),
  P('daily','📺','Watch cartoons','📱','Play on a phone'),
  P('play','⚽','Play football','🏀','Play basketball'),
  P('play','🏃','Run fast','🤸','Jump high'),
  P('play','🚲','Ride a bike','🛴','Ride a scooter'),
  P('play','🎲','Play a board game','🧩','Build a puzzle'),
  P('school','✏️','Write with a pencil','🖊️','Write with a pen'),
  P('school','🚌','Go by school bus','🚶','Walk to school'),
  P('school','🧑‍🏫','Answer a question','✋','Raise your hand'),
  P('school','📖','Read in class','📝','Draw in class'),
  P('clothes','👟','Wear sneakers','🧢','Wear a cap'),
  P('clothes','🧥','Wear a jacket','🧣','Wear a scarf'),
  P('clothes','🥾','Wear boots','🩴','Wear flip‑flops'),
  P('colors','🔴','Red balloon','🔵','Blue balloon'),
  P('colors','🟢','Green shirt','🟡','Yellow shirt'),
  P('colors','🟣','Purple hat','⚪','White hat'),
  P('transport','🚗','Ride in a car','🚌','Ride in a bus'),
  P('transport','🚲','Ride a bike','🚂','Ride a train'),
  P('transport','✈️','See an airplane','⛵','See a boat'),
  P('places','🏠','Stay at home','🌳','Go to the park'),
  P('places','🏖️','Go to the beach','⛰️','Go to the mountains'),
  P('places','🏫','Go to school','🛝','Go to a playground'),
  P('animals','🐼','See a panda','🐨','See a koala'),
  P('animals','🐧','See penguins','🦭','See seals'),
  P('food','🥪','Eat a sandwich','🌯','Eat a burrito'),
  P('food','🥞','Eat pancakes','🧇','Eat waffles'),
  P('food','🥕','Eat carrots','🥒','Eat cucumbers'),
  P('food','🌽','Eat corn','🥔','Eat potatoes'),
  P('daily','🛍️','Buy clothes','🎁','Buy a toy'),
  P('daily','📷','Take photos','🎥','Take videos'),
  P('daily','👪','Cook with family','👯','Cook with friends'),
  P('play','🎡','Go to a funfair','🎠','Ride a carousel'),
  P('play','🎈','Play with a balloon','🪁','Play with a kite'),
  P('play','🧗','Climb a small wall','🏊','Swim in a pool'),
  P('feelings','😊','Be happy','😂','Laugh a lot'),
  P('feelings','😴','Take a nap','😊','Keep playing'),
  P('seasons','❄️','Play in snow','🌧️','Play in rain'),
  P('seasons','☀️','Sunny day','🌬️','Windy day'),
  P('jobs','👩‍🍳','Be a cook','👨‍🚒','Be a firefighter'),
  P('jobs','👩‍⚕️','Be a doctor','👩‍🏫','Be a teacher'),
  P('pets','🐕','Walk a dog','🐈','Pet a cat'),
  P('pets','🐟','Feed a fish','🐢','Clean a turtle home'),
  P('fantasy','🦄','See a unicorn','🐉','See a dragon'),
  P('fantasy','🧚','Meet a fairy','🧸','Meet a giant teddy'),
  P('treats','🍫','Get chocolate','🍬','Get candy'),
  P('treats','🍭','Get a lollipop','🍪','Get a cookie'),
  P('breakfast','🥣','Eat cereal','🍞','Eat bread'),
  P('breakfast','🥛','Drink milk','🍊','Drink juice'),
  P('hobbies','🎨','Color a picture','🎵','Play with music'),
  P('hobbies','🧩','Make a puzzle','🧱','Build with blocks'),
  P('family','👩‍👧','Help mom','👨‍👦','Help dad'),
  P('family','👶','Play with a baby','🐶','Play with a puppy'),
  P('nature','🌸','Pick a flower','🍁','Pick a leaf'),
  P('nature','🌈','See a rainbow','🌟','See many stars'),
  P('transport','🚒','See a fire truck','🚓','See a police car'),
  P('transport','🚀','See a rocket','✈️','See a plane'),
  P('clothes','🎩','Wear a hat','🕶️','Wear sunglasses'),
  P('clothes','👗','Wear a dress','👕','Wear a T‑shirt'),
  P('animals','🐭','See a mouse','🐿️','See a chipmunk'),
  P('animals','🦌','See a deer','🦊','See a fox'),
  P('daily','🧊','Cold drink','☕','Hot drink'),
  P('daily','📞','Call grandma','✉️','Send a message'),
  P('daily','📦','Open a present','🎈','Blow a balloon'),
  P('games','🎯','Throw darts (safe toy)','🎳','Roll a bowling ball (toy)'),
  P('games','♟️','Play chess','🧩','Play matching cards'),
  P('school','📔','Do homework','🖍️','Do coloring'),
  P('school','🧪','See a science show','🎭','See a school play'),
  P('travel','🗺️','Visit a new place','🏘️','Visit your hometown'),
  P('travel','📸','Take many photos','👀','Just look around'),
  P('seasons','🌼','Spring picnic','🍂','Autumn picnic'),
  P('feelings','😇','Be kind','🤝','Share toys'),
  P('nature','🦋','Catch a butterfly (and free it)','🐚','Find a shell'),
  P('treats','🍨','Eat a sundae','🍧','Eat a snow cone'),
  P('play','🎮','Play video games','🎲','Play board games'),
  P('music','🎹','Play piano keys','🥁','Play a drum'),
  P('sport','🏸','Play badminton','🥏','Play frisbee')
]; // 100 шт.

/* ---------- DATA: Kids base (из прошлой версии ~85) ---------- */
const RAW_KIDS_BASE = `
food|🍟 Eat French fries|🍿 Eat chips
food|🍕 Eat pizza|🍔 Eat burgers
food|🍫 Eat chocolate|🍬 Eat candy
food|🍎 Eat apples|🍌 Eat bananas
food|🍦 Eat ice cream|🍰 Eat cake
food|🥤 Drink soda|🍵 Drink tea
food|☕ Drink coffee|🥛 Drink milk
food|🌭 Eat hot dogs|🍣 Eat sushi
food|🥗 Eat salad|🍝 Eat pasta
food|🍉 Eat watermelon|🍓 Eat strawberries
food|🍊 Drink orange juice|🍎 Drink apple juice
food|🥪 Eat sandwiches|🌮 Eat tacos
food|🥟 Eat dumplings|🍜 Eat noodles
food|🧀 Eat cheese|🥚 Eat eggs
food|🍇 Eat grapes|🍍 Eat pineapple
food|🍪 Eat cookies|🧁 Eat cupcakes
food|🥤 Drink milkshake|🍹 Drink smoothie
food|🥬 Eat broccoli|🌽 Eat corn
food|🍯 Eat honey|🍞 Eat bread
food|🍠 Eat sweet potatoes|🥔 Eat boiled potatoes
animals|🐶 Have a dog|🐱 Have a cat
animals|🐰 Have a rabbit|🐹 Have a hamster
animals|🐢 Have a turtle|🐠 Have a fish
animals|🦁 See a lion|🐘 See an elephant
animals|🦒 See a giraffe|🦓 See a zebra
animals|🐒 Play with a monkey|🦜 Play with a parrot
animals|🐍 Hold a snake|🕷️ Hold a spider
animals|🐧 See penguins|🦭 See seals
animals|🐼 See a panda|🐨 See a koala
animals|🐸 Touch a frog|🐢 Touch a turtle
animals|🦢 Feed a swan|🦆 Feed a duck
animals|🦉 See an owl at night|🦅 See an eagle in the sky
animals|🐑 See sheep|🐄 See cows
school|📚 Read a book|🎬 Watch a movie
school|✏️ Write with a pencil|🖊️ Write with a pen
school|🏫 Study at school|🏠 Study at home
school|📖 Learn English|🧮 Learn math
school|🖼️ Draw a picture|🎤 Sing a song
school|🎹 Play the piano|🎸 Play the guitar
school|📱 Use a phone|💻 Use a computer
school|🎧 Listen to music|🎮 Play a game
school|📊 Do a project|📝 Do a test
school|🚌 Go by school bus|🚲 Go by bike
school|📔 Do homework|🛏️ Take a nap
school|🧪 Do a science experiment|🎭 Do a school play
school|📜 Learn history|🗺️ Learn geography
school|🎤 Give a presentation|🎥 Make a video
school|📝 Write a poem|✍️ Write a story
daily|🚿 Take a shower|🛁 Take a bath
daily|📺 Watch TV|📱 Scroll on the phone
daily|🛒 Go shopping|🍽️ Go to a restaurant
daily|📞 Make a phone call|✉️ Write a message
daily|🏠 Stay at home|🌳 Go to the park
daily|🚶 Go for a walk|🚲 Go for a bike ride
daily|🛏️ Go to bed early|🌙 Go to bed late
daily|📷 Take photos|🎥 Take videos
daily|🛍️ Buy clothes|🎮 Buy games
daily|🧹 Clean your room|🧺 Do the laundry
daily|🍳 Cook dinner|🍔 Buy fast food
daily|🎧 Listen to music|🎤 Sing songs
daily|🛌 Stay in bed all day|🏞️ Go on a trip
daily|🏃 Go running|🧘 Do yoga
daily|🎂 Birthday at home|🎉 Birthday in a restaurant
daily|📖 Read before bed|🎬 Watch a movie before bed
daily|👪 Cook for your family|👯 Cook for your friends
travel|✈️ Fly by plane|🚆 Travel by train
travel|🏖️ Go to the beach|⛰️ Go to the mountains
travel|🏨 Stay in a hotel|🏠 Stay in an Airbnb
travel|🗺️ Visit a new city|🏘️ Visit your hometown
travel|🚢 Take a boat tour|🚴 Take a bike tour
travel|🏕️ Sleep in a tent|🏨 Sleep in a hotel
travel|📸 Take many photos|👀 Just enjoy the view
fun|🎮 Play video games|🎲 Play board games
fun|🎶 Go to a concert|🎬 Go to the cinema
fun|🎨 Paint a picture|🧩 Build a puzzle
fun|🎡 Go to a funfair|🛍️ Go to a mall
fun|🥳 Have a big party|👫 Have a small party
fun|🕹️ Play alone|👥 Play with friends
fun|🎯 Learn a new hobby|📺 Watch your favorite show
fantasy|🦸 Be a superhero|🧙 Be a wizard
fantasy|🧚 Visit a fairy world|🚀 Visit the moon
fantasy|🐉 Have a pet dragon|🦄 Have a pet unicorn
fantasy|🕵️ Be an investigator|🧑‍🍳 Be a famous chef
fantasy|🧭 Travel in time|🌍 Travel to any country
fantasy|🪄 Make one wish|💰 Get $100 for free
health|🥦 Eat healthy for a week|🍔 Eat only fast food for a week
health|🚰 Drink only water|🥤 Drink only juice
health|🧘 Do yoga every day|🏃 Run every day
health|😴 Sleep 10 hours|⏰ Wake up very early
social|👯 Share your snack|🙅 Keep your snack
social|🗣️ Talk to a new person|🙂 Talk to your best friend
social|🤳 Post on social media|🔒 Keep your life private
social|🧑‍🏫 Help a classmate|🧑‍🍳 Help at home
money|💸 Save your money|🛍️ Spend your money
money|🎁 Get one big present|🎁🎁 Get two small presents
school|🧑‍🏫 Sit in the first row|🪑 Sit in the last row
travel|🚗 Go on a road trip|🚇 Explore by subway
fun|🎤 Karaoke night|🎲 Game night
daily|🧊 Take a cold shower|🔥 Take a hot bath
`;

/* ---------- DATA: Halloween (50, A1–B1 — вручную) ---------- */
const HALLOWEEN = [
  P('halloween','🎃','Carve a pumpkin','👻','Wear a ghost costume'),
  P('halloween','🍬','Eat candy','🍫','Eat chocolate'),
  P('halloween','🧙','Be a witch','🧛','Be a vampire'),
  P('halloween','🧟','Be a zombie','🦹','Be a superhero'),
  P('halloween','🕸️','Decorate with webs','🕯️','Light candles (with adults)'),
  P('halloween','🦇','See bats','🕷️','See spiders'),
  P('halloween','🏚️','Visit a haunted house','🎬','Watch a spooky movie'),
  P('halloween','🎭','Make a costume','🛒','Buy a costume'),
  P('halloween','🎨','Paint a pumpkin','🔪','Carve a pumpkin face'),
  P('halloween','👟','Go trick‑or‑treating','🏠','Give candy at home'),
  P('halloween','👻','Say “Boo!”','😂','Tell a funny joke'),
  P('halloween','🧹','Fly on a broom (pretend)','🧪','Mix “magic” (safe)'),
  P('halloween','🌕','Walk under the full moon','🌧️','Walk in the rain'),
  P('halloween','💀','Wear a skull mask','🦴','Wear a skeleton suit'),
  P('halloween','🧁','Eat cupcakes','🍭','Eat lollipops'),
  P('halloween','🎵','Play spooky music','🎧','Listen to stories'),
  P('halloween','📸','Take costume photos','🎥','Film a short video'),
  P('halloween','🎁','Give small gifts','🍪','Bake cookies'),
  P('halloween','🧛','Drink red juice','🥤','Drink pumpkin shake'),
  P('halloween','🌽','Visit a corn maze','🕯️','Tell a campfire story'),
  P('halloween','🧟','Zombie walk','🕺','Monster dance'),
  P('halloween','🎭','Mask party','🎉','Small home party'),
  P('halloween','🧙','Make a magic wand','🎩','Wear a magician hat'),
  P('halloween','🦇','Hang bat decorations','🎃','Hang pumpkin lights'),
  P('halloween','🧛','Cape costume','🧙','Hat and broom costume'),
  P('halloween','🧟','Face paint','🧑‍🎨','Glitter makeup'),
  P('halloween','🍫','Swap candy with friends','🍬','Keep all candy'),
  P('halloween','👀','Scary decor','😄','Cute decor'),
  P('halloween','📚','Read a mystery story','🎮','Play a spooky game'),
  P('halloween','🍿','Movie night','🎲','Board‑game night'),
  P('halloween','🧪','Green “potion” lemonade','🍹','Orange “potion” juice'),
  P('halloween','🧙','Visit a costume shop','🏠','DIY costume at home'),
  P('halloween','🏆','Best costume contest','🎤','Best spooky song'),
  P('halloween','🧛','Fangs accessory','🧙','Witch hat accessory'),
  P('halloween','👻','Ghost emoji stickers','🎃','Pumpkin emoji stickers'),
  P('halloween','🧟','Move like a zombie','🦇','Move like a bat'),
  P('halloween','🍎','Apple bobbing game','🎯','Ring toss game'),
  P('halloween','🕸️','Spider ring toss','🎲','Mystery box (safe)'),
  P('halloween','🧹','Witch broom race','🏃','Pumpkin relay race'),
  P('halloween','🎤','Tell a 1‑min story','🎭','Act a 1‑min scene'),
  P('halloween','📷','Photo booth','🖍️','Coloring station'),
  P('halloween','🕯️','Lantern walk (with adults)','🔦','Flashlight walk'),
  P('halloween','🧙','Teach “magic words”','🧛','Teach “monster sounds”'),
  P('halloween','🎃','Pumpkin pie','🍫','Chocolate cake'),
  P('halloween','🦄','Cute unicorn costume','🐲','Cute dragon costume'),
  P('halloween','🧟','Zombie tag','👻','Ghost tag'),
  P('halloween','🧛','Count “1‑2‑3” like Dracula','🧙','Say “Abracadabra!”'),
  P('halloween','🎁','Share candy','🔒','Keep candy'),
  P('halloween','🧙','Magic show (safe tricks)','🎵','Dance party'),
  P('halloween','🌟','Glow sticks','🎈','Orange balloons')
]; // 50 шт.

/* ---------- Banks to top up Kids to 150 and build Teens 150 ---------- */
const KIDS_EXTRA_BANK = [
  P('daily','🧑‍🍳','Cook pasta','🥪','Make a sandwich'),
  P('daily','🧊','Cold water','🔥','Hot tea'),
  P('fun','🎮','Play on console','📱','Play on phone'),
  P('travel','🚗','Short road trip','🚲','City bike ride'),
  P('animals','🦜','Hear a parrot','🐒','See a monkey'),
  P('fantasy','🧞','Get one wish','🧙','Learn a simple spell'),
  P('health','🥗','Eat salad','🍝','Eat pasta'),
  P('money','💰','Save for a toy','🎁','Get a surprise'),
  P('school','🧮','Do math game','📖','Do reading game'),
  P('daily','🧑‍🤝‍🧑','Help a friend','👪','Help family'),
  P('fun','🎯','Try archery (toy)','🥏','Play frisbee'),
  P('travel','🖼️','Visit a museum','🧪','Visit a science center'),
  P('animals','🐬','See dolphins','🐢','See turtles'),
  P('food','🌯','Eat a burrito','🍝','Eat lasagna'),
  P('food','🥨','Eat a pretzel','🧀','Eat cheese sticks'),
  P('food','🍗','Eat chicken','🥩','Eat beef'),
  P('food','🍜','Eat ramen','🥟','Eat dumplings')
];

const TEENS_BANKS = {
  food: [
    P('food','🍔','Try a new burger place','🍣','Try a new sushi place'),
    P('food','🥤','Give up soda for a month','🍭','Give up candy for a month'),
    P('food','🥗','Eat vegan for a week','🥛','Go dairy‑free for a week'),
    P('food','🌶️','Eat something very spicy','🍋','Eat something very sour'),
    P('food','🍳','Cook dinner for your family','🍱','Order takeout for everyone')
  ],
  school: [
    P('school','📵','No phone at school for a week','🕘','30 extra minutes of homework'),
    P('school','🧪','Join a science club','🎭','Join a drama club'),
    P('school','🧑‍🏫','Present in front of class','🎥','Make and show a video'),
    P('school','📝','Do a group project','👤','Do a solo project'),
    P('school','⏳','Finish an essay today','📚','Read a short book today')
  ],
  daily: [
    P('daily','⏰','Wake up at 5 a.m. for a week','🌙','Go to bed at midnight for a week'),
    P('daily','🚶','Walk 10k steps every day','🚴','Bike 5 km every day'),
    P('daily','📵','One day without internet','🎧','One day without music'),
    P('daily','🧑‍🍳','Learn one new recipe','🧑‍💻','Learn one new app/skill'),
    P('daily','🧹','Clean your whole room','🧺','Do all the laundry')
  ],
  tech: [
    P('tech','📱','Have the newest phone','💻','Have a fast laptop'),
    P('tech','🎧','Use noise‑canceling headphones','🕹️','Use a pro game controller'),
    P('tech','🤖','Chat with an AI tutor','🧑‍🏫','Study with a friend')
  ],
  social: [
    P('social','👫','Make a new friend this week','👨‍👩‍👧','Spend more time with family'),
    P('social','🤳','Post a daily story for a week','🔒','Go private for a week'),
    P('social','💬','Send a voice message','⌨️','Send a long text'),
    P('social','🙂','Give 3 compliments','🙏','Say thank you to 5 people')
  ],
  fun: [
    P('fun','🎮','Play games for 2 hours','🎬','Watch movies for 2 hours'),
    P('fun','🎤','Go to karaoke with friends','🎳','Go bowling with friends'),
    P('fun','🎢','Visit an amusement park','🎡','Visit a city fair'),
    P('fun','📸','Make a travel vlog','📷','Make a photo album')
  ],
  travel: [
    P('travel','✈️','Travel abroad for a week','🚆','Travel in your country for a week'),
    P('travel','🏖️','Beach vacation','⛰️','Mountain trip'),
    P('travel','🏙️','Big city weekend','🏡','Quiet countryside weekend'),
    P('travel','🛏️','Sleep in a hostel','🏨','Sleep in a hotel')
  ],
  sports: [
    P('sports','⚽','Play in a school team','🏋️','Work out in a gym'),
    P('sports','🏀','Watch a big game live','📺','Watch it at home with friends'),
    P('sports','🏊','Learn to swim better','🚴','Improve bike skills')
  ],
  creative: [
    P('creative','🎨','Learn digital drawing','🎬','Learn video editing'),
    P('creative','🎸','Learn a new instrument','📝','Start a blog'),
    P('creative','📖','Write a short story','📸','Start a photo challenge')
  ],
  money: [
    P('money','💸','Save for 3 months','🛍️','Buy something now'),
    P('money','🎁','One big birthday gift','🎁🎁','Several small gifts')
  ],
  habits: [
    P('habits','☀️','Cold morning shower','🧘','10‑min meditation'),
    P('habits','📚','Read 15 pages daily','📝','Journal for 10 minutes'),
    P('habits','🚰','Drink 2 liters of water','🚶','Walk 30 minutes')
  ],
  future: [
    P('future','🎓','Study abroad one day','🏢','Start your own business'),
    P('future','🧑‍💼','Work in tech','🎨','Work in design'),
    P('future','🧪','Be a scientist','🧑‍⚖️','Be a lawyer')
  ],
  music: [
    P('music','🎧','Listen to one album fully','🎵','Make your own playlist'),
    P('music','🎸','Learn a song on guitar','🎹','Learn a song on piano'),
    P('music','🎤','Go to a live concert','📱','Watch a live stream')
  ],
  style: [
    P('style','👟','Wear sneakers every day','👗','Wear your best outfit all week'),
    P('style','💇','Try a new haircut','🧢','Try a new style with hats')
  ],
  online: [
    P('online','🧵','Post a helpful thread','🎥','Post a short video'),
    P('online','💬','Comment something kind','👍','Like 100 posts')
  ],
  responsibility: [
    P('responsibility','🐶','Walk a neighbor’s dog','🧑‍🍳','Cook for your family'),
    P('responsibility','👶','Babysit a child','📚','Tutor a younger student'),
    P('responsibility','🧹','Help clean the house','🧺','Do the laundry weekly')
  ],
  values: [
    P('values','🌍','Join a clean‑up event','🌱','Plant a tree'),
    P('values','🤝','Volunteer 2 hours','💝','Donate something you own'),
    P('values','🗣️','Speak up for someone','👂','Listen and support someone')
  ],
  relationships: [
    P('relationships','📞','Call your best friend','✉️','Write a long message'),
    P('relationships','🙂','Say sorry first','🙏','Forgive first')
  ],
  choices: [
    P('choices','🕒','Always be early','😅','Always be a bit late'),
    P('choices','🍀','Take a small risk','🛟','Play it safe')
  ],
  time: [
    P('time','🕹️','1 extra hour of gaming','😴','1 extra hour of sleep'),
    P('time','📚','Extra study hour','🚶','Extra walk outside')
  ],
  weekend: [
    P('weekend','🎮','Game tournament','🎬','Movie marathon'),
    P('weekend','🍕','Pizza night with friends','🍔','Burger night with friends')
  ]
};

/* ---------- Utilities to parse RAW (kids base) ---------- */
function parseRaw(raw){
  if(!raw.trim()) return [];
  return raw.trim().split('\n').map(line=>{
    const [category,leftRaw,rightRaw] = line.split('|').map(s=>s.trim());
    const [lE,...lW] = leftRaw.split(' ');
    const [rE,...rW] = rightRaw.split(' ');
    return P(category, lE, lW.join(' ').trim(), rE, rW.join(' ').trim());
  });
}

/* ---------- Build datasets ---------- */
function topUpTo(target, baseArray, pool){
  const out = baseArray.slice();
  const all = Array.isArray(pool)? pool.slice() : Object.values(pool).flat();
  let i = 0;
  while(out.length < target && all.length){
    out.push(all[i % all.length]);
    i++;
  }
  return out.slice(0, target);
}

function buildTeens150(){
  // round‑robin across categories for variety
  const cats = Object.keys(TEENS_BANKS);
  const perCat = Math.ceil(150 / cats.length);
  let out = [];
  for(const c of cats){
    out = out.concat(topUpTo(perCat, [], TEENS_BANKS[c]));
  }
  // trim & shuffle light
  return out.slice(0,150);
}

function buildKids150(){
  const base = parseRaw(RAW_KIDS_BASE);
  if(base.length >= 150) return base.slice(0,150);
  return topUpTo(150, base, KIDS_EXTRA_BANK);
}

/* ---------- All mode data ---------- */
const dataSets = {
  kindergarten: KG,                    // 100
  kids: buildKids150(),                // 150
  teens: buildTeens150(),              // 150
  halloween: HALLOWEEN                 // 50
};

/* ---------- State ---------- */
let mode = 'kindergarten';
let questions = dataSets[mode];
let lastCategory = null;
let lastIndex = -1;
let unused = new Set(questions.map((_,i)=>i));

/* ---------- Common helpers ---------- */
function randPick(arr){ return arr[(Math.random()*arr.length)|0]; }
function resetDeck(){
  questions = dataSets[mode];
  lastCategory = null;
  lastIndex = -1;
  unused = new Set(questions.map((_,i)=>i));
  $modeTag.textContent = mode.toUpperCase();
  $counter.textContent = `0/${questions.length}`;
}
function nextIndex(){
  // Prefer items not from the previous category
  let candidates = Array.from(unused).filter(i => questions[i].category !== lastCategory);
  if(candidates.length === 0){
    if(unused.size === 0){
      unused = new Set(questions.map((_,i)=>i));
      if(lastIndex >= 0) unused.delete(lastIndex);
    }
    candidates = Array.from(unused).filter(i => i !== lastIndex && questions[i].category !== lastCategory);
    if(candidates.length === 0){
      candidates = Array.from(unused).filter(i => i !== lastIndex);
    }
  }
  const pick = randPick(candidates);
  unused.delete(pick);
  return pick;
}
function renderCard(idx){
  const q = questions[idx];
  $leftEmoji.textContent = q.left.emoji;
  $leftText.textContent  = q.left.text;
  $rightEmoji.textContent= q.right.emoji;
  $rightText.textContent = q.right.text;
  $categoryTag.textContent = q.category;
  $counter.textContent = `${questions.length - unused.size}/${questions.length}`;
  lastCategory = q.category;
  lastIndex = idx;
}

/* ---------- Navigation ---------- */
function show(id){
  [$menu,$select,$game].forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

$playBtn.addEventListener('click', ()=> show('select'));
$backToMenu1.addEventListener('click', ()=> show('menu'));
$backToMenu2.addEventListener('click', ()=> show('menu'));

$kgBtn.addEventListener('click', ()=>{
  mode = 'kindergarten'; resetDeck(); show('game'); renderCard(nextIndex());
});
$kidsBtn.addEventListener('click', ()=>{
  mode = 'kids'; resetDeck(); show('game'); renderCard(nextIndex());
});
$teensBtn.addEventListener('click', ()=>{
  mode = 'teens'; resetDeck(); show('game'); renderCard(nextIndex());
});
$halloweenBtn.addEventListener('click', ()=>{
  mode = 'halloween'; resetDeck(); show('game'); renderCard(nextIndex());
});

/* ---------- Spin ---------- */
let spinning = false;
$spinBtn.addEventListener('click', () => {
  if(spinning) return;
  spinning = true;
  $spinBtn.disabled = true;

  const spinTime = 600;
  const start = performance.now();
  const tick = (t)=>{
    const p = (t - start)/spinTime;
    const phase = Math.min(1, p);
    const scale = 1 + 0.05*Math.sin(phase*6.283*2);
    document.querySelectorAll('.option .emoji').forEach(el=>{
      el.style.transform = `scale(${scale})`;
    });
    if(phase<1) requestAnimationFrame(tick);
    else {
      if(unused.size === 0){
        unused = new Set(questions.map((_,i)=>i));
        if(lastIndex >= 0) unused.delete(lastIndex);
      }
      const idx = nextIndex();
      renderCard(idx);
      document.querySelectorAll('.option .emoji').forEach(el=>{ el.style.transform=''; });
      spinning = false;
      $spinBtn.disabled = false;
    }
  };
  requestAnimationFrame(tick);
});

/* ---------- Keyboard shortcut ---------- */
addEventListener('keydown', (e)=>{
  if($game.classList.contains('active') && (e.code === 'Space' || e.key === ' ')){
    e.preventDefault();
    $spinBtn.click();
  }
});

/* ---------- Init ---------- */
resetDeck();