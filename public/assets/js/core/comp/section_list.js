// /assets/js/core/comp/section_list.js
// LastUpdate LU = 2026-12-10 07:00

/* 

*/

import { byId, create  , SortTable, qs, qsa, clear , pagination } from '/assets/js/core/domhelper.js'
import { fieldButton , fieldText, typeofObj } from '/assets/js/core/domelements.js'
// --- necessaire pour extension
import { sectionBase } from '/assets/js/core/comp/sectiondev.js'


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

        this.tableBody = null
        this.tableHead = null        
        
        this.currentData = [] // dernier jeu de données affiché, utilisé par le tri colonne

        if (DEBUG >= 5 ){ console.log('sectionList::constructor') }
        


    }

    //-------------------------------------------------------------------------
    //callback propre au panel implénté au contrat et surchargé au besoin (list +  view)    
    tablerowSelect(r){ this.selectedRecord = r }    
    //-------------------------------------------------------------------------
    //Transmettre la page p et le nombre d'éléments pp à fetchMot(), default page: 1 et perPage: 20.
    // necessite listResults paginateResults - ajouter
    Search() { 
        throw new Error("DomainSearch() doit être implémentée.") 
    }

    //-------------------------------------------------------------------------
    // Branche les gestionnaires de clic sur les colonnes de this.tableHead. Appelé
    // UNE SEULE FOIS par renderCallback(), juste après la création de la table.

    initSort() {

        qsa('th', this.tableHead ).forEach( ( th,i)  => {
            
            const ico = qs('.sort-icon' , th)
            if (i === 0 ){ // colone 0 par defaut et ordre selon config a voir
                ico.textContent = (this.sortCol.order === 'asc') ? ' ▲' : ' ▼' 
            }
            else{
                ico.textContent = ' '  
            }
            
            // gestionnaire event
            th.addEventListener('click', () => {

                // reset all colonnes
                qsa('th', this.tableHead ).forEach( ( th )  => { 
                    const icoall = qs('.sort-icon' , th) ; icoall.textContent = ' ' 
                })

                // gestion tri colonne et ordre
                const col = this.columnsTable[i]//key label

                if ( this.sortCol.col === col.key) {    // colone identique , on inverse l'ordre de tri
                    this.sortCol.order = this.sortCol.order === 'asc' ? 'desc' : 'asc'
                }
                else{  // colone differente, tri asc par defaut
                    this.sortCol = { col: col.key , order: 'asc' } 
                }
                
                // gestion affichage colone active
                ico.textContent = (this.sortCol.order === 'asc') ? ' ▲' : ' ▼'
              
//this.renderResults( this.sortResults( imageStore.data ) )
                this.renderResults( this.sortResults( this.currentData ) )                

            })            

        })

    }

    //--------------------------------------------------------------------------
    sortResults(data) {
        return [...data].sort((a, b) => {
            let va = a[this.sortCol.col] ?? ''
            let vb = b[this.sortCol.col] ?? ''
            if (typeof va === 'string') va = va.toLowerCase()
            if (typeof vb === 'string') vb = vb.toLowerCase()
            if (va < vb) return this.sortCol.order === 'asc' ? -1 : 1
            if (va > vb) return this.sortCol.order === 'asc' ?  1 : -1
            return 0
        })
    }
    //--------------------------------------------------------------------------
    /*
    on peut gerer un event par cellule

        td.addEventListener("click", (e) => {  
            e.stopPropagation()  
            onCellClick(row, col.key)  
        })  
    */    
    // Ne touche qu'au tbody
    // la table et le thead existent déjà (créés une fois par renderCallback()).
    renderResults(data){

        while (this.tableBody.firstChild) {
            this.tableBody.removeChild(this.tableBody.firstChild);
        }

        data.forEach(row => {  
  
            const tr = create("tr")
            tr.addEventListener("click", (e) => { e.stopPropagation() ; this._onRowSelect(row) }) // gestion callback
            
            this.columnsTable.forEach(col => {  
                const td = create("td") ; td.textContent = row[col.key]  
                tr.appendChild(td)  
            })
     
            this.tableBody.appendChild(tr)              
        })

    }


    //-------------------------------------------------------------------------
    // necessite _onRowSelect et son implementation tablerowSelect  heritage a suivre
    // Implémentation générique du contrat : alimente le tbody déjà construit par renderCallback(). 
    // Une section qui a besoin d'un rendu différent (motList, adresseList) peut toujours surcharger listResults().
    listResults( items ){
        if (items != null && typeofObj(items) === 'Array'){
            if (DEBUG >= 5 ){ console.log('sectionList::listResults; Tableau de données reçues') }
            this.currentData = items
            this.renderResults( this.sortResults( items ) )
        }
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
            
            //2026-12-25 ajout table au contrat
            const dataTable = SortTable({
                id      : `art-${this.ad}-${this.name}-Table`,
                columns : this.columnsTable,
                attrs   : { class: 'cp_table2' },
            })

            this.list.appendChild( dataTable )
            //2026-12-25 ajout ref  pour tri et data
            this.tableHead = qs( 'thead', dataTable )
            this.tableBody = qs( 'tbody', dataTable )

            this.initSort() // branche le tri colonne une seule fois sur ce thead

            // zone pagination : conteneur créé une seule fois, rempli/vidé ensuite par
            // paginateResults() à chaque recherche (replaceChildren), jamais recréé.
            this.paginator = create ('div')
            SectionContainer.appendChild( this.paginator )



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
