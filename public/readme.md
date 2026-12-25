# 2026-12-25
Reprise du dépôt

<!-- 
test3.html



[
](/public
)





-->


- [/test3.html](/public/test3.html)
  charge les ressources dont l'application /assets/js/app/app-test3.js
  
## `/assets/js/`
- [/assets/js/appbase.js](/public/assets/js/appbase.js)

Charge les ressources

```js
import { sectionBase } from '/assets/js/core/comp/sectiondev.js'
//import { sectionList } from '/assets/js/core/comp/section_list.js'
import { motList } from '/assets/js/core/comp/section_mot_List.js'
import { MotPropertySet ,  MotComputePropertySet } from '/assets/js/features/mot/props.js'
import { imageList } from '/assets/js/core/comp/section_image_List.js'
import { ImagePropertySet , ImageComputePropertySet } from '/assets/js/features/image/props.js' 
import { adresseList } from '/assets/js/core/comp/section_adresse_List.js'
```

---
---

### `/assets/js/app/`
- [/assets/js/app/app-test3.js](/public/assets/js/app/app-test3.js)

---
---

### `/assets/js/core/`
- [/assets/js/core/apiFetch.js](/public/assets/js/core/apiFetch.js)
- [/assets/js/core/domain_article_manager.js](/public/assets/js/core/domain_article_manager.js)
  Permet de gérer la configuration d el'application 
- [/assets/js/core/domelements.js](/public/assets/js/core/domelements.js)
- [/assets/js/core/domhelper.js](/public/assets/js/core/domhelper.js)
- [/assets/js/core/eventBus.js](/public/assets/js/core/eventBus.js)


#### `/assets/js/features/comp`

```
sectionBase
  sectionList
    adresseList
    imageList
    motList
```


##### sectionBase
[/assets/js/core/comp/sectiondev.js](/public/assets/js/core/comp/sectiondev.js)

##### sectionList
[/assets/js/core/comp/section_list.js](/public/assets/js/core/comp/section_list.js)

##### adresseList
[/assets/js/core/comp/section_adresse_List.js](/public/assets/js/core/comp/section_adresse_List.js)


##### imageList
[/assets/js/core/comp/section_image_List.js](/public/assets/js/core/comp/section_image_List.js)


- ImagePropertySet - [/assets/js/features/image/props.js](/public/assets/js/features/image/props.js)
- ImageComputePropertySet - [/assets/js/features/image/props.js](/public/assets/js/features/image/props.js)




##### motList
[/assets/js/core/comp/section_mot_List.js](/public/assets/js/core/comp/section_mot_List.js)

- MotPropertySet - [/assets/js/features/mot/props.js](/public/assets/js/features/mot/props.js)
- MotComputePropertySet - [/assets/js/features/mot/props.js](/public/assets/js/features/mot/props.js)


#### Panel
- UserPanel : [/assets/js/core/comp/panel_user.js](/public/assets/js/core/comp/panel_user.js)
- AdminPanel : [/assets/js/core/comp/panel_admin.js](/public/assets/js/core/comp/panel_admin.js)
- ToolbarAuthPanel : [/assets/js/ui/workbench/auth/ToolbarAuthPanel.js](/public/assets/js/ui/workbench/auth/ToolbarAuthPanel.js)



---
---

### `/assets/js/features/`

#### `/assets/js/features/auth/`
- [/assets/js/features/auth/auth.controller.js](/public/assets/js/features/auth/auth.controller.js)
- [/assets/js/features/auth/auth.store.js](/public/assets/js/features/auth/auth.store.js)

---

#### `/assets/js/features/adresse`
- [/assets/js/features/adresse/adresse.service.js](/public/assets/js/features/adresse/adresse.service.js)
    - fetchAdresse
    - fetchAdresseLike
- [/assets/js/features/adresse/adresse.store.js](/public/assets/js/features/adresse/adresse.store.js)
    - adresseStore

---

#### `/assets/js/features/image`
- [/assets/js/features/image/props.js](/public/assets/js/features/image/props.js)
    - ImagePropertySet
    - ImageComputePropertySet
- [/assets/js/features/image/image.service.js](/public/assets/js/features/image/image.service.js)
    - fetchImage
- [/assets/js/features/image/image.store.js](/public/assets/js/features/image/image.store.js)
    - imageStore
---

#### `/assets/js/features/mot`
- [/assets/js/features/mot/props.js](/public/assets/js/features/mot/props.js)
    - MotPropertySet
    - MotComputePropertySet
- [/assets/js/features/mot/mot.service.js](/public/assets/js/features/mot/mot.service.js)
    - fetchMot
- [/assets/js/features/mot/mot.store.js](/public/assets/js/features/mot/mot.store.js)
    - motStore

---

## `/assets/css/`
- [/assets/css/ui.css](/public/assets/css/ui.css)
- [/assets/css/ui-nav.css](/public/assets/css/ui-nav.css)
### `/assets/css/cmp/`
- [/assets/css/cmp/callout.css](/public/assets/css/cmp/callout.css)
- [/assets/css/cmp/table.css](/public/assets/css/cmp/table.css)


