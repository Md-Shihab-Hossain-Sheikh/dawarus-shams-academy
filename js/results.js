// ==========================================
// RESULTS SEARCH, GRADE CALCULATION & PDF
// ==========================================

// ডাটাবেসের ইংরেজি লেখাকে বাংলায় অনুবাদ করার ম্যাপ
const resultTranslations = {
    "Nursery": { bn: "শিশু শ্রেণি", en: "Nursery" },
    "Class One": { bn: "প্রথম শ্রেণি", en: "Class One" },
    "Class Two": { bn: "দ্বিতীয় শ্রেণি", en: "Class Two" },
    "Class Three": { bn: "তৃতীয় শ্রেণি", en: "Class Three" },
    "Class Four": { bn: "চতুর্থ শ্রেণি", en: "Class Four" },
    
    "1st Terminal": { bn: "১ম সাময়িক", en: "1st Terminal" },
    "2nd Terminal": { bn: "২য় সাময়িক", en: "2nd Terminal" },
    "Annual Exam": { bn: "বার্ষিক পরীক্ষা", en: "Annual Exam" },
    
    "Pass": { bn: "পাশ", en: "Pass" },
    "Fail": { bn: "ফেল", en: "Fail" },
    // বাংলা ডাটা থাকলেও যাতে কাজ করে
    "পাশ": { bn: "পাশ", en: "Pass" },
    "ফেল": { bn: "ফেল", en: "Fail" }
};

