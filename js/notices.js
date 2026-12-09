document.addEventListener("DOMContentLoaded", function () {
    const noticeContainer = document.getElementById("noticeContainer");
    
    if (!noticeContainer) return; // যদি এই পেজে নোটিশ কন্টেইনার না থাকে

    async function fetchNotices() {
        try {
            const { data, error } = await window.db
                .from('notices')
                .select('*')
                .order('created_at', { ascending: false });

            if (error || !data || data.length === 0) {
                noticeContainer.innerHTML = `<p style="text-align:center; color:var(--text-muted);" data-bn="কোনো নোটিশ পাওয়া যায়নি।" data-en="No notices found.">কোনো নোটিশ পাওয়া যায়নি।</p>`;
                return;
            }

            noticeContainer.innerHTML = "";

            data.forEach((notice, index) => {
                // ডেট না থাকলে আজকের তারিখ দেখাবে
                const date = notice.created_at ? new Date(notice.created_at) : new Date();
                const day = date.getDate();
                const month = date.toLocaleString('default', { month: 'short' });
                const year = date.getFullYear();

                const titleBn = notice.title || "";
                const titleEn = notice.title_en || notice.title || "";
                const contentBn = notice.content || "";
                const contentEn = notice.content_en || notice.content || "";

                const cardHTML = `
                    <article class="notice-card animated-slide-up" style="animation-delay: ${index * 0.1}s; opacity: 0; animation-fill-mode: forwards;">
                        <div class="notice-date-box">
                            <strong>${day}</strong>
                            <span data-bn="${month}" data-en="${month}">${month}</span>
                        </div>
                        <div>
                            <h3 style="color: var(--primary-dark); font-size: 18px; margin-bottom: 8px;" data-bn="${titleBn}" data-en="${titleEn}">${titleBn}</h3>
                            <p style="color: var(--text-muted); font-size: 14.5px;" data-bn="${contentBn}" data-en="${contentEn}">${contentBn}</p>
                        </div>
                    </article>
                `;
                noticeContainer.insertAdjacentHTML("beforeend", cardHTML);
            });

            if (window.setAcademyLanguage) {
                const savedLang = localStorage.getItem("academy-lang") || "bn";
                window.setAcademyLanguage(savedLang);
            }

        } catch (err) {
            console.error("Error fetching notices:", err);
        }
    }

    fetchNotices();
});