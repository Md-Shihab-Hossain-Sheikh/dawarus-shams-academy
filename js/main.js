// ==========================================
// MAIN JAVASCRIPT (UI Interactions)
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    function toggleSidebar() {
        if (sidebar && overlay) {
            sidebar.classList.toggle("open");
            overlay.classList.toggle("show");
        }
    }

    if (menuToggle) menuToggle.addEventListener("click", toggleSidebar);
    if (overlay) overlay.addEventListener("click", toggleSidebar);
});