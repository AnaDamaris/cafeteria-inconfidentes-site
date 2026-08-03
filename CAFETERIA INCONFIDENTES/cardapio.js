const produtos = [

    {
    nome:"Espresso com leite",
    preco:10,
    imagem:"imagem/expressocomleite.jpg"
    },
    
    {
    nome:"Pão de Queijo Mineiro",
    preco:3,
    imagem:"imagem/paodequeijo.jpg"
    },
    
    {
    nome:"Café Tradicional",
    preco:8,
    imagem:"imagem/cafetradicional.jpg"
    },
    
    {
    nome:"Sanduiche Natural",
    preco:12,
    imagem:"imagem/sanduichenatural.jpg"
    },
    
    {
    nome:"Suco Natural (laranja, kiwi, frutas vermelhas)",
    preco:8,
    imagem:"imagem/suconatural.jpg"
    },
    
    {
    nome:"Bolos (cenoura ou brigadeiro)  fatia grande:",
    preco:7,
    imagem:"imagem/bolos.jpg"
    }
    
    ];
    
    const div = document.getElementById("produtos");
    
    produtos.forEach(produto=>{
    
    div.innerHTML += `
    
    <div class="card">
    
    <img src="${produto.imagem}">
    
    <h3>${produto.nome}</h3>
    
    <p>R$ ${produto.preco.toFixed(2)}</p>
    
    <button onclick="adicionarCarrinho('${produto.nome}',${produto.preco})">
    
    Adicionar
    
    </button>
    
    </div>
    
    `;
    
    });