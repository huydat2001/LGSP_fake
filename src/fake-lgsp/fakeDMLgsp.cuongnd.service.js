const connectDBMySql = require("../config/mySqlDB");
const { queryDB } = require("./helper");
const db = connectDBMySql(); 

function compareDateFlexible(dbDate, bodyDate) {
    if (!dbDate || !bodyDate) return false;

    const db = new Date(dbDate);
    if (isNaN(db.getTime())) return false;

    // Nếu body là Date object
    if (bodyDate instanceof Date) {
        return db.getFullYear() === bodyDate.getFullYear() &&
               db.getMonth() === bodyDate.getMonth() &&
               db.getDate() === bodyDate.getDate();
    }

    const bd = String(bodyDate).trim();

    // Chỉ năm (yyyy)
    if (/^\d{4}$/.test(bd)) {
        return db.getFullYear().toString() === bd;
    }

    // yyyy-mm hoặc yyyy/mm
    if (/^\d{4}[-\/]\d{2}$/.test(bd)) {
        const [y, m] = bd.split(/[-\/]/);
        return db.getFullYear().toString() === y && (db.getMonth() + 1).toString().padStart(2, "0") === m;
    }

    // yyyy-mm-dd (dấu - / .)
    if (/^\d{4}[-\/.]\d{2}[-\/.]\d{2}$/.test(bd)) {
        const ymd = bd.split(/[-\/.]/);
        const [y, m, d] = ymd;
        return db.getFullYear().toString() === y &&
               (db.getMonth() + 1).toString().padStart(2, "0") === m &&
               db.getDate().toString().padStart(2, "0") === d;
    }

    // yyyy-mm-dd hh:mm:ss hoặc yyyy-mm-ddThh:mm:ss
    if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?$/.test(bd)) {
        const bdDate = new Date(bd.replace(" ", "T"));
        return !isNaN(bdDate.getTime()) && db.getTime() === bdDate.getTime();
    }
    return false;
}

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
        db.query("SELECT id, loaithongbao FROM hosomotcua WHERE sobiennhan = ?", [SoBienNhan], (err, rows) => {
            if (err) return reject(err);
            if (rows.length === 0) {
                return resolve({ success: false, message: "Không tìm thấy hồ sơ" });
            }
            const hosomotcuaId = rows[0].id;
            const currentLoaiThongBao = rows[0].loaithongbao;
            console.log(currentLoaiThongBao);
            const newLoaiThongBao = LoaiThongBao != null ? LoaiThongBao : currentLoaiThongBao;
            const sqlUpdate = `
                UPDATE hosomotcua
                SET noidung = ?, loaithongbao = ?
                WHERE id = ?
            `;
            db.query(sqlUpdate, [NoiDung, newLoaiThongBao, hosomotcuaId], (err2) => {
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
function dongbothongtintaikhoanthuhuongtucongdichvucongquocgia() {
    return new Promise((resolve, reject) => {
        const query = "SELECT return_url FROM payment_transactions";

        db.query(query, (err, rows) => {
            if (err) return reject(err);

            if (!rows || rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy dữ liệu",
                    data: []
                });
            }

            const data = rows.map(r => ({
                transactionReceipt: r.return_url
            }));

            return resolve({
                success: true,
                message: "Lấy dữ liệu đồng bộ thành công",
                data
            });
        });
    });
}
function tracuuthongtincongdan(
    MaYeuCau, MaDichVu, MaCanBo,
    SoDinhDanh, SoCMND, HoVaTen,
    NgayThangNamSinh, GioiTinh,
    ThuongTruTinh, ThuongTruHuyen, ThuongTruXa
) {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM thongtin_congdan WHERE sodinhdanh = ? OR socmnd = ?",
            [SoDinhDanh, SoCMND],
            (err, rows) => {
                if (err) return reject(err);

                if (rows.length === 0) {
                    return resolve({
                        TonTai: false,
                        NoiDung: {}
                    });
                }

                const cd = rows[0];
                const NoiDung = {
                    MaYeuCau: cd.mayeucau === MaYeuCau,
                    MaDichVu: cd.madichvu === MaDichVu,
                    MaCanBo: cd.macanbo === MaCanBo,
                    SoCMND: cd.socmnd === SoCMND,
                    SoDinhDanh: cd.sodinhdanh === SoDinhDanh,
                    HoVaTen: cd.hovaten === HoVaTen,
                    NgayThangNamSinh: compareDateFlexible(cd.ngaythangnamsinh, NgayThangNamSinh),
                    GioiTinh: cd.gioitinh === GioiTinh,
                    ThuongTruTinh: !ThuongTruTinh || cd.thuongtrutinh === ThuongTruTinh,
                    ThuongTruHuyen: !ThuongTruHuyen || cd.thuongtruhuyen === ThuongTruHuyen,
                    ThuongTruXa: !ThuongTruXa || cd.thuongtruxa === ThuongTruXa
                };
                return resolve({
                    TonTai: true,
                    NoiDung
                });
            }
        );
    });
}
function laythontincobanvebenhviencosoytephongkhamtu(mabenhviencosoytephongkhamtu) {
    return new Promise((resolve, reject) => {
        let query = "SELECT * FROM hospital_emr_share WHERE code = ?";
        let params = [mabenhviencosoytephongkhamtu];

        // Nếu đầu vào là mảng
        if (Array.isArray(mabenhviencosoytephongkhamtu)) {
            const placeholders = mabenhviencosoytephongkhamtu.map(() => "?").join(", ");
            query = `SELECT * FROM hospital_emr_share WHERE code IN (${placeholders})`;
            params = mabenhviencosoytephongkhamtu;
        }

        db.query(query, params, (err, rows) => {
            if (err) return reject(err);
            if (rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy bệnh viện/cơ sở y tế/phòng khám",
                    data: []
                });
            }
            resolve({
                success: true,
                message: "Lấy thông tin thành công",
                data: rows
            });
        });
    });
}
function thongkebenhviencosoytephongkhamtutheocactieuchi(startTime, endTime) {
    return new Promise((resolve, reject) => {
        let query = "SELECT * FROM hospital_emr_share WHERE 1=1";
        const params = [];
        if (startTime) {
            query += " AND createdAt >= ?";
            params.push(`${startTime} 00:00:00`);
        }
        if (endTime) {
            query += " AND createdAt <= ?";
            params.push(`${endTime} 23:59:59`);
        }
        db.query(query, params, (err, rows) => {
            if (err) return reject(err);
            if (!rows || rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy dữ liệu thống kê",
                    data: []
                });
            }
            resolve({
                success: true,
                message: "Thống kê bệnh viện/cơ sở y tế/phòng khám thành công",
                data: rows
            });
        });
    });
}
async function laythongtinthutuchanhchinh(MaThuTucHanhChinh) {
    let queryTTHC = "SELECT * FROM tthc";
    let paramsTTHC = [];

    if (Array.isArray(MaThuTucHanhChinh) && MaThuTucHanhChinh.length > 0) {
        const placeholders = MaThuTucHanhChinh.map(() => "?").join(", ");
        queryTTHC += ` WHERE MaTTHC IN (${placeholders})`;
        paramsTTHC = MaThuTucHanhChinh;
    } else if (typeof MaThuTucHanhChinh === "string" && MaThuTucHanhChinh.trim() !== "") {
        queryTTHC += ` WHERE MaTTHC = ?`;
        paramsTTHC = [MaThuTucHanhChinh];
    }

    try {
        const tthcRows = await queryDB(db, queryTTHC, paramsTTHC);
        if (!tthcRows || tthcRows.length === 0) {
            return { success: false, message: "Không tìm thấy thủ tục hành chính", data: [] };
        }

        const finalData = await Promise.all(tthcRows.map(async tthc => {
            const tthcId = tthc.id;

            // Lấy dữ liệu các bảng liên quan song song
            const [
                capThucHien,
                linhVuc,
                trinhTuThucHien,
                cachThucThucHien,
                thanhPhanHoSo,
                doiTuongThucHien,
                coQuan,
                ketQuaThucHien,
                canCuPhapLy,
                tthcLienQuan
            ] = await Promise.all([
                queryDB(db, "SELECT CapThucHien, TenCap FROM cap_thuc_hien WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT MaLinhVuc, TenLinhVuc FROM linh_vuc WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT id, TruongHop FROM trinh_tu_thuc_hien WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT id, Kenh FROM cach_thuc_thuc_hien WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT id, TruongHop FROM thanh_phan_ho_so WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT MaDoiTuong, TenDoiTuong FROM doi_tuong_thuc_hien WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT Loai, MaDonVi, TenDonVi FROM co_quan WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT MaGiayTo, TenGiayTo FROM ket_qua_thuc_hien WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT SoVanBan, TenVanBan FROM can_cu_phap_ly WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT MaTTHC, TenTTHC FROM tthc_lien_quan WHERE tthc_id = ?", [tthcId])
            ]);

            // Thêm trinh tu chi tiết
            const trinhTuFull = await Promise.all(trinhTuThucHien.map(async tt => {
                const trinhTu = await queryDB(db, "SELECT TenTrinhTu FROM trinh_tu WHERE trinh_tu_thuc_hien_id = ?", [tt.id]);
                return { TruongHop: tt.TruongHop, TrinhTu: trinhTu };
            }));

            // Thêm thoi_gian_giai_quyet + phi_le_phi
            const cachThucFull = await Promise.all(cachThucThucHien.map(async c => {
                const thoiGian = await queryDB(db, "SELECT id, ThoiGianGiaiQuyet, DonViTinh, MoTa FROM thoi_gian_giai_quyet WHERE cach_thuc_id = ?", [c.id]);
                const thoiGianFull = await Promise.all(thoiGian.map(async tgq => {
                    const phiLePhi = await queryDB(db, "SELECT MaPhiLePhi, SoTien, DonVi, MoTa FROM phi_le_phi WHERE thoi_gian_id = ?", [tgq.id]);
                    return { ...tgq, PhiLePhi: phiLePhi };
                }));
                return { ...c, ThoiGianGiaiQuyet: thoiGianFull };
            }));

            // Thêm giay_to trong thanh_phan_ho_so
            const thanhPhanFull = await Promise.all(thanhPhanHoSo.map(async tp => {
                const giayTo = await queryDB(db, "SELECT MaGiayTo, TenGiayTo, SoBanChinh, SoBanSao, TenMauDon, UrlMauDon FROM giay_to WHERE thanh_phan_id = ?", [tp.id]);
                return { ...tp, GiayTo: giayTo };
            }));

            return {
                serviceType: tthc.serviceType,
                MaTTHC: tthc.MaTTHC,
                TenTTHC: tthc.TenTTHC,
                MaCoQuanCongBo: tthc.MaCoQuanCongBo,
                CapThucHien: capThucHien,
                LoaiTTHC: tthc.LoaiTTHC,
                LinhVucThucHien: linhVuc,
                TrinhTuThucHien: trinhTuFull,
                CachThucThucHien: cachThucFull,
                ThanhPhanHoSo: thanhPhanFull,
                DoiTuongThucHien: doiTuongThucHien,
                MoTaDoiTuongThucHien: tthc.MoTaDoiTuongThucHien,
                CoQuanThucHien: coQuan.filter(q => q.Loai === 'ThucHien'),
                CoQuanCoThamQuyen: coQuan.filter(q => q.Loai === 'CoThamQuyen'),
                CoQuanDuocUyQuyen: coQuan.filter(q => q.Loai === 'DuocUyQuyen'),
                CoQuanPhoiHop: coQuan.filter(q => q.Loai === 'PhoiHop'),
                DiaChiTiepNhan: tthc.DiaChiTiepNhan,
                KetQuaThucHien: ketQuaThucHien,
                CanCuPhapLy: canCuPhapLy,
                YeuCau: tthc.YeuCau,
                TTHCLienQuan: tthcLienQuan,
                TuKhoa: tthc.TuKhoa,
                IdQuyetDinhCongBo: tthc.IdQuyetDinhCongBo,
                TrangThai: tthc.TrangThai,
                MoTa: tthc.MoTa
            };
        }));

        if (typeof MaThuTucHanhChinh === "string" || (Array.isArray(MaThuTucHanhChinh) && MaThuTucHanhChinh.length === 1)) {
            return { success: true, message: "Lấy thông tin thủ tục hành chính thành công", data: finalData[0] };
        }

        return { success: true, message: "Lấy thông tin thủ tục hành chính thành công", data: finalData };
    } catch (error) {
        throw error;
    }
}
async function laydanhsachthutuchanhchinh() {
    try {
        const tthcRows = await queryDB(db, "SELECT * FROM tthc", []);
        if (!tthcRows || tthcRows.length === 0) {
            return { success: false, message: "Không có thủ tục hành chính nào", data: [] };
        }

        const finalData = await Promise.all(tthcRows.map(async tthc => {
            const tthcId = tthc.id;

            const [
                capThucHien,
                linhVuc,
                trinhTuThucHien,
                cachThucThucHien,
                thanhPhanHoSo,
                doiTuongThucHien,
                coQuan,
                ketQuaThucHien,
                canCuPhapLy,
                tthcLienQuan
            ] = await Promise.all([
                queryDB(db, "SELECT CapThucHien, TenCap FROM cap_thuc_hien WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT MaLinhVuc, TenLinhVuc FROM linh_vuc WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT id, TruongHop FROM trinh_tu_thuc_hien WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT id, Kenh FROM cach_thuc_thuc_hien WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT id, TruongHop FROM thanh_phan_ho_so WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT MaDoiTuong, TenDoiTuong FROM doi_tuong_thuc_hien WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT Loai, MaDonVi, TenDonVi FROM co_quan WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT MaGiayTo, TenGiayTo FROM ket_qua_thuc_hien WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT SoVanBan, TenVanBan FROM can_cu_phap_ly WHERE tthc_id = ?", [tthcId]),
                queryDB(db, "SELECT MaTTHC, TenTTHC FROM tthc_lien_quan WHERE tthc_id = ?", [tthcId])
            ]);

            const trinhTuFull = await Promise.all(trinhTuThucHien.map(async tt => {
                const trinhTu = await queryDB(db, "SELECT TenTrinhTu FROM trinh_tu WHERE trinh_tu_thuc_hien_id = ?", [tt.id]);
                return { TruongHop: tt.TruongHop, TrinhTu: trinhTu };
            }));

            const cachThucFull = await Promise.all(cachThucThucHien.map(async c => {
                const thoiGian = await queryDB(db, "SELECT id, ThoiGianGiaiQuyet, DonViTinh, MoTa FROM thoi_gian_giai_quyet WHERE cach_thuc_id = ?", [c.id]);
                const thoiGianFull = await Promise.all(thoiGian.map(async tgq => {
                    const phiLePhi = await queryDB(db, "SELECT MaPhiLePhi, SoTien, DonVi, MoTa FROM phi_le_phi WHERE thoi_gian_id = ?", [tgq.id]);
                    return { ...tgq, PhiLePhi: phiLePhi };
                }));
                return { ...c, ThoiGianGiaiQuyet: thoiGianFull };
            }));

            const thanhPhanFull = await Promise.all(thanhPhanHoSo.map(async tp => {
                const giayTo = await queryDB(db, "SELECT MaGiayTo, TenGiayTo, SoBanChinh, SoBanSao, TenMauDon, UrlMauDon FROM giay_to WHERE thanh_phan_id = ?", [tp.id]);
                return { ...tp, GiayTo: giayTo };
            }));

            return {
                serviceType: tthc.serviceType,
                MaTTHC: tthc.MaTTHC,
                TenTTHC: tthc.TenTTHC,
                MaCoQuanCongBo: tthc.MaCoQuanCongBo,
                CapThucHien: capThucHien,
                LoaiTTHC: tthc.LoaiTTHC,
                LinhVucThucHien: linhVuc,
                TrinhTuThucHien: trinhTuFull,
                CachThucThucHien: cachThucFull,
                ThanhPhanHoSo: thanhPhanFull,
                DoiTuongThucHien: doiTuongThucHien,
                MoTaDoiTuongThucHien: tthc.MoTaDoiTuongThucHien,
                CoQuanThucHien: coQuan.filter(q => q.Loai === 'ThucHien'),
                CoQuanCoThamQuyen: coQuan.filter(q => q.Loai === 'CoThamQuyen'),
                CoQuanDuocUyQuyen: coQuan.filter(q => q.Loai === 'DuocUyQuyen'),
                CoQuanPhoiHop: coQuan.filter(q => q.Loai === 'PhoiHop'),
                DiaChiTiepNhan: tthc.DiaChiTiepNhan,
                KetQuaThucHien: ketQuaThucHien,
                CanCuPhapLy: canCuPhapLy,
                YeuCau: tthc.YeuCau,
                TTHCLienQuan: tthcLienQuan,
                TuKhoa: tthc.TuKhoa,
                IdQuyetDinhCongBo: tthc.IdQuyetDinhCongBo,
                TrangThai: tthc.TrangThai,
                MoTa: tthc.MoTa
            };
        }));

        return { success: true, message: "Lấy danh sách thủ tục hành chính thành công", data: finalData };
    } catch (error) {
        throw error;
    }
}
function laydanhsachvanbanlienthongtulgsp(ServiceType, MessageType) {
    return new Promise((resolve, reject) => {
        let query = "SELECT * FROM van_ban_lien_thong_LGSP";
        let params = [];

        if (ServiceType && MessageType) {
            query += " WHERE ServiceType = ? AND MessageType = ?";
            params.push(ServiceType, MessageType);
        } else if (ServiceType) {
            query += " WHERE ServiceType = ?";
            params.push(ServiceType);
        } else if (MessageType) {
            query += " WHERE MessageType = ?";
            params.push(MessageType);
        }

        db.query(query, params, (err, rows) => {
            if (err) return reject(err);
            if (rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy thông tin cơ bản về văn bản liên thông",
                    data: []
                });
            }
            resolve({
                success: true,
                message: "Lấy thông tin cơ bản về văn bản liên thông thành công",
                data: rows
            });
        });
    });
}
function laydulieuvesolieuquyhoachsudungdat(mavung, idgiaidoan) {
    return new Promise((resolve, reject) => {
        let query = `SELECT * FROM so_lieu_quy_hoach_su_dung_dat WHERE mavungquyhoach = ?`;
        let params = [mavung];

        if (idgiaidoan) {
            query += ` AND giaidoanquyhoach = ?`;
            params.push(idgiaidoan);
        }

        db.query(query, params, (err, rows) => {
            if (err) return reject(err);
            if (rows.length === 0) {
                return resolve({ 
                    success: false, 
                    message: "Không tìm thấy số liệu quy hoạch sử dụng đất", 
                    data: [] 
                });
            }
            resolve({
                success: true,
                message: "Lấy dữ liệu về số liệu quy hoạch sử dụng đất thành công",
                data: rows
            });
        });
    });
}
function chuyenhosotuphanmemmotcuasangphanmemqlvbtndh(mahoso) {
    return new Promise((resolve, reject) => {
        let query = `SELECT * FROM hosomotcua`;
        let params = [];

        if (typeof mahoso === "string" && mahoso.trim() !== "") {
            query += ` WHERE mahosomotcua = ?`;
            params = [mahoso.trim()];
        } else if (Array.isArray(mahoso) && mahoso.length > 0) {
            const placeholders = mahoso.map(() => "?").join(", ");
            query += ` WHERE mahosomotcua IN (${placeholders})`;
            params = mahoso;
        }
        db.query(query, params, (err, rows) => {
            if (err) return reject(err);
            if (!rows || rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy hồ sơ một cửa",
                    data: []
                });
            }
            resolve({
                success: true,
                message: "Lấy dữ liệu hồ sơ một cửa thành công",
                data: rows
            });
        });
    });
}
function guiketquagiaiquyethstuphanmemqlvbtndhsangphanmemmotcua(mahoso) {
    return new Promise((resolve, reject) => {
        let query = `SELECT * FROM dong_bo_kq`;
        let params = [];

        if (typeof mahoso === "string" && mahoso.trim() !== "") {
            query += ` WHERE MaHoSo = ?`;
            params = [mahoso.trim()];
        } else if (Array.isArray(mahoso) && mahoso.length > 0) {
            const placeholders = mahoso.map(() => "?").join(", ");
            query += ` WHERE MaHoSo IN (${placeholders})`;
            params = mahoso;
        }
        db.query(query, params, (err, rows) => {
            if (err) return reject(err);
            if (!rows || rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy kết quả giải quyết HS",
                    data: []
                });
            }
            resolve({
                success: true,
                message: "Gửi kết quả giải quyết HS từ phần mềm QLVB&TNĐH sang phần mềm một cửa thành công",
                data: rows
            });
        });
    });
}
function themmoidonvilienthongtulgsp(code, name, email, phone) {
    return new Promise((resolve, reject) => {
        const query = `
            INSERT INTO articulation_unit (code, name, email, phone)
            VALUES (?, ?, ?, ?)
        `;
        const params = [code, name, email, phone];

        db.query(query, params, (err, result) => {
            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return resolve({
                        success: false,
                        message: `Thêm mới đơn vị liên thông thất bại: Mã đơn vị '${code}' đã tồn tại`,
                    });
                }
                return resolve({
                    success: false,
                    message: "Thêm mới đơn vị liên thông thất bại: " + err.message,
                });
            }
            db.query("SELECT * FROM don_vi WHERE id = ?", [result.insertId], (err2, rows) => {
                if (err2) {
                    return reject(err2);
                }

                resolve({
                    success: true,
                    message: "Thêm mới đơn vị liên thông thành công",
                });
            });
        });
    });
}
function dongbodonvilienthong(code) {
    return new Promise((resolve, reject) => {
        let query = `SELECT * FROM don_vi`;
        let params = [];

        if (code && Array.isArray(code) && code.length > 0) {
            query += ` WHERE code IN (?)`;
            params.push(code);
        } else if (typeof code === "string" && code.trim() !== "") {
            query += ` WHERE code = ?`;
            params.push(code.trim());
        }
        db.query(query, params, (err, rows) => {
            if (err) return reject(err);
            if (rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy đơn vị liên thông",
                    data: []
                });
            }
            resolve({
                success: true,
                message: "Lấy dữ liệu đơn vị liên thông thành công",
                data: rows
            });
        });
    });
}
function chuyendulieubenhandientu(mabenhan) {
    return new Promise((resolve, reject) => {
        let query = `SELECT * FROM emr_template`;
        let params = [];

        if (mabenhan && Array.isArray(mabenhan) && mabenhan.length > 0) {
            query += ` WHERE code IN (?)`;
            params.push(mabenhan);
        } else if (typeof mabenhan === "string" && mabenhan.trim() !== "") {
            query += ` WHERE code = ?`;
            params.push(mabenhan.trim());
        }
        db.query(query, params, (err, rows) => {
            if (err) return reject(err);
            if (rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy bệnh án điện tử",
                    data: []
                });
            }
            resolve({
                success: true,
                message: "Lấy dữ liệu bệnh án điện tử thành công",
                data: rows
            });
        });
    });
}
function laydulieubenhandientutheomabenhan(mabenhan) {
    return new Promise((resolve, reject) => {
        let query = `SELECT * FROM emr_template`;
        let params = [];

        if (mabenhan && Array.isArray(mabenhan) && mabenhan.length > 0) {
            query += ` WHERE code IN (?)`;
            params.push(mabenhan);
        } else if (typeof mabenhan === "string" && mabenhan.trim() !== "") {
            query += ` WHERE code = ?`;
            params.push(mabenhan.trim());
        }
        db.query(query, params, (err, rows) => {
            if (err) return reject(err);
            if (rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy bệnh án điện tử",
                    data: []
                });
            }
            resolve({
                success: true,
                message: "Lấy dữ liệu bệnh án điện tử thành công",
                data: rows
            });
        });
    });
}
function laydanhsachtthccapgiaypheplaixe(filters = {}) {
    return new Promise((resolve, reject) => {
        let query = `
            SELECT t.*, h.*
            FROM tthc_cap_gplx t
            LEFT JOIN ho_so_cap_gplx h ON t.ho_so_id = h.id
            WHERE 1=1
        `;
        let params = [];

        // Filter cho bảng tthc_cap_gplx
        if (filters.ma_tthc) {
            query += ` AND t.ma_tthc = ?`;
            params.push(filters.ma_tthc);
        }
        if (filters.trang_thai) {
            query += ` AND t.trang_thai = ?`;
            params.push(filters.trang_thai);
        }
        if (filters.ngay_thuc_hien_start && filters.ngay_thuc_hien_end) {
            query += ` AND t.ngay_thuc_hien BETWEEN ? AND ?`;
            params.push(filters.ngay_thuc_hien_start, filters.ngay_thuc_hien_end);
        }

        // Filter cho bảng ho_so_cap_gplx
        if (filters.ho_ten) {
            query += ` AND h.ho_ten LIKE ?`;
            params.push(`%${filters.ho_ten}%`);
        }
        if (filters.hang_gplx) {
            query += ` AND h.hang_gplx = ?`;
            params.push(filters.hang_gplx);
        }
        if (filters.trang_thai_ho_so) {
            query += ` AND h.trang_thai_ho_so = ?`;
            params.push(filters.trang_thai_ho_so);
        }
        if (filters.ngay_nop_start && filters.ngay_nop_end) {
            query += ` AND h.ngay_nop BETWEEN ? AND ?`;
            params.push(filters.ngay_nop_start, filters.ngay_nop_end);
        }

        // Phân trang
        if (filters.limit && filters.offset) {
            query += ` LIMIT ? OFFSET ?`;
            params.push(parseInt(filters.limit), parseInt(filters.offset));
        }

        db.query(query, params, (err, rows) => {
            if (err) {
                return reject(new Error(`Lỗi truy vấn cơ sở dữ liệu: ${err.message}`));
            }
            if (rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy thủ tục hành chính cấp giấy phép lái xe",
                    data: []
                });
            }
            resolve({
                success: true,
                message: "Lấy danh sách thủ tục hành chính cấp giấy phép lái xe thành công",
                data: rows
            });
        });
    });
}
function laytoanbobaocao(filters = {}, func, access_token, report_code, org, Period) {
    return new Promise((resolve, reject) => {
        const updatedFilters = {
            ...filters,
            ma_bao_cao: report_code,
            ma_don_vi: org,
            ky_bao_cao: Period
        };
        let query = `
            SELECT 
                bcd.*, 
                bcls.hanh_dong, bcls.chi_tiet, bcls.nguoi_thuc_hien, bcls.thoi_gian AS thoi_gian_lich_su,
                bctt.ma_trang_thai, bctt.mo_ta_trang_thai, bctt.phien_ban, bctt.noi_dung_phien_hoi, bctt.thoi_gian_cap_nhat AS thoi_gian_cap_nhat_trang_thai,
                bcfd.ten_file, bcfd.loai_file, bcfd.kich_thuoc, bcfd.mo_ta AS mo_ta_file, bcfd.dien_giai
            FROM bao_cao_du_lieu bcd
            LEFT JOIN bao_cao_lich_su bcls ON bcd.ma_bao_cao = bcls.ma_bao_cao AND bcd.ma_don_vi = bcls.ma_don_vi AND bcd.ky_bao_cao = bcls.ky_bao_cao
            LEFT JOIN bao_cao_trang_thai bctt ON bcd.ma_bao_cao = bctt.ma_bao_cao AND bcd.ma_don_vi = bctt.ma_don_vi AND bcd.ky_bao_cao = bctt.ky_bao_cao
            LEFT JOIN bao_cao_file_dinh_kem bcfd ON bcd.ma_bao_cao = bcfd.ma_bao_cao AND bcd.ma_don_vi = bcfd.ma_don_vi AND bcd.ky_bao_cao = bcfd.ky_bao_cao
            WHERE 1=1
        `;
        let params = [];
        if (updatedFilters.searchText) {
            const searchPattern = `%${updatedFilters.searchText.trim()}%`;
            query += `
                AND (
                    bcd.ma_bao_cao LIKE ?
                    OR bcd.ma_chi_tieu LIKE ?
                    OR bctt.mo_ta_trang_thai LIKE ?
                    OR bcfd.ten_file LIKE ?
                    OR bcfd.dien_giai LIKE ?
                )
            `;
            params.push(searchPattern, searchPattern, searchPattern, searchPattern, searchPattern);
        }
        if (updatedFilters.ma_bao_cao) {
            query += ` AND bcd.ma_bao_cao = ?`;
            params.push(updatedFilters.ma_bao_cao);
        }
        if (updatedFilters.ma_don_vi) {
            query += ` AND bcd.ma_don_vi = ?`;
            params.push(updatedFilters.ma_don_vi);
        }
        if (updatedFilters.ky_bao_cao) {
            query += ` AND bcd.ky_bao_cao = ?`;
            params.push(updatedFilters.ky_bao_cao);
        }
        if (updatedFilters.ma_chi_tieu) {
            query += ` AND bcd.ma_chi_tieu = ?`;
            params.push(updatedFilters.ma_chi_tieu);
        }
        if (updatedFilters.ma_trang_thai) {
            query += ` AND bctt.ma_trang_thai = ?`;
            params.push(updatedFilters.ma_trang_thai);
        }
        if (updatedFilters.ten_file) {
            query += ` AND bcfd.ten_file LIKE ?`;
            params.push(`%${updatedFilters.ten_file.trim()}%`);
        }
        if (updatedFilters.dien_giai) {
            query += ` AND bcfd.dien_giai LIKE ?`;
            params.push(`%${updatedFilters.dien_giai.trim()}%`);
        }
        if (updatedFilters.thoi_gian_tao_start && updatedFilters.thoi_gian_tao_end) {
            query += ` AND bcd.thoi_gian_tao BETWEEN ? AND ?`;
            params.push(updatedFilters.thoi_gian_tao_start, updatedFilters.thoi_gian_tao_end);
        }
        if (updatedFilters.limit && updatedFilters.offset) {
            query += ` LIMIT ? OFFSET ?`;
            params.push(parseInt(updatedFilters.limit), parseInt(updatedFilters.offset));
        }
        db.query(query, params, (err, rows) => {
            if (err) {
                return reject(new Error(`Lỗi truy vấn cơ sở dữ liệu: ${err.message}`));
            }
            if (rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy thông tin trạng thái báo cáo",
                    data: []
                });
            }
            resolve({
                success: true,
                message: "Lấy thông tin trạng thái báo cáo thành công",
                data: rows
            });
        });
    });
}
function laythongtintrangthaibaocao( report_code, org, Period) {
    return new Promise((resolve, reject) => {
        let query = `
            SELECT 
                phien_ban AS version,
                ma_trang_thai AS code,
                noi_dung_phien_hoi AS description
            FROM bao_cao_trang_thai
            WHERE ma_bao_cao = ? 
                AND ma_don_vi = ? 
                AND ky_bao_cao = ?
        `;
        let params = [report_code, org, Period];

        db.query(query, params, (err, rows) => {
            if (err) {
                return reject(new Error(`Lỗi truy vấn cơ sở dữ liệu: ${err.message}`));
            }
            if (rows.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy thông tin trạng thái báo cáo",
                    data: []
                });
            }

            const result = rows.map(row => ({
                version: row.version,
                data: {
                    code: row.code,
                    description: row.description
                }
            }));

            resolve({
                success: true,
                message: "Lấy thông tin trạng thái báo cáo thành công",
                data: result
            });
        });
    });
}
function dichvucapnhatthongtintrangthaibaocao(id, updateData) {
    return new Promise((resolve, reject) => {
        if (!id) {
            return resolve({
                success: false,
                message: "Thiếu thông tin bắt buộc: id",
                data: []
            });
        }
        if (!updateData || Object.keys(updateData).length === 0) {
            return resolve({
                success: false,
                message: "Không có dữ liệu để cập nhật",
                data: []
            });
        }
        const allowedFields = [
            'ma_bao_cao',
            'ma_don_vi',
            'ky_bao_cao',
            'ma_trang_thai',
            'mo_ta_trang_thai',
            'phien_ban',
            'noi_dung_phien_hoi',
            'thoi_gian_cap_nhat',
            'nguoi_cap_nhat',
            'loai_cap_nhat'
        ];
        const fieldsToUpdate = Object.keys(updateData).filter(field => allowedFields.includes(field));
        if (fieldsToUpdate.length === 0) {
            return resolve({
                success: false,
                message: "Không có trường hợp lệ để cập nhật",
                data: []
            });
        }
        const formatDateForMySQL = (date) => {
            if (!date) return null;
            const d = new Date(date);
            if (isNaN(d.getTime())) return null;
            return d.toLocaleString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }).replace('T', ' ').split('.')[0];
        };
        const finalUpdateData = {
            ...updateData,
            thoi_gian_cap_nhat: updateData.thoi_gian_cap_nhat
                ? formatDateForMySQL(updateData.thoi_gian_cap_nhat)
                : formatDateForMySQL(new Date())
        };
        db.query('SELECT id FROM bao_cao_trang_thai WHERE id = ?', [id], (checkErr, checkResult) => {
            if (checkErr) {
                return reject(new Error(`Lỗi khi kiểm tra bản ghi: ${checkErr.message}`));
            }
            if (checkResult.length === 0) {
                return resolve({
                    success: false,
                    message: "Không tìm thấy bản ghi với id này",
                    data: []
                });
            }
            const setClause = fieldsToUpdate.map(field => `${field} = ?`).join(', ');
            const params = fieldsToUpdate.map(field => finalUpdateData[field]).concat([id]);
            const updateQuery = `
                UPDATE bao_cao_trang_thai
                SET ${setClause}
                WHERE id = ?
            `;
            db.query(updateQuery, params, (err, result) => {
                if (err) {
                    if (err.code === 'ER_DUP_ENTRY') {
                        return resolve({
                            success: false,
                            message: "Cập nhật thất bại do trùng lặp khóa unique_trang_thai",
                            data: []
                        });
                    }
                    return reject(new Error(`Lỗi khi cập nhật cơ sở dữ liệu: ${err.message}`));
                }
                if (result.affectedRows === 0) {
                    return resolve({
                        success: false,
                        message: "Không tìm thấy bản ghi để cập nhật",
                        data: []
                    });
                }
                const selectQuery = `
                    SELECT 
                        phien_ban AS version,
                        ma_trang_thai AS code,
                        noi_dung_phien_hoi AS description
                    FROM bao_cao_trang_thai
                    WHERE id = ?
                `;
                db.query(selectQuery, [id], (selectErr, rows) => {
                    if (selectErr) {
                        return reject(new Error(`Lỗi khi truy vấn bản ghi đã cập nhật: ${selectErr.message}`));
                    }
                    const responseData = rows.map(row => ({
                        version: row.version,
                        data: {
                            code: row.code,
                            description: row.description
                        },
                        code: row.code
                    }));
                    resolve({
                        success: true,
                        message: "Cập nhật thông tin trạng thái báo cáo thành công",
                        data: responseData
                    });
                });
            });
        });
    });
}
function capnhattrangthaivanbantoilgsp(docid, status) {
    return new Promise((resolve, reject) => {
        const sqlUpdate = `
            UPDATE van_ban_lien_thong_LGSP
            SET Status = ?
            WHERE DocId = ?
        `;
        const paramsUpdate = [status, docid];
        db.query(sqlUpdate, paramsUpdate, (err, result) => {
            if (err) {
                return reject(new Error(`Lỗi khi cập nhật trạng thái: ${err.message}`));
            }

            if (result.affectedRows === 0) {
                return resolve({ success: false, message: `Không tìm thấy văn bản với DocId: ${docid}` });
            }

            resolve({ success: true, message: `Cập nhật trạng thái thành công cho văn bản với DocId: ${docid}` });
        });
    });
}
function laychitietmotvanbanlienthongtulgsp(docid) {
    return new Promise((resolve, reject) => {
        const sqlSelect = `
            SELECT * FROM van_ban_lien_thong_LGSP
            WHERE DocId = ?
        `;
        const paramsSelect = [docid];
        db.query(sqlSelect, paramsSelect, (err, result) => {
            if (err) {
                return reject(new Error(`Lỗi khi truy vấn văn bản: ${err.message}`));
            }

            if (result.length === 0) {
                return resolve({ success: false, message: `Không tìm thấy văn bản với DocId: ${docid}`, data: [] });
            }

            resolve({ success: true, message: `Lấy chi tiết văn bản thành công cho DocId: ${docid}`, data: result });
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
    phanhoihososaiketqua,
    dongbothongtintaikhoanthuhuongtucongdichvucongquocgia,
    tracuuthongtincongdan,
    laythontincobanvebenhviencosoytephongkhamtu,
    laythongtinthutuchanhchinh,
    laydanhsachvanbanlienthongtulgsp,
    thongkebenhviencosoytephongkhamtutheocactieuchi,
    laydulieuvesolieuquyhoachsudungdat,
    laydanhsachthutuchanhchinh,
    chuyenhosotuphanmemmotcuasangphanmemqlvbtndh,
    guiketquagiaiquyethstuphanmemqlvbtndhsangphanmemmotcua,
    themmoidonvilienthongtulgsp,
    dongbodonvilienthong,
    chuyendulieubenhandientu,
    laydulieubenhandientutheomabenhan,
    laydanhsachtthccapgiaypheplaixe,
    laythongtintrangthaibaocao,
    dichvucapnhatthongtintrangthaibaocao,
    capnhattrangthaivanbantoilgsp,
    laychitietmotvanbanlienthongtulgsp
};
