// L'Imposteur — règles partagées par la TV et les téléphones : indices, vote, dernière chance, points.
//
// Tout le monde reçoit le même mot secret, sauf l'imposteur. Selon la variante, l'imposteur :
//   - « categorie » : sait qu'il est l'imposteur et ne reçoit que la catégorie du mot ;
//   - « proche »    : reçoit un mot proche, sans savoir qu'il est l'imposteur.
// Chacun donne un indice à son tour, puis on vote. Démasqué, l'imposteur a une dernière chance : trouver le mot.

import { normaliser } from '../mot-commun/regles.js';

export const LONGUEUR_MAX = 24;
export const MOTS_MAX = 2;

export const VARIANTES = {
    categorie: { nom: "L'imposteur le sait", court: 'Imposteur averti' },
    proche: { nom: "L'imposteur l'ignore", court: 'Imposteur incognito' }
};

export const POINTS = {
    imposteurCache: 4,       // pas démasqué
    imposteurVole: 2,        // démasqué, mais trouve le mot : les innocents ne marquent rien
    innocentDemasque: 1,     // l'imposteur est démasqué : chaque innocent marque
    bonVote: 1               // a voté contre l'imposteur (en plus, ou en consolation s'il n'est pas démasqué)
};

export { normaliser };

// Indice accepté ? '' si oui, sinon la raison. « monMot » : le mot du joueur (absent pour l'imposteur averti).
export function verifierIndice(indice, monMot) {
    const n = normaliser(indice);
    if (!n) return 'Écris un indice.';
    // Compté sur le texte tapé (la normalisation retire les articles)
    if (String(indice).trim().split(/\s+/).length > MOTS_MAX) return 'Un ou deux mots maximum.';
    const w = normaliser(monMot);
    if (w) {
        const motsIndice = n.split(' ');
        const trop = n === w || n.replace(/ /g, '').includes(w.replace(/ /g, ''))
            || w.split(' ').some(p => p.length >= 4 && motsIndice.includes(p));
        if (trop) return 'Ton indice contient ton mot : trouve autre chose.';
    }
    return '';
}

// Distance d'édition, pour pardonner une faute de frappe sur un mot long
function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        }
    }
    return d[a.length][b.length];
}

// Le mot proposé par l'imposteur est-il le bon ? Sans accent, article ni pluriel ; une faute permise dès 6 lettres.
export function motTrouve(propose, mot) {
    const a = normaliser(propose).replace(/ /g, ''), b = normaliser(mot).replace(/ /g, '');
    if (!a || !b) return false;
    return a === b || (b.length >= 6 && distance(a, b) <= 1);
}

// Dépouillement : votes { votant: accusé }. Accusé seul en tête, sinon personne (égalité : l'imposteur s'en sort).
export function depouiller(votes) {
    const compte = {};
    Object.values(votes || {}).forEach(id => { compte[id] = (compte[id] || 0) + 1; });
    const max = Math.max(0, ...Object.values(compte));
    const enTete = Object.keys(compte).filter(id => compte[id] === max);
    return { compte, accuse: max > 0 && enTete.length === 1 ? enTete[0] : null };
}

// Tirage de l'imposteur : au hasard, mais pondéré pour éviter qu'un même joueur le soit trop souvent.
// Chaque passage multiplie son poids par 0,6, et l'imposteur de la manche précédente voit encore le sien divisé par 2.
// Personne ne tombe jamais à zéro : impossible de deviner l'imposteur par élimination.
export const POIDS_PAR_PASSAGE = 0.6;
export const POIDS_JUSTE_AVANT = 0.5;

export function poidsImposteur(id, compte = {}, precedent = null) {
    return Math.pow(POIDS_PAR_PASSAGE, compte[id] || 0) * (id === precedent ? POIDS_JUSTE_AVANT : 1);
}

export function tirerImposteur(ids, compte = {}, precedent = null, hasard = Math.random) {
    const poids = ids.map(id => poidsImposteur(id, compte, precedent));
    let x = hasard() * poids.reduce((s, p) => s + p, 0);
    for (let k = 0; k < ids.length; k++) {
        x -= poids[k];
        if (x < 0) return ids[k];
    }
    return ids[ids.length - 1];
}

// Points de la manche pour les joueurs « ids »
export function compter({ ids, imposteur, votes, demasque, trouve }) {
    const gains = {};
    ids.forEach(id => {
        const bonVote = votes?.[id] === imposteur;
        if (id === imposteur) gains[id] = !demasque ? POINTS.imposteurCache : trouve ? POINTS.imposteurVole : 0;
        else if (!demasque) gains[id] = bonVote ? POINTS.bonVote : 0;
        else if (trouve) gains[id] = 0;
        else gains[id] = POINTS.innocentDemasque + (bonVote ? POINTS.bonVote : 0);
    });
    return gains;
}
