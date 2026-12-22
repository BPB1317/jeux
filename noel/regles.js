// Noël en famille — équipes, tours et points de La Grille, partagés par la TV et les téléphones.
// Aucune dépendance : ce fichier se teste aussi hors du navigateur.
//
// La journée se joue en mode soirée : tirage des équipes (cette page), Le Mot commun, Carré d'As, puis La Grille (cette page).
// Après le tirage, la soirée compte les points « bruts » de chaque jeu (voir gainsDeSoiree dans hub.js) :
//   Le Mot commun : son total (mode Le troupeau : 1 point par manche gagnée)
//   Carré d'As    : 1 point par bonne réponse, quelle que soit la rapidité
//   La Grille     : son total (1 à 3 points selon la difficulté, +1 sur le thème de quelqu'un d'autre ;
//                   vol réussi : +2 si celui dont c'est le tour s'est trompé, +1 sinon)
// Le score d'une équipe est la somme de ses membres.

export const PRENOMS = ['Aurélie', 'Elena', 'Jean-Mi', 'Kévin', 'Maïdie', 'Martine', 'Nelly', 'Romain', 'Timothé'];

export const EQUIPES = [
    { nom: 'Les Lutins', couleur: '#1F6A5C', texte: '#F1E7D0' },
    { nom: 'Les Rennes', couleur: '#C8401F', texte: '#F1E7D0' },
    { nom: 'Les Flocons', couleur: '#2A4A7A', texte: '#F1E7D0' }
];

export const NIVEAUX = { facile: 'Facile', moyen: 'Moyen', difficile: 'Difficile' };
export const POINTS_NIVEAU = { facile: 1, moyen: 2, difficile: 3 };
export const BONUS_AUTRE_THEME = 1;
// Un vol réussi : 2 points si celui dont c'est le tour s'est trompé, 1 point s'il avait juste aussi
export const pointsVol = joueurJuste => joueurJuste ? 1 : 2;
export const DUREE_ANNONCE = 4;     // secondes d'annonce des voleurs, le temps de prendre son téléphone
export const DUREE_VOL = 15;        // secondes pour taper sa réponse
export const DUREE_MEMO = 45;       // secondes pour mémoriser les couleurs
export const LONGUEUR_REPONSE = 30; // limite des règles Firebase

// Culture générale : la seule couleur qui n'est pas dans la palette des joueurs
export const COULEUR_CG = '#F1E7D0';

export function melanger(liste) {
    for (let i = liste.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [liste[i], liste[j]] = [liste[j], liste[i]];
    }
    return liste;
}

