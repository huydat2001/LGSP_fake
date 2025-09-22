const mysql = require('mysql2');

// Cấu hình kết nối
function connectDBMySql() {
    const connection = mysql.createConnection({
        host: '192.168.0.247',
        port: 3306,
        user: 'lifetex',
        password: '12345678',
        database: 'lgsp_fake'
    });

    connection.connect((err) => {
        if (err) {
            console.error('Lỗi kết nối: ' + err.stack);
            return;
        }
        console.log('Kết nối thành công với ID: ' + connection.threadId);
    });

    return connection;
}

module.exports = connectDBMySql;