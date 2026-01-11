// 数据存储 - 所有数据都保存在这里
const data = {
    cities: [
        {
            id: 1,
            name: "北京",
            image: "images/cities/beijing.jpg",
            description: "历史文化名城，美食荟萃",
            popularFoods: ["北京烤鸭", "炸酱面", "豆汁"]
        },
        {
            id: 2,
            name: "成都",
            image: "images/cities/chengdu.jpg",
            description: "天府之国，麻辣美食之都",
            popularFoods: ["火锅", "串串香", "夫妻肺片"]
        },
        {
            id: 3,
            name: "广州",
            image: "images/cities/guangzhou.jpg",
            description: "食在广州，粤菜发源地",
            popularFoods: ["肠粉", "煲仔饭", "双皮奶"]
        },
        {
            id: 4,
            name: "西安",
            image: "images/cities/xian.jpg",
            description: "千年古都，面食天堂",
            popularFoods: ["肉夹馍", "凉皮", "羊肉泡馍"]
        },
        {
            id: 5,
            name: "重庆",
            image: "images/cities/chongqing.jpg",
            description: "山城雾都，火锅之城",
            popularFoods: ["重庆火锅", "小面", "酸辣粉"]
        },
        {
            id: 6,
            name: "南京",
            image: "images/cities/nanjing.jpg",
            description: "六朝古都，鸭都",
            popularFoods: ["盐水鸭", "鸭血粉丝汤", "汤包"]
        }
    ],
    
    foods: [
        // 北京美食
        {
            id: 1,
            cityId: 1,
            name: "北京烤鸭",
            category: "肉类",
            price: "¥150-300",
            rating: 4.8,
            description: "北京传统名菜，以色泽红艳，肉质细嫩，味道醇厚，肥而不腻的特色闻名。选用优质肉鸭，用果木炭火烤制，配以薄饼、甜面酱、葱丝、黄瓜条食用。",
            image: "images/foods/beijing-roast-duck.jpg",
            ingredients: ["填鸭", "甜面酱", "黄瓜", "葱段"],
            bestSeason: "四季皆宜",
            restaurant: "全聚德",
            address: "北京市东城区前门大街30号"
        },
        {
            id: 2,
            cityId: 1,
            name: "炸酱面",
            category: "面食",
            price: "¥20-40",
            rating: 4.5,
            description: "老北京特色面食，酱香浓郁，面条劲道。将猪肉末与黄酱一起炒制，配以黄瓜丝、豆芽等菜码，与面条拌匀食用。",
            image: "images/foods/zhajiangmian.jpg",
            ingredients: ["面条", "猪肉末", "黄酱", "黄瓜丝"],
            bestSeason: "四季皆宜",
            restaurant: "海碗居",
            address: "北京市海淀区增光路11号"
        },
        // 成都美食
        {
            id: 3,
            cityId: 2,
            name: "成都火锅",
            category: "火锅",
            price: "¥80-150",
            rating: 4.9,
            description: "四川特色美食，麻辣鲜香，汤底浓郁，食材丰富多样。锅底以牛油、花椒、辣椒等数十种调料熬制，配以毛肚、黄喉、鸭肠等经典涮品。",
            image: "images/foods/chengdu-hotpot.jpg",
            ingredients: ["牛油", "花椒", "辣椒", "各种涮菜"],
            bestSeason: "冬季最佳",
            restaurant: "小龙坎火锅",
            address: "成都市锦江区下东大街36号"
        },
        {
            id: 4,
            cityId: 2,
            name: "夫妻肺片",
            category: "凉菜",
            price: "¥30-60",
            rating: 4.7,
            description: "成都传统名菜，麻辣鲜香。以牛肉、牛杂为主料，配以红油、花椒等调料拌制而成，色泽红亮，质嫩味鲜。",
            image: "images/foods/fuqifeipian.jpg",
            ingredients: ["牛肉", "牛杂", "花生", "香菜"],
            bestSeason: "四季皆宜",
            restaurant: "夫妻肺片总店",
            address: "成都市锦江区总府路23号"
        },
        // 广州美食
        {
            id: 5,
            cityId: 3,
            name: "肠粉",
            category: "点心",
            price: "¥10-25",
            rating: 4.6,
            description: "广式早茶经典，滑嫩爽口。以米浆蒸制而成，薄如蝉翼，内馅有虾仁、牛肉、叉烧等多种选择，淋上特制酱油食用。",
            image: "images/foods/changfen.jpg",
            ingredients: ["米浆", "虾仁", "牛肉", "生菜"],
            bestSeason: "四季皆宜",
            restaurant: "银记肠粉",
            address: "广州市荔湾区上九路79号"
        },
        {
            id: 6,
            cityId: 3,
            name: "煲仔饭",
            category: "主食",
            price: "¥25-50",
            rating: 4.5,
            description: "广式特色，饭焦香脆。在砂锅中加入米、水、肉类和调料，以文火慢煲而成，锅底形成一层金黄色的饭焦，香气扑鼻。",
            image: "images/foods/baozai-fan.jpg",
            ingredients: ["米饭", "腊味", "青菜", "酱油"],
            bestSeason: "秋冬最佳",
            restaurant: "民记煲仔饭",
            address: "广州市越秀区沿江东路405号"
        }
    ]
};

