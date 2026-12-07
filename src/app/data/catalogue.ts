import { Product } from '../models';

/**
 * Catalogue PelucheLand (version anglaise) : les 191 peluches avec leurs informations d'affichage
 * (photo, catégorie, emoji, couleur, taille).
 *
 * Le backend ne stocke que nom / description / prix / stock / image. Le front
 * complète chaque produit reçu de l'API avec ces informations, en le retrouvant
 * par son NOM (voir core/api-mapping.ts). Ce fichier sert aussi à :
 *  - remplir la base du vrai backend (bouton « Import catalogue » de l'admin) ;
 *  - remplir la base simulée du mode démo (mock/mock-db.ts).
 */
/** Photo locale : public/images/peluches/<nom>.jpg */
function local(name: string): string {
  return `images/peluches/${name}.jpg`;
}

/** Photos libres de droits — Unsplash (https://unsplash.com/license). */
function img(id: string): string {
  return `https://images.unsplash.com/photo-${id}?w=800&h=600&fit=crop&auto=format&q=75`;
}

export const CATALOGUE: readonly Product[] = [
  { id: 1, image: img('1562040506-a9b32cb51b94'), name: 'Caramel Cuddle Bear', emoji: '🧸', category: 'Bears', price: 2500, stock: 15, color: '#f6d1a8', size: '30 cm',
    description: 'The great classic: a super-soft teddy bear with caramel fur, perfect for bedtime cuddles.' },
  { id: 2, image: img('1652636347412-46f47856f540'), name: 'Marshmallow Bunny', emoji: '🐰', category: 'Bunnies', price: 1900, stock: 20, color: '#ffd6e7', size: '25 cm',
    description: 'A bunny with long fluffy ears, as soft as a marshmallow.' },
  { id: 3, image: img('1564470939458-1289338e2d85'), name: 'Rainbow Unicorn', emoji: '🦄', category: 'Fantasy', price: 3200, stock: 8, color: '#e3d7ff', size: '35 cm',
    description: 'A multicoloured mane and a sparkling golden horn: the ultimate magical plushie.' },
  { id: 4, image: img('1550388341-21d97fac0218'), name: 'Bamboo Panda', emoji: '🐼', category: 'Bears', price: 2800, stock: 12, color: '#e5f0e5', size: '30 cm',
    description: 'A peaceful panda who loves naps. Comes with its own little bamboo leaf.' },
  { id: 5, image: img('1778552926977-03f33a19ad4c'), name: 'Mischievous Fox', emoji: '🦊', category: 'Forest', price: 2200, stock: 10, color: '#ffd9c2', size: '28 cm',
    description: 'A red fox with a bushy tail, the ideal companion for forest adventures.' },
  { id: 6, image: img('1751110750385-03a586815aec'), name: 'Fluffy Puppy', emoji: '🐶', category: 'Pets', price: 2100, stock: 18, color: '#f5e6d3', size: '26 cm',
    description: 'Floppy ears and a tender gaze: best friend to kids and grown-ups alike.' },
  { id: 7, image: img('1625773987755-9929a8d19d10'), name: 'Whiskers Kitten', emoji: '🐱', category: 'Pets', price: 2000, stock: 16, color: '#fff0c9', size: '24 cm',
    description: 'A purring kitten (silently) with lovely embroidered whiskers.' },
  { id: 8, image: img('1779433755935-991480f06b98'), name: 'Ice Cube Penguin', emoji: '🐧', category: 'Arctic', price: 1700, stock: 14, color: '#d6ecff', size: '22 cm',
    description: 'A chubby little penguin that keeps its cool… and plenty of softness.' },
  { id: 9, image: img('1769072385063-f9662633291e'), name: 'Prickly Hedgehog', emoji: '🦔', category: 'Forest', price: 2600, stock: 6, color: '#efe4d6', size: '22 cm',
    description: 'Its spines are made of soft velvet: the only hedgehog you can hug really tight.' },
  { id: 10, image: img('1770394944299-586179c6c25c'), name: 'Golden Mane Lion', emoji: '🦁', category: 'Savanna', price: 3000, stock: 9, color: '#ffe3a3', size: '32 cm',
    description: 'The king of the savanna, extra-fluffy edition, with a curly mane.' },
  { id: 11, image: img('1736125837202-61555093b5a7'), name: 'Giggly Frog', emoji: '🐸', category: 'Forest', price: 1500, stock: 22, color: '#d4f5d0', size: '20 cm',
    description: 'A smiling frog with big feet, ideal for toddlers.' },
  { id: 12, image: img('1751510984916-5b6a12f5eb18'), name: 'Cosy Dragon', emoji: '🐉', category: 'Fantasy', price: 3900, stock: 5, color: '#cdf3ea', size: '40 cm',
    description: 'A dragon with little velvet wings. It only breathes kisses.' },
  { id: 13, image: img('1575205346335-04dd07f0cc25'), name: 'Snow Polar Bear', emoji: '🐻‍❄️', category: 'Arctic', price: 3400, stock: 7, color: '#eef6ff', size: '35 cm',
    description: 'White as snow and warm as a blanket: the cuddliest polar bear.' },
  { id: 14, image: img('1763666964780-b91facdfb8d5'), name: 'Pistachio Elephant', emoji: '🐘', category: 'Savanna', price: 2700, stock: 11, color: '#dfe9e0', size: '29 cm',
    description: 'Big ears and a little trunk: an elephant that never forgets a cuddle.' },

  // ---------- Univers jeux vidéo ----------
  // Photos : déposez vos fichiers dans public/images/peluches/ (voir le LISEZMOI.txt de ce dossier).
  // Tant qu'une photo est absente, l'emoji est affiché à la place.
  { id: 15, image: local('paimon'), name: 'Paimon Plush', emoji: '✨', category: 'Genshin Impact', price: 3500, stock: 10, color: '#e6efff', size: '25 cm',
    description: 'The Traveler’s loyal travel companion, with her starry crown and midnight-blue cape. Very chatty… but very soft.' },
  { id: 16, image: local('klee'), name: 'Klee Plush', emoji: '💣', category: 'Genshin Impact', price: 2200, stock: 8, color: '#ffdcd4', size: '15 cm (keychain)',
    description: 'Mondstadt’s little Spark Knight, with her red hat and Dodoco backpack. Guaranteed explosion-free!' },
  { id: 17, image: local('hu-tao'), name: 'Hu Tao Plush', emoji: '👻', category: 'Genshin Impact', price: 2200, stock: 6, color: '#f5d5d5', size: '15 cm (keychain)',
    description: 'The 77th Director of the Wangsheng Funeral Parlor, with her plum-blossom hat and little Boo Tao ghost included.' },
  { id: 18, image: local('zhongli'), name: 'Zhongli Plush', emoji: '🪨', category: 'Genshin Impact', price: 2400, stock: 5, color: '#f1e3c8', size: '14 cm (keychain)',
    description: 'Liyue’s elegant consultant, in a brown and gold coat. As solid as a contract… and as fluffy as a pillow.' },
  { id: 19, image: local('paimon-fortune'), name: 'Paimon God of Fortune Plush', emoji: '🧧', category: 'Genshin Impact', price: 3900, stock: 7, color: '#ffe0d6', size: '28 cm',
    description: 'Lunar New Year special edition: Paimon dressed in red and gold as a little god of fortune. Good luck guaranteed!' },
  { id: 20, image: local('doomfist'), imageFit: 'contain', name: 'Doomfist Figure (Funko Pop)', emoji: '👊', category: 'Overwatch', price: 2500, stock: 6, color: '#ffffff', size: '9.5 cm',
    description: 'Akande Ogundimu, Overwatch’s Doomfist, as official Funko Pop! figure #351, with his huge gauntlet. Delivered in its collector’s box.' },
  { id: 21, image: local('kaya'), name: 'Kaya Plush', emoji: '☀️', category: 'Webtoon', price: 3700, stock: 6, color: '#ffeccc', size: '28 cm',
    description: 'Kaya, the castle’s mysterious maid in MURO’s webtoon “The Spark in Your Eyes”. Behind her sweet smile hides the Witch of the Sun… (Picture: official webtoon artwork.)' },

  // ---------- Genshin Impact : collection officielle (photos hoyostar.com) ----------
  g(22, 'venti', 'Sitting Venti Plush', '🌪️', 4600, 8, '#dff5ef', '20 cm', '“Banquet of the Gods” series: Mondstadt’s Anemo Archon, with his flower beret and lyre, sitting nicely.'),
  g(23, 'raiden', 'Sitting Raiden Shogun Plush', '⚡', 4600, 6, '#ece2fb', '20 cm', '“Banquet of the Gods” series: Inazuma’s Electro Archon in a purple kimono, a super-soft take on Eternity.'),
  g(24, 'nahida', 'Sitting Nahida Plush', '🌿', 4600, 9, '#e6f5df', '20 cm', '“Banquet of the Gods” series: Sumeru’s little Dendro Archon, as wise as she is cuddly.'),
  g(25, 'furina', 'Sitting Furina Plush', '💧', 4600, 7, '#dcecff', '20 cm', '“Banquet of the Gods” series: Fontaine’s star in a top hat and blue suit, ready for her next show.'),
  g(26, 'mavuika', 'Sitting Mavuika Plush', '🔥', 4600, 5, '#ffe0d2', '20 cm', '“Banquet of the Gods” series: Natlan’s Pyro Archon, with fiery hair and biker sunglasses.'),
  g(27, 'yoimiya', 'Yoimiya Plush', '🎆', 2500, 10, '#ffe6cc', '15 cm', '“Midsummer Festival” series: Inazuma’s queen of fireworks with her surfboard.'),
  g(28, 'wriothesley', 'Wriothesley Plush', '❄️', 2500, 8, '#e3e8f2', '15 cm', '“Midsummer Festival” series: the Duke of the Fortress of Meropide, in beachwear.'),
  g(29, 'kinich', 'Kinich Plush', '🦎', 2500, 9, '#e2f3df', '15 cm', '“Midsummer Festival” series: Natlan’s hunter and his board, holiday edition.'),
  g(30, 'citlali', 'Citlali Plush', '🌙', 3200, 7, '#f3e4fb', '20 cm', '“Immernachtreich Reverie” series: Natlan’s witch granny in a gothic dress.'),
  g(31, 'arlecchino', 'Arlecchino Plush', '🩸', 3200, 6, '#f1e3e3', '20 cm', '“Immernachtreich Reverie” series: “The Knave”, Fatui Harbinger, in an adorable version.'),
  g(32, 'wanderer', 'Wanderer Plush', '🍃', 3200, 8, '#e4e9fb', '20 cm', '“Immernachtreich Reverie” series: the Wanderer and his big hat, in a fairy-tale outfit.'),
  g(33, 'tartaglia', 'Tartaglia (Childe) Plush', '🌊', 3200, 7, '#ffe9d8', '20 cm', '“Quiet Winter” series: the Eleventh of the Fatui Harbingers in a nice warm winter outfit.'),
  g(34, 'kazuha', 'Kaedehara Kazuha Plush', '🍁', 3200, 7, '#fbe7e2', '20 cm', '“Quiet Winter” series: Inazuma’s wandering samurai, beanie and scarf included.'),
  g(35, 'xiao', 'Xiao Plush', '🌀', 3000, 9, '#def3ec', '20 cm', '“Sweet Dream Whispers” series: Liyue’s guardian Adeptus, finally ready for bed.'),
  g(36, 'ayato', 'Kamisato Ayato Plush', '🌸', 3000, 6, '#e1f0fb', '20 cm', '“Sweet Dream Whispers” series: the head of the Kamisato Clan in his pyjamas.'),
  g(37, 'tighnari', 'Tighnari Plush', '🦊', 3000, 8, '#e4f4df', '20 cm', '“Sweet Dream Whispers” series: Sumeru’s forest watcher and his big fennec ears.'),
  g(38, 'neuvillette', 'Neuvillette Plush', '🐉', 3000, 6, '#e3ecfb', '20 cm', '“Sweet Dream Whispers” series: Fontaine’s Iudex, starry-night edition.'),
  g(39, 'lyney', 'Lyney Plush', '🎩', 3200, 7, '#f6ead9', '20 cm', '“Spring Tales” series: Fontaine’s magician in a flowery outfit, hat included.'),
  g(40, 'sandrone', 'Sitting Sandrone Plush', '⚙️', 4900, 4, '#efe3d6', '25 cm', '“The Marionette”, Seventh of the Fatui Harbingers, as a large sitting plush.', 'cover'),
  g(41, 'columbina', 'Sitting Columbina Plush', '🕊️', 4300, 5, '#e2e6fb', '25 cm', '“A Promise Kept” series: “The Damselette”, Third of the Fatui Harbingers.', 'cover'),
  g(42, 'skirk', 'Sitting Skirk Plush', '✴️', 4300, 5, '#e9e6f5', '25 cm', 'Tartaglia’s mysterious master from the Abyss, as a large sitting plush.'),
  g(43, 'shroomboar', 'Shroomboar Plush', '🍄', 3300, 10, '#e6f2d9', '25 cm', 'Sumeru’s big boar covered in moss and mushrooms. Very soft, not wild at all.', 'cover'),
  g(44, 'ruin-guard', 'Ruin Guard Plush', '🤖', 2300, 12, '#efe7dc', '20 cm', 'Khaenri’ah’s famous automaton in a stuffed version: it no longer fires missiles, only hugs.'),
  g(45, 'yumkasaurus', 'Baby Yumkasaurus Plush', '🦖', 3800, 9, '#e5f6e0', '22 cm', 'A little green baby saurian from Natlan, as nimble in the trees as in your arms.'),
  g(46, 'durin', 'Sleeping Durin Plush', '🐲', 4300, 5, '#ece4f6', '30 cm', 'The little dragon of the story, curled up in a ball and fast asleep.'),
  g(47, 'yaoyao-lapin', 'Moon Rabbit Plush (Yaoyao)', '🐇', 2900, 11, '#fff4cf', '25 cm', 'Yaoyao’s jade rabbit, scented and super fluffy, with its long yellow ears.'),
  g(48, 'cacucu', 'Talking Cacucu Plush', '🐦', 3100, 8, '#ffe1e8', '18 cm', 'Natlan’s little pink bird: press its tummy to hear its voice!', 'cover'),

  // ----- League of Legends (photos : boutique officielle Riot Games) -----
  { id: 49, image: local('poro'), imageFit: 'contain', name: 'Poro Plush', emoji: '❄️', category: 'League of Legends', price: 3200, stock: 12, color: '#e8f0ff', size: '20 cm',
    description: 'The little furball from the Freljord, League of Legends’ mascot, in its Worlds 2025 edition. It loves Poro-Snax… and hugs.' },
  { id: 50, image: local('teemo'), imageFit: 'contain', name: 'Teemo Plush', emoji: '🍄', category: 'League of Legends', price: 3500, stock: 9, color: '#eef6e2', size: '21 cm',
    description: 'Captain Teemo, Bandle City’s yordle scout, with his hat and blowgun. Official collectible plush #09. Mushrooms not included!' },
  { id: 51, image: local('tibbers'), imageFit: 'contain', name: 'Tibbers Plush', emoji: '🐻', category: 'League of Legends', price: 3900, stock: 7, color: '#fff1dc', size: '25 cm',
    description: 'Annie’s teddy bear in a Worlds 2025 jacket. Super soft… as long as you don’t make him angry.' },

  // ----- Overwatch (photos : boutique officielle Blizzard Gear) -----
  { id: 52, image: local('murphy'), imageFit: 'contain', name: 'Murphy Plush (Rescue Dog)', emoji: '🐶', category: 'Overwatch', price: 3300, stock: 8, color: '#f3f3f3', size: '25 cm',
    description: 'Murphy, Overwatch 2’s black and white rescue dog, delivered in its official red bag.' },
  { id: 53, image: local('blizz-a-mari'), imageFit: 'contain', name: 'Blizz-a-mari Plush (Pachimari)', emoji: '🐙', category: 'Overwatch', price: 2800, stock: 10, color: '#e3f2ff', size: '20 cm',
    description: 'The famous Pachimari, half onigiri, half octopus, Hana Song’s favourite plush, in its blue Blizz-a-mari version.' },

  // ----- Pokémon (photos : peluches officielles Pokémon Center / San-ei) -----
  { id: 54, image: local('pikachu'), imageFit: 'contain', name: 'Pikachu Plush', emoji: '⚡', category: 'Pokémon', price: 2600, stock: 20, color: '#fff7cc', size: '20 cm',
    description: 'The most famous Pokémon in the world, sitting and all smiles. Its red cheeks don’t shoot lightning, promise.' },
  { id: 55, image: local('evoli'), imageFit: 'contain', name: 'Eevee Plush', emoji: '🦊', category: 'Pokémon', price: 3400, stock: 12, color: '#f6e9da', size: '28 cm',
    description: 'Eevee and its super-soft ruff, in the extra-fluffy “Fuwafuwa” version from the Pokémon Center.' },
  { id: 56, image: local('ronflex'), imageFit: 'contain', name: 'Snorlax Plush', emoji: '😴', category: 'Pokémon', price: 3600, stock: 8, color: '#e2eef0', size: '30 cm',
    description: 'Kanto’s big sleeper, perfect as a pillow. It only wakes up to eat.' },
  { id: 57, image: local('ectoplasma'), imageFit: 'contain', name: 'Gengar Plush', emoji: '👻', category: 'Pokémon', price: 2700, stock: 10, color: '#ece4f7', size: '20 cm',
    description: 'The ghost Pokémon with a big mischievous grin, from the All Star collection. It hides in your shadow… for a hug.' },
  { id: 58, image: local('rondoudou'), imageFit: 'contain', name: 'Jigglypuff Plush', emoji: '🎤', category: 'Pokémon', price: 2900, stock: 11, color: '#ffe3ef', size: '22 cm',
    description: 'The singing pink ball, ready to lull you to sleep with its song. Marker and microphone not included.' },
  { id: 59, image: local('salameche'), imageFit: 'contain', name: 'Charmander Plush', emoji: '🔥', category: 'Pokémon', price: 2700, stock: 13, color: '#ffeadb', size: '20 cm',
    description: 'Kanto’s Fire starter, with a flame at the tip of its tail. It doesn’t burn, it warms your heart.' },

  // ----- Jeux vidéo -----
  { id: 60, image: local('kirby'), imageFit: 'contain', name: 'Sleeping Kirby Plush', emoji: '⭐', category: 'Video Games', price: 3500, stock: 9, color: '#ffe6ee', size: '28 cm',
    description: 'Kirby, Dream Land’s little pink ball, curled up for a nap (Takara Tomy’s Suyasuya Friend collection).' },

  // ----- Anime -----
  { id: 61, image: local('totoro'), imageFit: 'cover', name: 'Totoro Plush', emoji: '🌳', category: 'Anime', price: 3800, stock: 8, color: '#e8eee4', size: '25 cm',
    description: 'The great forest spirit from “My Neighbor Totoro” (Studio Ghibli), official Sun Arrow plush with soft grey fur.' },
  { id: 62, image: local('chopper'), imageFit: 'contain', name: 'Tony Tony Chopper Plush', emoji: '🦌', category: 'Anime', price: 3100, stock: 10, color: '#fff0e6', size: '18 cm',
    description: 'The reindeer doctor of the Straw Hat crew (One Piece), with his famous pink hat.' },
  { id: 63, image: local('pochita'), imageFit: 'contain', name: 'Pochita Plush', emoji: '🪚', category: 'Anime', price: 3000, stock: 9, color: '#fff0e0', size: '20 cm',
    description: 'Chainsaw Man’s little chainsaw devil, Denji’s loyal companion, in an extra-round “Fuwakororin” version.' },

  // ----- Webtoon -----
  { id: 64, image: local('igris'), imageFit: 'contain', name: 'Igris Plush', emoji: '⚔️', category: 'Webtoon', price: 4200, stock: 6, color: '#e6e9f2', size: '23 cm',
    description: 'Sung Jinwoo’s shadow knight from the webtoon “Solo Leveling”, as an official Youtooz plush.' },

  // ===== 2e vague (30 peluches) =====
  // ----- League of Legends / Arcane (Youtooz) -----
  p(65, 'jinx', 'Jinx Plush (Arcane)', '💥', 'League of Legends', 3900, 8, '#f0e6ff', '23 cm', 'Zaun’s loose cannon, heroine of the series “Arcane”, with her long blue braids. Explosive… but super soft.'),
  p(66, 'viktor', 'Viktor Plush (Arcane)', '⚙️', 'League of Legends', 3900, 6, '#e8e8f0', '23 cm', 'Zaun’s genius and his staff, straight out of the series “Arcane”. The Glorious Evolution, cuddly edition.'),

  // ----- Overwatch (Youtooz) -----
  p(67, 'reaper-raven', 'Reaper Raven Plush', '🐦‍⬛', 'Overwatch', 3700, 7, '#ece6f5', '23 cm', 'Reaper turned into a hooded raven with purple eyes. “Die, die, die”… of cuteness.'),
  p(68, 'jetpack-cat', 'Jetpack Cat Plush', '🐱', 'Overwatch', 3700, 9, '#fff0e0', '23 cm', 'Overwatch 2’s pilot cat, aviator goggles on its head, ready to take off and rescue its teammates.'),
  p(69, 'genji-mercy', 'Genji & Mercy Plush Duo', '🗡️', 'Overwatch', 5200, 5, '#eef3fb', '23 cm', 'Overwatch’s cyborg ninja and guardian angel, together in a plush duo. “I need healing!”'),

  // ----- Pokémon (peluches officielles Pokémon Center / San-ei / Takara Tomy) -----
  p(70, 'bulbizarre', 'Bulbasaur Plush', '🌱', 'Pokémon', 2900, 14, '#e4f5ea', '22 cm', 'Kanto’s Grass starter, with a bulb on its back. It grows well… in your arms.'),
  p(71, 'carapuce', 'Squirtle Plush', '💧', 'Pokémon', 2900, 14, '#e2f3fb', '22 cm', 'Kanto’s little Water starter turtle. Water Gun not included.'),
  p(72, 'psykokwak', 'Psyduck Plush', '🦆', 'Pokémon', 3000, 12, '#fff7d6', '22 cm', 'The duck with a never-ending headache, “I Choose You!” collection. Its head always hurts, but never its heart.'),
  p(73, 'mew', 'Mew Plush', '🩷', 'Pokémon', 3200, 7, '#ffeef5', '20 cm', 'The pink Mythical Pokémon with a long tail, from the All Star collection. They say it holds the DNA of every Pokémon.'),
  p(74, 'mimiqui', 'Mimikyu Plush', '🎭', 'Pokémon', 3100, 10, '#fff9df', '22 cm', 'The Pokémon disguised in a homemade Pikachu costume. Whatever you do, don’t lift its costume!'),
  p(75, 'lokhlass', 'Lapras Plush', '🌊', 'Pokémon', 3300, 8, '#e3f1fb', '25 cm', 'The gentle sea-ferry Pokémon, with its spiky shell. It takes you on a journey… to the land of dreams.'),
  p(76, 'togepi', 'Togepi Plush', '🥚', 'Pokémon', 2400, 15, '#fffbe8', '12 cm', 'The little Pokémon in its colourful eggshell, “Pokémon fit” version. It brings good luck, apparently.'),
  p(77, 'tiplouf', 'Piplup Plush', '🐧', 'Pokémon', 2800, 12, '#e5f0fb', '20 cm', 'Sinnoh’s little penguin starter, proud and a bit stubborn. It loves cuddles (even if it won’t admit it).'),

  // ----- Jeux vidéo -----
  p(78, 'yoshi', 'Yoshi Plush', '🦖', 'Video Games', 3400, 11, '#e4f7e2', '28 cm', 'Mario’s faithful green dinosaur (Super Mario All Star Collection). It swallows everything… except your hugs.'),
  p(79, 'sonic', 'Sonic Plush', '💨', 'Video Games', 3300, 10, '#e2edfb', '25 cm', 'The fastest blue hedgehog in the world, official SEGA “Sonic & Friends” plush. Gotta go fast… into your arms!'),
  p(80, 'boo', 'Boo Plush', '😝', 'Video Games', 2600, 12, '#f4f4f4', '18 cm', 'Super Mario’s shy ghost sticking out its tongue. It hides when you look at it… but not when you hug it.'),
  p(81, 'slime', 'Onigiri Slime Plushies', '🍙', 'Video Games', 2900, 9, '#eef6e6', '10 cm', 'Dragon Quest’s Slimes dressed up as rice balls, as a set on their leaf. The cutest monsters in any JRPG.'),

  // ----- Anime -----
  p(82, 'jiji', 'Jiji Plush (Kiki’s Delivery Service)', '🐈‍⬛', 'Anime', 3400, 9, '#f2eef6', '25 cm', 'Kiki’s chatty black cat, with his red bow (Studio Ghibli, official Sun Arrow plush).', 'cover'),
  p(83, 'calcifer', 'Calcifer Plush (Howl’s Moving Castle)', '🔥', 'Anime', 3600, 7, '#fff0e3', '22 cm', 'The fire demon who powers Howl’s castle (Studio Ghibli). He doesn’t cook eggs, he warms hearts.', 'cover'),
  p(84, 'sans-visage', 'No-Face Plush (Spirited Away)', '🎭', 'Anime', 3500, 8, '#eeeeee', '22 cm', 'The mysterious masked spirit from “Spirited Away” (Studio Ghibli), as a weighted plush that sits up.', 'cover'),
  p(85, 'luffy', 'Luffy Plush', '👒', 'Anime', 3200, 11, '#fff3e2', '18 cm', 'Monkey D. Luffy, future King of the Pirates, with his straw hat (One Piece, Mugitama’s Crew collection).'),
  p(86, 'gojo', 'Satoru Gojo Plush', '🕶️', 'Anime', 3600, 9, '#eef0fb', '20 cm', 'The strongest sorcerer of “Jujutsu Kaisen”, blindfold on, in a FuwaPuchi version for the series’ 5th anniversary.'),
  p(87, 'laboon', 'Laboon Plush', '🐋', 'Anime', 3800, 6, '#e3eef6', '23 cm', 'The giant whale waiting for its crew at Twin Cape in One Piece. Official Youtooz plush.'),

  // ----- Webtoon -----
  p(88, 'beru', 'Beru Plush (Solo Leveling)', '🐜', 'Webtoon', 4200, 6, '#e6e9f2', '23 cm', 'The former Ant King turned Sung Jinwoo’s most loyal shadow. “My king!”'),
  p(89, 'kaisel', 'Kaisel Plush (Solo Leveling)', '🐉', 'Webtoon', 4200, 5, '#e3eaf6', '23 cm', 'The shadow wyvern, Sung Jinwoo’s flying mount in “Solo Leveling”.'),
  p(90, 'tank', 'Tank Plush (Solo Leveling)', '🐻', 'Webtoon', 4200, 6, '#e6e9f2', '23 cm', 'The ice bear turned Sung Jinwoo’s shadow. The biggest teddy bear in the army of darkness.'),
  p(91, 'iron', 'Iron Plush (Solo Leveling)', '🛡️', 'Webtoon', 4200, 5, '#e6e9f2', '23 cm', 'The horned knight of “Solo Leveling”’s shadow army, a former A-rank hunter.'),
  p(92, 'mr-possum', 'Mr. Possum Plush (Cursed Club Princess)', '🐭', 'Webtoon', 3500, 8, '#efefef', '20 cm', 'The possum with an unsettling smile from the webtoon “Cursed Club Princess”. Official WEBTOON shop plush.'),
  p(93, 'ace-goth', 'Goth Plush (Boyfriends)', '🖤', 'Webtoon', 3500, 7, '#f1e8f6', '22 cm', 'Goth, one of the four heroes of refrainbow’s webtoon “Boyfriends”, Pride edition. Official WEBTOON plush.'),
  p(94, 'kang-dae', 'Kang Dae Plush (To the Stars and Back)', '⭐', 'Webtoon', 3500, 7, '#fff1e6', '22 cm', 'The hero of the webtoon “To the Stars and Back”. Official WEBTOON shop plush.'),

  // ===== 3e vague (97 peluches) =====
  // ----- Ours (Gund, Wild Republic, Bunnies by the Bay) -----
  p(95, 'ours-philbin', 'Philbin Bear', '🧸', 'Bears', 3900, 10, '#f3e6d4', '46 cm', 'Gund’s big beige teddy bear, with ultra-soft fur and floppy arms: the ultimate cuddle buddy.'),
  p(96, 'ours-brun', 'Little Brown Bear', '🐻', 'Bears', 1900, 18, '#efe2d2', '20 cm', 'A gentle little brown bear from the Cuddlekins collection, small enough to go everywhere.'),
  p(97, 'ours-cubby', 'Cubby Bear', '🧸', 'Bears', 2400, 12, '#efe5da', '25 cm', 'Cubby, Bunnies by the Bay’s curly-haired heathered bear, ideal for toddlers.'),
  p(98, 'ours-koala', 'Eucalyptus Koala', '🐨', 'Bears', 2600, 14, '#e8ecee', '30 cm', 'A grey koala with big fluffy ears, clinging to your hugs like to its eucalyptus.'),
  p(99, 'ours-noir', 'Giant Black Bear', '🐻‍⬛', 'Bears', 5900, 4, '#e6e1dc', '76 cm', 'An XXL lying black bear from the Cuddlekins Jumbo collection: perfect as a reading cushion.'),

  // ----- Lapins -----
  p(100, 'lapin-gund', 'Flora Ear-Flapping Bunny', '🐰', 'Bunnies', 3800, 8, '#fbf3ea', '30 cm', 'Flora, Gund’s animated bunny: press her paw and she sings and flaps her ears!'),
  p(101, 'lapin-wild', 'Wild Rabbit', '🐇', 'Bunnies', 1900, 16, '#efe6dc', '20 cm', 'A little brown rabbit with realistic fur, straight out of the woods (Cuddlekins).'),
  p(102, 'lapin-bbtb', 'Pink Nibble Bunny', '🐰', 'Bunnies', 2300, 14, '#ffe9ef', '20 cm', 'Nibble, Bunnies by the Bay’s pale pink bunny with big floppy ears.'),

  // ----- Fantastique -----
  p(103, 'licorne-gund', 'Alora Unicorn', '🦄', 'Fantasy', 2900, 10, '#ffeef5', '25 cm', 'Alora, Gund’s pastel pink unicorn, with her golden horn and rainbow mane.'),
  p(104, 'licorne-wild', 'Starry Unicorn', '🦄', 'Fantasy', 2700, 12, '#f2ecff', '30 cm', 'A lying white unicorn with a purple mane, made from recycled materials (Ecokins).'),

  // ----- Forêt -----
  p(105, 'raton-laveur', 'Cuddly Raccoon', '🦝', 'Forest', 1900, 15, '#ecebea', '18 cm', 'A little masked raccoon that clings to your arm (Hug’ems). Certified heart thief.'),
  p(106, 'chouette', 'Majestic Eagle Owl', '🦉', 'Forest', 2900, 9, '#f1e7da', '30 cm', 'An eagle owl with raised ear tufts and big golden eyes, guardian of your nights.'),
  p(107, 'cerf2', 'Spotted Fawn', '🦌', 'Forest', 1900, 13, '#f6ebde', '18 cm', 'A baby deer with white spots, as soft as it is shy (Hug’ems).'),
  p(108, 'ecureuil', 'Flying Squirrel', '🐿️', 'Forest', 1900, 14, '#ebebeb', '20 cm', 'The little Japanese flying squirrel with big black eyes, the cutest mascot of the forest.'),
  p(109, 'loup', 'Giant Grey Wolf', '🐺', 'Forest', 5900, 4, '#e9eaec', '76 cm', 'A big lying grey wolf with realistic fur (Cuddlekins Jumbo). It howls… with tenderness.'),

  // ----- Compagnons -----
  p(110, 'chiot-gund', 'Oh So Snuggly Puppy', '🐶', 'Pets', 3200, 11, '#f2efe9', '32 cm', 'An ultra-fluffy grey and cream puppy from Gund, made for big hugs.'),
  p(111, 'chat-wild', 'Cuddly Black Cat', '🐈‍⬛', 'Pets', 1900, 15, '#e8e6ea', '18 cm', 'A little black cat with golden eyes that holds on to your arm (Hug’ems). Good luck guaranteed.'),
  p(112, 'husky', 'Blue-Eyed Husky', '🐕', 'Pets', 2700, 10, '#eceef2', '30 cm', 'A grey and white husky with icy blue eyes, ready to pull your sleigh of dreams.'),
  p(113, 'dalmatien2', 'Flair Beagle', '🐕', 'Pets', 2700, 10, '#f4ebe1', '30 cm', 'A tricolour beagle with long ears, best friend to kids and grown-ups alike (Cuddlekins).'),

  // ----- Banquise -----
  p(114, 'phoque', 'Giant Seal', '🦭', 'Arctic', 5900, 4, '#eceeee', '76 cm', 'An XXL harbour seal with spotted fur, ideal for napping on.'),
  p(115, 'renard-arctique', 'Arctic Fox', '🦊', 'Arctic', 1900, 13, '#f5f7f9', '20 cm', 'A little all-white Arctic fox, camouflaged in the snow… but not in your arms.'),
  p(116, 'morse', 'Moustached Walrus', '🦭', 'Arctic', 1900, 12, '#f1e6dc', '20 cm', 'A chubby walrus with its tusks and big moustache. The grandpa of the ice floe.'),
  p(117, 'manchot-empereur', 'Emperor Penguin', '🐧', 'Arctic', 3400, 8, '#eef1f5', '38 cm', 'A large realistic emperor penguin, with its orange patch on the neck (Artist collection, recycled).'),
  p(118, 'orque', 'Cuddly Orca', '🐋', 'Arctic', 2300, 11, '#eaeef2', '20 cm', 'A black and white orca that plays its real call when you squeeze it (Wild Calls).'),
  p(119, 'narval', 'Narwhal Sea Unicorn', '🐳', 'Arctic', 2600, 11, '#e6f0f5', '30 cm', 'The narwhal, unicorn of the Arctic seas, with its long twisted tusk.'),

  // ----- Savane -----
  p(120, 'girafe', 'Mini Giraffe', '🦒', 'Savanna', 1800, 16, '#fbefd9', '18 cm', 'A little giraffe with big orange spots, super soft and made from recycled fibres (Ecofuzzies).'),
  p(121, 'zebre', 'Striped Zebra', '🦓', 'Savanna', 2700, 10, '#f1f1f1', '30 cm', 'A zebra with crisp black and white stripes. No two zebras have the same stripes!'),
  p(122, 'hippo', 'Giant Hippo', '🦛', 'Savanna', 5900, 4, '#ecdfe4', '76 cm', 'An XXL lying hippo, round and fluffy (Cuddlekins Jumbo).'),
  p(123, 'guepard', 'Baby Cheetah', '🐆', 'Savanna', 2700, 10, '#fbf0d8', '30 cm', 'A little spotted cheetah sitting down, the fastest in the savanna… at coming over for a hug.'),
  p(124, 'rhino', 'Giant Rhino', '🦏', 'Savanna', 5900, 4, '#ebebeb', '76 cm', 'An XXL grey rhino with two super-soft horns (Cuddlekins Jumbo).'),

  // ----- Genshin Impact (boutique officielle HoYoverse) -----
  p(125, 'g-venti-fete', 'Venti Plush – Feast of the Gods', '🍃', 'Genshin Impact', 3500, 8, '#e3f4ee', '20 cm', '“Feast of the Gods” series: the Anemo Archon, Mondstadt’s bard, sitting in his banquet outfit.'),
  p(126, 'g-zhongli-fete', 'Zhongli Plush – Feast of the Gods', '🪨', 'Genshin Impact', 3500, 8, '#f3e9d6', '20 cm', '“Feast of the Gods” series: Liyue’s Geo Archon, elegant even as a plush.'),
  p(127, 'g-raiden-fete', 'Raiden Plush – Feast of the Gods', '⚡', 'Genshin Impact', 3500, 7, '#ece4f7', '20 cm', '“Feast of the Gods” series: the Raiden Shogun, Inazuma’s Electro Archon, sitting nicely.'),
  p(128, 'g-nahida-fete', 'Nahida Plush – Feast of the Gods', '🌿', 'Genshin Impact', 3500, 8, '#eaf5e4', '20 cm', '“Feast of the Gods” series: Sumeru’s little Dendro Archon, in her party outfit.'),
  p(129, 'g-furina-fete', 'Furina Plush – Feast of the Gods', '💧', 'Genshin Impact', 3500, 8, '#e3effb', '20 cm', '“Feast of the Gods” series: Fontaine’s star in her gala outfit.'),
  p(130, 'g-mavuika-fete', 'Mavuika Plush – Feast of the Gods', '🔥', 'Genshin Impact', 3500, 7, '#ffe7dc', '20 cm', '“Feast of the Gods” series: Natlan’s Pyro Archon, fiery hat included.'),
  p(131, 'g-columbina-fete', 'Columbina Plush – Feast of the Gods', '🕊️', 'Genshin Impact', 3500, 6, '#efe6f2', '20 cm', '“Feast of the Gods” series: the Fatui’s “Damselette”, mysterious and adorable.'),
  p(132, 'g-anastasya', 'Anastasya Plush – Feast of the Gods', '❄️', 'Genshin Impact', 3500, 6, '#e8eef6', '20 cm', '“Feast of the Gods” series: the Tsaritsa, Snezhnaya’s Cryo Archon, in a super-soft version.'),
  p(133, 'g-nicole', 'Nicole Plush – Aurora Festival', '🌌', 'Genshin Impact', 3400, 7, '#eeeaf6', '20 cm', '“Aurora Festival” series: Nicole, in winter clothes under the northern lights.'),
  p(134, 'g-flins', 'Flins Plush – Aurora Festival', '🏂', 'Genshin Impact', 3400, 7, '#e6ecf6', '20 cm', '“Aurora Festival” series: Flins and his snowboard, ready to hit the slopes.'),
  p(135, 'g-arlecchino-aurore', 'Arlecchino Plush – Aurora Festival', '🩸', 'Genshin Impact', 3400, 6, '#f0e8ea', '20 cm', '“Aurora Festival” series: the Fatui’s “Knave” in a beanie and puffer jacket.'),
  p(136, 'g-citlali-aurore', 'Citlali Plush – Aurora Festival', '🌟', 'Genshin Impact', 3400, 7, '#f6e8f2', '20 cm', '“Aurora Festival” series: Natlan’s granny in a pastel winter outfit.'),
  p(137, 'g-xiao-printemps', 'Xiao Plush – Spring Tales', '🌀', 'Genshin Impact', 3300, 7, '#e2f1ec', '20 cm', '“Spring Tales” series: the guardian Adeptus in a flowery fairy-tale outfit.'),
  p(138, 'g-lyney-printemps', 'Lyney Plush – Spring Tales', '🎩', 'Genshin Impact', 3300, 7, '#f6eedf', '20 cm', '“Spring Tales” series: Fontaine’s magician and his beret.'),
  p(139, 'g-venti-printemps', 'Venti Plush – Spring Tales', '🌸', 'Genshin Impact', 3300, 7, '#e7f3e7', '20 cm', '“Spring Tales” series: Mondstadt’s bard with his flower crown.'),
  p(140, 'g-mizuki', 'Dream-Eating Tapir Plush (Mizuki)', '💤', 'Genshin Impact', 3200, 8, '#ecf0fb', '25 cm', 'Yumemizuki Mizuki’s dream-eating tapir: it gobbles up your nightmares while you sleep.', 'cover'),

  // ----- Overwatch -----
  p(141, 'ow-dva', 'D.Va Bunny Plush', '🐰', 'Overwatch', 3700, 9, '#fdeaf3', '23 cm', 'Hana Song’s (D.Va) famous pink bunny, her iconic logo, as an official Youtooz plush.'),
  p(142, 'ow-pachi-eu', 'Anran Pachimari Plush', '🐙', 'Overwatch', 2800, 9, '#fbe9e4', '20 cm', 'The half-onigiri, half-octopus Pachimari dressed up as Anran, Overwatch’s new heroine (Blizzard shop).'),

  // ----- League of Legends (boutique officielle Riot Games) -----
  p(143, 'lol-amumu', 'Amumu Plush', '😢', 'League of Legends', 3300, 9, '#e7f4e4', '22 cm', 'Shurima’s sad mummy who just wants a friend. Give him a hug, he needs it!'),
  p(144, 'lol-galio', 'Baby Galio Plush', '🗿', 'League of Legends', 3300, 8, '#f6ece0', '22 cm', 'Demacia’s colossus as a baby, with his little wings. Much lighter than the original.'),
  p(145, 'lol-poppy', 'Poppy Plush', '🔨', 'League of Legends', 3300, 8, '#fbe9ee', '22 cm', 'The yordle Keeper of the Hammer, with her big pigtails. Small but mighty!'),
  p(146, 'lol-urf', 'Urf Dowsie Plush', '🥄', 'League of Legends', 3200, 8, '#f3ece4', '22 cm', 'Urf the manatee, hero of League of Legends’ craziest game mode, in a Dowsie version.', 'cover'),
  p(147, 'lol-carapateur', 'Rift Scuttler Plush (Scuttle Crab)', '🦀', 'League of Legends', 3000, 10, '#e2f2ef', '24 cm', 'The river crab of Summoner’s Rift. Always running away… except from your arms.'),
  p(148, 'lol-nashor', 'Baron Nashor Plush', '🐛', 'League of Legends', 3900, 6, '#ece6f5', '25 cm', 'The Rift’s epic monster, in a cuddly version. The softest buff in the game.'),
  p(149, 'lol-gnar', 'Gnar Plush', '🦴', 'League of Legends', 3300, 8, '#fdeedd', '22 cm', 'The prehistoric yordle and his boomerang, before he gets angry… GNAR!'),
  p(150, 'lol-yuumi', 'Yuumi Plush', '📖', 'League of Legends', 3300, 9, '#f2e9fb', '20 cm', 'The magical cat and her book, who loves to latch on to her allies (and to you).'),
  p(151, 'lol-isha', 'Isha Plush (Arcane)', '🎒', 'League of Legends', 3900, 7, '#e8eef6', '23 cm', 'Isha, Jinx’s little protégée in season 2 of “Arcane”, as an official Youtooz plush.'),

  // ----- Pokémon -----
  p(152, 'pk-dracaufeu', 'Charizard Plush', '🐉', 'Pokémon', 3900, 8, '#ffe9d8', '30 cm', 'Charmander’s final evolution, wings spread and flame at the tip of its tail (Pokémon Center).'),
  p(153, 'pk-lucario', 'Lucario Plush', '🔷', 'Pokémon', 2700, 10, '#e3ecfb', '15 cm', 'Sinnoh’s Aura Pokémon, in the Pokémon Center’s “Pokémon fit” version.'),
  p(154, 'pk-dracolosse', 'Dragonite Plush', '🐲', 'Pokémon', 2900, 10, '#fff1d6', '22 cm', 'The kind orange dragon that can fly around the world in 16 hours (All Star collection).'),
  p(155, 'pk-magicarpe', 'Magikarp Plush', '🐟', 'Pokémon', 2400, 14, '#ffe5dc', '15 cm', 'The weakest Pokémon in the world… which will one day become Gyarados. Splash!'),
  p(156, 'pk-goupix', 'Alolan Vulpix Plush', '❄️', 'Pokémon', 3000, 10, '#eef3fb', '22 cm', 'Vulpix’s icy form, with super-soft blue-white fur (“I Choose You!” collection).'),
  p(157, 'pk-pichu', 'Pichu Plush', '⚡', 'Pokémon', 2600, 13, '#fbfbd9', '18 cm', 'Pikachu’s baby form, with its black-tipped ears (All Star collection).'),
  p(158, 'pk-metamorph', 'Ditto Plush', '🫠', 'Pokémon', 2600, 13, '#efe6f7', '18 cm', 'The purple blob that can transform into anything… even a pillow.'),
  p(159, 'pk-nymphali', 'Sylveon Plush', '🎀', 'Pokémon', 3600, 9, '#fdeaf2', '28 cm', 'Eevee’s Fairy-type evolution, with its ribbons, in an extra-fluffy “Fuwafuwa” version.'),
  p(160, 'pk-ptiravi', 'Munchlax Plush', '🍙', 'Pokémon', 2700, 10, '#e4ecf2', '15 cm', 'Snorlax’s baby form, always hungry (“Pokémon fit” version).'),
  p(161, 'pk-mentali', 'Espeon Plush', '🔮', 'Pokémon', 2700, 10, '#f6e8f6', '15 cm', 'Eevee’s Psychic-type evolution, with the red gem on its forehead (“Pokémon fit” version).'),

  // ----- Jeux vidéo -----
  p(162, 'jv-mario', 'Mario Plush', '🍄', 'Video Games', 3400, 12, '#ffe5e3', '30 cm', 'The most famous plumber in the world, red cap and blue overalls (Super Mario All Star).'),
  p(163, 'jv-luigi', 'Scared Luigi Plush', '👻', 'Video Games', 3400, 9, '#e4f4e2', '22 cm', 'Luigi and his Poltergust vacuum, shaking all over (Luigi’s Mansion 2 HD).'),
  p(164, 'jv-toad', 'Kart Toad Plush', '🏎️', 'Video Games', 3200, 9, '#fff0ef', '20 cm', 'Toad behind the wheel of his kart, straight out of Mario Kart World.'),
  p(165, 'jv-waddle', 'Sleeping Waddle Dee Plush', '😴', 'Video Games', 3500, 8, '#ffe8dc', '28 cm', 'Kirby’s loyal companion, curled up for a nap (Suyasuya Friend).'),
  p(166, 'jv-pikmin', 'Yellow Pikmin Plush', '🌼', 'Video Games', 2500, 12, '#fffbd9', '18 cm', 'The yellow Pikmin with big ears and a flower on its head (Pikmin All Star).', 'cover'),
  p(167, 'jv-tails', 'Tails Plush', '🦊', 'Video Games', 2800, 10, '#fff2db', '20 cm', 'The little two-tailed fox, Sonic’s best friend (Sonic All Star Collection).'),
  p(168, 'jv-metamorph-slime', 'Metal Slime Plush', '🔘', 'Video Games', 2800, 10, '#eceef1', '18 cm', 'Dragon Quest’s Metal Slime, the rarest and fastest monster… to cuddle.'),

  // ----- Anime -----
  p(169, 'an-chatbus', 'Catbus Plush (Totoro)', '🚌', 'Anime', 3900, 7, '#f6ebdc', '25 cm', 'The twelve-legged cat-bus from “My Neighbor Totoro” (Studio Ghibli, Sun Arrow).', 'cover'),
  p(170, 'an-chiikawa2', 'Chiikawa x Pompompurin Plush', '🍮', 'Anime', 3000, 10, '#fff6d6', '20 cm', 'Chiikawa, the little creature from the anime of the same name, dressed up as Sanrio’s Pompompurin.'),
  p(171, 'an-hachiware2', 'Hachiware in Pyjamas Plush', '🐱', 'Anime', 3000, 10, '#e2f2fb', '20 cm', 'Hachiware, the optimistic cat from “Chiikawa”, in his soft blue pyjamas (Bandai).'),
  p(172, 'an-kodama', 'Kodama Plush (Princess Mononoke)', '🌲', 'Anime', 2400, 12, '#f3f6f1', '12 cm', 'The little forest spirit from “Princess Mononoke”, weighted so it sits up (Studio Ghibli).'),
  p(173, 'an-rem2', 'Rem Plush (Re:Zero)', '💙', 'Anime', 3200, 8, '#e6eefb', '20 cm', 'Rem, the blue-haired maid from “Re:Zero”, in Good Smile Company’s Chocopuni version.'),
  p(174, 'an-tanjiro2', 'Tanjiro Plush (Demon Slayer)', '🗡️', 'Anime', 3100, 9, '#e4f2ea', '20 cm', 'Tanjiro Kamado and his green checkered haori, hero of “Demon Slayer”, in a chibi version.'),

  // ----- Webtoon (boutique officielle WEBTOON) -----
  p(175, 'wt-abby', 'Sleeping Abby Plush (Purring)', '😺', 'Webtoon', 3600, 7, '#f6f1ee', '25 cm', 'Abby the cat, fast asleep, from the artist Jinyoung’s “Purring Plush” collection.', 'cover'),
  p(176, 'wt-shnee', 'Shnee Plush (City of Blank)', '🐕', 'Webtoon', 3500, 8, '#f3ece4', '22 cm', 'Shnee, the black and tan dog from the webtoon “City of Blank”.'),
  p(177, 'wt-rex', 'Rex Plush (City of Blank)', '💀', 'Webtoon', 3500, 7, '#ebe9f0', '22 cm', 'Rex, the mysterious masked hero of the webtoon “City of Blank”.'),
  p(178, 'wt-jock', 'Jock Plush (Boyfriends)', '🏈', 'Webtoon', 3500, 8, '#e8eefb', '22 cm', 'Jock, the big-hearted athlete of the webtoon “Boyfriends”, Pride edition.'),
  p(179, 'wt-prep', 'Prep Plush (Boyfriends)', '👔', 'Webtoon', 3500, 8, '#eef6fb', '22 cm', 'Prep, the stylish and adorable boy of the webtoon “Boyfriends”.'),
  p(180, 'wt-nerd', 'Nerd Plush (Boyfriends)', '🤓', 'Webtoon', 3500, 8, '#fbe9ef', '22 cm', 'Nerd, the pink-haired geek with big glasses from the webtoon “Boyfriends”.'),
  p(181, 'wt-goth', 'Classic Goth Plush (Boyfriends)', '🖤', 'Webtoon', 3500, 8, '#ece8f2', '22 cm', 'Goth, the brooding purple-haired boy of the webtoon “Boyfriends”, in his classic outfit.'),
  p(182, 'wt-emile', 'Emile Plush (Blades of Furry)', '🦌', 'Webtoon', 3500, 7, '#fbece2', '22 cm', 'Emile, the skating deer of the sports webtoon “Blades of Furry”.'),
  p(183, 'wt-radu', 'Radu Plush (Blades of Furry)', '🐺', 'Webtoon', 3500, 7, '#ede7e4', '22 cm', 'Radu, the rival wolf on the ice in “Blades of Furry”.'),
  p(184, 'wt-camille', 'Camille Plush (Muted)', '🌹', 'Webtoon', 3500, 7, '#f6e8ea', '22 cm', 'Camille, the red-haired heroine of the fantasy webtoon “Muted”.'),
  p(185, 'wt-patrick', 'Patrick Gong Plush (The Kiss Bet)', '😁', 'Webtoon', 3500, 7, '#fde9e6', '22 cm', 'Patrick Gong, the charmer of the romance webtoon “The Kiss Bet”.'),
  p(186, 'wt-piggy', 'Mr Piggy Plush (The Kiss Bet)', '🐷', 'Webtoon', 3200, 9, '#ffe9ee', '20 cm', 'Mr Piggy, the round pink pig with a bow tie, mascot of “The Kiss Bet”.'),
  p(187, 'wt-eve', 'Eve Mayari Plush (Eaternal Nocturnal)', '🌙', 'Webtoon', 3500, 7, '#eef3e6', '22 cm', 'Eve Mayari, the beanie-wearing heroine of the webtoon “Eaternal Nocturnal”.'),
  p(188, 'wt-dae', 'Dae-Lee Plush (Eaternal Nocturnal)', '🦇', 'Webtoon', 3500, 7, '#fdeee4', '22 cm', 'Dae-Lee, the red-haired vampire of the webtoon “Eaternal Nocturnal”.'),
  p(189, 'wt-sushi', 'Sushi the Shark Plush', '🦈', 'Webtoon', 3200, 9, '#e9eef2', '22 cm', 'Sushi, the little shark from the webtoon “Love Advice from the Great Duke of Hell”.'),
  p(190, 'wt-cosmo', 'Cosmo Plush (Down to Earth)', '🐈', 'Webtoon', 3500, 7, '#efe6f2', '22 cm', 'Cosmo, the purple alien cat from the webtoon “Down to Earth”.'),
  p(191, 'wt-boseon', 'Bo Seon Plush (To the Stars and Back)', '🌠', 'Webtoon', 3500, 7, '#fff1e6', '22 cm', 'Bo Seon, the other hero of the webtoon “To the Stars and Back”.'),
];

/** Raccourci pour la 2e vague : photo locale sur fond blanc (image entière par défaut). */
function p(id: number, file: string, name: string, emoji: string, category: string, price: number, stock: number,
           color: string, size: string, description: string, imageFit: 'cover' | 'contain' = 'contain'): Product {
  return { id, image: local(file), imageFit, name, emoji, category, price, stock, color, size, description };
}

/** Raccourci pour les peluches Genshin officielles (photo locale, image entière par défaut). */
function g(id: number, file: string, name: string, emoji: string, price: number, stock: number, color: string,
           size: string, description: string, imageFit: 'cover' | 'contain' = 'contain'): Product {
  return { id, image: local(file), imageFit, name, emoji, category: 'Genshin Impact', price, stock, color, size, description };
}
