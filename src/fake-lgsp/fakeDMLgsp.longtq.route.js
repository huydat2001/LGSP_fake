const { Router } = require("express");
const fakeDMLgspRoute = Router();

const fakeDMLgspCtl = require("./fakeDMLgsp.longtq.controller");

fakeDMLgspRoute.get("/dm-duongbo", fakeDMLgspCtl.dmDuongBo);
fakeDMLgspRoute.get("/lay-du-lieu-tthc", fakeDMLgspCtl.layDuLieuTTHC);
fakeDMLgspRoute.get("/dong-bo-tthc-qg", fakeDMLgspCtl.dongBoTTHCQG);
fakeDMLgspRoute.get("/dm-ky-bao-cao", fakeDMLgspCtl.dmKyBaoCao);
fakeDMLgspRoute.get("/dm-chi-tieu-bao-cao", fakeDMLgspCtl.dmChiTieuBaoCao);
fakeDMLgspRoute.get("/dm-che-do-bao-cao", fakeDMLgspCtl.dmCheDoBaoCao);
fakeDMLgspRoute.get("/dm-cau-truc-bieu-mau", fakeDMLgspCtl.dmCauTrucBieuMau);
fakeDMLgspRoute.get("/dm-giai-doan-quy-hoach", fakeDMLgspCtl.dmGiaiDoanQuyHoach);
fakeDMLgspRoute.get("/dm-giai-doan-ban-hanh-gia-dat", fakeDMLgspCtl.dmGiaiDoanBanHanhGiaDat);
fakeDMLgspRoute.get("/dm-nhom-dat", fakeDMLgspCtl.dmNhomDat);
fakeDMLgspRoute.get("/dm-xa-do-thi", fakeDMLgspCtl.dmXaDoThi);
fakeDMLgspRoute.get("/dm-khung-gia-dat", fakeDMLgspCtl.dmKhungGiaDat);
fakeDMLgspRoute.get("/medata-bang-gia-dat-theo-ma-tinh", fakeDMLgspCtl.medataBangGiaDatTheoMaTinh);
fakeDMLgspRoute.get("/ds-y-bac-sy-hanh-nghe", fakeDMLgspCtl.dsYBacSyHanhNghe);
fakeDMLgspRoute.get("/dm-ma-dinh-danh", fakeDMLgspCtl.dmMaDinhDanh);
fakeDMLgspRoute.get("/dm-ma-buu-chinh", fakeDMLgspCtl.dmMaBuuChinh);
fakeDMLgspRoute.get("/dm-ma-nhom-mau", fakeDMLgspCtl.dmMaNhomMau);
fakeDMLgspRoute.get("/dm-ma-gioi-tinh", fakeDMLgspCtl.dmMaGioiTinh);
fakeDMLgspRoute.get("/dm-giao-duc-dao-tao", fakeDMLgspCtl.dmGiaoDucDaoTao);
fakeDMLgspRoute.get("/dm-ma-chuc-danh-cqd", fakeDMLgspCtl.dmMaChucDanhCQD);
fakeDMLgspRoute.get("/dm-luong", fakeDMLgspCtl.dmLuong);
fakeDMLgspRoute.get("/dm-loai-ccvc", fakeDMLgspCtl.dmLoaiCCVC);
fakeDMLgspRoute.get("/dm-ma-thi-dua-khen-thuong", fakeDMLgspCtl.dmMaThiDuaKhenThuong);
fakeDMLgspRoute.get("/dm-van-ban", fakeDMLgspCtl.dmVanBan);
fakeDMLgspRoute.get("/dm-dao-tao-don-vi", fakeDMLgspCtl.dmDaoTaoDonVi);
fakeDMLgspRoute.get("/dm-hoc-sinh", fakeDMLgspCtl.dmHocSinh);
fakeDMLgspRoute.get("/dm-giao-vien", fakeDMLgspCtl.dmGiaoVien);
fakeDMLgspRoute.get("/dm-y-te", fakeDMLgspCtl.dmYTe);
fakeDMLgspRoute.get("/quan-li-truong-hoc-chia-se-hoc-ba", fakeDMLgspCtl.quanLiTruongHocChiaSeHocBa);
fakeDMLgspRoute.get("/ql-benh-vien-chia-se-benh-an", fakeDMLgspCtl.qlBenhVienChiaSeBenhAn);
fakeDMLgspRoute.get("/dm-tthc", fakeDMLgspCtl.dmTTHC);
fakeDMLgspRoute.get("/dm-ho-so-tthc", fakeDMLgspCtl.dmHoSoTTHC);
fakeDMLgspRoute.get("/dm-tthc-cap-qplx", fakeDMLgspCtl.dmTTHCCapQPLX);
fakeDMLgspRoute.get("/dm-ho-so-tthc-cap-qplx", fakeDMLgspCtl.dmHoSoTTHCCapQPLX);

