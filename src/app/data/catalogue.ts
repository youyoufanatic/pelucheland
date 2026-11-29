import { Product } from '../models';

/**
 * Catalogue PelucheLand : les 48 peluches avec leurs informations d'affichage
 * (photo, catégorie, emoji, couleur, taille).
 *
 * Le backend ne stocke que nom / description / prix / stock / image. Le front
 * complète chaque produit reçu de l'API avec ces informations, en le retrouvant
 * par son NOM (voir core/api-mapping.ts). Ce fichier sert aussi à :
 *  - remplir la base du vrai backend (bouton « Importer le catalogue » de l'admin) ;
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
  { id: 1, image: img('1562040506-a9b32cb51b94'), name: 'Ours Câlin Caramel', emoji: '🧸', category: 'Ours', price: 2500, stock: 15, color: '#f6d1a8', size: '30 cm',
    description: "Le grand classique : un ourson tout doux au pelage caramel, parfait pour les câlins du soir." },
  { id: 2, image: img('1652636347412-46f47856f540'), name: 'Lapin Guimauve', emoji: '🐰', category: 'Lapins', price: 1900, stock: 20, color: '#ffd6e7', size: '25 cm',
    description: 'Un lapin aux longues oreilles moelleuses, aussi doux qu’une guimauve.' },
  { id: 3, image: img('1564470939458-1289338e2d85'), name: 'Licorne Arc-en-ciel', emoji: '🦄', category: 'Fantastique', price: 3200, stock: 8, color: '#e3d7ff', size: '35 cm',
    description: 'Crinière multicolore et corne dorée scintillante : la peluche magique par excellence.' },
  { id: 4, image: img('1550388341-21d97fac0218'), name: 'Panda Bambou', emoji: '🐼', category: 'Ours', price: 2800, stock: 12, color: '#e5f0e5', size: '30 cm',
    description: 'Un panda paisible qui adore les siestes. Livré avec sa petite feuille de bambou.' },
  { id: 5, image: img('1778552926977-03f33a19ad4c'), name: 'Renard Malicieux', emoji: '🦊', category: 'Forêt', price: 2200, stock: 10, color: '#ffd9c2', size: '28 cm',
    description: 'Un renard roux à la queue touffue, compagnon idéal pour les aventures en forêt.' },
  { id: 6, image: img('1751110750385-03a586815aec'), name: 'Chiot Toufou', emoji: '🐶', category: 'Compagnons', price: 2100, stock: 18, color: '#f5e6d3', size: '26 cm',
    description: 'Oreilles tombantes et regard tendre : le meilleur ami des petits et des grands.' },
  { id: 7, image: img('1625773987755-9929a8d19d10'), name: 'Chaton Moustache', emoji: '🐱', category: 'Compagnons', price: 2000, stock: 16, color: '#fff0c9', size: '24 cm',
    description: 'Un chaton ronronnant (en silence) avec de jolies moustaches brodées.' },
  { id: 8, image: img('1779433755935-991480f06b98'), name: 'Pingouin Glaçon', emoji: '🐧', category: 'Banquise', price: 1700, stock: 14, color: '#d6ecff', size: '22 cm',
    description: 'Petit pingouin rondouillard qui garde la fraîcheur… et beaucoup de douceur.' },
  { id: 9, image: img('1769072385063-f9662633291e'), name: 'Hérisson Piquant', emoji: '🦔', category: 'Forêt', price: 2600, stock: 6, color: '#efe4d6', size: '22 cm',
    description: 'Ses piquants sont en velours tout doux : le seul hérisson qu’on peut serrer très fort.' },
  { id: 10, image: img('1770394944299-586179c6c25c'), name: 'Lion Crinière d’Or', emoji: '🦁', category: 'Savane', price: 3000, stock: 9, color: '#ffe3a3', size: '32 cm',
    description: 'Le roi de la savane, version extra-moelleuse, avec une crinière toute bouclée.' },
  { id: 11, image: img('1736125837202-61555093b5a7'), name: 'Grenouille Rigolo', emoji: '🐸', category: 'Forêt', price: 1500, stock: 22, color: '#d4f5d0', size: '20 cm',
    description: 'Une grenouille souriante aux grandes pattes, idéale pour les tout-petits.' },
  { id: 12, image: img('1751510984916-5b6a12f5eb18'), name: 'Dragon Douillet', emoji: '🐉', category: 'Fantastique', price: 3900, stock: 5, color: '#cdf3ea', size: '40 cm',
    description: 'Un dragon aux petites ailes en velours. Ne crache que des bisous.' },
  { id: 13, image: img('1575205346335-04dd07f0cc25'), name: 'Ours Polaire Neige', emoji: '🐻‍❄️', category: 'Banquise', price: 3400, stock: 7, color: '#eef6ff', size: '35 cm',
    description: 'Blanc comme la neige et chaud comme une couverture : l’ours polaire tout câlin.' },
  { id: 14, image: img('1763666964780-b91facdfb8d5'), name: 'Éléphant Pistache', emoji: '🐘', category: 'Savane', price: 2700, stock: 11, color: '#dfe9e0', size: '29 cm',
    description: 'Grandes oreilles et petite trompe : un éléphant qui n’oublie jamais un câlin.' },

  // ---------- Univers jeux vidéo ----------
  // Photos : déposez vos fichiers dans public/images/peluches/ (voir le LISEZMOI.txt de ce dossier).
  // Tant qu'une photo est absente, l'emoji est affiché à la place.
  { id: 15, image: local('paimon'), name: 'Peluche Paimon', emoji: '✨', category: 'Genshin Impact', price: 3500, stock: 10, color: '#e6efff', size: '25 cm',
    description: 'La fidèle compagne de voyage du Voyageur, avec sa couronne étoilée et sa cape bleu nuit. Très bavarde… mais très douce.' },
  { id: 16, image: local('klee'), name: 'Peluche Klee', emoji: '💣', category: 'Genshin Impact', price: 2200, stock: 8, color: '#ffdcd4', size: '15 cm (porte-clés)',
    description: 'La petite Chevalière Étincelante de Mondstadt, avec son chapeau rouge et son sac à dos Dodoco. Garantie sans explosion !' },
  { id: 17, image: local('hu-tao'), name: 'Peluche Hu Tao', emoji: '👻', category: 'Genshin Impact', price: 2200, stock: 6, color: '#f5d5d5', size: '15 cm (porte-clés)',
    description: 'La 77e directrice du funérarium Wangsheng, chapeau à fleur de prunier et petit fantôme Boo Tao inclus.' },
  { id: 18, image: local('zhongli'), name: 'Peluche Zhongli', emoji: '🪨', category: 'Genshin Impact', price: 2400, stock: 5, color: '#f1e3c8', size: '14 cm (porte-clés)',
    description: 'Le consultant élégant de Liyue, en manteau brun et or. Aussi solide qu’un contrat… et aussi moelleux qu’un oreiller.' },
  { id: 19, image: local('paimon-fortune'), name: 'Peluche Paimon Dieu de la Fortune', emoji: '🧧', category: 'Genshin Impact', price: 3900, stock: 7, color: '#ffe0d6', size: '28 cm',
    description: 'Édition spéciale Nouvel An lunaire : Paimon en tenue rouge et or de petite divinité de la fortune. Porte-bonheur garanti !' },
  { id: 20, image: local('doomfist'), imageFit: 'contain', name: 'Figurine Doomfist (Funko Pop)', emoji: '👊', category: 'Overwatch', price: 2500, stock: 6, color: '#ffffff', size: '9,5 cm',
    description: 'Akande Ogundimu, le Poing de la Fatalité d’Overwatch, en figurine Funko Pop! officielle n° 351, avec son énorme gantelet. Livrée dans sa boîte collector.' },
  { id: 21, image: local('kaya'), name: 'Peluche Kaya', emoji: '☀️', category: 'Webtoon', price: 3700, stock: 6, color: '#ffeccc', size: '28 cm',
    description: 'Kaya, la mystérieuse servante du château dans le webtoon « The Spark in Your Eyes » de MURO. Derrière son sourire doux se cache la Sorcière du Soleil… (Visuel : illustration officielle du webtoon.)' },

  // ---------- Genshin Impact : collection officielle (photos hoyostar.com) ----------
  g(22, 'venti', 'Peluche Venti assis', '🌪️', 4600, 8, '#dff5ef', '20 cm', 'Série « Festin des Dieux » : l’Archon Anemo de Mondstadt, béret fleuri et lyre, assis sagement.'),
  g(23, 'raiden', 'Peluche Raiden Shogun assise', '⚡', 4600, 6, '#ece2fb', '20 cm', 'Série « Festin des Dieux » : l’Archon Electro d’Inazuma en kimono violet, version toute douce de l’Éternité.'),
  g(24, 'nahida', 'Peluche Nahida assise', '🌿', 4600, 9, '#e6f5df', '20 cm', 'Série « Festin des Dieux » : la petite Archon Dendro de Sumeru, aussi sage que câline.'),
  g(25, 'furina', 'Peluche Furina assise', '💧', 4600, 7, '#dcecff', '20 cm', 'Série « Festin des Dieux » : la star de Fontaine en haut-de-forme et costume bleu, prête pour son prochain spectacle.'),
  g(26, 'mavuika', 'Peluche Mavuika assise', '🔥', 4600, 5, '#ffe0d2', '20 cm', 'Série « Festin des Dieux » : l’Archon Pyro de Natlan, cheveux de feu et lunettes de motarde.'),
  g(27, 'yoimiya', 'Peluche Yoimiya', '🎆', 2500, 10, '#ffe6cc', '15 cm', 'Série « Fête de la mi-été » : la reine des feux d’artifice d’Inazuma avec sa planche de surf.'),
  g(28, 'wriothesley', 'Peluche Wriothesley', '❄️', 2500, 8, '#e3e8f2', '15 cm', 'Série « Fête de la mi-été » : le duc de la forteresse de Méropide, en tenue de plage.'),
  g(29, 'kinich', 'Peluche Kinich', '🦎', 2500, 9, '#e2f3df', '15 cm', 'Série « Fête de la mi-été » : le chasseur de Natlan et sa planche, version vacances.'),
  g(30, 'citlali', 'Peluche Citlali', '🌙', 3200, 7, '#f3e4fb', '20 cm', 'Série « Rêverie d’Immernachtreich » : la grand-mère sorcière de Natlan en robe gothique.'),
  g(31, 'arlecchino', 'Peluche Arlecchino', '🩸', 3200, 6, '#f1e3e3', '20 cm', 'Série « Rêverie d’Immernachtreich » : « le Valet », Exécutrice des Fatui, en version adorable.'),
  g(32, 'wanderer', 'Peluche Wanderer (Vagabond)', '🍃', 3200, 8, '#e4e9fb', '20 cm', 'Série « Rêverie d’Immernachtreich » : le Vagabond et son grand chapeau, en costume de conte.'),
  g(33, 'tartaglia', 'Peluche Tartaglia (Childe)', '🌊', 3200, 7, '#ffe9d8', '20 cm', 'Série « Hiver tranquille » : le Onzième des Exécuteurs Fatui en tenue d’hiver bien chaude.'),
  g(34, 'kazuha', 'Peluche Kaedehara Kazuha', '🍁', 3200, 7, '#fbe7e2', '20 cm', 'Série « Hiver tranquille » : le samouraï vagabond d’Inazuma, bonnet et écharpe compris.'),
  g(35, 'xiao', 'Peluche Xiao', '🌀', 3000, 9, '#def3ec', '20 cm', 'Série « Doux murmures de rêve » : l’Adepte protecteur de Liyue, enfin prêt à dormir.'),
  g(36, 'ayato', 'Peluche Kamisato Ayato', '🌸', 3000, 6, '#e1f0fb', '20 cm', 'Série « Doux murmures de rêve » : le chef du clan Kamisato en pyjama.'),
  g(37, 'tighnari', 'Peluche Tighnari', '🦊', 3000, 8, '#e4f4df', '20 cm', 'Série « Doux murmures de rêve » : le garde forestier de Sumeru et ses grandes oreilles de fennec.'),
  g(38, 'neuvillette', 'Peluche Neuvillette', '🐉', 3000, 6, '#e3ecfb', '20 cm', 'Série « Doux murmures de rêve » : le Iudex de Fontaine, version nuit étoilée.'),
  g(39, 'lyney', 'Peluche Lyney', '🎩', 3200, 7, '#f6ead9', '20 cm', 'Série « Contes de printemps » : le magicien de Fontaine en tenue fleurie, chapeau compris.'),
  g(40, 'sandrone', 'Peluche Sandrone assise', '⚙️', 4900, 4, '#efe3d6', '25 cm', 'La « Marionnette », Septième des Exécuteurs Fatui, en grande peluche assise.', 'cover'),
  g(41, 'columbina', 'Peluche Columbina assise', '🕊️', 4300, 5, '#e2e6fb', '25 cm', 'Série « Une promesse tenue » : la « Demoiselle », Troisième des Exécuteurs Fatui.', 'cover'),
  g(42, 'skirk', 'Peluche Skirk assise', '✴️', 4300, 5, '#e9e6f5', '25 cm', 'La mystérieuse maîtresse de Tartaglia venue de l’Abîme, en grande peluche assise.'),
  g(43, 'shroomboar', 'Peluche Sanglier-champignon', '🍄', 3300, 10, '#e6f2d9', '25 cm', 'Le gros sanglier couvert de mousse et de champignons de Sumeru. Très doux, pas du tout sauvage.', 'cover'),
  g(44, 'ruin-guard', 'Peluche Gardien des ruines', '🤖', 2300, 12, '#efe7dc', '20 cm', 'Le célèbre automate de Khaenri’ah en version rembourrée : il ne lance plus de missiles, seulement des câlins.'),
  g(45, 'yumkasaurus', 'Peluche Bébé Yumkasaurus', '🦖', 3800, 9, '#e5f6e0', '22 cm', 'Un bébé saurien de Natlan tout vert, aussi agile dans les arbres que dans vos bras.'),
  g(46, 'durin', 'Peluche Durin endormi', '🐲', 4300, 5, '#ece4f6', '30 cm', 'Le petit dragon de l’histoire, roulé en boule et profondément endormi.'),
  g(47, 'yaoyao-lapin', 'Peluche Lapin de lune (Yaoyao)', '🐇', 2900, 11, '#fff4cf', '25 cm', 'Le lapin de jade de Yaoyao, parfumé et tout moelleux, avec ses longues oreilles jaunes.'),
  g(48, 'cacucu', 'Peluche Cacucu parlante', '🐦', 3100, 8, '#ffe1e8', '18 cm', 'Le petit oiseau rose de Natlan : appuyez sur son ventre pour entendre sa voix !', 'cover'),

  // ----- League of Legends (photos : boutique officielle Riot Games) -----
  { id: 49, image: local('poro'), imageFit: 'contain', name: 'Peluche Poro', emoji: '❄️', category: 'League of Legends', price: 3200, stock: 12, color: '#e8f0ff', size: '20 cm',
    description: 'La petite boule de poils de Freljord, mascotte de League of Legends, en édition Worlds 2025. Elle adore les Poro-snacks… et les câlins.' },
  { id: 50, image: local('teemo'), imageFit: 'contain', name: 'Peluche Teemo', emoji: '🍄', category: 'League of Legends', price: 3500, stock: 9, color: '#eef6e2', size: '21 cm',
    description: 'Le capitaine Teemo, éclaireur yordle de Bandle, avec son chapeau et sa sarbacane. Peluche de collection officielle n° 09. Champignons non inclus !' },
  { id: 51, image: local('tibbers'), imageFit: 'contain', name: 'Peluche Tibbers', emoji: '🐻', category: 'League of Legends', price: 3900, stock: 7, color: '#fff1dc', size: '25 cm',
    description: 'L’ours en peluche d’Annie en blouson Worlds 2025. Tout doux… tant qu’on ne le met pas en colère.' },

  // ----- Overwatch (photos : boutique officielle Blizzard Gear) -----
  { id: 52, image: local('murphy'), imageFit: 'contain', name: 'Peluche Murphy (chien de sauvetage)', emoji: '🐶', category: 'Overwatch', price: 3300, stock: 8, color: '#f3f3f3', size: '25 cm',
    description: 'Murphy, le chien de sauvetage noir et blanc d’Overwatch 2, livré dans son sac rouge officiel.' },
  { id: 53, image: local('blizz-a-mari'), imageFit: 'contain', name: 'Peluche Blizz-a-mari (Pachimari)', emoji: '🐙', category: 'Overwatch', price: 2800, stock: 10, color: '#e3f2ff', size: '20 cm',
    description: 'Le célèbre Pachimari, mi-onigiri mi-poulpe, la peluche préférée de Hana Song, en version bleue Blizz-a-mari.' },

  // ----- Pokémon (photos : peluches officielles Pokémon Center / San-ei) -----
  { id: 54, image: local('pikachu'), imageFit: 'contain', name: 'Peluche Pikachu', emoji: '⚡', category: 'Pokémon', price: 2600, stock: 20, color: '#fff7cc', size: '20 cm',
    description: 'Le Pokémon le plus célèbre du monde, assis et tout sourire. Ses joues rouges ne lancent pas d’éclairs, promis.' },
  { id: 55, image: local('evoli'), imageFit: 'contain', name: 'Peluche Évoli', emoji: '🦊', category: 'Pokémon', price: 3400, stock: 12, color: '#f6e9da', size: '28 cm',
    description: 'Évoli et sa collerette toute douce, en version « Fuwafuwa » extra-moelleuse du Pokémon Center.' },
  { id: 56, image: local('ronflex'), imageFit: 'contain', name: 'Peluche Ronflex', emoji: '😴', category: 'Pokémon', price: 3600, stock: 8, color: '#e2eef0', size: '30 cm',
    description: 'Le gros dormeur de Kanto, parfait comme oreiller. Il ne se réveille que pour manger.' },
  { id: 57, image: local('ectoplasma'), imageFit: 'contain', name: 'Peluche Ectoplasma', emoji: '👻', category: 'Pokémon', price: 2700, stock: 10, color: '#ece4f7', size: '20 cm',
    description: 'Le Pokémon spectre au grand sourire malicieux, de la collection All Star. Il se cache dans votre ombre… pour un câlin.' },
  { id: 58, image: local('rondoudou'), imageFit: 'contain', name: 'Peluche Rondoudou', emoji: '🎤', category: 'Pokémon', price: 2900, stock: 11, color: '#ffe3ef', size: '22 cm',
    description: 'La boule rose chanteuse, prête à vous endormir avec sa berceuse. Feutre et micro non inclus.' },
  { id: 59, image: local('salameche'), imageFit: 'contain', name: 'Peluche Salamèche', emoji: '🔥', category: 'Pokémon', price: 2700, stock: 13, color: '#ffeadb', size: '20 cm',
    description: 'Le starter Feu de Kanto, avec la flamme au bout de la queue. Elle ne brûle pas, elle réchauffe le cœur.' },

  // ----- Jeux vidéo -----
  { id: 60, image: local('kirby'), imageFit: 'contain', name: 'Peluche Kirby endormi', emoji: '⭐', category: 'Jeux vidéo', price: 3500, stock: 9, color: '#ffe6ee', size: '28 cm',
    description: 'Kirby, la petite boule rose de Dream Land, roulé en boule pour une sieste (collection Suyasuya Friend de Takara Tomy).' },

  // ----- Anime -----
  { id: 61, image: local('totoro'), imageFit: 'cover', name: 'Peluche Totoro', emoji: '🌳', category: 'Anime', price: 3800, stock: 8, color: '#e8eee4', size: '25 cm',
    description: 'Le grand esprit de la forêt de « Mon voisin Totoro » (Studio Ghibli), peluche officielle Sun Arrow au pelage tout gris.' },
  { id: 62, image: local('chopper'), imageFit: 'contain', name: 'Peluche Tony Tony Chopper', emoji: '🦌', category: 'Anime', price: 3100, stock: 10, color: '#fff0e6', size: '18 cm',
    description: 'Le médecin renne de l’équipage du Chapeau de paille (One Piece), avec son célèbre chapeau rose.' },
  { id: 63, image: local('pochita'), imageFit: 'contain', name: 'Peluche Pochita', emoji: '🪚', category: 'Anime', price: 3000, stock: 9, color: '#fff0e0', size: '20 cm',
    description: 'Le petit démon-tronçonneuse de Chainsaw Man, fidèle compagnon de Denji, en version toute ronde « Fuwakororin ».' },

  // ----- Webtoon -----
  { id: 64, image: local('igris'), imageFit: 'contain', name: 'Peluche Igris', emoji: '⚔️', category: 'Webtoon', price: 4200, stock: 6, color: '#e6e9f2', size: '23 cm',
    description: 'Le chevalier de l’ombre de Sung Jinwoo dans le webtoon « Solo Leveling », en peluche officielle Youtooz.' },

  // ===== 2e vague (30 peluches) =====
  // ----- League of Legends / Arcane (Youtooz) -----
  p(65, 'jinx', 'Peluche Jinx (Arcane)', '💥', 'League of Legends', 3900, 8, '#f0e6ff', '23 cm', 'La gâchette folle de Zaun, héroïne de la série « Arcane », avec ses longues tresses bleues. Explosive… mais toute douce.'),
  p(66, 'viktor', 'Peluche Viktor (Arcane)', '⚙️', 'League of Legends', 3900, 6, '#e8e8f0', '23 cm', 'Le génie de Zaun et son bâton, tout droit sorti de la série « Arcane ». Le Glorieux Progrès en version câline.'),

  // ----- Overwatch (Youtooz) -----
  p(67, 'reaper-raven', 'Peluche Reaper corbeau', '🐦‍⬛', 'Overwatch', 3700, 7, '#ece6f5', '23 cm', 'Reaper transformé en corbeau encapuchonné, aux yeux violets. « Meurs, meurs, meurs »… de mignonnerie.'),
  p(68, 'jetpack-cat', 'Peluche Jetpack Cat', '🐱', 'Overwatch', 3700, 9, '#fff0e0', '23 cm', 'Le chat pilote d’Overwatch 2, lunettes d’aviateur sur la tête, prêt à décoller pour sauver ses coéquipiers.'),
  p(69, 'genji-mercy', 'Duo de peluches Genji & Mercy', '🗡️', 'Overwatch', 5200, 5, '#eef3fb', '23 cm', 'Le ninja cyborg et l’ange gardien d’Overwatch, réunis dans un duo de peluches. « J’ai besoin de soins ! »'),

  // ----- Pokémon (peluches officielles Pokémon Center / San-ei / Takara Tomy) -----
  p(70, 'bulbizarre', 'Peluche Bulbizarre', '🌱', 'Pokémon', 2900, 14, '#e4f5ea', '22 cm', 'Le starter Plante de Kanto, avec son bulbe sur le dos. Il pousse bien… dans vos bras.'),
  p(71, 'carapuce', 'Peluche Carapuce', '💧', 'Pokémon', 2900, 14, '#e2f3fb', '22 cm', 'La petite tortue starter Eau de Kanto. Pistolet à O non inclus.'),
  p(72, 'psykokwak', 'Peluche Psykokwak', '🦆', 'Pokémon', 3000, 12, '#fff7d6', '22 cm', 'Le canard perpétuellement migraineux, collection « Je te choisis ! ». Il a toujours mal à la tête, mais jamais au cœur.'),
  p(73, 'mew', 'Peluche Mew', '🩷', 'Pokémon', 3200, 7, '#ffeef5', '20 cm', 'Le Pokémon fabuleux rose à la longue queue, de la collection All Star. On dit qu’il contient l’ADN de tous les Pokémon.'),
  p(74, 'mimiqui', 'Peluche Mimiqui', '🎭', 'Pokémon', 3100, 10, '#fff9df', '22 cm', 'Le Pokémon déguisé en Pikachu fait maison. Ne soulevez surtout pas son costume !'),
  p(75, 'lokhlass', 'Peluche Lokhlass', '🌊', 'Pokémon', 3300, 8, '#e3f1fb', '25 cm', 'Le gentil Pokémon transport des mers, avec sa carapace hérissée. Il vous emmène en voyage… au pays des rêves.'),
  p(76, 'togepi', 'Peluche Togepi', '🥚', 'Pokémon', 2400, 15, '#fffbe8', '12 cm', 'Le petit Pokémon dans sa coquille d’œuf colorée, version « Pokémon fit ». Il porte bonheur, paraît-il.'),
  p(77, 'tiplouf', 'Peluche Tiplouf', '🐧', 'Pokémon', 2800, 12, '#e5f0fb', '20 cm', 'Le petit pingouin starter de Sinnoh, fier et un peu têtu. Il adore qu’on lui fasse des câlins (même s’il ne l’avoue pas).'),

  // ----- Jeux vidéo -----
  p(78, 'yoshi', 'Peluche Yoshi', '🦖', 'Jeux vidéo', 3400, 11, '#e4f7e2', '28 cm', 'Le fidèle dinosaure vert de Mario (Super Mario All Star Collection). Il avale tout… sauf vos câlins.'),
  p(79, 'sonic', 'Peluche Sonic', '💨', 'Jeux vidéo', 3300, 10, '#e2edfb', '25 cm', 'Le hérisson bleu le plus rapide du monde, peluche officielle SEGA « Sonic & Friends ». Gotta go fast… dans vos bras !'),
  p(80, 'boo', 'Peluche Boo', '😝', 'Jeux vidéo', 2600, 12, '#f4f4f4', '18 cm', 'Le fantôme timide de Super Mario qui tire la langue. Il se cache quand on le regarde… mais pas quand on le serre.'),
  p(81, 'slime', 'Peluches Slimes onigiri', '🍙', 'Jeux vidéo', 2900, 9, '#eef6e6', '10 cm', 'Les Slimes de Dragon Quest déguisés en boulettes de riz, en lot sur leur feuille. Les monstres les plus mignons du JRPG.'),

  // ----- Anime -----
  p(82, 'jiji', 'Peluche Jiji (Kiki la petite sorcière)', '🐈‍⬛', 'Anime', 3400, 9, '#f2eef6', '25 cm', 'Le chat noir bavard de Kiki, avec son nœud rouge (Studio Ghibli, peluche officielle Sun Arrow).', 'cover'),
  p(83, 'calcifer', 'Peluche Calcifer (Le Château ambulant)', '🔥', 'Anime', 3600, 7, '#fff0e3', '22 cm', 'Le démon du feu qui fait marcher le château de Hauru (Studio Ghibli). Il ne réchauffe pas les œufs, mais les cœurs.', 'cover'),
  p(84, 'sans-visage', 'Peluche Sans-Visage (Le Voyage de Chihiro)', '🎭', 'Anime', 3500, 8, '#eeeeee', '22 cm', 'Le mystérieux esprit masqué du « Voyage de Chihiro » (Studio Ghibli), en peluche lestée qui tient assise.', 'cover'),
  p(85, 'luffy', 'Peluche Luffy', '👒', 'Anime', 3200, 11, '#fff3e2', '18 cm', 'Monkey D. Luffy, futur Roi des pirates, avec son chapeau de paille (One Piece, collection Mugitama’s Crew).'),
  p(86, 'gojo', 'Peluche Satoru Gojo', '🕶️', 'Anime', 3600, 9, '#eef0fb', '20 cm', 'Le sorcier le plus fort de « Jujutsu Kaisen », bandeau sur les yeux, en version FuwaPuchi pour les 5 ans de la série.'),
  p(87, 'laboon', 'Peluche Laboon', '🐋', 'Anime', 3800, 6, '#e3eef6', '23 cm', 'La baleine géante qui attend son équipage au cap des Jumeaux dans One Piece. Peluche officielle Youtooz.'),

  // ----- Webtoon -----
  p(88, 'beru', 'Peluche Beru (Solo Leveling)', '🐜', 'Webtoon', 4200, 6, '#e6e9f2', '23 cm', 'L’ancien Roi des fourmis devenu l’ombre la plus loyale de Sung Jinwoo. « Mon roi ! »'),
  p(89, 'kaisel', 'Peluche Kaisel (Solo Leveling)', '🐉', 'Webtoon', 4200, 5, '#e3eaf6', '23 cm', 'Le wyverne de l’ombre, monture volante de Sung Jinwoo dans « Solo Leveling ».'),
  p(90, 'tank', 'Peluche Tank (Solo Leveling)', '🐻', 'Webtoon', 4200, 6, '#e6e9f2', '23 cm', 'L’ours de glace devenu ombre de Sung Jinwoo. Le plus gros nounours de l’armée des ténèbres.'),
  p(91, 'iron', 'Peluche Iron (Solo Leveling)', '🛡️', 'Webtoon', 4200, 5, '#e6e9f2', '23 cm', 'Le chevalier aux cornes de l’armée des ombres de « Solo Leveling », ancien chasseur de rang A.'),
  p(92, 'mr-possum', 'Peluche Mr. Possum (Cursed Club Princess)', '🐭', 'Webtoon', 3500, 8, '#efefef', '20 cm', 'L’opossum au sourire inquiétant du webtoon « Cursed Club Princess ». Peluche officielle de la boutique WEBTOON.'),
  p(93, 'ace-goth', 'Peluche Goth (Boyfriends)', '🖤', 'Webtoon', 3500, 7, '#f1e8f6', '22 cm', 'Goth, l’un des quatre héros du webtoon « Boyfriends » de refrainbow, en édition Pride. Peluche officielle WEBTOON.'),
  p(94, 'kang-dae', 'Peluche Kang Dae (To the Stars and Back)', '⭐', 'Webtoon', 3500, 7, '#fff1e6', '22 cm', 'Le héros du webtoon « To the Stars and Back ». Peluche officielle de la boutique WEBTOON.'),

  // ===== 3e vague (97 peluches) =====
  // ----- Ours (Gund, Wild Republic, Bunnies by the Bay) -----
  p(95, 'ours-philbin', 'Ours Philbin', '🧸', 'Ours', 3900, 10, '#f3e6d4', '46 cm', 'Le grand nounours beige de Gund, au pelage ultra-doux et aux bras tout mous : le compagnon de câlins par excellence.'),
  p(96, 'ours-brun', 'Petit Ours Brun', '🐻', 'Ours', 1900, 18, '#efe2d2', '20 cm', 'Un ourson brun tout en douceur de la collection Cuddlekins, assez petit pour aller partout.'),
  p(97, 'ours-cubby', 'Ours Cubby', '🧸', 'Ours', 2400, 12, '#efe5da', '25 cm', 'Cubby, l’ourson chiné au poil bouclé de Bunnies by the Bay, idéal pour les tout-petits.'),
  p(98, 'ours-koala', 'Koala Eucalyptus', '🐨', 'Ours', 2600, 14, '#e8ecee', '30 cm', 'Un koala gris aux grandes oreilles duveteuses, accroché à vos câlins comme à son eucalyptus.'),
  p(99, 'ours-noir', 'Ours Noir Géant', '🐻‍⬛', 'Ours', 5900, 4, '#e6e1dc', '76 cm', 'Un ours noir couché XXL de la collection Cuddlekins Jumbo : parfait comme coussin de lecture.'),

  // ----- Lapins -----
  p(100, 'lapin-gund', 'Lapin Flora qui bouge les oreilles', '🐰', 'Lapins', 3800, 8, '#fbf3ea', '30 cm', 'Flora, la lapine animée de Gund : appuyez sur sa patte, elle chante et fait bouger ses oreilles !'),
  p(101, 'lapin-wild', 'Lapin de Garenne', '🐇', 'Lapins', 1900, 16, '#efe6dc', '20 cm', 'Un petit lapin brun au pelage réaliste, tout droit sorti du sous-bois (Cuddlekins).'),
  p(102, 'lapin-bbtb', 'Lapin Nibble rose', '🐰', 'Lapins', 2300, 14, '#ffe9ef', '20 cm', 'Nibble, le lapin rose pâle aux grandes oreilles tombantes de Bunnies by the Bay.'),

  // ----- Fantastique -----
  p(103, 'licorne-gund', 'Licorne Alora', '🦄', 'Fantastique', 2900, 10, '#ffeef5', '25 cm', 'Alora, la licorne rose pastel de Gund, avec sa corne dorée et sa crinière arc-en-ciel.'),
  p(104, 'licorne-wild', 'Licorne Étoilée', '🦄', 'Fantastique', 2700, 12, '#f2ecff', '30 cm', 'Une licorne blanche couchée à crinière violette, en matériaux recyclés (Ecokins).'),

  // ----- Forêt -----
  p(105, 'raton-laveur', 'Raton Laveur Câlin', '🦝', 'Forêt', 1900, 15, '#ecebea', '18 cm', 'Un petit raton laveur masqué qui s’accroche à votre bras (Hug’ems). Voleur de cœurs certifié.'),
  p(106, 'chouette', 'Grand-Duc Majestueux', '🦉', 'Forêt', 2900, 9, '#f1e7da', '30 cm', 'Un hibou grand-duc aux aigrettes dressées et aux grands yeux dorés, gardien de vos nuits.'),
  p(107, 'cerf2', 'Faon Tacheté', '🦌', 'Forêt', 1900, 13, '#f6ebde', '18 cm', 'Un bébé cerf aux taches blanches, aussi doux que timide (Hug’ems).'),
  p(108, 'ecureuil', 'Écureuil Volant', '🐿️', 'Forêt', 1900, 14, '#ebebeb', '20 cm', 'Le petit polatouche japonais aux grands yeux noirs, la mascotte la plus mignonne de la forêt.'),
  p(109, 'loup', 'Loup Gris Géant', '🐺', 'Forêt', 5900, 4, '#e9eaec', '76 cm', 'Un grand loup gris couché, au pelage réaliste (Cuddlekins Jumbo). Il hurle… de tendresse.'),

  // ----- Compagnons -----
  p(110, 'chiot-gund', 'Chiot Oh So Snuggly', '🐶', 'Compagnons', 3200, 11, '#f2efe9', '32 cm', 'Un chiot gris et crème ultra-moelleux de Gund, fait pour les gros câlins.'),
  p(111, 'chat-wild', 'Chat Noir Câlin', '🐈‍⬛', 'Compagnons', 1900, 15, '#e8e6ea', '18 cm', 'Un petit chat noir aux yeux dorés qui se cramponne à votre bras (Hug’ems). Porte-bonheur garanti.'),
  p(112, 'husky', 'Husky aux Yeux Bleus', '🐕', 'Compagnons', 2700, 10, '#eceef2', '30 cm', 'Un husky gris et blanc aux yeux bleu glacier, prêt à tirer votre traîneau de rêves.'),
  p(113, 'dalmatien2', 'Beagle Flair', '🐕', 'Compagnons', 2700, 10, '#f4ebe1', '30 cm', 'Un beagle tricolore aux longues oreilles, le meilleur ami des petits et des grands (Cuddlekins).'),

  // ----- Banquise -----
  p(114, 'phoque', 'Phoque Géant', '🦭', 'Banquise', 5900, 4, '#eceeee', '76 cm', 'Un phoque commun XXL au pelage tacheté, idéal pour faire la sieste dessus.'),
  p(115, 'renard-arctique', 'Renard Polaire', '🦊', 'Banquise', 1900, 13, '#f5f7f9', '20 cm', 'Un petit renard arctique tout blanc, camouflé dans la neige… mais pas dans vos bras.'),
  p(116, 'morse', 'Morse Moustachu', '🦭', 'Banquise', 1900, 12, '#f1e6dc', '20 cm', 'Un morse dodu avec ses défenses et sa grosse moustache. Le papy de la banquise.'),
  p(117, 'manchot-empereur', 'Manchot Empereur', '🐧', 'Banquise', 3400, 8, '#eef1f5', '38 cm', 'Un grand manchot empereur réaliste, avec sa tache orange au cou (collection Artist, recyclée).'),
  p(118, 'orque', 'Orque Câline', '🐋', 'Banquise', 2300, 11, '#eaeef2', '20 cm', 'Une orque noire et blanche qui émet son vrai chant quand on la presse (Wild Calls).'),
  p(119, 'narval', 'Narval Licorne des Mers', '🐳', 'Banquise', 2600, 11, '#e6f0f5', '30 cm', 'Le narval, licorne des mers arctiques, avec sa longue défense torsadée.'),

  // ----- Savane -----
  p(120, 'girafe', 'Girafe Mini', '🦒', 'Savane', 1800, 16, '#fbefd9', '18 cm', 'Une petite girafe aux grandes taches orange, toute douce et en fibres recyclées (Ecofuzzies).'),
  p(121, 'zebre', 'Zèbre Rayé', '🦓', 'Savane', 2700, 10, '#f1f1f1', '30 cm', 'Un zèbre aux rayures noires et blanches bien nettes. Aucun zèbre n’a les mêmes rayures !'),
  p(122, 'hippo', 'Hippopotame Géant', '🦛', 'Savane', 5900, 4, '#ecdfe4', '76 cm', 'Un hippopotame couché XXL, rond et moelleux (Cuddlekins Jumbo).'),
  p(123, 'guepard', 'Bébé Guépard', '🐆', 'Savane', 2700, 10, '#fbf0d8', '30 cm', 'Un petit guépard tacheté assis, le plus rapide de la savane… pour venir vous faire un câlin.'),
  p(124, 'rhino', 'Rhinocéros Géant', '🦏', 'Savane', 5900, 4, '#ebebeb', '76 cm', 'Un rhinocéros gris XXL avec ses deux cornes toutes douces (Cuddlekins Jumbo).'),

  // ----- Genshin Impact (boutique officielle HoYoverse) -----
  p(125, 'g-venti-fete', 'Peluche Venti – Fête des Dieux', '🍃', 'Genshin Impact', 3500, 8, '#e3f4ee', '20 cm', 'Série « Fête des Dieux » : l’Archon Anémo, barde de Mondstadt, assis en tenue de banquet.'),
  p(126, 'g-zhongli-fete', 'Peluche Zhongli – Fête des Dieux', '🪨', 'Genshin Impact', 3500, 8, '#f3e9d6', '20 cm', 'Série « Fête des Dieux » : l’Archon Géo de Liyue, élégant même en peluche.'),
  p(127, 'g-raiden-fete', 'Peluche Raiden – Fête des Dieux', '⚡', 'Genshin Impact', 3500, 7, '#ece4f7', '20 cm', 'Série « Fête des Dieux » : la Shogun Raiden, Archon Électro d’Inazuma, assise sagement.'),
  p(128, 'g-nahida-fete', 'Peluche Nahida – Fête des Dieux', '🌿', 'Genshin Impact', 3500, 8, '#eaf5e4', '20 cm', 'Série « Fête des Dieux » : la petite Archon Dendro de Sumeru, en tenue de fête.'),
  p(129, 'g-furina-fete', 'Peluche Furina – Fête des Dieux', '💧', 'Genshin Impact', 3500, 8, '#e3effb', '20 cm', 'Série « Fête des Dieux » : la star de Fontaine en tenue de gala.'),
  p(130, 'g-mavuika-fete', 'Peluche Mavuika – Fête des Dieux', '🔥', 'Genshin Impact', 3500, 7, '#ffe7dc', '20 cm', 'Série « Fête des Dieux » : l’Archon Pyro de Natlan, chapeau de feu compris.'),
  p(131, 'g-columbina-fete', 'Peluche Columbina – Fête des Dieux', '🕊️', 'Genshin Impact', 3500, 6, '#efe6f2', '20 cm', 'Série « Fête des Dieux » : la « Demoiselle » des Fatui, mystérieuse et adorable.'),
  p(132, 'g-anastasya', 'Peluche Anastasya – Fête des Dieux', '❄️', 'Genshin Impact', 3500, 6, '#e8eef6', '20 cm', 'Série « Fête des Dieux » : la Tsaritsa, Archon Cryo de Snezhnaya, en version toute douce.'),
  p(133, 'g-nicole', 'Peluche Nicole – Fête de l’Aurore', '🌌', 'Genshin Impact', 3400, 7, '#eeeaf6', '20 cm', 'Série « Fête de l’Aurore » : Nicole, en tenue d’hiver sous les aurores boréales.'),
  p(134, 'g-flins', 'Peluche Flins – Fête de l’Aurore', '🏂', 'Genshin Impact', 3400, 7, '#e6ecf6', '20 cm', 'Série « Fête de l’Aurore » : Flins et son snowboard, prêt pour la descente.'),
  p(135, 'g-arlecchino-aurore', 'Peluche Arlecchino – Fête de l’Aurore', '🩸', 'Genshin Impact', 3400, 6, '#f0e8ea', '20 cm', 'Série « Fête de l’Aurore » : la « Valet » des Fatui en bonnet et doudoune.'),
  p(136, 'g-citlali-aurore', 'Peluche Citlali – Fête de l’Aurore', '🌟', 'Genshin Impact', 3400, 7, '#f6e8f2', '20 cm', 'Série « Fête de l’Aurore » : la grand-mère de Natlan en tenue d’hiver pastel.'),
  p(137, 'g-xiao-printemps', 'Peluche Xiao – Contes de printemps', '🌀', 'Genshin Impact', 3300, 7, '#e2f1ec', '20 cm', 'Série « Contes de printemps » : l’Adepte protecteur en tenue fleurie de conte de fées.'),
  p(138, 'g-lyney-printemps', 'Peluche Lyney – Contes de printemps', '🎩', 'Genshin Impact', 3300, 7, '#f6eedf', '20 cm', 'Série « Contes de printemps » : le magicien de Fontaine et son béret.'),
  p(139, 'g-venti-printemps', 'Peluche Venti – Contes de printemps', '🌸', 'Genshin Impact', 3300, 7, '#e7f3e7', '20 cm', 'Série « Contes de printemps » : le barde de Mondstadt avec sa couronne de fleurs.'),
  p(140, 'g-mizuki', 'Peluche Tapir Mange-Rêves (Mizuki)', '💤', 'Genshin Impact', 3200, 8, '#ecf0fb', '25 cm', 'Le tapir mange-rêves de Yumemizuki Mizuki : il dévore vos cauchemars pendant que vous dormez.', 'cover'),

  // ----- Overwatch -----
  p(141, 'ow-dva', 'Peluche Lapin de D.Va', '🐰', 'Overwatch', 3700, 9, '#fdeaf3', '23 cm', 'Le célèbre lapin rose de Hana Song (D.Va), son logo emblématique, en peluche officielle Youtooz.'),
  p(142, 'ow-pachi-eu', 'Peluche Pachimari Anran', '🐙', 'Overwatch', 2800, 9, '#fbe9e4', '20 cm', 'Le Pachimari mi-onigiri mi-poulpe déguisé en Anran, nouvelle héroïne d’Overwatch (boutique Blizzard).'),

  // ----- League of Legends (boutique officielle Riot Games) -----
  p(143, 'lol-amumu', 'Peluche Amumu', '😢', 'League of Legends', 3300, 9, '#e7f4e4', '22 cm', 'La momie triste de Shurima qui cherche juste un ami. Faites-lui un câlin, il en a besoin !'),
  p(144, 'lol-galio', 'Peluche Bébé Galio', '🗿', 'League of Legends', 3300, 8, '#f6ece0', '22 cm', 'Le colosse de Demacia en version bébé, avec ses petites ailes. Beaucoup moins lourd que l’original.'),
  p(145, 'lol-poppy', 'Peluche Poppy', '🔨', 'League of Legends', 3300, 8, '#fbe9ee', '22 cm', 'La yordle gardienne du marteau, avec ses grandes couettes. Petite mais costaude !'),
  p(146, 'lol-urf', 'Peluche Urf Dowsie', '🥄', 'League of Legends', 3200, 8, '#f3ece4', '22 cm', 'Urf le lamantin, héros du mode de jeu le plus fou de League of Legends, en version Dowsie.', 'cover'),
  p(147, 'lol-carapateur', 'Peluche Carapateur (Scuttle Crab)', '🦀', 'League of Legends', 3000, 10, '#e2f2ef', '24 cm', 'Le crabe de la rivière de la Faille de l’invocateur. Toujours en train de fuir… sauf vos bras.'),
  p(148, 'lol-nashor', 'Peluche Baron Nashor', '🐛', 'League of Legends', 3900, 6, '#ece6f5', '25 cm', 'Le monstre épique de la Faille, en version câline. Le buff le plus doux du jeu.'),
  p(149, 'lol-gnar', 'Peluche Gnar', '🦴', 'League of Legends', 3300, 8, '#fdeedd', '22 cm', 'Le yordle préhistorique et son boomerang, avant qu’il ne se mette en colère… GNAR !'),
  p(150, 'lol-yuumi', 'Peluche Yuumi', '📖', 'League of Legends', 3300, 9, '#f2e9fb', '20 cm', 'Le chat magique et son livre, qui adore s’accrocher à ses alliés (et à vous).'),
  p(151, 'lol-isha', 'Peluche Isha (Arcane)', '🎒', 'League of Legends', 3900, 7, '#e8eef6', '23 cm', 'Isha, la petite protégée de Jinx dans la saison 2 d’« Arcane », en peluche officielle Youtooz.'),

  // ----- Pokémon -----
  p(152, 'pk-dracaufeu', 'Peluche Dracaufeu', '🐉', 'Pokémon', 3900, 8, '#ffe9d8', '30 cm', 'L’évolution finale de Salamèche, ailes déployées et flamme au bout de la queue (Pokémon Center).'),
  p(153, 'pk-lucario', 'Peluche Lucario', '🔷', 'Pokémon', 2700, 10, '#e3ecfb', '15 cm', 'Le Pokémon Aura de Sinnoh, en version « Pokémon fit » du Pokémon Center.'),
  p(154, 'pk-dracolosse', 'Peluche Dracolosse', '🐲', 'Pokémon', 2900, 10, '#fff1d6', '22 cm', 'Le gentil dragon orange qui fait le tour du monde en 16 heures (collection All Star).'),
  p(155, 'pk-magicarpe', 'Peluche Magicarpe', '🐟', 'Pokémon', 2400, 14, '#ffe5dc', '15 cm', 'Le Pokémon le plus faible du monde… qui deviendra un jour Léviator. Trempette !'),
  p(156, 'pk-goupix', 'Peluche Goupix d’Alola', '❄️', 'Pokémon', 3000, 10, '#eef3fb', '22 cm', 'La forme glacée de Goupix, au pelage bleu-blanc tout doux (collection « Je te choisis ! »).'),
  p(157, 'pk-pichu', 'Peluche Pichu', '⚡', 'Pokémon', 2600, 13, '#fbfbd9', '18 cm', 'Le bébé de Pikachu, avec ses oreilles bordées de noir (collection All Star).'),
  p(158, 'pk-metamorph', 'Peluche Métamorph', '🫠', 'Pokémon', 2600, 13, '#efe6f7', '18 cm', 'La boule de gelée violette qui peut se transformer en n’importe quoi… même en oreiller.'),
  p(159, 'pk-nymphali', 'Peluche Nymphali', '🎀', 'Pokémon', 3600, 9, '#fdeaf2', '28 cm', 'L’évolution Fée d’Évoli, avec ses rubans, en version « Fuwafuwa » extra-moelleuse.'),
  p(160, 'pk-ptiravi', 'Peluche Goinfrex', '🍙', 'Pokémon', 2700, 10, '#e4ecf2', '15 cm', 'Le bébé de Ronflex, toujours affamé (version « Pokémon fit »).'),
  p(161, 'pk-mentali', 'Peluche Mentali', '🔮', 'Pokémon', 2700, 10, '#f6e8f6', '15 cm', 'L’évolution Psy d’Évoli, avec sa gemme rouge sur le front (version « Pokémon fit »).'),

  // ----- Jeux vidéo -----
  p(162, 'jv-mario', 'Peluche Mario', '🍄', 'Jeux vidéo', 3400, 12, '#ffe5e3', '30 cm', 'Le plombier le plus célèbre du monde, casquette rouge et salopette bleue (Super Mario All Star).'),
  p(163, 'jv-luigi', 'Peluche Luigi effrayé', '👻', 'Jeux vidéo', 3400, 9, '#e4f4e2', '22 cm', 'Luigi et son aspirateur Ectoblast, tout tremblant (Luigi’s Mansion 2 HD).'),
  p(164, 'jv-toad', 'Peluche Toad en kart', '🏎️', 'Jeux vidéo', 3200, 9, '#fff0ef', '20 cm', 'Toad au volant de son kart, tout droit sorti de Mario Kart World.'),
  p(165, 'jv-waddle', 'Peluche Waddle Dee endormi', '😴', 'Jeux vidéo', 3500, 8, '#ffe8dc', '28 cm', 'Le fidèle compagnon de Kirby, roulé en boule pour la sieste (Suyasuya Friend).'),
  p(166, 'jv-pikmin', 'Peluche Pikmin jaune', '🌼', 'Jeux vidéo', 2500, 12, '#fffbd9', '18 cm', 'Le Pikmin jaune aux grandes oreilles et sa fleur sur la tête (Pikmin All Star).', 'cover'),
  p(167, 'jv-tails', 'Peluche Tails', '🦊', 'Jeux vidéo', 2800, 10, '#fff2db', '20 cm', 'Le petit renard à deux queues, meilleur ami de Sonic (Sonic All Star Collection).'),
  p(168, 'jv-metamorph-slime', 'Peluche Slime de Métal', '🔘', 'Jeux vidéo', 2800, 10, '#eceef1', '18 cm', 'Le Slime de Métal de Dragon Quest, le monstre le plus rare et le plus rapide… à câliner.'),

  // ----- Anime -----
  p(169, 'an-chatbus', 'Peluche Chatbus (Totoro)', '🚌', 'Anime', 3900, 7, '#f6ebdc', '25 cm', 'Le chat-autobus à douze pattes de « Mon voisin Totoro » (Studio Ghibli, Sun Arrow).', 'cover'),
  p(170, 'an-chiikawa2', 'Peluche Chiikawa x Pompompurin', '🍮', 'Anime', 3000, 10, '#fff6d6', '20 cm', 'Chiikawa, la petite créature de l’anime du même nom, déguisée en Pompompurin de Sanrio.'),
  p(171, 'an-hachiware2', 'Peluche Hachiware en pyjama', '🐱', 'Anime', 3000, 10, '#e2f2fb', '20 cm', 'Hachiware, le chat optimiste de « Chiikawa », dans son pyjama bleu tout doux (Bandai).'),
  p(172, 'an-kodama', 'Peluche Kodama (Princesse Mononoké)', '🌲', 'Anime', 2400, 12, '#f3f6f1', '12 cm', 'Le petit esprit de la forêt de « Princesse Mononoké », lesté pour tenir assis (Studio Ghibli).'),
  p(173, 'an-rem2', 'Peluche Rem (Re:Zero)', '💙', 'Anime', 3200, 8, '#e6eefb', '20 cm', 'Rem, la servante aux cheveux bleus de « Re:Zero », en version Chocopuni de Good Smile Company.'),
  p(174, 'an-tanjiro2', 'Peluche Tanjiro (Demon Slayer)', '🗡️', 'Anime', 3100, 9, '#e4f2ea', '20 cm', 'Tanjiro Kamado et son haori à damier vert, héros de « Demon Slayer », en version chibi.'),

  // ----- Webtoon (boutique officielle WEBTOON) -----
  p(175, 'wt-abby', 'Peluche Abby endormie (Purring)', '😺', 'Webtoon', 3600, 7, '#f6f1ee', '25 cm', 'La chatte Abby, toute endormie, dans la collection « Purring Plush » de l’artiste Jinyoung.', 'cover'),
  p(176, 'wt-shnee', 'Peluche Shnee (City of Blank)', '🐕', 'Webtoon', 3500, 8, '#f3ece4', '22 cm', 'Shnee, le chien noir et feu du webtoon « City of Blank ».'),
  p(177, 'wt-rex', 'Peluche Rex (City of Blank)', '💀', 'Webtoon', 3500, 7, '#ebe9f0', '22 cm', 'Rex, le mystérieux héros masqué du webtoon « City of Blank ».'),
  p(178, 'wt-jock', 'Peluche Jock (Boyfriends)', '🏈', 'Webtoon', 3500, 8, '#e8eefb', '22 cm', 'Jock, le sportif au grand cœur du webtoon « Boyfriends », en édition Pride.'),
  p(179, 'wt-prep', 'Peluche Prep (Boyfriends)', '👔', 'Webtoon', 3500, 8, '#eef6fb', '22 cm', 'Prep, le garçon chic et adorable du webtoon « Boyfriends ».'),
  p(180, 'wt-nerd', 'Peluche Nerd (Boyfriends)', '🤓', 'Webtoon', 3500, 8, '#fbe9ef', '22 cm', 'Nerd, le geek aux cheveux roses et aux grandes lunettes du webtoon « Boyfriends ».'),
  p(181, 'wt-goth', 'Peluche Goth classique (Boyfriends)', '🖤', 'Webtoon', 3500, 8, '#ece8f2', '22 cm', 'Goth, le ténébreux aux cheveux violets du webtoon « Boyfriends », en tenue classique.'),
  p(182, 'wt-emile', 'Peluche Emile (Blades of Furry)', '🦌', 'Webtoon', 3500, 7, '#fbece2', '22 cm', 'Emile, le cerf patineur du webtoon sportif « Blades of Furry ».'),
  p(183, 'wt-radu', 'Peluche Radu (Blades of Furry)', '🐺', 'Webtoon', 3500, 7, '#ede7e4', '22 cm', 'Radu, le loup rival sur la glace dans « Blades of Furry ».'),
  p(184, 'wt-camille', 'Peluche Camille (Muted)', '🌹', 'Webtoon', 3500, 7, '#f6e8ea', '22 cm', 'Camille, l’héroïne aux cheveux rouges du webtoon fantastique « Muted ».'),
  p(185, 'wt-patrick', 'Peluche Patrick Gong (The Kiss Bet)', '😁', 'Webtoon', 3500, 7, '#fde9e6', '22 cm', 'Patrick Gong, le charmeur du webtoon romantique « The Kiss Bet ».'),
  p(186, 'wt-piggy', 'Peluche Mr Piggy (The Kiss Bet)', '🐷', 'Webtoon', 3200, 9, '#ffe9ee', '20 cm', 'Mr Piggy, le cochon rose tout rond avec son nœud papillon, mascotte de « The Kiss Bet ».'),
  p(187, 'wt-eve', 'Peluche Eve Mayari (Eaternal Nocturnal)', '🌙', 'Webtoon', 3500, 7, '#eef3e6', '22 cm', 'Eve Mayari, l’héroïne au bonnet du webtoon « Eaternal Nocturnal ».'),
  p(188, 'wt-dae', 'Peluche Dae-Lee (Eaternal Nocturnal)', '🦇', 'Webtoon', 3500, 7, '#fdeee4', '22 cm', 'Dae-Lee, le vampire roux du webtoon « Eaternal Nocturnal ».'),
  p(189, 'wt-sushi', 'Peluche Sushi le requin', '🦈', 'Webtoon', 3200, 9, '#e9eef2', '22 cm', 'Sushi, le petit requin du webtoon « Love Advice from the Great Duke of Hell ».'),
  p(190, 'wt-cosmo', 'Peluche Cosmo (Down to Earth)', '🐈', 'Webtoon', 3500, 7, '#efe6f2', '22 cm', 'Cosmo, le chat violet extraterrestre du webtoon « Down to Earth ».'),
  p(191, 'wt-boseon', 'Peluche Bo Seon (To the Stars and Back)', '🌠', 'Webtoon', 3500, 7, '#fff1e6', '22 cm', 'Bo Seon, l’autre héros du webtoon « To the Stars and Back ».'),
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
