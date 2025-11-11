// ----------- LISTA DE PRODUTOS -----------
const menuItems = [
    { id: 1, nome: "X-Burger", preco: 12.00 },
    { id: 2, nome: "X-Salada", preco: 14.00 },
    { id: 3, nome: "X-Bacon", preco: 16.00 },
    { id: 4, nome: "Batata Frita", preco: 8.00 },
    { id: 5, nome: "Refrigerante", preco: 6.00 }
];

let cart = [];
let total = 0;

// ----------- EXIBIR CARDÁPIO -----------
const menuContainer = document.getElementById("menu-items");
if (menuContainer) {
    menuItems.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("menu-item");
        div.innerHTML = `
            <h3>${item.nome}</h3>
            <p>R$ ${item.preco.toFixed(2)}</p>
            <button class="btn btn-add" onclick="addToCart(${item.id})">Adicionar</button>
        `;
        menuContainer.appendChild(div);
    });
}

// ----------- ADICIONAR AO CARRINHO -----------
function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    cart.push(item);
    total += item.preco;
    updateCart();
}

// ----------- ATUALIZAR CARRINHO -----------
function updateCart() {
    const cartList = document.getElementById("cart-items");
    const totalSpan = document.getElementById("total");

    if (!cartList) return;

    cartList.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `${item.nome} - R$ ${item.preco.toFixed(2)} 
            <button class="btn btn-remove" onclick="removeFromCart(${index})">❌</button>`;
        cartList.appendChild(li);
    });

    totalSpan.textContent = total.toFixed(2);
}

// ----------- REMOVER ITEM DO CARRINHO -----------
function removeFromCart(index) {
    total -= cart[index].preco;
    cart.splice(index, 1);
    updateCart();
}

// ----------- TROCAR DE SEÇÃO -----------
function showMenu() {
    document.getElementById("menu").classList.remove("hidden");
    document.getElementById("cart").classList.add("hidden");
}

function showCart() {
    document.getElementById("menu").classList.add("hidden");
    document.getElementById("cart").classList.remove("hidden");
}

// ----------- IR PARA CHECKOUT -----------
function finalizarPedido() {
    localStorage.setItem("pedido", JSON.stringify(cart));
    localStorage.setItem("total", total.toFixed(2));
    window.location.href = "checkout.html";
}
