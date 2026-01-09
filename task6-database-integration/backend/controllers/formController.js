import Form from "../models/Form.js";

export const createForm = async (req, res) => {
  const form = await Form.create({
    userId: req.userId,
    data: req.body,
  });

  res.json({ message: "Form Data Saved", form });
};

export const getForms = async (req, res) => {
  const forms = await Form.find({ userId: req.userId });
  res.json(forms);
};
