$(document).ready(function () {

    // Жишээ номын өгөгдөл
    const products = [
        { id: 1, name: "Физик", price: 25000, image: "img/book1.jpg"},
        { id: 2, name: "Монголын уран зохиол", price: 18000, image: "img/book2.jpg"},
        { id: 3, name: "Эрх зүй", price: 30000, image: "img/book3.jpg"},
        { id: 4, name: "Хими", price: 22000, image: "img/book4.jpg"}
    ];

    let cart = [];

    // Номнуудыг харуулах
    function displayProducts() {
    let html = "";

    products.forEach((item) => {
        html += `
            <div class="card">
                <img src="${item.image}" alt="${item.name}">
                <h5>${item.name}</h5>
                <p>₮ ${item.price}</p>
                <button class="addToCart" data-id="${item.id}">
                    Сагсанд нэмэх
                </button>
            </div>
        `;
    });

    $("#root").html(html);
}

    displayProducts();

    // Сагсанд нэмэх
    $(document).on("click", ".addToCart", function () {
        const id = $(this).data("id");
        const product = products.find(p => p.id === id);

        cart.push(product);
        updateCart();
    });

    // Сагс шинэчлэх
    function updateCart() {
        let cartHTML = "";
        let total = 0;

        if (cart.length === 0) {
            $("#cartItem").html("Сагс хоосон байна");
        } else {
            cart.forEach((item, index) => {
                total += item.price;

                cartHTML += `
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span>${item.name}</span>
                        <span>₮ ${item.price}</span>
                        <button class="btn btn-danger btn-sm removeItem" data-index="${index}">
                            x
                        </button>
                    </div>
                `;
            });

            $("#cartItem").html(cartHTML);
        }

        $("#total").text("₮ " + total.toFixed(2));
        $("#count").text(cart.length);
    }

    // Сагсаас устгах
    $(document).on("click", ".removeItem", function () {
        const index = $(this).data("index");
        cart.splice(index, 1);
        updateCart();
    });

    // Dropdown menu (hover)
    $(".dropdown").hover(
        function () {
            $(this).find(".dropdown-menu").stop(true, true).slideDown(200);
        },
        function () {
            $(this).find(".dropdown-menu").stop(true, true).slideUp(200);
        }
    );
    // checkout товч
$("#checkoutBtn").click(function () {

    if (cart.length === 0) {
        alert("Сагс хоосон байна!");
        return;
    }

    $("#paymentModal").fadeIn();
});

// modal хаах
$("#closeModal").click(function () {
    $("#paymentModal").fadeOut();
});

// төлбөр хийх
$("#payNow").click(function () {

    const name = $("#cardName").val();
    const number = $("#cardNumber").val();
    const date = $("#cardDate").val();
    const cvv = $("#cardCVV").val();

    if (name === "" || number === "" || date === "" || cvv === "") {
        alert("Бүх талбарыг бөглөнө үү!");
        return;
    }

    alert("Төлбөр амжилттай!");

    cart = [];
    updateCart();

    $("#paymentModal").fadeOut();

    $("#cardName").val("");
    $("#cardNumber").val("");
    $("#cardDate").val("");
    $("#cardCVV").val("");
});

});
