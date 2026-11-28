// //sample code consumer code

// let promiseObj = new Promise((resolve, reject) => {
//     console.log("Getting name from DB..");
//     setTimeout(function() {
//         resolve("prem");
//         //reject("Error while getting name from DB");
//     }, 2000);
// });


// // Defining the consumer

// promiseObj
// .then(function(name) {
//     console.log("Name is: " + name);
// })

// .catch(function(err) {
//     console.log("Error: " + err);
// });

function makedosa() {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            console.log("Making Dosa");
            console.log("Dosa is ready");
            resolve("Dosa");
        }, 2000);
    })
}

function makegravy() {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            console.log("Making Gravy");
            console.log("Gravy is ready");
            resolve("Gravy");
        }, 2000);
    })
}

function makeCoffee() {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            console.log("Making Coffee");
            console.log("Coffee is ready");
            //resolve("Coffee");
            reject("Canceled");
        }, 2000);
    })
}

//Async & Await
async function newserveOrder() {
try{
   await makedosa();
   await makegravy();
   await makeCoffee();
    console.log("Order is ready to served");
    
}
catch(err){
    console.log("Order" + err);
}
}

//Promise chaining
function serveOrder() {
makedosa()
.then(function(dosa) {
    console.log("Dosa is ready: " + dosa);
    return makegravy();
})
.then(function(gravy) {
    console.log("Gravy is ready: " + gravy);
    return makeCoffee();
})
.then(function(coffee) {
    console.log("Coffee is ready: " + coffee);
})
.catch(function(err) {
    console.log("Error: " + OrderDeclined);
})

}

//serveOrder();
newserveOrder();