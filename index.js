async function searchProduct() {
  const query = document.getElementById("search").value.trim();
  const status = document.getElementById("status");
  const result = document.getElementById("result");

  if (!query) {
    status.innerHTML = '<span style="color: #ffcccc;">⚠️ Please enter a product name</span>';
    return;
  }

  try {
    status.innerHTML = '<div class="loader"></div>';
    result.innerHTML = "";

    const res = await fetch(
      `https://dummyjson.com/products/search?q=${query}`
    );

    if (!res.ok) throw new Error("Failed to fetch");

    const data = await res.json();

    if (data.products.length === 0) {
      status.innerHTML = '<span style="color: #ffcccc;">😕 No products found. Try a different search term.</span>';
      return;
    }

    status.innerHTML = `<span style="color: white;">✨ Found ${data.products.length} product${data.products.length > 1 ? 's' : ''}</span>`;

    data.products.forEach((p, index) => {
      const stockClass = p.stock > 20 ? 'in-stock' : 'low-stock';
      const stockText = p.stock > 20 ? 'In Stock' : `Only ${p.stock} left`;
      
      const card = document.createElement('div');
      card.className = 'product-card';
      card.style.animationDelay = `${index * 0.1}s`;
      
      card.innerHTML = `
        <img src="${p.thumbnail}" alt="${p.title}" class="product-image" onerror="this.src='https://via.placeholder.com/280x200?text=No+Image'">
        <h3 class="product-title">${p.title}</h3>
        <p class="product-description">${p.description || 'No description available'}</p>
        <div class="product-price">$${p.price}</div>
        <div class="product-rating">
          ${'⭐'.repeat(Math.round(p.rating || 0))}
          <span style="color: #666;">(${p.rating || 'N/A'})</span>
        </div>
        <span class="product-stock ${stockClass}">${stockText}</span>
      `;
      
      result.appendChild(card);
    });

  } catch (error) {
    status.innerHTML = '<span style="color: #ffcccc;">❌ Error loading data. Please try again.</span>';
    console.error(error);
  }
}
