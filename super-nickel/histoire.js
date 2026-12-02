// Une soirée super nickel — l'histoire du chef Michel Dumas, partagée par la TV et les téléphones.
//
// Le fil rouge : six arrêts dans le temps et l'espace, de Poitiers en 1954 à Montréal en 2026.
// Chaque chapitre alterne de courtes cartes récit (lues sur la TV, avec la carte du voyage et la frise des années)
// et des manches :
//   qcm        : 4 réponses (« bonne » : l'indice de la bonne), comme Carré d'As
//   estimation : un nombre (« reponse », « unite », « marge » : l'écart qui fait tomber à 0), comme Le Juste Chiffre
//   mot        : un mot à écrire en pensant comme les autres, comme Le Mot commun (pas de bonne réponse)
//
// Sources (décembre 2026) : sa page Wikipédia, recoupée avec la presse (DirectMag, Mesinfos, Radio-Canada).
// Écartés faute d'accord entre les sources : son grade à l'Hôtel Windsor (chef exécutif ou sous-chef)
// et le jour exact de son départ pour le Québec (seul Wikipédia donne le 6 mai, jour de son anniversaire).
// Les questions sur lui se résolvent avec les cartes qui viennent d'être lues : ceux qui n'ont jamais vu
// ses vidéos ne partent pas avec un handicap.

// Les arrêts du fil rouge. « x, y » : position sur la carte (viewBox 600 × 300, Montréal à gauche, la France à droite).
// « quoi » : l'étiquette de l'arrêt sur la frise des années.
export const ARRETS = [
    { annee: 1954, date: '1954', ville: 'Poitiers', quoi: 'Naissance', x: 470, y: 162 },
    { annee: 1969, date: '1969', ville: 'Tarbes', quoi: 'École hôtelière', x: 466, y: 231 },
    { annee: 1976, date: '1976', ville: 'Montréal', quoi: 'Le grand départ', x: 130, y: 184 },
    { annee: 2000, date: 'Années 2000', ville: 'Montréal', quoi: 'Chef chez Ubisoft', x: 130, y: 184 },
    { annee: 2013, date: '2013', ville: 'Montréal', quoi: 'Première vidéo', x: 130, y: 184 },
    { annee: 2023, date: '2023', ville: 'Montréal', quoi: 'Le livre', x: 130, y: 184 },
    { annee: 2026, date: '2026', ville: 'Montréal', quoi: 'Le relais', x: 130, y: 184 }
];

const recit = (arret, ...texte) => ({ type: 'recit', arret, texte });

// Extraits vidéo (dossier extraits/, tirés d'une interview du chef) : la TV les joue à la place de la carte.
// « duree » en secondes : la carte attend la fin de l'extrait avant de passer à la suite.
// Si le fichier manque, la carte du voyage s'affiche comme d'habitude.
const extrait = (fichier, duree) => ({ src: `extraits/${fichier}.mp4`, duree });

