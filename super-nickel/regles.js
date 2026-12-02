// Une soirée super nickel — points des manches, partagés par la TV et les téléphones.
// Chaque manche vaut au plus 1000 points, quel que soit son type.

import { normaliser, affichage } from '../mot-commun/regles.js';

export { normaliser, affichage };
export const LONGUEUR_MAX = 24;

// QCM : 1000 points pour une bonne réponse immédiate, 500 au dernier moment (comme Carré d'As)
export function pointsQcm(juste, tempsMs, dureeMs) {
    if (!juste) return 0;
    const t = Math.min(Math.max(tempsMs / dureeMs, 0), 1);
    return Math.round(1000 - 500 * t);
}

// Estimation : 1000 points pile, 0 quand l'écart atteint la marge (comme le mode Précision du Juste Chiffre)
export function pointsEstimation(ecart, marge) {
    return Math.round(1000 * Math.max(0, 1 - ecart / marge));
}

// Mot : la part des autres joueurs qui ont écrit le même mot. Tout le monde pareil : 1000 points.
// « autres » : nombre de joueurs ayant écrit un mot, soi exclu.
export function pointsMot(memes, autres) {
    return autres > 0 ? Math.round(1000 * memes / autres) : 0;
}

// Piles de mots identiques : [{ cle, mot, joueurs }], de la plus grosse à la plus petite
export function piles(reponses) {
    const parCle = new Map();
    Object.entries(reponses).forEach(([id, r]) => {
        const cle = normaliser(r.mot);
        if (!cle) return;
        if (!parCle.has(cle)) parCle.set(cle, { cle, formes: new Map(), joueurs: [] });
        const p = parCle.get(cle);
        p.joueurs.push(id);
        const f = affichage(r.mot);
        p.formes.set(f, (p.formes.get(f) || 0) + 1);
    });
    return [...parCle.values()]
        .map(p => ({ cle: p.cle, joueurs: p.joueurs, mot: [...p.formes.entries()].sort((a, b) => b[1] - a[1] || a[0].length - b[0].length)[0][0] }))
        .sort((a, b) => b.joueurs.length - a.joueurs.length || a.mot.localeCompare(b.mot));
}

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });

export function formaterNombre(v, unite = '') {
    return unite ? `${nf.format(v)} ${unite}` : nf.format(v);
}

export const pts = n => `${n.toLocaleString('fr-FR')} ${n > 1 ? 'pts' : 'pt'}`;
