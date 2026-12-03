


async function fetchUser ()  {
    
  try {

      const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
        throw new Error(`Failed to Fetch user data ${response.status} !`);
    }


    // hdi ay xogta jirto, 
    // xogta ayan javasctipt object u badaly

    let data = await response.json();
    
    console.log("All Users: ", data);
    
    
    
  } catch (error) {
    console.log(error);
    
  }

    
    
    

}

fetchUser()