// La tournée du Père Noël : le fil rouge de la journée, avant La Grille (KÉVIN JOUE : ne pas ouvrir ce fichier avant le 25).
//
// Une seule partie enchaîne tout : le tirage des équipes au Pôle Nord, dix escales dans la nuit du 24 au 25,
// puis l'arrivée à la maison, où commence La Grille. Chaque escale : une carte récit, puis des manches.
//   qcm        : 4 réponses (« bonne » : l'indice de la bonne), comme Carré d'As. 1 point si c'est juste.
//   estimation : une année (« reponse »). 1 point au plus proche (à égalité, à tous les plus proches).
//   mot        : Le Mot commun en mode Le troupeau : seule la plus grosse pile marque 1 point.
//                Toujours une consigne précise, en un mot, avec une réponse évidente et une ou deux rivales.
// Les récits ne soufflent jamais une réponse : ils posent le décor, la question vient après.
// Une question dont la réponse n'est pas sûre est remplacée, jamais gardée.

// Les escales, dans le ciel de la carte (viewBox 600 × 260). « court » : l'étiquette sur la carte.
// Jamais le nom d'une ville qui soufflerait une réponse.
export const ESCALES = [
    { lieu: 'Le Pôle Nord', court: 'Pôle Nord', heure: '18 h', x: 34, y: 206 },
    { lieu: 'La Laponie', court: 'Laponie', heure: '19 h', x: 84, y: 142 },
    { lieu: 'Le Japon', court: 'Japon', heure: '20 h', x: 132, y: 92 },
    { lieu: "L'Autriche", court: 'Autriche', heure: '21 h', x: 182, y: 150 },
    { lieu: "L'Italie", court: 'Italie', heure: '22 h', x: 232, y: 196 },
    { lieu: "L'Alsace", court: 'Alsace', heure: '23 h', x: 282, y: 128 },
    { lieu: 'La Provence', court: 'Provence', heure: 'Minuit', x: 330, y: 74 },
    { lieu: 'Paris', court: 'Paris', heure: '1 h', x: 380, y: 132 },
    { lieu: 'Londres', court: 'Londres', heure: '2 h', x: 428, y: 196 },
    { lieu: "L'Islande", court: 'Islande', heure: '3 h', x: 474, y: 124 },
    { lieu: "L'Amérique", court: 'Amérique', heure: '4 h', x: 520, y: 72 },
    { lieu: 'La maison', court: 'Maison', heure: '6 h', x: 568, y: 150 }
];

const recit = (escale, ...texte) => ({ type: 'recit', escale, texte });

