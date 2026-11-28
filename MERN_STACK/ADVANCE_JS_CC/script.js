//sample code consumer code

let promiseObj = new Promise((resolve, reject) => {
    console.log("Getting name from DB..");
    setTimeout(function() {
        resolve("prem");
        //reject("Error while getting name from DB");
    }, 2000);
});


// Defining the consumer

promiseObj
.then(function(name) {
    console.log("Name is: " + name);
})

.catch(function(err) {
    console.log("Error: " + err);
});