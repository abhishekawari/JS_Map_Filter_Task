// Array of student objects
const students = [
    {
        name: "Abhishek Awari",
        marks: 85,
        class: "TY AIDS",
        address: "Mumbai, Maharashtra"
    },
    {
        name: "Rahul Sharma",
        marks: 78,
        class: "TY AIDS",
        address: "Thane, Maharashtra"
    },
    {
        name: "Priya Patil",
        marks: 92,
        class: "SY AIDS",
        address: "Pune, Maharashtra"
    },
    {
        name: "Sneha Joshi",
        marks: 88,
        class: "TY AIDS",
        address: "Navi Mumbai"
    },
    {
        name: "Amit Kumar",
        marks: 72,
        class: "SY AIDS",
        address: "Nashik, Maharashtra"
    },
    {
        name: "Neha Deshmukh",
        marks: 95,
        class: "TY AIDS",
        address: "Mumbai, Maharashtra"
    }
];

// Function to display student cards
function displayStudents(studentList) {

    const container = document.getElementById("studentContainer");
    const noResults = document.getElementById("noResults");

    // Use map() to create student cards
    const cards = studentList.map(student => {

        return `
            <div class="student-card">
                <h2>${student.name}</h2>
                <p><strong>Marks:</strong> ${student.marks}</p>
                <p><strong>Class:</strong> ${student.class}</p>
                <p><strong>Address:</strong> ${student.address}</p>
            </div>
        `;
    });

    container.innerHTML = cards.join("");

    noResults.style.display =
        studentList.length === 0 ? "block" : "none";
}

// Display all students initially
displayStudents(students);

// Search functionality
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase();

    // Use filter() to search students by name
    const filteredStudents = students.filter(student => {

        return student.name.toLowerCase().includes(searchText);

    });

    // Display filtered student records
    displayStudents(filteredStudents);
});