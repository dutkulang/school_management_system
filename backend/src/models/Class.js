import mongoose from "mongoose";
const { Schema, model } = mongoose;

const classSchema = new Schema({
	name: {
		type: String,
		required: true,
		lowercase: true,
		trim: true
	},
	stream: {
		type: String,
		trim: true
		lowercase: true,
	},
	teacher: {
		type: String,
		default: "class teacher name"
	}
},
	{
		timestamps: true
	}
)

const Class = model("Class", classSchema)
export default Class;