//nhasioc
fakeDMLgspRoute.post("/datdaiquocgia/laydulieuvecongtrinhduan", fakeDMLgspCtl.dmCongTrinhDuAn);
fakeDMLgspRoute.post("/datdaiquocgia/laythongtinchitietcongtrinhduantheoid", fakeDMLgspCtl.getCongTrinhDuAnById);

fakeDMLgspRoute.post("/datdaiquocgia/laydulieuvesolieuhientrangsudungdat", fakeDMLgspCtl.getHienTrangSuDungDat);
fakeDMLgspRoute.post("/luutrucoquan/themmoihoso", fakeDMLgspCtl.getHienTrangSuDungDat);

fakeDMLgspRoute.post("/laodongvieclam/thongkesoluongnguoilaodongdenttdvvltuvanvieclamnghenghiepvacacchedochinhsach", fakeDMLgspCtl.getLaborerCounselingStatistics);
fakeDMLgspRoute.post("/laodongvieclam/thongkesoluongnguoilaodongthamgiabaohiemthatnghiepdenttdvvlnhanbaohiemthatnghiep", fakeDMLgspCtl.getUnemploymentInsuranceLaborersStats);
fakeDMLgspRoute.post("/laodongvieclam/thongkesoluongnguoilaodongthamgiabaohiemthatnghiepdenttdvvlchapnhangioithieuvieclam", fakeDMLgspCtl.getUnemploymentInsuranceLaborersWithJobReferral);
fakeDMLgspRoute.post("/laodongvieclam/thongkesoluongphiengiaodichvieclamduoctochuctaittdvvl", fakeDMLgspCtl.getLaborTransactionSessionsAtTTDVVL);
fakeDMLgspRoute.post("/vanbancongviec/laychitietmotvanbanlienthongtulgsp", fakeDMLgspCtl.getLinkedDocumentDetails);
fakeDMLgspRoute.post("/hosonghiepvu/dongbosolieuxulyhosolencongdichvucongquocgia", fakeDMLgspCtl.syncProcessedRecordsToNationalPortal);
fakeDMLgspRoute.post("/vanbancongviec/thongkevanbandientuguilienthongqualgsp", fakeDMLgspCtl.getLinkedEdocumentStats);
fakeDMLgspRoute.post("/vanbancongviec/thongkevanbantrangthaiguilienthongqualgsp", fakeDMLgspCtl.getEdocumentStatusStatsFromLGSP);
fakeDMLgspRoute.post("/hosonghiepvu/tracuuthongtinhosotuhethongmotcua", fakeDMLgspCtl.getCaseInfoFromOneStopSystem);
fakeDMLgspRoute.post("/hosonghiepvu/tracuuthongtinhosotrencongdichvucongquocgia", fakeDMLgspCtl.traCuuThongTinHoSoTrenCongDichVuCongQuocGia);
fakeDMLgspRoute.post("/hosonghiepvu/dongbosolieuthamdoykiennguoidunglencongdichvucongquocgia", fakeDMLgspCtl.dongbosolieuthamdoykiennguoidunglencongdichvucongquocgia);
fakeDMLgspRoute.post("/hosonghiepvu/dongbohosolencongdichvucongquocgia", fakeDMLgspCtl.dongbohosolencongdichvucongquocgia);
fakeDMLgspRoute.post("/hosonghiepvu/dongboketquagiaiquyetlencongdichvucongquocgia", fakeDMLgspCtl.dongboketquagiaiquyetlencongdichvucongquocgia);
fakeDMLgspRoute.post("/khamchuabenh/laythongtinchitietcosokhamchuabenhtheomacoso", fakeDMLgspCtl.laythongtinchitietcosokhamchuabenhtheomacoso);
fakeDMLgspRoute.post("/khamchuabenh/laythongtinchungchicuaybacsytheomaybacsy", fakeDMLgspCtl.laythongtinchungchicuaybacsytheomaybacsy);
fakeDMLgspRoute.post("/khamchuabenh/taifilechungchihanhnghetheomaybacsy", fakeDMLgspCtl.taifilechungchihanhnghetheomaybacsy);

//
fakeDMLgspRoute.get("/dm-tinh-thanh-pho", fakeDMLgspCtl.dmTinhThanhPho);

module.exports = fakeDMLgspRoute;
