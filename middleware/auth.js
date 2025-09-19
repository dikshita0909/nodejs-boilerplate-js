const User = Services.User;

module.exports = {
    check: async (req, _res, next) =>{
        try {
            const token = req.headers['x-access-token'];
            if (!token) throwError(MSG.AUTH_TOKEN_EMPTY);
            const decoded = await User.decodeToken(token);
            if(decoded.role === USER_ROLE.MERCHANT){
                const merchant = await User.get({ _id: decoded.merchant, is_active: true }, {}, {lean: true});
                if(!merchant) throwError(MSG.MERCHANT_NOT_EXIST, 403);
                req.merchant = merchant;
            }
            const authUser = await User.get({ _id: decoded._id }, { password: 0 });
            if(!authUser || authUser.disabled) throwError(MSG.USER_NOT_EXIST, 403);
            req.user = authUser;
            next();
        }catch(error){
            console.log(error);
            next(setError(error.message, 403));
        }
    },
}