export const CHAPITRES = [
    {
        titre: 'Le départ',
        escale: 0,
        deroule: [
            recit(0,
                '24 décembre, 18 h. Au Pôle Nord, le traîneau est chargé jusqu\'en haut. Les rennes piaffent, les lutins vérifient la liste une dernière fois.',
                'Cette nuit, le Père Noël a besoin d\'aide : trois équipes de lutins vont l\'accompagner dans sa tournée. Chaque bonne réponse rapporte un point à son lutin, et donc à son équipe.'),
            { type: 'tirage' },
            recit(0, 'Les équipes sont faites. Rennes attelés, cap au sud : la tournée commence !')
        ]
    },
    {
        titre: 'La Laponie',
        escale: 1,
        deroule: [
            recit(1, 'Premier arrêt, tout près du Pôle : la Laponie. Sur le cercle polaire arctique, la ville de Rovaniemi se présente comme le « village officiel » du Père Noël. On peut même y envoyer sa lettre.'),
            { type: 'qcm', question: 'Dans quel pays se trouve Rovaniemi ?', choix: ['La Norvège', 'La Suède', "L'Islande", 'La Finlande'], bonne: 3, explication: 'En Laponie finlandaise, pile sur le cercle polaire.' },
            { type: 'qcm', question: 'Quel renne du Père Noël a le nez rouge ?', choix: ['Rudolph', 'Tornade', 'Comète', 'Éclair'], bonne: 0 },
            { type: 'qcm', question: 'Sans compter Rudolph, combien de rennes tirent le traîneau du Père Noël ?', choix: ['6', '7', '8', '12'], bonne: 2, explication: 'Les huit du poème américain « La Nuit avant Noël » (1823).' },
            { type: 'mot', question: 'Les petits assistants du Père Noël, ce sont les…' }
        ]
    },
    {
        titre: 'Le Japon',
        escale: 2,
        deroule: [
            recit(2, 'Changement de décor : le Japon. Ici, Noël n\'est pas un jour férié. On le fête surtout en amoureux, sous les illuminations. Et le repas du réveillon a une tradition très étonnante, née d\'une publicité dans les années 1970.'),
            { type: 'qcm', question: 'Au Japon, quelle chaîne de restauration rapide est devenue la tradition du repas de Noël ?', choix: ["McDonald's", 'KFC', 'Burger King', 'Pizza Hut'], bonne: 1, explication: 'Le poulet frit KFC : certains réservent leur seau des semaines à l\'avance.' }
        ]
    },
    {
        titre: "L'Autriche",
        escale: 3,
        classement: true,
        deroule: [
            recit(3, 'Le traîneau survole les Alpes autrichiennes. Près de Salzbourg, dans le petit village d\'Oberndorf, un chant de Noël a été chanté pour la toute première fois, un soir de réveillon. Il fera le tour du monde : « Douce nuit » (Stille Nacht).'),
            { type: 'estimation', question: 'En quelle année « Douce nuit » a-t-elle été chantée pour la première fois ?', reponse: 1818, annee: true, explication: 'Le 24 décembre 1818, à Oberndorf : paroles de Joseph Mohr, musique de Franz Xaver Gruber.' }
        ]
    },
    {
        titre: "L'Italie",
        escale: 4,
        deroule: [
            recit(4, 'Rome, 22 h. Les rues sont illuminées et chaque église a sa crèche. Mais en Italie, le Père Noël n\'est pas le seul à apporter des cadeaux aux enfants…'),
            { type: 'qcm', question: 'En Italie, qui apporte les cadeaux aux enfants dans la nuit du 5 au 6 janvier ?', choix: ['La Befana', 'Babbo Natale', 'Santa Lucia', 'Il Bambino'], bonne: 0, explication: 'Une gentille sorcière sur un balai.' },
            { type: 'mot', question: 'Le gâteau de Noël italien, en un mot' }
        ]
    },
    {
        titre: "L'Alsace",
        escale: 5,
        classement: true,
        deroule: [
            recit(5, 'Retour en France, en Alsace. Ici, Noël commence dès le début du mois de décembre : les marchés, les petits gâteaux, les sapins… et une première fête, le 6 décembre.'),
            { type: 'qcm', question: 'Quel saint fête-t-on le 6 décembre, notamment en Lorraine et en Alsace ?', choix: ['Saint Martin', 'Saint Sylvestre', 'Saint Étienne', 'Saint Nicolas'], bonne: 3, explication: 'Il est souvent accompagné du Père Fouettard.' },
            { type: 'qcm', question: 'Quelle ville a le marché de Noël présenté comme le plus ancien de France (1570) ?', choix: ['Colmar', 'Lyon', 'Metz', 'Strasbourg'], bonne: 3, explication: 'Le Christkindelsmärik, « marché de l\'Enfant Jésus ».' },
            { type: 'qcm', question: 'Quelle ville d\'Alsace conserve la plus ancienne mention écrite connue d\'un sapin de Noël (1521) ?', choix: ['Sélestat', 'Mulhouse', 'Haguenau', 'Obernai'], bonne: 0, explication: 'Dans un livre de comptes de la ville, daté du 21 décembre 1521.' },
            { type: 'mot', question: 'L\'épice qui parfume le vin chaud et le pain d\'épices, en un mot' }
        ]
    },
    {
        titre: 'La Provence',
        escale: 6,
        deroule: [
            recit(6, 'Minuit pile au-dessus de la Provence. Le gros souper du 24 au soir est terminé, et sur la table trône une tradition bien connue : les treize desserts.'),
            { type: 'qcm', question: 'Selon la tradition, que représentent les treize desserts de Provence ?', choix: ['Les treize jours avant Noël', 'Le Christ et les douze apôtres', 'Les treize villages de la crèche', 'Les treize lunes de l\'année'], bonne: 1 }
        ]
    },
    {
        titre: 'Paris',
        escale: 7,
        classement: true,
        deroule: [
            recit(7, '1 h du matin, au-dessus de Paris : la tour Eiffel scintille. En France, Noël a ses grands classiques. Une vieille chanson que tout le monde connaît par cœur, et une comédie culte qu\'on revoit chaque année à la télé.'),
            { type: 'qcm', question: 'Quel chanteur a rendu célèbre « Petit Papa Noël » ?', choix: ['Tino Rossi', 'Charles Aznavour', 'Yves Montand', 'Luis Mariano'], bonne: 0 },
            { type: 'estimation', question: 'En quelle année Tino Rossi chante-t-il « Petit Papa Noël » pour la première fois ?', reponse: 1946, annee: true, explication: 'En 1946, dans le film « Destins ». Un des disques les plus vendus en France.' },
            { type: 'qcm', question: 'Quelle troupe de comédiens a créé « Le père Noël est une ordure » ?', choix: ['Les Nuls', 'Le Splendid', 'Les Inconnus', 'Le Café de la Gare'], bonne: 1, explication: 'La pièce en 1979, puis le film de Jean-Marie Poiré en 1982.' },
            { type: 'mot', question: 'Le dessert du repas de Noël en France, en un mot' }
        ]
    },
    {
        titre: 'Londres',
        escale: 8,
        deroule: [
            recit(8, '2 h, Londres. Sur Trafalgar Square, un immense sapin illuminé attend le traîneau. Il ne vient pas d\'Angleterre : chaque année, un pays ami l\'offre aux Londoniens, pour les remercier de leur aide pendant la Seconde Guerre mondiale.'),
            { type: 'qcm', question: 'Quel pays offre chaque année à Londres le grand sapin de Trafalgar Square ?', choix: ['Le Danemark', 'Le Canada', 'La Norvège', "L'Écosse"], bonne: 2 },
            { type: 'estimation', question: 'Depuis quelle année ce sapin est-il offert à Londres ?', reponse: 1947, annee: true, explication: 'Depuis 1947 : un merci d\'Oslo, chaque année.' }
        ]
    },
    {
        titre: "L'Islande",
        escale: 9,
        deroule: [
            recit(9, '3 h, l\'Islande. Ici, pas un seul Père Noël, mais toute une bande de farceurs, qui descendent des montagnes un par un, les nuits qui précèdent Noël.'),
            { type: 'qcm', question: 'En Islande, combien de « garçons de Noël » farceurs descendent des montagnes avant Noël ?', choix: ['3', '7', '12', '13'], bonne: 3, explication: 'Les Jólasveinar arrivent un par un, du 12 au 24 décembre.' }
        ]
    },
    {
        titre: "L'Amérique",
        escale: 10,
        classement: true,
        deroule: [
            recit(10, '4 h : l\'Amérique, le pays où Noël est devenu un vrai spectacle. Des chansons qui tournent en boucle dès novembre, et des films qu\'on regarde en famille chaque hiver.'),
            { type: 'qcm', question: 'Qui chante « All I Want for Christmas Is You » ?', choix: ['Céline Dion', 'Whitney Houston', 'Mariah Carey', 'Britney Spears'], bonne: 2, explication: 'Sortie en 1994, elle revient dans les classements chaque hiver.' },
            { type: 'qcm', question: 'Dans « Maman, j\'ai raté l\'avion ! », comment s\'appelle le garçon oublié à la maison ?', choix: ['Tommy', 'Danny', 'Kevin', 'Charlie'], bonne: 2, explication: 'Kevin McCallister, joué par Macaulay Culkin.' },
            { type: 'estimation', question: 'En quelle année sort « Maman, j\'ai raté l\'avion ! » ?', reponse: 1990, annee: true, explication: 'En 1990, avec Macaulay Culkin, 10 ans.' },
            { type: 'qcm', question: 'Comment s\'appelle la créature verte qui déteste Noël, inventée par le Dr Seuss ?', choix: ['Shrek', 'Le Grinch', 'Gremlins', 'Hulk'], bonne: 1 },
            { type: 'qcm', question: 'Dans « L\'Étrange Noël de Monsieur Jack », de quelle ville Jack est-il le roi ?', choix: ['Christmas Town', 'Gotham', 'Halloween Town', 'Sleepy Hollow'], bonne: 2 },
            { type: 'mot', question: 'Ce qu\'on laisse aux rennes devant la cheminée' }
        ]
    },
    {
        titre: 'La maison',
        escale: 11,
        deroule: [
            recit(11,
                '6 h du matin. La hotte est presque vide… Il reste une toute dernière maison, dans l\'Ain : la vôtre.',
                'Pour savoir quelle équipe de lutins a été la meilleure de la nuit, une dernière épreuve vous attend : La Grille de Noël.'),
            { type: 'grille' }
        ]
    }
];

