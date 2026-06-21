const userService = require('../services/userService');
const emailService = require('../services/emailService');
const jwt = require('jsonwebtoken');
const { generateOTP } = require('../utils/helper'); 
const { OTP_EXPIRY_MINUTES, TOKEN_EXPIRY } = require('../utils/constants');
const redisClient = require('../utils/redisClient'); 

const SECRET_KEY = process.env.SECRET_KEY;

exports.register = async (req, res, next) => {
    try {
        const { login, email, pass } = req.body;
        const userExists = await userService.checkUserExists(email);
        if (userExists) {
            return res.status(400).json({ error: "Այս էլ. հասցեն արդեն զբաղված է" });
        }
        const otp = generateOTP();
        const userData = JSON.stringify({ login, email, pass, otp });
        await redisClient.set(email, userData, {
            EX: OTP_EXPIRY_MINUTES * 60
        });
        await emailService.sendOTP(email, otp);
        res.status(200).json({ 
            success: true,
            message: "Հաստատման կոդն ուղարկված է Ձեր էլ. հասցեին"
        });
    } catch (err) {
        next(err);
    }
};

exports.verifyOTP = async (req, res, next) => {
    try {
        const { email, otp } = req.body;
        const cachedData = await redisClient.get(email);
        if (!cachedData) {
            return res.status(400).json({ error: "Կոդը ժամկետանց է կամ գոյություն չունի" });
        }
        const record = JSON.parse(cachedData);
        if (record.otp !== otp) {
            return res.status(400).json({ error: "Սխալ կոդ" });
        }
        const { login, pass } = record;
        const user = await userService.registerUser(login, email, pass);
        await redisClient.del(email);
        const token = jwt.sign(
            { userId: user.id, login: user.login }, 
            SECRET_KEY, 
            { expiresIn: TOKEN_EXPIRY }
        );
        res.status(201).json({ 
            success: true,
            message: "Գրանցումը հաստատվեց",
            token,
            user: {
                id: user.id,
                login: user.login,
                email: user.email
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { identifier, pass } = req.body;
        if (!identifier || !pass) {
            return res.status(400).json({ error: "Մուտքանունը և գաղտնաբառը պարտադիր են" });
        }
        const user = await userService.findUser(identifier, pass);
        const token = jwt.sign(
            { userId: user.id, login: user.login }, 
            SECRET_KEY, 
            { expiresIn: TOKEN_EXPIRY }
        );
        res.json({ 
            auth: true, 
            token, 
            user: {
                id: user.id,
                login: user.login,
                email: user.email
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.getProfile = async (req, res, next) => {
    try {
        const userId = req.user.userId;
        const user = await userService.findUserById(userId);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json({
            success: true,
            user: {
                id: user.id,
                login: user.login,
                email: user.email,
                phone: user.phone,
                name: user.name || user.login
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.updateProfile = async (req, res, next) => {
    try {
        const userId = req.user.userId;
        const { name, email, phone } = req.body;
        const updatedUser = await userService.updateUser(userId, { name, email, phone });
        res.json({
            success: true,
            message: "Profile updated successfully",
            user: {
                id: updatedUser.id,
                login: updatedUser.login,
                email: updatedUser.email,
                phone: updatedUser.phone,
                name: updatedUser.name || updatedUser.login
            }
        });
    } catch (err) {
        next(err);
    }
};