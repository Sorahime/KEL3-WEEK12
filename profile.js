const fields = ["name", "email", "occupation", "description"];

window.onload = () => {
    fields.forEach(id => {
        document.getElementById(id).value =
            localStorage.getItem(id) || "";
    });

    const photo = localStorage.getItem("photo");
    if (photo) document.getElementById("preview").src = photo;
};

function enableEdit() {
    fields.forEach(id => {
        document.getElementById(id).disabled = false;
    });

    document.getElementById("photo").click();
}

document.getElementById("photo").addEventListener("change", e => {
    const reader = new FileReader();
    reader.onload = () => {
        document.getElementById("preview").src = reader.result;
        localStorage.setItem("photo", reader.result);
    };
    reader.readAsDataURL(e.target.files[0]);
});

function saveProfile() {
    fields.forEach(id => {
        const el = document.getElementById(id);
        localStorage.setItem(id, el.value);
        el.disabled = true;
    });

    alert("Profile updated!");
}
