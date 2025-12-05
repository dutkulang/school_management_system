import bcrypt from "bcrypt"

export async function passwordHash(password, salt = 10){
	return await bcrypt.hash(password, salt)
}
export async function ComparePasswordHash(password, hash) {
	return bcrypt.compare(password, hash)
}
