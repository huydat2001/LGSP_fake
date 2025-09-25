const connectDBMySql = require("../config/mySqlDB");
const { v4: uuidv4 } = require("uuid");
const jwt = require("jsonwebtoken");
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
            conditions.push("docId= ?");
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
        const sqlInsert = `
        INSERT INTO sync_processed_records
        (
        Session, Madonvi, service,
        Thang, Nam, SoNhanTrongKy, SoTonKyTruoc, TongSoXuLy, 
        TongDaXuLy, TongXuLyDungHan, PhanTramXuLyDungHan, 
        TongXuLyTreHan, PhanTramXuLyTreHan, 
        TongChuaXuLy, TongChuaXuLyTrongHan, PhanTramChuaXuLyTrongHan,
        TongChuaXuLyTreHan, PhanTramChuaXuLyTreHan, 
        GhiChu, TenDonVi, LoaiThongKe
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const paramsInsert = [
            session,
            maDV,
            service,
            data.Thang,
            data.Nam,
            data.SoNhanTrongKy,
            data.SoTonKyTruoc,
            data.TongSoXuLy,
            data.TongDaXuLy,
            data.TongXuLyDungHan,
            data.PhanTramXuLyDungHan,
            data.TongXuLyTreHan,
            data.PhanTramXuLyTreHan,
            data.TongChuaXuLy,
            data.TongChuaXuLyTrongHan,
            data.PhanTramChuaXuLyTrongHan,
            data.TongChuaXuLyTreHan,
            data.PhanTramChuaXuLyTreHan,
            data.GhiChu,
            data.TenDonVi,
            data.LoaiThongKe
        ];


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
        let sql = `
            SELECT * FROM lookup_case_info_onestop
        `;
        const conditions = [];
        const params = [];

        if (madonvi) {
            conditions.push("Madonvi = ?");
            params.push(madonvi);
        }
        if (mahoso) {
            conditions.push("Mahoso = ?");
            params.push(mahoso);
        }
        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            if (results.length === 0) return resolve([]);

            const caseId = results[0].id; // lấy case_id
            const caseInfo = results[0];

            // Query song song các bảng con
            const queries = {
                TaiLieuNop: "SELECT * FROM tai_lieu_nop WHERE case_id = ?",
                DanhSachLePhi: "SELECT * FROM le_phi WHERE case_id = ?",
                DanhSachTepDinhKemKhac: "SELECT * FROM tep_dinh_kem_khac WHERE case_id = ?",
                DanhSachHoSoBoSung: "SELECT * FROM ho_so_bo_sung WHERE case_id = ?",
                DanhSachGiayToKetQua: "SELECT * FROM giay_to_ket_qua WHERE case_id = ?"
            };

            const childData = {};

            let completed = 0;
            const total = Object.keys(queries).length;

            for (const key in queries) {
                db.query(queries[key], [caseId], (err, rows) => {
                    if (err) return reject(err);
                    childData[key] = rows;
                    completed++;
                    if (completed === total) {
                        resolve({
                            ...caseInfo,
                            ...childData
                        });
                    }
                });
            }
        });
    });
}

function traCuuThongTinHoSoTrenCongDichVuCongQuocGia(madonvi, mahoso) {
    return new Promise((resolve, reject) => {
        //lookup_case_info_dichvucong
        let sql = `
            SELECT * FROM lookup_case_info_onestop
        `;
        const conditions = [];
        const params = [];

        if (madonvi) {
            conditions.push("Madonvi = ?");
            params.push(madonvi);
        }
        if (mahoso) {
            conditions.push("Mahoso = ?");
            params.push(mahoso);
        }
        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            if (results.length === 0) return resolve([]);

            const caseId = results[0].id; // lấy case_id
            const caseInfo = results[0];

            // Query song song các bảng con
            const queries = {
                TaiLieuNop: "SELECT * FROM tai_lieu_nop WHERE case_id = ?",
                DanhSachLePhi: "SELECT * FROM le_phi WHERE case_id = ?",
                DanhSachTepDinhKemKhac: "SELECT * FROM tep_dinh_kem_khac WHERE case_id = ?",
                DanhSachHoSoBoSung: "SELECT * FROM ho_so_bo_sung WHERE case_id = ?",
                DanhSachGiayToKetQua: "SELECT * FROM giay_to_ket_qua WHERE case_id = ?"
            };

            const childData = {};

            let completed = 0;
            const total = Object.keys(queries).length;

            for (const key in queries) {
                db.query(queries[key], [caseId], (err, rows) => {
                    if (err) return reject(err);
                    childData[key] = rows;
                    completed++;
                    if (completed === total) {
                        resolve({
                            ...caseInfo,
                            ...childData
                        });
                    }
                });
            }
        });
    });
}
function dongbosolieuthamdoykiennguoidunglencongdichvucongquocgia(session, maDV, service, data) {
    return new Promise((resolve, reject) => {
        const sqlInsertMain = `
    INSERT INTO dong_bo_tham_do_yk
    (NgayTongHop, TongSoNguoiDanhGia, PhanTramDanhGiaRatHaiLong,
     PhanTramDanhGiaHaiLong, PhanTramDanhGiaChuaHaiLong,
     Madonvi, TenDonVi, Session, service)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`;

        const paramsMain = [
            data.NgayTongHop,
            data.TongSoNguoiDanhGia,
            data.PhanTramDanhGiaRatHaiLong,
            data.PhanTramDanhGiaHaiLong,
            data.PhanTramDanhGiaChuaHaiLong,
            maDV,
            data.TenDonVi,
            session,
            service
        ];

        db.query(sqlInsertMain, paramsMain, (err, result) => {
            if (err) return reject(err);
            const mainId = result.insertId; // id vừa insert vào bảng chính

            // Bước 2: Chèn vào bảng chi tiết
            const sqlInsertDetail = `
        INSERT INTO ds_noidung_ykien
        (case_id, MaThuTuc, NoiDung,
         PhanTramDanhGiaDichVuRatHaiLong,
         PhanTramDanhGiaDichVuHaiLong,
         PhanTramDanhGiaDichVuChuaHaiLong)
        VALUES (?, ?, ?, ?, ?, ?)
    `;
            const paramsDetail = [
                mainId,
                data.MaThuTuc,
                data.NoiDung,
                data.PhanTramDanhGiaDichVuRatHaiLong,
                data.PhanTramDanhGiaDichVuHaiLong,
                data.PhanTramDanhGiaDichVuChuaHaiLong
            ];

            db.query(sqlInsertDetail, paramsDetail, (err2, result2) => {
                if (err2) return reject(err2);

                // Trả về dữ liệu bảng chi tiết (hoặc cả 2 bảng)
                db.query(`
    SELECT d.id, d.case_id, d.MaThuTuc, d.NoiDung,
           d.PhanTramDanhGiaDichVuRatHaiLong, d.PhanTramDanhGiaDichVuHaiLong, d.PhanTramDanhGiaDichVuChuaHaiLong,
           m.Madonvi, m.Session, m.service
    FROM ds_noidung_ykien d
    JOIN dong_bo_tham_do_yk m ON d.case_id = m.id
    WHERE d.id = ?
