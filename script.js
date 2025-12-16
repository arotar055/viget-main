const orders = [
    {
      date: "12.11.2025",
      totalItems: 5,
      productsCount: 3,
      totalPrice: 1232,
      items: [
        { name: "Клавіатура", qty: 1 },
        { name: "Миша", qty: 2 },
        { name: "Гарнітура", qty: 2 }
      ]
    }
  ];
  
  const container = document.getElementById("orders");
  
  orders.forEach(o => {
    const wrapper = document.createElement("div");
    wrapper.className = "order-item";
    wrapper.innerHTML = `
        Дата: ${o.date} – ${o.productsCount} позиції (${o.totalItems} товарів) на ${o.totalPrice} грн
        <div class="order-tooltip">
          ${o.items.map(i => `${i.name} — ${i.qty}`).join("\n")}
        </div>
    `;
    container.appendChild(wrapper);
  });
  