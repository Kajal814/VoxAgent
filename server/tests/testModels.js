
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import connectDB from "../config/db.js";
import Appointment from "../models/Appointment.js";
import CallLog from "../models/CallLog.js";
import User from "../models/User.js";

dotenv.config();

const testModels = async () => {
  let appointment;
  let callLog;
  let user;

  try {
    await connectDB();

    console.log("\nStarting VoxAgent model tests...\n");

    // Test Appointment model
    appointment = await Appointment.create({
      patientName: "Test Patient",
      phone: "9000000001",
      email: "testpatient@example.com",
      appointmentDate: new Date(Date.now() + 86400000),
      timeSlot: "10:00 AM",
      reason: "Model testing",
    });

    console.log("Appointment model: PASSED");

    // Test CallLog model
    callLog = await CallLog.create({
      patientName: "Test Patient",
      phone: "9000000001",
      status: "Completed",
      duration: 120,
      transcript: "Test conversation with VoxAgent.",
      startedAt: new Date(),
      endedAt: new Date(),
    });

    console.log("CallLog model: PASSED");

    // Test User model and password hashing
    const testPassword = "VoxAgentTest@123";

    user = await User.create({
      name: "Test Supervisor",
      email: `test${Date.now()}@example.com`,
      password: testPassword,
      role: "supervisor",
    });

    const isPasswordHashed = user.password !== testPassword;

    const isPasswordValid = await bcrypt.compare(
      testPassword,
      user.password
    );

    if (!isPasswordHashed || !isPasswordValid) {
      throw new Error("Password hashing test failed");
    }

    console.log("User model: PASSED");
    console.log("Password hashing: PASSED");

  } catch (error) {
    console.error("Model testing failed:", error.message);
    process.exitCode = 1;

  } finally {
    if (appointment) {
      await Appointment.deleteOne({ _id: appointment._id });
    }

    if (callLog) {
      await CallLog.deleteOne({ _id: callLog._id });
    }

    if (user) {
      await User.deleteOne({ _id: user._id });
    }

    await mongoose.disconnect();

    console.log("\nTest records cleaned up.");
  }
};

testModels();
