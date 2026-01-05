// ========== TRADUCTIONS ==========
const translations = {
  fr: {
    dashboard: "Tableau de bord",
    accueil: "Accueil",
    livres: "Livres",
    auteurs: "Auteurs",
    adherents: "Adhérents",
    emprunts: "Emprunts",
    retours: "Retours",
    deconnexion: "Déconnexion",
    listeLivres: "Liste des Livres",
    listeAuteurs: "Liste des Auteurs",
    listeAdherents: "Liste des Adhérents",
    listeEmprunts: "Liste des Emprunts",
    listeRetours: "Liste des Retours",
    titre: "Titre",
    auteur: "Auteur",
    annee: "Année",
    nom: "Nom",
    prenom: "Prénom",
    nombreLivres: "Nombre de livres",
    email: "Email",
    telephone: "Téléphone",
    livre: "Livre",
    adherent: "Adhérent",
    dateEmprunt: "Date d'emprunt",
    dateRetour: "Date de retour",
    statut: "Statut",
    actions: "Actions",
    ajouterLivre: "+ Ajouter un livre",
    ajouterAuteur: "+ Ajouter un auteur",
    ajouterAdherent: "+ Ajouter un adhérent",
    ajouterEmprunt: "+ Ajouter un emprunt",
    enCours: "En cours",
    termine: "Terminé",
    rechercher: "Rechercher...",
    filtrer: "Filtrer",
    exporter: "Exporter CSV",
    voirDetails: "Voir détails",
    modifier: "Modifier",
    supprimer: "Supprimer",
    confirmerSuppression: "Êtes-vous sûr de vouloir supprimer cet élément ?",
    annuler: "Annuler",
    confirmer: "Confirmer",
    ajoute: "ajouté avec succès!",
    modifie: "modifié avec succès!",
    supprime: "supprimé avec succès!"
  },
  en: {
    dashboard: "Dashboard",
    accueil: "Home",
    livres: "Books",
    auteurs: "Authors",
    adherents: "Members",
    emprunts: "Loans",
    retours: "Returns",
    deconnexion: "Logout",
    listeLivres: "Book List",
    listeAuteurs: "Author List",
    listeAdherents: "Member List",
    listeEmprunts: "Loan List",
    listeRetours: "Return List",
    titre: "Title",
    auteur: "Author",
    annee: "Year",
    nom: "Last Name",
    prenom: "First Name",
    nombreLivres: "Number of books",
    email: "Email",
    telephone: "Phone",
    livre: "Book",
    adherent: "Member",
    dateEmprunt: "Loan date",
    dateRetour: "Return date",
    statut: "Status",
    actions: "Actions",
    ajouterLivre: "+ Add book",
    ajouterAuteur: "+ Add author",
    ajouterAdherent: "+ Add member",
    ajouterEmprunt: "+ Add loan",
    enCours: "In progress",
    termine: "Completed",
    rechercher: "Search...",
    filtrer: "Filter",
    exporter: "Export CSV",
    voirDetails: "View details",
    modifier: "Edit",
    supprimer: "Delete",
    confirmerSuppression: "Are you sure you want to delete this item?",
    annuler: "Cancel",
    confirmer: "Confirm",
    ajoute: "added successfully!",
    modifie: "updated successfully!",
    supprime: "deleted successfully!"
  },
  ar: {
    dashboard: "لوحة القيادة",
    accueil: "الرئيسية",
    livres: "الكتب",
    auteurs: "المؤلفون",
    adherents: "الأعضاء",
    emprunts: "الإعارات",
    retours: "الإرجاعات",
    deconnexion: "تسجيل الخروج",
    listeLivres: "قائمة الكتب",
    listeAuteurs: "قائمة المؤلفين",
    listeAdherents: "قائمة الأعضاء",
    listeEmprunts: "قائمة الإعارات",
    listeRetours: "قائمة الإرجاعات",
    titre: "العنوان",
    auteur: "المؤلف",
    annee: "السنة",
    nom: "اللقب",
    prenom: "الاسم",
    nombreLivres: "عدد الكتب",
    email: "البريد الإلكتروني",
    telephone: "الهاتف",
    livre: "الكتاب",
    adherent: "العضو",
    dateEmprunt: "تاريخ الإعارة",
    dateRetour: "تاريخ الإرجاع",
    statut: "الحالة",
    actions: "الإجراءات",
    ajouterLivre: "+ إضافة كتاب",
    ajouterAuteur: "+ إضافة مؤلف",
    ajouterAdherent: "+ إضافة عضو",
    ajouterEmprunt: "+ إضافة إعارة",
    enCours: "جارية",
    termine: "مكتملة",
    rechercher: "بحث...",
    filtrer: "تصفية",
    exporter: "تصدير CSV",
    voirDetails: "عرض التفاصيل",
    modifier: "تعديل",
    supprimer: "حذف",
    confirmerSuppression: "هل أنت متأكد من حذف هذا العنصر؟",
    annuler: "إلغاء",
    confirmer: "تأكيد",
    ajoute: "تمت الإضافة بنجاح!",
    modifie: "تم التعديل بنجاح!",
    supprime: "تم الحذف بنجاح!"
  }
};

