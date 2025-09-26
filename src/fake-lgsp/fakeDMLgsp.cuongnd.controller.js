const { da } = require("@faker-js/faker");
const fakeDMLgspService = require("./fakeDMLgsp.cuongnd.service");

function validateData(data, requiredKeys) {
    const missingKeys = [];
    for (let key of requiredKeys) {
        if (!(key in data)) {
            missingKeys.push(key);
        }
    }
    if (missingKeys.length > 0) {
        return {
            valid: false,
            message: `Vui lòng thêm các trường: ${missingKeys.join(', ')}`
        };
    }

    return { valid: true };
}

function formatDateTimeVN(date = new Date()) {
    const dd = String(date.getDate()).padStart(2, '0');
    const MM = String(date.getMonth() + 1).padStart(2, '0');
    const yyyy = date.getFullYear();

    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    const ss = String(date.getSeconds()).padStart(2, '0');

    return `${dd}/${MM}/${yyyy} ${hh}:${mm}:${ss}`;
}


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
function validateData(data, requiredKeys) {
    const missingKeys = [];
    for (let key of requiredKeys) {
        if (!(key in data)) {
            missingKeys.push(key);
        }
    }
    if (missingKeys.length > 0) {
        return {
            valid: false,
            message: `Vui lòng thêm các trường: ${missingKeys.join(', ')}`
        };
    }
    return { valid: true };
}
async function syncProcessedRecordsToNationalPortal(req, res) {
    try {
        const {session, maDV, service, data} = req.body;
        const requiredKeys = [
            'Thang', 'Nam', 'SoNhanTrongKy', 'SoTonKyTruoc', 'TongSoXuLy',
            'TongDaXuLy', 'TongXuLyDungHan', 'PhanTramXuLyDungHan', 'TongXuLyTreHan',
            'PhanTramXuLyTreHan', 'TongChuaXuLy', 'TongChuaXuLyTrongHan', 'PhanTramChuaXuLyTrongHan',
            'TongChuaXuLyTreHan', 'PhanTramChuaXuLyTreHan', 'GhiChu', 'Madonvi', 'TenDonVi', 'LoaiThongKe'
        ];
         const validation = validateData(data, requiredKeys);
        if (!validation.valid) {
            // Trả về response JSON thay vì throw error
            return res.status(400).json({ status: "error", message: validation.message });
        }
        const result = await fakeDMLgspService.syncProcessedRecordsToNationalPortal(session, maDV, service, data);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: result });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
        
    }
}

