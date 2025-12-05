export function login(request, response){
	try{
		response.status(200).json(
			{
				message: "Login successful"
			}
		)
	} 
	catch(error){
		response.status(400).json(
			{
			error: error.message
			}
		)
	}
}

export function signup(request, response){
	try{
		response.status(200).json(
			{
				message: "signup successful"
			}
		)
	} 
	catch(error){
		response.status(400).json(
			{
			error: error.message
			}
		)
	}
}

export function resetPassword(request, response){
	try{
		response.status(200).json(
			{
				message: "password reset successful"
			}
		)
	} 
	catch(error){
		response.status(400).json(
			{
			error: error.message
			}
		)
	}
}
