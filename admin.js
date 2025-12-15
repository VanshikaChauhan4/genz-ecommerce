async function addProduct() {
  await fetch("http://localhost:5000/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name.value,
      price: price.value,
      category: category.value,
      image: image.value,
      stock: 10
    })
  });

  alert("Product Added");
}