`, [result2.insertId], (err3, rows) => {
                    if (err3) return reject(err3);
                    resolve(rows[0]);
                });
            });
        });

    });
}
async function dongbohosolencongdichvucongquocgia(session, maDV, service, data) {
    return new Promise((resolve, reject) => {
        db.beginTransaction(async (errTran) => {
            if (errTran) return reject(errTran);

            try {
                const sql = `
                    INSERT INTO dong_bo_dvc
                    (MaHoSo, MaTTHC, TenTTHC, MaLinhVuc, TenLinhVuc,
                     KenhThucHien, ChuHoSo, LoaiDoiTuong, MaDoiTuong,
                     ThongTinKhac, Email, Fax, SoDienThoai, TrichYeuHoSo,
                     NgayTiepNhan, NgayHenTra, TrangThaiHoSo, NgayTra, ThongTinTra,
                     HinhThuc, NgayKetThucXuLy, DonViXuLy, GhiChu,
                     TaiLieuNop, DanhSachLePhi, DanhSachTepDinhKemKhac, DanhSachHoSoBoSung,
                     DanhSachGiayToBoSung, DanhSachLePhiBoSung, DanhSachGiayToKetQua,
                     DinhDanhCHS, DSKetNoiCSDL,
                     NoiNopHoSo, HoSoCoThanhPhanSoHoa, TaiKhoanDuocXacThucVoiVNeID,
                     DuocThanhToanTrucTuyen, NgayTuChoi, NgayNopHoSo,
                     Session, MaDonVi, service)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
                            ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `;

                const params = [
                    data.MaHoSo, data.MaTTHC, data.TenTTHC, data.MaLinhVuc, data.TenLinhVuc,
                    data.KenhThucHien, data.ChuHoSo, data.LoaiDoiTuong, data.MaDoiTuong,
                    data.ThongTinKhac, data.Email, data.Fax, data.SoDienThoai, data.TrichYeuHoSo,
                    data.NgayTiepNhan, data.NgayHenTra, data.TrangThaiHoSo, data.NgayTra, data.ThongTinTra,
                    data.HinhThuc, data.NgayKetThucXuLy, data.DonViXuLy, data.GhiChu,
                    data.TaiLieuNop ? JSON.stringify(data.TaiLieuNop) : null,
                    data.DanhSachLePhi ? JSON.stringify(data.DanhSachLePhi) : null,
                    data.DanhSachTepDinhKemKhac ? JSON.stringify(data.DanhSachTepDinhKemKhac) : null,
                    data.DanhSachHoSoBoSung ? JSON.stringify(data.DanhSachHoSoBoSung) : null,
                    data.DanhSachGiayToBoSung ? JSON.stringify(data.DanhSachGiayToBoSung) : null,
                    data.DanhSachLePhiBoSung ? JSON.stringify(data.DanhSachLePhiBoSung) : null,
                    data.DanhSachGiayToKetQua ? JSON.stringify(data.DanhSachGiayToKetQua) : null,
                    data.DinhDanhCHS ? JSON.stringify(data.DinhDanhCHS) : null,
                    data.DSKetNoiCSDL ? JSON.stringify(data.DSKetNoiCSDL) : null,
                    data.NoiNopHoSo, data.HoSoCoThanhPhanSoHoa, data.TaiKhoanDuocXacThucVoiVNeID,
                    data.DuocThanhToanTrucTuyen, data.NgayTuChoi, data.NgayNopHoSo,
                    session, maDV, service
                ];

                const result = await new Promise((res, rej) => {
                    db.query(sql, params, (err, result) => err ? rej(err) : res(result));
                });

                db.commit(async (errCommit) => {
                    if (errCommit) return db.rollback(() => reject(errCommit));

                    try {
                        // Lấy toàn bộ dữ liệu vừa insert
                        const sqlSelect = `SELECT * FROM dong_bo_dvc WHERE id = ?`;
                        const insertedRow = await new Promise((res, rej) => {
                            db.query(sqlSelect, [result.insertId], (err, rows) => err ? rej(err) : res(rows[0]));
                        });

                        resolve(insertedRow);
                    } catch (err) {
                        reject(err);
                    }
                });

            } catch (error) {
                db.rollback(() => reject(error));
            }
        });
    });
}




function dongboketquagiaiquyetlencongdichvucongquocgia(session, maDV, service, data) {
     return new Promise((resolve, reject) => {
         const sqlInsert = `
