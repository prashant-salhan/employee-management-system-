import Activity from "../models/RecentActivity.js";

export const getRecentActivity = async (req, res) => {
  try {
    const activity = await Activity.find()
      .sort({ created_at: -1 })
      .limit(10);

    res.status(200).json(activity);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createActivity = async (message) => {
  try {
    const activity = new Activity({ message }); 
    await activity.save();
  } catch (err) {
    console.error('Error creating activity:', err);
  }
};