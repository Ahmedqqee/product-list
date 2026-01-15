var productNameInput = document.getElementById('productNameInput')
var productPriceInput = document.getElementById('productPriceInput')
var productDescInput = document.getElementById('productDescInput')
var productCatInput = document.getElementById('productCatInput')
var productscont = [];



if (localStorage.getItem('mypro') != null) {
    productscont = JSON.parse(localStorage.getItem('mypro'))
    display(productscont)
}
else {
    productscont = []
}

function addProduct() {
    var product = {
        name: productNameInput.value,
        price: productPriceInput.value,
        desc: productDescInput.value,
        cat: productCatInput.value
    }
    productscont.push(product)
    clear();
    display(productscont);
}

function display(list) {
    var cartona = ``;

    for (var i = 0; i < list.length; i++) {
        cartona += `
        <tr>
        
        <td>${list[i].name}</td>
        <td>${list[i].price}</td>
        <td>${list[i].desc}</td>
        <td>${list[i].cat}</td>
        <td><button class="btn btn-outline-warning" id="update">update</button></td>
        <td><button class="btn btn-outline-danger" id="delete"">delete</button></td>
        `
    }

    document.getElementById('tBody').innerHTML = cartona;
}

function clear() {
    productNameInput.value = "";
    productPriceInput.value = "";
    productDescInput.value = "";
    productCatInput.value = "";
}

function search(searchTerm) {
    var searchr = [];
    for (var i = 0; i < productscont.length; i++) {
        if (productscont[i].name.toLowerCase().includes(searchTerm.toLowerCase()) === true) {
            searchr.push(productscont[i])
        }
    }
    display(searchr)
}

