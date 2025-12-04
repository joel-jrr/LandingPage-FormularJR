document.getElementById("btn-clientes").addEventListener("click", function () {
    document.getElementById("clientes-section").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

document.getElementById("btn-serviços").addEventListener("click", function () {
    document.getElementById("serviços-section").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
})

const btnContato = document.getElementById("btn-contato");
const modalContato = document.querySelector("dialog")
const btnFechar = document.querySelector("dialog button")

btnContato.onclick = function() {
    modalContato.showModal();
}

btnFechar.onclick = function() {
    modalContato.close();
}