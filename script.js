//ouverture et fermeture d'un panier
const cartIcon = document.querySelector('.cart-icon');
    constcart= document.getElementById('cart');
    const cartCount = document.querySelector('.cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total');

    let cartItems = [];

    // Ouvrir/fermer le panier
    cartIcon.addEventListener('click', () => {
      cart.classList.toggle('open');
    });

    // Ajouter au panier
    addToCartButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);
        const img = btn.dataset.img;

        const existing = cartItems.find(item => item.name === name);
        if (existing) {
          existing.quantity++;
        } else {
          cartItems.push({ name, price, img, quantity: 1 });
        }
        updateCart();
      });
    });

    // Mettre à jour le panier
    function updateCart() {
      cartItemsContainer.innerHTML = '';
      let total = 0;

      cartItems.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
          <img src="${item.img}" alt="${item.name}">
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <p>${item.quantity} × ${item.price.toFixed(2)}€</p>
          </div>
          <button class="remove-btn" data-index="${index}">
            <i class="fas fa-trash-alt"></i>
          </button>
        `;
        cartItemsContainer.appendChild(itemElement);
        total += item.price * item.quantity;
      });

      cartCount.textContent = cartItems.reduce((sum, i) => sum + i.quantity, 0);
      cartTotal.textContent = `Total: ${total.toFixed(2)}€`;

      // Supprimer un produit
      document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', e => {
          const index = e.currentTarget.dataset.index;
          cartItems.splice(index, 1);
          updateCart();
        });
      });
    }


//fonctionnalité du panier d'achat
const cartContainer = document.getElementById("cart-container");
    const emptyMessage = document.getElementById("empty-message");

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function renderCart() {
      if (cart.length === 0) {
        emptyMessage.style.display = "block";
        return;
      }

      emptyMessage.style.display = "none";
      cartContainer.innerHTML = "";

      cart.forEach((item, index) => {
        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");
        cartItem.innerHTML = `
          <img src="${item.img}" alt="${item.name}">
          <div class="cart-item-details">
            <h3>${item.name}</h3>
            <p>${item.price}</p>
          </div>
          <button onclick="removeItem(${index})" style="background:none; border:none; color:red; font-size:20px; cursor:pointer;">
            <i class="fas fa-trash"></i>
          </button>
        `;
        cartContainer.appendChild(cartItem);
      });

      const total = cart.reduce((sum, item) => {
        const numeric = parseFloat(item.price.replace(/[^\d]/g, ""));
        return sum + numeric;
      }, 0);

      const totalElement = document.createElement("div");
      totalElement.classList.add("cart-total");
      totalElement.innerHTML = `Total : ${total.toLocaleString()} F`;

      const buttons = document.createElement("div");
      buttons.classList.add("cart-buttons");
      buttons.innerHTML = `
        <button onclick="validateOrder()">Valider la commande</button>
        <button onclick="clearCart()">Vider le panier</button>
      `;

      cartContainer.appendChild(totalElement);
      cartContainer.appendChild(buttons);
    }

    function removeItem(index) {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    }

    function clearCart() {
      if (confirm("Voulez-vous vider le panier ?")) {
        localStorage.removeItem("cart");
        cart = [];
        renderCart();
      }
    }

    function validateOrder() {
      alert("Merci pour votre commande ! ☕ Votre demande a bien été enregistrée.");
      clearCart();
      window.location.href = "Boutique.html";
    }

    renderCart();