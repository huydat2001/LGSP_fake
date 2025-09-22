const { Router } = require("express");
const fakeLgspCtl = require("./fakeLgsp.controller_nam.js");

const fakeLgspRoute = Router();

fakeLgspRoute.get("/test", fakeLgspCtl.test);
fakeLgspRoute.post("/quanlk", fakeLgspCtl.quanlk);
fakeLgspRoute.get('/test-tiep', fakeLgspCtl.testTiep);

fakeLgspRoute.get('/articulation-unit', fakeLgspCtl.getUser);
fakeLgspRoute.get('/blood-group-catalog', fakeLgspCtl.getBloodGroupCatalog);
fakeLgspRoute.get('/document_catalog', fakeLgspCtl.getDocumentCatalog);
// Loai 2
fakeLgspRoute.post('/luutrucoquan/themmoihoso', fakeLgspCtl.themmoihoso);
fakeLgspRoute.post('/luutrucoquan/themmoivanban', fakeLgspCtl.themmoivanban)
fakeLgspRoute.post('/luutrucoquan/thongtinmetadatamothoso', fakeLgspCtl.thongtinmetadatamothoso);
fakeLgspRoute.post('/luutrucoquan/thongtinmetadatamotvanban', fakeLgspCtl.thongtinmetadatamotvanban);
fakeLgspRoute.post('/luutrucoquan/laymotvanban', fakeLgspCtl.laymotvanban);
fakeLgspRoute.post('/luutrucoquan/thongkehoso', fakeLgspCtl.thongkehoso);
fakeLgspRoute.post('/luutrucoquan/thongkevanban', fakeLgspCtl.thongkevanban);
fakeLgspRoute.post('/dautunuocngoai/laydanhsachhosodangkydautunuocngoaitheokhoangthoigian', fakeLgspCtl.laydanhsachhosodangkydautunuocngoaitheokhoangthoigian);
fakeLgspRoute.post('/vantaiduongbo/laydanhsachhosodangkyvantaiduongbotheokhoangthoigian', fakeLgspCtl.laydanhsachhosodangkyvantaiduongbotheokhoangthoigian);
fakeLgspRoute.post('/vantaiduongbo/laychitietmothosodangkyvantaiduongbo', fakeLgspCtl.laychitietmothosodangkyvantaiduongbo);
fakeLgspRoute.post('/giaypheplaixe/laydanhsachhosodangkycapgiaypheplaixe', fakeLgspCtl.laydanhsachhosodangkycapgiaypheplaixe);
fakeLgspRoute.post('/laodongvieclam/thongkesoluongtochucdoanhnghiepdendangkytuyendungtaittdvvl', fakeLgspCtl.thongkesoluongtochucdoanhnghiepdendangkytuyendungtaittdvvl);
fakeLgspRoute.post('/laodongvieclam/thongkesoluongnguoilaodongdenttdvvltuvanvieclamnghenghiepvacacchedochinhsach', fakeLgspCtl.thongkesoluongnguoilaodongdenttdvvltuvanvieclamnghenghiepvacacchedochinhsach);
fakeLgspRoute.post('/laodongvieclam/thongkesoluongnguoilaodongthamgiabaohiemthatnghiepdenttdvvlnhanbaohiemthatnghiep', fakeLgspCtl.thongkesoluongnguoilaodongthamgiabaohiemthatnghiepdenttdvvlnhanbaohiemthatnghiep);
fakeLgspRoute.post('/laodongvieclam/thongkesoluongnguoilaodongthamgiabaohiemthatnghiepdenttdvvlchapnhangioithieuvieclam', fakeLgspCtl.thongkesoluongnguoilaodongthamgiabaohiemthatnghiepdenttdvvlchapnhangioithieuvieclam);
fakeLgspRoute.post('/laodongvieclam/thongkesoluongphiengiaodichvieclamduoctochuctaittdvvl', fakeLgspCtl.thongkesoluongphiengiaodichvieclamduoctochuctaittdvvl);
fakeLgspRoute.post('/vanbancongviec/laychitietmotvanbanlienthongtulgsp', fakeLgspCtl.laychitietmotvanbanlienthongtulgsp);
fakeLgspRoute.post('/hosonghiepvu/dongbosolieuxulyhosolencongdichvucongquocgia', fakeLgspCtl.dongbosolieuxulyhosolencongdichvucongquocgia);
fakeLgspRoute.post('/vanbancongviec/thongkevanbandientuguilienthongqualgsp', fakeLgspCtl.thongkevanbandientuguilienthongqualgspa);
fakeLgspRoute.post('/vanbancongviec/thongkevanbantrangthaiguilienthongqualgsp', fakeLgspCtl.thongkevanbantrangthaiguilienthongqualgsp);
fakeLgspRoute.post('/hosonghiepvu/tracuuthongtinhosotuhethongmotcua', fakeLgspCtl.tracuuthongtinhosotuhethongmotcua);
fakeLgspRoute.post('/hosonghiepvu/tracuuthongtinhosotrencongdichvucongquocgia', fakeLgspCtl.tracuuthongtinhosotrencongdichvucongquocgia);
fakeLgspRoute.post('/hosonghiepvu/dongbosolieuthamdoykiennguoidunglencongdichvucongquocgia', fakeLgspCtl.dongbosolieuthamdoykiennguoidunglencongdichvucongquocgia);
fakeLgspRoute.post('/hosonghiepvu/dongbohosolencongdichvucongquocgia', fakeLgspCtl.dongbohosolencongdichvucongquocgia);
fakeLgspRoute.post('/hosonghiepvu/dongboketquagiaiquyetlencongdichvucongquocgia', fakeLgspCtl.dongboketquagiaiquyetlencongdichvucongquocgia);
fakeLgspRoute.post('/hosonghiepvu/capnhattiendoxulyhosomotcuadientulencongdichvucongquocgia', fakeLgspCtl.capnhattiendoxulyhosomotcuadientulencongdichvucongquocgia);
// fakeLgspRoute.post('/hosonghiepvu/laygiatritechnicalidcua1taikhoancongdandoanhnghiepquamstcmndcchochieutucongdichvucongquocgia', fakeLgspCtl.laygiatritechnicalidcua1taikhoancongdandoanhnghiepquamstcmndcchochieutucongdichvucongquocgia);
// Sửa tên function ở đây để khớp với controller
fakeLgspRoute.post('/hosonghiepvu/laygiatritechnicalidcua1taikhoancongdandoanhnghiepquamstcmndcchochieutucongdichvucongquocgia', fakeLgspCtl.layGiaTriTechnicalIdController);
// fakeLgspRoute.post('/thanhtoandientu/khoitaogiaodichthanhtoanvoinentangthanhtoancuacongdichvucongquocgia', fakeLgspCtl.khoitaogiaodichthanhtoanvoinentangthanhtoancuacongdichvucongquocgia);
fakeLgspRoute.post('/thanhtoandientu/khoitaogiaodichthanhtoanvoinentangthanhtoancuacongdichvucongquocgia', fakeLgspCtl.khoiTaoGiaoDichThanhToan);
// fakeLgspRoute.post('/thanhtoandientu/tracuulichsugiaodichtrennentangthanhtoancuacongdichvucongquocgia', fakeLgspCtl.tracuulichsugiaodichtrennentangthanhtoancuacongdichvucongquocgia);//
fakeLgspRoute.post('/thanhtoandientu/tracuulichsugiaodichtrennentangthanhtoancuacongdichvucongquocgia', fakeLgspCtl.traCuuLichSuGiaoDich);
// fakeLgspRoute.post('/thanhtoandientu/laybienlaithanhtoantunentangthanhtoancuacongdichvucongquocgia', fakeLgspCtl.laybienlaithanhtoantunentangthanhtoancuacongdichvucongquocgia);
fakeLgspRoute.post('/thanhtoandientu/laybienlaithanhtoantunentangthanhtoancuacongdichvucongquocgia', fakeLgspCtl.layBienLaiThanhToan);
fakeLgspRoute.post('/baocaoquocgia/dichvuguidulieubaocao', fakeLgspCtl.dichvuguidulieubaocao);
fakeLgspRoute.post('/baocaoquocgia/dichvudinhchinhdulieubaocao', fakeLgspCtl.dichvudinhchinhdulieubaocao);
fakeLgspRoute.post('/baocaoquocgia/xoadulieubaocao', fakeLgspCtl.xoadulieubaocao);
fakeLgspRoute.post('/baocaoquocgia/laythongtintrangthaibaocao', fakeLgspCtl.laythongtintrangthaibaocao);
fakeLgspRoute.post('/baocaoquocgia/dichvucapnhatthongtintrangthaibaocao', fakeLgspCtl.dichvucapnhatthongtintrangthaibaocao);
fakeLgspRoute.post('/dulieudancu/xacthucthongtinhogiadinh', fakeLgspCtl.xacthucthongtinhogiadinh);
fakeLgspRoute.post('/hosomotcua/tiepnhanhosomotcua', fakeLgspCtl.tiepnhanhosomotcua);
fakeLgspRoute.post('/hosomotcua/capnhatketquatrahoso', fakeLgspCtl.capnhatketquatrahoso);
fakeLgspRoute.post('/hosomotcua/capnhattrangthaihosobosung', fakeLgspCtl.capnhattrangthaihosobosung);
fakeLgspRoute.post('/hosomotcua/guithongbaoxulyhoso', fakeLgspCtl.guithongbaoxulyhoso);
fakeLgspRoute.post('/hosomotcua/phanhoihososaiketqua', fakeLgspCtl.phanhoihososaiketqua);
fakeLgspRoute.post('/datdaiquocgia/laydulieuvesolieuhientrangsudungdat', fakeLgspCtl.laydulieuvesolieuhientrangsudungdat);
fakeLgspRoute.post('/datdaiquocgia/thongkehientrangsudungdatcapquocgia', fakeLgspCtl.thongkehientrangsudungdatcapquocgia);
fakeLgspRoute.post('/datdaiquocgia/thongkehientrangsudungdatcapvungkinhte', fakeLgspCtl.thongkehientrangsudungdatcapvungkinhte);
fakeLgspRoute.post('/datdaiquocgia/thongkehientrangsudungdatcapquocgiatheodoituongsudungdatdiotuongquanlydat', fakeLgspCtl.thongkehientrangsudungdatcapquocgiatheodoituongsudungdatdiotuongquanlydat);
fakeLgspRoute.post('/datdaiquocgia/laydulieuvecongtrinhduan', fakeLgspCtl.laydulieuvecongtrinhduan);
fakeLgspRoute.post('/datdaiquocgia/laythongtinchitietcongtrinhduantheoid', fakeLgspCtl.laythongtinchitietcongtrinhduantheoid);
fakeLgspRoute.post('/khamchuabenh/laythongtinchitietcosokhamchuabenhtheomacoso', fakeLgspCtl.laythongtinchitietcosokhamchuabenhtheomacoso);
fakeLgspRoute.post('/khamchuabenh/laythongtinchungchicuaybacsytheomaybacsy', fakeLgspCtl.laythongtinchungchicuaybacsytheomaybacsy);
fakeLgspRoute.post('/khamchuabenh/taifilechungchihanhnghetheomaybacsy', fakeLgspCtl.taifilechungchihanhnghetheomaybacsy);
fakeLgspRoute.post('/vanbandieuhanh/chuyenhosotuphanmemmotcuasangphanmemqlvbtndh', fakeLgspCtl.chuyenhosotuphanmemmotcuasangphanmemqlvbtndh);
fakeLgspRoute.post('/vanbandieuhanh/guiketquagiaiquyethstuphanmemqlvbtndhsangphanmemmotcua', fakeLgspCtl.guiketquagiaiquyethstuphanmemqlvbtndhsangphanmemmotcua);
// end loai 2 

fakeLgspRoute.get('/a', fakeLgspCtl.getDocumentCatalog);



module.exports = fakeLgspRoute;
