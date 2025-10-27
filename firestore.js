// import { getFirestore, addDoc, collection } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
//   // Import the functions you need from the SDKs you need
//   import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
// //   import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
//   // TODO: Add SDKs for Firebase products that you want to use
//   // https://firebase.google.com/docs/web/setup#available-libraries

//   // Your web app's Firebase configuration
//   // For Firebase JS SDK v7.20.0 and later, measurementId is optional
//   const firebaseConfig = {
//     apiKey: "AIzaSyBKYKPy3R3bdggbyVOOsZRODQXivyplMIM",
//     authDomain: "projet-47469.firebaseapp.com",
//     projectId: "projet-47469",
//     storageBucket: "projet-47469.firebasestorage.app",
//     messagingSenderId: "1035444982329",
//     appId: "1:1035444982329:web:0aed0d55c2a8069b6df3e8",
//     measurementId: "G-SSWJ767JCT"
//   };

//   // Initialize Firebase
//   const app = initializeApp(firebaseConfig);
// //   const analytics = getAnalytics(app);


// try {
//   const docRef = await addDoc(collection(db, "utilisateurs"), {
//     first: "Ada",
//     last: "Lovelace",
//     born: 1815
//   });
//   console.log("Document written with ID: ", docRef.id);
// } catch (e) {
//   console.error("Error adding document: ", e);
// }





// // Fichier : firestore.js (Doit être chargé avec <script type="module">)

// // ----------------------------------------------------------------------
// // 1. Imports du SDK Firebase V9+ (Récupère les fonctions du CDN de Google)
// // ----------------------------------------------------------------------
// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
// import { 
//     getFirestore, collection, getDocs, doc, getDoc, updateDoc, addDoc, deleteDoc 
// } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";


// // ----------------------------------------------------------------------
// // 2. Configuration Firebase (AVEC VOS CLÉS DE PROJET)
// // ----------------------------------------------------------------------
// const firebaseConfig = {
//     apiKey: "AIzaSyBKYKPy3R3bdggbyVOOsZRODQXivyplMIM",
//     authDomain: "projet-47469.firebaseapp.com",
//     projectId: "projet-47469",
//     storageBucket: "projet-47469.firebasestorage.app",
//     messagingSenderId: "1035444982329",
//     appId: "1:1035444982329:web:0aed0d55c2a8069b6df3e8",
//     measurementId: "G-SSWJ767JCT"
// };

// // Initialisation de Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app); // Obtient le service Firestore
// const etudiantsCollection = collection(db, "etudiants"); // Référence à la collection "etudiants"

// // Référence au modal Bootstrap 5
// // 'bootstrap' est disponible globalement grâce au script JS de Bootstrap chargé dans le HTML
// const modalElement = document.getElementById('formulaireModal');
// const modal = new bootstrap.Modal(modalElement);


// // ----------------------------------------------------------------------
// // 3. Fonctions d'affichage et de tableau
// // ----------------------------------------------------------------------

// /**
//  * Crée un élément <span> d'icône Material avec les styles Bootstrap.
//  * @param {string} materialName - Nom de l'icône Material (ex: 'edit', 'delete').
//  * @param {string} actionType - Type d'action pour déterminer la couleur (check, edit, delete, block).
//  * @param {string} title - Texte affiché au survol.
//  * @param {Function} onClickHandler - Fonction à exécuter au clic.
//  * @returns {HTMLSpanElement} L'élément <span> de l'icône.
//  */
// function creerIcone(materialName, actionType, title, onClickHandler) {
//     const icon = document.createElement('span');
    
//     let colorClass = 'text-primary'; 
//     if (actionType === 'check') colorClass = 'text-success';    // Vert (Bootstrap success)
//     else if (actionType === 'edit') colorClass = 'text-warning';    // Jaune (Bootstrap warning)
//     else if (actionType === 'delete') colorClass = 'text-danger';   // Rouge (Bootstrap danger)
//     else if (actionType === 'block') colorClass = 'text-secondary'; // Gris (Bootstrap secondary)
    
//     // Classes : Material Icons, couleur Bootstrap, et me-2 (margin-right)
//     icon.className = `material-icons ${colorClass} me-2`; 
//     icon.style.cursor = 'pointer'; // Nécessaire pour l'UX
//     icon.style.fontSize = '1.25rem'; 
    
//     icon.textContent = materialName;
//     icon.title = title;
//     icon.onclick = onClickHandler;
//     return icon;
// }


