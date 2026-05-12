const mysql=require("mysql2");

const conexion = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database: "escuela"
});

conexion.connect((error)=>{
    if(error){
        console.log("Error al conectar a la base de datos: ", error);
    }else{
        console.log("Conexión a la base de datos establecida");
    }
});

module.exports=conexion;