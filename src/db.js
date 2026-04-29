const mongoose = require('mongoose');
async function connectDB() {
    const uri = 'mongodb://abhishek:abhi1234@ac-2aalo28-shard-00-00.1vbjssr.mongodb.net:27017,ac-2aalo28-shard-00-01.1vbjssr.mongodb.net:27017,ac-2aalo28-shard-00-02.1vbjssr.mongodb.net:27017/?ssl=true&replicaSet=atlas-7qeqm7-shard-0&authSource=admin&appName=Cluster0';

    try {
        await mongoose.connect(uri, { dbName: 'myShopDB' });

        console.log("DB connected");
    } catch (err) {
        console.error("DB connection error:", err.message);
        process.exit(1);
    }
}

module.exports = connectDB;