document.addEventListener("DOMContentLoaded", function () {
    const resultForm = document.getElementById("resultSearchForm");
    const loadingSpinner = document.getElementById("loadingSpinner");
    const errorMessage = document.getElementById("errorMessage");
    const resultContainer = document.getElementById("resultContainer");

    function getGrade(mark) {
        if (mark >= 80) return "A+";
        if (mark >= 70) return "A";
        if (mark >= 60) return "A-";
        if (mark >= 50) return "B";
        if (mark >= 40) return "C";
        if (mark >= 33) return "D";
        return "F";
    }

    if (resultForm) {
        resultForm.addEventListener("submit", async function (e) {
            e.preventDefault();

            // ফরম থেকে ইংরেজি ভ্যালু নেওয়া হচ্ছে
            const className = document.getElementById("searchClass").value;
            const examName = document.getElementById("searchExam").value;
            const year = document.getElementById("searchYear").value;
            const roll = document.getElementById("searchRoll").value.trim();
            const reg = document.getElementById("searchReg").value.trim();

            errorMessage.style.display = "none";
            resultContainer.style.display = "none";
            loadingSpinner.style.display = "block";

            try {
                // সুপাবেজ থেকে ডেটা খোঁজা (হুবহু ম্যাচ করতে হবে)
                const { data, error } = await window.db
                    .from('student_results')
                    .select('*')
                    .eq('class_name', className)
                    .eq('exam_name', examName)
                    .eq('year', year)
                    .eq('roll_number', roll)
                    .eq('registration_number', reg)
                    .single();

                loadingSpinner.style.display = "none";

                if (error || !data) {
                    errorMessage.style.display = "block";
                    console.error("Supabase Error:", error);
                    return;
                }

                // ডাটাবেস থেকে পাওয়া ইংরেজি লেখাকে বাংলা/ইংরেজি ফরম্যাটে নেওয়া
                const classData = resultTranslations[data.class_name] || { bn: data.class_name, en: data.class_name };
                const examData = resultTranslations[data.exam_name] || { bn: data.exam_name, en: data.exam_name };
                const statusData = resultTranslations[data.status] || { bn: data.status, en: data.status };

                // ডেটা সেট করার হেল্পার ফাংশন (যাতে ভাষা পরিবর্তন কাজ করে)
                const setData = (id, bnText, enText) => {
                    const el = document.getElementById(id);
                    if(el) {
                        el.textContent = bnText;
                        el.setAttribute('data-bn', bnText);
                        el.setAttribute('data-en', enText);
                    }
                };

                setData("resName", data.student_name, data.student_name); 
                setData("resClass", classData.bn, classData.en);
                setData("resExam", examData.bn, examData.en);
                setData("resYear", data.year, data.year);
                setData("resRoll", data.roll_number, data.roll_number);
                setData("resReg", data.registration_number, data.registration_number);
                setData("resGpa", data.gpa || "-", data.gpa || "-");
                setData("resStatus", statusData.bn, statusData.en);
                
                const statusElement = document.getElementById("resStatus");
                if(statusElement) {
                    statusElement.className = (data.status === "Pass" || data.status === "পাশ") ? "status-pass" : "status-fail";
                }

                // বিষয়ভিত্তিক নম্বর লোড করা
                const marksTableBody = document.getElementById("marksTableBody");
                marksTableBody.innerHTML = ""; 

                let totalMarks = 0;
                const subjects = [
                    { bn: "বাংলা", en: "Bangla", mark: data.bangla },
                    { bn: "ইংরেজি", en: "English", mark: data.english },
                    { bn: "গণিত", en: "Math", mark: data.math },
                    { bn: "ইসলাম শিক্ষা", en: "Islamic Studies", mark: data.islam },
                    { bn: "বিজ্ঞান", en: "Science", mark: data.science },
                    { bn: "সমাজ বিজ্ঞান", en: "Social Science", mark: data.social_science }
                ];

                subjects.forEach(sub => {
                    if (sub.mark !== null && sub.mark !== undefined) {
                        totalMarks += sub.mark;
                        const grade = getGrade(sub.mark);
                        
                        const row = `
                            <tr>
                                <td data-bn="${sub.bn}" data-en="${sub.en}">${sub.bn}</td>
                                <td>100</td>
                                <td>${sub.mark}</td>
                                <td><strong>${grade}</strong></td>
                            </tr>
                        `;
                        marksTableBody.innerHTML += row;
                    }
                });

                document.getElementById("resTotalMarks").textContent = totalMarks;

                resultContainer.style.display = "block";
                resultContainer.scrollIntoView({ behavior: 'smooth' });

                // ডেটা লোড হওয়ার পর কারেন্ট ল্যাঙ্গুয়েজ অ্যাপ্লাই করা
                if (window.setAcademyLanguage) {
                    const savedLang = localStorage.getItem("academy-lang") || "bn";
                    window.setAcademyLanguage(savedLang);
                }

            } catch (err) {
                loadingSpinner.style.display = "none";
                errorMessage.style.display = "block";
                console.error("Catch Error:", err);
            }
        });
    }
});

// পিডিএফ ডাউনলোড ফাংশন
function downloadPDF() {
    const element = document.getElementById('printableResult');
    const btn = document.getElementById('pdfDownloadBtn');
    const originalText = btn.innerHTML;

    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> পিডিএফ তৈরি হচ্ছে...';
    btn.disabled = true;

    element.classList.remove('animated-slide-up', 'animated-fade-in');
    element.style.opacity = '1';
    element.style.transform = 'none';

    const currentLang = localStorage.getItem("academy-lang") || "bn";
    const fileName = currentLang === "en" ? 'Result_Sheet_English.pdf' : 'Result_Sheet_Bangla.pdf';

    const opt = {
        margin:       10,
        filename:     fileName,
        image:        { type: 'jpeg', quality: 1 },
        html2canvas:  { scale: 2, useCORS: true, scrollY: 0 },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    setTimeout(function() {
        window.scrollTo(0, 0);
        html2pdf().set(opt).from(element).save().then(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            element.classList.add('animated-slide-up');
        }).catch((err) => {
            console.error("PDF Error:", err);
            btn.innerHTML = originalText;
            btn.disabled = false;
            alert("পিডিএফ তৈরি করতে সমস্যা হচ্ছে। আবার চেষ্টা করুন।");
        });
    }, 500); 
}
