const mysql = require('mysql2');

const connection = mysql.createConnection({
    host : 'localhost',
    user : 'root',
    password : 'Kaviya@12',
    database : 'demo_kec'
});
                                                                                                           
connection.connect((err)=>{
    if(err){
        console.error('Error connecting to database.', err.message);
        return;
    }else{
        console.log('Connected to database.');
    }
});
module.exports = connection;