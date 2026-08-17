const express = require("express");

const app = express();

let complaints = [];

app.use(express.json());

app.post("/complaints", (req, res) => {
    const complaint = req.body;

    complaints.push(complaint);

    res.json({
        message: "Complaint received successfully!",
        complaint: complaint
    });
});

app.get("/complaints", (req, res) => {
    res.json(complaints);
});

app.get("/", (req, res) => {
    res.send("PGCare Backend is running!");
});
app.put("/complaints/:roomNumber", (req, res) => {
    const roomNumber = req.params.roomNumber;
    const newStatus = req.body.status;

    const complaint = complaints.find(function(complaint) {
        return complaint.roomNumber === roomNumber;
    });

    if (!complaint) {
        return res.status(404).json({
            message: "Complaint not found"
        });
    }

    complaint.status = newStatus;

    res.json({
        message: "Complaint status updated successfully!",
        complaint: complaint
    });
});
app.delete("/complaints/:roomNumber", (req, res) => {
    const roomNumber = req.params.roomNumber;

    const complaintIndex = complaints.findIndex(function(complaint) {
        return complaint.roomNumber === roomNumber;
    });

    if (complaintIndex === -1) {
        return res.status(404).json({
            message: "Complaint not found"
        });
    }

    const deletedComplaint = complaints.splice(complaintIndex, 1);

    res.json({
        message: "Complaint deleted successfully!",
        complaint: deletedComplaint[0]
    });
});
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});