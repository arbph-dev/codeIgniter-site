
# Classe

```mermaid
classDiagram
    class sectionView {
        +String name
		+Ptr~Object~ auth 
        +String ad 
        +String sad 
        +String st        
        +Array~Object~ ps 
        +Array~Object~ cps 
        +Ptr~Function~ cbSectionsSignal
        +String elId
        +constructor()
        +_userCan()
        +_getId()
        +render()
        +renderCallback(PtrCb)
    }
```


Requis
- [sectionBase](/public/assets/js/core/comp/sectiondev.js) - /assets/js/core/comp/sectiondev.js
- [/assets/js/core/domhelper.js](/public/assets/js/core/domhelper.js)
    - [notice](https://github.com/arbph-dev/codeIgniter-site/blob/master/public/assets/js/core/domhelper.js#L666)

## Propriétés

## Méthodes

### `_render()`
    
sectionBase::renderCallback appelera _render()

on redefinit _render() du contrat sectionBase pour l' adapter au besoin : multi zone ,carte etc

-  a noter que this.cbSectionsSignal est disponible

```js
_render(){
    const SectionContainer = qs('#'+this.elId )

    this.Layout = {
        css   : 'view_layout',
        zones : [
            { name: 'left',   css: 'view_layout2c_c0'   },
            { name: 'center', css: 'view_layout2c_c1'  }
        ],
    }

    const container = create('div', { class: this.Layout.css })

    this.Layout.zones.forEach(zone =>
    {
        zone.el = create('div', { class: zone.css })
        zone.el.innerText = zone.name
        // notice - '/assets/js/core/domhelper.js'
        zone.el.appendChild( notice('loading' , 'View is ready') )
        container.appendChild(zone.el)
    })
    
    SectionContainer.appendChild( container )
}
```
