// getOwnPropertyDescriptor  ->  ye object ki hidden properties deta hai

const descripter = Object.getOwnPropertyDescriptor(Math , "PI")

console.log(descripter);

// console.log(Math.PI);
// Math.PI = 5                     // value will not overwrite
// console.log(Math.PI);

const chai = {
    name: 'ginger chai',
    price: 250,
    isAvailable: true,

    orderChai: function(){
        console.log("chai nhi bani");
    }
}

console.log(Object.getOwnPropertyDescriptor(chai , "name"));

Object.defineProperty(chai , "name" , {
    writable: false,
    enumerable: false

// if enumeration -> false - to ispe koi bhi property nhi lagegi , if true hai to lagegi

})

console.log(Object.getOwnPropertyDescriptor(chai , "name"));

// defineProperty  ->  ye property ko define krta hai aur use true ya false krne me help krta hai ki property change ho skti hai ya nhi



// Here dont take directly chai as it is a object which will be not be iteratable , so take entries by Object.entries(object_name)


for (let [key , value] of Object.entries(chai)) {
    if(typeof value !== 'function'){
        console.log(`${key} : ${value}`);
    }
}