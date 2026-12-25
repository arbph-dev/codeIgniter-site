// /assets/js/appbase.js
// LastUpdate LU = 2026-12-21 01:00
//  2026-12-21 01:00 backup suppression des commentaires

"use strict"
import { byId, byName , qs , qsa , create , notice , clear } from '/assets/js/core/domhelper.js'
import { typeofObj } from '/assets/js/core/domelements.js'
import { bus } from '/assets/js/core/eventBus.js'

/* AUTHENTIFICATION  */
    // strucutre
import ToolbarAuthPanel from '/assets/js/ui/workbench/auth/ToolbarAuthPanel.js'
import { UserPanel } from '/assets/js/core/comp/panel_user.js'
import { AdminPanel } from '/assets/js/core/comp/panel_admin.js'
    // api
import { initAuthController } from '/assets/js/features/auth/auth.controller.js'
import { authStore } from '/assets/js/features/auth/auth.store.js'
//------------------------------------------------------------
/*  ========================================================================================================================

amélioration
    - [ ] gérer les cas ajout ou existant

header
    ajouter prop this.header
        constructor -> this.header = null - set by initStructure
*/

export class AppBase{

    constructor( aDAMs = null , aCM = null ) {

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
        this.idx_art_User = 0 // 2026-11-18 contrat sinon fatal fails
        this.Panels.push( new UserPanel( 'art-user-home-body' ) )
        this.initAuthentification() //// le rendu se faitici, c'est initAuthentification qui apelle mountUserNoard

        this.arrayDpm = aDAMs
        this.acMap = aCM
    
        if ( this._checkDAMs() != true){ 
            console.error("Initiialisation fails - arrayDam not set")
            return
        }

        this.initAppSectionsPanels() 
        this.initStructure()        // lien et event strucutre : theme, fulscreen et ref dom main,nav,footer
        this.initAppDom()
        //this.debugStructure()
        this.RenderDamSection()    
        this.menuRegisterWindow() // gestion event au niveau window 
        this.menuBuildDpm() //2026-11-24
        this.switchArticle(this.lastContentPanel)
    }
    
    /*-------------------------------------------------- */
    _checkDAMs(){

        if ( !this.arrayDpm || typeofObj(this.arrayDpm) != 'Array') {
//            this.statusWrite( "AppBase :: initAppDom this.arrayDpm this.articles is empty or not an array" )  
            return false
        }
        return true
    }

    /*-------------------------------------------------- */
    initAppSectionsPanels(){
        // parcours des containers DAMs
        this.arrayDpm.forEach(( dpm, i ) => {

            if (dpm.dpmSections && ( dpm.dpmSections != [] ) ) {

                dpm.dpmSections.forEach(( dpmsection , j )=> {

                    if (dpmsection.obj){
                        console.log(`INSTANCIATION section arrayDpm[${i}].dpmSections[${j}].obj = ${dpmsection.obj}`)
                        // console.log(`arrayDpm[${i}].dpmSections[${j}].obj = ${dpmsection.obj}`)


                        // INSTANCIATION sectionBase car  this.acMap[dpmsection.obj] = sectionBase
                        try{

                            const instanceTemp = new this.acMap[dpmsection.obj]( dpmsection.name , authStore , dpm.domain , "list"  , dpm.ps , dpm.cps )  
                            // 2026-12-21 modif porpertyset
                            console.info(instanceTemp)
                            console.log('this.Panels.length ' + this.Panels.length)
                            dpmsection.obj = instanceTemp
                        }
                        catch(Error){
                            console.error(Error)
                        }
                        finally{
                        }

                    }
                    else{ console.log(`arrayDpm[${i}].dpmSections[${j}].obj = null`) }

                })

            }

        })

    }

