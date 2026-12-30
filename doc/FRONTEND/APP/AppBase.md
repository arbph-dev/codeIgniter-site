<!-- 
2026-12-30 : creation

-->




---
## Properties

#### arrayDpm

Le contrat porte la propriété arrayDpm mais l'application [AppIndex](app-test3#constructor) doit configurer arrayDpm

```js
this.arrayDpm = [] // new DomainPanelManager( )
```
initialisé par AppIndex voir [[app-test3]] classe fille qui hérite AppBase



implique une gestion par [[DomainArticleManager]] 
exemple 
	getDomainPanel
	addDomainPanel

peut contrôler le render au besoin avec `DomainPanelManager::renderContainer`

```
this.lastContentPanel = -1 // REVOIR
this.idx_art_User = 0 // 2026-11-18 
```

#### acMap
Le contrat porte la propriété **acMap** mais l'application [AppIndex](app-test3#constructor) doit le configurer 
       
```js
// AppIndex::Constructor

const appClassMap = { 
	sectionBase : sectionBase ,
	motList : motList ,
	imageList : imageList ,
	adresseList : adresseList
} 

super(appDpms_array , appClassMap )
```

### Elements dom

#### articles
liste des éléments articles
```js
 // ref aux elements de structure necessaire ??
this.articles = []


//selector 'article.panel-card'
// this.articles = qsa('article.panel-card', this.main)
```
#### currentArticle
```js
this.currentArticle = null
```
#### currentSection
```js
this.currentSection = null // 2026-11-18
```

### Reference Structure
```
main
menu
footer
footerStatus
themeButton
```

### Elements Applicatif
```js
this.Panels = [] 
```


voir initAppDom



