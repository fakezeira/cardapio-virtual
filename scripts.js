const menu = document.getElementById("menu");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cartCounter = document.getElementById("cart-count");
const addressInput = document.getElementById("address");
const addressWarn = document.getElementById("address-warn");
const removeBtn = document.getElementsByClassName("removeBtn")

let cart = []

//habilitando a visibilidade do modal do carrinho
cartBtn.addEventListener('click', () => {
    cartModal.classList.remove("hidden");
    cartModal.classList.add("flex");
})

//desabilitando a visibilidade do modal do carrinho
closeModalBtn.addEventListener('click', () => {
    cartModal.classList.remove('flex');
    cartModal.classList.add('hidden');
})

//segunda maneira de desabilitar a visibilidade do modal do carrinho: clicando fora dele
cartModal.addEventListener('click', (e) => {
    if(e.target === cartModal) {
        cartModal.classList.remove('flex');
        cartModal.classList.add('hidden');
    }
})




//capturar o item clicado através da class .add-to-cart-btn
menu.addEventListener('click', (e) => {
    let parentButtonAdd = e.target.closest('.add-to-cart-btn')

    if (parentButtonAdd) {
        const name = parentButtonAdd.getAttribute('data-name')
        const price = parseFloat(parentButtonAdd.getAttribute('data-price'))

        //adicionar no carrinho
        addToCart(name, price)
    }
})

//função para adicionar no carrinho validando se o item já existe ou não
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name)

    if (existingItem) {
        existingItem.quantity += 1 // return para fazer com que a função pare por aqui retornando o valor desejado na array
    }else {
        cart.push({
            name,
            price,
            quantity: 1,
        })

    }

    updateCartModal()
}

//atualiza o modal do carrinho
function updateCartModal() {
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const cartItemElement = document.createElement("div");

        //estilizando o cartItemElement
        cartItemElement.classList.add('flex', 'justify-between', 'mb-4', 'flex-col')

        //estrutura do cartItemElement
        cartItemElement.innerHTML = `
            <div class = 'flex items-center justify-between'>
                <div>
                    <p class = 'font-medium'>${item.name}</p>
                    <p>Quantidade: ${item.quantity}</p>
                    <p class = 'font-medium mt-2 '>R$ ${item.price.toFixed(2)}</p>
                </div>

                <button class="removeBtn" data-name="${item.name}">Remover</button>
            </div>
        `

        cartItemsContainer.appendChild(cartItemElement)

        total += item.price * item.quantity

    })

    //formata o valor total do pedido
    cartTotal.textContent = total.toLocaleString('pt-BR', {
        style:'currency',
        currency: 'BRL'
    });

    attCartCounter()
}

//Atualiza a quantidade de itens no carrinho
function attCartCounter() {
    attAddCartCounter()
}

//atualiza o contador de itens no carrinho em função dos itens que estão sendo adicionados
function attAddCartCounter() {
    let quantidadeItens = 0
    cart.forEach(item => {
        quantidadeItens += item.quantity

    })

    cartCounter.innerHTML = `${quantidadeItens}`
}

// atualiza o contador de itens no carrinho em função dos itens que estão sendo removidos
cartItemsContainer.addEventListener("click", function (e) {
    if(event.target.classList.contains("removeBtn")) {
        const name = e.target.getAttribute("data-name")

        removeItemCart(name)
    }
})

function removeItemCart(name) {
    const i = cart.findIndex(item => item.name === name)

    if(i != -1 ) {
        const item = cart[i]
        
        if (item.quantity > 1) {
            item.quantity -= 1
            
            updateCartModal()
        }else{
            cart.splice(i,1)
            updateCartModal()
        }
    }

    attCartCounter()
}