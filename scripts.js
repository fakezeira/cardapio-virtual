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

//função para adicionar no carrinho
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name)

    if (existingItem) {
        return existingItem.quantity += 1 // return para fazer com que a função pare por aqui retornando o valor desejado na array
    }

    cart.push({
        name,
        price,
        quantity: 1,
    })
}