const db=require('../config/db')    
const getdata=(callback)=>{
    const q="SELECT * FROM users"
    db.query(q, callback);
}

module.exports={getdata}