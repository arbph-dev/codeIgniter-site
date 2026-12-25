// assets/js/core/comp/section_image_List.js
// LastUpdate LU = 2026-13-10 07:00 : CREATION

"use strict"

import { sectionList } from '/assets/js/core/comp/section_list.js'
import { byId, create  , SortTable, qs,qsa, clear , pagination } from '/assets/js/core/domhelper.js'
import { typeofObj } from '/assets/js/core/domelements.js'

import { fetchImage } from '/assets/js/features/image/image.service.js'
import { imageStore } from '/assets/js/features/image/image.store.js'

export class imageList extends sectionList{
        
    constructor( sectionName = 'section_imageList' , auth = null , ArticleDomain = 'Image' , SectionArticleDomain = 'Liste', PS = [] , CPS = [] )
    {
    
        super(sectionName , auth , ArticleDomain , SectionArticleDomain , PS, CPS )    
    
        // implementation      imageSearch      
        this._onSearch = this.imageSearch // implementation

        // a passer en contrat
        //const tbody = document.querySelector('#admUsersTable tbody')        
        this.tableBody = null
        this.tableHead = null

        // this._onColSelect = this.tablecolSelect pour le tri géré dans initSort

        // heritage 
        // sectionList, imlmentation requise, evoluera au contrat en surcharge optionnelle
        // this._onRowSelect = this.tablerowSelect 
    }
        
    //-------------------------------------------------------------------------        
    // sera implénté au contrat et surchargé au besoin (list +  view) dans /assets/js/core/comp/section_list.js      
    // assets/js/core/comp/section_mot_list.js
    // assets/js/core/comp/section_image_List.js

    tablerowSelect(r){ 
        //callback propre au panel mais sera implénté au contrat et surchargé au besoin (list +  view)
        this.selectedRecord = r
        console.log( this.selectedRecord )
    }
    
    // tablecolSelect(c){} géré dans initSort


    //-------------------------------------------------------------------------
    // utilise : listResults , paginateResults
    async imageSearch( a , p = 1 , pp = 20 ){
        console.log('EVENT (level = section ; imageList::imageSearch' )
    
        try {
            this.searchParams = a
            this.searchPerPage = pp
            // const result = await fetchImage({ q : a.q , include : 'mots' , page : pg, perPage : pp })                           
            // a revoir include dans autre api pas ici
            const result = await fetchImage({ q : a.q , include : 'mot_ids' , page : p, perPage : pp })  
            
            imageStore.data       = result.data || [result]
            imageStore.pagination = result.pager //retour api
    
        }
        catch (err) { imageStore.error = err.message }
        finally {  
            this.listResults( imageStore.data )
            this.paginateResults( imageStore.pagination )
            imageStore.loading = false
        }   
    }
    //-------------------------------------------------------------------------
    /*
    uitilise SortTable( { id = null, data = [], columns = null, attrs = {}, onColClick = null, onRowClick = null, onCellClick = null } = {})
    data n'est peut etre plus nécessaire on peut gérer les colonnes via DAM PS et CPS 
        supprimer le code inutile découverte des cellules -- a conserver en note
    
    !! SortTable renvoie un tabeau vide qu'il faut remplir apres tri de sdonnées 
    this.tableBody est la partie a actualiser
    les colones devront etre mis a jour selon le tri choisi on prevoit this.tableHead ?? thead
    */ 

    initSort() {
        //console.log("initSort")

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
                
                
                this.renderResults( this.sortResults( imageStore.data ) )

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

    //--------------------------------------------------------------------------
    // construit le tableau peut etre appela avnt recherche
    listResults( items ){
        if (items != null && typeofObj(items) === 'Array'){
            console.log('EVENT (level = section ;  imageList:: listResults; Tableau de données reçues )')

            this.list.replaceChildren()
            // clear(this.list) // domhelper-clear  [voir](./TASKS/2026-10-29.md) 

            const imageTable = SortTable({
                id      : 'listTableImage',
                data    : items,
                columns : this.columnsTable,
                attrs      : { class: 'cp_table2' }
            })   
            
            this.list.appendChild( imageTable )

            this.tableHead = qs( 'thead', imageTable )
            this.tableBody = qs( 'tbody', imageTable )

            this.initSort()
            this.renderResults( this.sortResults(items) )

        }
    }

    //----------------------------------------------------------------





    //-------------------------------------------------------------------------        
    paginateResults( pager ){
        if (!pager) return

        console.log('EVENT (level = section ;  imageList:: paginateResults; Pager de données reçues )')        
        console.log(pager)
        const { currentPage, pageCount } = pager
    
        this.paginator.replaceChildren()

        this.paginator.appendChild(
            pagination({ 
                pager,
                style : 'compact',
                maxVisible : 5,
                onClick: (page) =>{this.imageSearch(this.searchParams, page, this.searchPerPage) } 
            })
        )

    }
}