// /assets/js/core/comp/sectiondev.js
// LastUpdate LU = 2026-12-05 13:00
import { fieldButton , fieldText, typeofObj } from '/assets/js/core/domelements.js'
import { byId, create  , table, qs, clear} from '/assets/js/core/domhelper.js'

const DEBUG = 5 // 1 - minimum à 5 - maximum
/* 
    if (DEBUG >= 5 ){  }
    if (DEBUG >= 5 ){ console.log('sectionList::METHOD  - TEXT') }
    //console.log("EN COURS")      
*/

export class sectionBase{
//-----------------------------------------------------
    //( dpmsection.name , authStore , dpm.domain , "list" ) 
    constructor( 
        sectionName = 'sectionBase' ,
        auth = null , 
        ArticleDomain = null ,
        SectionArticleDomain = null, 
        PS = [] ,
        CPS = [] 
    )
    {
        this.name = sectionName 
        this.authentificator = auth
        this.ad = ArticleDomain
        this.sad = SectionArticleDomain
        this.st = "List" //sectionType 

        this.ps = PS
        this.cps = CPS

        //stocke le pointeur fourni par AppBaseRender::DamSection
        //( payload ) => { this.onDAM_SectionsSignal(payload) } // callback button de article / header

        this.cbSectionsSignal = null

        this.elId = this._getId()
    }

//----------------------------- AUTHENTIFICATION 
// utilise this.authentificator)
    _userCan(){
        
        if (DEBUG >= 5 ){ console.log(this.authentificator) }
        

        if  ( !this.authentificator.user || this.authentificator.loggedIn === false ) {
            if (DEBUG >= 5 ){ console.log("auth => none") }
        } 
        else{
            if  ( this.authentificator.user && this.authentificator.loggedIn === true ){
                if (DEBUG >= 5 ){ console.log(this.authentificator.user ) }
                
            }

        }

    }

//-----------------------------------------------------
    //this.ad -> article domain ,  this.name -> section name           
    _getId(){ return `art-${this.ad}-${this.name}` }


//-----------------------------------------------------
    render(){
        const SectionContainer = qs('#'+this.elId )
        if (DEBUG >= 5 ){ console.log(SectionContainer) }
    }


//-----------------------------------------------------
// stocker callback signal et employer dans handler necessite de passer bt1_Handler en arrow fonction
// separer logic (_bt1Logic) et handler (bt1_Handler )au niveau de la classe

    _bt1Logic(e) {
        // logique commune, méthode normale sur le prototype
        if (DEBUG >= 4 ){ console.log('sectionBase :: _bt1Logic() - logic') }
        if (DEBUG >= 5 ){ console.log(e) }
    
        const payThru = { msg : 'SectionBase bt1_Handler ' + this.name , domain : this.ad , sname : this.name , elid : this.elId }        
        this.cbSectionsSignal(payThru)
    }

    bt1_Handler = (e) => { 
        this._bt1Logic(e) , 
        console.log('sectionBase :: bt1_Handler() - button Event Listener : click')
    }

    //-----------------------------------------------------
    renderCallback( PtrCb = null ){
        
        //console.log("EN COURS") 
        this.cbSectionsSignal = PtrCb   // stockage du callback 
        // a terme on passera plusieurs callback au constructeur ?

        const SectionContainer = qs('#'+this.elId )
        if (DEBUG >= 5 ){ console.log(SectionContainer) }

        // a faire on clear le container section
        if (DEBUG >= 4 ){ console.log( "renderCallback by contract" ) }
        SectionContainer.innerText = "renderCallback by contract"

        // const test_buttonA = fieldButton( 'Bouton A' , 'btA' , 'primary-button' , 'fa fa-fw fa-file-text-o' , null ) 
        // OK
        
        //OK
        const test_buttonA = fieldButton( 'Bouton A' , 'btA' , 'primary-button' , 'fa fa-fw fa-file-text-o' , this.bt1_Handler )
        SectionContainer.appendChild(test_buttonA) 

        // callback directe dans le renderCallback
        if (PtrCb != null){
            const payThru = { msg : 'SectionBase renderCallback ' + this.name , domain  : this.ad , sname   : this.name , elid  : this.elId  }
            PtrCb( payThru )//on construit un payload et on le passe au pointeur de callback
        }        



    }

}
