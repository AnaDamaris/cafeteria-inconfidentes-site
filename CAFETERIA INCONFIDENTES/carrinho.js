// Adiciona um produto ao carrinho
function adicionarCarrinho(nome, preco) {

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    carrinho.push({
        nome: nome,
        preco: preco
    });

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert(nome + " foi adicionado ao carrinho!");
}

// Mostra os produtos do carrinho
function mostrarCarrinho() {

    let lista = document.getElementById("listaCarrinho");
    let total = document.getElementById("total");

    if (!lista || !total) return;

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    lista.innerHTML = "";

    let soma = 0;

    carrinho.forEach((produto, indice) => {

        soma += produto.preco;

        lista.innerHTML += `
            <li>
                ${produto.nome} - R$ ${produto.preco.toFixed(2)}
                <button onclick="removerItem(${indice})">Remover</button>
            </li>
        `;
    });

    total.innerHTML = "Total: R$ " + soma.toFixed(2);
}

// Remove um produto
function removerItem(indice){

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    carrinho.splice(indice,1);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    mostrarCarrinho();
}

// Finaliza o pedido
function finalizarPedido(){

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    if(carrinho.length === 0){
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Pedido realizado com sucesso!");

    localStorage.removeItem("carrinho");

    mostrarCarrinho();
}

mostrarCarrinho();