let currentLang = 'fr';

// Fonction helper pour traduction
function t(key) {
  return translations[currentLang][key] || key;
}

// ========== DONNÉES SIMULÉES ==========
let livres = [
  { id: 1, titre: "1984", auteurId: 1, annee: 1949, isbn: "978-0451524935", pages: 328, disponible: true },
  { id: 2, titre: "Le Petit Prince", auteurId: 2, annee: 1943, isbn: "978-0156012195", pages: 96, disponible: false },
  { id: 3, titre: "Animal Farm", auteurId: 1, annee: 1945, isbn: "978-0451526342", pages: 112, disponible: true },
  { id: 4, titre: "Vol de nuit", auteurId: 2, annee: 1931, isbn: "978-2070360048", pages: 192, disponible: true },
  { id: 5, titre: "Fahrenheit 451", auteurId: 3, annee: 1953, isbn: "978-1451673319", pages: 249, disponible: true }
];

let auteurs = [
  { id: 1, nom: "Orwell", prenom: "George", dateNaissance: "1903-06-25", nationalite: "Britannique" },
  { id: 2, nom: "Saint-Exupéry", prenom: "Antoine de", dateNaissance: "1900-06-29", nationalite: "Française" },
  { id: 3, nom: "Bradbury", prenom: "Ray", dateNaissance: "1920-08-22", nationalite: "Américaine" }
];

let adherents = [
  { id: 1, nom: "Dupont", prenom: "Jean", email: "jean.dupont@email.com", telephone: "0612345678", dateInscription: "2023-01-15" },
  { id: 2, nom: "Martin", prenom: "Sophie", email: "sophie.martin@email.com", telephone: "0623456789", dateInscription: "2023-03-20" },
  { id: 3, nom: "Benali", prenom: "Ahmed", email: "ahmed.benali@email.com", telephone: "0634567890", dateInscription: "2023-05-10" }
];

let emprunts = [
  { id: 1, livreId: 2, adherentId: 1, dateEmprunt: "2024-12-15", dateRetourPrevue: "2025-01-15", statut: "En cours" },
  { id: 2, livreId: 1, adherentId: 2, dateEmprunt: "2024-12-20", dateRetourPrevue: "2025-01-20", statut: "En cours" }
];

let retours = [
  { id: 1, livreId: 3, adherentId: 3, dateRetour: "2024-12-10", dateEmprunt: "2024-11-10" }
];

// Variables pour la pagination
let currentPage = {
  livres: 1,
  auteurs: 1,
  adherents: 1,
  emprunts: 1,
  retours: 1
};
const itemsPerPage = 5;

// ========== INITIALISATION ==========
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM chargé');
  console.log('Livres:', livres);
  console.log('Auteurs:', auteurs);
  
  initNavigation();
  initLanguageSelector();
  mettreAJourStats();
  chargerPage('accueil');
});

function initNavigation() {
  const menuLinks = document.querySelectorAll('.menu a');
  const pages = document.querySelectorAll('.page');

  menuLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetPage = this.getAttribute('data-page');

      menuLinks.forEach(l => l.classList.remove('active'));
      pages.forEach(p => p.classList.remove('active'));

      this.classList.add('active');
      document.getElementById(targetPage).classList.add('active');

      chargerPage(targetPage);
    });
  });
}

function initLanguageSelector() {
  const langSelect = document.getElementById('lang');
  if (langSelect) {
    langSelect.addEventListener('change', function(e) {
      changerLangue(e.target.value);
    });
  }
}

