

var ProductNameInput = document.getElementById("ProductName");
var ProductPriceInput = document.getElementById("ProductPrice");
var ProductCategoryInput = document.getElementById("ProductCategory");
var ProductImageInput = document.getElementById("ProductImage");
var ProductDescriptionInput = document.getElementById("ProductDescription");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var productLocalStorageKey = "allProducts";

// This is an array i fill it by objects its name "Product" using push method
var ProductList = [];



//problem if no items in array and i get null data from storage
if (JSON.parse(localStorage.getItem(productLocalStorageKey))) {

    //update ProductList when refresh browser --  from localstorage as object(array)
    ProductList = JSON.parse(localStorage.getItem(productLocalStorageKey));

    if (!document.getElementById("ProductSearch").value)
        for (let i = 0; i < ProductList.length; i++) {
            ProductList[i].highlightName = "";
            //here important question i need to search about it :
            //when ProductList add highlightName to it !?because i dont add highlightName to it
        }


    displayProduct(ProductList);


}


if (ProductList.length == 0) {
    document.getElementById('noData').classList.replace('d-none', 'd-block');
}


//Add Product
function AddProduct() {
    document.getElementById('noData').classList.replace('d-block', 'd-none');

    if (validationFormInputs(ProductNameInput) &&
        validationFormInputs(ProductPriceInput) &&
        validationFormInputs(ProductCategoryInput) &&
        validationFormInputs(ProductDescriptionInput) &&
        validationFormInputs(ProductImageInput)
    ) {



        //product object
        var Product = {
            Name: ProductNameInput.value,
            Price: ProductPriceInput.value,
            Category: ProductCategoryInput.value,
            Image: `images/${ProductImageInput.files[0].name}`,
            Description: ProductDescriptionInput.value,
        }

        //add product to array
        ProductList.push(Product);

        addProductToLocalStorage();

        //display product in html
        displayProduct(ProductList);

        //clear entered data
        fillFormInputs();


    }
}


//clear data from form and add values to form
function fillFormInputs(productPar) {

    ProductNameInput.value = productPar ? productPar.Name : "";
    ProductPriceInput.value = productPar ? productPar.Price : "";
    ProductCategoryInput.value = productPar ? productPar.Category : "";
    ProductDescriptionInput.value = productPar ? productPar.Description : "";


    //img
    if (productPar) {
        if (ProductImageInput.files.length === 0) {
            validationFormInputs(ProductImageInput);
        }

    } else {
        ProductImageInput.value = "";
    }


    ProductNameInput.classList.remove("is-valid");
    ProductPriceInput.classList.remove("is-valid");
    ProductCategoryInput.classList.remove("is-valid");
    ProductImageInput.classList.remove("is-valid");
    ProductDescriptionInput.classList.remove("is-valid");


}


//edit Product - SHOW data only in input place
function editProduct(editIndex) {

    fillFormInputs(ProductList[editIndex]);

    // resorse (Custom Attributes):
    // https://www.youtube.com/watch?v=7Q6VPgouqzk
    document.querySelector('.updateBtn').setAttribute('data-index', editIndex);


    //hide Add Product  and show Update Product button
    addBtn.classList.add('d-none');
    updateBtn.classList.remove('d-none');

}


//edit Product
function updateProduct() {

    if (validationFormInputs(ProductNameInput) &&
        validationFormInputs(ProductPriceInput) &&
        validationFormInputs(ProductCategoryInput) &&
        validationFormInputs(ProductDescriptionInput) &&
        validationFormInputs(ProductImageInput)
    ) {


        const updatedIndex = document.querySelector('.updateBtn').getAttribute('data-index');


        ProductList[updatedIndex].Name = ProductNameInput.value;
        ProductList[updatedIndex].Price = ProductPriceInput.value;
        ProductList[updatedIndex].Category = ProductCategoryInput.value;
        ProductList[updatedIndex].Description = ProductDescriptionInput.value;
        ProductList[updatedIndex].Image = `images/${ProductImageInput.files[0].name}`;



        //hide Update Product  and show Add Product button
        addBtn.classList.remove('d-none');
        updateBtn.classList.add('d-none');

        addProductToLocalStorage();

        if (document.getElementById("ProductSearch").value) {
            searchByProductName(document.getElementById("ProductSearch"))
        } else {
            displayProduct(ProductList);

        }

        fillFormInputs();
    }
}

