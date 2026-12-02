
function showMessage(message, callback) {
    console.log(message);
    callback();
}

function completed() {
    console.log("Task completed!");
}


function searchPromise() {
    return new Promise((resolve, reject) => {
        let success = true;

        setTimeout(() => {
            if (success) {
                resolve("Flight search request successful!");
            } else {
                reject("Something went wrong!");
            }
        }, 1000);
    });
}


async function searchFlight() {

    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();
    const date = document.getElementById("date").value;
    const result = document.getElementById("result");


    if (!from || !to || !date) {
        result.textContent = "Please fill all details.";
        return;
    }

    if (from.toLowerCase() === to.toLowerCase()) {
        result.textContent = "From and To cities must be different.";
        return;
    }

    result.textContent = "Searching...";

    try {
        const response = await searchPromise();

        result.textContent =
            response + " Your search: " + from + " to " + to +
            " on " + date;

    } catch (error) {
        result.textContent = error;
    }
}



showMessage("Welcome to TravelGo!", completed);
