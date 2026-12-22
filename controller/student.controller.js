import studentModel from "../model/student.model.js";
import HttpError from "../middleware/HttpError.js";

// 1.register student
const registerStudent = async (req, res, next) => {
  try {
    const { name, lastName, email, course, phoneNumber } = req.body;

    const student = {
      name,
      lastName,
      email,
      grId: new Date().getTime(),
      course,
      phoneNumber,
    };

    const newStudent = new studentModel(student);

    await newStudent.save();

    res.status(201).json({
      success: true,
      message: "student data added successfully",
      newStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

// 2. Add Student
const add = async (req, res, next) => {
  try {
    const { name, lastName, email, course, phoneNumber } = req.body;

    const newStudent = await studentModel.create({
      name,
      lastName,
      email,
      grId: new Date().getTime(),
      course,
      phoneNumber,
    });

    res.status(201).json({
      success: true,
      message: "Student added successfully",
      newStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

// 3. Get All Students
const allStudents = async (req, res, next) => {
  try {
    const studentList = await studentModel.find({});

    if (studentList.length === 0) {
      return next(new HttpError("Student data not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Student data fetched successfully",
      studentList,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

// 4. Get Student By ID
const getById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const student = await studentModel.findById(id);

    if (!student) {
      return next(new HttpError("Student not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Student found successfully",
      student,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

// 5. Delete Student By ID
const studentDeleteById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const student = await studentModel.findByIdAndDelete(id);

    if (!student) {
      return next(new HttpError("Student not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      student,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

// 6. Delete All Students
const deleteAll = async (req, res, next) => {
  try {
    const result = await studentModel.deleteMany({});

    res.status(200).json({
      success: true,
      message: "Student list deleted successfully",
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

// 7. Update Student (PUT-style full update)
const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    const updatedStudent = await studentModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedStudent) {
      return next(new HttpError("Student not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      updatedStudent,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

// 8. Manual Update (PATCH)
const manualUpdate = async (req, res, next) => {
  try {
    const { id } = req.params;

    const studentUpdate = await studentModel.findById(id);

    if (!studentUpdate) {
      return next(new HttpError("Student not found", 404));
    }

    const update = Object.keys(req.body);

    const allowedField = ["name", "lastName", "email", "course", "phoneNumber"];

    if (update.length === 0) {
      return next(new HttpError("Please provide fields to update", 400));
    }

    const isValidUpdates = update.every((field) =>
      allowedField.includes(field),
    );

    if (!isValidUpdates) {
      return next(new HttpError("Only allowed fields can be updated", 400));
    }

    update.forEach((field) => {
      studentUpdate[field] = req.body[field];
    });

    await studentUpdate.save();

    res.status(200).json({
      success: true,
      message: "Student data updated successfully",
      studentUpdate,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
};

export default {
  registerStudent,
  add,
  allStudents,
  getById,
  studentDeleteById,
  deleteAll,
  updateStudent,
  manualUpdate,
};
