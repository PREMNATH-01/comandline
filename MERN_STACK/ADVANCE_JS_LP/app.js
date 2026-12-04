let bucketList = JSON.parse(localStorage.getItem("bucketList")) || [];
let filterCategory = "All";
let editIndex = -1;

function addItem() {
    const description = document.getElementById("description").value;
    const category = document.getElementById("category").value;
    const targetDate = document.getElementById("target-date").value;


if (description && category && targetDate) {

    if (editIndex === -1) {
        

    // Add a new item
    bucketList.push({ description, category, targetDate, completed: false });
    
} else{
    //Update existing item
    bucketList[editIndex].description = description;
    bucketList[editIndex].category = category;
    bucketList[editIndex].targetDate = targetDate;

    editIndex = -1;
}

localStorage.setItem("bucketList", JSON.stringify(bucketList));
    clearInputFields();
    updateUI();

}

}

function clearInputFields() {
    document.getElementById("description").value = "";
    document.getElementById("category").value = "";
    document.getElementById("target-date").value = "";

    document.getElementById("add-button").innerText = "Add Item";
}


function updateUI(){
    const bucketListContainer = document.getElementById("bucket-list");
    bucketListContainer.innerHTML = "";
    let completedCount = bucketList.filter(function(item) {
        return item.completed;
    }).length;

    const filteredList = filterCategory === "All" ? bucketList : bucketList.filter(function(item) {
        return item.category === filterCategory;
        
    });

    filteredList.forEach(function(item) {
        const index = bucketList.indexOf(item);
        const itemElement = document.createElement("li");
        itemElement.classList = "p-4 border border-gray-200 rounded-lg flex justify-between items-center mb-2";

        itemElement.innerHTML =
        "<div> <p class = 'font-semibold'>" +
        item.description +
        "</p>" +
        "<p class = 'text-gray-500'>" +
        item.category +
        "- Target: " +
        item.targetDate +
        "</p></div><div class='flex items-center gap-2'>" +
        "<button onclick='editItem(" + index + ")' class=' px-2 py-1 bg-yellow-500 text-white rounded' "+">Edit</button>" + 
        "<button onclick='toggleCompletion(" + index + ")' class=' w-24 px-2 py-1 rounded "+ (item.completed ? "bg-green-500 text-white" : "bg-red-500 text-white") + "'>"+ (item.completed ? "Achieved" : "Pending" ) +"</button>" +
        "<button onclick='deleteItem(" + index + ")' class=' px-2 py-1 bg-red-500 text-white rounded' "+">Delete</button></div>";

        


        bucketListContainer.appendChild(itemElement);
    });

    //Update Progress Bar

    const progressPercentage = (completedCount / bucketList.length) * 100 || 0;
    document.getElementById("progress-bar").style.width = progressPercentage + "%";
    document.getElementById("Completed-count").innerText = completedCount;
    document.getElementById("total-count").innerText = bucketList.length;
}

function toggleCompletion(index) {
    bucketList[index].completed = !bucketList[index].completed;
    localStorage.setItem("bucketList", JSON.stringify(bucketList));
    updateUI();
}

function deleteItem(index) {
    bucketList.splice(index, 1);

    if(editIndex === index){
        editIndex = -1;
        clearInputFields();
    } else if(editIndex > index){
        editIndex--;
    }
    localStorage.setItem("bucketList", JSON.stringify(bucketList));
    updateUI();
}

function filterItems(category) {
    
        filterCategory = category;
        updateUI();
}

function editItem(index) {

    const item = bucketList[index];
    document.getElementById("description").value = item.description;

    document.getElementById("category").value = item.category;

    document.getElementById("target-date").value = item.targetDate;

    editIndex = index;

    document.getElementById("add-button").innerText = "Update Item";

}


updateUI();

