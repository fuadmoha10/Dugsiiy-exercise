const listItem = document.querySelector("#list");

function addItem() {

    const newElement = document.createElement("li");

    newElement.textContent = "Item 3";

    listItem.append(newElement);
};


function removeItem() {
    
    listItem.removeChild(listItem.lastChild)
    
};