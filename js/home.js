// js/home.js

document.addEventListener("DOMContentLoaded", function () {
    const homeTeachersGrid = document.getElementById("homeTeachersGrid");
    const loader = document.getElementById("homeTeachersLoader");

    if (!homeTeachersGrid) return;

    async function fetchHomeTeachers() {
        try {
            // Supabase থেকে সর্বোচ্চ ৬ জন শিক্ষকের ডেটা আনা
            const { data, error } = await window.db
                .from('teachers')
                .select('*')
                .order('created_at', { ascending: true })
                .limit(6); 

            if (loader) loader.style.display = "none";

            if (error || !data || data.length === 0) {
                homeTeachersGrid.innerHTML = `<p style="text-align:center; width:100%; grid-column: 1/-1;">কোনো শিক্ষকের তথ্য পাওয়া যায়নি।</p>`;
                return;
            }

            homeTeachersGrid.innerHTML = "";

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
                        <h3 data-bn="${teacher.name}" data-en="${teacher.name}">${teacher.name}</h3>
                        <span class="teacher-role" data-bn="${teacher.role}" data-en="${teacher.role}">${teacher.role}</span>
                    </div>
                `;
                homeTeachersGrid.insertAdjacentHTML("beforeend", cardHTML);
            });

        } catch (err) {
            console.error("Catch Error:", err);
            if (loader) loader.style.display = "none";
        }
    }

    fetchHomeTeachers();
});
