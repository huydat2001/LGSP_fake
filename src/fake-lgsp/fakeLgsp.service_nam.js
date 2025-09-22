const { faker } = require('@faker-js/faker');
const db = require("../config/mySqlDB");

faker.locale = 'vi';

function xacDinhLoaiChuThe(mstorcmnd) {
  return new Promise((resolve, reject) => {
    console.log("Tìm kiếm với mstorcmnd:", mstorcmnd);
    
    // Kiểm tra công dân trước
    db.query(
      "SELECT id, fullName FROM tt_congdan WHERE citizenId = ? OR idCard = ? LIMIT 1",
      [mstorcmnd, mstorcmnd],
      (err, rows) => {
        if (err) {
          console.error("Database error khi tìm công dân:", err);
          return reject(err);
        }
        
        console.log("Kết quả tìm công dân:", rows);
        
        if (rows && rows.length > 0) {
          return resolve({
            loai: "congdan",
            ten: rows[0].fullName,
            idThamChieu: rows[0].id
          });
        }

        // Kiểm tra giấy phép lái xe
        db.query(
          "SELECT id, ho_ten FROM ho_so_cap_gplx WHERE so_cmnd = ? OR so_cmnd_cu = ? LIMIT 1",
          [mstorcmnd, mstorcmnd],
          (err2, rows2) => {
            if (err2) {
              console.error("Database error khi tìm trong GPLX:", err2);
              return reject(err2);
            }
            
            console.log("Kết quả tìm trong GPLX:", rows2);
            
            if (rows2 && rows2.length > 0) {
              return resolve({
                loai: "congdan_gplx",
                ten: rows2[0].ho_ten,
                idThamChieu: rows2[0].id
              });
            }

            // Kiểm tra doanh nghiệp
            db.query(
              "SELECT id, name FROM tt_doanhnghiep WHERE taxCode = ? LIMIT 1",
              [mstorcmnd],
              (err3, rows3) => {
                if (err3) {
                  console.error("Database error khi tìm doanh nghiệp:", err3);
                  return reject(err3);
                }
                
                console.log("Kết quả tìm doanh nghiệp:", rows3);
                
                if (rows3 && rows3.length > 0) {
                  return resolve({
                    loai: "doanhnghiep",
                    ten: rows3[0].name,
                    idThamChieu: rows3[0].id
                  });
                }

                // Không tìm thấy trong tất cả các bảng
                console.log("Không tìm thấy trong tất cả các bảng");
                resolve({
                  loai: "khongxacdinh",
                  ten: null,
                  idThamChieu: null
                });
              }
            );
          }
        );
      }
    );
  });
}

function luuLogTechnicalId(mstorcmnd, headers, payload, response) {
  return new Promise((resolve, reject) => {
    // Kiểm tra xem bảng technicalid_logs có tồn tại không
    db.query("SHOW TABLES LIKE 'technicalid_logs'", (err, result) => {
      if (err) {
        console.error("Lỗi kiểm tra bảng technicalid_logs:", err);
        return reject(err);
      }
      
      if (!result || result.length === 0) {
        console.warn("Bảng technicalid_logs không tồn tại, bỏ qua việc lưu log");
        return resolve({ message: "Bảng không tồn tại, bỏ qua lưu log" });
      }
      
      const sql = `
        INSERT INTO technicalid_logs 
        (mstorcmnd, request_headers, request_body, response_code, response_message, response_data, created_at) 
        VALUES (?, ?, ?, ?, ?, ?, NOW())
      `;

      const params = [
        mstorcmnd,
        JSON.stringify(headers),
        JSON.stringify(payload),
        response.code || "200",
        response.message || "",
        JSON.stringify(response.data || {})
      ];

      db.query(sql, params, (err, results) => {
        if (err) {
          console.error("Database error khi lưu log:", err);
          return reject(err);
        }
        console.log("Đã lưu log thành công với ID:", results.insertId);
        resolve(results);
      });
    });
  });
}

