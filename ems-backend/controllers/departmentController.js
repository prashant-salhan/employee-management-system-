import Department from "../models/Department.js";

export const createDepartment = async (req, res) => {
  try {
    const d = new Department({
      department_name: req.body.department_name,
      manager_name: req.body.manager_name,
      description: req.body.description,
    });

    await d.save();
    res.status(201).json(d);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getDepartments = async (req, res) => {
  try {
    const list = await Department.find();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// DELETE department
export const deleteDepartment = async (req, res) => {
  try {
    const dept = await Department.findByIdAndDelete(req.params.id);

    if (!dept) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.json({ message: "Department deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