// /**
//  * Fonction PRINCIPALE pour lire les données de Firestore, mettre à jour le tableau et les statistiques.
//  */
// async function lireEtudiants() {
//     const tableBody = document.querySelector('#tableEtudiants tbody');
//     tableBody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Chargement des données...</td></tr>';
//     const statsDiv = document.getElementById('stats');
    
//     try {
//         const snapshot = await getDocs(etudiantsCollection); 
//         // Mappe les documents pour inclure l'ID Firestore
//         const etudiants = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
//         tableBody.innerHTML = '';
//         let etudiantLePlusAge = null;
//         let meilleureMoyenne = null;

//         if (etudiants.length === 0) {
//              tableBody.innerHTML = '<tr><td colspan="6" class="text-center text-danger">⚠️ Aucun étudiant trouvé dans la base de données.</td></tr>';
//         }

//         etudiants.forEach(etudiant => {
//             // --- 1. CALCUL DES STATISTIQUES ---
//             if (etudiant.age !== undefined && (!etudiantLePlusAge || etudiant.age > etudiantLePlusAge.age)) {
//                 etudiantLePlusAge = etudiant;
//             }
//             if (etudiant.moyenne !== undefined && (!meilleureMoyenne || etudiant.moyenne > meilleureMoyenne.moyenne)) {
//                 meilleureMoyenne = etudiant;
//             }

//             // --- 2. CRÉATION DE LA LIGNE DE TABLEAU ---
//             const row = tableBody.insertRow();
//             row.insertCell().textContent = etudiant.prenom || '-';
//             row.insertCell().textContent = etudiant.nom || '-';
//             row.insertCell().textContent = etudiant.age || '-';
//             row.insertCell().textContent = etudiant.moyenne ? parseFloat(etudiant.moyenne).toFixed(2) : '-';
            
//             // Affichage simple du statut
//             row.insertCell().textContent = etudiant.estEtudiant ? "Oui" : "Non"; 

//             // Cellule Actions
//             const actionCell = row.insertCell();
//             actionCell.className = "text-center"; 

//             // Ajout des icônes d'action
//             actionCell.appendChild(creerIcone('check_box', 'check', `Valider ${etudiant.prenom}`, () => validerEtudiant(etudiant.id)));
//             actionCell.appendChild(creerIcone('edit', 'edit', `Modifier ${etudiant.prenom}`, () => ouvrirModalEtudiant('modifier', etudiant.id)));
//             actionCell.appendChild(creerIcone('delete', 'delete', `Supprimer ${etudiant.prenom}`, () => supprimerEtudiant(etudiant.id)));
//             actionCell.appendChild(creerIcone('block', 'block', `Bloquer ${etudiant.prenom}`, () => bloquerEtudiant(etudiant.id)));
//         });

//         // --- 3. AFFICHAGE DES STATISTIQUES ---
//         if (etudiantLePlusAge && meilleureMoyenne) {
//             statsDiv.classList.remove('alert-danger');
//             statsDiv.classList.add('alert-info');
//             statsDiv.innerHTML = `**Plus Âgé** : ${etudiantLePlusAge.prenom} ${etudiantLePlusAge.nom} (${etudiantLePlusAge.age} ans) | **Meilleure moyenne** : ${meilleureMoyenne.prenom} ${meilleureMoyenne.nom} (${meilleureMoyenne.moyenne.toFixed(2)})`;
//         } else {
//              statsDiv.innerHTML = "Aucun étudiant trouvé pour calculer les statistiques.";
//         }

//     } catch (error) {
//         console.error("Erreur critique lors de la lecture de Firestore : ", error);
//         statsDiv.classList.remove('alert-info');
//         statsDiv.classList.add('alert-danger');
//         statsDiv.innerHTML = "⚠️ ÉCHEC DE LA LECTURE : Vérifiez la console (F12) pour l'erreur. **Veuillez vérifier les RÈGLES DE SÉCURITÉ FIREBASE.**";
//     }
// }

// // ----------------------------------------------------------------------
// // 4. Fonctions CRUD (Ajout/Modification/Suppression)
// // ----------------------------------------------------------------------

// /**
//  * Ouvre le modal et prépare le formulaire pour l'ajout ou la modification.
//  * Rendu global pour être appelé par le bouton HTML.
//  * @param {('ajouter'|'modifier')} mode - Le mode du formulaire.
//  * @param {string} [id=null] - L'ID du document si en mode modification.
//  */
// window.ouvrirModalEtudiant = async function (mode, id = null) {
//     document.getElementById('etudiantForm').reset();
//     document.getElementById('etudiantId').value = '';
    
