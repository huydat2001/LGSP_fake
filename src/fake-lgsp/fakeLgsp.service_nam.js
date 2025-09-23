const { faker } = require('@faker-js/faker');
const connectDBMySql = require("../config/mySqlDB");  // ← Sửa theo file mẫu
const db = connectDBMySql();  // ← Gọi hàm để lấy connection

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

// ==================== API 79 - KHỞI TẠO GIAO DỊCH ====================
function khoiTaoGiaoDichThanhToanService(paymentData) {
    return new Promise((resolve, reject) => {
        console.log("🔄 Bắt đầu lưu giao dịch vào database...");
        
        // Kiểm tra dữ liệu đầu vào
        if (!paymentData.partnerCode || !paymentData.orderId) {
            return reject({ 
                code: "PARAM_ERROR", 
                message: "Thiếu thông tin partnerCode hoặc orderId" 
            });
        }

        // Tạo mã giao dịch
        const transactionCode = 'TXN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        
        const sql = `
            INSERT INTO payment_transactions 
            (partner_code, access_key, order_id, account_pay, beneficiary_code, 
             amount, order_info, request_code, ip_address, service_code, 
             return_url, transaction_code, status) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING')
        `;
        
        const params = [
            paymentData.partnerCode || '',
            paymentData.accessKey || '',
            paymentData.orderId,
            paymentData.accountPay || '',
            paymentData.beneficiaryCode || '',
            parseFloat(paymentData.amount) || 0,
            paymentData.orderInfo || '',
            paymentData.requestCode || '',
            paymentData.ipAddress || '',
            paymentData.serviceCode || '',
            paymentData.returnUrl || '',
            transactionCode
        ];

        console.log("📊 Thực thi SQL:", sql);
        console.log("📦 Params:", params);

        db.query(sql, params, (err, results) => {
            if (err) {
                console.error("❌ Lỗi database:", err);
                
                if (err.code === 'ER_DUP_ENTRY') {
                    return reject({ 
                        code: "ORDER_EXITS", 
                        message: `Mã đơn hàng ${paymentData.orderId} đã tồn tại` 
                    });
                }
                
                return reject({ 
                    code: "DB_ERROR", 
                    message: "Lỗi database: " + err.message 
                });
            }

            console.log("✅ Lưu giao dịch thành công, ID:", results.insertId);
            
            resolve({
                transactionId: results.insertId,
                transactionCode: transactionCode,
                paymentUrl: `https://paygov.vn/payment?orderId=${paymentData.orderId}&transactionCode=${transactionCode}&amount=${paymentData.amount}`
            });
        });
    });
}

