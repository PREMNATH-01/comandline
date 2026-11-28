// fetch("https://reqres.in/api/users",
//     {
//         method: "GET",
//         headers: {
//             "Content-Type": "application/json"
//                  }
//     }
// ).then(function(response) {
//     console.log(response)
//     return response.json();
    
// }).then(function(data) {
//     console.log(data);
// });

//async function

    async function createUser() {
        try{
            const response = await fetch("https://reqres.in/api/users", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                },
            });
            const data = await response.json();
            console.log("New User Created:", data.data);
        }catch(err){
            console.log("Error: " + err);
        }
    }

    createUser();