// 本地存储管理
const storage = {
    // 获取收藏的美食ID列表
    getFavorites: function() {
        const favorites = localStorage.getItem('foodFavorites');
        return favorites ? JSON.parse(favorites) : [];
    },
    
    // 添加收藏
    addFavorite: function(foodId) {
        const favorites = this.getFavorites();
        if (!favorites.includes(foodId)) {
            favorites.push(foodId);
            localStorage.setItem('foodFavorites', JSON.stringify(favorites));
        }
    },
    
    // 移除收藏
    removeFavorite: function(foodId) {
        let favorites = this.getFavorites();
        favorites = favorites.filter(id => id !== foodId);
        localStorage.setItem('foodFavorites', JSON.stringify(favorites));
    },
    
    // 检查是否已收藏
    isFavorite: function(foodId) {
        const favorites = this.getFavorites();
        return favorites.includes(foodId);
    }
};

// 页面初始化
document.addEventListener('DOMContentLoaded', function() {
    // 渲染城市卡片
    renderCities();
    
    // 渲染推荐美食
    renderRecommendedFoods();
    
    // 设置事件监听器
    setupEventListeners();
});

// 渲染城市卡片
function renderCities() {
    const cityGrid = document.getElementById('cityGrid');
    if (!cityGrid) return;
    
    cityGrid.innerHTML = data.cities.map(city => `
        <div class="city-card" onclick="viewCity(${city.id})">
            <img src="${city.image}" alt="${city.name}" class="city-img">
            <div class="city-info">
                <h3 class="city-name">${city.name}</h3>
                <p class="city-desc">${city.description}</p>
                <div class="city-tags">
                    ${city.popularFoods.map(food => `<span class="city-tag">${food}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// 渲染推荐美食
function renderRecommendedFoods() {
    const foodGrid = document.getElementById('recommendedFoods');
    if (!foodGrid) return;
    
    // 随机选择4个美食作为推荐
    const recommended = [...data.foods]
        .sort(() => Math.random() - 0.5)
        .slice(0, 4);
    
    foodGrid.innerHTML = recommended.map(food => {
        const city = data.cities.find(c => c.id === food.cityId);
        return `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}" class="food-img">
                <div class="food-info">
                    <div class="food-header">
                        <h3 class="food-name">${food.name}</h3>
                        <span class="food-price">${food.price}</span>
                    </div>
                    <p class="food-city"><i class="fas fa-map-marker-alt"></i> ${city.name}</p>
                    <p class="food-desc">${food.description.substring(0, 80)}...</p>
                    <div class="food-footer">
                        <div class="rating">
                            ${'★'.repeat(Math.floor(food.rating))}${'☆'.repeat(5-Math.floor(food.rating))}
                            <span>${food.rating}</span>
                        </div>
                        <button class="view-btn" onclick="showFoodDetails(${food.id}, event)">查看详情</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// 设置事件监听器
function setupEventListeners() {
    // 搜索功能
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') performSearch();
        });
    }
    
    // 分类点击
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterByCategory(category);
        });
    });
    
    // 关闭模态框
    document.querySelector('.close-modal')?.addEventListener('click', function() {
        document.getElementById('foodModal').style.display = 'none';
    });
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('foodModal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// 查看城市详情
function viewCity(cityId) {
    // 保存选择的城市到sessionStorage，然后在城市页面加载
    sessionStorage.setItem('selectedCity', cityId);
    window.location.href = 'cities.html';
}

// 显示美食详情
function showFoodDetails(foodId, event) {
    if (event) event.stopPropagation();
    
    const food = data.foods.find(f => f.id === foodId);
    if (!food) return;
    
    const city = data.cities.find(c => c.id === food.cityId);
    const isFavorite = storage.isFavorite(foodId);
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="food-detail">
            <div class="detail-header">
                <img src="${food.image}" alt="${food.name}" class="detail-img">
                <div class="detail-title">
                    <h2>${food.name}</h2>
                    <p><i class="fas fa-map-marker-alt"></i> ${city.name} · ${food.category}</p>
                </div>
            </div>
            
            <div class="detail-content">
                <div class="detail-section">
                    <h3><i class="fas fa-info-circle"></i> 美食介绍</h3>
                    <p>${food.description}</p>
                </div>
                
                <div class="detail-grid">
                    <div class="detail-item">
                        <h4><i class="fas fa-star"></i> 评分</h4>
                        <p class="detail-rating">${'★'.repeat(Math.floor(food.rating))}${'☆'.repeat(5-Math.floor(food.rating))} (${food.rating})</p>
                    </div>
                    
                    <div class="detail-item">
                        <h4><i class="fas fa-yen-sign"></i> 价格</h4>
                        <p>${food.price}</p>
                    </div>
                    
                    <div class="detail-item">
                        <h4><i class="fas fa-calendar-alt"></i> 最佳季节</h4>
                        <p>${food.bestSeason}</p>
                    </div>
                    
                    <div class="detail-item">
                        <h4><i class="fas fa-utensils"></i> 主要食材</h4>
                        <p>${food.ingredients.join('、')}</p>
                    </div>
                </div>
                
                <div class="detail-section">
                    <h3><i class="fas fa-store"></i> 推荐餐厅</h3>
                    <p><strong>${food.restaurant}</strong></p>
                    <p><i class="fas fa-map-pin"></i> ${food.address}</p>
                </div>
            </div>
            
            <div class="detail-actions">
                <button class="btn ${isFavorite ? 'btn-unfavorite' : 'btn-favorite'}" onclick="toggleFavorite(${foodId})">
                    <i class="fas fa-heart"></i> ${isFavorite ? '已收藏' : '加入收藏'}
                </button>
                <button class="btn btn-share" onclick="shareFood(${foodId})">
                    <i class="fas fa-share-alt"></i> 分享
                </button>
            </div>
        </div>
    `;
    
    document.getElementById('foodModal').style.display = 'block';
}

// 切换收藏状态
function toggleFavorite(foodId) {
    if (storage.isFavorite(foodId)) {
        storage.removeFavorite(foodId);
        alert('已从收藏中移除');
    } else {
        storage.addFavorite(foodId);
        alert('已添加到收藏');
    }
    
    // 刷新模态框中的收藏按钮
    showFoodDetails(foodId);
}

// 分享美食
function shareFood(foodId) {
    const food = data.foods.find(f => f.id === foodId);
    const city = data.cities.find(c => c.id === food.cityId);
    
    const shareText = `推荐你尝尝${city.name}的${food.name}！${food.description.substring(0, 50)}...`;
    
    if (navigator.share) {
        navigator.share({
            title: food.name,
            text: shareText
        });
    } else {
        // 复制到剪贴板
        navigator.clipboard.writeText(shareText).then(() => {
            alert('分享内容已复制到剪贴板！');
        });
    }
}

// 搜索功能
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const keyword = searchInput.value.trim().toLowerCase();
    if (!keyword) return;
    
    // 搜索美食
    const results = data.foods.filter(food => 
        food.name.toLowerCase().includes(keyword) ||
        food.description.toLowerCase().includes(keyword) ||
        food.ingredients.some(ing => ing.toLowerCase().includes(keyword))
    );
    
    // 搜索城市
    const cityResults = data.cities.filter(city => 
        city.name.toLowerCase().includes(keyword) ||
        city.description.toLowerCase().includes(keyword)
    );
    
    // 显示搜索结果
    showSearchResults(results, cityResults, keyword);
}

// 显示搜索结果
function showSearchResults(foodResults, cityResults, keyword) {
    const foodGrid = document.getElementById('recommendedFoods');
    if (!foodGrid) return;
    
    let html = '<h3>搜索结果</h3>';
    
    if (cityResults.length > 0) {
        html += '<h4>相关城市：</h4><div class="city-grid">';
        html += cityResults.map(city => `
            <div class="city-card" onclick="viewCity(${city.id})">
                <img src="${city.image}" alt="${city.name}" class="city-img">
                <div class="city-info">
                    <h3 class="city-name">${city.name}</h3>
                    <p class="city-desc">${city.description}</p>
                </div>
            </div>
        `).join('');
        html += '</div>';
    }
    
    if (foodResults.length > 0) {
        html += '<h4>相关美食：</h4><div class="food-grid">';
        html += foodResults.map(food => {
            const city = data.cities.find(c => c.id === food.cityId);
            return `
                <div class="food-card">
                    <img src="${food.image}" alt="${food.name}" class="food-img">
                    <div class="food-info">
                        <div class="food-header">
                            <h3 class="food-name">${food.name}</h3>
                            <span class="food-price">${food.price}</span>
                        </div>
                        <p class="food-city"><i class="fas fa-map-marker-alt"></i> ${city.name}</p>
                        <p class="food-desc">${food.description.substring(0, 80)}...</p>
                        <div class="food-footer">
                            <button class="view-btn" onclick="showFoodDetails(${food.id}, event)">查看详情</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        html += '</div>';
    }
    
    if (foodResults.length === 0 && cityResults.length === 0) {
        html = '<div class="no-results"><p>没有找到相关结果，请尝试其他关键词。</p></div>';
    }
    
    foodGrid.innerHTML = html;
}

// 按分类筛选
function filterByCategory(category) {
    const foodGrid = document.getElementById('recommendedFoods');
    if (!foodGrid) return;
    
    const filteredFoods = data.foods.filter(food => food.category === category);
    
    if (filteredFoods.length === 0) {
        foodGrid.innerHTML = `<div class="no-results"><p>没有找到${category}类美食。</p></div>`;
        return;
    }
    
    foodGrid.innerHTML = `
        <h3>${category}类美食</h3>
        <div class="food-grid">
            ${filteredFoods.map(food => {
                const city = data.cities.find(c => c.id === food.cityId);
                return `
                    <div class="food-card">
                        <img src="${food.image}" alt="${food.name}" class="food-img">
                        <div class="food-info">
                            <div class="food-header">
                                <h3 class="food-name">${food.name}</h3>
                                <span class="food-price">${food.price}</span>
                            </div>
                            <p class="food-city"><i class="fas fa-map-marker-alt"></i> ${city.name}</p>
                            <p class="food-desc">${food.description.substring(0, 80)}...</p>
                            <div class="food-footer">
                                <button class="view-btn" onclick="showFoodDetails(${food.id}, event)">查看详情</button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}