// ==================== API 80 - TRA CỨU LỊCH SỬ ====================
function traCuuLichSuGiaoDichService(queryData) {
    return new Promise((resolve, reject) => {
        console.log("🔍 Bắt đầu tra cứu lịch sử giao dịch...");

        if (!queryData.partnerCode) {
            return reject({ 
                code: "PARAM_ERROR", 
                message: "Thiếu partnerCode" 
            });
        }

        let sql = `
            SELECT 
                id,
                amount, 
                partner_code as partnerCode, 
                order_id as orderId,
                transaction_code as transactionNo, 
                CASE 
                    WHEN status = 'SUCCESS' THEN '00'
                    WHEN status = 'FAILED' THEN '99' 
                    ELSE '01' 
                END as errorCode,
                transaction_code as transactionCode,
                CASE 
                    WHEN status = 'REFUNDED' THEN 'refund'
                    ELSE 'pay' 
                END as type,
                CONCAT('PAY_', order_id) as orderPayId,
                pay_gate as payGate, 
                order_info as orderInfo, 
                request_code as requestCode,
                COALESCE(pay_date, created_at) as payDate,
                status,
                created_at
            FROM payment_transactions 
            WHERE partner_code = ?
        `;
        
        const params = [queryData.partnerCode];
        
        // Thêm điều kiện tìm kiếm
        if (queryData.transactionCode) {
            sql += ' AND transaction_code = ?';
            params.push(queryData.transactionCode);
        }

        // Phân trang
        const limit = parseInt(queryData.limit) || 10;
        const offset = parseInt(queryData.offset) || 0;
        sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
        params.push(limit, offset);

        console.log("📊 SQL tra cứu:", sql);
        console.log("📦 Params:", params);

        // Đếm tổng số bản ghi
        let countSql = `SELECT COUNT(*) as total FROM payment_transactions WHERE partner_code = ?`;
        const countParams = [queryData.partnerCode];
        
        if (queryData.transactionCode) {
            countSql += ' AND transaction_code = ?';
            countParams.push(queryData.transactionCode);
        }

        db.query(countSql, countParams, (errCount, countResult) => {
            if (errCount) {
                console.error("❌ Lỗi đếm bản ghi:", errCount);
                return reject({ 
                    code: "DB_ERROR", 
                    message: "Lỗi đếm bản ghi: " + errCount.message 
                });
            }

            const total = countResult[0]?.total || 0;
            console.log("📈 Tổng số bản ghi:", total);

            // Query dữ liệu
            db.query(sql, params, (err, results) => {
                if (err) {
                    console.error("❌ Lỗi truy vấn:", err);
                    return reject({ 
                        code: "DB_ERROR", 
                        message: "Lỗi truy vấn: " + err.message 
                    });
                }

                console.log("✅ Tìm thấy", results.length, "giao dịch");

                const transactions = results.map(tx => ({
                    amount: tx.amount?.toString() || "0",
                    partnerCode: tx.partnerCode,
                    orderId: tx.orderId,
                    transactionNo: tx.transactionNo,
                    errorCode: tx.errorCode,
                    transactionCode: tx.transactionCode,
                    type: tx.type,
                    orderPayId: tx.orderPayId,
                    payGate: tx.payGate || 'VNPAY',
                    orderInfo: tx.orderInfo,
                    requestCode: tx.requestCode,
                    payDate: new Date(tx.payDate).toISOString()
                }));

                resolve({ 
                    total: total.toString(), 
                    transactions: transactions 
                });
            });
        });
    });
}

// ==================== API 81 - LƯU BIÊN LAI ====================
function luuBienLaiThanhToanService(receiptData) {
    return new Promise((resolve, reject) => {
        console.log("🧾 Bắt đầu lưu biên lai thanh toán...");

        if (!receiptData.docCode) {
            return reject({ 
                code: "PARAM_ERROR", 
                message: "Thiếu docCode" 
            });
        }

        // Decode dữ liệu Base64
        let paidTransactionCode = '';
        let beneficiaryUnitCode = '';
        let beneficiaryUnitName = '';

        try {
            // Decode paids
            if (receiptData.paids) {
                const paidsDecoded = JSON.parse(Buffer.from(receiptData.paids, 'base64').toString());
                paidTransactionCode = paidsDecoded.transactionCode || '';
                console.log("🔓 Paids decoded:", paidsDecoded);
            }

            // Decode otherInfo
            if (receiptData.otherInfo) {
                const otherInfoDecoded = JSON.parse(Buffer.from(receiptData.otherInfo, 'base64').toString());
                beneficiaryUnitCode = otherInfoDecoded.beneficiaryUnitCode || '';
                beneficiaryUnitName = otherInfoDecoded.beneficiaryUnitName || '';
                console.log("🔓 OtherInfo decoded:", otherInfoDecoded);
            }
        } catch (decodeError) {
            console.warn("⚠️ Lỗi decode Base64, tiếp tục với giá trị mặc định");
        }

        // Tìm transaction
        const findSql = `
            SELECT id, order_id, transaction_code 
            FROM payment_transactions 
            WHERE order_id = ? OR transaction_code = ? 
            LIMIT 1
        `;
        
        const searchCode = receiptData.docCode || paidTransactionCode;
        
        console.log("🔍 Tìm transaction với:", searchCode, paidTransactionCode);
        
        db.query(findSql, [searchCode, paidTransactionCode], (err, results) => {
            if (err) {
                console.error("❌ Lỗi tìm transaction:", err);
                return reject({ 
                    code: "DB_ERROR", 
                    message: "Lỗi tìm giao dịch: " + err.message 
                });
            }

            if (results.length === 0) {
                console.warn("⚠️ Không tìm thấy transaction, tạo transaction mới");
                // Tạo transaction mới nếu không tìm thấy
                return taoTransactionMoiVaBienLai(receiptData, paidTransactionCode, 
                    beneficiaryUnitCode, beneficiaryUnitName, resolve, reject);
            }

            const transaction = results[0];
            console.log("✅ Tìm thấy transaction:", transaction);

            luuBienLaiVaoDB(transaction.id, receiptData, paidTransactionCode, 
                beneficiaryUnitCode, beneficiaryUnitName, resolve, reject);
        });
    });
}

