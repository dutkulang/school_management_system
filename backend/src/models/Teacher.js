import mongoose from "mongoose"
import validator from "validator"
const { Schema, model } = mongoose;

const teacherSchema = new Schema({
	fullName: {
		type: String,
		required: true,
		maxLength: [20, "Max length 20 characters"],
		minLength: [8, "Min name length 8 character"]
	},
	role: {
		type: String,
		enum: ["student", "teacher", "bursar", "admin", "super-admin"],
		default: "student",
	},
	email: {
		type: String,
		trim: true,
		lowercase: true,
		validate(value){
			if(!validator.isEmail(value)){
				throw new Error("Invalid email")
			}
		}
	}
},
	{
	timestamps: true
	}
)
const Teacher = model("Teacher", teacherSchema)
export default Teacher;