    /*-------------------------------------------------- 
    a gérer erreur bloquante - art-user
    DomainArticleManager::renderContainer

    */
    initAppDom(){
        


        //selector 'article.panel-card'
        this.articles = qsa('article.panel-card', this.main)
        
        // this.articles renvoie une liste  d'article ??
        if ( !this.articles || typeofObj(this.articles) != 'Array') {
            this.statusWrite( "AppBase :: initAppDom this.articles is empty or not an array" )              
            console.warn('this.articles is empty or not an array') 
            return
        }

        // Contrat : strucutre conforme ?? on vérifie presence article user
        if ( this.articles[0].id != 'art-user'){ 
            this.statusWrite( "AppBase :: initAppDom structure non conforme - container art-user" )   
            console.error("Erreur de contrat : structure non conforme - container art-user")
            return
        }
        // a ce stade on clear sauf panel user
        this.articles.forEach(( article, i ) => {
            if (i != 0) { article.remove() }
        })

        // appel la construction des containers DAMs
        this.arrayDpm.forEach(( dpm, i ) => {

            const damArticle = dpm.renderContainer(
                ( payload ) => { this.onDAM_Render( payload ) }, // callback sur rendu
                ( payload ) => { this.onDAM_HeaderSignal(payload) } // callback button de article / header
            ) 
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
    /*--------------------------------------------------
    CONTRAT AppBase : callback Article / header + sections créé par DAM::renderContainer
    */
    onDAM_Render( payload ) { 
        console.info(payload )
        this.statusWrite( "AppBase :: onDAM_Render()" )         
    }

    onDAM_HeaderSignal( payload) { 
        console.info(payload ) // {msg: 'switchSection', domain: 'mot', sname: 'Edit', sindex: 1}
        if(payload){
            if (this.currentSection != payload.sindex){
                this.switchSection(payload.sindex)
                this.currentSection = payload.sindex
            }
        } 
    }  


    RenderDamSection() {
        this.arrayDpm.forEach(( dpm, i ) => { 
            dpm.renderContent(
                ( payload ) => { this.onDAM_SectionsSignal(payload) } // callback button de article / header
            ) 
        })
    }


    // callback this.RenderDamSection() 
    onDAM_SectionsSignal(payload){ console.info(payload ) }


    /*-------------------------------------------------- */
    initStructure(){
        this.main = byName("main")[0]                       // conteneur articles

        this.menu = byName( "nav", document )[0]            // conteneur menu
        this.footer = byName("footer" , document )[0]       // barre status
        this.footerStatus = qs("#statusBar", this.footer)
        
        this.themeButton = qs("#themeBtn") 
        this.themeButton?.addEventListener("click", () => this.themeSwitch() )
        
        this.fullscreenButton = qs("#fullscreenBtn")
        this.fullscreenButton?.addEventListener( "click", () => this.fullscreenSwitch() )
    }

    /*-------------------------------------------------- */
    // initContractDom(){}
    
    // ============================================================
    // --- parours collection article et decrit strucutre )
    //  selector 'article.panel-card'
    debugStructure(){

        console.info("--- articles check : ")

        this.articles = qsa('article.panel-card', this.main)
        console.info(" articles.length = " + this.articles.length ) // a ce stade on a articles = 3, User Mot , Image

        this.articles.forEach((article, indexArticle) => {
            
            console.log(`Article index ${indexArticle} - article.id ${article.id}`)

            const articleHeader = qsa('div.section-tab > div.tab-headers', article)
            if ( articleHeader && ( articleHeader.length===1 ) ){
                console.log('article header found, can render article level menu')
            }
            
            const sectionNodes = qsa('div.section-tab  > section.tab-content', article)
            
            sectionNodes.forEach((section, indexSection) => {
                console.log(`Section index ${indexSection} - section.id ${section.id}`)
            })

        })        
    }

    debugPanels(){
        console.info("-=-=-=-=-=-=-=  AppBase::debugPanels - Panels check : ")
        console.info(" Panels.length = " + this.Panels.length )// a ce stade on a Panels = 1 panelUser        
    }


    debugDAM(){
        console.info("--- arrayDpm check : ")
        console.info(" arrayDam.length = " + this.arrayDpm.length ) // a ce stade on a arrayDpm = 2 Mot , Image
        // parcours des containers DAMs
        this.arrayDpm.forEach(( dpm, i ) => {
            
            console.log(`arrayDpm :: [${i}] => domain = ${dpm.domain} sections = ${dpm.dpmSections.length} ID (dom) = ${dpm.acId} secIdx = ${dpm.secIdx}`)
            // parcours  des sections
            
            if (dpm.dpmSections && ( dpm.dpmSections != [] ) ) {
                dpm.dpmSections.forEach(( dpmsection , index )=> {
                    dpmsection.idx = index
                    console.log(` dpmSection :: [${dpmsection.idx}] name ${dpmsection.name} obj ${dpmsection.obj}`)

                })
            }

        })

    }

    // ============================================================
    // ---- AUTHENTIFICATION - Tableau de bord utilisateur 
    
    // - init  classe UserPanel, il sera appele a rendre le panel des authentification 
    // - rendu direct sur event bus : mountUserBoard
    //      ici un template chaine pas de requete async, render dom et result via chaine
    


    initAuthentification(){
        initAuthController() // /public/assets/js/features/auth/auth.controller.js
        new ToolbarAuthPanel().init() 

        // bus.subscribe('auth:changed', () => { if (authStore.loggedIn) this.switchUser() } )   // login / register avec connexion immédiate / logout
        bus.subscribe('auth:loading', () => this.statusWrite('--    auth:loading') )
        bus.subscribe('auth:guest',   () => this.statusWrite('----- auth:guest'))
        
        // [X] rendu creation du contenu des boards ──         
        bus.subscribe('auth:success', () => {

            this.statusWrite('----- auth:success')
            this.mountUserBoard(authStore.user)            
            this.mountApplication()
        })
        // [X] ── Affichage des boards ──  
        //bus.subscribe('board:admin',    () => { this.switchAdmin() })                   // contrat UiBase
        bus.subscribe('board:hide', () => { 
            console.log('first call to this.switchArticle'),
            this.switchArticle(this.lastContentPanel)
        }) 
        
        // contrat UiBase
        bus.subscribe('board:user',     () => this.switchUser() )                       // contrat UiBase
        bus.subscribe('board:register', () => this.switchUser() )                       // contrat UiBase

// a séparer  pour delechnecment apres init ?
// ! des panels ont besoin de auth liste select 
        bus.publish('auth:check')        

    }
    /*-------------------------------------------------- */
    mountUserBoard(user) { 

    //   this.Panels[this.idx_panel_User].render( user, { title: 'User Board' } ) 
       this.Panels[0].render( user, { title: 'User Board' } ) 
    }
    /*-------------------------------------------------- */    
    switchUser() { 
        return this.switchArticle( this.idx_art_User ) 
    }    

    switchArticle(index) {
        if ( (index < 0 ) || ( index >= this.articles.length)){ console.warn(`index ${index} hors plage`); return false }
        
        const article = this.articles[index]

        if (!article) { console.warn(`Article introuvable pour l'index ${index}.`); return false }

        this.articles.forEach((item, i) => {
            const isActive = i === index;
            item.classList.toggle('active', isActive);
        });
          
        this.currentArticle = index

        if ( article.id != 'art-user' ) { this.lastContentPanel = index } // A VOIR PAS USAGE

        this.onArticleShown(index)// Callback contrat AppBase ou Héritage Application et surcharge.
        return true
    }

    /*-------------------------------------------------- */    
    // Le comportement spécifique peut etre délégué à l'application qui surchargera onArticleShown
    onArticleShown(artIdx) { 
        console.info("AppBase :: onArticleShown() = artIdx " + artIdx ) 
    }    
    
    /*-------------------------------------------------- */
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

    /*-------------------------------------------------- */    
    /**     Point d'extension : Leaflet, graphiques ou autres composants.     */
    onSectionShown(artIdx , secIdx) {
        // Aucun composant spécifique dans le contrat commun.
        console.info("AppBase :: onSectionShown() = artIdx " + artIdx  + "secIdx " + secIdx) 
    }


    // === Thème et affichage =====================================
    themeSwitch() {
        this.currentTheme = this.currentTheme === "marine" ? "nature" : "marine";
        document.documentElement.dataset.theme = this.currentTheme;

        if (this.themeButton) {
            this.themeButton.textContent = this.currentTheme === "marine" ? "Thème nature" : "Thème marine";
        }
    }
    /*-------------------------------------------------- */
    async fullscreenSwitch() {
        try {
            if (!document.fullscreenElement) { await document.documentElement.requestFullscreen() } 
            else { await document.exitFullscreen() }
        } 
        catch (error) {
            console.warn("Plein écran indisponible :", error)
        }
    }
    /*-------------------------------------------------- */
    // === utilitaire statusWrite 
    statusWrite(message) {
        if (this.footerStatus) { this.footerStatus.textContent = message }
        else{
            console.log(message)
        }
    }
    
    /*-------------------------------------------------- */
    // ==== panels
    renderAuthPanels(){
        //construit les panels admin et user

    }

    // ======   deplacer vers  menu              ======================================================
    // Menu responsive
    // ============================================================

    // Compatibilité avec les gestionnaires inline de index.html.

    menuRegisterWindow(){
        window.openNav = () => this.openNav()
        window.closeNav = () => this.closeNav()
    }


    openNav() { this.menu?.classList.add( 'active' ) }

    closeNav() { this.menu?.classList.remove( 'active' ) }
    /*
    openMenuPanel(index) {
        const menuPanels = qsa('.nav-article', this.menu )
        menuPanels.forEach((menupanel, i) => { menupanel.classList.toggle( 'active' , i === index) })
    }


    */
   
    /* === Cycle de vie - Point d'entrée obligatoire de l'application  DOIT  être implémenté dans classe fille     
    constructor
        - this.initContractDom()
        - this.menuBuild()
    */
    boot() { 
        throw new Error("AppBase::boot() doit être implémentée.") 
    }

    /*========       MENU
        
        menuBuild()
            construit le menu

        mainmenu_Additem( itemText = 'item' , callbackFunction = null )
            ajoute un item au menu - menuBuild

        onMenuSelected( itemMenu )
            pour gestion event 
        oncallbackMenuSelected( itemMenu )
            pour essais callback depuis classe de base disparaitra a terme

    Taches
    - modifier les sigantures , parametre itemMenu -> itemText : NON -> Payload
        onMenuSelected( itemMenu )
        oncallbackMenuSelected( itemMenu )

    - Contrat Payload
        intégrer menu
    - menuBuild constuire le menu depuis this.arrayDpm  -> menuBuildDpm
    
    

    new DomainPanelManager( 'mot' , this.articles[this.idx_art_User + 1] ,
    [ 
        { name : 'Liste'    , idx : -1  , obj : null } , 
        { name : 'Edit'     , idx : -1  , obj : null } ,
        { name : 'View'     , idx : -1  , obj : null } ,
        { name : 'Custom'   , idx : -1  , obj : null } ,
    ] 
    */
//---------------------------------------------------------------------------
// a modifier gestion callaback

    mainmenu_Additem( itemText, itmIdx  , callbackFunction = null ){
       
        const menu_panel = create('div', { class: 'nav-article' })
        const menu_panel_item = create('div', { class: 'nav-header-row primary-button'  , text: itemText  })
        menu_panel.appendChild( menu_panel_item )

        menu_panel.addEventListener('click', (e) => { 
            e.preventDefault()
            e.stopPropagation()
            if ( callbackFunction && typeofObj(callbackFunction) === 'function' ){ callbackFunction(itmIdx) }
            else{ this.onMenuSelected( itmIdx ) }
        })

        this.menu.appendChild( menu_panel )

    }

    //2026-11-19 : contient le bouton a gérer en script pas de clear ou this.menu.innerHTML = ''      
    menuBuild(){
        this.mainmenu_Additem('item1')
        this.mainmenu_Additem('item2' , (itm) => this.oncallbackMenuSelected(itm) )
    }
    
    
    /* 2026-11-19 : menuBuildDpm ---------------------- EN COURS EN COURS
    doit parcourir this.arrayDpm
    crér un bouton puis a terme le menu sous menus avec dpmsection
    let idxtemp = this.arrayDpm.length

    this.arrayDpm.forEach((dpm , i ) => {

    });
          
    */

    //2026-11-21 : 
    
    menuBuildDpm(){
        // parcours les DAM de application
        this.arrayDpm.forEach((dpm , i ) => {
            // this.mainmenu_Additem(dpm.domain) 
            // ajout callabck
            this.mainmenu_Additem(dpm.domain, i , (payThru) => this.oncallbackMenuSelected(payThru) )
            // aprcours des sections
            //creation sous menu
            if (dpm.dpmSections && ( dpm.dpmSections != [] ) ) {
                dpm.dpmSections.forEach(( dpmsection , index )=> {
                    dpmsection.idx = index
                    console.log(` dpmSection :: [${dpmsection.idx}] name ${dpmsection.name}`)

                })
            }

        })

    }


    onMenuSelected( itemMenu ){
        console.info("AppBase :: onMenuSelected() = itemMenu " + itemMenu ) 
    }
    
    //-------------------------------------------------------------------------------------------------
    //pour essais callback depuis classe de base disparaitra a terme
    oncallbackMenuSelected( itemMenu ){
        console.info("AppBase :: oncallbackMenuSelected() = itemMenu " + itemMenu )
        this.switchArticle( itemMenu + 1 ) 
    }
    
    //=======================================================================================================================

    async mountApplication() { 
        console.log('mountApplication')

    }

    mountPanels(){

    }



} // end --- AppIndex
