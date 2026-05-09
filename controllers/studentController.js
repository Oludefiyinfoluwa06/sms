import { Student } from "../models/student.js";

export const createStudentProfile = async (req, res) => {
  const { name, email, age, dob, image, regNo, semester, department } = req.body;

  if (!name || !email || !age || !dob || !regNo || !semester || !department) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const student = await Student.create({
      name,
      email,
      age,
      dob,
      image,
      regNo,
      semester,
      department
    });
    return res
      .status(201)
      .json({
        message: 'Student profile created successfully',
        student,
      });
  } catch (error) {
    return res
      .status(500)
      .json({
        error: 'An error occurred while creating the student profile',
        details: error.message,
      });
  }
}

export const getStudentProfile = async (req, res) => {
  const { id } = req.params;

  try {
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json({ student });
  } catch (error) {
    return res.status(500).json({
      error: 'An error occurred while fetching the student profile',
      details: error.message,
    });
  }
}

export const updateStudentProfile = async (req, res) => {
  const { id } = req.params;
  const { name, email, age, dob, image, regNo, semester, department } = req.body;

  try {
    const student = await Student.findByIdAndUpdate(
      id,
      {
        name,
        email,
        age,
        dob,
        image,
        regNo,
        semester,
        department
      },
      { new: true }
    );
    if (!student) {
      return res
        .status(404)
        .json({ error: 'Student not found' });
    }
    return res
      .status(200)
      .json({
        message: 'Student profile updated successfully',
        student,
      });
  } catch (error) {
    return res
      .status(500)
      .json({
        error: 'An error occurred while updating the student profile',
        details: error.message,
      });
  }
}
