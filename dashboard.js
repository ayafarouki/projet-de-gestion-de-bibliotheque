/* ==================== JAVASCRIPT ==================== */

// DONNÉES STATIQUES (READ - Lire)
let livres = [
    { id: 1, titre: "Le Petit Prince", auteur: "Antoine de Saint-Exupéry", annee: 1943 },
    { id: 2, titre: "1984", auteur: "George Orwell", annee: 1949 },
    { id: 3, titre: "L'Étranger", auteur: "Albert Camus", annee: 1942 },
    { id: 4, titre: "Les Misérables", auteur: "Victor Hugo", annee: 1862 },
    { id: 5, titre: "Le Comte de Monte-Cristo", auteur: "Alexandre Dumas", annee: 1844 }
  ];
  
  let auteurs = [
    { id: 1, nom: "Saint-Exupéry", prenom: "Antoine de", nbLivres: 3 },
    { id: 2, nom: "Orwell", prenom: "George", nbLivres: 5 },
    { id: 3, nom: "Camus", prenom: "Albert", nbLivres: 4 },
    { id: 4, nom: "Hugo", prenom: "Victor", nbLivres: 8 },
    { id: 5, nom: "Dumas", prenom: "Alexandre", nbLivres: 6 }
  ];
  
  let adherents = [
    { id: 1, nom: "Alami Hassan", email: "hassan@email.com", telephone: "0612345678" },
    { id: 2, nom: "Benali Fatima", email: "fatima@email.com", telephone: "0623456789" },
    { id: 3, nom: "Cherkaoui Said", email: "said@email.com", telephone: "0634567890" },
    { id: 4, nom: "Idrissi Amina", email: "amina@email.com", telephone: "0645678901" }
  ];
  
  let emprunts = [
    { id: 1, livre: "Le Petit Prince", adherent: "Alami Hassan", date: "2024-12-01", statut: "En cours" },
    { id: 2, livre: "1984", adherent: "Benali Fatima", date: "2024-12-05", statut: "En cours" },
    { id: 3, livre: "L'Étranger", adherent: "Cherkaoui Said", date: "2024-12-10", statut: "En cours" }
  ];
  
  // Fonction pour changer de page
  function afficherPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
  }
  
  // Fonction pour afficher un message
  function afficherMessage(id, texte) {
    const msg = document.getElementById(id);
    msg.textContent = texte;
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 3000);
  }
  
  // Fonction pour mettre à jour les statistiques
  function mettreAJourStats() {
    document.getElementById('total-livres').textContent = livres.length;
    document.getElementById('total-auteurs').textContent = auteurs.length;
    document.getElementById('total-adherents').textContent = adherents.length;
    document.getElementById('total-emprunts').textContent = emprunts.length;
  }
  
  // ========== CRUD LIVRES ==========
  function afficherLivres() {
    const table = document.getElementById('table-livres');
    table.innerHTML = '';
    livres.forEach(livre => {
      table.innerHTML += `
        <tr>
          <td>${livre.id}</td>
          <td>${livre.titre}</td>
          <td>${livre.auteur}</td>
          <td>${livre.annee}</td>
          <td class="actions">
            <button class="btn-modifier" onclick="modifierLivre(${livre.id})">Modifier</button>
            <button class="btn-supprimer" onclick="supprimerLivre(${livre.id})">Supprimer</button>
          </td>
        </tr>
      `;
    });
    mettreAJourStats();
  }
  
  // CREATE - Ajouter
  document.getElementById('form-livres').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('livre-id').value;
    const livre = {
      id: id ? parseInt(id) : livres.length > 0 ? Math.max(...livres.map(l => l.id)) + 1 : 1,
      titre: document.getElementById('livre-titre').value,
      auteur: document.getElementById('livre-auteur').value,
      annee: parseInt(document.getElementById('livre-annee').value)
    };
  
    if (id) {
      // UPDATE - Modifier
      const index = livres.findIndex(l => l.id === parseInt(id));
      livres[index] = livre;
      afficherMessage('msg-livres', '✓ Livre modifié avec succès !');
    } else {
      // CREATE - Ajouter
      livres.push(livre);
      afficherMessage('msg-livres', '✓ Livre ajouté avec succès !');
    }
  
    this.reset();
    document.getElementById('livre-id').value = '';
    document.getElementById('btn-livre').textContent = 'Ajouter';
    afficherLivres();
  });
  
  // UPDATE - Préparer la modification
  function modifierLivre(id) {
    const livre = livres.find(l => l.id === id);
    document.getElementById('livre-id').value = livre.id;
    document.getElementById('livre-titre').value = livre.titre;
    document.getElementById('livre-auteur').value = livre.auteur;
    document.getElementById('livre-annee').value = livre.annee;
    document.getElementById('btn-livre').textContent = 'Modifier';
  }
  
  // DELETE - Supprimer
  function supprimerLivre(id) {
    if (confirm('Voulez-vous vraiment supprimer ce livre ?')) {
      livres = livres.filter(l => l.id !== id);
      afficherMessage('msg-livres', '✓ Livre supprimé avec succès !');
      afficherLivres();
    }
  }
  
  // ========== CRUD AUTEURS ==========
  function afficherAuteurs() {
    const table = document.getElementById('table-auteurs');
    table.innerHTML = '';
    auteurs.forEach(auteur => {
      table.innerHTML += `
        <tr>
          <td>${auteur.id}</td>
          <td>${auteur.nom}</td>
          <td>${auteur.prenom}</td>
          <td>${auteur.nbLivres}</td>
          <td class="actions">
            <button class="btn-modifier" onclick="modifierAuteur(${auteur.id})">Modifier</button>
            <button class="btn-supprimer" onclick="supprimerAuteur(${auteur.id})">Supprimer</button>
          </td>
        </tr>
      `;
    });
    mettreAJourStats();
  }
  
  document.getElementById('form-auteurs').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('auteur-id').value;
    const auteur = {
      id: id ? parseInt(id) : auteurs.length > 0 ? Math.max(...auteurs.map(a => a.id)) + 1 : 1,
      nom: document.getElementById('auteur-nom').value,
      prenom: document.getElementById('auteur-prenom').value,
      nbLivres: parseInt(document.getElementById('auteur-nblivres').value)
    };
  
    if (id) {
      const index = auteurs.findIndex(a => a.id === parseInt(id));
      auteurs[index] = auteur;
      afficherMessage('msg-auteurs', '✓ Auteur modifié avec succès !');
    } else {
      auteurs.push(auteur);
      afficherMessage('msg-auteurs', '✓ Auteur ajouté avec succès !');
    }
  
    this.reset();
    document.getElementById('auteur-id').value = '';
    document.getElementById('btn-auteur').textContent = 'Ajouter';
    afficherAuteurs();
  });
  
  function modifierAuteur(id) {
    const auteur = auteurs.find(a => a.id === id);
    document.getElementById('auteur-id').value = auteur.id;
    document.getElementById('auteur-nom').value = auteur.nom;
    document.getElementById('auteur-prenom').value = auteur.prenom;
    document.getElementById('auteur-nblivres').value = auteur.nbLivres;
    document.getElementById('btn-auteur').textContent = 'Modifier';
  }
  
  function supprimerAuteur(id) {
    if (confirm('Voulez-vous vraiment supprimer cet auteur ?')) {
      auteurs = auteurs.filter(a => a.id !== id);
      afficherMessage('msg-auteurs', '✓ Auteur supprimé avec succès !');
      afficherAuteurs();
    }
  }
  
  // ========== CRUD ADHERENTS ==========
  function afficherAdherents() {
    const table = document.getElementById('table-adherents');
    table.innerHTML = '';
    adherents.forEach(adherent => {
      table.innerHTML += `
        <tr>
          <td>${adherent.id}</td>
          <td>${adherent.nom}</td>
          <td>${adherent.email}</td>
          <td>${adherent.telephone}</td>
          <td class="actions">
            <button class="btn-modifier" onclick="modifierAdherent(${adherent.id})">Modifier</button>
            <button class="btn-supprimer" onclick="supprimerAdherent(${adherent.id})">Supprimer</button>
          </td>
        </tr>
      `;
    });
    mettreAJourStats();
  }
  
  document.getElementById('form-adherents').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('adherent-id').value;
    const adherent = {
      id: id ? parseInt(id) : adherents.length > 0 ? Math.max(...adherents.map(a => a.id)) + 1 : 1,
      nom: document.getElementById('adherent-nom').value,
      email: document.getElementById('adherent-email').value,
      telephone: document.getElementById('adherent-telephone').value
    };
  
    if (id) {
      const index = adherents.findIndex(a => a.id === parseInt(id));
      adherents[index] = adherent;
      afficherMessage('msg-adherents', '✓ Adhérent modifié avec succès !');
    } else {
      adherents.push(adherent);
      afficherMessage('msg-adherents', '✓ Adhérent ajouté avec succès !');
    }
  
    this.reset();
    document.getElementById('adherent-id').value = '';
    document.getElementById('btn-adherent').textContent = 'Ajouter';
    afficherAdherents();
  });
  
  function modifierAdherent(id) {
    const adherent = adherents.find(a => a.id === id);
    document.getElementById('adherent-id').value = adherent.id;
    document.getElementById('adherent-nom').value = adherent.nom;
    document.getElementById('adherent-email').value = adherent.email;
    document.getElementById('adherent-telephone').value = adherent.telephone;
    document.getElementById('btn-adherent').textContent = 'Modifier';
  }
  
  function supprimerAdherent(id) {
    if (confirm('Voulez-vous vraiment supprimer cet adhérent ?')) {
      adherents = adherents.filter(a => a.id !== id);
      afficherMessage('msg-adherents', '✓ Adhérent supprimé avec succès !');
      afficherAdherents();
    }
  }
  
  // ========== CRUD EMPRUNTS ==========
  function afficherEmprunts() {
    const table = document.getElementById('table-emprunts');
    table.innerHTML = '';
    emprunts.forEach(emprunt => {
      table.innerHTML += `
        <tr>
          <td>${emprunt.id}</td>
          <td>${emprunt.livre}</td>
          <td>${emprunt.adherent}</td>
          <td>${emprunt.date}</td>
          <td>${emprunt.statut}</td>
          <td class="actions">
            <button class="btn-modifier" onclick="modifierEmprunt(${emprunt.id})">Modifier</button>
            <button class="btn-supprimer" onclick="supprimerEmprunt(${emprunt.id})">Supprimer</button>
          </td>
        </tr>
      `;
    });
    mettreAJourStats();
  }
  
  document.getElementById('form-emprunts').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('emprunt-id').value;
    const emprunt = {
      id: id ? parseInt(id) : emprunts.length > 0 ? Math.max(...emprunts.map(e => e.id)) + 1 : 1,
      livre: document.getElementById('emprunt-livre').value,
      adherent: document.getElementById('emprunt-adherent').value,
      date: document.getElementById('emprunt-date').value,
      statut: document.getElementById('emprunt-statut').value
    };
  
    if (id) {
      const index = emprunts.findIndex(e => e.id === parseInt(id));
      emprunts[index] = emprunt;
      afficherMessage('msg-emprunts', '✓ Emprunt modifié avec succès !');
    } else {
      emprunts.push(emprunt);
      afficherMessage('msg-emprunts', '✓ Emprunt ajouté avec succès !');
    }
  
    this.reset();
    document.getElementById('emprunt-id').value = '';
    document.getElementById('btn-emprunt').textContent = 'Ajouter';
    afficherEmprunts();
  });
  
  function modifierEmprunt(id) {
    const emprunt = emprunts.find(e => e.id === id);
    document.getElementById('emprunt-id').value = emprunt.id;
    document.getElementById('emprunt-livre').value = emprunt.livre;
    document.getElementById('emprunt-adherent').value = emprunt.adherent;
    document.getElementById('emprunt-date').value = emprunt.date;
    document.getElementById('emprunt-statut').value = emprunt.statut;
    document.getElementById('btn-emprunt').textContent = 'Modifier';
  }
  
  function supprimerEmprunt(id) {
    if (confirm('Voulez-vous vraiment supprimer cet emprunt ?')) {
      emprunts = emprunts.filter(e => e.id !== id);
      afficherMessage('msg-emprunts', '✓ Emprunt supprimé avec succès !');
      afficherEmprunts();
    }
  }
  
  // Initialisation au chargement de la page
  window.onload = function() {
    mettreAJourStats();
    afficherLivres();
    afficherAuteurs();
    afficherAdherents();
    afficherEmprunts();
  };