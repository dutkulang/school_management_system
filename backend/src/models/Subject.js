import mongoose from "mongoose"
const { Schema, model ) = mongoose;

const subjectSchema = new Schema({
	name: {
		type: String,
		required: true,
		trim: true,
	},
	code: {
		type: String,
		unique: true
	},
	classes: {
		type: String,
		default: "an array of classes that study the subject"
	}
}, 
	{
		timestamps: true
	}
)

const Subject = model("Subject", subjectSchema)
export default Subject;

