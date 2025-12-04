import mongoose from "mongoose"
import validator from "validator"
const { Schema, model } = mongoose;

const studentSchema = new Schema({
	fullName: {
		type: String,
		required: true,
		maxLength: [20, "Max length 20 characters"],
		minLength: [8, "Min name length 8 character"]
	},
	sex : {
		type: String,
		enum: ["male", "female", "not specified"],
		default: "not specified",
		lowercase: true
	},
	photoURL : {
		type: String,
		default: "some default URL image link"
	},
	bloodGroup: {
		type: String,
		enum: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]
	},
	sportingHouse: {
		type: String,
		trim: true,
		lowercase: true,
	},
	currentClass : {
		type: String,
	},
	currentClassStatus: {
		type: String,
		enum: ["running", "absent", "promoted", "repeating"],
		default: "running"
	}



},
	{
	timestamps: true
	}
)
const Student = model("Student", studentSchema);
export default Student;