// ========== GESTION DES LANGUES ==========
function changerLangue(lang) {
  currentLang = lang;
  
  // Direction RTL pour l'arabe
  if (lang === 'ar') {
    document.body.setAttribute('dir', 'rtl');
  } else {
    document.body.setAttribute('dir', 'ltr');
  }

  // Mettre à jour le menu
  document.querySelectorAll('.menu a').forEach(link => {
    const page = link.getAttribute('data-page');
    if (translations[lang][page]) {
      link.textContent = translations[lang][page];
    }
  });

  // Mettre à jour le bouton de déconnexion
  const logoutBtn = document.querySelector('.btn-logout');
  if (logoutBtn) logoutBtn.textContent = t('deconnexion');

  // Mettre à jour les labels des stats
  const statsLabels = document.querySelectorAll('.stat-label');
  if (statsLabels.length >= 4) {
    statsLabels[0].textContent = t('livres');
    statsLabels[1].textContent = t('auteurs');
    statsLabels[2].textContent = t('adherents');
    statsLabels[3].textContent = t('emprunts');
  }

  // Recharger la page active
  const activePage = document.querySelector('.page.active');
  if (activePage) {
    chargerPage(activePage.id);
  }
}

// ========== MISE À JOUR DES STATS ==========
function mettreAJourStats() {
  const totalLivres = document.getElementById('total-livres');
  const totalAuteurs = document.getElementById('total-auteurs');
  const totalAdherents = document.getElementById('total-adherents');
  const totalEmprunts = document.getElementById('total-emprunts');

  if (totalLivres) totalLivres.textContent = livres.length;
  if (totalAuteurs) totalAuteurs.textContent = auteurs.length;
  if (totalAdherents) totalAdherents.textContent = adherents.length;
  if (totalEmprunts) totalEmprunts.textContent = emprunts.filter(e => e.statut === "En cours").length;
}

// ========== CHARGEMENT DES PAGES ==========
function chargerPage(page) {
  console.log('Chargement page:', page);
  switch(page) {
    case 'livres':
      afficherLivres();
      break;
    case 'auteurs':
      afficherAuteurs();
      break;
    case 'adherents':
      afficherAdherents();
      break;
    case 'emprunts':
      afficherEmprunts();
      break;
    case 'retours':
      afficherRetours();
      break;
    case 'accueil':
      mettreAJourStats();
      break;
  }
}