// Temps de réponse selon le type de manche (secondes)
export const DUREES = { qcm: 20, estimation: 25, mot: 25 };

// Le déroulé complet. Chaque étape garde son chapitre (« c ») ; les manches sont numérotées de 1 à N (« n »).
// Un point des équipes suit les chapitres marqués « classement ».
export function etapes() {
    const liste = [];
    let n = 0;
    CHAPITRES.forEach((ch, c) => {
        ch.deroule.forEach((item, k) => {
            if (item.type === 'recit') liste.push({ type: 'recit', c, premier: k === 0, recit: item });
            else if (item.type === 'tirage' || item.type === 'grille') liste.push({ type: item.type, c });
            else liste.push({ type: 'manche', c, n: ++n, manche: item });
        });
        if (ch.classement) liste.push({ type: 'classement', c });
    });
    return liste;
}

export const NB_MANCHES = CHAPITRES.reduce((n, ch) => n + ch.deroule.filter(d => ['qcm', 'estimation', 'mot'].includes(d.type)).length, 0);

// Points d'une estimation : 1 point à ceux qui sont le plus près (à égalité, tous)
export function plusProches(valeurs, reponse) {
    const ecarts = Object.entries(valeurs).filter(([, v]) => Number.isFinite(v)).map(([id, v]) => [id, Math.abs(v - reponse)]);
    if (!ecarts.length) return [];
    const min = Math.min(...ecarts.map(([, e]) => e));
    return ecarts.filter(([, e]) => e === min).map(([id]) => id);
}
