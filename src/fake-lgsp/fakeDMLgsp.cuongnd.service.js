const connectDBMySql = require("../config/mySqlDB");
const db = connectDBMySql(); 

function dmDuongBo() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM dm_duongbo", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function layDuLieuTTHC() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM laydulieu_tthc", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dongBoTTHCQG() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM dongbo_tthc_quocgia", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmKyBaoCao() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM DM_KyBaoCao", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmChiTieuBaoCao() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM DM_ChiTieuBaoCao", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmCheDoBaoCao() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM DM_CheDoBaoCao", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmCauTrucBieuMau() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM DM_CauTrucBieuMau", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmGiaiDoanQuyHoach() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM dm_gd_quy_hoach", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmGiaiDoanBanHanhGiaDat() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM dm_giai_doan_ban_hanh_gia_dat", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmNhomDat() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM dm_nhom_loai_dat", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmXaDoThi() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM dm_xa_do_thi", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmKhungGiaDat() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM medata_khunggiadat", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function medataBangGiaDatTheoMaTinh() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM medata_banggia_dat_tinh", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dsYBacSyHanhNghe() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM ds_ybacsi_hanhnghe", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmMaDinhDanh() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM identity_code_catalog", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmMaBuuChinh() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM postal_codes", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmMaNhomMau() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM blood_group_catalog", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmMaGioiTinh() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM gender_catalog", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmGiaoDucDaoTao() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM education_catalog", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmMaChucDanhCQD() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM party_position_codes", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmLuong() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM payroll_record", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmLoaiCCVC() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM civil_servant_type", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmMaThiDuaKhenThuong() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM commendation_code", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmVanBan() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM document_catalog", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmDaoTaoDonVi() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM training_unit", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmHocSinh() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM student", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmGiaoVien() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM teachers", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmYTe() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM medical_unit", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function quanLiTruongHocChiaSeHocBa() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM school_sync_transcripts_share", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function qlBenhVienChiaSeBenhAn() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM hospital_emr_share", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmTTHC() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM fia_procedure", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmHoSoTTHC() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM fia_profileprocedure", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmTTHCCapQPLX() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM driver_license_procedure", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmHoSoTTHCCapQPLX() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM driver_profile_procedure", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmTinhThanhPho() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM dm_tinh_thanhpho", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function dmCongTrinhDuAn(mavung, idgiaidoan) {
    return new Promise((resolve, reject) => {
        let sql = `
            SELECT 
                id, tenkhuchucnang, tencongtrinhduan, namquyhoach, namthuchien, 
                mucdichsudungqh, madvhc, idvung, mavungquyhoach, 
                tenvungquyhoac, loaiquyhoach, loaikhuchucnang, ghichu, 
                dientich, dulieukhacid, khonggianid 
            FROM congtrinh_duan
        `;

        const conditions = [];
        const params = [];

        if (mavung) {
            conditions.push("mavungquyhoach = ?");
            params.push(mavung);
        }

        if (idgiaidoan) {
            conditions.push("idgiaidoan = ?");
            params.push(idgiaidoan);
        }

        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function getCongTrinhDuAnById(id) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT 
                id, tenkhuchucnang, tencongtrinhduan, namquyhoach, namthuchien, 
                mucdichsudungqh, madvhc, idvung, mavungquyhoach, 
                tenvungquyhoac, loaiquyhoach, loaikhuchucnang, ghichu, 
                dientich, dulieukhacid, khonggianid
            FROM congtrinh_duan
            WHERE id = ?
            LIMIT 1
        `;

        db.query(sql, [id], (err, results) => {
            if (err) return reject(err);
            // results là mảng, nên trả về phần tử đầu nếu tồn tại
            resolve(results.length > 0 ? results[0] : null);
        });
    });
}

function getHienTrangSuDungDat(mavung, namkiemke) {
    return new Promise((resolve, reject) => {
        let sql = `
            SELECT 
                id, loaithongke_kiemke, madoituongsudung, madoituongquanly,
                maloaidathientrang, namthongke_kiemke, dientich, madvhc,
                dulieukhacid, idvung, mavung
            FROM hientrang_sudungdat
        `;

        const conditions = [];
        const params = [];

        if (mavung) {
            conditions.push("mavung = ?");
            params.push(mavung);
        }

        if (namkiemke) {
            conditions.push("namthongke_kiemke = ?");
            params.push(namkiemke);
        }

        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}
function getLaborerCounselingStatistics(startDate, endDate) {
    return new Promise((resolve, reject)=>{
        let sql = `
            SELECT 
                id, quyetdinhbanhanh, ngaybanhanh, ngayhieuluc
            FROM dich_vu_thong_ke
        `;
        const conditions = [];
        const params = [];

        if (startDate && endDate) {
            conditions.push("ngaybanhanh BETWEEN ? AND ?");
            params.push(startDate, endDate);
        }
        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }
        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    })
    
}
function getUnemploymentInsuranceLaborersStats(startDate, endDate) {
    return new Promise((resolve, reject)=>{
        let sql = `
            SELECT 
                id, quyetdinhbanhanh, ngaybanhanh, ngayhieuluc
            FROM dich_vu_thong_ke_nhan_bh
        `;
        const conditions = [];
        const params = [];

        if (startDate && endDate) {
            conditions.push("ngaybanhanh BETWEEN ? AND ?");
            params.push(startDate, endDate);
        }
        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }
        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    })
    
}
function getUnemploymentInsuranceLaborersWithJobReferral(startDate, endDate) {
    return new Promise((resolve, reject)=>{
        let sql = `
            SELECT 
                id, quyetdinhbanhanh, ngaybanhanh, ngayhieuluc
            FROM dich_vu_thong_ke_vc_lm
        `;
        const conditions = [];
        const params = [];

        if (startDate && endDate) {
            conditions.push("ngaybanhanh BETWEEN ? AND ?");
            params.push(startDate, endDate);
        }
        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }
        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    })
    
}
function getLaborTransactionSessionsAtTTDVVL(startDate, endDate) {
    return new Promise((resolve, reject)=>{
        let sql = `
            SELECT 
                id, quyetdinhbanhanh, ngaybanhanh, ngayhieuluc
            FROM dich_vu_thong_ke_phien_giao_dich
        `;
        const conditions = [];
        const params = [];

        if (startDate && endDate) {
            conditions.push("ngaybanhanh BETWEEN ? AND ?");
            params.push(startDate, endDate);
        }
        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }
        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    })
    
}
function getLinkedDocumentDetails(docId) {

    return new Promise((resolve, reject)=>{
        let sql = `
            SELECT 
                *
            FROM van_ban_lien_thong_LGSP
        `;
        const conditions = [];
        const params = [];

        if (docId) {
            conditions.push("JSON_UNQUOTE(JSON_EXTRACT(data, '$.docId')) = ?");
            params.push(docId);
        }
        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }
        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    })
}


function syncProcessedRecordsToNationalPortal(session, maDV, service, data) {
    return new Promise((resolve, reject) => {
        const sqlInsert  = `
            INSERT INTO sync_processed_records
            (session, maDV, service, data)
            VALUES (?, ?, ?, ?)
        `;
        const paramsInsert = [session, maDV, service, JSON.stringify(data)];

         db.query(sqlInsert, paramsInsert, (err, result) => {
            if (err) return reject(err);

            const insertedId = result.insertId;

            // Lấy lại bản ghi vừa insert
            db.query('SELECT * FROM sync_processed_records WHERE id = ?', [insertedId], (err2, rows) => {
                if (err2) return reject(err2);
                resolve(rows[0]); // Trả về dữ liệu bản ghi
            });
        });
    });
}

function getLinkedEdocumentStats(startDate, endDate) {
    return new Promise((resolve, reject)=>{
        let sql = `
            SELECT 
                id, quyetdinhbanhanh, ngaybanhanh, ngayhieuluc
            FROM thong_ke_phien_vb_trangthai
        `;
        const conditions = [];
        const params = [];

        if (startDate && endDate) {
            conditions.push("ngaybanhanh BETWEEN ? AND ?");
            params.push(startDate, endDate);
        }
        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }
        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    })
}
function getEdocumentStatusStatsFromLGSP(startDate, endDate) {
    return new Promise((resolve, reject)=>{
        let sql = `
            SELECT 
                id, quyetdinhbanhanh, ngaybanhanh, ngayhieuluc
            FROM thong_ke_phien_vb_dien_tu
        `;
        const conditions = [];
        const params = [];

        if (startDate && endDate) {
            conditions.push("ngaybanhanh BETWEEN ? AND ?");
            params.push(startDate, endDate);
        }
        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }
        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    })
}
function getCaseInfoFromOneStopSystem(madonvi, mahoso) {
    return new Promise((resolve, reject) => {
        const sqlInsert  = `
            INSERT INTO lookup_case_info_onestop
            (madonvi, mahoso)
            VALUES (?, ?)
        `;
        const paramsInsert = [madonvi, mahoso];

         db.query(sqlInsert, paramsInsert, (err, result) => {
            if (err) return reject(err);

            const insertedId = result.insertId;

            // Lấy lại bản ghi vừa insert
            db.query('SELECT * FROM lookup_case_info_onestop WHERE id = ?', [insertedId], (err2, rows) => {
                if (err2) return reject(err2);
                resolve(rows[0]); // Trả về dữ liệu bản ghi
            });
        });
    });
}
function traCuuThongTinHoSoTrenCongDichVuCongQuocGia(madonvi, mahoso) {
    return new Promise((resolve, reject) => {
        const sqlInsert  = `
            INSERT INTO lookup_case_info_dichvucong
            (madonvi, mahoso)
            VALUES (?, ?)
        `;
        const paramsInsert = [madonvi, mahoso];

         db.query(sqlInsert, paramsInsert, (err, result) => {
            if (err) return reject(err);

            const insertedId = result.insertId;

            // Lấy lại bản ghi vừa insert
            db.query('SELECT * FROM lookup_case_info_dichvucong WHERE id = ?', [insertedId], (err2, rows) => {
                if (err2) return reject(err2);
                resolve(rows[0]); // Trả về dữ liệu bản ghi
            });
        });
    });
}
function dongbosolieuthamdoykiennguoidunglencongdichvucongquocgia(session, maDV, service, data) {
     return new Promise((resolve, reject) => {
        const sqlInsert  = `
            INSERT INTO dong_bo_tham_do_yk
            (session, maDV, service, data)
            VALUES (?, ?, ?, ?)
        `;
        const paramsInsert = [session, maDV, service, JSON.stringify(data)];

         db.query(sqlInsert, paramsInsert, (err, result) => {
            if (err) return reject(err);

            const insertedId = result.insertId;

            // Lấy lại bản ghi vừa insert
            db.query('SELECT * FROM dong_bo_tham_do_yk WHERE id = ?', [insertedId], (err2, rows) => {
                if (err2) return reject(err2);
                resolve(rows[0]); // Trả về dữ liệu bản ghi
            });
        });
    });
}
function dongbohosolencongdichvucongquocgia(session, maDV, service, data) {
     return new Promise((resolve, reject) => {
        const sqlInsert  = `
            INSERT INTO dong_bo_dvc
            (session, madonvi, service, data)
            VALUES (?, ?, ?, ?)
        `;
        const paramsInsert = [session, maDV, service, JSON.stringify(data)];

         db.query(sqlInsert, paramsInsert, (err, result) => {
            if (err) return reject(err);

            const insertedId = result.insertId;

            // Lấy lại bản ghi vừa insert
            db.query('SELECT * FROM dong_bo_dvc WHERE id = ?', [insertedId], (err2, rows) => {
                if (err2) return reject(err2);
                resolve(rows[0]); // Trả về dữ liệu bản ghi
            });
        });
    });
}
function dongboketquagiaiquyetlencongdichvucongquocgia(session, maDV, service, data) {
     return new Promise((resolve, reject) => {
        const sqlInsert  = `
            INSERT INTO dong_bo_kq
            (session, madonvi, service, data)
            VALUES (?, ?, ?, ?)
        `;
        const paramsInsert = [session, maDV, service, JSON.stringify(data)];

         db.query(sqlInsert, paramsInsert, (err, result) => {
            if (err) return reject(err);

            const insertedId = result.insertId;

            // Lấy lại bản ghi vừa insert
            db.query('SELECT * FROM dong_bo_kq WHERE id = ?', [insertedId], (err2, rows) => {
                if (err2) return reject(err2);
                resolve(rows[0]); // Trả về dữ liệu bản ghi
            });
        });
    });
}
function capnhatketquatrahoso(SoBienNhan, NgayTra) {
    return new Promise((resolve, reject) => {
        const sqlUpdate = `
            UPDATE hosomotcua
            SET ngayhentra = ?
            WHERE sobiennhan = ?
        `;

        const paramsUpdate = [NgayTra, SoBienNhan];

        db.query(sqlUpdate, paramsUpdate, (err, result) => {
            if (err) return reject(err);

            if (result.affectedRows === 0) {
                // Không tìm thấy hồ sơ để cập nhật
                return resolve({ success: false, message: "Không tìm thấy hồ sơ" });
            }

            // Lấy lại bản ghi vừa update
            db.query('SELECT * FROM hosomotcua WHERE sobiennhan = ?', [SoBienNhan], (err2, rows) => {
                if (err2) return reject(err2);
                resolve({ success: true, data: rows[0] });
            });
        });
    });
}
function capnhattrangthaihosobosung(SoBienNhan, NgayHenTraMoi, GhiChu, DanhSachGiayToBoSung) {
    return new Promise((resolve, reject) => {
        db.query("SELECT id FROM hosomotcua WHERE sobiennhan = ?", [SoBienNhan], (err, rows) => {
            if (err) return reject(err);
            if (rows.length === 0) {
                return resolve({ success: false, message: "Không tìm thấy hồ sơ" });
            }
            const hosomotcuaId = rows[0].id;
            const sqlUpdate = `
                UPDATE hosomotcua
                SET ngayhentra = ?, ghichu = ?
                WHERE id = ?
            `;
            db.query(sqlUpdate, [NgayHenTraMoi, GhiChu || null, hosomotcuaId], (err2) => {
                if (err2) return reject(err2);
                if (Array.isArray(DanhSachGiayToBoSung) && DanhSachGiayToBoSung.length > 0) {
                    DanhSachGiayToBoSung.forEach(gt => {
                        const sqlInsertGiayTo = `
                            INSERT INTO hosomotcua_giayto (hosomotcua_id, tengiayto, sobanchinh, sobansao)
                            VALUES (?, ?, ?, ?)
                        `;
                        db.query(sqlInsertGiayTo, [hosomotcuaId, gt.TenGiayTo, gt.SoBanChinh || 0, gt.SoBanSao || 0], (err3, resultGiayTo) => {
                            if (err3) return reject(err3);
                            const giaytoId = resultGiayTo.insertId;
                            if (gt.TapTin) {
                                const sqlInsertTapTin = `
                                    INSERT INTO hosomotcua_taptin (giayto_id, name, data)
                                    VALUES (?, ?, ?)
                                `;
                                db.query(sqlInsertTapTin, [giaytoId, gt.TapTin.name, gt.TapTin.data], (err4) => {
                                    if (err4) return reject(err4);
                                });
                            }
                        });
                    });
                }
                db.query("SELECT * FROM hosomotcua WHERE id = ?", [hosomotcuaId], (err2, rows) => {
                    if (err2) return reject(err2);
                    resolve({ success: true, data: rows[0] });
                });
            });
        });
    });
}
function guithongbaoxulyhoso(SoBienNhan, NoiDung, LoaiThongBao, DanhSachGiayToBoSung) {
    return new Promise((resolve, reject) => {
        db.query("SELECT id FROM hosomotcua WHERE sobiennhan = ?", [SoBienNhan], (err, rows) => {
            if (err) return reject(err);
            if (rows.length === 0) {
                return resolve({ success: false, message: "Không tìm thấy hồ sơ" });
            }
            const hosomotcuaId = rows[0].id;
            const sqlUpdate = `
                UPDATE hosomotcua
                SET noidung = ?, loaithongbao = ?
                WHERE id = ?
            `;
            db.query(sqlUpdate, [NoiDung, LoaiThongBao || null, hosomotcuaId], (err2) => {
                if (err2) return reject(err2);
                if (Array.isArray(DanhSachGiayToBoSung) && DanhSachGiayToBoSung.length > 0) {
                    DanhSachGiayToBoSung.forEach(gt => {
                        const sqlInsertGiayTo = `
                            INSERT INTO hosomotcua_giayto (hosomotcua_id, tengiayto, sobanchinh, sobansao)
                            VALUES (?, ?, ?, ?)
                        `;
                        db.query(sqlInsertGiayTo, [hosomotcuaId, gt.TenGiayTo, gt.SoBanChinh || 0, gt.SoBanSao || 0], (err3, resultGiayTo) => {
                            if (err3) return reject(err3);
                            const giaytoId = resultGiayTo.insertId;
                            if (gt.TapTin) {
                                const sqlInsertTapTin = `
                                    INSERT INTO hosomotcua_taptin (giayto_id, name, data)
                                    VALUES (?, ?, ?)
                                `;
                                db.query(sqlInsertTapTin, [giaytoId, gt.TapTin.name, gt.TapTin.data], (err4) => {
                                    if (err4) return reject(err4);
                                });
                            }
                        });
                    });
                }
                db.query("SELECT * FROM hosomotcua WHERE id = ?", [hosomotcuaId], (err2, rows) => {
                    if (err2) return reject(err2);
                    resolve({ success: true, data: rows[0] });
                });
            });
        });
    });
}
function phanhoihososaiketqua(SoBienNhan, NoiDung, DanhSachGiayToDinhKem) {
    return new Promise((resolve, reject) => {
        db.query("SELECT id FROM hosomotcua WHERE sobiennhan = ?", [SoBienNhan], (err, rows) => {
            if (err) return reject(err);
            if (rows.length === 0) {
                return resolve({ success: false, message: "Không tìm thấy hồ sơ" });
            }
            const hosomotcuaId = rows[0].id;
            const sqlUpdate = `
                UPDATE hosomotcua
                SET noidung = ?
                WHERE id = ?
            `;
            db.query(sqlUpdate, [NoiDung, hosomotcuaId], (err2) => {
                if (err2) return reject(err2);
                if (Array.isArray(DanhSachGiayToDinhKem) && DanhSachGiayToDinhKem.length > 0) {
                    DanhSachGiayToDinhKem.forEach(gt => {
                        
                    });
                }
                db.query("SELECT * FROM hosomotcua WHERE id = ?", [hosomotcuaId], (err2, rows) => {
                    if (err2) return reject(err2);
                    resolve({ success: true, data: rows[0] });
                });
            });
        });
    });
}
module.exports = {
    dmDuongBo,
    layDuLieuTTHC,
    dongBoTTHCQG,
    dmKyBaoCao,
    dmChiTieuBaoCao,
    dmCheDoBaoCao,
    dmCauTrucBieuMau,
    dmGiaiDoanQuyHoach,
    dmGiaiDoanBanHanhGiaDat,
    dmNhomDat,
    dmXaDoThi,
    dmKhungGiaDat,
    medataBangGiaDatTheoMaTinh,
    dsYBacSyHanhNghe,
    dmMaDinhDanh,
    dmMaBuuChinh,
    dmMaNhomMau,
    dmMaGioiTinh,
    dmGiaoDucDaoTao,
    dmMaChucDanhCQD,
    dmLuong,
    dmLoaiCCVC,
    dmMaThiDuaKhenThuong,
    dmVanBan,
    dmDaoTaoDonVi,
    dmHocSinh,
    dmGiaoVien,
    dmYTe,
    quanLiTruongHocChiaSeHocBa,
    qlBenhVienChiaSeBenhAn,
    dmTTHC,
    dmHoSoTTHC,
    dmTTHCCapQPLX,
    dmHoSoTTHCCapQPLX,
    dmTinhThanhPho,
    dmCongTrinhDuAn,
    getCongTrinhDuAnById,
    getHienTrangSuDungDat,
    getLaborerCounselingStatistics,
    getUnemploymentInsuranceLaborersStats,
    getUnemploymentInsuranceLaborersWithJobReferral,
    getLaborTransactionSessionsAtTTDVVL,
    getLinkedDocumentDetails,
    syncProcessedRecordsToNationalPortal,
    getLinkedEdocumentStats,
    getEdocumentStatusStatsFromLGSP,
    getCaseInfoFromOneStopSystem,
    traCuuThongTinHoSoTrenCongDichVuCongQuocGia,
    dongbosolieuthamdoykiennguoidunglencongdichvucongquocgia,
    dongbohosolencongdichvucongquocgia,
    dongboketquagiaiquyetlencongdichvucongquocgia,
    capnhatketquatrahoso,
    capnhattrangthaihosobosung,
    guithongbaoxulyhoso,
    phanhoihososaiketqua
};
