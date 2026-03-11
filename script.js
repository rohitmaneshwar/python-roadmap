// Initialize Animate on Scroll (AOS)
AOS.init({
    once: true,
    offset: 50,
    duration: 600,
});

// Function to load external HTML files (Modals)
function loadModal(url) {
    fetch(url)
        .then(response => response.text())
        .then(data => {
            // Container me data add kar do
            document.getElementById('all-modals-container').innerHTML += data;
        })
        .catch(error => console.error('Error loading modal:', error));
}

// Jab page load ho, tab modals ko fetch kar lo
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // PHASE 1: PYTHON FUNDAMENTALS
    // ==========================================

    // Card 1: Getting Started
    loadModal('modals/phase1/card1_getting_started/install_modal.html');
    loadModal('modals/phase1/card1_getting_started/syntax_modal.html');
    loadModal('modals/phase1/card1_getting_started/variables_modal.html');
    loadModal('modals/phase1/card1_getting_started/io_modal.html');

    // Card 2: Data Types & Operators
    loadModal('modals/phase1/card2_data_types/datatypes_modal.html');
    loadModal('modals/phase1/card2_data_types/casting_modal.html');
    loadModal('modals/phase1/card2_data_types/string_formatting_modal.html');
    loadModal('modals/phase1/card2_data_types/operators_modal.html');

    // Card 3: Data Structures
    loadModal('modals/phase1/card3_data_structures/lists_modal.html');
    loadModal('modals/phase1/card3_data_structures/tuples_modal.html');
    loadModal('modals/phase1/card3_data_structures/sets_modal.html');
    loadModal('modals/phase1/card3_data_structures/dicts_modal.html');

    // Beginner Projects
    loadModal('modals/phase1/projects/madlibs_modal.html');
    loadModal('modals/phase1/projects/guess_number_modal.html');
    loadModal('modals/phase1/projects/calculator_modal.html');
    loadModal('modals/phase1/projects/rps_modal.html');
    loadModal('modals/phase1/projects/password_gen_modal.html');

    // ==========================================
    // PHASE 2: INTERMEDIATE PYTHON 
    // ==========================================

    // Card 1: Object-Oriented (OOP)
    loadModal('modals/phase2/card1_oop/classes_objects_modal.html');
    loadModal('modals/phase2/card1_oop/init_method_modal.html');
    loadModal('modals/phase2/card1_oop/inheritance_poly_modal.html');
    loadModal('modals/phase2/card1_oop/encapsulation_modal.html');

    // Card 2: File & Error Handling
    loadModal('modals/phase2/File_&_Error_Handling/reading_writing_modal.html');
    loadModal('modals/phase2/File_&_Error_Handling/context_managers_modal.html');
    loadModal('modals/phase2/File_&_Error_Handling/try_except_modal.html');
    loadModal('modals/phase2/File_&_Error_Handling/custom_exceptions_modal.html');

    // Card 3: Modules & Ecosystem
    loadModal('modals/phase2/Modules_&_Ecosystem/built_in_modules_modal.html');
    loadModal('modals/phase2/Modules_&_Ecosystem/json_apis_modal.html');
    loadModal('modals/phase2/Modules_&_Ecosystem/regex_modal.html');
    loadModal('modals/phase2/Modules_&_Ecosystem/venv_pip_modal.html');

    // Intermediate Projects (Phase 2)
    loadModal('modals/phase2/projects/weather_app_modal.html');
    loadModal('modals/phase2/projects/expense_tracker_modal.html');
    loadModal('modals/phase2/projects/todo_list_modal.html');
    loadModal('modals/phase2/projects/tic_tac_toe_modal.html');

    // ==========================================
    // PHASE 3: ADVANCED PYTHON & CAREER
    // ==========================================

    // Card 1: Advanced Python Concepts
    loadModal('modals/phase3/card1_advanced/decorators_modal.html');
    loadModal('modals/phase3/card1_advanced/generators_modal.html');
    loadModal('modals/phase3/card1_advanced/multithreading_modal.html');
    loadModal('modals/phase3/card1_advanced/asyncio_modal.html');
    loadModal('modals/phase3/card1_advanced/memory_modal.html');

    // Card 2: Web & Data Frameworks
    loadModal('modals/phase3/card2_frameworks/web_frameworks_modal.html');
    loadModal('modals/phase3/card2_frameworks/data_science_modal.html');
    loadModal('modals/phase3/card2_frameworks/machine_learning_modal.html');
    loadModal('modals/phase3/card2_frameworks/databases_modal.html');

    // Advanced Projects (Phase 3)
    loadModal('modals/phase3/projects/blog_modal.html');
    loadModal('modals/phase3/projects/chat_app_modal.html');
    loadModal('modals/phase3/projects/scraper_modal.html');
    loadModal('modals/phase3/projects/ml_project_modal.html');





});