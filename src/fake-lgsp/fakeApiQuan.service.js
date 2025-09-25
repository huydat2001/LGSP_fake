const connectDBMySql = require("../config/mySqlDB");
const db = connectDBMySql();

/**
 * Thêm mới một hồ sơ vào cơ sở dữ liệu.
 * @param {object} hoSoData - Dữ liệu hồ sơ cần thêm, ví dụ: { maHoSo, tenHoSo, trangThai }.
 * @returns {Promise<object>} - Promise trả về kết quả từ DB.
 */
function themMoiHoSo(hoSoData) {
    return new Promise((resolve, reject) => {
        const { quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = hoSoData;
        const sql = "INSERT INTO ho_so (quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc) VALUES (?, ?, ?)";
        const params = [quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc];

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve({ id: results.insertId, ...hoSoData });
        });
    });
}
function themMoiVanBan(VanBanData) {
    return new Promise((resolve, reject) => {
        const { quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = VanBanData;
        const sql = "INSERT INTO van_ban (quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc) VALUES (?, ?, ?)";
        const params = [quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc];

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve({ id: results.insertId, ...VanBanData });
        });
    });
}
function MetaDataHoSo(filter = {}) {
    return new Promise((resolve, reject) => {
        // filter là object có thể chứa các điều kiện như { quyet_dinh_ban_hanh: 'HS-2024-001' }
        let sql = "SELECT id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc FROM ho_so_metadata";
        const params = [];

        // Nếu có filter, nối vào WHERE
        const keys = Object.keys(filter);
        if (keys.length > 0) {
            const conditions = keys.map(key => {
                params.push(filter[key]);
                return `${key} = ?`;
            });
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results); // trả về array các row
        });
    });
}
function MetaDataVanBan(filter = {}) {
    return new Promise((resolve, reject) => {
        // filter là object có thể chứa các điều kiện như { quyet_dinh_ban_hanh: 'HS-2024-001' }
        let sql = "SELECT id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc FROM van_ban_metadata";
        const params = [];

        // Nếu có filter, nối vào WHERE
        const keys = Object.keys(filter);
        if (keys.length > 0) {
            const conditions = keys.map(key => {
                params.push(filter[key]);
                return `${key} = ?`;
            });
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results); // trả về array các row
        });
    });
}