---
## methods
[[#boot]]
- [[#debugStructure]]
[[#initAppDom]]
[[#initAuthentification]]
[[#initContractDom]]
[[#mountApplication]]
[[#mountPanels]]
[[#mountUserBoard]]
[[#switchArticle]]
[[#switchSection]]
[[#switchUser]]
[[#onArticleShown]]
[[#switchSection]]
[[#onSectionShown]]
[[#themeSwitch]]
[[#fullscreenSwitch]]
[[#statusWrite]]
[[#renderAuthPanels]] // a supprimer 
[[#openNav]]
[[#closeNav]]
[[#openMenuPanel]]
	(index)
	width 768
[[#boot]]
[[#mainmenu_Additem]]
[[#menuBuild]]
[[#menuBuildDpm]]

**2026-11-22**
initStructure
menuRegisterWindow

onDAM_Render
onDAM_HeaderSignal - onDomainPanelManagerSignal

---

<!-- 
	this.idx_panel_User = this.Panels.length
	this.Panels.push( new UserPanel( 'art-user-home-body' ) )
	
	async mountApplication() {
		console.log('mountApplication')
	}
/*--------------------------------------------------
AppBase
	this.articles
	this.idx_art_User = 0
	this.secIdx = index // store index de la section    
*/

-->

---


### boot

```js
boot() { 
	throw new Error("AppBase::boot() doit être implémentée.") 
}
```

### constructor

```js
    constructor( aDAMs = null) {
	this.footer = null              // set by initContractDom
	this.footerStatus = null        // methode contrat associée statusWrite
	this.themeButton = null         // methode contrat associée themeSwitch
	this.currentTheme = "marine"
	this.fullscreenButton = null    // methode contrat associée fullscreenSwitch

	this.main = null                // set by initContractDom
	this.menu = null                // set by initContractDom
	  
	this.articles = []              // ref aux elements de structure necessaire ??
	
	this.currentArticle = 1 // 2026-11-18 - decaler +1 cause panelUser        
	this.lastContentPanel = 1 /* initAuthentification() / l 290       this.switchArticle(this.lastContentPanel)  */        
	this.currentSection = null // 2026-11-18
	this.currentSection = 0 // this.currentSection = 0 sera porte par DAM        

	this.Panels = [] 
	
	// ---- Authentification
	
	this.idx_art_User = 0 
	// 2026-11-18 contrat sinon fatal fails
	//   this.idx_art_User = 0 
	
	// on passe tout en numérique => [0] 
	// this.Panels[0].render( user, { title: 'User Board' } )          	
	
	// ou 
	
	// on exploite this.idx_art_User comme pour les articles
	// articles[this.idx_art_User]
	// this.Panels[this.idx_panel_User].render( user, { title: 'User Board' } ) 

	
	// on a besoin du panel User on l'instancie maintenant pas d erendu
	this.Panels.push( new UserPanel( 'art-user-home-body' ) )
	// le rendu se faitici, c'est initAuthentification qui apelle mountUserNoard
	this.initAuthentification()

//---- DomainAriclePanelS 
// this.arrayDpm = [] 
// Le contrat porte la propriété arrayDpm 
// l'application doit configurer arrayDpm

// - [ ] renommer en this.arrayDam
	this.arrayDpm = aDAMs

// - [ ] erreur bloquante       
	if ( this._checkDAMs() != true){ 
		console.error("Initiialisation fails - arrayDam not set")
		return
	}

	/*
	1 - on instancie ave callback
	2 - on rend avec event listener
	3- on gere event et rapell callback
	*/
	this.initAppSectionsPanels() // gere l'instanciation des sectionpanels du dam

	this.initStructure()        // lien et event strucutre : theme, fulscreen et ref dom main,nav,footer
		// this.initContractDom() // peut etre remis dans initStrucutre on garde si besoin        
	this.initAppDom()
		//this.debugStructure()

	
	this.menuRegisterWindow() // gestion event au niveau window 
		// window.openNav = () => this.openNav() 
		// window.closeNav = () => this.closeNav()

	// this.menuBuild()
	this.menuBuildDpm() //2026-11-24
    }
```

### debugStructure
commentée peut servir à conserver en utilitaire 



### `_checkDAMs`
utilitaire constructor contrat AppBase
- initAppSectionsPanels 
- initAppDom

 Verifie si this.arrayDam conforme renvoie True False 
 ===Arrêt critique=== si false

### initAppSectionsPanels
==🔴Instancie les classes de section==
```js
initAppSectionsPanels(){
	// parcours des containers DAMs
	this.arrayDpm.forEach(( dpm, i ) => {
		if (dpm.dpmSections && ( dpm.dpmSections != [] ) ) {
			dpm.dpmSections.forEach(( dpmsection , j )=> {
				if (dpmsection.obj){
					console.log(`arrayDpm[${i}].dpmSections[${j}].obj = ${dpmsection.obj}`)
					try{
						const instanceTemp = new this.acMap[dpmsection.obj]( dpmsection.name , authStore , dpm.domain , "list" )  // constructeur SectionBase

//						console.info(instanceTemp)
						console.log('this.Panels.length ' + this.Panels.length)

						dpmsection.obj = instanceTemp
					}
					catch(Error){
						console.error(Error)
					}
					finally{

					}
					

				}
				else{
					console.log(`arrayDpm[${i}].dpmSections[${j}].obj = null`)
				}


			})
		}

	})

}

```


### initAppDom

- [x] la classe fille devra passer un argument a super ✅ 2026-11-22

révisé : 2026-11-25
AppIndex::constructor - [[app-test3#constructor]] initialise le tableau **arrayDpm**, 
AppBase reçoit le tableau  le tableau aDAMs 
AppBase stocke les données dans this.arrayDpm 

Pour initAppDom il faut
- this.arrayDpm set by AppIndex
- this.articles renvoie une liste  d'article
- this.articles[0].id === 'art-user'

Contrat actuel evoluera
	seul point essentiel necessaire : un article id art-user pour authentification
rendu du menu


Test : **this.arrayDpm**  is empty or not an array CRITIQUE STOP
- [x] géré par `_checkDAMs` à documenter ✅ 2026-11-29

lecture : **this.articles** stocke TOUS les articles ( selector 'article.panel-card' ) du nœud main référencé par **this.main**
Test: **this.articles** renvoie une array d'article CRITIQUE STOP

Test : structure conforme - container art-user CRITIQUE STOP

Fin des test

Suppression : on supprime  tous les articles EVO possible gérer un offset ?

<!--
	methode1 : removeChild
	The removeChild() method of the Node interface removes a child node from the DOM and returns the removed node.
	Note: As long as a reference is kept on the removed child, it still exists in memory, but is no longer part of the DOM. 
	It can still be reused later in the code.
	If the return value of removeChild() is not stored, and no other reference is kept, it will be automatically deleted from memory after a short time.        

	methode2 : remove -> appel depuis le noued a supprimer
	The remove() method of the Element interface removes the element from its parent node.
		https://developer.mozilla.org/en-US/docs/Web/API/Element/remove
-->

Contrat : structure - Clean
on rend les articles  de AppIndex fille de AppBase 
1article / domaine stocke par  DAM
- on obtient un noeud damArticle depuis dpm.renderContainer

 on passe une callback this.onDomainPanelManagerSignal (Appbase) à dpm.renderContainer

payload est construit dans dpm.renderContainer (DomainArticleManager)
payload =    const payThru = { msg : 'button click ' + dpms.name , domain  : this.domain , sname   : dpms.name , sindex  : index }
{msg: 'switchSection', domain: 'mot', sname: 'Edit', sindex: 1}

voir [[#onDomainPanelManagerSignal]]



```js

/*
AppBase
	this.articles
	this.idx_art_User = 0
	
this.secIdx = index // store index de la section	
	
	
*/
initAppDom(){
	
	if ( !this.arrayDpm || typeofObj(this.arrayDpm) != 'Array') {/**/}

	this.articles = qsa('article.panel-card', this.main)
	
	if ( !this.articles || typeofObj(this.articles) != 'Array') {/**/}

	// on vérifie presence article user
	if ( this.articles[0].id === 'art-user'){/* contrat conforme */}
	else{return}

	this.articles.forEach(( article, i ) => {
		if (i != 0) { article.remove() }
	})

	// on rend les articles 1 / domaine
	this.arrayDpm.forEach(( dpm, i ) => {
		
		//passer un callback sur switch test onDomainPanelManagerSignal

		const damArticle = dpm.renderContainer( (payload)=>{ this.onDomainPanelManagerSignal(payload) } ) 
		
		this.main.appendChild( damArticle )            
		
	})

	// on remet a jour la liste des articles
	this.articles = qsa('article.panel-card', this.main)

	/*
	this.dpmSections.forEach(( dpms , index )=> {
		console.log(`test avant creation dpmSection :: [${index}] name ${dpms.name}`)
	})
	this.currentArticle = 1 // 2026-11-18 - decaler +1 cause panelUser
	this.currentSection = 0            
	*/

}
```



### initAuthentification
```js
//AppBase.js - initAuthentification
// on a besoin du panel 
// le rendu ne doit PAS etre placer ici
this.idx_panel_User = this.Panels.length
// ajouter test this.Panels.length === 0
this.Panels.push( new UserPanel( 'art-user-home-body' ) )
// utilise encore un div pour rendre 
```

le rendu est effectué :
```js 
//AppBase.js - initAuthentification
bus.subscribe('auth:success', () => {
	//---
	this.mountUserBoard(authStore.user)            
	//---
})

//AppBase.js - mountUserBoard
    mountUserBoard(user) {
       this.Panels[this.idx_panel_User].render( user, { title: 'User Board' } )
    }
```

détailler usage **authStore**
- authStore.user - AppBase.js - initAuthentification



### initContractDom


```js
initContractDom(){
	this.main = byName("main")[0]                       // conteneur articles
	this.menu = byName( "nav", document )[0]            // conteneur menu
	this.footer = byName("footer" , document )[0]       // barre status
	this.footerStatus = qs("#statusBar", this.footer)
	this.themeButton = qs("#themeBtn") 
	this.themeButton?.addEventListener("click", () => this.themeSwitch() )

	this.fullscreenButton = qs("#fullscreenBtn")
	this.fullscreenButton?.addEventListener( "click", () => this.fullscreenSwitch() )

	// Compatibilité avec les gestionnaires inline de index.html.
	window.openNav = () => this.openNav()
	window.closeNav = () => this.closeNav()


	//selector 'article.panel-card'
	this.articles = qsa('article.panel-card', this.main)
	
	// on vérifie presence article user pourra contneir de spanels ensuite
	if ( this.articles[0].id === 'art-user'){
		this.idx_art_User = 0    // seul point essentielle au constructeur avant rendu du menu necessaire au niveau application
	}
	else{
		console.error("Erreur de contrat : strucutre non conforme - container art-user")
	}

}
```
### initStructure



### menuRegisterWindow



### menuBuild
construit le menu application
doit évoluer vers la gestion nav uibase
voir aussi :
- [[#mainmenu_Additem]]
- callbackFunction - [[#oncallbackMenuSelected]] pour essai
- [[#onMenuSelected]]

**2026-11-19** :
- contient le bouton a gérer en script pour fermer le menu
- [ ] Générer le nav avec la partie mobile et test capabilities
pas de clear ou this.menu.innerHTML = ''  
```js
menuBuild(){
	this.mainmenu_Additem('item1')
	this.mainmenu_Additem('item2' , (itm) => this.oncallbackMenuSelected(itm) )
}
```


### menuBuildDpm
2026-11-21 :
mainmenu_Additem fait le plus gros du travail , il faut lui fournir une callback

### mainmenu_Additem
```js
mainmenu_Additem( itemText = 'item' , callbackFunction = null )
```
Arguments
- itemText text a afficher dans le nav
- callbackFunction - [[#oncallbackMenuSelected]] pour ***essai***
- [[#onMenuSelected]]


créer un container **menu_panel** => nav > div.nav-article  
créer **menu_panel_item**  => nav > div.nav-article > div.nav-header-row primary-button
ajouter **menu_panel_item** (enfant) à **menu_panel** (parent)
affecter un event 
- appel -- callbackFunction( itemText ) - [[#oncallbackMenuSelected]]
- repli sur this.onMenuSelected( itemText ) - [[#onMenuSelected]]
- [ ] prévoir **payload** pour les event sur un contrat sur le modèle bus
ajouter container **menu_panel** au menu (**nav**) via 	`this.menu`
```js
mainmenu_Additem( itemText = 'item' , callbackFunction = null ){
      
	const menu_panel = create('div', { class: 'nav-article' })
	const menu_panel_item = create('div', { 
		class: 'nav-header-row primary-button'  , 
		text: itemText  
		}
	)
	menu_panel.appendChild( menu_panel_item )

	menu_panel.addEventListener('click', (e) => { 
		e.preventDefault()
		e.stopPropagation()
		if ( callbackFunction && typeofObj(callbackFunction) === 'function' ){
			callbackFunction(itemText)
		}
		else{ this.onMenuSelected( itemText ) } // REPLI
	})
		
	// ajoute container/texte  au menu (nav)
	this.menu.appendChild( menu_panel )

}
```

pour essais depuis classe de base disparaitra a terme
2026-11-18 vers ?

qui appel ? oncallbackMenuSelected 
fonction :: menuBuild() + ligne 552 

this.mainmenu_Additem('item2' , (itm) => this.oncallbackMenuSelected(itm) )
        
que vaut itm  => 'item2' 
voir méthode AppBase mainmenu_Additem 
mainmenu_Additem ajoute itemMenu 
on a juste changer le nom entre l'appel et l'implémentation 

que fait  this.switchArticle(1)         


### onMenuSelected

```js
onMenuSelected( itemMenu ){
	console.info("AppBase :: onMenuSelected() = itemMenu " + itemMenu ) 
}

```

### onDomainPanelManagerSignal

```js
    /*--------------------------------------------------
    3  points : implémenter callback  - passer le callback en argument - construire un payload - appeler le callback 
    on simplifiera apres avec un callabck sur switchSection
    */

onDomainPanelManagerSignal( payload) { 
	console.info("AppBase :: onDomainPanelManagerSignal()")
	console.info(payload )
	// {msg: 'switchSection', domain: 'mot', sname: 'Edit', sindex: 1}
	if(payload)
		{
		if (this.currentSection != payload.sindex)
			{
				this.switchSection(payload.sindex)
				this.currentSection = payload.sindex
			}
		} 
}  
```


### oncallbackMenuSelected

```js
oncallbackMenuSelected( itemMenu ){
	console.info("AppBase :: oncallbackMenuSelected() = itemMenu " + itemMenu )
    this.switchArticle(1) 
}
```





### switchArticle

```js
switchArticle(index) {
	if ( (index < 0 ) || ( index >= this.articles.length)){
		console.warn(`index ${index} hors plage`); return false 
	}
	
	const article = this.articles[index]

	if (!article) { 
		console.warn(`Article introuvable pour l'index ${index}.`);
		return false 
	}

	this.articles.forEach((item, i) => {
		const isActive = i === index;
		item.classList.toggle('active', isActive);
	});
	  
	this.currentArticle = index
//        this.currentSection = 0 //        this.switchSection(0)
	if ( article.id === 'art-user' ) {  }
	else{
// A VOIR PAS USAGE            
		this.lastContentPanel = index
	}

	this.onArticleShown(index)// Le comportement spécifique est délégué à l'application.
	return true
}

```

### RenderDamSection


```js
RenderDamSection() {
	this.arrayDpm.forEach(( dpm, i ) => { 
		dpm.renderContent(
			( payload ) => { this.onDAM_SectionsSignal(payload) } 
			// callback button de article / header
		) 
	})
}
```


### switchSection
- [ ] séparer la gestion du menu de l'affichage section
```js
switchSection(index)
```

```
switchSection(index) {
	
	if (this.currentArticle === null) return false;

	const sections = qsa( "div.section-tab > section.tab-content" , this.articles[this.currentArticle] )
			
	const section = sections[index];

	if (!section) { console.warn(`Section introuvable pour l'index ${index}.`); return false}

	sections.forEach( el => el.classList.remove("active") )
	sections[index].classList.add("active")

	const buttons = qsa( "div.section-tab > div.tab-headers > button.tab-btn" , this.articles[this.currentArticle] )
	buttons.forEach( btn => btn.classList.remove("active") )
	buttons[index].classList.add("active")

	this.currentSection = index;
	this.onSectionShown(this.currentArticle , this.currentSection );
	return true;
}
```

### switchUser

```js

```

### onArticleShown

```js

```
### onSectionShown



### RenderDamSection
```js
    RenderDamSection() {
        this.arrayDpm.forEach(( dpm, i ) => { 
            dpm.renderContent(
                ( payload ) => { this.onDAM_SectionsSignal(payload) } // callback button de article / header
            ) 
        })
    }
```


### onDAM_Render
déclencher par DAM pour signaler la fin du rendu des articles aux applications 
passer en callback de [[DomainArticleManager#renderContainer]] dans la methode [[#initAppDom]] du contrat **AppBase** 

```js
onDAM_Render( payload ) { 
	console.info(payload )
	this.statusWrite( "AppBase :: onDomainPanelManagerRender()" )         
}
```

### onDAM_HeaderSignal

Reçoit event clic Button d un élément article / header section 

3  points : implémenter callback  
- passer le callback en argument - construire un payload - appeler le callback 
on simplifiera apres avec un callabck sur switchSection

```js

onDomainPanelManagerSignal( payload) { 
//        console.info("AppBase :: onDomainPanelManagerSignal()")
	console.info(payload ) // {msg: 'switchSection', domain: 'mot', sname: 'Edit', sindex: 1}
	if(payload){
		if (this.currentSection != payload.sindex){
			this.switchSection(payload.sindex)
			this.currentSection = payload.sindex
		}
	} 
}  
```

### onDAM_SectionsSignal
```js
// callback this.RenderDamSection() 
    onDAM_SectionsSignal(payload){
        
        console.info(payload )
    //        this.RenderDamSection()
    
    

    }
```



### mountApplication

Actuellement ne sert pas, peut servir de callback après authentification
on a x setp 
	on gère le rendu et affecte les eventListener
	on gère event, palyoad  et callback

### mountPanels


### mountUserBoard

### openNav

### closeNav

### openMenuPanel




---

## Responsabilités

### Gestion de la structure


### Gestion de l'affichage
#### gestion du menu Application



app ( nav ) / menu
app ( main ) / articles 
	app ( main ) / article / menu
	app ( main ) / article  / sections 
		app ( main ) / article  / section 

```
this.currentArticle = 1 // 2026-11-18 - decaler +1 cause panelUser
this.currentSection = 0

```


