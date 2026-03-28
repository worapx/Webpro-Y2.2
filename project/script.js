// ฐานข้อมูลสูตรอาหาร
const recipesData = [
    {
        id: 0,
        name: "บราวนี่",
        image: "https://acleanbake.com/wp-content/uploads/2020/09/DK6A1509-scaled.jpg",
        story: "บราวนี่มีตำนานเล่าขานว่าเกิดจากความบังเอิญของพ่อครัวที่ลืมใส่ผงฟูในเค้กช็อกโกแลต จนได้ออกมาเป็นขนมเนื้อแน่นหนึบที่เป็นเอกลักษณ์ กลายเป็นของหวานยอดฮิตทั่วโลก",
        ref: "https://cookpad.com/th/recipes/25209453",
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
        name: "เค้กกล้วยหอม",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBH2LPWv7C0AWMeEJo0WmV9CWymNG7iq3kcg&s",
        story: "เมนูคลาสสิกที่เกิดจากภูมิปัญญาในการถนอมอาหาร กล้วยสุกงอมเปลือกดำจะมีรสหวานจัดและกลิ่นหอมที่สุด เหมาะแก่การนำมาทำเค้กให้นุ่มชุ่มฉ่ำ",
        ref: "https://cookpad.com/th/recipes/25187958",
        ingredients: [
            "กล้วยหอมสุกงอม 3 ลูก", "ไข่ไก่ 2 ฟอง", "น้ำตาลทราย 120 กรัม",
            "แป้งเค้ก 200 กรัม", "ผงฟู 1 ช้อนชา", "เบกกิ้งโซดา 1/2 ช้อนชา",
            "นมสด 80 มล", "น้ำมันพืช 80 มล"
        ],
        steps: [
            "บดกล้วยหอมให้ละเอียด พักไว้ 5 นาที",
            "ตีไข่กับน้ำตาลจนขึ้นฟูเล็กน้อย เติมน้ำมัน นมสด กลิ่นวานิลลา",
            "ร่อนแป้ง ผงฟู เบกกิ้งโซดาใส่ลงไป คนเบาๆ แค่พอเข้ากัน",
            "เทใส่พิมพ์ โรยช็อกโกแลตชิป อบไฟ 170°C ประมาณ 25-30 นาที"
        ]
    },
    {
        id: 2,
        name: "บัวลอยไข่หวานสายรุ้ง",
        image: "https://i.ytimg.com/vi/55c1q4FtLh8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLABXu0kBxObKrWHvrI7wEtJFfKmBA",
        story: "ขนมไทยมงคลที่สื่อถึงความกลมเกลียว เสน่ห์อยู่ที่แป้งนุ่มหนึบในน้ำกะทิหอมมัน ประยุกต์ใช้สีสันสดใสเพิ่มความน่ารับประทาน",
        ref: "https://www.wongnai.com/recipes/thai-rice-balls-in-sweet-coconut-milk",
        ingredients: [
            "แป้งข้าวเหนียว 100 กรัม", "แป้งมัน 10 กรัม", "สีผสมอาหาร", 
            "กะทิ 4 ถ้วย", "น้ำตาลปี๊บ 100 กรัม", "ไข่ไก่ 2 ฟอง", "เนื้อมะพร้าวอ่อน"
        ],
        steps: [
            "ผสมแป้งข้าวเหนียว แป้งมัน และสีผสมอาหาร นวดกับน้ำจนปั้นได้",
            "ปั้นแป้งเป็นก้อนกลม ต้มในน้ำเดือดจนลอยตัว ตักพักในน้ำเย็น",
            "ต้มหางกะทิ ปรุงรสด้วยน้ำตาล เกลือ พอเดือดใส่ไข่ไก่ลงไปต้มจนสุก",
            "ใส่หัวกะทิและเม็ดบัวลอยที่ลวกแล้วลงไป ต้มต่อสักพักพร้อมเสิร์ฟ"
        ]
    },
    {
        id: 3,
        name: "กล้วยบวชชี",
        image: "https://f.ptcdn.info/159/061/000/pizvlx1yv4XE3oI6Vw5P-o.jpg",
        story: "ขนมหวานคู่ครัวไทย ดึงรสหวานธรรมชาติของกล้วยน้ำว้ามาตัดกับความเค็มมันของกะทิได้อย่างกลมกล่อม",
        ref: "https://www.wongnai.com/recipes/kluay-buad-chee",
        ingredients: ["กล้วยน้ำว้า 1 หวี", "หัวกะทิ 1 ลิตร", "น้ำตาลปี๊บ 120 กรัม", "เกลือ 1/2 ช้อนชา", "ใบเตย 5 ใบ"],
        steps: [
            "ต้มกล้วยทั้งเปลือกในน้ำเดือดเพื่อล้างยาง ปอกเปลือกหั่นชิ้น",
            "ต้มกะทิพอร้อน ใส่ใบเตย กล้วย น้ำตาล เกลือ",
            "ต้มต่อไฟอ่อนจนน้ำตาลละลายและกะทิเข้าเนื้อกล้วย (ระวังอย่าให้กล้วยเละ)",
            "ตักใส่ถ้วยพร้อมเสิร์ฟ"
        ]
    },
    {
        id: 4,
        name: "ขนมชั้น",
        image: "https://ideapunsuk.com/wp-content/uploads/2024/04/1-6-1024x945.jpg",
        story: "ขนมมงคล 9 ชนิด สื่อถึงการได้เลื่อนยศเลื่อนตำแหน่ง ต้องอาศัยความใจเย็นในการนึ่งทีละชั้น",
        ref: "https://www.wongnai.com/recipes/kanom-chan",
        ingredients: ["แป้งมัน 276 กรัม", "แป้งข้าวเจ้า 62 กรัม", "กะทิ 1.2 ลิตร", "น้ำใบเตย 300 มล.", "น้ำตาลทราย 200 กรัม"],
        steps: [
            "ผสมแป้งทุกชนิดเข้าด้วยกัน เติมกะทิและน้ำตาล คนให้ละลาย",
            "แบ่งแป้งเป็น 2 ส่วน ส่วนหนึ่งผสมน้ำใบเตย",
            "ตั้งซึ้งนึ่ง เทแป้งชั้นแรกลงพิมพ์ นึ่ง 5-8 นาทีจนสุก",
            "เทแป้งอีกสีทับลงไป นึ่งสลับชั้นไปเรื่อยๆ จนหมด พักให้เย็นก่อนตัด"
        ]
    },
    {
        id: 5,
        name: "แตงโมเกล็ดหิมะ",
        image: "https://img.kapook.com/u/surauch/cook1/watermalon-1.jpg",
        story: "เมนูคลายร้อนที่ดัดแปลงจากบิงซู ใช้ความหวานฉ่ำของแตงโมแช่แข็งมาปั่นจนละเอียดเป็นเกล็ดหิมะ",
        ref: "https://www.central.co.th/e-shopping/shaved-ice-recipes",
        ingredients: ["แตงโม 1 ลูก", "นมข้นหวาน", "ท็อปปิ้ง (เยลลี่, เกล็ดน้ำตาล)"],
        steps: [
            "หั่นเนื้อแตงโม แกะเมล็ดออก แช่ช่องฟรีซข้ามคืนจนแข็ง",
            "นำแตงโมแช่แข็งมาปั่นให้ละเอียดเป็นเกล็ด",
            "ตักใส่ถ้วย ราดนมข้นหวาน ตกแต่งด้วยท็อปปิ้ง"
        ]
    },
    {
        id: 6,
        name: "ทีรามิสุ (Tiramisu)",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgDE9n33wuB5wBGx4KXdFLqF0TgohtxceHHA&s",
        story: "ของหวานอิตาลีที่มีความหมายว่า 'Pick me up' หรือตื่นตัว จากคาเฟอีนในกาแฟเข้มข้นตัดกับครีมชีส",
        ref: "https://food.trueid.net/detail/rp5qGrOY6PLp",
        ingredients: ["เลดี้ฟิงเกอร์", "กาแฟสำเร็จรูป", "ผงโกโก้", "ไข่แดง 3 ฟอง", "ชีสมาสคาร์โปเน 250g", "วิปปิ้งครีม 250g"],
        steps: [
            "ตีไข่แดงกับน้ำตาลบนไอน้ำร้อนจนสุก ใส่ชีสมาสคาร์โปเนลงไปผสม",
            "ตีวิปปิ้งครีมให้ฟู แล้วตะล่อมผสมกับส่วนผสมชีส",
            "จุ่มเลดี้ฟิงเกอร์ในน้ำกาแฟเข้มข้น เรียงลงพิมพ์",
            "ปาดครีมทับ สลับชั้น แช่ตู้เย็น 1 ชม. โรยผงโกโก้ก่อนเสิร์ฟ"
        ]
    },
    {
        id: 7,
        name: "ชีสเค้ก (Jerry Cheesecake)",
        image: "https://image.makewebcdn.com/makeweb/m_1920x0/K5HN2G4Kq/howto/download.jpg",
        story: "ชีสเค้กรูปทรงเนยแข็งจากการ์ตูน Tom & Jerry เปลือกนอกเป็นไวท์ช็อกโกแลตกรอบ สอดไส้ครีมชีสนุ่ม",
        ref: "https://food.trueid.net/detail/1EMA0RQRP6dE",
        ingredients: ["ไวท์ช็อกโกแลต 200g", "ครีมชีส 100g", "วิปปิ้งครีม 100g", "สีผสมอาหารสีเหลือง", "แครกเกอร์บด"],
        steps: [
            "ละลายไวท์ช็อกผสมสีเหลือง ทาเคลือบพิมพ์ซิลิโคน แช่เย็นให้แข็ง",
            "ตีครีมชีสกับวิปปิ้งครีมให้เข้ากัน",
            "บีบครีมใส่พิมพ์ ใส่แครกเกอร์ตรงกลาง ปิดทับด้วยครีม",
            "ทาไวท์ช็อกปิดท้าย แช่เย็นจนเซ็ตตัว แกะออกจากพิมพ์"
        ]
    },
    {
        id: 8,
        name: "เค้กโอรีโอ้ (ไมโครเวฟ)",
        image: "https://whatgreatgrandmaate.com/wp-content/uploads/2024/01/oreo-mug-cake-sq.jpg",
        story: "เมนูขวัญใจเด็กหอ พิสูจน์ว่าแค่มีโอรีโอ้กับนมสดก็ทำเค้กเนื้อนุ่มฟูได้ในไมโครเวฟ",
        ref: "https://food.trueid.net/detail/VOonqmdaJDyj",
        ingredients: ["โอรีโอ้ 6 ชิ้น", "นมสดรสจืด (พอท่วม)"],
        steps: [
            "หักโอรีโอ้ใส่แก้ว เทนมสดลงไปให้พอท่วม",
            "รอสักพักให้โอรีโอ้นิ่ม แล้วใช้ช้อนบดให้เป็นเนื้อเดียวกัน",
            "เข้าไมโครเวฟไฟกลาง 1-2 นาที",
            "นำออกมาพักให้อุ่น พร้อมทาน"
        ]
    },
    {
        id: 9,
        name: "บลูเบอรี่ชีสพาย",
        image: "https://www.crazyforcrust.com/wp-content/uploads/2022/05/blueberry-cheesecake-5.jpg",
        story: "ราชินีขนมหวานแบบไม่ง้อเตาอบ (No-Bake) ครบรสเปรี้ยว หวาน เค็มมัน ใน 3 เลเยอร์",
        ref: "https://food.trueid.net/detail/3605z5XxWe0L",
        ingredients: ["แครกเกอร์ 2 แถว", "เนยจืดละลาย", "ครีมชีส 1 ก้อน", "โยเกิร์ต 2 ถ้วย", "นมข้นหวาน", "บลูเบอรี่กระป๋อง"],
        steps: [
            "บดแครกเกอร์ผสมเนยละลาย กรุลงถาดพิมพ์เป็นฐาน",
            "ตีครีมชีส โยเกิร์ต นมข้น น้ำมะนาว ให้เนียน",
            "เทครีมชีสลงบนฐานแครกเกอร์ ปาดให้เรียบ",
            "ราดซอสบลูเบอรี่ด้านบน แช่เย็นข้ามคืนก่อนทาน"
        ]
    },
    {
        id: 10,
        name: "สาคูเปียกข้าวโพด",
        image: "https://img-global.cpcdn.com/recipes/c34956ecad3775f4/680x781cq80/%E0%B8%A3%E0%B8%9B-%E0%B8%AB%E0%B8%A5%E0%B8%81-%E0%B8%82%E0%B8%AD%E0%B8%87-%E0%B8%AA%E0%B8%95%E0%B8%A3-%E0%B8%82%E0%B8%99%E0%B8%A1%E0%B8%AB%E0%B8%A7%E0%B8%B2%E0%B8%99%E0%B8%AA%E0%B8%B2%E0%B8%84%E0%B9%80%E0%B8%9B%E0%B8%A2%E0%B8%81%E0%B8%82%E0%B8%B2%E0%B8%A7%E0%B9%82%E0%B8%9E%E0%B8%94.jpg",
        story: "ขนมไทยที่เล่นกับ Texture ความหนึบของสาคูตัดกับความกรอบของข้าวโพด ราดกะทิเค็มมัน",
        ref: "https://www.wongnai.com/recipes/ugc/9a83f634218c4bdda712af0afa5d83b1",
        ingredients: ["สาคูเม็ดเล็ก", "ข้าวโพดต้มฝาน", "หัวกะทิ", "น้ำตาลทราย", "เกลือ"],
        steps: [
            "ล้างสาคู ต้มในน้ำเดือดจนเม็ดเริ่มใส (ตานก)",
            "ใส่น้ำตาลทรายและข้าวโพดต้ม คนให้เข้ากัน ตักพักไว้",
            "ต้มหัวกะทิใส่เกลือพอเค็มปะแล่ม สำหรับราดหน้า",
            "ตักสาคูใส่ถ้วย ราดกะทิ พร้อมเสิร์ฟ"
        ]
    }
];

