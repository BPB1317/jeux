// La Grille de Noël : questions préparées à l'avance (KÉVIN JOUE : ne pas ouvrir ce fichier avant le 25).
//
// 63 cases : 6 questions par personne (2 faciles, 2 moyennes, 2 difficiles) et 9 de culture générale (3 de chaque).
// Chaque question : [difficulté, passion, question, réponse]. La réponse se donne à voix haute.
// « prenom » doit être identique à celui de PRENOMS dans regles.js. Les questions qui manquent deviennent des cases « à venir ».
//
// Une question dont la réponse n'est pas sûre est remplacée, jamais gardée.

const F = 'facile', M = 'moyen', D = 'difficile';

export const GRILLE = [
    // Elena (13 ans) : un cran plus accessible, sans être évident
    { prenom: 'Elena', passions: ['Les chats', 'La Reine des neiges'], questions: [
        [F, 'Les chats', 'Quand un chat vient vers toi la queue dressée bien droite, qu\'est-ce que ça veut dire ?', 'Il est content de te voir (il te salue, il est en confiance)'],
        [M, 'Les chats', 'Pourquoi un chat se frotte-t-il la tête et les joues contre tes jambes ?', 'Pour déposer son odeur et te marquer (glandes des joues)'],
        [D, 'Les chats', 'Un chat fait ses griffes sur le canapé : combien de griffes a-t-il en tout, pattes avant et arrière ?', '18 (5 à chaque patte avant, 4 à chaque patte arrière)'],
        [F, 'La Reine des neiges', 'Comment s\'appelle le renne de Kristoff ?', 'Sven'],
        [M, 'La Reine des neiges', 'Dans La Reine des neiges 2, comment s\'appelle la petite salamandre, l\'esprit du feu ?', 'Bruni'],
        [D, 'La Reine des neiges', 'Dans La Reine des neiges 2, comment s\'appelle la rivière magique « qui sait tout du passé », qu\'Elsa finit par trouver ?', 'Ahtohallan']
    ] },
    { prenom: 'Maïdie', passions: ['Vatel', 'Le maquillage'], questions: [
        [F, 'Vatel', 'Dans quel grand secteur les écoles Vatel forment-elles leurs étudiants ?', "L'hôtellerie (hôtellerie-restauration et tourisme)"],
        [M, 'Vatel', 'Dans quelle ville a ouvert la toute première école Vatel, en 1981 ?', 'Paris'],
        [D, 'Vatel', 'Comment s\'appelait le fondateur du groupe Vatel ?', 'Alain Sebban'],
        [F, 'Le maquillage', 'Comment s\'appelle la technique qui consiste à sculpter le visage avec une teinte plus foncée, sous les pommettes par exemple ?', 'Le contouring (contour)'],
        [M, 'Le maquillage', 'Quelle chanteuse a lancé la marque de maquillage Fenty Beauty, en 2017 ?', 'Rihanna'],
        [D, 'Le maquillage', 'Comment s\'appelle la technique où l\'on laisse « cuire » une couche de poudre libre sur la peau quelques minutes, avant de l\'épousseter ?', 'Le baking']
    ] },
    { prenom: 'Timothé', passions: ['PSG depuis 2020', 'FC Dombes Bresse'], questions: [
        [F, 'PSG depuis 2020', 'Contre quel club le PSG a-t-il gagné sa première Ligue des champions, en 2025 ?', "L'Inter Milan (5-0)"],
        [M, 'PSG depuis 2020', 'En finale de la Ligue des champions 2020, quel joueur formé au PSG marque le seul but du match pour le Bayern ?', 'Kingsley Coman'],
        [D, 'PSG depuis 2020', 'Qui marque le cinquième et dernier but du PSG en finale de la Ligue des champions 2025 ?', 'Senny Mayulu'],
        // Sources : le site du club (fcdombesbresse.com) et sa fiche FFF
        [F, 'FC Dombes Bresse', 'Quelles sont les couleurs du FC Dombes Bresse ?', 'Rouge et noir'],
        [M, 'FC Dombes Bresse', 'Le FC Dombes Bresse réunit Châtillon-sur-Chalaronne, Neuville-les-Dames et une troisième commune : laquelle ?', 'Saint-Trivier-sur-Moignans'],
        [D, 'FC Dombes Bresse', 'Le stade de Saint-Trivier-sur-Moignans porte le nom d\'un résistant tombé en 1944 : lequel ?', 'Claudius Joinin']
    ] },
    { prenom: 'Kévin', passions: ['Capitales du monde', 'NBA'], questions: [
        [F, 'Capitales du monde', 'Quelle est la capitale du Canada ?', 'Ottawa'],
        [M, 'Capitales du monde', 'Quelle est la capitale du Kazakhstan ?', 'Astana'],
        [D, 'Capitales du monde', 'Quelle est la capitale des Palaos, un archipel du Pacifique ?', 'Ngerulmud (dans l\'État de Melekeok)'],
        [F, 'NBA', 'Dans quelle équipe NBA joue Victor Wembanyama ?', 'Les Spurs de San Antonio'],
        [M, 'NBA', 'Quelle équipe a remporté le titre NBA en juin 2026 ?', 'Les Knicks de New York'],
        [D, 'NBA', 'Quel joueur de Boston a été élu MVP des Finales NBA 2024 ?', 'Jaylen Brown']
    ] },
    { prenom: 'Nelly', passions: ['Friends', 'Techniques de cuisine'], questions: [
        [F, 'Friends', 'Comment s\'appelle le café où se retrouvent les six amis de Friends ?', 'Le Central Perk'],
        [M, 'Friends', 'Comment s\'appelle le singe de Ross ?', 'Marcel'],
        [D, 'Friends', 'Quel est le deuxième prénom de Chandler, qu\'il déteste ?', 'Muriel'],
        [F, 'Techniques de cuisine', 'Comment s\'appelle un œuf cuit sans sa coquille, en le cassant dans une eau frémissante ?', 'Un œuf poché (pocher)'],
        [M, 'Techniques de cuisine', 'Comment appelle-t-on la découpe des légumes en très fins bâtonnets ?', 'La julienne'],
        [D, 'Techniques de cuisine', 'Comment s\'appelle le mélange de beurre fondu et de farine cuits ensemble, base de la béchamel ?', 'Un roux']
    ] },
    { prenom: 'Aurélie', passions: ['Christophe Maé', 'La compta'], questions: [
        [F, 'Christophe Maé', 'Quelle comédie musicale a révélé Christophe Maé au grand public ?', 'Le Roi Soleil'],
        [M, 'Christophe Maé', 'Quel est le titre de son premier album solo, sorti en 2007 ?', '« Mon paradis »'],
        [D, 'Christophe Maé', 'Dans quelle ville du Vaucluse Christophe Maé est-il né ?', 'Carpentras'],
        [F, 'La compta', 'Que veulent dire les trois lettres « TVA » ?', 'Taxe sur la valeur ajoutée'],
        [M, 'La compta', 'Dans le plan comptable général, quel est le numéro de la classe des charges ?', 'La classe 6'],
        [D, 'La compta', 'Dans le plan comptable général, à quoi sert le compte 455 ?', 'Aux comptes courants d\'associés']
    ] },
    { prenom: 'Romain', passions: ['La chasse', 'Neuville-les-Dames'], questions: [
        [F, 'La chasse', 'Quel mot dit-on de quelqu\'un qui rentre de la chasse sans rien ?', 'Bredouille'],
        [M, 'La chasse', 'Comment s\'appelle la femelle du chevreuil ?', 'La chevrette'],
        [D, 'La chasse', 'Quel nom porte la chasse à la bécasse à l\'affût, au crépuscule, à la saison des amours ?', 'La croule'],
        [F, 'Neuville-les-Dames', 'À quel saint est dédiée l\'église de Neuville-les-Dames ?', 'Saint Maurice'],
        [M, 'Neuville-les-Dames', 'Qui étaient les « Dames » de Neuville-les-Dames ?', 'Des chanoinesses nobles (des religieuses)'],
        [D, 'Neuville-les-Dames', 'Quel nom la commune a-t-elle porté pendant la Révolution ?', 'Neuville-sur-Renon']
    ] },
    { prenom: 'Jean-Mi', passions: ['OM années 90', 'La moto'], questions: [
        [F, 'OM années 90', 'Qui marque le but de la victoire de l\'OM en finale de la Ligue des champions 1993 ?', 'Basile Boli'],
        [M, 'OM années 90', 'Contre quel club l\'OM perd-il la finale européenne de 1991, à Bari ?', 'L\'Étoile rouge de Belgrade'],
        [D, 'OM années 90', 'Combien de buts Jean-Pierre Papin marque-t-il en championnat lors de la saison 1991-1992 ?', '27'],
        [F, 'La moto', 'Quelle marque de motos américaine est née à Milwaukee ?', 'Harley-Davidson'],
        [M, 'La moto', 'Quel pilote français a gagné le Grand Prix de France MotoGP au Mans, en mai 2025 ?', 'Johann Zarco'],
        [D, 'La moto', 'Quel Français avait gagné le Grand Prix de France dans la catégorie reine en 1954 ?', 'Pierre Monneret']
    ] },
    { prenom: 'Martine', passions: ['Gastronomie française', 'Châtillon-sur-Chalaronne'], questions: [
        [F, 'Gastronomie française', 'De quelle ville la bouillabaisse est-elle la grande spécialité ?', 'Marseille'],
        [M, 'Gastronomie française', 'Quel chef a créé la soupe aux truffes noires VGE, en 1975 ?', 'Paul Bocuse'],
        [D, 'Gastronomie française', 'Quel grand chef français a inventé la pêche Melba ?', 'Auguste Escoffier'],
        [F, 'Châtillon-sur-Chalaronne', 'Quel jour de la semaine se tient le grand marché de Châtillon, sous les halles ?', 'Le samedi'],
        [M, 'Châtillon-sur-Chalaronne', 'Quel futur saint a été curé de Châtillon en 1617 ?', 'Saint Vincent de Paul'],
        [D, 'Châtillon-sur-Chalaronne', 'Quel naturaliste né à Châtillon a participé au tour du monde de Bougainville ?', 'Philibert Commerson']
    ] }
];

export const CULTURE_GENERALE = [
    [F, 'Quel est le plus grand océan du monde ?', "L'océan Pacifique"],
    [F, 'Combien de côtés a un hexagone ?', '6'],
    [F, 'Qui a peint « La Joconde » ?', 'Léonard de Vinci'],
    [M, 'Quel organe du corps humain fabrique l\'insuline ?', 'Le pancréas'],
    [M, 'Quel pays a accueilli la première Coupe du monde de football, en 1930 ?', "L'Uruguay"],
    [M, 'Quel est le plus long fleuve de France ?', 'La Loire'],
    [D, 'Quel métal a pour symbole chimique « W » ?', 'Le tungstène'],
    [D, 'Quel peintre espagnol a réalisé « Les Ménines » ?', 'Diego Velázquez'],
    [D, 'Quels traités mettent fin à la guerre de Trente Ans, en 1648 ?', 'Les traités de Westphalie']
];
