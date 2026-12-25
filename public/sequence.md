```mermaid
sequenceDiagram
  actor U as Utilisateur
  participant AI as AppIndex
  participant AB as AppBase
  participant DAM as DomainArticleManager
  participant IL as imageList
  participant SL as sectionList
  participant DOM as DOM
  participant Svc as fetchImage
  participant API as API Image
  participant Store as imageStore

  AI->>AB: super(domaines, acMap)
  AB->>AB: initAppSectionsPanels()
  AB->>IL: instancier via acMap
  IL-->>AB: instance de imageList

  AB->>DAM: renderContainer()
  DAM->>DOM: créer article, onglets et sections
  DAM-->>AB: article
  AB->>DAM: renderContent()
  DAM->>IL: renderCallback()
  Note over IL,SL: imageList hérite du renderCallback de sectionList
  SL->>DOM: créer les contrôles et conteneurs de liste
  Note over DOM: Le tableau n'est pas encore créé

  U->>SL: saisir une recherche
  SL->>IL: _onSearch(params)
  IL->>Svc: fetchImage(q, include, page, perPage)
  Svc->>API: GET /api/image
  API-->>Svc: données et pagination
  Svc-->>IL: résultat
  IL->>Store: enregistrer data et pagination

  IL->>IL: listResults(data)
  IL->>DOM: vider le conteneur de liste
  IL->>DOM: créer le tableau avec SortTable()
  IL->>IL: initSort()
  IL->>IL: sortResults(data)
  IL->>DOM: rendre les lignes triées
  IL->>IL: paginateResults(pager)
  IL->>DOM: rendre la pagination

  opt Tri d'une colonne
    U->>DOM: cliquer sur un en-tête
    DOM->>IL: gestionnaire installé par initSort()
    IL->>IL: trier les données de la page
    IL->>DOM: mettre à jour les lignes
  end
```
