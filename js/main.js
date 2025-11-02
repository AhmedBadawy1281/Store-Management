var allProducts = [];
var currentIndex = -1;

if (localStorage.getItem("products")) {
  allProducts = JSON.parse(localStorage.getItem("products"));
  displayProducts();
}

function addProduct() {
  if (
    validateData("pNameId", "pNameAlertId") &&
    validateData("pPriceId", "pPriceAlertId")
  ) {
    var fullPath = "";
    if (document.getElementById("pImgId").files[0]) {
      var x = document.getElementById("pImgId").files[0].name;
      var fullPath = "images/" + x;
    } else {
      alert("Please Add Image");
    }

    //=================Add Product==================================
    var product = {
      pName: document.getElementById("pNameId").value,
      pPrice: document.getElementById("pPriceId").value,
      pCat: document.getElementById("pCatId").value,
      pDesc: document.getElementById("pDescId").value,
      pImg: fullPath,
    };
    allProducts.push(product);

    //=================Save==================================
    localStorage.setItem("products", JSON.stringify(allProducts));

    //=================Display==================================
    displayProducts();

    //=================Clear==================================
    clearInputs();
  } else {
    alert("Please Enter Valid Data");
  }
}

function displayProducts() {
  var box = "";
  for (var i = 0; i < allProducts.length; i++) {
    box += `
  <tr>
  <td>${allProducts[i].pName}</td>
  <td>${allProducts[i].pPrice}</td>
  <td>${allProducts[i].pCat}</td>
  <td>${allProducts[i].pDesc}</td>
  <td><img class="img-fluid" style="height:50px" src="${allProducts[i].pImg}"></td>
  <td><button onclick="setData(${i})" class="btn btn-outline-warning">Update</button></td>
  <td><button onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete</button></td>
</tr>
  `;
  }
  document.getElementById("tBody").innerHTML = box;
}

function clearInputs() {
  (document.getElementById("pNameId").value = ""),
    (document.getElementById("pPriceId").value = ""),
    (document.getElementById("pCatId").value = ""),
    (document.getElementById("pDescId").value = "");
}

function deleteProduct(pIndex) {
  allProducts.splice(pIndex, 1);
  displayProducts();
  localStorage.setItem("products", JSON.stringify(allProducts));
}

function searchProduct() {
  var userWord = document.getElementById("searchId").value;

  var box = "";
  for (var i = 0; i < allProducts.length; i++) {
    if (allProducts[i].pName.toLowerCase().includes(userWord.toLowerCase())) {
      box += `
  <tr>
  <td>${allProducts[i].pName}</td>
  <td>${allProducts[i].pPrice}</td>
  <td>${allProducts[i].pCat}</td>
  <td>${allProducts[i].pDesc}</td>
  <td><img class="img-fluid" style="height:50px" src="${allProducts[i].pImg}"></td>
  <td><button class="btn btn-outline-warning">Update</button></td>
  <td><button onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete</button></td>
</tr>
  `;
    }
  }
  document.getElementById("tBody").innerHTML = box;
}

function setData(pIndex) {
  document.getElementById("pNameId").value = allProducts[pIndex].pName;
  document.getElementById("pPriceId").value = allProducts[pIndex].pPrice;
  document.getElementById("pCatId").value = allProducts[pIndex].pCat;
  document.getElementById("pDescId").value = allProducts[pIndex].pDesc;
  currentIndex = pIndex;

  document.getElementById("btnAdd").classList.add("d-none");
  document.getElementById("btnUpdate").classList.remove("d-none");
}

function updateProduct() {
  allProducts[currentIndex].pName = document.getElementById("pNameId").value;
  allProducts[currentIndex].pPrice = document.getElementById("pPriceId").value;
  allProducts[currentIndex].pCat = document.getElementById("pCatId").value;
  allProducts[currentIndex].pDesc = document.getElementById("pDescId").value;

  clearInputs();
  displayProducts();
  localStorage.setItem("products", JSON.stringify(allProducts));

  document.getElementById("btnAdd").classList.remove("d-none");
  document.getElementById("btnUpdate").classList.add("d-none");
}

var allRegex = {
  pNameId: /^[A-Z][A-Za-z0-9]+$/,
  pPriceId: /^[0-9][0-9\.]*$/,
};

function validateData(inputId, pAlertId) {
  var inputValue = document.getElementById(inputId).value;
  allRegex[inputId];
  if (allRegex[inputId].test(inputValue)) {
    document.getElementById(inputId).classList.add("is-valid");
    document.getElementById(inputId).classList.remove("is-invalid");
    document.getElementById(pAlertId).classList.add("d-none");
    return true;
  } else {
    document.getElementById(inputId).classList.add("is-invalid");
    document.getElementById(inputId).classList.remove("is-valid");
    document.getElementById(pAlertId).classList.remove("d-none");
    return false;
  }
}
