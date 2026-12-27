// assets/js/core/comp/section_image_List.js
// LastUpdate LU = 2026-13-10 07:00 : CREATION

/*

*/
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

        // en contrat
        //this.tableBody = null
        //this.tableHead = null
        
        // heritage 
        // sectionList, imlmentation requise, evoluera au contrat en surcharge optionnelle
        // this._onRowSelect = this.tablerowSelect 
    }
        
    //-------------------------------------------------------------------------        
    // sera implénté au contrat et surchargé au besoin (list +  view) dans /assets/js/core/comp/section_list.js      
    // assets/js/core/comp/section_mot_list.js
    // assets/js/core/comp/section_image_List.js

    tablerowSelect(r){ 
        super.tablerowSelect(r)
        console.log( this.selectedRecord )
    }
    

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
            this.listResults( imageStore.data ) // contrat
            this.paginateResults( imageStore.pagination )
            imageStore.loading = false
        }   
    }
    //--------------------------------------------------------------------------
    // listResults( items ) passe au contrat 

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