//     if (mode === 'ajouter') {
//         document.getElementById('formTitle').textContent = 'Ajouter un Étudiant';
//     } else if (mode === 'modifier' && id) {
//         document.getElementById('formTitle').textContent = 'Modifier l\'Étudiant';
        
//         const docRef = doc(db, "etudiants", id);
//         const docSnap = await getDoc(docRef);

//         if (docSnap.exists()) {
//             const etudiant = docSnap.data();
//             document.getElementById('etudiantId').value = docSnap.id;
//             document.getElementById('prenom').value = etudiant.prenom || '';
//             document.getElementById('nom').value = etudiant.nom || '';
//             document.getElementById('age').value = etudiant.age || '';
//             document.getElementById('moyenne').value = etudiant.moyenne || '';
//         }
//     }
//     modal.show(); // Affiche le modal Bootstrap
// }

// // Gestion de la soumission du formulaire
// document.getElementById('etudiantForm').addEventListener('submit', async function(e) {
//     e.preventDefault();
//     const id = document.getElementById('etudiantId').value;
//     const moyenneValue = parseFloat(document.getElementById('moyenne').value);
    
//     // Collecte des données du formulaire
//     const data = {
//         prenom: document.getElementById('prenom').value,
//         nom: document.getElementById('nom').value,
//         age: parseInt(document.getElementById('age').value),
//         moyenne: moyenneValue,
//         // Logique métier: l'étudiant est considéré comme tel si la moyenne > 12
//         estEtudiant: moyenneValue > 12 
//     };

//     try {
//         if (id) {
//             // Mode modification
//             await updateDoc(doc(db, "etudiants", id), data);
//         } else {
//             // Mode ajout
//             await addDoc(etudiantsCollection, data); 
//         }
//         modal.hide(); // Cache le modal Bootstrap
//         lireEtudiants(); // Rafraîchit le tableau pour voir les changements
//     } catch (error) {
//         console.error("Erreur lors de l'enregistrement: ", error);
//         // Utiliser une alerte simple car le remplacement de confirm/alert par un modal B5 n'est pas encore fait.
//         alert("Erreur lors de l'enregistrement: " + error.message); 
//     }
// });

// /**
//  * Supprime un document étudiant.
//  * @param {string} id - L'ID du document à supprimer.
//  */
// window.supprimerEtudiant = async function (id) {
//     if (confirm("Confirmez-vous la suppression de cet étudiant ?")) {
//         try {
//             await deleteDoc(doc(db, "etudiants", id));
//             lireEtudiants();
//         } catch (error) {
//             console.error("Erreur lors de la suppression: ", error);
//             alert("Erreur lors de la suppression: " + error.message);
//         }
//     }
// }

// // Fonctions d'action simples (ces alertes devraient être remplacées par une logique Firestore plus tard)
// window.validerEtudiant = function (id) { alert(`Action: Validation de l'étudiant ID: ${id}.`); }
// window.bloquerEtudiant = function (id) { alert(`Action: Blocage de l'étudiant ID: ${id}.`); }


// // ----------------------------------------------------------------------
// // 5. Lancement (Démarre la lecture de Firestore au chargement de la page)
// // ----------------------------------------------------------------------
// document.addEventListener('DOMContentLoaded', lireEtudiants);














































// ----------------------------------------------------------------------
// 1. Imports du SDK Firebase V9+ (Récupère les fonctions du CDN de Google)
// ----------------------------------------------------------------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { 
    getFirestore, collection, getDocs, doc, getDoc, updateDoc, addDoc, deleteDoc 
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";


// ----------------------------------------------------------------------
// 2. Configuration Firebase (AVEC VOS CLÉS DE PROJET)
// ----------------------------------------------------------------------
const firebaseConfig = {
    apiKey: "AIzaSyBKYKPy3R3bdggbyVOOsZRODQXivyplMIM",
    authDomain: "projet-47469.firebaseapp.com",
    projectId: "projet-47469",
    storageBucket: "projet-47469.firebasestorage.app",
    messagingSenderId: "1035444982329",
    appId: "1:1035444982329:web:0aed0d55c2a8069b6df3e8",
    measurementId: "G-SSWJ767JCT"
};

// Initialisation de Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app); // Obtient le service Firestore
const etudiantsCollection = collection(db, "etudiants"); // Référence à la collection "etudiants"

