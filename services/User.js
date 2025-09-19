const userModels = Models.Users;
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const SECRET = Config.get("APP").SECRET;
const TOKENEXPIRESTIME = Config.get('APP').TOKENEXPIRESTIME;
const User = {};

User.insert = async (data) => {
    return new userModels(data).save();
};

User.get = async (condition, projection, options = { lean: true }) => {
    return userModels.findOne(condition, projection, options);
};

User.getAll = async (condition, projection, options = { lean: true }) => {
    return userModels.find(condition, projection, options);
};

User.count = async (condition) => {
    return userModels.count(condition);
};

User.findOneAndUpdate = async (condition, info, options) => {
    return userModels.findOneAndUpdate(condition, info, options);
};

User.aggregate = async (pipeline, allowDiskUse = false) => {
    if (allowDiskUse) return userModels.aggregate(pipeline).allowDiskUse(true);
    return userModels.aggregate(pipeline);
};

User.findByIdAndUpdate = async (user_id, info) => {
    return userModels.findByIdAndUpdate(user_id, info, { new: true });
}

User.updateOne = async (condition, info) => {
    return userModels.updateOne(condition, info)
};

User.findByIdAndDelete = async (user_id) => {
    return userModels.findByIdAndDelete(user_id);
}

User.deleteMany = async (condition) => {
    return userModels.deleteMany(condition);
}

User.getToken = (user) => {
    return jwt.sign(user, SECRET, { expiresIn: TOKENEXPIRESTIME });
};

User.decodeToken = async (token) => {
    try {
        const { iat, ...verify } = await jwt.verify(token, SECRET);
        return verify;
    } catch (err) {
        throwError("Failed to authenticate token.", 403);
    }
};

User.isPasswordSame = (password, password2) => {
    return bcrypt.compareSync(password, password2);
};

module.exports = User;