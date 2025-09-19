const express = require("express");
const router = express.Router();

const Login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        Func.emailValidation(email);
        const userInfo = await User.get({ email });
        if (!userInfo) throwError(MSG.USER_NOT_EXIST);
        const same = User.isPasswordSame(password, userInfo.password);
        if (!same) throwError(MSG.LOGIN_INVALID);
        return res.send({
            data: userInfo,
            message: MSG.LOGIN_SUCCESS,
        });
    } catch (error) {
        return next(error);
    }
};

router.post('/login', Login);
router.get('/authenticate', Authenticate);