export const CHAPITRES = [
    {
        titre: 'Prologue',
        deroule: [
            {
                ...recit(null,
                    "Ce soir, on suit un chef à la trace : Michel Dumas. De Poitiers à Montréal, de 1954 à aujourd'hui.",
                    "Pas besoin d'avoir vu une seule de ses vidéos : tout ce qu'il faut savoir va s'afficher ici. Et le chef lui-même passera vous expliquer son vocabulaire."),
                video: extrait('1-salut', 5.25)
            }
        ]
    },
    {
        titre: 'Les débuts',
        deroule: [
            recit(0, 'Michel Dumas naît en mai 1954 à Poitiers, dans le Centre-Ouest de la France.'),
            { type: 'qcm', question: 'Poitiers est le chef-lieu de quel département ?', choix: ['La Charente', 'Les Deux-Sèvres', 'La Vienne', "L'Indre-et-Loire"], bonne: 2 },
            { type: 'estimation', question: 'Et quel est le numéro de département de la Vienne ?', reponse: 86, unite: '', marge: 40, explication: "La Vienne, c'est le 86." },
            recit(0, "À l'école, il le dira lui-même plus tard, il n'est « pas très bon ». Son truc, ce sera la cuisine."),
            { type: 'mot', question: "Un plat qu'on mange à la cantine" }
        ]
    },
    {
        titre: "L'école hôtelière",
        classement: true,
        deroule: [
            recit(1, "En 1969, ses parents s'installent à Tarbes, au pied des Pyrénées. Michel entre à l'école hôtelière."),
            { type: 'qcm', question: 'Tarbes est la préfecture de quel département ?', choix: ['Les Pyrénées-Atlantiques', 'Les Hautes-Pyrénées', 'La Haute-Garonne', 'Le Gers'], bonne: 1 },
            { type: 'estimation', question: "Quelle distance à vol d'oiseau entre Poitiers et Tarbes ?", reponse: 370, unite: 'km', marge: 250, explication: 'Environ 370 km, du Poitou au pied des Pyrénées.' },
            { ...recit(1, "À l'école hôtelière, on apprend les gestes du métier. Et certaines phrases des professeurs restent pour la vie."), video: extrait('2-tourne-et-retourne', 10.45) },
            { type: 'qcm', question: 'Dans une brigade de cuisine, comment appelle-t-on le jeune cuisinier qui débute ?', choix: ['Le saucier', 'Le plongeur', 'Le sous-chef', 'Le commis'], bonne: 3 },
            { type: 'mot', question: 'Un ustensile de cuisine indispensable' }
        ]
    },
    {
        titre: 'Le grand départ',
        deroule: [
            recit(2, "En 1976, Michel traverse l'Atlantique. L'Hôtel Windsor, à Montréal, cherche des cuisiniers pour les Jeux olympiques de l'été : il est embauché."),
            { type: 'estimation', question: "Quelle distance à vol d'oiseau entre Poitiers et Montréal ?", reponse: 5490, unite: 'km', marge: 2500, explication: 'Environ 5 490 km. Un sacré déménagement.' },
            recit(2, "Cet été-là, Montréal accueille le monde entier pour les Jeux olympiques. Et Michel fait ses premiers pas dans les cuisines québécoises."),
            { type: 'qcm', question: 'À Montréal, Nadia Comăneci est la première gymnaste à obtenir la note parfaite aux Jeux. Laquelle ?', choix: ['6', '10', '20', '100'], bonne: 1, explication: "Le tableau d'affichage n'était pas prévu pour un 10 : il a affiché 1.00." },
            { ...recit(2, "Au Québec, on ne parle pas tout à fait comme en France. Et Michel adopte le vocabulaire local."), video: extrait('3-pas-le-temps-de-niaiser', 9.15) },
            { type: 'qcm', question: 'Au Québec, si on te parle de « ta blonde », de qui parle-t-on ?', choix: ['Ta bière', 'Ta copine', 'Ta voiture', 'Ta cigarette'], bonne: 1 },
            { type: 'qcm', question: 'La poutine, le plat star du Québec : des frites, une sauce brune et…', choix: ['Des oignons frits', 'Du bacon', 'Du fromage en grains', 'Un œuf au plat'], bonne: 2 }
        ]
    },
    {
        titre: 'Le chef des studios',
        classement: true,
        deroule: [
            recit(3, "Michel n'a jamais voulu ouvrir de restaurant à son nom. Il fait carrière dans les cuisines du Québec, et devient notamment le chef cuisinier des studios Ubisoft : il régale ceux qui fabriquent les jeux vidéo."),
            { type: 'qcm', question: "Ubisoft a été fondé en 1986 par cinq frères bretons. Comment s'appellent-ils ?", choix: ['Les frères Lumière', 'Les frères Guillemot', 'Les frères Dalton', 'Les frères Pathé'], bonne: 1 },
            { type: 'qcm', question: "Quel héros d'Ubisoft n'a ni bras ni jambes ?", choix: ['Sonic', 'Crash Bandicoot', 'Spyro', 'Rayman'], bonne: 3 },
            { type: 'mot', question: 'Un jeu vidéo culte' }
        ]
    },
    {
        titre: 'Les rillettes',
        deroule: [
            recit(4, 'En 2013, Michel filme sa recette de rillettes pour la montrer à sa mère.'),
            { type: 'qcm', question: "Les rillettes, c'est de la viande…", choix: ['Crue et hachée', 'Fumée puis tranchée', 'Confite dans sa graisse, puis effilochée', 'Marinée dans du vinaigre'], bonne: 2 },
            recit(4, "C'est elle qui lui conseille de la publier sur YouTube. Gros succès : la chaîne est lancée. Deux recettes par semaine, le mardi et le vendredi. Derrière la caméra et au montage : son fils, Jean-Pierre."),
            { type: 'qcm', question: 'Pour qui Michel a-t-il filmé sa toute première recette ?', choix: ['Son fils', 'Sa mère', 'Un ami', 'Son patron'], bonne: 1 },
            { type: 'estimation', question: 'Deux vidéos par semaine pendant 13 ans : ça fait combien de vidéos, environ ?', reponse: 1352, unite: 'vidéos', marge: 700, explication: '2 × 52 × 13 = 1 352. Il en a publié plus de 1 000.' }
        ]
    },
    {
        titre: 'Super nickel',
        deroule: [
            { ...recit(4, 'Face caméra : son accent, sa moustache, son humour, et des expressions qui deviennent cultes. La plus célèbre : « super nickel ».'), video: extrait('5-comme-ca', 10.15) },
            { type: 'mot', question: "Un mot pour dire qu'un plat est bon" },
            recit(4, 'Parmi ses recettes les plus regardées : le bœuf bourguignon, la sauce tomate maison, le hamburger, les spaghetti bolognaise.'),
            { type: 'qcm', question: 'Dans un bœuf bourguignon, la viande mijote dans…', choix: ['Du vin rouge', 'De la bière', 'Du cidre', 'Du lait'], bonne: 0 },
            { type: 'mot', question: "Un ingrédient qu'on met dans un burger" },
            { ...recit(5, 'Sa recette de kebab façon wrap devient même un mème sur Internet. En 2023, il sort un livre avec Jean-Pierre : « Super Nickel : les meilleures recettes de la table 55 ».'), video: extrait('4-table-55', 9.9) },
            { type: 'estimation', question: "Combien d'abonnés compte sa chaîne YouTube en 2026 ?", reponse: 1300000, unite: 'abonnés', marge: 1000000, explication: "Près de 1,3 million d'abonnés." },
            recit(6, 'En octobre 2026, après plus de treize ans de vidéos, Michel annonce qu\'il raccroche le tablier. Jean-Pierre prend le relais.')
        ]
    }
];

