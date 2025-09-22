const fakeDMLgspService = require("./fakeDMLgsp.service.dat");


async function dmDuongBo(req, res) {
    try {
        const results = await fakeDMLgspService.dmDuongBo();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function layDuLieuTTHC(req, res) {
    try {
        const results = await fakeDMLgspService.layDuLieuTTHC();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dongBoTTHCQG(req, res) {
    try {
        const results = await fakeDMLgspService.dongBoTTHCQG();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmKyBaoCao(req, res) {
    try {
        const results = await fakeDMLgspService.dmKyBaoCao();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmChiTieuBaoCao(req, res) {
    try {
        const results = await fakeDMLgspService.dmChiTieuBaoCao();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmCheDoBaoCao(req, res) {
    try {
        const results = await fakeDMLgspService.dmCheDoBaoCao();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmCauTrucBieuMau(req, res) {
    try {
        const results = await fakeDMLgspService.dmCauTrucBieuMau();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmGiaiDoanQuyHoach(req, res) {
    try {
        const results = await fakeDMLgspService.dmGiaiDoanQuyHoach();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmGiaiDoanBanHanhGiaDat(req, res) {
    try {
        const results = await fakeDMLgspService.dmGiaiDoanBanHanhGiaDat();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmNhomDat(req, res) {
    try {
        const results = await fakeDMLgspService.dmNhomDat();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmXaDoThi(req, res) {
    try {
        const results = await fakeDMLgspService.dmXaDoThi();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmKhungGiaDat(req, res) {
    try {
        const results = await fakeDMLgspService.dmKhungGiaDat();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function medataBangGiaDatTheoMaTinh(req, res) {
    try {
        const results = await fakeDMLgspService.medataBangGiaDatTheoMaTinh();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dsYBacSyHanhNghe(req, res) {
    try {
        const results = await fakeDMLgspService.dsYBacSyHanhNghe();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmMaDinhDanh(req, res) {
    try {
        const results = await fakeDMLgspService.dmMaDinhDanh();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmMaBuuChinh(req, res) {
    try {
        const results = await fakeDMLgspService.dmMaBuuChinh();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmMaNhomMau(req, res) {
    try {
        const results = await fakeDMLgspService.dmMaNhomMau();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmMaGioiTinh(req, res) {
    try {
        const results = await fakeDMLgspService.dmMaGioiTinh();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmGiaoDucDaoTao(req, res) {
    try {
        const results = await fakeDMLgspService.dmGiaoDucDaoTao();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmMaChucDanhCQD(req, res) {
    try {
        const results = await fakeDMLgspService.dmMaChucDanhCQD();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmLuong(req, res) {
    try {
        const results = await fakeDMLgspService.dmLuong();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmLoaiCCVC(req, res) {
    try {
        const results = await fakeDMLgspService.dmLoaiCCVC();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmMaThiDuaKhenThuong(req, res) {
    try {
        const results = await fakeDMLgspService.dmMaThiDuaKhenThuong();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmVanBan(req, res) {
    try {
        const results = await fakeDMLgspService.dmVanBan();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmDaoTaoDonVi(req, res) {
    try {
        const results = await fakeDMLgspService.dmDaoTaoDonVi();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmHocSinh(req, res) {
    try {
        const results = await fakeDMLgspService.dmHocSinh();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmGiaoVien(req, res) {
    try {
        const results = await fakeDMLgspService.dmGiaoVien();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmYTe(req, res) {
    try {
        const results = await fakeDMLgspService.dmYTe();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function quanLiTruongHocChiaSeHocBa(req, res) {
    try {
        const results = await fakeDMLgspService.quanLiTruongHocChiaSeHocBa();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function qlBenhVienChiaSeBenhAn(req, res) {
    try {
        const results = await fakeDMLgspService.qlBenhVienChiaSeBenhAn();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmTTHC(req, res) {
    try {
        const results = await fakeDMLgspService.dmTTHC();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmHoSoTTHC(req, res) {
    try {
        const results = await fakeDMLgspService.dmHoSoTTHC();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmTTHCCapQPLX(req, res) {
    try {
        const results = await fakeDMLgspService.dmTTHCCapQPLX();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmHoSoTTHCCapQPLX(req, res) {
    try {
        const results = await fakeDMLgspService.dmHoSoTTHCCapQPLX();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmTinhThanhPho(req, res) {
    try {
        const results = await fakeDMLgspService.dmTinhThanhPho();
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}


async function dmCongTrinhDuAn(req, res) {
    try {
        const { mavung, idgiaidoan } = req.body;
        const results = await fakeDMLgspService.dmCongTrinhDuAn(mavung, idgiaidoan);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function dmCongTrinhDuAn(req, res) {
    try {
        const { mavung, idgiaidoan } = req.body;
        const results = await fakeDMLgspService.dmCongTrinhDuAn(mavung, idgiaidoan);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}

async function getCongTrinhDuAnById(req, res) {
    try {
        const { id } = req.body;
        if (!id) {
            return res.status(400).json({ status: "fail", message: "lấy dữ liệu thất bại từ trục mô phỏng", data: null });
        }
        const results = await fakeDMLgspService.getCongTrinhDuAnById(id);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}


async function getHienTrangSuDungDat(req, res) {
    try {
        const { mavung, namkiemke } = req.body;
        const results = await fakeDMLgspService.getHienTrangSuDungDat(mavung, namkiemke);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function createThemHoSo(req, res) {
    try {
        
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function getLaborerCounselingStatistics(req, res) {
    try {
        const {dateTime} =  req.body;
        let startDate, endDate;
        if (dateTime && dateTime.includes('/')) {
            [startDate, endDate] = dateTime.split('/');
        } else {
            startDate = endDate = dateTime;
        }
        const results = await fakeDMLgspService.getLaborerCounselingStatistics(startDate, endDate);
        return res.status(200).json({status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results})
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);

    }

}
async function getUnemploymentInsuranceLaborersStats(req, res) {
     try {
        const {dateTime} =  req.body;
        let startDate, endDate;
        if (dateTime && dateTime.includes('/')) {
            [startDate, endDate] = dateTime.split('/');
        } else {
            startDate = endDate = dateTime;
        }
        const results = await fakeDMLgspService.getUnemploymentInsuranceLaborersStats(startDate, endDate);
        return res.status(200).json({status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results})
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);

    }
}
async function getUnemploymentInsuranceLaborersWithJobReferral(req, res) {
     try {
        const {dateTime} =  req.body;
        let startDate, endDate;
        if (dateTime && dateTime.includes('/')) {
            [startDate, endDate] = dateTime.split('/');
        } else {
            startDate = endDate = dateTime;
        }
        const results = await fakeDMLgspService.getUnemploymentInsuranceLaborersWithJobReferral(startDate, endDate);
        return res.status(200).json({status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results})
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);

    }
}
async function getLaborTransactionSessionsAtTTDVVL(req, res) {
     try {
        const {dateTime} =  req.body;
        let startDate, endDate;
        if (dateTime && dateTime.includes('/')) {
            [startDate, endDate] = dateTime.split('/');
        } else {
            startDate = endDate = dateTime;
        }
        const results = await fakeDMLgspService.getLaborTransactionSessionsAtTTDVVL(startDate, endDate);
        return res.status(200).json({status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results})
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);

    }
}
async function getLinkedDocumentDetails(req, res) {
    try {
        // validate headers
        const {docid} = req.headers;
        if (!docid) {
            return res.status(400).json({ code: "400", message: "docid là bắt buộc" });
        }

        // gọi service
        const result = await fakeDMLgspService.getLinkedDocumentDetails(docid);

        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: result });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }

}
async function syncProcessedRecordsToNationalPortal(req, res) {
    try {
        const {Session, maDV, service, data} = req.body;
        const result = await fakeDMLgspService.syncProcessedRecordsToNationalPortal(docid);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: result });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
        
    }
}
async function getEgovSentDocumentStats(req, res) {
    try {
        const { dateTime } = req.body;
        let startDate, endDate;
        if (dateTime && dateTime.includes('/')) {
            [startDate, endDate] = dateTime.split('/');
        } else {
            startDate = endDate = dateTime;
        }
        const results = await fakeDMLgspService.getEgovSentDocumentStats(startDate, endDate);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);

    }
}
async function getLinkedDocumentStatusStats(req, res) {
    try {
        const { dateTime } = req.body;
        let startDate, endDate;
        if (dateTime && dateTime.includes('/')) {
            [startDate, endDate] = dateTime.split('/');
        } else {
            startDate = endDate = dateTime;
        }
        const results = await fakeDMLgspService.getLinkedDocumentStatusStats(startDate, endDate);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);

    }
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
    getEgovSentDocumentStats,
    getLinkedDocumentStatusStats
};
