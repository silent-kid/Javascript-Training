document.getElementById("para").innerText="JavaScript With HTML";

let tests = ['test','test','test','test'];


tests.forEach((value, index) => {
    // value = value+1;
    document.getElementById(`list${index+1}`).innerText = `${value+(index+1)}`;
});





