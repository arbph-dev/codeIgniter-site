// /assets/js/core/comp/section_adresse_List.js
// LastUpdate LU = 2026-13-10 07:00 : CREATION

"use strict"

import { sectionList } from '/assets/js/core/comp/section_list.js'
import { byId, create  , table, qs, clear , pagination } from '/assets/js/core/domhelper.js' //import { qs , create } from '/assets/js/core/domhelper.js'
import { typeofObj } from '/assets/js/core/domelements.js'


import { fetchAdresse, fetchAdresseLike} from '/assets/js/features/adresse/adresse.service.js'
import { adresseStore } from '/assets/js/features/adresse/adresse.store.js'

export class adresseList extends sectionList{
    //    
        
        constructor( sectionName = 'section_adresseList' , auth = null , ArticleDomain = 'Adresse' , SectionArticleDomain = 'Liste', PS = [] , CPS = [] )
        {
        
            super(sectionName , auth , ArticleDomain , SectionArticleDomain , PS, CPS )
            
            this._onSearch = this.adresseSearch // implementation
    
        }
        //--------------------------------------------------------------------------------------------------------------------------
        tablerowSelect(r){ 
            //callback propre au panel mais sera implénté au contrat et surchargé au besoin (list +  view)
            this.selectedRecord = r
            console.log( this.selectedRecord )
    
            const SectionHeaderP = qs( 'p' , this.header )

            console.log( SectionHeaderP )
            SectionHeaderP.innerHTML = `Selection active : ${r.id} ville :  ${r.cp_commune} ( ${r.cp_codepostal} )`

            const payThru = { msg : 'adresseList tablerowSelect ' + this.name , domain : this.ad , sname : this.name , elid : this.elId }        
            this.cbSectionsSignal(payThru)

        }

        //-------------------------------------------------------------------------------------------------------------------------- 
        async adresseSearch( a , p = 1 , pp = 20 ){


            console.log('adresseList::adresseSearch called' )

            try {
                this.searchParams = a
                this.searchPerPage = pp  
                const result = await fetchAdresse({ q : a.q , page : p, perPage : pp })  
                //fetchAdresse
                adresseStore.data = result.data || [result]
                adresseStore.pagination = result.pager //retour api
    
            }
            catch (err) { adresseStore.error = err.message }
            finally {  
                this.listResults( adresseStore.data )
                this.paginateResults( adresseStore.pagination )
                adresseStore.loading = false
            }   
        }
    
        //--------------------------------------------------------------------------------------------------------------------------
        /*
        columns : [
            { key: 'id',         label: 'ID'    },
            { key: 'cp_commune', label: 'Ville' },
            { key: 'cp_codepostal', label: 'CP'    },
        ],

        */
        listResults( items ){
            if (items != null && typeofObj(items) === 'Array'){
                console.log('EVENT (level = section ;  adresseList:: listResults; Tableau de données reçues )')
    
                this.list.replaceChildren()
                // clear(this.list) // domhelper-clear  [voir](./TASKS/2026-10-29.md) 
    
                const imageTable = table({
                    id      : 'listTableAdresse',
                    data    : items,
                    columns : [
                        { key: 'id',  label: 'ID'  },
                        { key: 'cp_commune',  label: 'VILLE'  },     
                        { key: 'cp_codepostal', label: 'CP' },
                    ],
                    attrs      : { class: 'cp_table2' },
                    onRowClick : (row) => this._onRowSelect?.(row),
                })   
                
                this.list.appendChild( imageTable )
    
            }
        }
        //--------------------------------------------------------------------------------------------------------------------------

        paginateResults( pager ){
            if (!pager) return

            console.log('EVENT (level = section ;  adresseList:: paginateResults; Pager de données reçues )')        
            console.log(pager)
            const { currentPage, pageCount } = pager
        
            this.paginator.replaceChildren()

            this.paginator.appendChild(
                pagination({ 
                    pager,
                    style : 'compact',
                    maxVisible : 5,
                    //onClick: (page) =>{this._onSearch(this.searchParams, page, this.searchPerPage) }
                    onClick: (page) =>{this.adresseSearch(this.searchParams, page, this.searchPerPage) }
                    //        async adresseSearch( a , p = 1 , pp = 20 ){
                     
                })
            )

        }

        //--------------------------------------------------------------------------------------------------------------------------                
    }