INSERT INTO dong_bo_kq
(Session, MaDonVi, service, MaHoSo, MaTTHC, TenTTHC, MaLinhVuc, TenLinhVuc,
 KenhThucHien, ChuHoSo, LoaiDoiTuong, MaDoiTuong, ThongTinKhac, Email, Fax, SoDienThoai,
 TrichYeuHoSo, NgayTiepNhan, NgayHenTra, TrangThaiHoSo, NgayTra, ThongTinTra,
 HinhThuc, NgayKetThucXuLy, DonViXuLy, GhiChu, TaiLieuNop, DanhSachLePhi, DanhSachTepDinhKemKhac,
 DanhSachHoSoBoSung, DanhSachGiayToBoSung, DanhSachLePhiBoSung, DanhSachGiayToKetQua,
 DinhDanhCHS, DSKetNoiCSDL, NoiNopHoSo, HoSoCoThanhPhanSoHoa, TaiKhoanDuocXacThucVoiVNeID,
 DuocThanhToanTrucTuyen, NgayTuChoi, NgayNopHoSo)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`;

const paramsInsert = [
  session || null,
  maDV || null,
  service || null,
  data.MaHoSo || null,
  data.MaTTHC || null,
  data.TenTTHC || null,
  data.MaLinhVuc || null,
  data.TenLinhVuc || null,
  data.KenhThucHien || null,
  data.ChuHoSo || null,
  data.LoaiDoiTuong || null,
  data.MaDoiTuong || null,
  data.ThongTinKhac || null,
  data.Email || null,
  data.Fax || null,
  data.SoDienThoai || null,
  data.TrichYeuHoSo || null,
  data.NgayTiepNhan || null,
  data.NgayHenTra || null,
  data.TrangThaiHoSo || null,
  data.NgayTra || null,
  data.ThongTinTra || null,
  data.HinhThuc || null,
  data.NgayKetThucXuLy || null,
  data.DonViXuLy || null,
  data.GhiChu || null,
  JSON.stringify(data.TaiLieuNop || []) ,
  JSON.stringify(data.DanhSachLePhi || []),
  JSON.stringify(data.DanhSachTepDinhKemKhac || []),
  JSON.stringify(data.DanhSachHoSoBoSung || []),
  JSON.stringify(data.DanhSachGiayToBoSung || []),
  JSON.stringify(data.DanhSachLePhiBoSung || []),
  JSON.stringify(data.DanhSachGiayToKetQua || []),
  JSON.stringify(data.DinhDanhCHS || []),
  JSON.stringify(data.DSKetNoiCSDL || []),
  data.NoiNopHoSo || null,
  data.HoSoCoThanhPhanSoHoa || null,
  data.TaiKhoanDuocXacThucVoiVNeID || null,
  data.DuocThanhToanTrucTuyen || null,
  data.NgayTuChoi || null,
  data.NgayNopHoSo || null
];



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
function getToken(username, password, grant_type) {

    const DEFAULT_ACCESS_EXPIRES_IN = 3600; // seconds (1 hour)
    const DEFAULT_REFRESH_EXPIRES_IN = 60 * 60 * 24 * 30;
    const JWT_SECRET = process.env.JWT_SECRET
    const scope = 'read write';
    const jti = uuidv4();
    const expiresIn = DEFAULT_ACCESS_EXPIRES_IN; // giây

    const payload = {
        sub: username,       // subject - username
        scope,               // phạm vi quyền
        jti,
    }
    const accessToken = jwt.sign(payload, JWT_SECRET, {
        algorithm: 'HS256',
        expiresIn, // giây
    });
    const refreshToken = uuidv4();
    return {
        access_token: accessToken,
        token_type: 'Bearer',
        refresh_token: refreshToken,
        expires_in: expiresIn,
        scope,
        jti,
    };
}




function thongkesoluongnguoilaodongthamgiabaohiem(startDate, endDate) {
    return new Promise((resolve, reject) => {
        let sql = `
            SELECT 
                id, quyetdinhbanhanh, ngaybanhanh, ngayhieuluc
            FROM thongke_soluong_baohiem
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
    });
}
function laydanhmucketquathutuchanhchinh(page, pagesite) {
    return new Promise((resolve, reject) => {
        const offset = (page - 1) * pagesite;
        const sqlSelect = `
            SELECT data 
            FROM dm_kq_tthc
            LIMIT ?, ?
        `;

         db.query(sqlSelect , [+offset, +pagesite], (err, result) => {
            if (err) return reject(err);
            resolve(result);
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
    getToken,

    thongkesoluongnguoilaodongthamgiabaohiem,
    laydanhmucketquathutuchanhchinh
};