export const normaliser = texte => String(texte || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();

// Les prénoms tapés à la main : « Jean-Michel », « Kevin », « Lena »… sont reconnus
const MOTIFS = {
    'Elena': /^h?(elena|lena|ele)/, 'Maïdie': /^ma[iy]d/, 'Timothé': /^tim/, 'Kévin': /^kev/, 'Nelly': /^nel/,
    'Aurélie': /^aur/, 'Romain': /^rom/, 'Jean-Mi': /^(jean ?mi|jm\b)/, 'Martine': /^mart/
};

export function trouverJoueur(joueurs, prenom) {
    const motif = MOTIFS[prenom] || new RegExp('^' + normaliser(prenom));
    return Object.keys(joueurs || {}).find(id => motif.test(normaliser(joueurs[id].pseudo))) || null;
}

// ---------- Équipes ----------

// Trois équipes équilibrées. Elena, Maïdie et Timothé sont toujours séparés, et Kévin est avec Elena ;
// les autres sont tirés au hasard. Renvoie { equipes: { uid: 0..2 }, ordre: [uid…] (ordre d'annonce) }.
export function tirerEquipes(joueurs) {
    const ids = melanger(Object.keys(joueurs));
    const places = melanger([0, 1, 2]);
    const equipes = {};
    const [elena, maidie, timothe, kevin] = ['Elena', 'Maïdie', 'Timothé', 'Kévin'].map(p => trouverJoueur(joueurs, p));
    [elena, maidie, timothe].forEach((id, k) => { if (id) equipes[id] = places[k]; });
    if (kevin) equipes[kevin] = places[0];
    ids.forEach(id => { if (equipes[id] === undefined) equipes[id] = plusPetiteEquipe(equipes); });
    return { equipes, ordre: melanger(ids) };
}

// L'équipe la moins nombreuse (au hasard en cas d'égalité)
export function plusPetiteEquipe(equipes) {
    const tailles = [0, 1, 2].map(e => Object.values(equipes).filter(x => x === e).length);
    const min = Math.min(...tailles);
    return melanger([0, 1, 2].filter(e => tailles[e] === min))[0];
}

// Classement avec rangs partagés : [{ id, total, rang }] du meilleur au moins bon
export function classer(totaux) {
    const liste = Object.entries(totaux).map(([id, total]) => ({ id, total })).sort((a, b) => b.total - a.total);
    liste.forEach((s, k) => { s.rang = k && s.total === liste[k - 1].total ? liste[k - 1].rang : k + 1; });
    return liste;
}

// Score d'équipe : la somme de ses membres. totaux : { uid: points }
export function classementEquipes(totaux, equipes) {
    const parEquipe = {};
    const membres = {};
    [0, 1, 2].forEach(e => {
        membres[e] = Object.keys(equipes || {}).filter(id => equipes[id] === e && totaux[id] !== undefined);
        if (membres[e].length) parEquipe[e] = membres[e].reduce((n, id) => n + totaux[id], 0);
    });
    return classer(parEquipe).map(s => ({ ...s, e: Number(s.id), membres: membres[s.id] }));
}

// ---------- La Grille ----------

// Les questions d'une personne : celles qui manquent sont remplacées par des cases « à venir »,
// pour que la grille garde ses 6 cases par personne (2 de chaque niveau).
export function questionsDe(personne) {
    const liste = personne.questions.map(([niveau, passion, question, reponse]) => ({ niveau, passion, question, reponse }));
    Object.keys(NIVEAUX).forEach(niveau => {
        for (let k = liste.filter(q => q.niveau === niveau).length; k < 2; k++) {
            liste.push({ niveau, passion: '', question: `Question à venir (${personne.prenom}, ${NIVEAUX[niveau].toLowerCase()})`, reponse: '—' });
        }
    });
    return liste;
}

// Les 63 cases, mélangées : { t: indice dans GRILLE (−1 : culture générale), n: indice de la question }
export function construireCases(grille, cultureGenerale) {
    const cases = [];
    grille.forEach((p, t) => questionsDe(p).forEach((_, n) => cases.push({ t, n })));
    cultureGenerale.forEach((_, n) => cases.push({ t: -1, n }));
    return melanger(cases);
}

export function questionDeCase(c, grille, cultureGenerale) {
    if (c.t === -1) {
        const [niveau, question, reponse] = cultureGenerale[c.n];
        return { niveau, passion: 'Culture générale', question, reponse, theme: 'Culture générale', prenom: null };
    }
    const p = grille[c.t];
    return { ...questionsDe(p)[c.n], theme: p.prenom, prenom: p.prenom };
}

// L'ordre des tours : les équipes jouent à tour de rôle, et dans chaque équipe chacun son tour.
// Avec 3 équipes de 3 et 63 cases, chacun joue exactement 7 fois.
export function ordreDesTours(equipes, nbCases) {
    const parEquipe = melanger([0, 1, 2]).map(e => melanger(Object.keys(equipes).filter(id => equipes[id] === e))).filter(l => l.length);
    const ordre = [];
    for (let tour = 0; ordre.length < nbCases; tour++) {
        parEquipe.forEach(membres => { if (ordre.length < nbCases) ordre.push(membres[tour % membres.length]); });
    }
    return ordre;
}

// Sur les dernières questions, l'égalité du nombre de vols passe avant les croisements
export const QUESTIONS_DE_FIN = 10;

// Un voleur par autre équipe : celui qui a le moins volé, sans la personne dont c'est le thème. À égalité :
//   surLui   : { uid: fois où il a déjà volé sur ce joueur-là } → le moins possible, pour que chacun croise tout le monde ;
//   restants : { uid: cases de son thème encore cachées } → le plus possible (il ne pourra pas voler celles-là) ;
//   puis le hasard. Pendant la fin (fin = true), « restants » passe avant « surLui ».
// Sur 2 000 parties simulées à 9 : 14 vols chacun dans 99,7 % des cas, et 2 ou 3 vols de chacun sur chaque adversaire dans 88 % des cas.
export function choisirVoleurs(joueurId, equipes, { comptes = {}, proprietaire = null, presents = null, restants = {}, surLui = {}, fin = false } = {}) {
    const sienne = equipes[joueurId];
    const voleurs = [];
    [0, 1, 2].filter(e => e !== sienne).forEach(e => {
        let candidats = Object.keys(equipes).filter(id => equipes[id] === e && id !== proprietaire);
        // Un téléphone éteint n'est pas tiré, sauf s'il n'y a personne d'autre
        if (presents) {
            const la = candidats.filter(id => presents.includes(id));
            if (la.length) candidats = la;
        }
        if (!candidats.length) return;
        const min = Math.min(...candidats.map(id => comptes[id] || 0));
        let moins = candidats.filter(id => (comptes[id] || 0) === min);
        const parCroisement = () => { const c = Math.min(...moins.map(id => surLui[id] || 0)); moins = moins.filter(id => (surLui[id] || 0) === c); };
        const parReste = () => { const r = Math.max(...moins.map(id => restants[id] || 0)); moins = moins.filter(id => (restants[id] || 0) === r); };
        if (fin) { parReste(); parCroisement(); } else { parCroisement(); parReste(); }
        voleurs.push(melanger(moins)[0]);
    });
    return voleurs;
}

// Les points du joueur dont c'est le tour, s'il a juste : +1 sur le thème de quelqu'un d'autre (pas en culture générale)
export function pointsDuTour(niveau, cultureGenerale, sonTheme) {
    return POINTS_NIVEAU[niveau] + (!cultureGenerale && !sonTheme ? BONUS_AUTRE_THEME : 0);
}

// Une réponse tapée qui ressemble à la bonne est cochée d'avance (la TV peut toujours décocher)
export function ressemble(tapee, bonne) {
    const t = normaliser(tapee).replace(/^(le|la|les|l|un|une|des|du|de|d) /, '');
    if (t.length < 2) return false;
    const variantes = String(bonne).split(/\(|\)|\/| ou |,|;/).map(v => normaliser(v).replace(/^(le|la|les|l|un|une|des|du|de|d) /, '')).filter(Boolean);
    return variantes.some(v => v === t || (t.length >= 4 && v.includes(t) && t.length >= v.length * 0.6));
}
