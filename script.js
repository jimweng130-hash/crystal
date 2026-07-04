document.addEventListener("DOMContentLoaded", () => {
    
    // --- 核心組件宣告 ---
    const navLinks = document.querySelectorAll(".nav-link, .logo, .btn-primary");
    const sections = document.querySelectorAll(".page-section");
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioItems = document.querySelectorAll(".portfolio-item");
    const contactForm = document.getElementById("contactForm");
    const toast = document.getElementById("toast");

    // ==========================================================================
    // 1. 單頁面路由控制 (SPA Section Switcher)
    // ==========================================================================
    function switchPage(targetId) {
        // 去除標籤前綴 # 符號
        const cleanId = targetId.replace("#", "");
        const targetSection = document.getElementById(cleanId);

        if (targetSection) {
            // 清除現有狀態
            sections.forEach(sec => sec.classList.remove("active"));
            navLinks.forEach(link => link.classList.remove("active"));

            // 啟用目標區塊
            targetSection.classList.add("active");
            
            // 同步導覽列高亮
            const activeLink = document.querySelector(`.nav-link[data-target="${cleanId}"]`);
            if (activeLink) activeLink.classList.add("active");

            // 視窗平滑滾動至頂端
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }

    // 綁定所有導航連結點擊事件
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");
            if (targetId && targetId.startsWith("#")) {
                e.preventDefault();
                switchPage(targetId);
                
                // 行動端點擊連結後自動收起選單
                navMenu.classList.remove("open");
                hamburger.classList.remove("toggle");
            }
        });
    });

    // 攔截網頁初次加載的 Hash 錨點
    if (window.location.hash) {
        switchPage(window.location.hash);
    }

    // ==========================================================================
    // 2. 行動端漢堡選單控制 (Mobile Hamburger Drawer)
    // ==========================================================================
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        
        // 漢堡按鈕本身的變形動畫效果
        hamburger.classList.toggle("toggle");
    });

    // ==========================================================================
    // 3. 晶礦展飾即時分類篩選 (Portfolio Filter System)
    // ==========================================================================
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // 切換按鈕高亮狀態
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            portfolioItems.forEach(item => {
                const category = item.getAttribute("data-category");
                
                if (filterValue === "all" || category === filterValue) {
                    item.style.display = "block";
                    // 延遲重設不透明度，創造優雅淡入動畫
                    setTimeout(() => { item.style.opacity = "1"; }, 50);
                } else {
                    item.style.opacity = "0";
                    item.style.display = "none";
                }
            });
        });
    });

    // ==========================================================================
    // 4. 聯絡表單模擬送出 (Contact Form Simulation)
    // ==========================================================================
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault(); // 阻止表單實際跳轉重整

            // 觸發自定義彈窗通知
            toast.classList.add("show");
            contactForm.reset(); // 清空表單欄位

            // 3秒後自動收回通知彈窗
            setTimeout(() => {
                toast.classList.remove("show");
            }, 3000);
        });
    }
});
