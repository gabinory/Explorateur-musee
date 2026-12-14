// Project #1 — the logic: it computes, it never touches the page (no document here).
// Tested by projet-1.test.js (node --test projet-1.test.js).
// A museum is an object of the data set: { Identifiant, Nom_officiel, Ville, Departement, … }.


// US-1 — museumLabel(museum) renvoie « nom - ville » : 'musée de Dinan - Dinan'.
// Le tiret est le signe moins du clavier (-), entouré de deux espaces.
export function museumLabel({Nom_officiel: name, Ville : city}) {
  // Je renvoie le nom, tiret, la ville
  return `${name} - ${city}`;
}


// US-2 — searchMuseums(museums, query) renvoie un NOUVEAU tableau : les musées dont le nom
// OU la ville contient query, sans tenir compte des majuscules ni des espaces autour.
// Une recherche vide ('' ou '   ') renvoie une copie de tous les musées.


export function searchMuseums(museums, query) {
  const clearQuery = String(query ?? '').trim().toLowerCase();

  // Si la recherche est vide, renvoie toute la liste
  if (clearQuery === '') {
    return [...museums];
  }

  return museums.filter(({Nom_officiel: name, Ville: city}) =>
    String(name ?? '').toLowerCase().includes(clearQuery) ||
    String(city ?? '').toLowerCase().includes(clearQuery)
  );
}


// US-3 — findMuseum(museums, id) renvoie le musée dont l'Identifiant vaut id, ou undefined.
export function findMuseum(museums, id) {
  return museums.find((museum) => museum.Identifiant === id);
}


// Palier 3 — countByDepartment(museums) renvoie un objet : le nombre de musées par département.
// Exemple : { 'Finistère': 13, 'Morbihan': 10, … }. Un tableau vide donne {}.
export function countByDepartment(museums) {
  return museums.reduce((counts, museum) => {
    const department = museum.Departement;
    counts[department] = (counts[department] ?? 0) + 1;
    return counts;
  }, {});
}


// T1 : Compteur de musée, quand tu fais la recherche et que les musées correspondants doivent s'afficher
// Affiche aussi le nombre de musées trouvés


// T1 : le compteur, par exemple '12 musées sur 34' (affiche le nombre du musées sur le nombre de musées totaux)
export function resultSummary(shownCount, totalCount) {
  if (shownCount === 0) {
    return 'Aucun musée ne correspond.';
  }
  if (shownCount === 1) {
    return `1 musée sur ${totalCount}`;
  }
  return `${shownCount} musées sur ${totalCount}`;
}


// T2 : App..js
// T3 : Filtrer par départements (22: Côtes d'Armor, 35: Ile-et-Vilaine ,56: Morbihan et 29: Finistere)


//déclarer la function avec museum (tous les musées) et query (bouton de recherche)
export function filterByDepartments(museum, query){


// Query selectionne le département et filtre les departement puis les affichent


    if(query === 'cote-armor'){
      const resultat = museum.filter((id) => id.Departement === "Côtes-d'Armor");
      return resultat
    }
    else if(query === 'morbihan'){
      const resultat =museum.filter((id) => id.Departement === "Morbihan");
      return resultat
    }
  else if(query === 'ile-et-vilaine'){
      const resultat = museum.filter((id) => id.Departement === "Ille-et-Vilaine");
      return resultat;
    }
  else if(query === 'finistere'){
      const resultat = museum.filter((id) => id.Departement === "Finistère");
      return resultat
    }
    return museum;
  }