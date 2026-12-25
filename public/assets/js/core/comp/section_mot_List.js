// assets/js/core/comp/section_mot_List.js
// LastUpdate LU = 2026-13-10 07:40

"use strict"

import { sectionList } from '/assets/js/core/comp/section_list.js'
import { byId, create  , table, qs, clear , pagination } from '/assets/js/core/domhelper.js' //import { qs , create } from '/assets/js/core/domhelper.js'
import { typeofObj } from '/assets/js/core/domelements.js'


import { fetchMot } from '/assets/js/features/mot/mot.service.js'
import { motStore } from '/assets/js/features/mot/mot.store.js'

/*

*/


export class motList extends sectionList{
//    
    
    constructor( sectionName = 'section_motList' , auth = null , ArticleDomain = 'Mot' , SectionArticleDomain = 'Liste', PS = [] , CPS = [] )
    {

        super(sectionName , auth , ArticleDomain , SectionArticleDomain , PS, CPS )



        this._onSearch = this.motSearch // implementation

    }
    //-------------------------------------------------------------------------


    tablerowSelect(r){ 
        //callback propre au panel mais sera implénté au contrat et surchargé au besoin (list +  view)
        this.selectedRecord = r
        console.log( this.selectedRecord )

    }


    async motSearch( a , p = 1 , pp = 20 ){
        console.log('motList::motSearch called' )

        try {
            this.searchParams = a
            this.searchPerPage = pp  
            const result = await fetchMot({ q : a.q , page : p, perPage : pp })  
            motStore.data       = result.data || [result]
            motStore.pagination = result.pager //retour api

        }
        catch (err) { motStore.error = err.message }
        finally {  
            this.listResults( motStore.data )
            this.paginateResults( motStore.pagination )
            motStore.loading = false
        }   
    }
    //-------------------------------------------------------------------------
    //  appel par motSearch
    // necessite _onRowSelect et son implementation tablerowSelect  
// heritage impose implementation ou redifinition a suivre

    listResults( items ){
    
        if (items != null && typeofObj(items) === 'Array'){
            console.log('motList::listResults; Tableau de données reçues )')

            this.list.replaceChildren()
            // clear(this.list) // domhelper-clear  [voir](./TASKS/2026-10-29.md) 



            const motTable = table({
                id      : 'listTableMot',
                data    : items,
                /*columns : [
                    { key: 'mot_id',  label: 'ID'  },
                    { key: 'mot_lbl', label: 'Mot' },
                ],*/
                columns : this.columnsTable,
                attrs      : { class: 'cp_table' },
                onRowClick : (row) => this._onRowSelect?.(row),
            })   
            
            this.list.appendChild( motTable )

        }
    }
    //-------------------------------------------------------------------------    

    paginateResults( pager ){
        if (!pager) return

        console.log('EVENT (level = panel ;  MotPanel:: paginateResults; Pager de données reçues )')        
        console.log(pager)
        const { currentPage, pageCount } = pager
        
        this.paginator.replaceChildren()

        this.paginator.appendChild(
            pagination({ 
                pager,
                style : 'compact',
                maxVisible : 5,
                onClick: (page) =>{this.motSearch(this.searchParams, page, this.searchPerPage) } 
            })
        )
        
    }




}