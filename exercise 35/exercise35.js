const image = document.querySelector("#image")

function changeImage() {

    const promptImg = prompt("Enter the image you want!");

    image.setAttribute("src", promptImg);

    const promptBorder = prompt("Enter the border you want!");
    
    image.style.border = promptBorder;
    
    const promptWidth = prompt("Enter the width you want!");
    
    image.style.width = promptWidth;
    
    const promptHeight = prompt("Enter the height you want!");

    image.style.height = promptHeight;

    const promptborderRadius = prompt("Enter the  border-radius you want!");

    image.style.borderRadius = promptborderRadius;
    
}

 