// ========== AFFICHAGE LIVRES ==========
function afficherLivres(filteredData = null) {
  const tbody = document.getElementById('table-livres');
  const page = document.getElementById('livres');
  
  if (!tbody) {
    console.error('table-livres non trouvé');
    return;
  }
  
  const donnees = filteredData || livres;
  console.log('Affichage livres:', donnees);
  
  tbody.innerHTML = '';

  // Pagination
  const start = (currentPage.livres - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const paginatedData = donnees.slice(start, end);

  paginatedData.forEach(livre => {
    const auteur = auteurs.find(a => a.id === livre.auteurId);
    console.log('Livre:', livre, 'Auteur:', auteur);
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${livre.id}</td>
      <td>${livre.titre}</td>
      <td>${auteur ? (auteur.prenom + ' ' + auteur.nom) : 'Auteur inconnu'}</td>
      <td>${livre.annee}</td>
      <td class="actions-cell">
        <button onclick="voirDetailsLivre(${livre.id})" class="btn-action btn-view" title="Voir">👁️</button>
        <button onclick="modifierLivre(${livre.id})" class="btn-action btn-edit" title="Modifier">✏️</button>
        <button onclick="supprimerLivre(${livre.id})" class="btn-action btn-delete" title="Supprimer">🗑️</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  ajouterControles(page, 'livres', livres, afficherLivres);
  ajouterPagination(page, 'livres', donnees.length, afficherLivres);
}

// ========== CRUD LIVRES ==========
function ajouterLivre() {
  const titre = prompt(t('titre') + ":");
  if (!titre) return;
  
  const auteurId = parseInt(prompt("ID " + t('auteur') + ":"));
  const annee = parseInt(prompt(t('annee') + ":"));
  const isbn = prompt("ISBN:");
  const pages = parseInt(prompt("Pages:"));

  const nouveauLivre = {
    id: genererNouvelId(livres),
    titre,
    auteurId,
    annee,
    isbn,
    pages,
    disponible: true
  };

  livres.push(nouveauLivre);
  afficherLivres();
  mettreAJourStats();
  alert(t('livre') + " " + t('ajoute'));
}

function modifierLivre(id) {
  const livre = livres.find(l => l.id === id);
  if (!livre) return;

  const titre = prompt(t('titre') + ":", livre.titre);
  if (titre) livre.titre = titre;

  const annee = prompt(t('annee') + ":", livre.annee);
  if (annee) livre.annee = parseInt(annee);

  afficherLivres();
  alert(t('livre') + " " + t('modifie'));
}

function supprimerLivre(id) {
  if (confirm(t('confirmerSuppression'))) {
    livres = livres.filter(l => l.id !== id);
    afficherLivres();
    mettreAJourStats();
    alert(t('livre') + " " + t('supprime'));
  }
}

function voirDetailsLivre(id) {
  const livre = livres.find(l => l.id === id);
  if (!livre) return;
  
  const auteur = auteurs.find(a => a.id === livre.auteurId);
  const details = `
${t('titre')}: ${livre.titre}
${t('auteur')}: ${auteur ? auteur.prenom + ' ' + auteur.nom : 'Inconnu'}
${t('annee')}: ${livre.annee}
ISBN: ${livre.isbn}
Pages: ${livre.pages}
Disponible: ${livre.disponible ? 'Oui' : 'Non'}
  `;
  alert(details);
}

// ========== AFFICHAGE AUTEURS ==========
function afficherAuteurs(filteredData = null) {
  const tbody = document.getElementById('table-auteurs');
  const page = document.getElementById('auteurs');
  if (!tbody) return;

  // On s'assure d'utiliser les auteurs, pas les retours
  const donnees = filteredData || auteurs; 
  tbody.innerHTML = '';

  const start = (currentPage.auteurs - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const paginatedData = donnees.slice(start, end);

  paginatedData.forEach(auteur => {
    const nbLivres = livres.filter(l => l.auteurId === auteur.id).length;
    tbody.innerHTML += `
      <tr>
        <td>${auteur.id}</td>
        <td>${auteur.nom}</td>
        <td>${auteur.prenom}</td>
        <td>${nbLivres}</td>
        <td>
          <button onclick="voirDetailsAuteur(${auteur.id})">👁️</button>
          <button onclick="modifierAuteur(${auteur.id})">✏️</button>
          <button onclick="supprimerAuteur(${auteur.id})">🗑️</button>
        </td>
      </tr>`;
  });

  // ICI : On force l'entité 'auteurs' pour corriger le bouton
  ajouterControles(page, 'auteurs', auteurs, afficherAuteurs);
  ajouterPagination(page, 'auteurs', donnees.length, afficherAuteurs);
}

  // Correction : On passe bien 'auteurs' pour que le bouton "+" appelle ajouterAuteur
  ajouterControles(page, 'auteurs', auteurs, afficherAuteurs);
  ajouterPagination(page, 'auteurs', donnees.length, afficherAuteurs);


  
function voirDetailsRetour(id) {
  const retour = retours.find(r => r.id === id);
  if (!retour) return;
  
  const livre = livres.find(l => l.id === retour.livreId);
  const adherent = adherents.find(a => a.id === retour.adherentId);
  
  const details = `
${t('livre')}: ${livre ? livre.titre : 'Inconnu'}
${t('adherent')}: ${adherent ? adherent.nom + ' ' + adherent.prenom : 'Inconnu'}
${t('dateEmprunt')}: ${retour.dateEmprunt}
${t('dateRetour')}: ${retour.dateRetour}
  `;
  alert(details);
}

function supprimerRetour(id) {
  if (confirm(t('confirmerSuppression'))) {
    retours = retours.filter(r => r.id !== id);
    afficherRetours();
    alert("Retour " + t('supprime'));
  }
}

// ========== CONTRÔLES (RECHERCHE, FILTRES, EXPORT) ==========
function ajouterControles(page, entityType, data, refreshFunc) {
  // Supprimer les contrôles existants
  const existingControls = page.querySelector('.table-controls');
  if (existingControls) existingControls.remove();

  const controlsDiv = document.createElement('div');
  controlsDiv.className = 'table-controls';
  controlsDiv.style.cssText = 'margin: 20px 0; display: flex; gap: 10px; flex-wrap: wrap; align-items: center;';

  // Bouton Ajouter
  const btnAdd = document.createElement('button');
  btnAdd.className = 'btn-add';
  btnAdd.textContent = t(`ajouter${entityType.charAt(0).toUpperCase() + entityType.slice(1, -1)}`);
  btnAdd.style.cssText = 'padding: 10px 20px; background: #28a745; color: white; border: none; border-radius: 5px; cursor: pointer;';
  
  btnAdd.onclick = () => {
    switch(entityType) {
      case 'livres': ajouterLivre(); break;
      case 'auteurs': ajouterAuteur(); break;
      case 'adherents': ajouterAdherent(); break;
      case 'emprunts': ajouterEmprunt(); break;
    }
  };

  // Barre de recherche
  const searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.placeholder = t('rechercher');
  searchInput.className = 'search-input';
  searchInput.style.cssText = 'padding: 10px; border: 1px solid #ddd; border-radius: 5px; flex: 1; min-width: 200px;';
  
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = data.filter(item => {
      return Object.values(item).some(val => 
        String(val).toLowerCase().includes(searchTerm)
      );
    });
    refreshFunc(filtered);
  });

  // Bouton Export CSV
  const btnExport = document.createElement('button');
  btnExport.textContent = t('exporter');
  btnExport.className = 'btn-export';
  btnExport.style.cssText = 'padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;';
  btnExport.onclick = () => exporterCSV(data, `${entityType}.csv`);

  // Tri par colonne
  const sortSelect = document.createElement('select');
  sortSelect.className = 'sort-select';
  sortSelect.style.cssText = 'padding: 10px; border: 1px solid #ddd; border-radius: 5px;';
  
  const sortOption = document.createElement('option');
  sortOption.value = '';
  sortOption.textContent = t('filtrer');
  sortSelect.appendChild(sortOption);

  if (data.length > 0) {
    Object.keys(data[0]).forEach(key => {
      const option = document.createElement('option');
      option.value = key;
      option.textContent = `Trier par ${key}`;
      sortSelect.appendChild(option);
    });
  }

  sortSelect.addEventListener('change', (e) => {
    if (e.target.value) {
      const sorted = [...data].sort((a, b) => {
        const valA = a[e.target.value];
        const valB = b[e.target.value];
        if (typeof valA === 'number') return valA - valB;
        return String(valA).localeCompare(String(valB));
      });
      refreshFunc(sorted);
    } else {
      refreshFunc();
    }
  });

  controlsDiv.appendChild(btnAdd);
  controlsDiv.appendChild(searchInput);
  controlsDiv.appendChild(sortSelect);
  controlsDiv.appendChild(btnExport);

  const table = page.querySelector('table');
  table.parentNode.insertBefore(controlsDiv, table);
}

// ========== PAGINATION ==========
function ajouterPagination(page, entityType, totalItems, refreshFunc) {
  const existingPagination = page.querySelector('.pagination');
  if (existingPagination) existingPagination.remove();

  const totalPages = Math.ceil(totalItems / itemsPerPage);
  if (totalPages <= 1) return;

  const paginationDiv = document.createElement('div');
  paginationDiv.className = 'pagination';
  paginationDiv.style.cssText = 'display: flex; justify-content: center; gap: 10px; margin-top: 20px;';

  // Bouton Précédent
  const btnPrev = document.createElement('button');
  btnPrev.textContent = '← Précédent';
  btnPrev.disabled = currentPage[entityType] === 1;
  btnPrev.style.cssText = `padding: 8px 16px; border: 1px solid #ddd; border-radius: 5px; cursor: ${currentPage[entityType] === 1 ? 'not-allowed' : 'pointer'}; background: ${currentPage[entityType] === 1 ? '#f0f0f0' : 'white'};`;
  btnPrev.onclick = () => {
    if (currentPage[entityType] > 1) {
      currentPage[entityType]--;
      refreshFunc();
    }
  };
}
  


// ========== EXPORT CSV ==========
function exporterCSV(data, filename) {
  if (data.length === 0) {
    alert("Aucune donnée à exporter!");
    return;
  }
  
  const headers = Object.keys(data[0]).join(',');
  const rows = data.map(item => {
    return Object.values(item).map(val => {
      // Échapper les virgules et guillemets
      if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) {
        return `"${val.replace(/"/g, '""')}"`;
      }
      return val;
    }).join(',');
  });
  
  const csv = [headers, ...rows].join('\n');
  
  // Ajouter BOM pour UTF-8
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csv], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}