function AllVB(filter = {}) {
    return new Promise((resolve, reject) => {
        // filter là object có thể chứa các điều kiện như { quyet_dinh_ban_hanh: 'HS-2024-001' }
        let sql = "SELECT id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc FROM van_ban_ho_so";
        const params = [];

        // Nếu có filter, nối vào WHERE
        const keys = Object.keys(filter);
        if (keys.length > 0) {
            const conditions = keys.map(key => {
                params.push(filter[key]);
                return `${key} = ?`;
            });
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results); // trả về array các row
        });
    });
}
function oneVB(filter = {}) {
    return new Promise((resolve, reject) => {
        // filter là object có thể chứa các điều kiện như { quyet_dinh_ban_hanh: 'HS-2024-001' }
        let sql = "SELECT id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc FROM van_ban";
        const params = [];

        // Nếu có filter, nối vào WHERE
        const keys = Object.keys(filter);
        if (keys.length > 0) {
            const conditions = keys.map(key => {
                params.push(filter[key]);
                return `${key} = ?`;
            });
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results); // trả về array các row
        });
    });
}
function thongkehoso(filter = {}) {
    return new Promise((resolve, reject) => {
        // filter là object có thể chứa các điều kiện như { quyet_dinh_ban_hanh: 'HS-2024-001' }
        let sql = "SELECT id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc FROM ho_so_metadata";
        const params = [];

        // Nếu có filter, nối vào WHERE
        const keys = Object.keys(filter);
        if (keys.length > 0) {
            const conditions = keys.map(key => {
                params.push(filter[key]);
                return `${key} = ?`;
            });
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results); // trả về array các row
        });
    });
}
function thongkevanban(filter = {}) {
    return new Promise((resolve, reject) => {
        // filter là object có thể chứa các điều kiện như { quyet_dinh_ban_hanh: 'HS-2024-001' }
        let sql = "SELECT id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc FROM thong_ke_van_ban";
        const params = [];

        // Nếu có filter, nối vào WHERE
        const keys = Object.keys(filter);
        if (keys.length > 0) {
            const conditions = keys.map(key => {
                params.push(filter[key]);
                return `${key} = ?`;
            });
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results); // trả về array các row
        });
    });
}
function thongkehsdknuocngoai(filter = {}) {
    return new Promise((resolve, reject) => {
        // filter là object có thể chứa các điều kiện như { quyet_dinh_ban_hanh: 'HS-2024-001' }
        let sql = "SELECT id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc FROM ho_so_dau_tu_nuoc_ngoai";
        const params = [];

        // Nếu có filter, nối vào WHERE
        const keys = Object.keys(filter);
        if (keys.length > 0) {
            const conditions = keys.map(key => {
                params.push(filter[key]);
                return `${key} = ?`;
            });
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results); // trả về array các row
        });
    });
}
function thongkehsdk(filter = {}) {
    return new Promise((resolve, reject) => {
        // Chọn tất cả các trường từ bảng ho_so_van_tai_duong_bo
        let sql = `SELECT
            id, ma_ho_so, ma_tthc, ten_tthc, ten_linh_vuc, trich_yeu_ho_so, kenh_thuc_hien,
            don_vi_xu_ly, ma_doi_tuong, chu_ho_so, so_dien_thoai, email, dia_chi,
            ma_tinh, ten_tinh, ma_huyen, ten_huyen, ma_xa, ten_xa,
            ngay_gui_ho_so, ngay_tiep_nhan, ngay_hen_tra, ngay_ket_thuc_xu_ly, ngay_tra,
            trang_thai_ho_so, ten_trang_thai_ho_so, nguoi_nop, ma_nguoi_nop,
            dien_thoai_nguoi_nop, email_nguoi_nop, ngay_huy_ho_so, ma_don_vi_xu_ly,
            created_at, updated_at
        FROM ho_so_van_tai_duong_bo`;

        const params = [];

        // Nếu có filter, nối vào WHERE
        const keys = Object.keys(filter);
        if (keys.length > 0) {
            const conditions = keys.map(key => {
                params.push(filter[key]);
                return `${key} = ?`;
            });
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results); // trả về array các row
        });
    });
}
function gplx(filter = {}) {
    return new Promise((resolve, reject) => {
        // Chọn tất cả các trường từ bảng ho_so_cap_gplx
        let sql = `SELECT
            id, ma_dang_ky_cu, ma_dang_ky_dvc, ma_ho_so, ho_ten, ho_ten_in,
            ho_dem, ten, gioi_tinh, ngay_sinh, quoc_tich, so_cmnd_cu, so_cmnd,
            noi_cap_cmnd, ngay_cap_cmnd, noi_cu_tru, dvhc_noi_cu_tru, noi_thuong_tru,
            dvhc_noi_thuong_tru, anh_chan_dung, ma_don_vi, ngay_nhan_ho_so,
            nguoi_nhan_ho_so, ngay_hen_tra_gplx, loai_ho_so, noi_hoc_lai_xe, nam_hoc_lai_xe,
            hang_dao_tao, so_nam_lai_xe, so_km_lx_an_toan, ly_do_doi_gplx, muc_dich_doi_gplx,
            ma_don_vi_vpdk, so_gplx, so_seri_gplx, noi_cap_gplx, ngay_cap_gplx,
            ngay_het_han_gplx, hang_gplx, ngay_trung_tuyen, ma_giay_to, ten_giay_to,
            file_dinh_kem, created_at, updated_at
        FROM ho_so_cap_gplx`;

        const params = [];

        // Nếu có filter, nối vào WHERE
        const keys = Object.keys(filter);
        if (keys.length > 0) {
            const conditions = keys.map(key => {
                params.push(filter[key]);
                return `${key} = ?`;
            });
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results); // trả về array các row
        });
    });
}
function thongketuyendung(filter = {}) {
    return new Promise((resolve, reject) => {
        // filter là object có thể chứa các điều kiện như { quyet_dinh_ban_hanh: 'HS-2024-001' }
        let sql = "SELECT id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc FROM to_chuc_dang_ky_tuyen_dung";
        const params = [];

        // Nếu có filter, nối vào WHERE
        const keys = Object.keys(filter);
        if (keys.length > 0) {
            const conditions = keys.map(key => {
                params.push(filter[key]);
                return `${key} = ?`;
            });
            sql += " WHERE " + conditions.join(" AND ");
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results); // trả về array các row
        });
    });
}

module.exports = { themMoiHoSo, themMoiVanBan,MetaDataHoSo,MetaDataVanBan,AllVB,oneVB ,thongkehoso,thongkevanban,thongkehsdk,thongkehsdknuocngoai,gplx ,thongketuyendung};