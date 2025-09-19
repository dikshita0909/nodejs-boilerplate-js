const Schema = Mongoose.Schema;

const UserSchema = Schema(
    {
        display_name: String,
        email: String,
        role: String,
        last_loginAt: Date,
        password: String,
    },
    {
        timestamps: true,
        id: false,
        toObject: {
            virtuals: true,
            getters: true
        },
        toJSON: {
            virtuals: true,
            getters: true
        }
    }
);

module.exports = Mongoose.model('users', UserSchema);