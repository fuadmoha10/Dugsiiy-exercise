
function getDataAsync() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = true;

            if (success) {
                resolve({
                    teacher: "Omar-tood",
                    city: "Mogadisho",
                    phone: "87786"
                });
            } else {
                reject("Fetch to user data failed!");
            }
        }, 2000);
    });
}

async function getUserData() {
    try {
        let data = await getDataAsync();
        console.log("User data ", data);
    } catch (err) {
        console.log(err);
    }
}

getUserData();



