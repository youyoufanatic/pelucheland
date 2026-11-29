-- =====================================================================
-- PelucheLand — données de départ (seed)
-- Généré automatiquement depuis la base de démo du frontend.
-- 48 peluches + 2 comptes de démonstration.
-- À exécuter APRÈS schema.sql, sur la base PRINCIPALE uniquement
-- (la réplique reçoit les données par la réplication).
-- =====================================================================

BEGIN;

-- Comptes de démonstration (mots de passe hachés en bcrypt par pgcrypto)
--   admin  / admin123   (rôle admin)
--   client / client123  (rôle client)
INSERT INTO users (username, password_hash, full_name, role) VALUES
  ('admin',  crypt('admin123',  gen_salt('bf', 10)), 'Administrateur', 'admin'),
  ('client', crypt('client123', gen_salt('bf', 10)), 'Client Démo',    'client');

-- Catalogue
INSERT INTO products (id, name, description, price, stock, category, emoji, color, size, image, image_fit) VALUES
  (1, 'Ours Câlin Caramel', 'Le grand classique : un ourson tout doux au pelage caramel, parfait pour les câlins du soir.', 2500, 15, 'Ours', '🧸', '#f6d1a8', '30 cm', 'https://images.unsplash.com/photo-1562040506-a9b32cb51b94?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (2, 'Lapin Guimauve', 'Un lapin aux longues oreilles moelleuses, aussi doux qu’une guimauve.', 1900, 20, 'Lapins', '🐰', '#ffd6e7', '25 cm', 'https://images.unsplash.com/photo-1652636347412-46f47856f540?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (3, 'Licorne Arc-en-ciel', 'Crinière multicolore et corne dorée scintillante : la peluche magique par excellence.', 3200, 8, 'Fantastique', '🦄', '#e3d7ff', '35 cm', 'https://images.unsplash.com/photo-1564470939458-1289338e2d85?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (4, 'Panda Bambou', 'Un panda paisible qui adore les siestes. Livré avec sa petite feuille de bambou.', 2800, 12, 'Ours', '🐼', '#e5f0e5', '30 cm', 'https://images.unsplash.com/photo-1550388341-21d97fac0218?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (5, 'Renard Malicieux', 'Un renard roux à la queue touffue, compagnon idéal pour les aventures en forêt.', 2200, 10, 'Forêt', '🦊', '#ffd9c2', '28 cm', 'https://images.unsplash.com/photo-1778552926977-03f33a19ad4c?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (6, 'Chiot Toufou', 'Oreilles tombantes et regard tendre : le meilleur ami des petits et des grands.', 2100, 18, 'Compagnons', '🐶', '#f5e6d3', '26 cm', 'https://images.unsplash.com/photo-1751110750385-03a586815aec?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (7, 'Chaton Moustache', 'Un chaton ronronnant (en silence) avec de jolies moustaches brodées.', 2000, 16, 'Compagnons', '🐱', '#fff0c9', '24 cm', 'https://images.unsplash.com/photo-1625773987755-9929a8d19d10?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (8, 'Pingouin Glaçon', 'Petit pingouin rondouillard qui garde la fraîcheur… et beaucoup de douceur.', 1700, 14, 'Banquise', '🐧', '#d6ecff', '22 cm', 'https://images.unsplash.com/photo-1779433755935-991480f06b98?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (9, 'Hérisson Piquant', 'Ses piquants sont en velours tout doux : le seul hérisson qu’on peut serrer très fort.', 2600, 6, 'Forêt', '🦔', '#efe4d6', '22 cm', 'https://images.unsplash.com/photo-1769072385063-f9662633291e?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (10, 'Lion Crinière d’Or', 'Le roi de la savane, version extra-moelleuse, avec une crinière toute bouclée.', 3000, 9, 'Savane', '🦁', '#ffe3a3', '32 cm', 'https://images.unsplash.com/photo-1770394944299-586179c6c25c?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (11, 'Grenouille Rigolo', 'Une grenouille souriante aux grandes pattes, idéale pour les tout-petits.', 1500, 22, 'Forêt', '🐸', '#d4f5d0', '20 cm', 'https://images.unsplash.com/photo-1736125837202-61555093b5a7?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (12, 'Dragon Douillet', 'Un dragon aux petites ailes en velours. Ne crache que des bisous.', 3900, 5, 'Fantastique', '🐉', '#cdf3ea', '40 cm', 'https://images.unsplash.com/photo-1751510984916-5b6a12f5eb18?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (13, 'Ours Polaire Neige', 'Blanc comme la neige et chaud comme une couverture : l’ours polaire tout câlin.', 3400, 7, 'Banquise', '🐻‍❄️', '#eef6ff', '35 cm', 'https://images.unsplash.com/photo-1575205346335-04dd07f0cc25?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (14, 'Éléphant Pistache', 'Grandes oreilles et petite trompe : un éléphant qui n’oublie jamais un câlin.', 2700, 11, 'Savane', '🐘', '#dfe9e0', '29 cm', 'https://images.unsplash.com/photo-1763666964780-b91facdfb8d5?w=800&h=600&fit=crop&auto=format&q=75', 'cover'),
  (15, 'Peluche Paimon', 'La fidèle compagne de voyage du Voyageur, avec sa couronne étoilée et sa cape bleu nuit. Très bavarde… mais très douce.', 3500, 10, 'Genshin Impact', '✨', '#e6efff', '25 cm', 'images/peluches/paimon.jpg', 'cover'),
  (16, 'Peluche Klee', 'La petite Chevalière Étincelante de Mondstadt, avec son chapeau rouge et son sac à dos Dodoco. Garantie sans explosion !', 2200, 8, 'Genshin Impact', '💣', '#ffdcd4', '15 cm (porte-clés)', 'images/peluches/klee.jpg', 'cover'),
  (17, 'Peluche Hu Tao', 'La 77e directrice du funérarium Wangsheng, chapeau à fleur de prunier et petit fantôme Boo Tao inclus.', 2200, 6, 'Genshin Impact', '👻', '#f5d5d5', '15 cm (porte-clés)', 'images/peluches/hu-tao.jpg', 'cover'),
  (18, 'Peluche Zhongli', 'Le consultant élégant de Liyue, en manteau brun et or. Aussi solide qu’un contrat… et aussi moelleux qu’un oreiller.', 2400, 5, 'Genshin Impact', '🪨', '#f1e3c8', '14 cm (porte-clés)', 'images/peluches/zhongli.jpg', 'cover'),
  (19, 'Peluche Paimon Dieu de la Fortune', 'Édition spéciale Nouvel An lunaire : Paimon en tenue rouge et or de petite divinité de la fortune. Porte-bonheur garanti !', 3900, 7, 'Genshin Impact', '🧧', '#ffe0d6', '28 cm', 'images/peluches/paimon-fortune.jpg', 'cover'),
  (20, 'Figurine Doomfist (Funko Pop)', 'Akande Ogundimu, le Poing de la Fatalité d’Overwatch, en figurine Funko Pop! officielle n° 351, avec son énorme gantelet. Livrée dans sa boîte collector.', 2500, 6, 'Overwatch', '👊', '#ffffff', '9,5 cm', 'images/peluches/doomfist.jpg', 'contain'),
  (21, 'Peluche Kaya', 'Kaya, la mystérieuse servante du château dans le webtoon « The Spark in Your Eyes » de MURO. Derrière son sourire doux se cache la Sorcière du Soleil… (Visuel : illustration officielle du webtoon.)', 3700, 6, 'Webtoon', '☀️', '#ffeccc', '28 cm', 'images/peluches/kaya.jpg', 'cover'),
  (22, 'Peluche Venti assis', 'Série « Festin des Dieux » : l’Archon Anemo de Mondstadt, béret fleuri et lyre, assis sagement.', 4600, 8, 'Genshin Impact', '🌪️', '#dff5ef', '20 cm', 'images/peluches/venti.jpg', 'contain'),
  (23, 'Peluche Raiden Shogun assise', 'Série « Festin des Dieux » : l’Archon Electro d’Inazuma en kimono violet, version toute douce de l’Éternité.', 4600, 6, 'Genshin Impact', '⚡', '#ece2fb', '20 cm', 'images/peluches/raiden.jpg', 'contain'),
  (24, 'Peluche Nahida assise', 'Série « Festin des Dieux » : la petite Archon Dendro de Sumeru, aussi sage que câline.', 4600, 9, 'Genshin Impact', '🌿', '#e6f5df', '20 cm', 'images/peluches/nahida.jpg', 'contain'),
  (25, 'Peluche Furina assise', 'Série « Festin des Dieux » : la star de Fontaine en haut-de-forme et costume bleu, prête pour son prochain spectacle.', 4600, 7, 'Genshin Impact', '💧', '#dcecff', '20 cm', 'images/peluches/furina.jpg', 'contain'),
  (26, 'Peluche Mavuika assise', 'Série « Festin des Dieux » : l’Archon Pyro de Natlan, cheveux de feu et lunettes de motarde.', 4600, 5, 'Genshin Impact', '🔥', '#ffe0d2', '20 cm', 'images/peluches/mavuika.jpg', 'contain'),
  (27, 'Peluche Yoimiya', 'Série « Fête de la mi-été » : la reine des feux d’artifice d’Inazuma avec sa planche de surf.', 2500, 10, 'Genshin Impact', '🎆', '#ffe6cc', '15 cm', 'images/peluches/yoimiya.jpg', 'contain'),
  (28, 'Peluche Wriothesley', 'Série « Fête de la mi-été » : le duc de la forteresse de Méropide, en tenue de plage.', 2500, 8, 'Genshin Impact', '❄️', '#e3e8f2', '15 cm', 'images/peluches/wriothesley.jpg', 'contain'),
  (29, 'Peluche Kinich', 'Série « Fête de la mi-été » : le chasseur de Natlan et sa planche, version vacances.', 2500, 9, 'Genshin Impact', '🦎', '#e2f3df', '15 cm', 'images/peluches/kinich.jpg', 'contain'),
  (30, 'Peluche Citlali', 'Série « Rêverie d’Immernachtreich » : la grand-mère sorcière de Natlan en robe gothique.', 3200, 7, 'Genshin Impact', '🌙', '#f3e4fb', '20 cm', 'images/peluches/citlali.jpg', 'contain'),
  (31, 'Peluche Arlecchino', 'Série « Rêverie d’Immernachtreich » : « le Valet », Exécutrice des Fatui, en version adorable.', 3200, 6, 'Genshin Impact', '🩸', '#f1e3e3', '20 cm', 'images/peluches/arlecchino.jpg', 'contain'),
  (32, 'Peluche Wanderer (Vagabond)', 'Série « Rêverie d’Immernachtreich » : le Vagabond et son grand chapeau, en costume de conte.', 3200, 8, 'Genshin Impact', '🍃', '#e4e9fb', '20 cm', 'images/peluches/wanderer.jpg', 'contain'),
  (33, 'Peluche Tartaglia (Childe)', 'Série « Hiver tranquille » : le Onzième des Exécuteurs Fatui en tenue d’hiver bien chaude.', 3200, 7, 'Genshin Impact', '🌊', '#ffe9d8', '20 cm', 'images/peluches/tartaglia.jpg', 'contain'),
  (34, 'Peluche Kaedehara Kazuha', 'Série « Hiver tranquille » : le samouraï vagabond d’Inazuma, bonnet et écharpe compris.', 3200, 7, 'Genshin Impact', '🍁', '#fbe7e2', '20 cm', 'images/peluches/kazuha.jpg', 'contain'),
  (35, 'Peluche Xiao', 'Série « Doux murmures de rêve » : l’Adepte protecteur de Liyue, enfin prêt à dormir.', 3000, 9, 'Genshin Impact', '🌀', '#def3ec', '20 cm', 'images/peluches/xiao.jpg', 'contain'),
  (36, 'Peluche Kamisato Ayato', 'Série « Doux murmures de rêve » : le chef du clan Kamisato en pyjama.', 3000, 6, 'Genshin Impact', '🌸', '#e1f0fb', '20 cm', 'images/peluches/ayato.jpg', 'contain'),
  (37, 'Peluche Tighnari', 'Série « Doux murmures de rêve » : le garde forestier de Sumeru et ses grandes oreilles de fennec.', 3000, 8, 'Genshin Impact', '🦊', '#e4f4df', '20 cm', 'images/peluches/tighnari.jpg', 'contain'),
  (38, 'Peluche Neuvillette', 'Série « Doux murmures de rêve » : le Iudex de Fontaine, version nuit étoilée.', 3000, 6, 'Genshin Impact', '🐉', '#e3ecfb', '20 cm', 'images/peluches/neuvillette.jpg', 'contain'),
  (39, 'Peluche Lyney', 'Série « Contes de printemps » : le magicien de Fontaine en tenue fleurie, chapeau compris.', 3200, 7, 'Genshin Impact', '🎩', '#f6ead9', '20 cm', 'images/peluches/lyney.jpg', 'contain'),
  (40, 'Peluche Sandrone assise', 'La « Marionnette », Septième des Exécuteurs Fatui, en grande peluche assise.', 4900, 4, 'Genshin Impact', '⚙️', '#efe3d6', '25 cm', 'images/peluches/sandrone.jpg', 'cover'),
  (41, 'Peluche Columbina assise', 'Série « Une promesse tenue » : la « Demoiselle », Troisième des Exécuteurs Fatui.', 4300, 5, 'Genshin Impact', '🕊️', '#e2e6fb', '25 cm', 'images/peluches/columbina.jpg', 'cover'),
  (42, 'Peluche Skirk assise', 'La mystérieuse maîtresse de Tartaglia venue de l’Abîme, en grande peluche assise.', 4300, 5, 'Genshin Impact', '✴️', '#e9e6f5', '25 cm', 'images/peluches/skirk.jpg', 'contain'),
  (43, 'Peluche Sanglier-champignon', 'Le gros sanglier couvert de mousse et de champignons de Sumeru. Très doux, pas du tout sauvage.', 3300, 10, 'Genshin Impact', '🍄', '#e6f2d9', '25 cm', 'images/peluches/shroomboar.jpg', 'cover'),
  (44, 'Peluche Gardien des ruines', 'Le célèbre automate de Khaenri’ah en version rembourrée : il ne lance plus de missiles, seulement des câlins.', 2300, 12, 'Genshin Impact', '🤖', '#efe7dc', '20 cm', 'images/peluches/ruin-guard.jpg', 'contain'),
  (45, 'Peluche Bébé Yumkasaurus', 'Un bébé saurien de Natlan tout vert, aussi agile dans les arbres que dans vos bras.', 3800, 9, 'Genshin Impact', '🦖', '#e5f6e0', '22 cm', 'images/peluches/yumkasaurus.jpg', 'contain'),
  (46, 'Peluche Durin endormi', 'Le petit dragon de l’histoire, roulé en boule et profondément endormi.', 4300, 5, 'Genshin Impact', '🐲', '#ece4f6', '30 cm', 'images/peluches/durin.jpg', 'contain'),
  (47, 'Peluche Lapin de lune (Yaoyao)', 'Le lapin de jade de Yaoyao, parfumé et tout moelleux, avec ses longues oreilles jaunes.', 2900, 11, 'Genshin Impact', '🐇', '#fff4cf', '25 cm', 'images/peluches/yaoyao-lapin.jpg', 'contain'),
  (48, 'Peluche Cacucu parlante', 'Le petit oiseau rose de Natlan : appuyez sur son ventre pour entendre sa voix !', 3100, 8, 'Genshin Impact', '🐦', '#ffe1e8', '18 cm', 'images/peluches/cacucu.jpg', 'cover');

COMMIT;

-- Vérification rapide :
--   SELECT category, count(*), sum(stock) FROM products GROUP BY category ORDER BY 1;
