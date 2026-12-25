```mermaid
classDiagram
  class AppIndex {
    +boot()
    +onArticleShown(artIdx)
    +onSectionShown(artIdx, secIdx)
  }

  class AppBase {
    +initAppSectionsPanels()
    +initAppDom()
    +RenderDamSection()
  }

  class DomainArticleManager {
    +renderContainer()
    +renderContent()
  }

  class SectionBase {
    +renderCallback()
  }

  class SectionList {
    <<base commune, contrat à préciser>>
    +renderCallback()
    +_onSearch()
  }

  class motList {
    +motSearch(params, page, perPage)
    +listResults(items)
  }

  class imageList {
    +imageSearch(params, page, perPage)
    +listResults(items)
    +initSort()
    +sortResults(items)
  }

  class adresseList

  AppIndex --|> AppBase
  AppIndex ..> DomainArticleManager : déclare les domaines
  AppIndex ..> SectionBase : associe les classes dans acMap
  AppIndex ..> motList : associe à Mot/Liste
  AppIndex ..> imageList : associe à Image/Liste
  AppIndex ..> adresseList : associe à Adresse/Liste

  AppBase --> DomainArticleManager : initialise et rend
  AppBase ..> SectionBase : instancie via acMap
  DomainArticleManager o-- SectionBase : sections configurées

  SectionList --|> SectionBase
  motList --|> SectionList
  imageList --|> SectionList
  adresseList --|> SectionList

  note for SectionList "À examiner pour le contrat : création unique du tableau, mise à jour des lignes, pagination et tri."
  note for imageList "Le tri est actuellement implémenté ici ; il pourra être remonté dans SectionList."
```
