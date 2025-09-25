const { Router } = require("express");
const fakeApiQuanCtl = require("./fakeApiQuan.controller");

const quanRoute = Router();

quanRoute.post("/luutrucoquan/themmoihoso", fakeApiQuanCtl.themMoiHoSo);
quanRoute.post("/luutrucoquan/themmoivanban", fakeApiQuanCtl.themMoiVanBan);
quanRoute.post("/luutrucoquan/thongtinmetadatamothoso", fakeApiQuanCtl.metadataHoSo);
quanRoute.post("/luutrucoquan/thongtinmetadatamotvanban", fakeApiQuanCtl.metadataVanBan);
quanRoute.post("/luutrucoquan/laytoanbovanbancuahoso", fakeApiQuanCtl.AllVB);
quanRoute.post("/luutrucoquan/laymotvanban", fakeApiQuanCtl.oneVB);
quanRoute.post("/luutrucoquan/thongkehoso", fakeApiQuanCtl.thongkehoso);
quanRoute.post("/luutrucoquan/thongkevanban", fakeApiQuanCtl.thongkevanban);
quanRoute.post("/dautunuocngoai/laydanhsachhosodangkydautunuocngoaitheokhoangthoigian", fakeApiQuanCtl.thongkehsdknuocngoai);
quanRoute.post("/vantaiduongbo/laydanhsachhosodangkyvantaiduongbotheokhoangthoigian", fakeApiQuanCtl.thongkehsdk);
quanRoute.post("/giaypheplaixe/laydanhsachhosodangkycapgiaypheplaixe", fakeApiQuanCtl.gplx);
quanRoute.post("/laodongvieclam/thongkesoluongtochucdoanhnghiepdendangkytuyendungtaittdvvl", fakeApiQuanCtl.thongketuyendung);







module.exports = quanRoute;
