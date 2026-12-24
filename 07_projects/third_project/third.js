const clock = document.getElementById("clock")

setInterval(function(){
    let date = new Date()
    // console.log(date.toLocaleTimeString);   
    
    // we have to update the node so use innerHTML

    clock.innerHTML = date.toLocaleTimeString();
},1000)