// Référence au modal Bootstrap 5
// 'bootstrap' est disponible globalement grâce au script JS de Bootstrap chargé dans le HTML
const modalElement = document.getElementById('formulaireModal');
const modal = new bootstrap.Modal(modalElement);


// ----------------------------------------------------------------------
// 3. Fonctions d'affichage et de tableau
// ----------------------------------------------------------------------

/**
 * Crée un élément <span> d'icône Material avec les styles Bootstrap.
 * @param {string} materialName - Nom de l'icône Material (ex: 'edit', 'delete').
 * @param {string} actionType - Type d'action pour déterminer la couleur (check, edit, delete, block).
 * @param {string} title - Texte affiché au survol.
 * @param {Function} onClickHandler - Fonction à exécuter au clic.
 * @returns {HTMLSpanElement} L'élément <span> de l'icône.
 */
function creerIcone(materialName, actionType, title, onClickHandler) {
    const icon = document.createElement('span');
    
    let colorClass = 'text-primary'; 
    if (actionType === 'check') colorClass = 'text-success';    // Vert (Bootstrap success)
    else if (actionType === 'edit') colorClass = 'text-warning';    // Jaune (Bootstrap warning)
    else if (actionType === 'delete') colorClass = 'text-danger';   // Rouge (Bootstrap danger)
    else if (actionType === 'block') colorClass = 'text-secondary'; // Gris (Bootstrap secondary)
    
    // Classes : Material Icons, couleur Bootstrap, et me-2 (margin-right)
    icon.className = `material-icons ${colorClass} me-2`; 
    icon.style.cursor = 'pointer'; // Nécessaire pour l'UX
    icon.style.fontSize = '1.25rem'; 
    
    icon.textContent = materialName;
    icon.title = title;
    icon.onclick = onClickHandler;
    return icon;
}


/**
 * Fonction PRINCIPALE pour lire les données de Firestore, mettre à jour le tableau et les statistiques.
 */
async function lireEtudiants() {
    const tableBody = document.querySelector('#tableEtudiants tbody');
    tableBody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Chargement des données...</td></tr>';
    const statsDiv = document.getElementById('stats');
    
    try {
        const snapshot = await getDocs(etudiantsCollection); 
        // Mappe les documents pour inclure l'ID Firestore
        const etudiants = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        tableBody.innerHTML = '';
        let etudiantLePlusAge = null;
        let meilleureMoyenne = null;

        if (etudiants.length === 0) {
             tableBody.innerHTML = '<tr><td colspan="6" class="text-center text-danger">⚠️ Aucun étudiant trouvé dans la base de données.</td></tr>';
        }

        etudiants.forEach(etudiant => {
            // --- 1. CALCUL DES STATISTIQUES ---
            if (etudiant.age !== undefined && (!etudiantLePlusAge || etudiant.age > etudiantLePlusAge.age)) {
                etudiantLePlusAge = etudiant;
            }
            if (etudiant.moyenne !== undefined && (!meilleureMoyenne || etudiant.moyenne > meilleureMoyenne.moyenne)) {
                meilleureMoyenne = etudiant;
            }

            // --- 2. CRÉATION DE LA LIGNE DE TABLEAU ---
            const row = tableBody.insertRow();
            row.insertCell().textContent = etudiant.prenom || '-';
            row.insertCell().textContent = etudiant.nom || '-';
            row.insertCell().textContent = etudiant.age || '-';
            row.insertCell().textContent = etudiant.moyenne ? parseFloat(etudiant.moyenne).toFixed(2) : '-';
            
            // Affichage simple du statut
            row.insertCell().textContent = etudiant.estEtudiant ? "Oui" : "Non"; 

            // Cellule Actions
            const actionCell = row.insertCell();
            actionCell.className = "text-center"; 

            // Ajout des icônes d'action
            actionCell.appendChild(creerIcone('check_box', 'check', `Valider ${etudiant.prenom}`, () => validerEtudiant(etudiant.id)));
            actionCell.appendChild(creerIcone('edit', 'edit', `Modifier ${etudiant.prenom}`, () => ouvrirModalEtudiant('modifier', etudiant.id)));
            actionCell.appendChild(creerIcone('delete', 'delete', `Supprimer ${etudiant.prenom}`, () => supprimerEtudiant(etudiant.id)));
            actionCell.appendChild(creerIcone('block', 'block', `Bloquer ${etudiant.prenom}`, () => bloquerEtudiant(etudiant.id)));
        });

        // --- 3. AFFICHAGE DES STATISTIQUES ---
        if (etudiantLePlusAge && meilleureMoyenne) {
            statsDiv.classList.remove('alert-danger');
            statsDiv.classList.add('alert-info');
            statsDiv.innerHTML = `**Plus Âgé** : ${etudiantLePlusAge.prenom} ${etudiantLePlusAge.nom} (${etudiantLePlusAge.age} ans) | **Meilleure moyenne** : ${meilleureMoyenne.prenom} ${meilleureMoyenne.nom} (${meilleureMoyenne.moyenne.toFixed(2)})`;
        } else {
             statsDiv.innerHTML = "Aucun étudiant trouvé pour calculer les statistiques.";
        }

    } catch (error) {
        console.error("Erreur critique lors de la lecture de Firestore : ", error);
        statsDiv.classList.remove('alert-info');
        statsDiv.classList.add('alert-danger');
        statsDiv.innerHTML = "⚠️ ÉCHEC DE LA LECTURE : Vérifiez la console (F12) pour l'erreur. **Veuillez vérifier les RÈGLES DE SÉCURITÉ FIREBASE.**";
    }
}

