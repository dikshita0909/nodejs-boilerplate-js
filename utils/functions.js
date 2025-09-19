require("../validation/validator");

module.exports = {
    validate: function (rules) {
        return function (req, res, next) {
            var validation = new Validator(
                { ...req.body, ...req.params },
                rules
            );
            if (validation.fails()) {
                if (!_.isUndefined(req.files) && !_.isEmpty(req.files)) {
                    _.each(req.files, function (file) {
                        Func.deleteFile(file.path);
                    });
                }
                var error = validation.errors.all();
                return next(setError(error[Object.keys(error)[0]][0]));
            } else {
                return next();
            }
        };
    },

    emailValidation: function (email) {
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        var lowercaseEmail = email.toLowerCase();
        if (email === lowercaseEmail && emailPattern.test(email)) return true;
        throwError(MSG.INVALID_EMAIL);
    },
    passwordValidation: function (password) {
        if (password.length < 8) return false;
        const hasUppercase = /[A-Z]/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const hasSpecialChar = /[!@#$%^&*()\-=_+{};':"\\|,.<>/?~`[\]]/.test(
            password
        );
        if (hasUppercase && hasLowercase && hasSpecialChar) return true;
        throwError(MSG.PASSWORD_LENGTH);
    },
};
