const fakeDMLgspService = require("./fakeDMLgsp.service_nam");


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

// cập nhật tiến độ hồ sơ : Dịch vụ cập nhật tiến độ xử lý hồ sơ một cửa điện tử lên Cổng dịch vụ công quốc gia
async function capNhatTienDoXuLyHoSo(req, res) {
    try {
        // Validate headers
        const headers = req.headers;
        const requiredHeaders = ['systemid', 'requesttime', 'authorization'];
        for (const header of requiredHeaders) {
            if (!headers[header]) {
                return res.status(401).json({
                    message: `Missing required header: ${header}`,
                    code: "401"
                });
            }
        }

        // Validate body
        const { Session, "Mã đơn vị": MaDonVi, service, data } = req.body;
        if (!Session) return res.status(400).json({ message: "Missing required field: Session", code: "400" });
        if (!MaDonVi) return res.status(400).json({ message: "Missing required field: Mã đơn vị", code: "400" });
        if (!service) return res.status(400).json({ message: "Missing required field: service", code: "400" });
        if (!data || !Array.isArray(data) || data.length === 0) {
            return res.status(400).json({
                message: "Missing or invalid field: data (must be non-empty array)",
                code: "400"
            });
        }

        // Validate từng item trong data
        const requiredFields = ['MaHoSo', 'NguoiXuLy', 'ThoiDiemXuLy', 'TrangThai'];
        for (let i = 0; i < data.length; i++) {
            const item = data[i];
            for (const field of requiredFields) {
                if (!item[field]) {
                    return res.status(400).json({
                        message: `Missing required field in data[${i}]: ${field}`,
                        code: "400"
                    });
                }
            }
            const dateFields = ['ThoiDiemXuLy', 'NgayBatDau', 'NgayKetThucTheoQuyDinh'];
            for (const dateField of dateFields) {
                if (item[dateField] && !/^\d{14}$/.test(item[dateField])) {
                    return res.status(400).json({
                        message: `Invalid date format in data[${i}].${dateField}. Expected format: yyyyMMddHHmmss`,
                        code: "400"
                    });
                }
            }
        }

        // Process từng item
        const processedData = [];
        for (const item of data) {
            try {
                const result = await fakeDMLgspService.capNhatTienDoHoSo(item);
                processedData.push({ ...item, processed: true, result });
            } catch (err) {
                console.error("❌ Lỗi khi xử lý hồ sơ:", item.MaHoSo, err);

                // mapping lỗi đặc biệt
                if (err.code === 409) {
                    return res.status(409).json({
                        message: err.message,
                        code: "409",
                        data: [{ ...item, processed: false }]
                    });
                }
                if (err.code === 403) {
                    return res.status(403).json({ message: "Forbidden", code: "403" });
                }
                if (err.code === 429) {
                    return res.status(429).json({ message: "Too Many Requests", code: "429" });
                }
                if (err.code === 503) {
                    return res.status(503).json({ message: "Service Unavailable", code: "503" });
                }
                if (err.code === 504) {
                    return res.status(504).json({ message: "Gateway Timeout", code: "504" });
                }

                // default: lỗi hệ thống
                return res.status(500).json({
                    message: err.message || "Internal Server Error",
                    code: "500"
                });
            }
        }

        // Nếu qua được hết thì coi như thành công
        return res.status(200).json({
            message: "Yêu cầu thành công",
            code: "200",
            data: processedData
        });

    } catch (error) {
        console.error("💥 Lỗi controller:", error);
        return res.status(500).json({
            message: "Internal Server Error",
            code: "500"
        });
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
    capNhatTienDoXuLyHoSo,
};