async function getLinkedEdocumentStats(req, res) {
    try {
        const { dateTime } = req.body;
        let startDate, endDate;
        if (dateTime && dateTime.includes('/')) {
            [startDate, endDate] = dateTime.split('/');
        } else {
            startDate = endDate = dateTime;
        }
        const results = await fakeDMLgspService.getLinkedEdocumentStats(startDate, endDate);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);

    }
}
async function getEdocumentStatusStatsFromLGSP(req, res) {
    try {
        const { dateTime } = req.body;
        let startDate, endDate;
        if (dateTime && dateTime.includes('/')) {
            [startDate, endDate] = dateTime.split('/');
        } else {
            startDate = endDate = dateTime;
        }
        const results = await fakeDMLgspService.getEdocumentStatusStatsFromLGSP(startDate, endDate);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: results })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);

    }
    
}
async function getCaseInfoFromOneStopSystem(req, res) {
    try {
        const {madonvi, mahoso} = req.body;

        if (!madonvi || !mahoso) {
            // Trả về response JSON thay vì throw error
            return res.status(400).json({ status: "error", message: "Vui lòng nhập mã đơn vị và mã hồ sơ"});
        }
        const result = await fakeDMLgspService.getCaseInfoFromOneStopSystem(madonvi, mahoso);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: result });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
        
    }
}
async function traCuuThongTinHoSoTrenCongDichVuCongQuocGia(req, res) {
    try {
        const {madonvi, mahoso} = req.body;

        if (!madonvi || !mahoso) {
            // Trả về response JSON thay vì throw error
            return res.status(400).json({ status: "error", message: "Vui lòng nhập mã đơn vị và mã hồ sơ"});
        }
        const result = await fakeDMLgspService.traCuuThongTinHoSoTrenCongDichVuCongQuocGia(madonvi, mahoso);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: result });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
        
    }
}
async function dongbosolieuthamdoykiennguoidunglencongdichvucongquocgia(req, res) {
    try {
        const {session, maDV, service, data} = req.body;
        const requiredKeys = [
            "NgayTongHop",
            "TongSoNguoiDanhGia",
            "PhanTramDanhGiaRatHaiLong",
            "PhanTramDanhGiaHaiLong",
            "PhanTramDanhGiaChuaHaiLong",
            "NoiDung",
            "PhanTramDanhGiaDichVuRatHaiLong",
            "PhanTramDanhGiaDichVuHaiLong",
            "PhanTramDanhGiaDichVuChuaHaiLong",
            "Madonvi",
            "TenDonVi"
        ];
         const validation = validateData(data, requiredKeys);
        if (!validation.valid) {
            // Trả về response JSON thay vì throw error
            return res.status(400).json({ status: "error", message: validation.message });
        }
        const result = await fakeDMLgspService.dongbosolieuthamdoykiennguoidunglencongdichvucongquocgia(session, maDV, service, data);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: result });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
        
    }
}
async function dongbohosolencongdichvucongquocgia(req, res) {
    try {
        const {session, maDV, service, data} = req.body;
        const requiredKeys = [
            "MaHoSo",
            "MaTTHC",
            "TenTTHC",
            "MaLinhVuc",
            "TenLinhVuc",
            "LoaiDoiTuong",
            "MaDoiTuong",
            "ThongTinKhac",
            "Email",
            "Fax",
            "SoDienThoai"
        ];
         const validation = validateData(data, requiredKeys);
        if (!validation.valid) {
            // Trả về response JSON thay vì throw error
            return res.status(400).json({ status: "error", message: validation.message });
        }
        const result = await fakeDMLgspService.dongbohosolencongdichvucongquocgia(session, maDV, service, data);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: result });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
        
    }
}
async function dongboketquagiaiquyetlencongdichvucongquocgia(req, res) {
    try {
        const {session, maDV, service, data} = req.body;
        const requiredKeys = [
            "MaHoSo",
            "MaTTHC",
            "TenTTHC",
            "MaLinhVuc",
            "TenLinhVuc",
            "LoaiDoiTuong",
            "MaDoiTuong",
            "ThongTinKhac",
            "Email",
            "Fax",
            "SoDienThoai"
        ];

         const validation = validateData(data, requiredKeys);
        if (!validation.valid) {
            // Trả về response JSON thay vì throw error
            return res.status(400).json({ status: "error", message: validation.message });
        }
        const result = await fakeDMLgspService.dongboketquagiaiquyetlencongdichvucongquocgia(session, maDV, service, data);
        return res.status(200).json({ status: "success", message: "lấy dữ liệu thành công từ trục mô phỏng", data: result });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
        
    }
}
async function capnhatketquatrahoso(req, res) {
    try {
        const { SoBienNhan, NgayTra } = req.body;
        const requiredKeys = [
            "SoBienNhan",
            "NgayTra"
        ];
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({
                data: 0,
                status: {
                    success: false,
                    code: 400,
                    type: "",
                    time: formatDateTimeVN(),
                    message: validation.message
                }
            });
        }
        const result = await fakeDMLgspService.capnhatketquatrahoso(SoBienNhan, NgayTra);
        if (!result.success) {
            return res.status(404).json({
                data: 0,
                status: {
                    success: false,
                    code: 404,
                    type: "",
                    time: formatDateTimeVN(),
                    message: result.message || "Không tìm thấy hồ sơ"
                }
            });
        }
        return res.status(200).json({
            data: 1,
            status: {
                success: true,
                code: 200,
                type: "",
                time: formatDateTimeVN(),
                message: "Cập nhật dữ liệu thành công"
            }
        });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function capnhattrangthaihosobosung(req, res) {
    try {
        const { SoBienNhan, NgayHenTraMoi, GhiChu, DanhSachGiayToBoSung } = req.body;

        const requiredKeys = [
            "SoBienNhan",
            "NgayHenTraMoi"
        ];
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({
                data: 0,
                status: {
                    success: false,
                    code: 400,
                    type: "",
                    time: formatDateTimeVN(),
                    message: validation.message
                }
            });
        }

        const result = await fakeDMLgspService.capnhattrangthaihosobosung(
            SoBienNhan,
            NgayHenTraMoi,
            GhiChu,
            DanhSachGiayToBoSung
        );

        if (!result.success) {
            return res.status(404).json({
                data: 0,
                status: {
                    success: false,
                    code: 404,
                    type: "",
                    time: formatDateTimeVN(),
                    message: result.message || "Không tìm thấy hồ sơ"
                }
            });
        }

        return res.status(200).json({
            data: 1,
            status: {
                success: true,
                code: 200,
                type: "",
                time: formatDateTimeVN(),
                message: result.message || "Cập nhật dữ liệu thành công"
            }
        });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function guithongbaoxulyhoso(req, res) {
    try {
        const { SoBienNhan, NoiDung, LoaiThongBao, DanhSachGiayToBoSung } = req.body;

        const requiredKeys = [
            "SoBienNhan",
            "NoiDung"
        ];
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({
                data: 0,
                status: {
                    success: false,
                    code: 400,
                    type: "",
                    time: formatDateTimeVN(),
                    message: validation.message
                }
            });
        }

        const result = await fakeDMLgspService.guithongbaoxulyhoso(
            SoBienNhan,
            NoiDung,
            LoaiThongBao,
            DanhSachGiayToBoSung
        );

        if (!result.success) {
            return res.status(404).json({
                data: 0,
                status: {
                    success: false,
                    code: 404,
                    type: "",
                    time: formatDateTimeVN(),
                    message: result.message || "Không tìm thấy hồ sơ"
                }
            });
        }

        return res.status(200).json({
            data: 1,
            status: {
                success: true,
                code: 200,
                type: "",
                time: formatDateTimeVN(),
                message: result.message || "Gửi thông báo xử lý hồ sơ thành công"
            }
        });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function phanhoihososaiketqua(req, res) {
    try {
        const { SoBienNhan, NoiDung, DanhSachGiayToDinhKem } = req.body;

        const requiredKeys = [
            "SoBienNhan",
            "NoiDung"
        ];
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({
                data: 0,
                status: {
                    success: false,
                    code: 400,
                    type: "",
                    time: formatDateTimeVN(),
                    message: validation.message
                }
            });
        }

        const result = await fakeDMLgspService.phanhoihososaiketqua(
            SoBienNhan, 
            NoiDung,
            DanhSachGiayToDinhKem
        );

        if (!result.success) {
            return res.status(404).json({
                data: 0,
                status: {
                    success: false,
                    code: 404,
                    type: "",
                    time: formatDateTimeVN(),
                    message: result.message || "Không tìm thấy hồ sơ"
                }
            });
        }

        return res.status(200).json({
            data: 1,
            status: {
                success: true,
                code: 200,
                type: "",
                time: formatDateTimeVN(),
                message: result.message || "Phản hồi hồ sơ sai kết quả thành công"
            }
        });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function dongbothongtintaikhoanthuhuongtucongdichvucongquocgia(req, res) {
    try {
        const result = await fakeDMLgspService.dongbothongtintaikhoanthuhuongtucongdichvucongquocgia();
        if (!result.success) {
            return res.status(404).json({
                code: 404,
                message: result.message,
                data: result.data
            });
        }
        return res.status(200).json({
            code: 200,
            message: result.message,
            data: result.data
        });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function tracuuthongtincongdan(req, res) {
    try {
        const {
            MaYeuCau, MaDichVu, MaCanBo,
            SoDinhDanh, SoCMND, HoVaTen,
            NgayThangNamSinh, GioiTinh,
            ThuongTruTinh, ThuongTruHuyen, ThuongTruXa
        } = req.body;

        const requiredKeys = [
            "MaYeuCau", "MaDichVu", "MaCanBo",
            "SoDinhDanh", "HoVaTen",
            "NgayThangNamSinh", "GioiTinh"
        ];
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({ status: "error", message: validation.message });
        }

        const result = await fakeDMLgspService.tracuuthongtincongdan(
            MaYeuCau, MaDichVu, MaCanBo,
            SoDinhDanh, SoCMND, HoVaTen,
            NgayThangNamSinh, GioiTinh,
            ThuongTruTinh, ThuongTruHuyen, ThuongTruXa
        );

        return res.status(200).json(result);
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function laythontincobanvebenhviencosoytephongkhamtu(req, res) {
    try {
        const { mabenhviencosoytephongkhamtu } = req.body;

        const result = await fakeDMLgspService.laythontincobanvebenhviencosoytephongkhamtu(mabenhviencosoytephongkhamtu);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy",
                code: "404",
                data: result.data
            });
        }

        return res.status(200).json({
            message: result.message || "Lấy thông tin cơ bản về bệnh viện, cơ sở y tế, phòng khám thành công",
            code: "200",
            data: result.data
        })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function thongkebenhviencosoytephongkhamtutheocactieuchi(req, res) {
    try {
        const { startTime, endTime } = req.body;

        const result = await fakeDMLgspService.thongkebenhviencosoytephongkhamtutheocactieuchi(startTime, endTime);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy",
                code: "404",
                data: result.data
            });
        }

        return res.status(200).json({
            message: result.message || "Lấy thông tin cơ bản về bệnh viện, cơ sở y tế, phòng khám thành công",
            code: "200",
            data: result.data
        })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function laythongtinthutuchanhchinh(req, res) {
    try {
        const { MaThuTucHanhChinh } = req.body;

        const requiredKeys = [
            "MaThuTucHanhChinh"
        ];
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({
                message: validation.message,
                code: "400",
                data: []
            });
        }

        const result = await fakeDMLgspService.laythongtinthutuchanhchinh(MaThuTucHanhChinh);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy",
                code: "404",
                data: result.data
            });
        }

        return res.status(200).json({
            message: result.message || "Lấy thông tin thủ tục hành chính thành công",
            code: "200",
            data: result.data
        })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function laydanhsachthutuchanhchinh(req, res) {
    try {
        const result = await fakeDMLgspService.laydanhsachthutuchanhchinh();

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy",
                code: "404",
                data: result.data
            });
        }

        return res.status(200).json({
            message: result.message || "Lấy danh sách thủ tục hành chính thành công",
            code: "200",
            data: result.data
        })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function laydanhsachvanbanlienthongtulgsp(req, res) {
    try {
        const { ServiceType, MessageType } = req.body;

        const result = await fakeDMLgspService.laydanhsachvanbanlienthongtulgsp(ServiceType, MessageType);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy",
                code: "404",
                data: result.data
            });
        }

        return res.status(200).json({
            message: result.message || "Lấy thông tin cơ bản về văn bản liên thông thành công",
            code: "200",
            data: result.data
        })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function laydulieuvesolieuquyhoachsudungdat(req, res) {
    try {
        const { mavung, idgiaidoan } = req.body;

        const requiredKeys = [
            "mavung",
        ];
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                code: 400,
                message: validation.message
            });
        }

        const result = await fakeDMLgspService.laydulieuvesolieuquyhoachsudungdat(mavung, idgiaidoan);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy",
                code: "404",
                data: result.data
            });
        }

        return res.status(200).json({
            message: result.message || "Lấy dữ liệu về số liệu quy hoạch sử dụng đất thành công",
            code: "200",
            data: result.data
        })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function chuyenhosotuphanmemmotcuasangphanmemqlvbtndh(req, res) {
    try {
        const { mahoso } = req.body;

        const requiredKeys = [
            "mahoso",
        ];
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                code: 400,
                message: validation.message
            });
        }

        const result = await fakeDMLgspService.chuyenhosotuphanmemmotcuasangphanmemqlvbtndh(mahoso);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy hồ sơ",
                code: "404",
                data: result.data
            });
        }

        return res.status(200).json({
            message: result.message || "Lấy dữ liệu hồ sơ một cửa thành công",
            code: "200",
            data: result.data
        })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function guiketquagiaiquyethstuphanmemqlvbtndhsangphanmemmotcua(req, res) {
    try {
        const { mahoso } = req.body;

        const requiredKeys = [
            "mahoso",
        ];
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                code: 400,
                message: validation.message
            });
        }

        const result = await fakeDMLgspService.guiketquagiaiquyethstuphanmemqlvbtndhsangphanmemmotcua(mahoso);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy hồ sơ",
                code: "404",
                data: result.data
            });
        }

        return res.status(200).json({
            message: result.message || "Gửi kết quả giải quyết HS từ phần mềm QLVB&TNĐH sang phần mềm một cửa thành công",
            code: "200",
            data: result.data
        })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function themmoidonvilienthongtulgsp(req, res) {
    try {
        const requiredKeys = [
            "code",
            "name",
            "email",
            "phone"
        ];
        const emptyFields = requiredKeys.filter( key => req.body[key] === "" || req.body[key] === null || req.body[key] === undefined ); 
        if (emptyFields.length > 0) { 
            return res.status(400).json({ success: false, code: 400, message: `Không được để trống các trường: ${emptyFields.join(", ")}` }); }
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                code: 400,
                message: validation.message
            });
        }
        const { code, name, email, phone } = req.body;

        const result = await fakeDMLgspService.themmoidonvilienthongtulgsp(code, name, email, phone);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy hồ sơ",
                code: "404",
            });
        }

        return res.status(200).json({
            message: result.message || "Gửi kết quả giải quyết HS từ phần mềm QLVB&TNĐH sang phần mềm một cửa thành công",
            code: "200",
        })
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function dongbodonvilienthong(req, res) {
    try {
        const { code } = req.body;
        const result = await fakeDMLgspService.dongbodonvilienthong(code);
        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy đơn vị liên thông",
                code: "404",
                data: result.data
            });
        }
        return res.status(200).json({
            message: result.message || "Lấy dữ liệu đơn vị liên thông thành công",
            code: "200",
            data: result.data
        });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function chuyendulieubenhandientu(req, res) {
    try {
        const { mabenhan } = req.body;
        const result = await fakeDMLgspService.chuyendulieubenhandientu(mabenhan);
        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy bệnh án điện tử",
                code: "404",
                data: result.data
            });
        }
        return res.status(200).json({
            message: result.message || "Lấy dữ liệu bệnh án điện tử thành công",
            code: "200",
            data: result.data
        });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function laydulieubenhandientutheomabenhan(req, res) {
    try {
        const { mabenhan } = req.body;
        const result = await fakeDMLgspService.laydulieubenhandientutheomabenhan(mabenhan);
        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy bệnh án điện tử",
                code: "404",
                data: result.data
            });
        }
        return res.status(200).json({
            message: result.message || "Lấy dữ liệu bệnh án điện tử thành công",
            code: "200",
            data: result.data
        });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function laydanhsachtthccapgiaypheplaixe(req, res) {
    try {
        const {
            ma_tthc,
            trang_thai,
            ngay_thuc_hien_start,
            ngay_thuc_hien_end,
            ho_ten,
            hang_gplx,
            trang_thai_ho_so,
            ngay_nop_start,
            ngay_nop_end,
            limit = 10,
            offset = 0
        } = req.query;

        const filters = {
            ma_tthc,
            trang_thai,
            ngay_thuc_hien_start,
            ngay_thuc_hien_end,
            ho_ten,
            hang_gplx,
            trang_thai_ho_so,
            ngay_nop_start,
            ngay_nop_end,
            limit,
            offset
        };

        const result = await fakeDMLgspService.laydanhsachtthccapgiaypheplaixe(filters);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy thủ tục hành chính cấp giấy phép lái xe",
                code: "404",
                data: result.data
            });
        }
        return res.status(200).json({
            message: result.message || "Lấy danh sách thủ tục hành chính cấp giấy phép lái xe thành công",
            code: "200",
            data: result.data
        });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function laytoanbobaocao(req, res) {
    try {
        const { func, access_token, report_code, org, Period } = req.body;
        const {
            searchText,
            ma_trang_thai,
            ten_file,
            dien_giai,
            thoi_gian_tao_start,
            thoi_gian_tao_end,
            limit = 10,
            offset = 0,
        } = req.query;

        const filters = {
            ma_bao_cao: report_code,
            ma_don_vi: org,
            ky_bao_cao: Period,
            searchText,
            ma_trang_thai,
            ten_file,
            dien_giai,
            thoi_gian_tao_start,
            thoi_gian_tao_end,
            limit: parseInt(limit),
            offset: parseInt(offset),
        };

        const result = await fakeDMLgspService.laytoanbobaocao(filters, func, access_token, report_code, org, Period);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy thủ tục hành chính cấp giấy phép lái xe",
                code: "404",
                data: result.data
            });
        }
        return res.status(200).json({
            message: result.message || "Lấy danh sách thủ tục hành chính cấp giấy phép lái xe thành công",
            code: "200",
            data: result.data
        });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function laythongtintrangthaibaocao(req, res) {
    try {
        const { report_code, org, Period } = req.body;

        const requiredKeys = [
            "report_code", 
            "org",
            "Period"
        ];
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({ status: "error", message: validation.message });
        }
        
        const result = await fakeDMLgspService.laythongtintrangthaibaocao(report_code, org, Period);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không tìm thấy thủ tục hành chính cấp giấy phép lái xe",
                code: "404",
                data: result.data
            });
        }
        return res.status(200).json({
            message: result.message || "Lấy danh sách thủ tục hành chính cấp giấy phép lái xe thành công",
            code: "200",
            data: result.data
        });
    } catch (error) {
        console.error("Lỗi khi truy vấn:", error);
    }
}
async function dichvucapnhatthongtintrangthaibaocao(req, res) {
    try {
        const { id, ...updateData } = req.body;
        const requiredKeys = ['id'];
        const validation = validateData({id}, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({ status: "error", message: validation.message });
        }
        const result = await fakeDMLgspService.dichvucapnhatthongtintrangthaibaocao(id, updateData);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không thể cập nhật thông tin trạng thái báo cáo",
                code: "404",
                data: result.data
            });
        }
        return res.status(200).json({
            message: result.message || "Cập nhật thông tin trạng thái báo cáo thành công",
            code: "200",
            data: result.data
        });
    } catch (error) {
        console.error("Lỗi khi cập nhật:", error);
        return res.status(500).json({
            message: "Lỗi server khi cập nhật thông tin trạng thái báo cáo",
            code: "500",
            data: []
        });
    }
}
async function capnhattrangthaivanbantoilgsp(req, res) {
    try {
        const { docid, status } = req.body;
        const requiredKeys = ['docid', 'status'];
        const validation = validateData(req.body, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({ status: "error", message: validation.message });
        }
        const result = await fakeDMLgspService.capnhattrangthaivanbantoilgsp(docid, status);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không thể cập nhật thông tin trạng thái báo cáo",
                code: "404",
                data: result.data
            });
        }
        return res.status(200).json({
            message: result.message || "Cập nhật thông tin trạng thái báo cáo thành công",
            code: "200",
            data: result.data
        });
    } catch (error) {
        console.error("Lỗi khi cập nhật:", error);
    }
}
async function laychitietmotvanbanlienthongtulgsp(req, res) {
    try {
        const { docid } = req.body;
        console.log('req.body');
        const requiredKeys = ['docid'];
        const validation = validateData({ docid }, requiredKeys);
        if (!validation.valid) {
            return res.status(400).json({ status: "error", message: validation.message });
        }
        const result = await fakeDMLgspService.laychitietmotvanbanlienthongtulgsp(docid);

        if (!result.success) {
            return res.status(404).json({
                message: result.message || "Không thể lấy thông tin văn bản",
                code: "404",
                data: result.data
            });
        }
        return res.status(200).json({
            message: result.message || "Lấy thông tin văn bản thành công",
            code: "200",
            data: result.data
        });
    } catch (error) {
        console.error("Lỗi khi cập nhật:", error);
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