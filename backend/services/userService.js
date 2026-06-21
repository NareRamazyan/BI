const AppDataSource = require('../config/db');
const bcrypt = require('bcryptjs');

const userRepository = AppDataSource.getRepository("User");

exports.checkUserExists = async (email) => {
    const user = await userRepository.findOne({ where: { email } });
    return !!user;
};

exports.registerUser = async (login, email, pass) => {
    const existingUser = await userRepository.findOne({
        where: [
            { login: login },
            { email: email }
        ]
    });

    if (existingUser) {
        const error = new Error("Օգտատերը այս տվյալներով արդեն գոյություն ունի");
        error.status = 400; 
        throw error;
    }

    const saltRounds = 10;
    const hashedPass = await bcrypt.hash(pass, saltRounds);

    const newUser = userRepository.create({
        login: login,
        email: email,
        pass: hashedPass
    });

    return await userRepository.save(newUser);
};

exports.findUser = async (identifier, pass) => {
    const user = await userRepository.findOne({ 
        where: [
            { login: identifier }, 
            { email: identifier } 
        ] 
    });

    if (!user) {
        const error = new Error("Օգտատերը չի գտնվել");
        error.status = 401; 
        throw error;
    }

    const isMatch = await bcrypt.compare(pass, user.pass);
    
    if (!isMatch) {
        const error = new Error("Սխալ գաղտնաբառ");
        error.status = 401;
        throw error;
    }

    return { id: user.id, login: user.login, email: user.email };
};

exports.findUserById = async (id) => {
    const user = await userRepository.findOne({ where: { id } });
    return user;
};

exports.updateUser = async (id, updates) => {
    await userRepository.update(id, updates);
    const updatedUser = await userRepository.findOne({ where: { id } });
    return updatedUser;
};