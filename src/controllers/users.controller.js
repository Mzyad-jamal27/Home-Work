const User = require("../models/Users");

class UserController {

    getAllUsers = async (req, res) => {
        const users = await User.find().select("-__v");
        return res.status(200).json(users);
    }

    paginateUsers = async (req, res) => {
        const page = req._page;
        const limit = req._limit;

        const total = await User.countDocuments();
        const pages = Math.ceil(total / limit);
        const next = page < pages ;
        const prev = page > 1;

        const users = await User.find()
            .skip((page - 1) * limit)
            .limit(limit)
            .select("-__v");
        return res.status(200).json({
            total,
            pages,
            page,
            next,
            prev,
            users,
        });
    }

    getUserById = async (req, res) => {
        const { id } = req.params;
        const user = await User.findById(id).select("-__v");
        if (!user) {
            return res.status(404).json( "User not found");
        }
        return res.status(200).json(user);
    }

    createUser = async (req, res) => {
        const { name, age, address, phone, skills } = req.body;
        const user = await User.create({ name, age, address, phone, skills });
        return res.status(201).json(user);
    }

    updateUser = async (req, res) => {
        const { id } = req.params;
        const { name, age, address, phone, skills } = req.body;
        const user = await User.findByIdAndUpdate(id, { name, age, address, phone, skills }, { new: true });
        await user.save();
        return res.status(200).json(user);
    }

    removeUser = async (req, res) => {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);

        if (!user) {
        return res.status(404).json( "User not found");
                }

        await User.findByIdAndDelete(id);
        return res.status(204).json();
   }
}

module.exports = new UserController();