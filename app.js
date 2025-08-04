const apiUrl = "https://localhost:7193/api/Products";

// Load (READ)
fetch(apiUrl)
  .then(response => {
    if (!response.ok) throw new Error("Failed to fetch products");
    return response.json();
  })
  .then(products => {
    const container = document.getElementById("products");
    container.innerHTML = ""; // Clear existing content

    products.forEach(product => {
      if (product.isAvailable) {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
          <h2>${product.name}</h2>
          <p><strong>SKU:</strong> ${product.sku}</p>
          <p><strong>Price:</strong> $${product.price}</p>
          <button onclick="deleteProduct(${product.id})">Delete</button>
          <button onclick="editProduct(${product.id}, '${product.name}', '${product.sku}', ${product.price})">Edit</button>
        `;

        container.appendChild(card);
      }
    });
  })
  .catch(error => {
    console.error("Error fetching products:", error);
    document.getElementById("products").textContent = "Failed to load products.";
  });


// CREATE
function addProduct() {
  const name = document.getElementById("name").value;
  const sku = document.getElementById("sku").value;
  const price = parseFloat(document.getElementById("price").value);

  const newProduct = {
    name,
    sku,
    price,
    isAvailable: true
  };

  fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct)
  })
    .then(res => {
      if (!res.ok) throw new Error("Failed to create product");
      return res.json();
    })
    .then(() => location.reload())
    .catch(err => alert("Error creating product: " + err.message));
}


// DELETE
function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) return;

  fetch(`${apiUrl}/${id}`, {
    method: "DELETE",
  })
    .then(res => {
      if (!res.ok) throw new Error("Failed to delete product");
      location.reload();
    })
    .catch(err => alert("Error deleting product: " + err.message));
}


// UPDATE
function updateProductForm() {
  const id = document.getElementById("update-id").value;
  const name = document.getElementById("update-name").value;
  const description = document.getElementById("update-description").value;
  const price = document.getElementById("update-price").value;

  fetch($,{apiUrl}/$,{id}, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: parseInt(id),
      name,
      description,
      price: parseFloat(price),
      sku: "TEMP",
      isAvailable: true,
      categoryId: 1,
    }),
  })
    .then((res) => {
      if (res.ok) {
        alert("Product updated");
        loadProducts();
      } else {
        alert("Failed to update product");
      }
    })
    .catch((err) => console.error("Error updating product:", err));
}