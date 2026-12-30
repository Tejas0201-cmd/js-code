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

// herPower.random()


// Object hi sb hai array , function sbb -> to hum sidha object me hi prototype access krke ek method dal de rahe yaha joki Main central point Object pe apply hoga aur pure code me sab kuch object hi hai to vo method jo bhi bnega vo sbpr apply ho jayega  (sbpe work krega)

// Top level   ->   Object
// Down level   ->  Arrays , Functions , String

// to yaha pe jo changes top level me honge vo down level ke sbme honge pr jo changes down level me hoga kisi ek me to vo sirf ek me hi hoga kisi aur me nhi



// Inheritance   ->  kaise kisi aur ki properties access kr skte hai

const user = {
    name: "Chai",
    email: "chai@gmail.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: "JS assignment",
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = user

// modern syntax
Object.setPrototypeOf(TeachingSupport , Teacher)

let Username = "AnshikaTripathi        "

// Yaha string ke sath prototype le rahe taaki jo bhi string pe apply krna ho ye method sbpe ho jaye

String.prototype.trueLength = function(){
    console.log(`${this}`)
    console.log(`True length is : ${this.trim().length}`)
}

Username.trueLength()

"TejasTripathi".trueLength() // yaha this -> naam hai, usne call kiya trueLength() ko

"Tejashika".trueLength()  // yaha this -> naam hai, usne call kiya trueLength() ko