export const HOMMAGE = {
    titre: 'Merci Chef',
    // Joué en premier, avant le texte : son salut de fin de vidéo
    video: extrait('6-salut-bye-bye', 23.75),
    recit: [
        "Michel Dumas s'est éteint le 20 novembre 2026 à Montréal, à 72 ans.",
        "Il laisse plus de 1 000 recettes filmées, un livre écrit avec son fils, et plus d'un million d'abonnés qui ont cuisiné avec lui.",
        "C'était super nickel."
    ]
};

// Temps de réponse selon le type de manche (secondes)
export const DUREES = { qcm: 20, estimation: 30, mot: 30 };

// Le déroulé complet. Chaque étape garde son chapitre (« c ») ; les manches sont numérotées de 1 à N (« n »).
// Un classement suit les chapitres marqués « classement » ; l'hommage clôt la soirée, avant le podium.
export function etapes() {
    const liste = [];
    let n = 0;
    CHAPITRES.forEach((ch, c) => {
        ch.deroule.forEach((item, k) => {
            if (item.type === 'recit') liste.push({ type: 'recit', c, premier: k === 0, recit: item });
            else liste.push({ type: 'manche', c, n: ++n, manche: item });
        });
        if (ch.classement) liste.push({ type: 'classement', c });
    });
    liste.push({ type: 'hommage', c: CHAPITRES.length });
    return liste;
}

// Arrêt du fil rouge où en est l'histoire à l'étape i (le dernier récit lu), ou null avant le premier
export function arretA(liste, i) {
    for (let k = Math.min(i, liste.length - 1); k >= 0; k--) {
        if (liste[k].type === 'recit' && liste[k].recit.arret !== null) return liste[k].recit.arret;
        if (liste[k].type === 'hommage') return ARRETS.length - 1;
    }
    return null;
}

export const NB_MANCHES = CHAPITRES.reduce((n, ch) => n + ch.deroule.filter(d => d.type !== 'recit').length, 0);
