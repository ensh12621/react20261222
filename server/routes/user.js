const express = require('express');
const bcrypt = require("bcrypt");

const router = express.Router();

let connection;
router.setConnection = (conn) => {
    connection = conn;
};


const saltRounds = 10;


router.get("/duplicated-id-check", async (req, res) => {
    const {userId} = req.query;

    try {
        const result = await connection.execute(`SELECT * FROM TBL_USER WHERE USERID = :userId`,
            { userId },
        );

        const columnNames = result.metaData.map(column => column.name)
        const rows = result.rows.map(row => {
            const obj = {};
            columnNames.forEach((columnName, idx) => {
                obj[columnName] = row[idx]
            });
            return obj;
        })



        if(rows.length == 1){
            res.json({
                duplicated : true
            });
        }else{
            res.json({
                duplicated : false
            });
        }


    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success: false,
            message: 'Error executing query',
        });
    }
});

router.post("/join", async (req, res) => {
    const { userId, password, name, gender } = req.body;

    const hashPwd = await bcrypt.hash(password, saltRounds);


    try {
        const result = await connection.execute(`INSERT INTO TBL_USER(USERID, PWD, NAME, GENDER) 
                            VALUES (:userId, :hashPwd, :name, :gender)`,
            { userId, hashPwd, name, gender },
            { autoCommit: true }
        );
        

        if(result.rowsAffected == 1){

            res.json({
                success: true
            });
        }else{
            res.json({
                success: false
            });
        }
    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).json({
            success: false,
            message: 'Error executing query',
        });
    }
});


module.exports = router;