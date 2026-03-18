// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function() {
    // Get the dropdown element
    const dropdown = document.getElementById("courseDropdown");

    // Add onchange event listener
    dropdown.addEventListener("change", function() {
        const selectedValue = this.value;
        if (selectedValue) {
            alert("Selected Course: " + selectedValue);
        }
    });
});