// Hàm helper: Tạo transaction mới và biên lai
function taoTransactionMoiVaBienLai(receiptData, paidTransactionCode, beneficiaryUnitCode, beneficiaryUnitName, resolve, reject) {
    const newTransactionCode = 'TXN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    
    const transactionSql = `
        INSERT INTO payment_transactions 
        (partner_code, order_id, transaction_code, amount, status, access_key) 
        VALUES (?, ?, ?, 0, 'SUCCESS', 'AUTO_GENERATED')
    `;
    
    db.query(transactionSql, ['AUTO_CREATE', receiptData.docCode, newTransactionCode], (err, results) => {
        if (err) {
            console.error("❌ Lỗi tạo transaction mới:", err);
            return reject({ 
                code: "DB_ERROR", 
                message: "Lỗi tạo giao dịch mới: " + err.message 
            });
        }
        
        const transactionId = results.insertId;
        console.log("✅ Đã tạo transaction mới, ID:", transactionId);
        
        luuBienLaiVaoDB(transactionId, receiptData, paidTransactionCode, 
            beneficiaryUnitCode, beneficiaryUnitName, resolve, reject);
    });
}

// Hàm helper: Lưu biên lai vào database
function luuBienLaiVaoDB(transactionId, receiptData, paidTransactionCode, beneficiaryUnitCode, beneficiaryUnitName, resolve, reject) {
    const receiptUrl = `https://paygov.vn/receipt/${receiptData.docCode}?txn=${paidTransactionCode}&timestamp=${Date.now()}`;
    
    const sql = `
        INSERT INTO payment_receipts 
        (transaction_id, payer_id, payer_name, payer_address, payer_district,
         payer_province, doc_code, decision_date, procedure_name, receipt_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, STR_TO_DATE(?, '%d-%m-%Y'), ?, ?)
    `;
    
    const params = [
        transactionId,
        receiptData.payerId || '',
        receiptData.payerName || '',
        receiptData.payerAddress || '',
        receiptData.payerDistrict || '',
        receiptData.payerProvince || '',
        receiptData.docCode,
        receiptData.decisionDate || '01-01-2024',
        receiptData.procedureName || '',
        paidTransactionCode,
        beneficiaryUnitCode,
        beneficiaryUnitName,
        receiptUrl
    ];

    console.log("📊 SQL lưu biên lai:", sql);
    console.log("📦 Params:", params);

    db.query(sql, params, (err, results) => {
        if (err) {
            console.error("❌ Lỗi lưu biên lai:", err);
            return reject({ 
                code: "DB_ERROR", 
                message: "Lỗi lưu biên lai: " + err.message 
            });
        }

        console.log("✅ Lưu biên lai thành công, ID:", results.insertId);
        
        resolve({
            receiptId: results.insertId,
            receiptUrl: receiptUrl,
            transactionCode: paidTransactionCode
        });
    });
}

// ==================== HÀM TEST KẾT NỐI DB ====================
function testKetNoiDatabase() {
    return new Promise((resolve, reject) => {
        db.query("SELECT 1 as test", (err, results) => {
            if (err) {
                console.error("❌ Lỗi kết nối database:", err);
                reject(err);
            } else {
                console.log("✅ Kết nối database thành công");
                resolve(results);
            }
        });
    });
}

module.exports = {
    layGiaTriTechnicalId,
    validateChecksum,
    generateTransactionCode,
    formatCurrency,
    khoiTaoGiaoDichThanhToanService,
    traCuuLichSuGiaoDichService,
    luuBienLaiThanhToanService,
    testKetNoiDatabase
};
