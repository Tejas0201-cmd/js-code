const promiseOne = new Promise(function(resolve , reject){
    // Do an async task
    // DB calls , cryptography
    setTimeout(function(){
        console.log('Async task is complete');
        resolve()       // this here connects .then to this
    },1000)
})

// resolve has a connection with .then

promiseOne.then(function(){
    console.log("Promise consumed")
})

new Promise(function(resolve , reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve();
    },1000)
}).then(function(){
    console.log("Async 2 consumed")
})

const promiseThree = new Promise(function(resolve , reject){
    setTimeout(function(){
        resolve({username : "Anshika Tripathi" , email : "tejashika@gmail.com"})
    },1000)
})

promiseThree.then(function(user){
    console.log(user);
})

const promiseFour = new Promise(function(resolve , reject){
    setTimeout(function(){
        let error = false
        if(!error){                  // !error =>  error nhi hai
            resolve({username: "Anshika Tripathi" , password: "2008"});
        }
        else{
            reject('ERROR : Something went wrong')
        }
    },1000)
})

// Below is chaining applied then with then   ->   jo upr wale .then se value aa rhi return hoke ayegi vhi naye chain me ayegi          ->    (useful in database connections )

// then()    ->   ye use hota hai promise ke function ke andr jo bhi hai us ko print krane ke liye ,resolve wale part ke liye use hota hai aur print krata hai jo bhi hota hai uske andr

// catch()   ->   ye error agar likha hai promise ke andr to use display krane ke liye use hota hai , aur website ko crash hone se bachata hai ( error aane se bachata hai ) , reject wale part ke liye use hota hai ye

// if resolve used   ->   only use .then()

// if resolve and reject used   ->   use .then()      and         use .catch() tooo

// finally()     ->   ye finally ek statement deke batata hai ki promise execute hua hai ya nhi

// async    ->   ye thodi der wait krta hai kam ke hone ka aur ho jata hai to aage bdhta hai vrna vahi pe error de deta hai
// async wait same as like as then
  
promiseFour.then((user) => {
    console.log(user);
    return user.username
}).then((userName) => {
    console.log(userName);
}).catch(function(error){
    console.log(error);
}).finally(() => console.log("The promise is either resolved or rejected"))


// fetch("https://example.com")
// 1)  .then(box => box.json())       // Step 1: Website replied. Now open the box , not obtained the readable data till now

// 2)  .then(data => console.log(data)); // Step 2: Box is open , we got the data and Now we can use the data!

// In short: One .then() is for getting the reply, and the second .then() is for unpacking it.

// 1. First .then() = Wait for the file to arrive. (You get a locked/packed box).

// 2. Second .then() = Wait for the file to open. (You get the actual readable data inside).

// In one line: First .then() gets the response, second .then() reads it.

// USECASE  =>  when second then is dependent on first then , two then is used 



const promiseFive = new Promise(function(resolve , reject){
    setTimeout(function(){
        let error = true
        if(!error){                  // !error =>  error nhi hai
            resolve({username: "javascript" , password: "2008"});
        }
        else{
            reject('ERROR : JS went wrong')
        }
    },1000)
})

// try -> it is a basic statement type like we can say if or .then

async function consumePromiseFive() {
    try {
        const response = await promiseFive
        console.log(response);
    } catch (error) {
        console.log(error)
    }
}

consumePromiseFive()

// method 1
async function getAllusers(){
    try {
        const response = await fetch('https://api.github.com/users/tejas0201')

        const data = await response.json()  // ye bhi time leta hai json me convert hone ke liye to ise bhi await krana pdega

        console.log(data);
    } catch (error) {
        console.log("ERROR");
    }
}

getAllusers()

// method 2
fetch('https://api.github.com/users/tejas0201')
.then((response) => {
    return response.json()
}).then((data) => {
    console.log(data)
})

// fetch()   ->  ye ek object hai joki ek url leta hai aur usiki info de deta hai

// NOTE   ->    if error comes from so it will be noted in resolve not in reject , as the data has already came (i.e. error 404) so the response is came but in the response error is generated