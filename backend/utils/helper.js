const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

const getExpiryTime = (minutes = 10) => {
    return Date.now() + minutes * 60000;
};

module.exports = {
    generateOTP,
    getExpiryTime
};