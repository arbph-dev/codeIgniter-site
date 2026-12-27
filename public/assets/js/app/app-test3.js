// /assets/js/app/app-test3.js
// LastUpdate LU = 2026-12-20 18:30
"use strict"

import { AppBase } from '/assets/js/appbase.js'

import { DomainArticleManager } from '/assets/js/core/domain_article_manager.js'
//DomainArticleManager est connu de app pas du contrat a voir par la suite si beoin 
import { byId, byName , qs , qsa , create , notice } from '/assets/js/core/domhelper.js'
import { typeofObj } from '/assets/js/core/domelements.js'
import { bus } from '/assets/js/core/eventBus.js'

/* AUTHENTIFICATION  */
    // strucutre
/*
import ToolbarAuthPanel from '/assets/js/ui/workbench/auth/ToolbarAuthPanel.js'
import { UserPanel } from '/assets/js/core/comp/panel_user.js'
import { AdminPanel } from '/assets/js/core/comp/panel_admin.js'
    // api
import { initAuthController } from '/assets/js/features/auth/auth.controller.js'
*/
import { authStore } from '/assets/js/features/auth/auth.store.js'
//------------------------------------------------------------

// 2026-11-29
// upload /www/public/assets/js/core/comp/sectionbase_list.js
//import { sectionBase } from '/assets/js/core/comp/sectionbase_list.js'
import { sectionBase } from '/assets/js/core/comp/sectiondev.js'

//import { sectionList } from '/assets/js/core/comp/section_list.js'
import { motList } from '/assets/js/core/comp/section_mot_List.js'
import { MotPropertySet ,  MotComputePropertySet } from '/assets/js/features/mot/props.js'

import { imageList } from '/assets/js/core/comp/section_image_List.js'
import { ImagePropertySet , ImageComputePropertySet } from '/assets/js/features/image/props.js' 

import { adresseList } from '/assets/js/core/comp/section_adresse_List.js'
import { AdressePropertySet , AdresseComputePropertySet } from '/assets/js/features/adresse/props.js'

// LastUpdate LU = 2026-12-22 22:00 
// 2026-12-20 19:00 - ajout de MotPropertySet et MotComputePropertySet
// 2026-12-22 22:00 -  ajout de ImagePropertySet et ImageComputePropertySet


let APP
//let instance
const DEBUG = 4 // 1 - minimum à 5 - maximum
/* 
    if (DEBUG >= 5 ){  }
    if (DEBUG >= 5 ){ console.log('sectionList::METHOD  - TEXT') }
    //console.log("EN COURS")      
*/

class AppIndex extends AppBase{

    constructor(){

        const DPM_1 = new DomainArticleManager( 'Mot' , null ,        
            [ 
                { name : 'Liste' , idx : -1 , obj : 'motList' } ,
                { name : 'Edit' , idx : -1  , obj : 'sectionBase' } , 
                { name : 'View' , idx : -1  , obj : null } , 
                { name : 'Custom' , idx : -1  , obj : null } ,
            ],
            MotPropertySet ,
            MotComputePropertySet
        ) 

        const DPM_2 = new DomainArticleManager( 'Image' , null ,        
            [ 
                { name : 'Liste'    , idx : -1  , obj : 'imageList' } , 
                { name : 'Edit'     , idx : -1  , obj : null } ,
                { name : 'View'     , idx : -1  , obj : null } ,
                { name : 'Custom'   , idx : -1  , obj : null } ,
            ],
            ImagePropertySet , 
            ImageComputePropertySet
        )
        const DPM_Adresse = new DomainArticleManager( 'Adresse' , null ,        
            [ 
                { name : 'Liste'    , idx : -1  , obj : 'adresseList' } , 
                { name : 'Edit'     , idx : -1  , obj : null } ,
                { name : 'View'     , idx : -1  , obj : null } ,
                { name : 'Custom'   , idx : -1  , obj : null } ,
            ],
            AdressePropertySet,
            AdresseComputePropertySet

        )
                

        let appDpms_array = [ DPM_1 , DPM_2 , DPM_Adresse ]
        
        const appClassMap = { 
            sectionBase : sectionBase ,
            motList : motList ,
            imageList : imageList ,
            adresseList : adresseList
        } 
        
        super(appDpms_array , appClassMap )

        if (DEBUG >= 5 ){ 
            this.debugPanels()      //contrat AppBase
            this.debugDAM()         //contrat AppBase
            this.debugStructure()   //contrat AppBase
        }

    }

//--------------------------------------------------------------------------------------------------------------------------------------------
// contrat AppBase doit etre implémentée par les classes filles
    boot(){
        this.statusWrite("AppIndex - alive")
    }

//--------------------------------------------------------------------------------------------------------------------------------------------
// Le comportement spécifique est délégué à l'application
// surcharge optionelle
    onArticleShown(artIdx) { 
        
        if (DEBUG >= 5 ){ console.info("AppIndex :: onArticleShown() = artIdx " + artIdx) }        

        const DAM = this.arrayDpm[artIdx-1]
        if (DEBUG >= 5 ){ console.info("AppIndex :: onArticleShown() = DAM " + DAM.domain) }
        
        if (DEBUG >= 4 ){ console.info("DAM dpmSections[secIdx = "+ DAM.secIdx + "].obj = " + DAM.dpmSections[DAM.secIdx].obj ) }
        
    }

    onSectionShown(artIdx , secIdx) {
        // Aucun composant spécifique dans le contrat commun.
        if (DEBUG >= 4 ){ console.info("AppIndex :: onSectionShown() contrat AppBase = artIdx " + artIdx  + "secIdx " + secIdx)  }
        
    }

    onMenuSelected( itemSelected ){
        if (DEBUG >= 4 ){ console.info("AppIndex :: onMenuSelected() = itemSelected " + itemSelected)  }
        
    }
    
//redefinit la methode du contrat ??
    onDAM_SectionsSignal(payload){

        console.info(payload )
        /*
        {
            "msg": "adresseList tablerowSelect Liste",
            "domain": "Adresse",
            "sname": "Liste",
            "elid": "art-Adresse-Liste"
        }
        
        dpmSections
        .name
        */
       
        //const foundDAM =  this.arrayDpm.find( (element) => element.domain === payload.domain )
        //console.info(foundDAM )
        
        const indexDAM =  this.arrayDpm.findIndex( (element) => element.domain === payload.domain )
        //console.info(indexDAM )

        const indexSectionDAM = this.arrayDpm[indexDAM].dpmSections.findIndex( (element) => element.name === "Edit" )
        console.info(indexSectionDAM )

        this.switchSection(1)


    }    

}

//-----------------------------------------------------------------------------
//
document.addEventListener("DOMContentLoaded", () => { APP = new AppIndex() }) 
//-----------------------------------------------------------------------------
//
window.onload = (event) => { APP.boot() } // onload

/*
 * Gestionnaire Event du document :: readystatechange
 * peut déclencher des traitements

document.addEventListener("readystatechange", (event) => {
    switch (document.readyState) {   
        case "interactive"  :   { cl( 'Event :: readystatechange' , "document.readyState = "+ document.readyState ) ; break }
        case "complete"     :   { cl( 'Event :: readystatechange' , "document.readyState = "+ document.readyState ) ; break }  
        default             :   break;
        }        
    }    
)
*/
