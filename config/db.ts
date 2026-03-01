
import mysql from 'mysql2/promise'

const connectdb = async () => {
    try {
        const db = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: 'passwordsh',
            database: 'watchstudio'
        })
        console.log("database connected successfully")
    } catch (error:any) {
        console.error('Error connecting to the database:', error.message);
        throw error
    }
}

export default connectdb