// 1. COMPTEURS POUR LES SCORES
let scoreJoueur = 0;
let scoreOrdinateur = 0;
let jeuActif = true;

// 2. ÉLÉMENTS DE LA PAGE
const elementScoreJoueur = document.getElementById('user-score');
const elementScoreOrdinateur = document.getElementById('computer-score');
const elementResultat = document.getElementById('result');
const boutonsChoix = document.querySelectorAll('.choice');

// 3. RÈGLES DU JEU
const regles = {
    'pierre': {'pierre':'égalité','feuille':'ordinateur','ciseaux':'joueur'},
    'feuille': {'pierre':'joueur','feuille':'égalité','ciseaux':'ordinateur'},
    'ciseaux': {'pierre':'ordinateur','feuille':'joueur','ciseaux':'égalité'}
};

// 4. MESSAGES POUR CHAQUE RÉSULTAT
const messages = {
    'joueur': 'Vous gagnez cette manche ! 🎉',
    'ordinateur': 'L\'ordinateur gagne cette manche ! 💻',
    'égalité': 'Égalité sur cette manche ! 🤝'
};

// 5. FONCTION PRINCIPALE - JOUER UNE MANCHE
function jouerManche(choixJoueur) {
    if (!jeuActif) return;

    const choixOrdinateur = choixAleatoire();
    const resultat = regles[choixJoueur][choixOrdinateur];

    // Mettre à jour les scores et le résultat
    if (resultat === 'joueur') scoreJoueur++;
    else if (resultat === 'ordinateur') scoreOrdinateur++;

    elementResultat.textContent = messages[resultat];
    mettreAJourScores();

    // Vérifier si quelqu’un a gagné
    verifierGagnant();
}

// 6. CHOIX ALÉATOIRE DE L'ORDINATEUR
function choixAleatoire() {
    const choix = ['pierre', 'feuille', 'ciseaux'];
    return choix[Math.floor(Math.random() * 3)];
}

// 7. METTRE À JOUR LES SCORES
function mettreAJourScores() {
    elementScoreJoueur.textContent = scoreJoueur;
    elementScoreOrdinateur.textContent = scoreOrdinateur;
}

// 8. VÉRIFIER SI QUELQU'UN A GAGNÉ
function verifierGagnant() {
    if (scoreJoueur === 2) {
        elementResultat.textContent = ' Félicitations ! Vous avez gagné la partie ! 🎉';
        jeuActif = false;
        setTimeout(reinitialiserJeu, 3000);
    } else if (scoreOrdinateur === 2) {
        elementResultat.textContent = ' L\'ordinateur a gagné la partie ! Essayez encore ! 💻';
        jeuActif = false;
        setTimeout(reinitialiserJeu, 3000);
    }
}

// 9. RÉINITIALISER LE JEU
function reinitialiserJeu() {
    scoreJoueur = 0;
    scoreOrdinateur = 0;
    jeuActif = true;
    mettreAJourScores();
    elementResultat.textContent = 'Faites votre choix !';
}

// 10. AJOUT DES ÉCOUTEURS SUR LES BOUTONS
boutonsChoix.forEach(bouton => {
    bouton.addEventListener('click', () => {
        jouerManche(bouton.id);
    });
});
