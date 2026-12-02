

const fetchDataUser = async () => {

    let reponse = await fetch("https://jsonplaceholder.typicode.com/users");

    let userData = await reponse.json();

    console.log("Fetched Data: ", userData);


};

fetchDataUser();
