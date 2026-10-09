
function searchFlight() {
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let date = document.getElementById("date").value;

    if (from == "" || to == "" || date == "") {
        document.getElementById("result").innerHTML =
            "Please fill all details.";
    }
    else if (from.toLowerCase() == to.toLowerCase()) {
        document.getElementById("result").innerHTML =
            "From and To cities must be different.";
    }
    else {
        document.getElementById("result").innerHTML =
            "Your search: " + from + " to " + to +
            " on " + date;
    }
}