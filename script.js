let btn = document.querySelector("#btn");
let fileinp = document.querySelector("#fileinp");

btn.addEventListener("click", function () {
    fileinp.click();
});

fileinp.addEventListener("change", function (dets) {
    let file = dets.target.files[0];

    if (file) {
        
        btn.textContent = file.name;
    }
});