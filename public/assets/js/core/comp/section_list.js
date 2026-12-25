// /assets/js/core/comp/section_list.js
// LastUpdate LU = 2026-12-10 07:00


import { byId, create  , table, qs, clear , pagination } from '/assets/js/core/domhelper.js'
import { fieldButton , fieldText, typeofObj } from '/assets/js/core/domelements.js'
// --- necessaire pour extension
import { sectionBase } from '/assets/js/core/comp/sectiondev.js'

// pour test on devra gérer plu shaut niveau
// voir affection constructor sectionMotList 
// de this._onSearch = this.motSearch
// et this._onRowSelect


import { fetchMot } from '/assets/js/features/mot/mot.service.js'
import { motStore } from '/assets/js/features/mot/mot.store.js'


/*
un panel "buttonPanel" avec des éléments
- input text
- button
- select
un panel liste
un panel pagination

prevoir passage callback


*/
const DEBUG = 5 // 1 - minimum à 5 - maximum
/*
if (DEBUG >= 5 ){  }
if (DEBUG >= 5 ){ console.log('sectionList::METHOD  - TEXT') }
*/


export class sectionList extends sectionBase {
    // sectionBase -> super -> constructor( sectionName = 'sectionBase' , auth = null , ArticleDomain = null , SectionArticleDomain = null , PS = [] , CPS = [] )

    constructor( 
        sectionName = 'sectionList' ,
        auth = null ,
        ArticleDomain = null ,
        SectionArticleDomain = null ,
        PS = [] ,
        CPS = []
    )
    {
        //---- frist call to make
        super( sectionName , auth , ArticleDomain , SectionArticleDomain , PS , CPS )
        
        // proprietes sectionList
        this.header = null
        this.list = null
        this.paginator = null
        //
        this.searchParams = { q: '' }
        this.searchPerPage = 20

        // this._onSearch = this.motSearch 
        this._onSearch = this.Search

        this._onRowSelect = this.tablerowSelect // niveau panel on gerera ici
        this.selectedRecord = null
        
        // this.cbSectionsSignal = null   // !! stockage du callback par la classe fille voir renderCallback
        //  déclaration au contrat sectionBase
        
        let cTable = []
        let currentSort = {}

        if ( PS.length > 0 ){
            //2026-12-21 : on créer les columnsTable du tableau depuis ps
            PS.forEach( ( P , i) => {
                cTable[i] = { key: P.name,  label: P.description  }
            })
            // on peut prevoir de definir la colone et l'ordre par defaut dans le DAM ??
            currentSort   = { col: cTable[0].key , order: 'asc' }
        }
        this.columnsTable = cTable

        this.sortCol = currentSort


        if (DEBUG >= 5 ){ console.log('sectionList::constructor') }
        


    }

    //-------------------------------------------------------------------------
    tablerowSelect(r){ 
        //callback propre au panel
        throw new Error("onSearch() doit être implémentée.") 

    }    
   
    //-------------------------------------------------------------------------
    //Transmettre la page p et le nombre d'éléments pp à fetchMot(), default page: 1 et perPage: 20.
    // necessite listResults paginateResults - ajouter
    Search() { 
        throw new Error("DomainSearch() doit être implémentée.") 
    }

    //-------------------------------------------------------------------------
    // necessite _onRowSelect et son implementation tablerowSelect  heritage a suivre
    //  throw new Error("DomainSearch() doit être implémentée.") 
    listResults( items ){
        throw new Error("listResults() doit être implémentée.")
    }    

    //-------------------------------------------------------------------------

    /**
    la requete renoie : "pager": { "currentPage": 1, "perPage": 20, "total": 336877, "pageCount": 16844}
    if (!pagination) return ''
    const { currentPage, pageCount } = pagination
 
REVOIR 20 en this.pp ??
    */
    // necessite  motSearch  
    paginateResults( pager ){
        throw new Error("paginateResults() doit être implémentée.")
    }
    

//-------------------------------------------------------------------------
    renderCallback( PtrCb = null ){
	
        if (DEBUG >= 5 ){ console.log('sectionList::renderCallback - overloading method') }
        if (DEBUG >= 4 ){ console.log('sectionList::renderCallback - saving callback pointer') }        
    
            const SectionContainer = qs('#'+this.elId )

            if (DEBUG >= 5 ){ console.log(SectionContainer) }
            if (DEBUG >= 4 ){ console.log( "renderCallback by SectionList" ) }
            
            clear(SectionContainer) // on clear SectionContainer
            this.header = create ('div') // en tete section
            
            const p = create('p', { text: 'section Liste en construction. Formulaire de recherche' })
            this.header.appendChild(p)

            const fldTxt = fieldText('fieldText')
            this.header.appendChild(fldTxt)

            const btn2 = create( 'button', { type: 'button', class: 'primary-button'}, 
                { 
                    click: () => 
                        { 
                            const fldTxt_value = qs('input[name="fieldText"]', fldTxt ).value
                            const c = { formName: 'test2' , q : fldTxt_value }
                            console.log ( c )                            
                            this._onSearch( c ) // 2026-12-14 : recherche local panel pas de callbackParent
                            // this._onSearch( c , this ) // recherche local panel pas de callbackParent
                            // callbackParent ligne 45 a decommentée pour permettre affectation
                        }
                }
            )
            btn2.append(
                create('i',    { class: 'fa fa-fw fa-file-text-o' }),
                create('span', { text: 'Rechercher' }),
            )
            this.header.appendChild(btn2)

            SectionContainer.appendChild( this.header )            

            // zone liste
            this.list = create ('div')
            this.list.innerText = "<b>this.list</b> : element div"
            SectionContainer.appendChild( this.list )            

            this.paginator = create ('div')
            this.paginator.innerText = "<b>this.paginator</b> : element div"
            SectionContainer.appendChild( this.paginator )


            // callback directe dans le renderCallback
            if (PtrCb != null){
                this.cbSectionsSignal = PtrCb   // stockage du callback 
                // a terme on passera plusieurs callback au constructeur ?

                const payThru = { msg : 'SectionList renderCallback ' + this.name , domain  : this.ad , sname   : this.name , elid  : this.elId  }
                PtrCb( payThru )//on construit un payload et on le passe au pointeur de callback
            }
        
    }    


//---------------------------------
// Redinition du handler
    bt1_Handler = (e) => { 
        this._bt1Logic(e) 
        
        if (DEBUG >= 5 ){console.log('sectionList :: bt1_Handler() - button Event Listener : click') }
        this.list.innerHTML = "<b>this.list</b> : element div"
    }

}