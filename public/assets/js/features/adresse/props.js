// assets/js/features/adresse/props.js
// ─────────────────────────────────────────────────────────────────────────────
// Iteration002 — codepostal_id et voietype_id passent en type 'relation'.
//
// Champs read-only (absent du formulaire, affichés dans detail()) :
//   id           — PK
//   latitude     — geocodage serveur
//   longitude    — geocodage serveur
//   precision    — GeocodePrecision enum (numero/voie/commune/approx)
//   voietype_nom — JOIN type_voies
//   cp_codepostal— JOIN codes_postaux
//   cp_commune   — JOIN codes_postaux
//
// Champs relation :
//   codepostal_id → dialog_cp (fetchCpLike) — required
//   voietype_id   → dialog_tv (fetchTvLike) — permit_empty
// ─────────────────────────────────────────────────────────────────────────────

const VOIERPT_CHOICES = [
    { value: '',  label: '—'         },
    { value: 'B', label: 'Bis'        },
    { value: 'T', label: 'Ter'        },
    { value: 'Q', label: 'Quater'     },
    { value: 'C', label: 'Quinquies'  },
]

const VOIECHARNIERE_CHOICES = [
    { value: '',  label: '— aucune —' },
    { value: '0', label: 'de'          },
    { value: '1', label: "d'"          },
    { value: '2', label: 'du'          },
    { value: '3', label: 'de la'       },
    { value: '4', label: 'des'         },
    { value: '5', label: "de l'"       },
    { value: '6', label: 'de las'      },
    { value: '7', label: 'de los'      },
]



/*
{ key: 'id',  label: 'ID'  },
{ key: 'cp_commune',  label: 'VILLE'  },     
{ key: 'cp_codepostal', label: 'CP' },

acheminement: "Quimper"
ban_id: null
codepostal_id: "11773"
complement: null
cp_codepostal: "29000"
cp_commune: "QUIMPER"
created_at: "2026-06-12 02:54:19"
id: "2"
infodistribution: null
latitude: "47.9828830"
ligne4: "15 Rue de la Paix"
longitude: "-4.1013360"
precision: "voie"
updated_at: "2026-06-12 02:54:19"
voiecharniere: "3"
voienom: "Paix"
voienumero: "15"
voierpt: null
voietype_id: "50"
voietype_nom: "Rue"

*/

export const AdressePropertySet = [
    { name : 'id', description : 'PK', type : 'pk', default : -1, options : {}, validate : null },
//ligne4: "15 Rue de la Paix"
    { name : 'ligne4', description : 'adresse', type : 'string', default : -1, options : {}, validate : null },
    { name : 'cp_codepostal', description : 'CP', type : 'string', default : '', options : {}, validate : null },
    { name : 'cp_commune', description : 'VILLE', type : 'string', default : '', options : {}, validate : null },
    { name : 'longitude', description : 'lon', type : 'real', default : 0.0 , options : {}, validate : null },
    { name : 'latitude', description : 'lat', type : 'real', default : 0.0 , options : {}, validate : null },    
/*
    // ── Nom de voie (required) ────────────────────────────────────────────────
    //validate : (v) => v.trim().length >= 1 || 'Nom de voie obligatoire.',
    { name : 'voienom', description : 'Nom de voie', type : 'text', default : '', options : { placeholder : 'Lilas, Republique, Bretagne...', required    : '', maxlength   : '60', } , validate : null },
    // ── Numero + indice ───────────────────────────────────────────────────────
    { name : 'voienumero', description : 'Numero', type : 'text', default : '', options : { placeholder : '12', maxlength   : '10', }, validate : null},

    { name : 'voierpt', description : 'Indice', type : 'select', default : '', options : { choices : VOIERPT_CHOICES , }, },

    // ── Type de voie — relation dialog_tv ────────────────────────────────────
    // permit_empty — optionnel
    // fetchTvLike retourne { id, nom }
    // displayFn reconstruit depuis voietype_nom (JOIN) en mode fill()
    { name : 'voietype_id', description : 'Type de voie', type : 'text', default : '' , options : {} , validate : null },
    // ── Charniere int 0-7 (permit_empty) ─────────────────────────────────────
    { name : 'voiecharniere', description : 'Charnière', type : 'select', default : '', options : { choices : VOIECHARNIERE_CHOICES, } , validate : null },
    // ── Complement + infodistribution ─────────────────────────────────────────
    { name : 'complement', description : 'Complement', type : 'text', default : '', options : { placeholder : 'Batiment A, app. 3, ZI...', maxlength   : '255',} , validate : null },
    { name : 'infodistribution', description : 'Info distribution', type : 'text', default : '', options : { placeholder : 'Lieudit, BP, CS...', maxlength   : '255', } , validate : null },
    // ── Code postal — relation dialog_cp ─────────────────────────────────────
    // required — is_not_unique[codes_postaux.id]
    // fetchCpLike retourne { id, codepostal, commune }
    // displayFn reconstruit depuis cp_codepostal + cp_commune (JOIN) en mode fill()
    // validate : (v) => (parseInt(v, 10) > 0) || 'Code postal invalide.',    
    { name : 'codepostal_id', description : 'Code postal', type : 'relation', default : '', options : {}, validate : null },
    // ── Acheminement ──────────────────────────────────────────────────────────
    { name : 'acheminement', description : 'Acheminement', type        : 'text', default     : '', options     : {placeholder : 'PONT L ABBE',maxlength   : '38',}, validate : null},
    */
]

export const AdresseComputePropertySet = []