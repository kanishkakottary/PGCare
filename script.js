const complaintForm = document.getElementById("complaintForm");
const complaintList = document.getElementById("complaintList");

const searchComplaint = document.getElementById("searchComplaint");
function displayComplaints(complaintsToDisplay) {
    if (complaintsToDisplay.length === 0) {
        complaintList.innerHTML = "<p>No complaints found.</p>";
        return;
    }

    complaintList.innerHTML = "";

    complaintsToDisplay.forEach(function(complaint) {
        complaintList.innerHTML += `
            <h3>${complaint.category} Complaint</h3>
            <p><strong>Resident:</strong> ${complaint.residentName}</p>
            <p><strong>Room Number:</strong> ${complaint.roomNumber}</p>
            <p><strong>Contact:</strong> ${complaint.contact}</p>
            <p><strong>Description:</strong> ${complaint.description}</p>
            <p><strong>Date:</strong> ${complaint.date}</p>
            <p><strong>Priority:</strong> ${complaint.priority}</p>
            <p>
    <strong>Status:</strong>
    <select onchange="updateStatus('${complaint.roomNumber}', this.value)">
        <option value="Pending" ${complaint.status === "Pending" ? "selected" : ""}>Pending</option>
        <option value="In Progress" ${complaint.status === "In Progress" ? "selected" : ""}>In Progress</option>
        <option value="Resolved" ${complaint.status === "Resolved" ? "selected" : ""}>Resolved</option>
    </select>
</p>
            <button onclick="deleteComplaint('${complaint.roomNumber}')"> Delete</button>
            <hr>
        `;
    });
}
let complaints = [];
searchComplaint.addEventListener('input', function() {
    const searchText = searchComplaint.value.toLowerCase();

    const filteredComplaints = complaints.filter(function(complaint) {
        return complaint.category.toLowerCase().includes(searchText) ||
               complaint.description.toLowerCase().includes(searchText);
    });
    displayComplaints(filteredComplaints);
});
complaintForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const residentName = document.getElementById("residentName").value;
    const roomNumber = document.getElementById("roomNumber").value;
    const contact = document.getElementById("contact").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;
    const date = document.getElementById("date").value;
    const priority = document.getElementById("priority").value;

    if (residentName === "" ||roomNumber === "" ||contact === "" ||category === "" ||description === "" ||date === "" ||priority === "") {
        alert("Please fill in all the fields.");
        return;
    }

    const complaint = {
        residentName: residentName,
        roomNumber: roomNumber,
        contact: contact,
        category: category,
        description: description,
        date: date,
        priority: priority,
        status: "Pending"
    };

    complaints.push(complaint);

    displayComplaints(complaints);

    console.log(complaint);

    alert('Complaint submitted successfully!');
});
function deleteComplaint(roomNumber) {
    complaints = complaints.filter(function(complaint) {
        return complaint.roomNumber !== roomNumber;
    });
    displayComplaints(complaints);
}
function updateStatus(roomNumber, newStatus) {
    console.log(roomNumber, newStatus);

    const complaint = complaints.find(function(complaint) {
        return complaint.roomNumber === roomNumber;
    });

    if (complaint) {
        complaint.status = newStatus;
    }

    displayComplaints(complaints);
}