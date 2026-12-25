# AppIndex
/assets/js/app-test3.js

Le script application est chargé par la page
```html
<script type="module" src="/assets/js/app/app-test3.js"></script>
```

Le script window intercepte les deux évents du documents
- DOMContentLoaded permet d'utiliser le DOM
- onload permet de lancer l'application


```js
document.addEventListener("DOMContentLoaded", () => { 
	APP = new AppIndex() 
})

window.onload = (event) => { 
	APP.boot() 
}
```

la classe est d'abord instanciée puis on la lance

AppIndex
- constructor
- boot
- onArticleShown(artIdx)
- onSectionShown(artIdx , secIdx)
- onMenuSelected( itemSelected )
