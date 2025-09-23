const fakeApiQuanService = require("./fakeApiQuan.service");

/**
 * Controller để xử lý yêu cầu thêm mới hồ sơ.
 */
async function themMoiHoSo(req, res, next) {
    try {
        const { quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = req.body;

        // Kiểm tra dữ liệu đầu vào cơ bản
        if (!quyet_dinh_ban_hanh || !ngay_ban_hanh || !ngay_hieu_luc) {
            return res.status(400).json({ status: "fail", message: "maHoSo và tenHoSo là bắt buộc." });
        }

        const result = await fakeApiQuanService.themMoiHoSo({ quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc });
        return res.status(201).json({ status: "success", message: "Thêm mới hồ sơ thành công.", data: result });
    } catch (error) {
        console.error("Lỗi khi thêm mới hồ sơ:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}
async function themMoiVanBan(req, res, next) {
    try {
        const { quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = req.body;

        // Kiểm tra dữ liệu đầu vào cơ bản
        if (!quyet_dinh_ban_hanh || !ngay_ban_hanh || !ngay_hieu_luc) {
            return res.status(400).json({ status: "fail", message: "thiếu trường  bắt buộc." });
        }

        const result = await fakeApiQuanService.themMoiVanBan({ quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc });
        return res.status(201).json({ status: "success", message: "Thêm mới văn bản thành công.", data: result });
    } catch (error) {
        console.error("Lỗi khi thêm mới văn bản:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}
async function metadataHoSo(req, res, next) {
    try {
        // Lấy tham số từ body để filter
        const { id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = req.body;

        // Build filter object
        const filter = {};
        if (id) filter.id = id;
        if (quyet_dinh_ban_hanh) filter.quyet_dinh_ban_hanh = quyet_dinh_ban_hanh;
        if (ngay_ban_hanh) filter.ngay_ban_hanh = ngay_ban_hanh;
        if (ngay_hieu_luc) filter.ngay_hieu_luc = ngay_hieu_luc;

        // Gọi service lấy dữ liệu
        const result = await fakeApiQuanService.MetaDataHoSo(filter);

        // Trả về meta + data
        const meta = [
            { field: "id", type: "INT" },
            { field: "quyet_dinh_ban_hanh", type: "VARCHAR" },
            { field: "ngay_ban_hanh", type: "DATE" },
            { field: "ngay_hieu_luc", type: "DATE" },
        ];

        return res.status(200).json({
            status: "success",
            message: "Lấy dữ liệu văn bản thành công.",
            meta,
            data: result
        });
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu văn bản:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}
async function metadataVanBan(req, res, next) {
    try {
        // Lấy tham số từ body để filter
        const { id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = req.body;

        // Build filter object
        const filter = {};
        if (id) filter.id = id;
        if (quyet_dinh_ban_hanh) filter.quyet_dinh_ban_hanh = quyet_dinh_ban_hanh;
        if (ngay_ban_hanh) filter.ngay_ban_hanh = ngay_ban_hanh;
        if (ngay_hieu_luc) filter.ngay_hieu_luc = ngay_hieu_luc;

        // Gọi service lấy dữ liệu
        const result = await fakeApiQuanService.MetaDataVanBan(filter);

        // Trả về meta + data
        const meta = [
            { field: "id", type: "INT" },
            { field: "quyet_dinh_ban_hanh", type: "VARCHAR" },
            { field: "ngay_ban_hanh", type: "DATE" },
            { field: "ngay_hieu_luc", type: "DATE" },
        ];

        return res.status(200).json({
            status: "success",
            message: "Lấy dữ liệu văn bản thành công.",
            meta,
            data: result
        });
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu văn bản:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}
async function AllVB(req, res, next) {
    try {
        // Lấy tham số từ body để filter
        const { id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = req.body;

        // Build filter object
        const filter = {};
        if (id) filter.id = id;
        if (quyet_dinh_ban_hanh) filter.quyet_dinh_ban_hanh = quyet_dinh_ban_hanh;
        if (ngay_ban_hanh) filter.ngay_ban_hanh = ngay_ban_hanh;
        if (ngay_hieu_luc) filter.ngay_hieu_luc = ngay_hieu_luc;

        // Gọi service lấy dữ liệu
        const result = await fakeApiQuanService.AllVB(filter);

        // Trả về meta + data
        const meta = [
            { field: "id", type: "INT" },
            { field: "quyet_dinh_ban_hanh", type: "VARCHAR" },
            { field: "ngay_ban_hanh", type: "DATE" },
            { field: "ngay_hieu_luc", type: "DATE" },
        ];

        return res.status(200).json({
            status: "success",
            message: "Lấy dữ liệu văn bản thành công.",
            meta,
            data: result
        });
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu văn bản:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}
async function oneVB(req, res, next) {
    try {
        // Lấy tham số từ body để filter
        const { id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = req.body;

        // Build filter object
        const filter = {};
        if (id) filter.id = id;
        if (quyet_dinh_ban_hanh) filter.quyet_dinh_ban_hanh = quyet_dinh_ban_hanh;
        if (ngay_ban_hanh) filter.ngay_ban_hanh = ngay_ban_hanh;
        if (ngay_hieu_luc) filter.ngay_hieu_luc = ngay_hieu_luc;

        // Gọi service lấy dữ liệu
        const result = await fakeApiQuanService.oneVB(filter);

        // Trả về meta + data
        const meta = [
            { field: "id", type: "INT" },
            { field: "quyet_dinh_ban_hanh", type: "VARCHAR" },
            { field: "ngay_ban_hanh", type: "DATE" },
            { field: "ngay_hieu_luc", type: "DATE" },
        ];

        return res.status(200).json({
            status: "success",
            message: "Lấy dữ liệu văn bản thành công.",
            meta,
            data: result
        });
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu văn bản:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}
async function thongkehoso(req, res, next) {
    try {
        // Lấy tham số từ body để filter
        const { id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = req.body;

        // Build filter object
        const filter = {};
        if (id) filter.id = id;
        if (quyet_dinh_ban_hanh) filter.quyet_dinh_ban_hanh = quyet_dinh_ban_hanh;
        if (ngay_ban_hanh) filter.ngay_ban_hanh = ngay_ban_hanh;
        if (ngay_hieu_luc) filter.ngay_hieu_luc = ngay_hieu_luc;

        // Gọi service lấy dữ liệu
        const result = await fakeApiQuanService.thongkehoso(filter);

        // Trả về meta + data
        // const meta = [
        //     { field: "id", type: "INT" },
        //     { field: "quyet_dinh_ban_hanh", type: "VARCHAR" },
        //     { field: "ngay_ban_hanh", type: "DATE" },
        //     { field: "ngay_hieu_luc", type: "DATE" },
        // ];

        return res.status(200).json({
            status: "success",
            message: "Lấy dữ liệu thống kê thành công.",
            // meta,
            data: result
        });
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu văn bản:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}
async function thongkevanban(req, res, next) {
    try {
        // Lấy tham số từ body để filter
        const { id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = req.body;

        // Build filter object
        const filter = {};
        if (id) filter.id = id;
        if (quyet_dinh_ban_hanh) filter.quyet_dinh_ban_hanh = quyet_dinh_ban_hanh;
        if (ngay_ban_hanh) filter.ngay_ban_hanh = ngay_ban_hanh;
        if (ngay_hieu_luc) filter.ngay_hieu_luc = ngay_hieu_luc;

        // Gọi service lấy dữ liệu
        const result = await fakeApiQuanService.thongkevanban(filter);

        // Trả về meta + data
        // const meta = [
        //     { field: "id", type: "INT" },
        //     { field: "quyet_dinh_ban_hanh", type: "VARCHAR" },
        //     { field: "ngay_ban_hanh", type: "DATE" },
        //     { field: "ngay_hieu_luc", type: "DATE" },
        // ];

        return res.status(200).json({
            status: "success",
            message: "Lấy dữ liệu thống kê thành công.",
            // meta,
            data: result
        });
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu văn bản:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}
async function thongkehsdknuocngoai(req, res, next) {
    try {
        // Lấy tham số từ body để filter
        const { id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = req.body;

        // Build filter object
        const filter = {};
        if (id) filter.id = id;
        if (quyet_dinh_ban_hanh) filter.quyet_dinh_ban_hanh = quyet_dinh_ban_hanh;
        if (ngay_ban_hanh) filter.ngay_ban_hanh = ngay_ban_hanh;
        if (ngay_hieu_luc) filter.ngay_hieu_luc = ngay_hieu_luc;

        // Gọi service lấy dữ liệu
        const result = await fakeApiQuanService.thongkevanban(filter);

        // Trả về meta + data
        // const meta = [
        //     { field: "id", type: "INT" },
        //     { field: "quyet_dinh_ban_hanh", type: "VARCHAR" },
        //     { field: "ngay_ban_hanh", type: "DATE" },
        //     { field: "ngay_hieu_luc", type: "DATE" },
        // ];

        return res.status(200).json({
            status: "success",
            message: "Lấy dữ liệu thống kê thành công.",
            // meta,
            data: result
        });
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu văn bản:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}
async function thongkehsdk(req, res, next) {
    try {
        // Lấy tham số filter từ body
        const {
            id, ma_ho_so, ma_tthc, ten_tthc, ten_linh_vuc, kenh_thuc_hien,
            don_vi_xu_ly, ma_doi_tuong, chu_ho_so, so_dien_thoai, email, dia_chi,
            ma_tinh, ten_tinh, ma_huyen, ten_huyen, ma_xa, ten_xa,
            ngay_gui_ho_so, ngay_tiep_nhan, ngay_hen_tra, ngay_ket_thuc_xu_ly, ngay_tra,
            trang_thai_ho_so, ten_trang_thai_ho_so, nguoi_nop, ma_nguoi_nop, dien_thoai_nguoi_nop,
            email_nguoi_nop, ngay_huy_ho_so, ma_don_vi_xu_ly
        } = req.body;

        // Build filter object
        const filter = {};
        if (id) filter.id = id;
        if (ma_ho_so) filter.ma_ho_so = ma_ho_so;
        if (ma_tthc) filter.ma_tthc = ma_tthc;
        if (ten_tthc) filter.ten_tthc = ten_tthc;
        if (ten_linh_vuc) filter.ten_linh_vuc = ten_linh_vuc;
        if (kenh_thuc_hien) filter.kenh_thuc_hien = kenh_thuc_hien;
        if (don_vi_xu_ly) filter.don_vi_xu_ly = don_vi_xu_ly;
        if (ma_doi_tuong) filter.ma_doi_tuong = ma_doi_tuong;
        if (chu_ho_so) filter.chu_ho_so = chu_ho_so;
        if (so_dien_thoai) filter.so_dien_thoai = so_dien_thoai;
        if (email) filter.email = email;
        if (dia_chi) filter.dia_chi = dia_chi;
        if (ma_tinh) filter.ma_tinh = ma_tinh;
        if (ten_tinh) filter.ten_tinh = ten_tinh;
        if (ma_huyen) filter.ma_huyen = ma_huyen;
        if (ten_huyen) filter.ten_huyen = ten_huyen;
        if (ma_xa) filter.ma_xa = ma_xa;
        if (ten_xa) filter.ten_xa = ten_xa;
        if (ngay_gui_ho_so) filter.ngay_gui_ho_so = ngay_gui_ho_so;
        if (ngay_tiep_nhan) filter.ngay_tiep_nhan = ngay_tiep_nhan;
        if (ngay_hen_tra) filter.ngay_hen_tra = ngay_hen_tra;
        if (ngay_ket_thuc_xu_ly) filter.ngay_ket_thuc_xu_ly = ngay_ket_thuc_xu_ly;
        if (ngay_tra) filter.ngay_tra = ngay_tra;
        if (trang_thai_ho_so) filter.trang_thai_ho_so = trang_thai_ho_so;
        if (ten_trang_thai_ho_so) filter.ten_trang_thai_ho_so = ten_trang_thai_ho_so;
        if (nguoi_nop) filter.nguoi_nop = nguoi_nop;
        if (ma_nguoi_nop) filter.ma_nguoi_nop = ma_nguoi_nop;
        if (dien_thoai_nguoi_nop) filter.dien_thoai_nguoi_nop = dien_thoai_nguoi_nop;
        if (email_nguoi_nop) filter.email_nguoi_nop = email_nguoi_nop;
        if (ngay_huy_ho_so) filter.ngay_huy_ho_so = ngay_huy_ho_so;
        if (ma_don_vi_xu_ly) filter.ma_don_vi_xu_ly = ma_don_vi_xu_ly;

        // Gọi service lấy dữ liệu
        const result = await fakeApiQuanService.thongkehsdk(filter);

        
        

        return res.status(200).json({
            status: "success",
            message: "Lấy dữ liệu thống kê hồ sơ vận tải đường bộ thành công.",
            
            data: result
        });
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu hồ sơ vận tải đường bộ:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}
async function gplx(req, res, next) {
    try {
        // Lấy tham số filter từ body
        const {
            id, ma_dang_ky_cu, ma_dang_ky_dvc, ma_ho_so, ho_ten, ho_ten_in,
            ho_dem, ten, gioi_tinh, ngay_sinh, quoc_tich, so_cmnd_cu, so_cmnd,
            noi_cap_cmnd, ngay_cap_cmnd, noi_cu_tru, dvhc_noi_cu_tru, noi_thuong_tru,
            dvhc_noi_thuong_tru, anh_chan_dung, ma_don_vi, ngay_nhan_ho_so,
            nguoi_nhan_ho_so, ngay_hen_tra_gplx, loai_ho_so, noi_hoc_lai_xe, nam_hoc_lai_xe,
            hang_dao_tao, so_nam_lai_xe, so_km_lx_an_toan, ly_do_doi_gplx, muc_dich_doi_gplx,
            ma_don_vi_vpdk, so_gplx, so_seri_gplx, noi_cap_gplx, ngay_cap_gplx,
            ngay_het_han_gplx, hang_gplx, ngay_trung_tuyen, ma_giay_to, ten_giay_to,
            file_dinh_kem
        } = req.body;

        // Build filter object
        const filter = {};
        if (id) filter.id = id;
        if (ma_dang_ky_cu) filter.ma_dang_ky_cu = ma_dang_ky_cu;
        if (ma_dang_ky_dvc) filter.ma_dang_ky_dvc = ma_dang_ky_dvc;
        if (ma_ho_so) filter.ma_ho_so = ma_ho_so;
        if (ho_ten) filter.ho_ten = ho_ten;
        if (ho_ten_in) filter.ho_ten_in = ho_ten_in;
        if (ho_dem) filter.ho_dem = ho_dem;
        if (ten) filter.ten = ten;
        if (gioi_tinh) filter.gioi_tinh = gioi_tinh;
        if (ngay_sinh) filter.ngay_sinh = ngay_sinh;
        if (quoc_tich) filter.quoc_tich = quoc_tich;
        if (so_cmnd_cu) filter.so_cmnd_cu = so_cmnd_cu;
        if (so_cmnd) filter.so_cmnd = so_cmnd;
        if (noi_cap_cmnd) filter.noi_cap_cmnd = noi_cap_cmnd;
        if (ngay_cap_cmnd) filter.ngay_cap_cmnd = ngay_cap_cmnd;
        if (noi_cu_tru) filter.noi_cu_tru = noi_cu_tru;
        if (dvhc_noi_cu_tru) filter.dvhc_noi_cu_tru = dvhc_noi_cu_tru;
        if (noi_thuong_tru) filter.noi_thuong_tru = noi_thuong_tru;
        if (dvhc_noi_thuong_tru) filter.dvhc_noi_thuong_tru = dvhc_noi_thuong_tru;
        if (anh_chan_dung) filter.anh_chan_dung = anh_chan_dung;
        if (ma_don_vi) filter.ma_don_vi = ma_don_vi;
        if (ngay_nhan_ho_so) filter.ngay_nhan_ho_so = ngay_nhan_ho_so;
        if (nguoi_nhan_ho_so) filter.nguoi_nhan_ho_so = nguoi_nhan_ho_so;
        if (ngay_hen_tra_gplx) filter.ngay_hen_tra_gplx = ngay_hen_tra_gplx;
        if (loai_ho_so) filter.loai_ho_so = loai_ho_so;
        if (noi_hoc_lai_xe) filter.noi_hoc_lai_xe = noi_hoc_lai_xe;
        if (nam_hoc_lai_xe) filter.nam_hoc_lai_xe = nam_hoc_lai_xe;
        if (hang_dao_tao) filter.hang_dao_tao = hang_dao_tao;
        if (so_nam_lai_xe) filter.so_nam_lai_xe = so_nam_lai_xe;
        if (so_km_lx_an_toan) filter.so_km_lx_an_toan = so_km_lx_an_toan;
        if (ly_do_doi_gplx) filter.ly_do_doi_gplx = ly_do_doi_gplx;
        if (muc_dich_doi_gplx) filter.muc_dich_doi_gplx = muc_dich_doi_gplx;
        if (ma_don_vi_vpdk) filter.ma_don_vi_vpdk = ma_don_vi_vpdk;
        if (so_gplx) filter.so_gplx = so_gplx;
        if (so_seri_gplx) filter.so_seri_gplx = so_seri_gplx;
        if (noi_cap_gplx) filter.noi_cap_gplx = noi_cap_gplx;
        if (ngay_cap_gplx) filter.ngay_cap_gplx = ngay_cap_gplx;
        if (ngay_het_han_gplx) filter.ngay_het_han_gplx = ngay_het_han_gplx;
        if (hang_gplx) filter.hang_gplx = hang_gplx;
        if (ngay_trung_tuyen) filter.ngay_trung_tuyen = ngay_trung_tuyen;
        if (ma_giay_to) filter.ma_giay_to = ma_giay_to;
        if (ten_giay_to) filter.ten_giay_to = ten_giay_to;
        if (file_dinh_kem) filter.file_dinh_kem = file_dinh_kem;

        // Gọi service lấy dữ liệu
        const result = await fakeApiQuanService.gplx(filter);

        return res.status(200).json({
            status: "success",
            message: "Lấy dữ liệu thống kê hồ sơ GPLX thành công.",
            data: result
        });
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu hồ sơ GPLX:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}
async function thongketuyendung(req, res, next) {
    try {
        // Lấy tham số từ body để filter
        const { id, quyet_dinh_ban_hanh, ngay_ban_hanh, ngay_hieu_luc } = req.body;

        // Build filter object
        const filter = {};
        if (id) filter.id = id;
        if (quyet_dinh_ban_hanh) filter.quyet_dinh_ban_hanh = quyet_dinh_ban_hanh;
        if (ngay_ban_hanh) filter.ngay_ban_hanh = ngay_ban_hanh;
        if (ngay_hieu_luc) filter.ngay_hieu_luc = ngay_hieu_luc;

        // Gọi service lấy dữ liệu
        const result = await fakeApiQuanService.thongketuyendung(filter);

        // Trả về meta + data
        // const meta = [
        //     { field: "id", type: "INT" },
        //     { field: "quyet_dinh_ban_hanh", type: "VARCHAR" },
        //     { field: "ngay_ban_hanh", type: "DATE" },
        //     { field: "ngay_hieu_luc", type: "DATE" },
        // ];

        return res.status(200).json({
            status: "success",
            message: "Lấy dữ liệu thống kê thành công.",
            // meta,
            data: result
        });
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu văn bản:", error);
        return res.status(500).json({ status: "error", message: "Có lỗi xảy ra trên server." });
    }
}


module.exports = { themMoiHoSo, themMoiVanBan,metadataHoSo,metadataVanBan,AllVB,oneVB ,thongkehoso,thongkevanban,thongkehsdk,thongkehsdknuocngoai,gplx,thongketuyendung};