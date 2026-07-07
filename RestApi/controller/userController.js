import User from "../model/User.js";


// to get all users 
export const getUsers = async (req, res) =>{
    try{
        const getUsers = await User.find();
        res.status(200).json(getUsers);

    } catch(error){
        res.status(500).json({message: error.message});

    }
}


//to create user 
export const createUser = async(req, res) =>{
    try{
        const users = await User.create(req.body);
        res.status(201).json(users);

    } catch(error){
         res.status(500).json({message: error.message});


    }
}

// get user by id 
export const getUserById = async(req, res) =>{
    try{
        const users = await User.findById(req.params.id);

        if(!users){
            return res.status(404).json({message: "User not found"});
            
        }
        res.status(200).json(users);
    } catch(error){
         res.status(500).json({message: error.message});


    }
}

//update user 
export const updateUser = async(req, res) =>{
    try{
        const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
         req.body, 
         {
        new: true,
        runValidators: true,
      } );

        if(!updatedUser) {
            return res.status(404).json({message:"Usernot found"});
        }

        res.status(200).json(updatedUser);

    } catch(error){
         res.status(500).json({message: error.message});


    }
}


//delete the user 
export const deleteUser = async(req, res) =>{
    try{
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if(!deletedUser){
            return res.status(400).json({message:"User not found"});
        } 

        res.status(200).json(deletedUser);

    } catch(error){
         res.status(500).json({message: error.message});


    }
}

 

