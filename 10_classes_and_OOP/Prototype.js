let mine = ["Anshika" , "Tejas"]

let herPower = {
    Anshika: "Angry",
    Tejas: "Listening",

    getHerPower: function(){
        console.log(`Her Power is ${this.Anshika}`)
    }
}

Object.prototype.her = function(){
    console.log(`She is always more than anthing for me`);
}

herPower.her()
mine.her()

Array.prototype.random = function(){
    console.log(`She is too pretty`)
}

mine.random()
herPower.random()


// Object hi sb hai array , function sbb -> to hum sidha object me hi prototype access krke ek method dal de rahe yaha joki Main central point Object pe apply hoga aur pure code me sab kuch object hi hai to vo method jo bhi bnega vo sbpr apply ho jayega  (sbpe work krega)