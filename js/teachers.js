// ==========================================
// DYNAMIC TEACHERS LOADING FROM SUPABASE
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
    const teachersGrid = document.getElementById("teachersGrid");
    const loader = document.getElementById("teachersLoader");

    async function fetchTeachers() {
        try {
            // Supabase থেকে ডেটা আনা
            const { data, error } = await window.db
                .from('teachers')
                .select('*')
                .order('created_at', { ascending: true });

            // লোডার লুকানো
            if (loader) loader.style.display = "none";

            // যদি Supabase থেকে কোনো এরর আসে (যেমন RLS ব্লক করলে)
            if (error) {
                console.error("Supabase Error:", error);
                teachersGrid.innerHTML = `
                    <div class="empty-state">
                        <i class="fa-solid fa-triangle-exclamation" style="color:#dc2626;"></i>
                        <h3>ডেটা লোড করতে সমস্যা হচ্ছে</h3>
                        <p>Error: ${error.message}</p>
                    </div>
                `;
                return;
            }

            // যদি ডেটা খালি থাকে
            if (!data || data.length === 0) {
                teachersGrid.innerHTML = `
                    <div class="empty-state">
                        <i class="fa-solid fa-user-slash"></i>
                        <h3>কোনো শিক্ষকের তথ্য পাওয়া যায়নি</h3>
                        <p>ডাটাবেসে শিক্ষকদের তথ্য যুক্ত করা হলে এখানে দেখা যাবে।</p>
                    </div>
                `;
                return;
            }

            // ডেটা থাকলে কার্ড তৈরি
            teachersGrid.innerHTML = ""; 

            data.forEach((teacher, index) => {
                const imageUrl = teacher.image_url ? teacher.image_url : null;
                const delay = (index * 0.1).toFixed(1);

                const cardHTML = `
                    <div class="teacher-card animated-slide-up" style="animation-delay: ${delay}s; opacity: 0; animation-fill-mode: forwards;">
                        <div class="teacher-avatar">
                            ${imageUrl 
                                ? `<img src="${imageUrl}" alt="${teacher.name}">` 
                                : `<i class="fa-solid fa-user-tie"></i>`
                            }
                        </div>
                        <h3>${teacher.name}</h3>
                        <span class="teacher-role">${teacher.role}</span>
                    </div>
                `;
                teachersGrid.insertAdjacentHTML("beforeend", cardHTML);
            });

        } catch (err) {
            console.error("Catch Error:", err);
            if (loader) loader.style.display = "none";
            teachersGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-triangle-exclamation" style="color:#dc2626;"></i>
                    <h3>সার্ভারে সমস্যা হচ্ছে</h3>
                    <p>ইন্টারনেট কানেকশন চেক করুন।</p>
                </div>
            `;
        }
    }

    // ফাংশনটি রান করা
    if(teachersGrid) {
        fetchTeachers();
    }
});