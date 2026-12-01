
// synchronous
 console.log("before starting fetch..");

function fetchUserDatasync() {
    
    alert("are you ready to fetch user data as Synchronous");
    return {name : "Fuad", city : "Baidoa"};
};

console.log("let me loook result.");


let userData = fetchUserDatasync()

 console.log("result", userData);

 console.log("Finished the fetching!");




// Asynchronous;
console.log("-------");




function fetchUserDataAsync(callback) {
    
     setTimeout(()=>{
       let user = {name : "Omar-todd", city : "Unkown", age : 24};
       callback(user)
     },3000)

};

function fetchData(data) {
    console.log("data user: ", data);
    
    return data;
}

fetchUserDataAsync(fetchData);

 





 

 





