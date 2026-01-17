let tiffinProviders = [
    {
        id: 1,
        name: "Aunty's Kitchen",
        phone: "9876543210",
        area: "College Gate",
        rating: 4.8,
        orders: 350,
        logo: "👩‍🍳",
        timings: {
            breakfast: "8:00 AM - 9:30 AM",
            lunch: "12:30 PM - 2:00 PM",
            dinner: "7:30 PM - 9:00 PM"
        },
        weeklyMenu: {
            monday: [
                {id:1, name:"Poha + Chai", price:45, mealType:"breakfast", img:"https://images.unsplash.com/photo-1625859196425-9e0e3b7a5a47?w=300"},
                {id:2, name:"Dal Tadka + Rice", price:85, mealType:"lunch", img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300"},
                {id:3, name:"Roti Sabji", price:75, mealType:"dinner", img:"https://images.unsplash.com/photo-1581068120947-a32269005543?w=300"}
            ],
            tuesday: [
                {id:4, name:"Paratha + Curd", price:50, mealType:"breakfast", img:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300"},
                {id:5, name:"Rajma + Rice", price:90, mealType:"lunch", img:"https://images.unsplash.com/photo-1578286240406-d877e0ecc48e?w=300"},
                {id:6, name:"Paneer Masala", price:120, mealType:"dinner", img:"https://images.unsplash.com/photo-1617096709695-1b6ab6c95a15?w=300"}
            ],
            wednesday: [
                {id:7, name:"Upma", price:40, mealType:"breakfast", img:"https://images.unsplash.com/photo-1625859196425-9e0e3b7a5a47?w=300"},
                {id:8, name:"Chicken Curry + Rice", price:140, mealType:"lunch", img:"https://images.unsplash.com/photo-1590794056228-cd4b81374827?w=300"},
                {id:9, name:"Veg Biryani", price:95, mealType:"dinner", img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300"}
            ],
            thursday: [
                {id:10, name:"Poha", price:45, mealType:"breakfast", img:"https://images.unsplash.com/photo-1625859196425-9e0e3b7a5a47?w=300"},
                {id:11, name:"Kadhi Pakora + Rice", price:80, mealType:"lunch", img:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=300"},
                {id:12, name:"Mix Veg + Roti", price:70, mealType:"dinner", img:"https://images.unsplash.com/photo-1511699656952-34342bb7c2f2?w=300"}
            ],
            friday: [
                {id:13, name:"Bread Omelette", price:55, mealType:"breakfast", img:"https://images.unsplash.com/photo-1590794056228-cd4b81374827?w=300"},
                {id:14, name:"Dal Makhni + Naan", price:110, mealType:"lunch", img:"https://images.unsplash.com/photo-1579618915472-1c3633285e92?w=300"},
                {id:15, name:"Butter Chicken", price:160, mealType:"dinner", img:"https://images.unsplash.com/photo-1563379096513-ec8d89f69315?w=300"}
            ],
            saturday: [
                {id:16, name:"Chole Bhature", price:95, mealType:"breakfast", img:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=300"},
                {id:17, name:"Pav Bhaji", price:85, mealType:"lunch", img:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=300"},
                {id:18, name:"Chicken Biryani", price:145, mealType:"dinner", img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300"}
            ],
            sunday: [
                {id:19, name:"Special Veg Thali", price:165, mealType:"lunch", img:"https://images.unsplash.com/photo-1618712054176-7b72f7b7dc71?w=300"}
            ]
        }
    },
    {
        id: 2,
        name: "Homely Tiffins",
        phone: "9123456789",
        area: "Hostel Road",
        rating: 4.6,
        orders: 280,
        logo: "🏠",
        timings: {
            breakfast: "7:30 AM - 9:00 AM",
            lunch: "12:00 PM - 1:30 PM",
            dinner: "8:00 PM - 9:30 PM"
        },
        weeklyMenu: {
            monday: [
                {id:1, name:"Upma + Chutney", price:40, mealType:"breakfast", img:"https://images.unsplash.com/photo-1625859196425-9e0e3b7a5a47?w=300"},
                {id:2, name:"Moong Dal + Rice", price:75, mealType:"lunch", img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300"}
            ]
            // Add more days following same pattern
        }
    }
];

let currentProvider = null;
let weeklyOrder = {};

function loadData() {
    const saved = localStorage.getItem('tiffinProviders');
    if(saved) tiffinProviders = JSON.parse(saved);
}

function saveData() {
    localStorage.setItem('tiffinProviders', JSON.stringify(tiffinProviders));
}

function showProviders() {
    const container = document.getElementById('providerList');
    container.innerHTML = '';
    
    tiffinProviders.forEach(provider => {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6';
        col.innerHTML = `
            <div class="card tiffin-card h-100" onclick="openWeeklyMenu(${provider.id})">
                <img src="${provider.weeklyMenu.monday[0]?.img}" class="provider-img" alt="${provider.name}">
                <div class="timing-badge">
                    <i class="bi bi-clock"></i> ${provider.timings.lunch}
                </div>
                <div class="card-body p-4">
                    <div class="d-flex align-items-center mb-4">
                        <div class="tiffin-logo me-3">${provider.logo}</div>
                        <h5 class="mb-1">${provider.name}</h5>
                    </div>
                    <p class="text-muted mb-3">${provider.area}</p>
                    <div class="d-flex justify-content-between">
                        <span class="badge bg-success fs-6">★${provider.rating}</span>
                        <span class="badge bg-primary">${provider.orders}+ orders</span>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

function openWeeklyMenu(providerId) {
    currentProvider = tiffinProviders.find(p => p.id === providerId);
    document.getElementById('providerNameModal').textContent = currentProvider.name;
    document.getElementById('modalLogo').textContent = currentProvider.logo;
    document.getElementById('providerPhone').textContent = currentProvider.phone;
    
    updateTimingCards();
    loadWeeklyMenu();
    updateWeeklyOrder();
    new bootstrap.Modal(document.getElementById('weeklyMenuModal')).show();
}

function updateTimingCards() {
    document.querySelector('.breakfast-card').innerHTML = `
        <div class="card-body text-center p-3">
            <div class="h6 fw-bold mb-1">Breakfast</div>
            <small>${currentProvider.timings.breakfast}</small>
        </div>
    `;
    document.querySelector('.lunch-card').innerHTML = `
        <div class="card-body text-center p-3">
            <div class="h6 fw-bold mb-1">Lunch</div>
            <small>${currentProvider.timings.lunch}</small>
        </div>
    `;
    document.querySelector('.dinner-card').innerHTML = `
        <div class="card-body text-center p-3">
            <div class="h6 fw-bold mb-1">Dinner</div>
            <small>${currentProvider.timings.dinner}</small>
        </div>
    `;
}

function loadWeeklyMenu() {
    const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
    const dayNames = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    
    days.forEach((dayShort, index) => {
        const dayFull = dayNames[index];
        const tabPane = document.getElementById(dayShort);
        tabPane.innerHTML = '';
        
        if(currentProvider.weeklyMenu[dayFull]) {
            currentProvider.weeklyMenu[dayFull].forEach(item => {
                const mealClass = item.mealType === 'breakfast' ? 'bg-warning text-dark' : 
                                item.mealType === 'lunch' ? 'bg-info text-white' : 'bg-danger text-white';
                
                const col = document.createElement('div');
                col.className = 'col-md-6 col-sm-12 mb-3';
                col.innerHTML = `
                    <div class="card menu-item-card h-100">
                        <img src="${item.img}" class="card-img-top" style="height:140px;object-fit:cover;">
                        <div class="card-body p-3">
                            <div class="d-flex justify-content-between align-items-start mb-2">
                                <h6 class="fw-bold mb-1">${item.name}</h6>
                                <span class="badge ${mealClass} fs-6">${item.mealType.toUpperCase()}</span>
                            </div>
                            <div class="d-flex justify-content-between align-items-center">
                                <span class="h5 text-danger fw-bold">₹${item.price}</span>
                                <div>
                                    <button class="qty-btn me-2" onclick="updateWeeklyQty('${dayFull}', ${item.id}, -1)">−</button>
                                    <span class="fw-bold fs-5 px-2">${weeklyOrder[`${dayFull}_${item.id}`] || 0}</span>
                                    <button class="qty-btn ms-2" onclick="updateWeeklyQty('${dayFull}', ${item.id}, 1)">+</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                tabPane.appendChild(col);
            });
        }
    });
}

function updateWeeklyQty(day, itemId, delta) {
    const key = `${day}_${itemId}`;
    weeklyOrder[key] = Math.max(0, (weeklyOrder[key] || 0) + delta);
    if(weeklyOrder[key] === 0) delete weeklyOrder[key];
    loadWeeklyMenu();
    updateWeeklyOrder();
}

function updateWeeklyOrder() {
    const orderList = document.getElementById('orderItemsList');
    const totalEl = document.getElementById('grandTotal');
    const itemsEl = document.getElementById('totalItems');
    const orderBtn = document.getElementById('placeOrderBtn');
    
    let totalItems = 0, grandTotal = 0;
    orderList.innerHTML = '';
    
    Object.keys(weeklyOrder).forEach(key => {
        if(weeklyOrder[key] > 0) {
            const [day, itemId] = key.split('_');
            const item = currentProvider.weeklyMenu[day].find(i => i.id == itemId);
            if(item) {
                const itemTotal = weeklyOrder[key] * item.price;
                grandTotal += itemTotal;
                totalItems += weeklyOrder[key];
                
                const div = document.createElement('div');
                div.className = 'order-item mb-2';
                div.innerHTML = `
                    <div>
                        <strong>${item.name}</strong> 
                        <span class="badge ${item.mealType === 'breakfast' ? 'bg-warning text-dark' : item.mealType === 'lunch' ? 'bg-info text-white' : 'bg-danger text-white'} ms-2">
                            ${item.mealType.toUpperCase()}
                        </span>
                        <br><small class="text-muted">${day.charAt(0).toUpperCase() + day.slice(1)} | ₹${item.price} × ${weeklyOrder[key]}</small>
                    </div>
                    <div class="h6 text-success fw-bold">₹${itemTotal}</div>
                `;
                orderList.appendChild(div);
            }
        }
    });
    
    totalEl.textContent = grandTotal;
    itemsEl.textContent = `(${totalItems} items)`;
    orderBtn.disabled = totalItems === 0;
}

function confirmWeeklyOrder() {
    const timings = `Breakfast: ${currentProvider.timings.breakfast}\nLunch: ${currentProvider.timings.lunch}\nDinner: ${currentProvider.timings.dinner}`;
    alert(`✅ Order Confirmed!\n\n📞 Call: ${currentProvider.phone}\n🍛 ${currentProvider.name}\n💰 Total: ₹${document.getElementById('grandTotal').textContent}\n\n⏰ Delivery Timings:\n${timings}\n\nOrder placed successfully!`);
    
    weeklyOrder = {};
    bootstrap.Modal.getInstance(document.getElementById('weeklyMenuModal')).hide();
}

function clearWeeklyOrder() {
    weeklyOrder = {};
    loadWeeklyMenu();
    updateWeeklyOrder();
}

document.getElementById('providerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const inputs = this.querySelectorAll('input');
    const textarea = this.querySelector('textarea');
    
    try {
        const newProvider = {
            id: Date.now(),
            name: inputs[0].value,
            phone: inputs[1].value,
            area: inputs[2].value,
            rating: 4.5,
            orders: 0,
            logo: "🍛",
            timings: {
                breakfast: inputs[3].value || "8:00 AM",
                lunch: inputs[4].value || "1:00 PM", 
                dinner: inputs[5].value || "8:00 PM"
            },
            weeklyMenu: JSON.parse(textarea.value)
        };
        
        tiffinProviders.push(newProvider);
        saveData();
        showProviders();
        bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
        this.reset();
        alert('✅ Service registered with timings!');
    } catch(e) {
        alert('JSON format check karo textarea mein.');
    }
});

function showRegister() {
    new bootstrap.Modal(document.getElementById('registerModal')).show();
}

document.getElementById('searchInput').addEventListener('input', function() {
    const query = this.value.toLowerCase();
    const filtered = tiffinProviders.filter(p => 
        p.name.toLowerCase().includes(query) || p.area.toLowerCase().includes(query)
    );
    const container = document.getElementById('providerList');
    container.innerHTML = '';
    
    filtered.forEach(provider => {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6';
        col.innerHTML = `
            <div class="card tiffin-card h-100" onclick="openWeeklyMenu(${provider.id})">
                <img src="${provider.weeklyMenu.monday[0]?.img}" class="provider-img">
                <div class="timing-badge"><i class="bi bi-clock"></i> ${provider.timings.lunch}</div>
                <div class="card-body p-4">
                    <div class="d-flex align-items-center mb-4">
                        <div class="tiffin-logo me-3">${provider.logo}</div>
                        <h5>${provider.name}</h5>
                    </div>
                    <p class="text-muted">${provider.area}</p>
                    <div class="d-flex justify-content-between">
                        <span class="badge bg-success">★${provider.rating}</span>
                        <span class="badge bg-primary">${provider.orders}+ orders</span>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
});

loadData();
showProviders();