// Home Page Script
// ฟังก์ชันเลื่อนเมนู ซ้าย-ขวา
function scrollMenu(direction) {
    const container = document.getElementById('menuSlider');
    if(container) {
        const scrollAmount = 320; // เลื่อนทีละ 320px
        if (direction === 1) {
            container.scrollLeft += scrollAmount;
        } else {
            container.scrollLeft -= scrollAmount;
        }
    }
}

// รีเซ็ต Dropdown เมื่อกด Back กลับมาหน้า Home
window.addEventListener('pageshow', function() {
    const dropdown = document.querySelector('.nav-dropdown');
    if(dropdown) dropdown.selectedIndex = 0;
});



if (window.location.pathname.includes("recipe_details.html")) {
    
    const urlParams = new URLSearchParams(window.location.search);
    const recipeId = parseInt(urlParams.get('id'));

    let currentStepIndex = 0;
    let currentRecipe = null;

    if (!isNaN(recipeId) && recipesData[recipeId]) {
        currentRecipe = recipesData[recipeId];
        loadRecipeData(currentRecipe);
    } else {
        document.getElementById("recipe-name").innerText = "ไม่พบเมนูที่คุณเลือก";
    }

    function loadRecipeData(data) {
        document.getElementById("recipe-name").innerText = data.name;
        document.getElementById("recipe-img").src = data.image;
        document.getElementById("recipe-story").innerText = data.story;
        document.getElementById("recipe-ref").href = data.ref;

        const ingList = document.getElementById("ingredient-list");
        ingList.innerHTML = "";
        data.ingredients.forEach(ing => {
            const li = document.createElement("li");
            li.innerText = ing;
            ingList.appendChild(li);
        });

        currentStepIndex = 0;
        updateStepDisplay();
    }

    window.changeStep = function(n) {
        currentStepIndex += n;
        updateStepDisplay();
    }

    function updateStepDisplay() {
        if (!currentRecipe) return;

        const steps = currentRecipe.steps;
        
        document.getElementById("step-count").innerText = `Step ${currentStepIndex + 1} / ${steps.length}`;
        document.getElementById("step-text").innerText = steps[currentStepIndex];

        document.getElementById("prev-btn").disabled = (currentStepIndex === 0);
        
        const nextBtn = document.getElementById("next-btn");
        if (currentStepIndex === steps.length - 1) {
            nextBtn.innerText = "🎉 เสร็จเรียบร้อย!";
            nextBtn.disabled = true;
            nextBtn.style.backgroundColor = "#4CAF50";
        } else {
            nextBtn.innerText = "ขั้นตอนถัดไป ❯";
            nextBtn.disabled = false;
            nextBtn.style.backgroundColor = "";
        }
    }
}