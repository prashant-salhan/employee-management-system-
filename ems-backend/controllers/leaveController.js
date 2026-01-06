import Leave from "../models/Leave.js";

// Employee applies for leave
export const applyLeave = async (req, res) => {
  try {
    const lv = new Leave(req.body);
    await lv.save();
    res.status(201).json(lv);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all leaves (Admin)
export const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find();

    console.log("Leaves found:", leaves);

    const formattedLeaves = leaves.map((lv) => ({
      _id: lv._id,
      employee_id: lv.employee_id,  // STRING
      type: lv.leave_type,
      from: lv.from_date
        ? lv.from_date.toISOString().split("T")[0]
        : "",
      to: lv.to_date
        ? lv.to_date.toISOString().split("T")[0]
        : "",
      days:
        lv.from_date && lv.to_date
          ? Math.ceil(
              (lv.to_date - lv.from_date) /
              (1000 * 60 * 60 * 24)
            ) + 1
          : 0,
      status: lv.status,
      reason: lv.reason,
    }));

    res.json(formattedLeaves);
  } catch (err) {
    console.error("GET LEAVES ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// Approve leave
export const approveLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: "Leave not found" });

    leave.status = "Approved";
    await leave.save();

    res.json({ message: "Leave approved", leave });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Reject leave
export const rejectLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: "Leave not found" });

    leave.status = "Rejected";
    await leave.save();

    res.json({ message: "Leave rejected", leave });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