//display product in html
function displayProduct(list) {
selectionSort(list);
    var blackbox = ``;

    for (var i = 0; i < list.length; i++) {
        if (list[i].Name) {

     

// main resorce: 
// https://codepen.io/hus_hmd/pen/vgrNjZ 

          blackbox +=   `
            
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 ">


    <div class="productNew">

        <a class="img-wrapper position-relative" >
            <span class="badge text-bg-primary position-absolute b-badge">${list[i].Category}</span>

            <div class="img-overlay">
                <p class=" text-black fs-6">${list[i].Description}</p>
            </div>
            <img src="${list[i].Image}" alt="${list[i].Name}" />
        </a>

        <div class="infoNew">
            <div class="titleNew">${list[i].highlightName ? list[i].highlightName : list[i].Name}</div>
            <div class="priceNew"> ${list[i].Price} EGP </div>
        </div>

        <div class="actions-wrapperNew">
            <button onclick="editProduct(${i}) ;scrollToTop()" class="add-btn wishlistNew">Edit</button>
            <button onclick="deleteProduct(${i})" class="add-btn cartNew">Delete</button>
        </div>

    </div>


            </div>

            `
                
                ;
        }

    }

    document.getElementById("productList").innerHTML = blackbox;

}


//delete product
function deleteProduct(deletedIndex) {

    //delete item
    ProductList.splice(deletedIndex, 1);

    addProductToLocalStorage();

    // show products after delete
    if (document.getElementById("ProductSearch").value) {
        searchByProductName(document.getElementById("ProductSearch"))
    } else {
        displayProduct(ProductList);

    }


    if (ProductList.length == 0) {
        document.getElementById('noData').classList.replace('d-none', 'd-block');
    }

}


//search
function searchByProductName(element) {

    document.getElementById('noData').classList.replace('d-block', 'd-none');
    document.getElementById('productList').classList.replace('d-none', 'd-flex');

    var matchedResult = [];

    for (var i = 0; i < ProductList.length; i++) {
        //search in productlist names after convert it to lowercase
        if (ProductList[i].Name.toLowerCase().startsWith(element.value.toLowerCase())) {


            //add the matched product to a new  list and display it   
            matchedResult.push(ProductList[i]);


            //add highlightName to object Product{} elements
            // element.value --> WORDS that i search about
            // resorce :
            // https://www.w3schools.com/jsref/jsref_replace.asp 
            matchedResult[i].highlightName = matchedResult[i].Name.replace(RegExp(element.value, 'gi'),

                function (x) {
                    return `<span class="text-danger">${x}</span>`
                }
            );


        } else {
            matchedResult[i] = {};
        }
    }





    var flag = false;
    for (let i = 0; i < matchedResult.length; i++) {

        if (matchedResult[i].Name) {

            flag = true;
            break;
        }
    }

    if (flag == true) {
        displayProduct(matchedResult);

    } else {

        document.getElementById('noData').classList.replace('d-none', 'd-block');
        document.getElementById('productList').classList.replace('d-flex', 'd-none');

    }


}


//validate of inputs
function validationFormInputs(element) {

    var regex = {
        ProductName: /^[a-zA-Z0-9 _-]{3,15}$/,
        ProductPrice: /^(6000|[6-9]\d{3}|[1-5]\d{4}|60000)$/,
        ProductCategory: /^(Phones|Screens|AirPods|Watches)$/,
        ProductImage: /^.+\.(png|jpe?g|gif|bmp|webp|svg)$/i,
        ProductDescription: /^.{0,250}$/
    }

    //in html i create id and named the variables in regex object same it
    //ex for what i want : /^\w{4,255}$/.test(asasas)
    var isValid = regex[element.id].test(element.value);


    //in html add valid or in-valid marks
    if (isValid) {
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        element.nextElementSibling.classList.replace("d-block", "d-none")

    } else {
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
        element.nextElementSibling.classList.replace("d-none", "d-block")

    }


    return isValid;
}


//save ProductList in localstorage as string using stringify method
function addProductToLocalStorage() {
    localStorage.setItem(productLocalStorageKey, JSON.stringify(ProductList));

}

// resorece:
// https://stackoverflow.com/questions/1144805/scroll-to-the-top-of-the-page-using-javascript
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });

}




function selectionSort(arr) {
    for (let i = 0; i < arr.length-1; i++) {
        for (let j = i+1; j < arr.length; j++) {


            if(parseInt(arr[i].Price)>parseInt(arr[j].Price))
            {
            let temp;
            temp=arr[i];
            arr[i]=arr[j];
            arr[j]=temp;
            }

        }
        
    }


    return arr;
}