// ========== UTILITAIRES ==========
function genererNouvelId(array) {
  return array.length > 0 ? Math.max(...array.map(item => item.id)) + 1 : 1;
}const donnees = filteredData || auteurs;
  tbody.innerHTML = '';

  const start = (currentPage.auteurs - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const paginatedData = donnees.slice(start, end);

  paginatedData.forEach(auteur => {
    const nbLivres = livres.filter(l => l.auteurId === auteur.id).length;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${auteur.id}</td>
      <td>${auteur.nom}</td>
      <td>${auteur.prenom}</td>
      <td>${nbLivres}</td>
      <td class="actions-cell">
        <button onclick="voirDetailsAuteur(${auteur.id})" class="btn-action btn-view">👁️</button>
        <button onclick="modifierAuteur(${auteur.id})" class="btn-action btn-edit">✏️</button>
        <button onclick="supprimerAuteur(${auteur.id})" class="btn-action btn-delete">🗑️</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  ajouterControles(page, 'auteurs', auteurs, afficherAuteurs);
  ajouterPagination(page, 'auteurs', donnees.length, afficherAuteurs);


function ajouterAuteur() {
  const nom = prompt(t('nom') + ":");
  if (!nom) return;
  
  const prenom = prompt(t('prenom') + ":");
  const dateNaissance = prompt("Date de naissance (YYYY-MM-DD):");
  const nationalite = prompt("Nationalité:");

  const nouvelAuteur = {
    id: genererNouvelId(auteurs),
    nom,
    prenom,
    dateNaissance,
    nationalite
  };

  auteurs.push(nouvelAuteur);
  afficherAuteurs();
  mettreAJourStats();
  alert(t('auteur') + " " + t('ajoute'));
}

function modifierAuteur(id) {
  const auteur = auteurs.find(a => a.id === id);
  if (!auteur) return;

  const nom = prompt(t('nom') + ":", auteur.nom);
  if (nom) auteur.nom = nom;

  const prenom = prompt(t('prenom') + ":", auteur.prenom);
  if (prenom) auteur.prenom = prenom;

  afficherAuteurs();
  alert(t('auteur') + " " + t('modifie'));
}

function supprimerAuteur(id) {
  const nbLivres = livres.filter(l => l.auteurId === id).length;
  if (nbLivres > 0) {
    alert("Impossible de supprimer cet auteur car il a des livres associés.");
    return;
  }

  if (confirm(t('confirmerSuppression'))) {
    auteurs = auteurs.filter(a => a.id !== id);
    afficherAuteurs();
    mettreAJourStats();
    alert(t('auteur') + " " + t('supprime'));
  }
}

function voirDetailsAuteur(id) {
  const auteur = auteurs.find(a => a.id === id);
  if (!auteur) return;
  
  const nbLivres = livres.filter(l => l.auteurId === auteur.id).length;
  const details = `
${t('nom')}: ${auteur.nom}
${t('prenom')}: ${auteur.prenom}
Date de naissance: ${auteur.dateNaissance}
Nationalité: ${auteur.nationalite}
${t('nombreLivres')}: ${nbLivres}
  `;
  alert(details);
}

// ========== AFFICHAGE ADHERENTS ==========
function afficherAdherents(filteredData = null) {
  const tbody = document.getElementById('table-adherents');
  const page = document.getElementById('adherents');
  
  if (!tbody) return;
  
  const donnees = filteredData || adherents;
  tbody.innerHTML = '';

  const start = (currentPage.adherents - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const paginatedData = donnees.slice(start, end);

  paginatedData.forEach(adherent => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${adherent.id}</td>
      <td>${adherent.nom} ${adherent.prenom}</td>
      <td>${adherent.email}</td>
      <td>${adherent.telephone}</td>
      <td class="actions-cell">
        <button onclick="voirDetailsAdherent(${adherent.id})" class="btn-action btn-view">👁️</button>
        <button onclick="modifierAdherent(${adherent.id})" class="btn-action btn-edit">✏️</button>
        <button onclick="supprimerAdherent(${adherent.id})" class="btn-action btn-delete">🗑️</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  ajouterControles(page, 'adherents', adherents, afficherAdherents);
  ajouterPagination(page, 'adherents', donnees.length, afficherAdherents);
}

function ajouterAdherent() {
  const nom = prompt(t('nom') + ":");
  if (!nom) return;
  
  const prenom = prompt(t('prenom') + ":");
  const email = prompt("Email:");
  const telephone = prompt(t('telephone') + ":");

  const nouvelAdherent = {
    id: genererNouvelId(adherents),
    nom,
    prenom,
    email,
    telephone,
    dateInscription: new Date().toISOString().split('T')[0]
  };

  adherents.push(nouvelAdherent);
  afficherAdherents();
  mettreAJourStats();
  alert(t('adherent') + " " + t('ajoute'));
}

function modifierAdherent(id) {
  const adherent = adherents.find(a => a.id === id);
  if (!adherent) return;

  const nom = prompt(t('nom') + ":", adherent.nom);
  if (nom) adherent.nom = nom;

  const email = prompt("Email:", adherent.email);
  if (email) adherent.email = email;

  const telephone = prompt(t('telephone') + ":", adherent.telephone);
  if (telephone) adherent.telephone = telephone;

  afficherAdherents();
  alert(t('adherent') + " " + t('modifie'));
}

function supprimerAdherent(id) {
  if (confirm(t('confirmerSuppression'))) {
    adherents = adherents.filter(a => a.id !== id);
    afficherAdherents();
    mettreAJourStats();
    alert(t('adherent') + " " + t('supprime'));
  }
}

function voirDetailsAdherent(id) {
  const adherent = adherents.find(a => a.id === id);
  if (!adherent) return;
  
  const details = `
${t('nom')}: ${adherent.nom}
${t('prenom')}: ${adherent.prenom}
Email: ${adherent.email}
${t('telephone')}: ${adherent.telephone}
Date d'inscription: ${adherent.dateInscription}
  `;
  alert(details);
}

// ========== AFFICHAGE EMPRUNTS ==========
function afficherEmprunts(filteredData = null) {
  const tbody = document.getElementById('table-emprunts');
  const page = document.getElementById('emprunts');
  
  if (!tbody) return;
  
  const donnees = filteredData || emprunts;
  tbody.innerHTML = '';

  const start = (currentPage.emprunts - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const paginatedData = donnees.slice(start, end);

  paginatedData.forEach(emprunt => {
    const livre = livres.find(l => l.id === emprunt.livreId);
    const adherent = adherents.find(a => a.id === emprunt.adherentId);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${emprunt.id}</td>
      <td>${livre ? livre.titre : 'Livre inconnu'}</td>
      <td>${adherent ? (adherent.nom + ' ' + adherent.prenom) : 'Adhérent inconnu'}</td>
      <td>${emprunt.dateEmprunt}</td>
      <td><span class="badge ${emprunt.statut === 'En cours' ? 'badge-warning' : 'badge-success'}">${emprunt.statut}</span></td>
      <td class="actions-cell">
        <button onclick="validerRetour(${emprunt.id})" class="btn-action" style="background:#28a745; color:white" title="Valider le retour">↩️</button>
        <button onclick="voirDetailsEmprunt(${emprunt.id})" class="btn-action btn-view">👁️</button>
        <button onclick="modifierEmprunt(${emprunt.id})" class="btn-action btn-edit">✏️</button>
        <button onclick="supprimerEmprunt(${emprunt.id})" class="btn-action btn-delete">🗑️</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  ajouterControles(page, 'emprunts', emprunts, afficherEmprunts);
  ajouterPagination(page, 'emprunts', donnees.length, afficherEmprunts);
}
function ajouterEmprunt() {
  const livreId = parseInt(prompt("ID " + t('livre') + ":"));
  const livre = livres.find(l => l.id === livreId);
  if (!livre || !livre.disponible) {
    alert(t('livre') + " non disponible!");
    return;
  }

  const adherentId = parseInt(prompt("ID " + t('adherent') + ":"));
  const dateEmprunt = new Date().toISOString().split('T')[0];
  
  const dateRetourPrevue = new Date();
  dateRetourPrevue.setDate(dateRetourPrevue.getDate() + 30);

  const nouvelEmprunt = {
    id: genererNouvelId(emprunts),
    livreId,
    adherentId,
    dateEmprunt,
    dateRetourPrevue: dateRetourPrevue.toISOString().split('T')[0],
    statut: "En cours"
  };

  emprunts.push(nouvelEmprunt);
  livre.disponible = false;
  afficherEmprunts();
  mettreAJourStats();
  alert("Emprunt " + t('ajoute'));
}

function supprimerEmprunt(id) {
  if (confirm(t('confirmerSuppression'))) {
    const emprunt = emprunts.find(e => e.id === id);
    if (emprunt) {
      const livre = livres.find(l => l.id === emprunt.livreId);
      if (livre) livre.disponible = true;
    }
    emprunts = emprunts.filter(e => e.id !== id);
    afficherEmprunts();
    mettreAJourStats();
    alert("Emprunt " + t('supprime'));
  }
}

function voirDetailsEmprunt(id) {
  const emprunt = emprunts.find(e => e.id === id);
  if (!emprunt) return;
  
  const livre = livres.find(l => l.id === emprunt.livreId);
  const adherent = adherents.find(a => a.id === emprunt.adherentId);
  
  const details = `
${t('livre')}: ${livre ? livre.titre : 'Inconnu'}
${t('adherent')}: ${adherent ? adherent.nom + ' ' + adherent.prenom : 'Inconnu'}
${t('dateEmprunt')}: ${emprunt.dateEmprunt}
Date retour prévue: ${emprunt.dateRetourPrevue}
${t('statut')}: ${emprunt.statut}
  `;
  alert(details);
}

// ========== AFFICHAGE RETOURS ==========
function afficherRetours(filteredData = null) {
  const tbody = document.getElementById('table-retours');
  const page = document.getElementById('retours');
  
  if (!tbody) return;
  
  const donnees = filteredData || retours;
  tbody.innerHTML = '';

  // Utiliser la pagination spécifique aux retours
  const start = (currentPage.retours - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const paginatedData = donnees.slice(start, end);

  paginatedData.forEach(retour => {
    const livre = livres.find(l => l.id === retour.livreId);
    const adherent = adherents.find(a => a.id === retour.adherentId);
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${retour.id}</td>
      <td>${livre ? livre.titre : 'Livre inconnu'}</td>
      <td>${adherent ? (adherent.nom + ' ' + adherent.prenom) : 'Adhérent inconnu'}</td>
      <td>${retour.dateEmprunt}</td>
      <td>${retour.dateRetour}</td>
      <td class="actions-cell">
        <button onclick="voirDetailsRetour(${retour.id})" class="btn-action btn-view" title="Détails">👁️</button>
        <button onclick="supprimerRetour(${retour.id})" class="btn-action btn-delete" title="Supprimer">🗑️</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  
  ajouterControles(page, 'retours', retours, afficherRetours);
  ajouterPagination(page, 'retours', donnees.length, afficherRetours);
}

// Fonction pour valider le retour d'un livre
function validerRetour(id) {
  const index = emprunts.findIndex(e => e.id === id);
  if (index === -1) return;

  const emprunt = emprunts[index];
  const livre = livres.find(l => l.id === emprunt.livreId);

  // 1. Ajouter l'entrée dans la liste des retours
  const nouveauRetour = {
    id: genererNouvelId(retours),
    livreId: emprunt.livreId,
    adherentId: emprunt.adherentId,
    dateEmprunt: emprunt.dateEmprunt,
    dateRetour: new Date().toISOString().split('T')[0]
  };
  retours.push(nouveauRetour);

  // 2. Rendre le livre à nouveau disponible
  if (livre) livre.disponible = true;

  // 3. Supprimer de la liste des emprunts en cours
  emprunts.splice(index, 1);

  // 4. Mettre à jour l'affichage et les stats
  afficherEmprunts();
  mettreAJourStats();
  
  alert(t('livre') + " " + t('modifie') + " (Retour effectué)");
}

function validerRetour(id) {
  const index = emprunts.findIndex(e => e.id === id);
  if (index === -1) return;

  const emprunt = emprunts[index];
  const livre = livres.find(l => l.id === emprunt.livreId);

  retours.push({
    id: genererNouvelId(retours),
    livreId: emprunt.livreId,
    adherentId: emprunt.adherentId,
    dateEmprunt: emprunt.dateEmprunt,
    dateRetour: new Date().toISOString().split('T')[0]
  });

  if (livre) livre.disponible = true;
  emprunts.splice(index, 1);

  afficherEmprunts();
  mettreAJourStats();
  alert("Livre retourné avec succès !");
}

function modifierEmprunt(id) {
  const emprunt = emprunts.find(e => e.id === id);
  if (!emprunt) return;

  const nlleDate = prompt("Modifier la date d'emprunt (YYYY-MM-DD):", emprunt.dateEmprunt);
  if (nlleDate) {
    emprunt.dateEmprunt = nlleDate;
    afficherEmprunts();
    alert(t('modifie'));
  }
}