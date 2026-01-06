import Task from "../models/Task.js";   

// ==================== GET TASKS BY EMPLOYEE ====================
export const getTasksByEmployee = async (req, res) => {
  try {
    const { empId } = req.params;   // Route param → /:empId
    console.log("Received empId:", empId);

    if (!empId) {
      return res.status(400).json({ message: "Employee ID is required" });
    }

    // Fetch tasks ONLY from tasks collection where employee_id matches
    const tasks = await Task.find({ employee_id: empId.trim() }).sort({ created_at: -1 });

    console.log(`Tasks found for ${empId}:`, tasks);

    return res.status(200).json(tasks); // Return tasks (could be empty array)
  } catch (err) {
    console.error("Error fetching tasks:", err);
    return res.status(500).json({ message: err.message });
  }
};

// ==================== UPDATE TASK STATUS ====================
export const updateTaskStatusByEmp = async (req, res) => {
  try {
    const { empId } = req.params;
    const { status } = req.body; // Only take status

    if (!status) return res.status(400).json({ message: "Status is required" });

    // Update only the 'status' field for all tasks of this employee
    const result = await Task.updateMany(
      { employee_id: empId.trim() },
      { $set: { status } }
    );

    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "No tasks found for this employee" });
    }

    res.json({ message: `Updated status for ${result.modifiedCount} task(s) of employee ${empId}` });
  } catch (err) {
    console.error("Error updating task status:", err);
    res.status(500).json({ message: err.message });
  }
};