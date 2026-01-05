function openLogin() {
    closeAll();
    document.getElementById("login").classList.add("active");
}

function openRegister() {
    closeAll();
    document.getElementById("register").classList.add("active");
}

function closeAll() {
    document.querySelectorAll(".modal").forEach(modal => {
        modal.classList.remove("active");
    });
}

document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    document.querySelectorAll(".box").forEach(box => {
        box.style.transform = `translate(${x}px, ${y}px) scale(1)`;
    });
});
