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
function capNhatTienDoHoSo(data) {
    return new Promise((resolve, reject) => {
        const requiredFields = ['MaHoSo', 'NguoiXuLy', 'ThoiDiemXuLy', 'TrangThai'];
        for (const field of requiredFields) {
            if (!data[field]) {
                return reject({ code: 400, message: `Missing required field: ${field}` });
            }
        }

        const dateFields = ['ThoiDiemXuLy', 'NgayBatDau', 'NgayKetThucTheoQuyDinh'];
        for (const dateField of dateFields) {
            if (data[dateField] && !isValidDateFormat(data[dateField])) {
                return reject({ code: 400, message: `Invalid date format for ${dateField}. Expected: yyyyMMddHHmmss` });
            }
        }

        // 🔎 Check xem MaHoSo đã tồn tại chưa
        const checkSql = `SELECT 1 FROM dvcqg_ho_so_tien_do_xu_ly WHERE ma_ho_so = ? LIMIT 1`;
        db.query(checkSql, [data.MaHoSo], (err, rows) => {
            if (err) {
                console.error("Error checking MaHoSo:", err);
                return reject({ code: 500, message: "Database error" });
            }

            if (rows.length > 0) {
                // 🚨 Nếu đã tồn tại thì báo 409 Conflict
                return reject({ code: 409, message: `Mã hồ sơ ${data.MaHoSo} đã tồn tại (Conflict)` });
            }

            // Nếu chưa có thì INSERT mới
            const insertSql = `
                INSERT INTO dvcqg_ho_so_tien_do_xu_ly
                (ma_ho_so, nguoi_xu_ly, chuc_danh, thoi_diem_xu_ly,
                 phong_ban_xu_ly, noi_dung_xu_ly, trang_thai,
                 ngay_bat_dau, ngay_ket_thuc_theo_quy_dinh)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;

            const params = [
                data.MaHoSo,
                data.NguoiXuLy,
                data.ChucDanh || null,
                convertToMySQLDateTime(data.ThoiDiemXuLy),
                data.PhongBanXuLy || null,
                data.NoiDungXuLy || null,
                data.TrangThai,
                convertToMySQLDateTime(data.NgayBatDau),
                convertToMySQLDateTime(data.NgayKetThucTheoQuyDinh)
            ];

            db.query(insertSql, params, (err, results) => {
                if (err) {
                    console.error("Error inserting capNhatTienDoHoSo:", err);
                    return reject({ code: 500, message: "Database error" });
                }

                resolve({
                    success: true,
                    affectedRows: results.affectedRows,
                    insertId: results.insertId,
                    message: "Data inserted successfully"
                });
            });
        });
    });
}


function formatDateTime(dt) {
    if (!dt) return null;
    const iso = new Date(dt).toISOString().slice(0, 19).replace("T", " ");
    return iso;
}

function isValidDateFormat(dateStr) {
    return /^\d{14}$/.test(dateStr);
}

function convertToMySQLDateTime(dateStr) {
    if (!dateStr) return null;
    if (!isValidDateFormat(dateStr)) return null;

    const year = dateStr.substring(0, 4);
    const month = dateStr.substring(4, 6);
    const day = dateStr.substring(6, 8);
    const hour = dateStr.substring(8, 10);
    const minute = dateStr.substring(10, 12);
    const second = dateStr.substring(12, 14);

    return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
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
    capNhatTienDoHoSo
};
