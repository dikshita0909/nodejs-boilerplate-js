const Mongoose = require("mongoose");
global.Mongoose = require('mongoose');
global.ObjectId = (id) => new Mongoose.Types.ObjectId(id);
global.IsValidObjectId = Mongoose.Types.ObjectId.isValid;
const config = require('config');
const util = require('util');
const { URL, NAME } = config.get('DB');

// Connecting to the database

Mongoose.connect(`${URL}${NAME}`).then(() => {  
console.log("Successfully connected to the database");
}).catch(err => {  
    console.log('Could not connect to the database.', err);  
    process.exit();
});
Mongoose.set('debug', (collectionName, methodName, ...methodArgs) => {
    const msgMapper = (m) => {
        return util.inspect(m, false, 10, true)
            .replace(/\n/g, '').replace(/\s{2,}/g, ' ');
    };
    if(collectionName !== 'cron_jobs') {
        console.log(`\x1B[0;36mMongoose:\x1B[0m Swipe - ${collectionName}.${methodName}` + `(${methodArgs.map(msgMapper).join(', ')})`);
    }
});


let db = {};
Fs.readdirSync(__dirname)
    .filter(function(file) {
        return file.indexOf('.') !== 0 && file !== 'index.js';
    })
    .forEach(function(file) {
        var filename = file.split('.')[0];
        var model = require(Path.join(__dirname, file));
        db[filename] = model;
});

module.exports = db;