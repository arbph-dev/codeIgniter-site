```mermaid
flowchart TD
  A["DOMContentLoaded"] --> B["Créer AppIndex"]
  B --> C["Déclarer les domaines<br/>Mot, Image, Adresse"]
  C --> D["Associer les classes dans acMap"]
  D --> E["Appeler le constructeur AppBase"]

  E --> F["Initialiser l'authentification"]
  F --> G["Vérifier la configuration des domaines"]
  G --> H["initAppSectionsPanels()"]
  H --> I["Instancier chaque classe de section via acMap"]
  I --> J["initAppDom()"]
  J --> K["DomainArticleManager.renderContainer()"]
  K --> L["Créer les articles, onglets et sections dans le DOM"]
  L --> M["RenderDamSection()"]
  M --> N["DomainArticleManager.renderContent()"]
  N --> O["sectionList.renderCallback()"]
  O --> P["Préparer les contrôles et conteneurs de la liste"]

  P --> Q["L'utilisateur lance une recherche"]
  Q --> R["sectionList appelle _onSearch"]
  R --> S{"Type de liste"}
  S -->|Mot| T["motList.motSearch()"]
  S -->|Image| U["imageList.imageSearch()"]

  T --> V["fetchMot()"]
  U --> W["fetchImage()"]
  V --> X["GET /api/mot"]
  W --> Y["GET /api/image"]

  X --> Z["Réponse : données et pagination"]
  Y --> Z
  Z --> AA["Mettre à jour le store du domaine"]
  AA --> AB["listResults() recrée le tableau"]
  AB --> AC["Image : réinstaller les gestionnaires de tri"]
  AB --> AD["Mettre à jour la pagination"]
```
