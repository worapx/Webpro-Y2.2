const recipesData = [
    {
        id: 0,
        name: "บราวนี่",
        image: "/img/brownie.jpg",
        ingredients: [
            "แป้งสาลี 150 กรัม", "น้ำตาลทราย 200 กรัม", "น้ำมัน 150 ml", 
            "เกลือ 1/2 ช้อนชา", "ผงฟู 1 ช้อนชา", "ผงโกโก้ 40 กรัม", 
            "ไข่ไก่ 3 ฟอง", "กลิ่นวานิลลา 1 ช้อนชา"
        ],
        steps: [
            "นำน้ำตาลทรายกับไข่ตีรวมกันจนน้ำตาลละลายดี ใส่กลิ่นวนิลา เกลือ และน้ำมัน คนให้เข้ากัน",
            "นำของแห้งทั้งหมด (แป้ง, ผงฟู, โกโก้) มาร่อนใส่ในชามไข่ แล้วตะล่อมให้เข้ากัน",
            "ตั้งกระทะสี่เหลี่ยม ทาเนยให้ทั่ว เทเนื้อขนมลงไป ปิดฝาอบไฟอ่อนสุด 6 นาที",
            "เปิดฝาโรยหน้าด้วยอัลมอนด์หรือช็อกชิพ กลับด้าน อบต่ออีก 3 นาที",
            "นำออกมาพักให้เย็น ตัดเป็นชิ้นพอดีคำ พร้อมทาน"
        ]
    },
    {
        id: 1,
        name: "กล้วยบวชชี",
        image: "/img/kluay-buad-chee.jpg",
        ingredients: ["กล้วยน้ำว้า 1 หวี", "หัวกะทิ 1 ลิตร", "น้ำตาลปี๊บ 120 กรัม", "เกลือ 1/2 ช้อนชา", "ใบเตย 5 ใบ"],
        steps: [
            "ต้มกล้วยทั้งเปลือกในน้ำเดือดเพื่อล้างยาง ปอกเปลือกหั่นชิ้น",
            "ต้มกะทิพอร้อน ใส่ใบเตย กล้วย น้ำตาล เกลือ",
            "ต้มต่อไฟอ่อนจนน้ำตาลละลายและกะทิเข้าเนื้อกล้วย (ระวังอย่าให้กล้วยเละ)",
            "ตักใส่ถ้วยพร้อมเสิร์ฟ"
        ]
    },
    {
        id: 2,
        name: "แตงโมเกล็ดหิมะ",
        image: "/img/watermelon-1.jpg",
        ingredients: ["แตงโม 1 ลูก", "นมข้นหวาน", "ท็อปปิ้ง (เยลลี่, เกล็ดน้ำตาล)"],
        steps: [
            "หั่นเนื้อแตงโม แกะเมล็ดออก แช่ช่องฟรีซข้ามคืนจนแข็ง",
            "นำแตงโมแช่แข็งมาปั่นให้ละเอียดเป็นเกล็ด",
            "ตักใส่ถ้วย ราดนมข้นหวาน ตกแต่งด้วยท็อปปิ้ง"
        ]
    },
    {
        id: 3,
        name: "เค้กโอรีโอ้ (ไมโครเวฟ)",
        image: "/img/oreo-cake.jpg",
        ingredients: ["โอรีโอ้ 6 ชิ้น", "นมสดรสจืด (พอท่วม)"],
        steps: [
            "หักโอรีโอ้ใส่แก้ว เทนมสดลงไปให้พอท่วม",
            "รอสักพักให้โอรีโอ้นิ่ม แล้วใช้ช้อนบดให้เป็นเนื้อเดียวกัน",
            "เข้าไมโครเวฟไฟกลาง 1-2 นาที",
            "นำออกมาพักให้อุ่น พร้อมทาน"
        ]
    },
    {
        id: 4,
        name: "บลูเบอรี่ชีสพาย",
        image: "/img/blueberry-cheesecake-5.jpg",
        ingredients: ["แครกเกอร์ 2 แถว", "เนยจืดละลาย", "ครีมชีส 1 ก้อน", "โยเกิร์ต 2 ถ้วย", "นมข้นหวาน", "บลูเบอรี่กระป๋อง"],
        steps: [
            "บดแครกเกอร์ผสมเนยละลาย กรุลงถาดพิมพ์เป็นฐาน",
            "ตีครีมชีส โยเกิร์ต นมข้น น้ำมะนาว ให้เนียน",
            "เทครีมชีสลงบนฐานแครกเกอร์ ปาดให้เรียบ",
            "ราดซอสบลูเบอรี่ด้านบน แช่เย็นข้ามคืนก่อนทาน"
        ]
    },
    {
        id: 5,
        name: "สาคูเปียกข้าวโพด",
        image: "/img/saku.jpg",
        ingredients: ["สาคูเม็ดเล็ก", "ข้าวโพดต้มฝาน", "หัวกะทิ", "น้ำตาลทราย", "เกลือ"],
        steps: [
            "ล้างสาคู ต้มในน้ำเดือดจนเม็ดเริ่มใส (ตานก)",
            "ใส่น้ำตาลทรายและข้าวโพดต้ม คนให้เข้ากัน ตักพักไว้",
            "ต้มหัวกะทิใส่เกลือพอเค็มปะแล่ม สำหรับราดหน้า",
            "ตักสาคูใส่ถ้วย ราดกะทิ พร้อมเสิร์ฟ"
        ]
    }
];

const menuGrid = document.getElementById('menuGrid');
if (menuGrid) {
    recipesData.forEach(recipe => {
        menuGrid.innerHTML += `
            <div class="menu-card">
                <img src="${recipe.image}">
                <h3>${recipe.name}</h3>
                <a href="recipe_details.html?id=${recipe.id}" class="btn">ดูวิธีทำ</a>
            </div>`;
    });
}

const grid = document.getElementById('menu-grid');
if (grid) {
    recipesData.forEach(item => {
        grid.innerHTML += `
            <div class="card">
                <img src="${item.image}">
                <a href="recipe_details.html?id=${item.id}">${item.name}</a>
            </div>`;
    });
}

if (window.location.pathname.includes("details.html")) {
    const id = new URLSearchParams(window.location.search).get('id');
    const data = recipesData[id];
    if (data) {
        document.getElementById('food-name').innerText = data.name;
        document.getElementById('food-img').src = data.image;
        data.ingredients.forEach(ing => document.getElementById('ingredients').innerHTML += `<li>${ing}</li>`);
        data.steps.forEach(step => document.getElementById('howto').innerHTML += `<li>${step}</li>`);
    }
}