function kiemTraTonTai(mstorcmnd) {
  return new Promise((resolve, reject) => {
    // Kiểm tra xem bảng có tồn tại không trước
    db.query("SHOW TABLES LIKE 'technicalid_logs'", (err, result) => {
      if (err) {
        console.error("Lỗi kiểm tra bảng:", err);
        return resolve(false); // Nếu lỗi, coi như không tồn tại
      }
      
      if (!result || result.length === 0) {
        console.warn("Bảng technicalid_logs không tồn tại");
        return resolve(false);
      }
      
      db.query(
        "SELECT id FROM technicalid_logs WHERE mstorcmnd = ? LIMIT 1",
        [mstorcmnd],
        (err, rows) => {
          if (err) {
            console.error("Database error khi kiểm tra tồn tại:", err);
            return resolve(false); // Nếu lỗi, coi như không tồn tại
          }
          resolve(rows && rows.length > 0);
        }
      );
    });
  });
}

function layGiaTriTechnicalId(mstorcmnd, headers) {
  return new Promise(async (resolve, reject) => {
    try {
      console.log("=== BẮT ĐẦU XỬ LÝ TECHNICAL ID ===");
      console.log("mstorcmnd:", mstorcmnd);
      console.log("headers:", JSON.stringify(headers, null, 2));
      
      if (!mstorcmnd) {
        return reject({
          code: "400",
          message: "Thiếu tham số bắt buộc: mstorcmnd",
          data: []
        });
      }

      // Kiểm tra conflict
      let daTonTai = false;
      try {
        daTonTai = await kiemTraTonTai(mstorcmnd);
        console.log("Kết quả kiểm tra tồn tại:", daTonTai);
        if (daTonTai) {
          return resolve({
            code: "409",
            message: "Xung đột: mstorcmnd đã tồn tại",
            data: []
          });
        }
      } catch (dbError) {
        console.error("Lỗi kiểm tra tồn tại, tiếp tục xử lý:", dbError);
        // Tiếp tục xử lý ngay cả khi kiểm tra lỗi
      }

      // Xác định loại chủ thể
      let chuThe;
      try {
        chuThe = await xacDinhLoaiChuThe(mstorcmnd);
        console.log("Kết quả xác định chủ thể:", chuThe);
      } catch (dbError) {
        console.error("Lỗi database khi tìm chủ thể:", dbError);
        chuThe = {
          loai: "khongxacdinh",
          ten: null,
          idThamChieu: null
        };
      }

      // Tạo response
      const fakeResponse = {
        code: "200",
        message: "Yêu cầu thành công",
        data: [
          {
            mstorcmnd,
            loaiChuThe: chuThe.loai,
            tenChuThe: chuThe.ten,
            technicalId: "TECH-" + Date.now() + "-" + Math.random().toString(36).substr(2, 9),
            thoiGianCap: new Date().toISOString(),
            idThamChieu: chuThe.idThamChieu
          }
        ]
      };

      console.log("Response sẽ trả về:", JSON.stringify(fakeResponse, null, 2));

      // Lưu log
      try {
        const logResult = await luuLogTechnicalId(mstorcmnd, headers, { mstorcmnd }, fakeResponse);
        console.log("Kết quả lưu log:", logResult);
      } catch (logError) {
        console.error("Không thể lưu log, nhưng vẫn tiếp tục:", logError);
        // Tiếp tục mà không làm thất bại request
      }

      console.log("=== KẾT THÚC XỬ LÝ THÀNH CÔNG ===");
      resolve(fakeResponse);
      
    } catch (error) {
      console.error("=== LỖI TRONG SERVICE ===");
      console.error("Chi tiết lỗi:", error);
      console.error("Stack trace:", error.stack);
      
      reject({
        code: "500",
        message: "Lỗi hệ thống: " + error.message,
        data: []
      });
    }
  });
}

function validateChecksum(data, checksum) {
    // Mock checksum validation - trong thực tế cần implement theo đúng thuật toán
    return checksum && checksum.length > 0;
}

function generateTransactionCode() {
    return 'TXN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function formatCurrency(amount) {
    return parseInt(amount).toLocaleString('vi-VN') + ' VND';
}


module.exports = {
  layGiaTriTechnicalId,
      validateChecksum,
    generateTransactionCode,
    formatCurrency
};