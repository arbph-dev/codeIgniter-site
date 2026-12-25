/*
// assets/js/core/domain_article_manager.js - DomainArticleManager
import { DomainArticleManager } from '/assets/js/core/domain_article_manager.js'
*/
// LastUpdate LU = 2026-12-20 18:30
/*  ======================           DEPENDANCES              ==========================================================================*/
import { typeofObj } from '/assets/js/core/domelements.js'
import { byId, byName , qs , qsa , create , notice , clear } from '/assets/js/core/domhelper.js'

/*  ======================           DomainArticleManager     ==========================================================================
2026-12-20 18:30
ajout de 
    - this.ps pour PropertySet
    - this.cps pour ComputePropertySet

*/

// a deplace ren utilitaire
const isArrayNotEmpty = (arr) => Array.isArray(arr) && arr.length > 0;

export class DomainArticleManager{
    
    //ajouter une gestion d'erreur ?
    // this.acId  = null

    constructor( d='domain' , artRef = null , aDPMS = [] , PropertySet = [] , ComputePropertySet = [] ){
        this.domain = d
        this.dpmSections = []
        this.acId = '' // article container id 
        this.secIdx = 0 // index de la section 0 par défaut
        
        this.ps = PropertySet
        this.cps = ComputePropertySet

        /*Prise en charge des PropertySet*/
        this.debugProperty()

        /* nécessaire ?? 
        voir check /assets/js/appbase.js - _checkDAMs() ligne 157 _checkDAMs()
        _checkDAMs controle un tableau de DomainArticleManager
        */ 
        if (artRef){ this.acId = artRef.id } 
        if ( aDPMS && typeofObj(aDPMS) === 'Array'){ this.dpmSections = aDPMS }


    }

    //----------------------------------------------------------------------------------
    // gérer les champs dans les listes, view (detail show ), form create et update
    // pour gérer les Property dans les sections 
    // les sections doivent gérer les propertyset dans les constructeurs :  PS = [] , CPS = [] 
    // /assets/js/core/comp/section.js              - sectionBase                       Modifier [X]   Upload [X]   Valider [X] 
    // /assets/js/core/comp/sectiondev.js           - sectionBase                       Modifier [X]   Upload [X]   Valider [X]
    // /assets/js/core/comp/section_list.js         - sectionList extends sectionBase   Modifier [X]   Upload [X]   Valider [X]
    // /assets/js/core/comp/section_mot_List.js     - motList extends sectionList       Modifier [X]   Upload [X]   Valider [X]
    // /assets/js/core/comp/section_image_List.js   - imageList extends sectionList     Modifier [X]   Upload [X]   Valider [X]
    // /assets/js/core/comp/section_adresse_List.js - adresseList extends sectionList   Modifier [X]   Upload [X]   Valider [ ]

    // il faut les passer lors de l'instanciation dans AppBase::initAppSectionsPanels
    // const instanceTemp = new this.acMap[dpmsection.obj]( dpmsection.name , authStore , dpm.domain , "list"  , dpm.ps , dpm.cps )  

    debugProperty(){

        if ( ( !isArrayNotEmpty(this.ps) ) && ( !isArrayNotEmpty(this.cps) ) ) {
            console.log( 'checking property set : NONE')
            return
        }

        console.log( 'checking property set : PASS')

        // PropertySet
        //    const psNAMES = this.ps.map(p => p.name) ; console.log( psNAMES )
    }

    //----------------------------------------------------------------------------------
    // - [ ] Gérer les articles existants codification id art-Image 
    // cbJb callback JobIsDone
    // cbThru callback des boutons du menu article

    renderContainer( cbJb = null , cbThru =null){

        if ( this.acId != '') {
            console.log('DomainArticleManager - Article container existe')
        }
        else{
// contrat id article            
            this.acId = 'art-' + this.domain //art-Mot , art-Image
            console.log('DomainArticleManager - Article container creation a venir : ' + this.acId )
        }
    
        const damArticle = create('article', { id : this.acId, class: 'panel-card' }) // article
       
        const divartContainer  = create('div', { class: 'section-tab' }) // container article , contient menu et section
        const dacHeader = create('div', { class: 'tab-headers' }) // menu article
        divartContainer.appendChild(dacHeader)
        
        // parcours des sections de l'article
        let buttonTemp = null 
        let buttonClass = 'tab-btn'
        let secTemp = null 
        let secClass = 'tab-content'
      

        this.dpmSections.forEach(( dpms , index )=> {
            
            //par defaut bouton 0 actif - a supprimer avec swithSection 0 a l'affichage initial
            if (index === 0 ) {buttonClass = 'tab-btn active' }  else{ buttonClass = 'tab-btn' }
            // ---- MENU ARTICLE
            // creation menu article on ajoute pour chaque section un bouton au noeud dacHeader ( div article container Header )
            buttonTemp = create( 'button', { type: 'button', class: buttonClass , text: dpms.name } )
            dacHeader.appendChild(buttonTemp)

            buttonTemp.addEventListener('click', () => { 

                    this.secIdx = index // store index de la section

                    if (cbThru != null){
                        const payThru = { msg : 'button click ' + dpms.name , domain  : this.domain , sname   : dpms.name , sindex  : index }
                        cbThru( payThru )//on construit un payload et on le passe au pointeur de callback
                    }
            })
            
            // ---- SECTIONS 
            //par defaut bouton 0 actif -> section 0 Active
            if (index === 0 ) {secClass = 'tab-content active' }  else{ secClass = 'tab-content'}
            // creation section d article
            const dsId = this.acId + '-' + dpms.name// Dam Section Id

            secTemp = create("section" , { 
                    class : secClass ,
                    id : dsId ,
                    text  :  `${this.domain} :: section [${index}] name ${dpms.name}`
            })
            
            divartContainer.appendChild(secTemp)

        })

        damArticle.appendChild(divartContainer)
        
        if ( cbJb != null){ // cbJb callback JobIsDone
            cbJb( { articleId : this.acId ,domain : this.domain , sections : this.dpmSections } )
        }

        return damArticle
    }

    //----------------------------------------------------------------------------------   
    /*
    if (cbThru != null){
        const payThru = { msg : 'button click ' + dpms.name , domain  : this.domain , sname   : dpms.name , sindex  : index }
        cbThru( payThru )//on construit un payload et on le passe au pointeur de callback
    }
    */
    renderContent(cbThru =null){
        
        console.log(`++++++++++rendu des sections : article ${this.acId}`)
        
        this.dpmSections.forEach(( dpms , index )=> {

            if ( dpms.obj && (typeofObj(dpms.obj) === "object") ){
                   
                console.log("Instance dans une DAM.dpmSection , classe " + dpms.obj.constructor.name)

                // dpms.obj.render() // fonctionne la reference DOM car est trouvée
                dpms.obj.renderCallback(cbThru) // TEST
            }            
        })
    }


    //----------------------------------------------------------------------------------
    // permet au DAM d'etre informe d uen selection , validation etc...
    // DAM pourrait garder le pointeur cbThru de renderContent ,
    // implique d emodifier renderCallback( PtrCb = null ) dans
    //  - sectionBase : /assets/js/core/comp/section.js
    //  - sectionList : /assets/js/core/comp/section_list.js

    //    NON c 'est app qi gerera 
    /*
    onDomainEvent( payload ){



    }
    */
}
