// assets/js/features/image/props.js

/*

*/

//   ImagePropertySet
// ─────────────────────────────────────────────────────────────────────────────
const STATUS_CHOICES = [
    { value: 'pending',   label: 'En attente'  },
    { value: 'validated', label: 'Validée'     },
    { value: 'rejected',  label: 'Rejetée'     },
]

// ── CREATE ────────────────────────────────────────────────────────────────────
// prevoir type elementaire
// - [ ] ajouter table pour champ a afficher ?? display short, normal, complete

// -  date

//  - pk clef primaire
//  - fk clef etrangere

//  - path (relative a root serveur : http://zealot.fr )
//  - url (absolue http:/unsite/unepage)

//  - real < number 
//  - uint < number 

//  - string

// - select voir gestion STATUS_CHOICES

export const ImagePropertySet = [
    // id: "113"
    { name : 'id', description : 'Primary key', type : 'pk', default : -1, options : {}, validate : null }, 
    //path: "/assets/img/technologies/elec/production/caudan/dispatch_vuecpt_h.jpg"
    { name : 'path', description : 'chemin', type : 'path', default : '', options : {}, validate : null }, 
    //filename: "dispatch_vuecpt_h.jpg"
    { name : 'filename', description : 'Fichier', type : 'string', default : '', options : {}, validate : null },
    //extension: "jpg"
    { name : 'extension', description : 'Type', type : 'string', default : '' , options : {}, validate : null },
    // alt: ""
    { name : 'alt', description : 'Légende', type : 'string', default : '' , options : {}, validate : null },
    //created_at: "2026-05-24 22:58:44"
    { name : 'created_at', description : 'Création', type : 'date', default : '' , options : {}, validate : null },
    // height: "600"
    { name : 'height', description : 'Hauteur', type : 'uint', default : 0 , options : {}, validate : null },
    // ratio: "1.330"
    { name : 'ratio', description : 'Ratio W/H', type : 'real', default : 0.0 , options : {}, validate : null },
    //size_ko: "106.35"
    { name : 'size_ko', description : 'Taille', type : 'real', default : 0.0 , options : {}, validate : null },
    // status: "pending"
    { name : 'status', description : 'Statut', type : 'select', default : '' , options : {}, validate : null },
    //updated_at: "2026-05-24 22:58:44"
    { name : 'updated_at', description : 'Modification', type : 'date', default : '' , options : {}, validate : null },
    // user_id: "1"
    { name : 'user_id', description : 'Utilisateur', type : 'fk', default : -1 , options : {}, validate : null },
    // width: "800"
    { name : 'width', description : 'Largeur', type : 'uint', default : 0 , options : {}, validate : null },
]

export const ImageComputePropertySet = []