// ----------------------------------------------------------------------
// 4. Fonctions CRUD (Ajout/Modification/Suppression)
// ----------------------------------------------------------------------

/**
 * Ouvre le modal et prépare le formulaire pour l'ajout ou la modification.
 * Rendu global pour être appelé par le bouton HTML.
 * @param {('ajouter'|'modifier')} mode - Le mode du formulaire.
 * @param {string} [id=null] - L'ID du document si en mode modification.
 */
window.ouvrirModalEtudiant = async function (mode, id = null) {
    document.getElementById('etudiantForm').reset();
    document.getElementById('etudiantId').value = '';
    
    if (mode === 'ajouter') {
        document.getElementById('formTitle').textContent = 'Ajouter un Étudiant';
    } else if (mode === 'modifier' && id) {
        document.getElementById('formTitle').textContent = 'Modifier l\'Étudiant';
        
        const docRef = doc(db, "etudiants", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const etudiant = docSnap.data();
            document.getElementById('etudiantId').value = docSnap.id;
            document.getElementById('prenom').value = etudiant.prenom || '';
            document.getElementById('nom').value = etudiant.nom || '';
            document.getElementById('age').value = etudiant.age || '';
            document.getElementById('moyenne').value = etudiant.moyenne || '';
        }
    }
    modal.show(); // Affiche le modal Bootstrap
}

// Gestion de la soumission du formulaire
document.getElementById('etudiantForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const id = document.getElementById('etudiantId').value;
    const moyenneValue = parseFloat(document.getElementById('moyenne').value);
    
    // Collecte des données du formulaire
    const data = {
        prenom: document.getElementById('prenom').value,
        nom: document.getElementById('nom').value,
        age: parseInt(document.getElementById('age').value),
        moyenne: moyenneValue,
        // Logique métier: l'étudiant est considéré comme tel si la moyenne > 12
        estEtudiant: moyenneValue > 12 
    };

    try {
        if (id) {
            // Mode modification
            await updateDoc(doc(db, "etudiants", id), data);
        } else {
            // Mode ajout
            await addDoc(etudiantsCollection, data); 
        }
        modal.hide(); // Cache le modal Bootstrap
        lireEtudiants(); // Rafraîchit le tableau pour voir les changements
    } catch (error) {
        console.error("Erreur lors de l'enregistrement: ", error);
        // Utiliser une alerte simple car le remplacement de confirm/alert par un modal B5 n'est pas encore fait.
        alert("Erreur lors de l'enregistrement: " + error.message); 
    }
});

/**
 * Supprime un document étudiant.
 * @param {string} id - L'ID du document à supprimer.
 */
window.supprimerEtudiant = async function (id) {
    if (confirm("Confirmez-vous la suppression de cet étudiant ?")) {
        try {
            await deleteDoc(doc(db, "etudiants", id));
            lireEtudiants();
        } catch (error) {
            console.error("Erreur lors de la suppression: ", error);
            alert("Erreur lors de la suppression: " + error.message);
        }
    }
}

// Fonctions d'action simples (ces alertes devraient être remplacées par une logique Firestore plus tard)
window.validerEtudiant = function (id) { alert(`Action: Validation de l'étudiant ID: ${id}.`); }
window.bloquerEtudiant = function (id) { alert(`Action: Blocage de l'étudiant ID: ${id}.`); }


// ----------------------------------------------------------------------
// 5. Lancement (Démarre la lecture de Firestore au chargement de la page)
// ----------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', lireEtudiants);
