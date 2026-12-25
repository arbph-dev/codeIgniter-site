// assets/js/core/domelements.js
/*	
    Lecture des articles et sections, pagination, navigation et menus


*/
"use strict"

import { byId, byName , qs , qsa , create } from '/assets/js/core/domhelper.js'


/**
 * definit le type d'un objet js
 * @param {*} Obj 
 * @returns String 
 */
export function typeofObj( Obj ){

    if (Obj != null && Obj != undefined){
      
      if ( Obj instanceof HTMLButtonElement   ) { return "HTMLButtonElement  " }
      if ( Obj instanceof HTMLCollection ) { return "HTMLCollection" }
      if ( Obj instanceof HTMLDivElement ) { return "HTMLDivElement" }
      if ( Obj instanceof HTMLElement ) { return "HTMLElement" }
      if ( Obj instanceof Array ) { return "Array" }
  
      return typeof Obj
    }
    return "null"
    
}


// ============================================================
// Badges du profil
// import { badgeGroups , badgePerms } from '/assets/js/core/domelements.js'
export function badgeGroups(groups) {
    if (!groups?.length) {
        return '<span class="adm-badge adm-badge--none">—</span>'
    }

    return groups.map(g =>
        `<span class="adm-badge adm-badge--${g}">${g}</span>`
    ).join(' ')
}

export function badgePerms(permissions) {
    if (!permissions?.length) {
        return '<span class="adm-badge adm-badge--none">—</span>'
    }

    return permissions.map(p =>
        `<span class="adm-badge">${p}</span>`
    ).join(' ')
}













/**
 *  =========================================================== fields  ======================================================
 * - fieldButton
 * - fieldPhone
 * - fieldText
 * - fieldSelect
 
a faire evoluer en classe  ?  test avec button ??

evoluer en classe
- constructor type, name,  aparmetree voir form properties et propertyset
 * 
 *
 *  */

const fields_button_label = 'Bouton'
const fields_button_name = 'button1'
const fields_button_class = 'primary-button'
const fields_button_icon = 'fa fa-fw fa-file-text-o'
const fields_button_fnClick =( event ) => { console.log(event) }


export function fieldButton ( l = fields_button_label , n = fields_button_name , c = fields_button_class , i =fields_button_icon , cbclick = fields_button_fnClick )
    
{
        const inputButton = create('button', { type: 'button', name: n , text: l ,  class : c } )
        inputButton.addEventListener('click', cbclick)
        inputButton.appendChild(
        create('i',    { class: i }),
        create('span', { text: l }),
        )
        return inputButton
}


/* ------------------------------------------- fieldPhone -------------------------------------------*/
const fields_phone_label = "Numéro de téléphone"
const fields_phone_name = "fieldPhone"
const fields_phone_placeholder = "Saisir un numéro de téléphone"
const fields_phone_pattern = "[0-9]{10}"
const fields_phone_size = 10

export function fieldPhone( l = fields_phone_label , n = fields_phone_name , ph =  fields_phone_placeholder , p = fields_phone_pattern , s = fields_phone_size){
    let label  = create('label')
    label.innerText = l

    const inputPhone = create( 'input', { type: 'tel', name: n , placeholder: ph , pattern : p , size : s } )

    label.appendChild(inputPhone)
    return label
}

/* ------------------------------------------- fieldText ------------------------------------------- */
const fields_text_label = "Texte"
const fields_text_name = "fieldText"
const fields_text_placeholder = "Saisir un texte"
//const fields_text_pattern = "[0-9]{10}"
const fields_text_size = 20

export function fieldText( 
    n = fields_text_name ,
    l = fields_text_label ,
    ph =  fields_text_placeholder ,
    s = fields_text_size
    ){

        let label  = create('label')
        label.innerText = l

        const inputText = create( 'input', { type: 'text', name: n , placeholder: ph , size : s } )

        label.appendChild(inputText)

        return label
}


//-----------------------------------------------------------------------------------------------------------

/* ------------------------------------------- fieldSelect -------------------------------------------
contrat : listes avec 2 propriétés value , label
- option.value = options_groups.value         /     option.text = options_groups.label
- option.value = options_permissions.value    /     option.text = options_permissions.label

https://developer.mozilla.org/en-US/docs/Web/API/HTMLSelectElement/selectedIndex
setting it to -1 deselects any currently selected options.

voir pour gestion multiple value est un tableau voir
    https://developer.mozilla.org/en-US/docs/Web/API/HTMLSelectElement/selectedOptions







    
    */

const fields_select_label = "Select"
const fields_select_name = "fieldSelect"
const fields_select_placeholder = "Choisir une option"
//const fields_text_pattern = "[0-9]{10}"
const fields_select_size = 20
const fields_select_multiple = true

const ORG_TYPES = [
    {value:'1',label:'Entreprise'},
    {value:'2',label:'Association'},
    {value:'3',label:'Coopérative'},
    {value:'4',label:'Établissement public'},
    {value:'5',label:'Établissement scolaire'},
    {value:'6',label:'Collectivité'},
]

// o : options par defaut ORG_TYPES
// v : valeur si edit update


export function fieldSelect( 
    n = fields_select_name ,
    l = fields_select_label ,
    ph =  fields_select_placeholder ,
    s = fields_select_size,
    m = fields_select_multiple,
    o = ORG_TYPES,
    v = null

    ){
        let label  = create('label')
        label.innerText = l

        const inputSelect = create( 'select', { name: n , placeholder: ph , size : s, multiple : m } )
        
        o.forEach(({value,label})=>{
            const opt=create('option',{value,text:label})
            //if(String(value)===String(v)) opt.setAttribute('selected','')
            inputSelect.appendChild(opt)
        })
        
        label.appendChild(inputSelect)

        return label
}