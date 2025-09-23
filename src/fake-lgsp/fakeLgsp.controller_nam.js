const { faker, de } = require('@faker-js/faker');
const technicalIdService = require("./fakeLgsp.service_nam");
const paymentService = require("./fakeLgsp.service_nam"); 

faker.locale = 'vi';
function test(req, res) {
    const datafake = [];
    const tue = req.params.tue;


    for (let i = 0; i < 6; i++) {
        datafake.push({
            id: i,
            test: tue,
            name: `Fake Item ${i}`,
            description: `This is a fake item for testing purposes.`,
        });
    }

    return res.status(200).json({
        status: "success",
        message: "lấy dữ liệu thành công từ trục mô phỏng",
        data: datafake
    });
}

function quanlk(req, res) {
    const datafake = [];

    for (let i = 0; i < 6; i++) {
        datafake.push({
            id: i,
            name: `quan ${i}`,
            description: `This is a fake item for testing purposes.`,
        });
    }

    return res.status(200).json({
        status: "success",
        message: "lấy dữ liệu thành công từ trục mô phỏng",
        data: datafake
    });
}

function testTiep(req, res) {
    const datafake = [];

    for (let i = 0; i < 6; i++) {
        datafake.push({
            id: i,
            name: `số lượng trả về đang test ${i}`,
            description: `Đây là test dữ liệu giả ${i}.`,
        });
    }

    return res.status(200).json({
        status: "success",
        message: "lấy dữ liệu thành công từ trục mô phỏng",
        data: datafake
    });
}

function getUser(req, res) {
    // const units = [];

    // // Dữ liệu địa chỉ Việt Nam thật
    // const vietnameseStreets = [
    //     'Nguyễn Trãi', 'Lê Lợi', 'Trần Hưng Đạo', 'Nguyễn Huệ', 'Điện Biên Phủ',
    //     'Võ Văn Kiệt', 'Cách Mạng Tháng 8', 'Hai Bà Trưng', 'Lý Tự Trọng', 'Nam Kỳ Khởi Nghĩa'
    // ];

    // const provinces = ['Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Cần Thơ', 'Hải Phòng', 'Bình Dương', 'Đồng Nai'];
    // const districts = ['Quận 1', 'Quận 2', 'Quận 3', 'Quận Bình Thạnh', 'Quận Tân Bình', 'Quận Gò Vấp', 'Quận 7', 'Quận 10'];

    // for (let i = 0; i < 2; i++) {
    //     const streetNumber = faker.number.int({ min: 1, max: 999 });
    //     const streetName = faker.helpers.arrayElement(vietnameseStreets);
    //     const district = faker.helpers.arrayElement(districts);
    //     const province = faker.helpers.arrayElement(provinces);

    //     units.push({
    //         name: faker.company.name(),
    //         code: `DV${faker.number.int({ min: 100, max: 999 })}`,
    //         parent_code: `DV${faker.number.int({ min: 100, max: 999 })}`,
    //         address: `${streetNumber} ${streetName}, ${district}, ${province}`,
    //         province_code: faker.number.int({ min: 10, max: 99 }).toString().padStart(2, '0'),
    //         district_code: faker.number.int({ min: 1, max: 99 }).toString().padStart(3, '0'),
    //         ward_code: faker.number.int({ min: 1, max: 99 }).toString().padStart(3, '0'),
    //         phone: faker.phone.number('0#########'),
    //         fax: faker.phone.number('0#######'),
    //         email: faker.internet.email(),
    //         coordinates: faker.location.latitude() + ',' + faker.location.longitude(),
    //         level: faker.helpers.arrayElement(['Cấp tỉnh', 'Cấp huyện', 'Cấp xã'])
    //     });
    // }

    const units = [
        {
            name: "Sở Thông tin và Truyền thông TP.HCM",
            code: "DV001",
            parent_code: "DV000",
            address: "123 Nguyễn Trãi, Quận 1, Hồ Chí Minh",
            province_code: "79",
            district_code: "001",
            ward_code: "001",
            phone: "0283456789",
            fax: "0283456788",
            email: "stttt@hcm.gov.vn",
            coordinates: "10.762622,106.660172",
            level: "Cấp tỉnh"
        },
        {
            name: "Sở Kế hoạch và Đầu tư Hà Nội",
            code: "DV002",
            parent_code: "DV000",
            address: "456 Lê Lợi, Quận Hoàn Kiếm, Hà Nội",
            province_code: "01",
            district_code: "002",
            ward_code: "002",
            phone: "0243456789",
            fax: "0243456788",
            email: "skh@hanoi.gov.vn",
            coordinates: "21.028511,105.804817",
            level: "Cấp tỉnh"
        },
        {
            name: "Phòng Tài chính Quận 1",
            code: "DV003",
            parent_code: "DV001",
            address: "789 Trần Hưng Đạo, Quận 1, Hồ Chí Minh",
            province_code: "79",
            district_code: "001",
            ward_code: "003",
            phone: "0283567890",
            fax: "0283567889",
            email: "taichinh@quan1.hcm.gov.vn",
            coordinates: "10.759182,106.662720",
            level: "Cấp huyện"
        },
        {
            name: "Phòng Giáo dục Quận Ba Đình",
            code: "DV004",
            parent_code: "DV002",
            address: "321 Nguyễn Huệ, Quận Ba Đình, Hà Nội",
            province_code: "01",
            district_code: "003",
            ward_code: "004",
            phone: "0243678901",
            fax: "0243678900",
            email: "gddt@badinh.hanoi.gov.vn",
            coordinates: "21.034722,105.831944",
            level: "Cấp huyện"
        },
        {
            name: "UBND Phường Bến Nghé",
            code: "DV005",
            parent_code: "DV003",
            address: "654 Điện Biên Phủ, Quận 1, Hồ Chí Minh",
            province_code: "79",
            district_code: "001",
            ward_code: "005",
            phone: "0283789012",
            fax: "0283789011",
            email: "ubnd@bennghe.hcm.gov.vn",
            coordinates: "10.757682,106.663162",
            level: "Cấp xã"
        },
        {
            name: "Trung tâm Dịch vụ Công Đà Nẵng",
            code: "DV006",
            parent_code: "DV000",
            address: "987 Võ Văn Kiệt, Quận Hải Châu, Đà Nẵng",
            province_code: "48",
            district_code: "004",
            ward_code: "006",
            phone: "0236890123",
            fax: "0236890122",
            email: "ttdvc@danang.gov.vn",
            coordinates: "16.047079,108.206230",
            level: "Cấp tỉnh"
        },
        {
            name: "Phòng Y tế Quận Tân Bình",
            code: "DV007",
            parent_code: "DV001",
            address: "147 Cách Mạng Tháng 8, Quận Tân Bình, Hồ Chí Minh",
            province_code: "79",
            district_code: "007",
            ward_code: "007",
            phone: "0283901234",
            fax: "0283901233",
            email: "yte@tanbinh.hcm.gov.vn",
            coordinates: "10.799196,106.652374",
            level: "Cấp huyện"
        },
        {
            name: "UBND Phường Đống Đa",
            code: "DV008",
            parent_code: "DV004",
            address: "258 Hai Bà Trưng, Quận Đống Đa, Hà Nội",
            province_code: "01",
            district_code: "005",
            ward_code: "008",
            phone: "0244012345",
            fax: "0244012344",
            email: "ubnd@dongda.hanoi.gov.vn",
            coordinates: "21.013130,105.840126",
            level: "Cấp xã"
        },
        {
            name: "Sở Nội vụ Cần Thơ",
            code: "DV009",
            parent_code: "DV000",
            address: "369 Lý Tự Trọng, Quận Ninh Kiều, Cần Thơ",
            province_code: "92",
            district_code: "006",
            ward_code: "009",
            phone: "0292123456",
            fax: "0292123455",
            email: "noivu@cantho.gov.vn",
            coordinates: "10.045162,105.746857",
            level: "Cấp tỉnh"
        },
        {
            name: "Trạm Y tế Phường Cái Khế",
            code: "DV010",
            parent_code: "DV009",
            address: "741 Nam Kỳ Khởi Nghĩa, Quận Ninh Kiều, Cần Thơ",
            province_code: "92",
            district_code: "006",
            ward_code: "010",
            phone: "0292234567",
            fax: "0292234566",
            email: "tyt@caikhe.cantho.gov.vn",
            coordinates: "10.029499,105.771499",
            level: "Cấp xã"
        }
    ];

    return res.status(200).json({
        success: true,
        message: "lấy dữ liệu đơn vị liên thông thành công",
        data: units
    });
}

function getBloodGroupCatalog(req, res) {
    const bloodGroups = [
        {
            code: "A.01",
            meaning: "Nhóm máu A, RH(+)",
            decision_number: "QCVN 109:2024/ BTTTT",
            decision_date: "2024-12-28",
            issued_by: "Bộ Thông tin và Truyền thông",
            type: '1'
        },
        {
            code: "A.02",
            meaning: "Nhóm máu A, RH(-)",
            decision_number: "QCVN 109:2024/ BTTTT",
            decision_date: "2024-12-28",
            issued_by: "Bộ Thông tin và Truyền thông",
            type: '1'
        },
        {
            code: "B.01",
            meaning: "Nhóm máu B, RH(+)",
            decision_number: "QCVN 109:2024/ BTTTT",
            decision_date: "2024-12-28",
            issued_by: "Bộ Thông tin và Truyền thông",
            type: '1'
        },
        {
            code: "B.02",
            meaning: "Nhóm máu B, RH(-)",
            decision_number: "QCVN 109:2024/ BTTTT",
            decision_date: "2024-12-28",
            issued_by: "Bộ Thông tin và Truyền thông",
            type: '1'
        },
        {
            code: "AB.01",
            meaning: "Nhóm máu AB, RH(+)",
            decision_number: "QCVN 109:2024/ BTTTT",
            decision_date: "2024-12-28",
            issued_by: "Bộ Thông tin và Truyền thông",
            type: '1'
        },
        {
            code: "AB.02",
            meaning: "Nhóm máu AB, RH(-)",
            decision_number: "QCVN 109:2024/ BTTTT",
            decision_date: "2024-12-28",
            issued_by: "Bộ Thông tin và Truyền thông",
            type: '1'
        },
        {
            code: "O.01",
            meaning: "Nhóm máu O, RH(+)",
            decision_number: "QCVN 109:2024/ BTTTT",
            decision_date: "2024-12-28",
            issued_by: "Bộ Thông tin và Truyền thông",
            type: '1'
        },
        {
            code: "O.02",
            meaning: "Nhóm máu O, RH(-)",
            decision_number: "QCVN 109:2024/ BTTTT",
            decision_date: "2024-12-28",
            issued_by: "Bộ Thông tin và Truyền thông",
            type: '1'
        },
        {
            code: "UNK.01",
            meaning: "Nhóm máu chưa xác định",
            decision_number: "QCVN 109:2024/ BTTTT",
            decision_date: "2024-12-28",
            issued_by: "Bộ Thông tin và Truyền thông",
            type: '2'
        },
        {
            code: "RARE.01",
            meaning: "Nhóm máu hiếm gặp",
            decision_number: "QCVN 109:2024/ BTTTT",
            decision_date: "2024-12-28",
            issued_by: "Bộ Thông tin và Truyền thông",
            type: '2'
        }
    ];

    return res.status(200).json({
        success: true,
        message: "lấy danh mục nhóm máu thành công",
        data: bloodGroups
    });
}


function getDocumentCatalog(req, res) {
    const documents = [
        {
            code: "DOC001",
            name: "Giấy khai sinh",
            type: 1,
            note: "Dùng để chứng minh nhân thân",
            issued_by: "Phòng Tư pháp",
            decision_number: "123/QĐ-UBND",
            decision_date: "2020-01-15"
        },
        {
            code: "DOC002",
            name: "Chứng minh nhân dân",
            type: 1,
            note: "Dùng để chứng minh nhân thân",
            issued_by: "Công an",
            decision_number: "456/QĐ-UBND",
            decision_date: "2019-05-20"
        },
        {
            code: "DOC003",
            name: "Hộ chiếu",
            type: 1,
            note: "Dùng để xuất nhập cảnh",
            issued_by: "Cục Quản lý xuất nhập cảnh",
            decision_number: "789/QĐ-UBND",
            decision_date: "2021-03-10"
        },
        {
            code: "DOC004",
            name: "Giấy phép lái xe",
            type: 1,
            note: "Dùng để điều khiển phương tiện giao thông",
            issued_by: "Sở Giao thông Vận tải",
            decision_number: "321/QĐ-UBND",
            decision_date: "2018-11-25"
        },
        {
            code: "DOC005",
            name: "Thẻ căn cước công dân",
            type: 1,
            note: "Dùng để chứng minh nhân thân",
            issued_by: "Công an",
            decision_number: "654/QĐ-UBND",
            decision_date: "2020-07-30"
        },
        {
            code: "DOC006",
            name: "Giấy chứng nhận kết hôn",
            type: 2,
            note: "Dùng để chứng nhận quan hệ hôn nhân",
            issued_by: "Phòng Tư pháp",
            decision_number: "987/QĐ-UBND",
            decision_date: "2019-09-12"
        },
        {
            code: "DOC007",
            name: "Giấy chứng nhận quyền sử dụng đất",
            type: 2,
            note: "Dùng để chứng nhận quyền sử dụng đất",
            issued_by: "Sở Tài nguyên và Môi trường",
            decision_number: "147/QĐ-UBND",
            decision_date: "2021-06-18"
        },

        {
            code: "DOC008",
            name: "Giấy phép xây dựng",
            type: 2,
            note: "Dùng để xây dựng công trình",
            issued_by: "Sở Xây dựng",
            decision_number: "258/QĐ-UBND",
            decision_date: "2020-10-05"
        },
        {
            code: "DOC009",
            name: "Giấy chứng nhận đăng ký kinh doanh",
            type: 2,
            note: "Dùng để đăng ký hoạt động kinh doanh",
            issued_by: "Sở Kế hoạch và Đầu tư",
            decision_number: "369/QĐ-UBND",
            decision_date: "2019-12-22"
        },
        {
            code: "DOC010",
            name: "Giấy phép môi trường",
            type: 2,
            note: "Dùng để thực hiện các hoạt động có tác động đến môi trường",
            issued_by: "Sở Tài nguyên và Môi trường",
            decision_number: "741/QĐ-UBND",
            decision_date: "2021-08-14"
        }

    ]

    return res.status(200).json({
        success: true,
        message: "lấy danh mục văn bản thành công",
        data: documents
    });


}

function getschoolSsyncTranscriptShare(req, res) {
    const documents = [
        
             
              {
                "name": "Trường Tiểu học A",
                "code": "SCH001",
                "level": "Tiểu học",
                "type": "Công lập",
                "address": "123 Đường Lê Lợi, Hà Nội",
                "phone": "0123456789",
                "email": "tieuhoa@example.com",
                "website": "http://tieuhoa.edu.vn",
                "status": 1
              },
              {
                "name": "Trường THCS B",
                "code": "SCH002",
                "level": "THCS",
                "type": "Tư thục",
                "address": "456 Đường Hai Bà Trưng, TP.HCM",
                "phone": "0987654321",
                "email": "thcsb@example.com",
                "website": "http://thcsb.edu.vn",
                "status": 1
              }
            
          
          

    ]

    return res.status(200).json({
        success: true,
        message: "lấy danh mục getschoolSsyncTranscriptShare thành công",
        data: documents
    });


}

function themmoihoso(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function themmoivanban(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongtinmetadatamotvanban(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongtinmetadatamothoso(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một hồ sơ",
        data: documents
    });

}

function laymotvanban(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin một văn bản",
        data: documents
    });

}

function thongkehoso(req, res) {
    const { tue , Datetime} = req.body;
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin một văn bản",
        data: documents,
        tue,
        Datetime
    });

}

function thongkevanban(req, res) {
    const { Datetime } = req.body.Datetime;
    console.log(Datetime)
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin một văn bản",
        data: documents,
        Datetime
    });

}

function laydanhsachhosodangkydautunuocngoaitheokhoangthoigian(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laydanhsachhosodangkyvantaiduongbotheokhoangthoigian(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laychitietmothosodangkyvantaiduongbo(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laydanhsachhosodangkycapgiaypheplaixe(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongkesoluongtochucdoanhnghiepdendangkytuyendungtaittdvvl(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongkesoluongnguoilaodongdenttdvvltuvanvieclamnghenghiepvacacchedochinhsach(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongkesoluongnguoilaodongthamgiabaohiemthatnghiepdenttdvvlnhanbaohiemthatnghiep(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongkesoluongnguoilaodongthamgiabaohiemthatnghiepdenttdvvlchapnhangioithieuvieclam(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongkesoluongphiengiaodichvieclamduoctochuctaittdvvl(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laychitietmotvanbanlienthongtulgsp(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function dongbosolieuxulyhosolencongdichvucongquocgia(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongkevanbandientuguilienthongqualgspa(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongkevanbantrangthaiguilienthongqualgsp(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function tracuuthongtinhosotuhethongmotcua(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function tracuuthongtinhosotrencongdichvucongquocgia(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function dongbosolieuthamdoykiennguoidunglencongdichvucongquocgia(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function dongbohosolencongdichvucongquocgia(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function dongboketquagiaiquyetlencongdichvucongquocgia(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function capnhattiendoxulyhosomotcuadientulencongdichvucongquocgia(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laygiatritechnicalidcua1taikhoancongdandoanhnghiepquamstcmndcchochieutucongdichvucongquocgia(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function khoitaogiaodichthanhtoanvoinentangthanhtoancuacongdichvucongquocgia(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function tracuulichsugiaodichtrennentangthanhtoancuacongdichvucongquocgia(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laybienlaithanhtoantunentangthanhtoancuacongdichvucongquocgia(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function dichvuguidulieubaocao(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function dichvudinhchinhdulieubaocao(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function xoadulieubaocao(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laythongtintrangthaibaocao(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function dichvucapnhatthongtintrangthaibaocao(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function xacthucthongtinhogiadinh(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function tiepnhanhosomotcua(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function capnhatketquatrahoso(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function capnhattrangthaihosobosung(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function guithongbaoxulyhoso(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function phanhoihososaiketqua(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laydulieuvesolieuhientrangsudungdat(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongkehientrangsudungdatcapquocgia(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongkehientrangsudungdatcapvungkinhte(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function thongkehientrangsudungdatcapquocgiatheodoituongsudungdatdiotuongquanlydat(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laydulieuvecongtrinhduan(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laythongtinchitietcongtrinhduantheoid(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laythongtinchitietcosokhamchuabenhtheomacoso(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function laythongtinchungchicuaybacsytheomaybacsy(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function taifilechungchihanhnghetheomaybacsy(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents
    });

}

function chuyenhosotuphanmemmotcuasangphanmemqlvbtndh(req, res) {
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Đã có quyết định",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "Dịch vụ chuyển hồ sơ từ phần mềm một cửa sang phần mềm QLVB&TNDH",
        data: documents
    });

}

function guiketquagiaiquyethstuphanmemqlvbtndhsangphanmemmotcua(req, res) {
    const body = req.body;
    const documents = [
        {
            id: "DOC001",
            quyetdinhbanhanh: "Dịch vụ gửi kết quả giải quyết HS từ phần mềm QLVB&TNĐH sang phần mềm một cửa",
            ngaybanhanh: new Date(),
            ngayhieuluc: new Date(),
        }
    ]

    return res.status(200).json({
        success: true,
        message: "lấy thông tin metadata một văn bản",
        data: documents,
        body
    });

}

async function layGiaTriTechnicalIdController(req, res) {
  try {
    // Kiểm tra headers bắt buộc
    const headers = req.headers;
    const cacHeaderBatBuoc = ["systemid", "requesttime", "authorization"];
    
    for (const h of cacHeaderBatBuoc) {
      if (!headers[h]) {
        return res.status(401).json({
          code: "401",
          message: `Thiếu header bắt buộc: ${h}`,
          data: []
        });
      }
    }

    // Kiểm tra body
    const { mstorcmnd } = req.body;
    if (!mstorcmnd) {
      return res.status(400).json({
        code: "400",
        message: "Thiếu tham số bắt buộc: mstorcmnd",
        data: []
      });
    }

    // COMMENTED OUT DATABASE CHECK - This was causing the error
    // The 'db' variable is not imported in the controller
    /*
    // Kiểm tra 409 Conflict (mstorcmnd đã tồn tại trong technicalid_logs)
    const [existingLog] = await db.query("SELECT id FROM technicalid_logs WHERE mstorcmnd = ?", [mstorcmnd]);
    if (existingLog.length > 0) {
      return res.status(409).json({
        code: "409",
        message: "Xung đột: mstorcmnd đã tồn tại",
        data: []
      });
    }
    */

    // Gọi service
    const ketQua = await technicalIdService.layGiaTriTechnicalId(mstorcmnd, headers);
    return res.status(200).json(ketQua);
    
  } catch (err) {
    console.error("Lỗi controller:", err);
    console.log(err.stack); // In stack trace để debug
    
    // Handle different error types
    if (err.code) {
      const statusCode = parseInt(err.code) || 500;
      return res.status(statusCode).json(err);
    }
    
    return res.status(500).json({
      code: "500",
      message: "Lỗi hệ thống",
      data: []
    });
  }
}



// ==================== API 79 - KHỞI TẠO GIAO DỊCH ====================
async function khoiTaoGiaoDichThanhToan(req, res) {
    console.log("🚀 API 79 - Khởi tạo giao dịch thanh toán");
    console.log("📨 Headers:", req.headers);
    console.log("📦 Body:", req.body);

    try {
        // Validate headers
        const headers = req.headers;
        const requiredHeaders = ['systemid', 'requesttime', 'authorization'];
        for (const header of requiredHeaders) {
            if (!headers[header]) {
                console.error("❌ Thiếu header:", header);
                return res.status(401).json({
                    code: "401",
                    message: `Thiếu header bắt buộc: ${header}`,
                    data: []
                });
            }
        }

        // Validate body
        const requiredFields = [
            'partnerCode', 'accessKey', 'returnUrl', 'orderId', 
            'accountPay', 'amount', 'orderInfo', 'requestCode', 
            'ipAddress', 'serviceCode', 'checksum'
        ];

        for (const field of requiredFields) {
            if (!req.body[field]) {
                console.error("❌ Thiếu field:", field);
                return res.status(400).json({
                    code: "400",
                    message: `Thiếu trường bắt buộc: ${field}`,
                    data: []
                });
            }
        }

        // Validate amount
        if (isNaN(req.body.amount) || parseFloat(req.body.amount) <= 0) {
            console.error("❌ Số tiền không hợp lệ:", req.body.amount);
            return res.status(400).json({
                code: "400",
                message: "Số tiền không hợp lệ (phải là số và lớn hơn 0)",
                data: []
            });
        }

        console.log("✅ Validation passed, calling service...");

        // Gọi service để lưu vào database
        const result = await paymentService.khoiTaoGiaoDichThanhToanService(req.body);
        
        console.log("✅ Service returned:", result);

        return res.status(200).json({
            code: "200",
            message: "Yêu cầu thành công",
            data: [{
                error_code: "SUCCESSFUL",
                error_message: "Khởi tạo giao dịch thành công",
                url: result.paymentUrl,
                transaction_code: result.transactionCode
            }]
        });

    } catch (error) {
        console.error("💥 Lỗi controller API 79:", error);
        
        // Xử lý các lỗi đặc biệt
        if (error.code === "ORDER_EXITS") {
            return res.status(400).json({
                code: "400",
                message: error.message,
                data: [{
                    error_code: "ORDER_EXITS",
                    error_message: error.message
                }]
            });
        }
        
        if (error.code === "PARAM_ERROR") {
            return res.status(400).json({
                code: "400",
                message: error.message,
                data: []
            });
        }

        // Lỗi database khác
        return res.status(500).json({
            code: "500",
            message: "Lỗi hệ thống: " + (error.message || "Unknown error"),
            data: []
        });
    }
}

// ==================== API 80 - TRA CỨU LỊCH SỬ ====================
async function traCuuLichSuGiaoDich(req, res) {
    console.log("🔍 API 80 - Tra cứu lịch sử giao dịch");
    console.log("📨 Headers:", req.headers);
    console.log("📦 Body:", req.body);

    try {
        // Validate headers
        const headers = req.headers;
        const requiredHeaders = ['systemid', 'requesttime', 'authorization'];
        for (const header of requiredHeaders) {
            if (!headers[header]) {
                console.error("❌ Thiếu header:", header);
                return res.status(401).json({
                    code: "401",
                    message: `Thiếu header bắt buộc: ${header}`,
                    data: []
                });
            }
        }

        // Validate body
        if (!req.body.partnerCode) {
            return res.status(400).json({
                code: "400",
                message: "Thiếu trường bắt buộc: partnerCode",
                data: []
            });
        }

        if (!req.body.checksum) {
            return res.status(400).json({
                code: "400",
                message: "Thiếu trường bắt buộc: checksum",
                data: []
            });
        }

        console.log("✅ Validation passed, calling service...");

        // Gọi service để query database
        const result = await paymentService.traCuuLichSuGiaoDichService(req.body);
        
        console.log("✅ Service returned, found:", result.transactions.length, "transactions");

        return res.status(200).json({
            code: "200",
            message: "Yêu cầu thành công",
            data: [{
                error_code: "SUCCESSFUL",
                error_message: "Tra cứu lịch sử giao dịch thành công",
                total: result.total,
                items: result.transactions
            }]
        });

    } catch (error) {
        console.error("💥 Lỗi controller API 80:", error);
        
        if (error.code === "PARAM_ERROR") {
            return res.status(400).json({
                code: "400",
                message: error.message,
                data: []
            });
        }

        return res.status(500).json({
            code: "500",
            message: "Lỗi hệ thống: " + (error.message || "Unknown error"),
            data: []
        });
    }
}

// ==================== API 81 - LẤY BIÊN LAI ====================
async function layBienLaiThanhToan(req, res) {
    console.log("🧾 API 81 - Lấy biên lai thanh toán");
    console.log("📨 Headers:", req.headers);
    console.log("📦 Body:", req.body);

    try {
        // Validate headers
        const headers = req.headers;
        const requiredHeaders = ['systemid', 'requesttime', 'authorization'];
        for (const header of requiredHeaders) {
            if (!headers[header]) {
                console.error("❌ Thiếu header:", header);
                return res.status(401).json({
                    code: "401",
                    message: `Thiếu header bắt buộc: ${header}`,
                    data: []
                });
            }
        }

        // Validate body
        const requiredFields = [
            'partnerCode', 'accessKey', 'payerId', 'payerName', 
            'docCode', 'procedureName', 'checksum'
        ];

        for (const field of requiredFields) {
            if (!req.body[field]) {
                console.error("❌ Thiếu field:", field);
                return res.status(400).json({
                    code: "400",
                    message: `Thiếu trường bắt buộc: ${field}`,
                    data: []
                });
            }
        }

        // Validate decisionDate format
        if (req.body.decisionDate && !/^\d{2}-\d{2}-\d{4}$/.test(req.body.decisionDate)) {
            return res.status(400).json({
                code: "400",
                message: "Định dạng ngày quyết định không hợp lệ (dd-MM-yyyy)",
                data: []
            });
        }

        console.log("✅ Validation passed, calling service...");

        // Gọi service để lưu biên lai
        const result = await paymentService.luuBienLaiThanhToanService(req.body);
        
        console.log("✅ Service returned:", result);

        return res.status(200).json({
            code: "200",
            message: "Yêu cầu thành công",
            data: [{
                error_code: "SUCCESSFUL",
                error_message: "Lấy biên lai thanh toán thành công",
                transactionReceipt: result.receiptUrl
            }]
        });

    } catch (error) {
        console.error("💥 Lỗi controller API 81:", error);
        
        if (error.code === "PARAM_ERROR") {
            return res.status(400).json({
                code: "400",
                message: error.message,
                data: []
            });
        }

        return res.status(500).json({
            code: "500",
            message: "Lỗi hệ thống: " + (error.message || "Unknown error"),
            data: []
        });
    }
}

// ==================== HÀM TEST KẾT NỐI ====================
async function testKetNoiDatabase(req, res) {
    try {
        const result = await paymentService.testKetNoiDatabase();
        res.json({ 
            success: true, 
            message: "Kết nối database thành công",
            data: result 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: "Lỗi kết nối database",
            error: error.message 
        });
    }
}



module.exports = {
    test,
    quanlk,
    testTiep,
    getUser,
    getBloodGroupCatalog,
    getDocumentCatalog,
    getschoolSsyncTranscriptShare,
    // loai 2
    themmoihoso,
    themmoivanban,
    thongtinmetadatamotvanban,
    thongtinmetadatamothoso,
    thongkehoso,
    laymotvanban,
    thongkevanban,
    laydanhsachhosodangkydautunuocngoaitheokhoangthoigian,
    laydanhsachhosodangkyvantaiduongbotheokhoangthoigian,
    laychitietmothosodangkyvantaiduongbo,
    laydanhsachhosodangkycapgiaypheplaixe,
    thongkesoluongtochucdoanhnghiepdendangkytuyendungtaittdvvl,
    thongkesoluongnguoilaodongdenttdvvltuvanvieclamnghenghiepvacacchedochinhsach,
    thongkesoluongnguoilaodongthamgiabaohiemthatnghiepdenttdvvlnhanbaohiemthatnghiep,
    thongkesoluongnguoilaodongthamgiabaohiemthatnghiepdenttdvvlchapnhangioithieuvieclam,
    thongkesoluongphiengiaodichvieclamduoctochuctaittdvvl,
    laychitietmotvanbanlienthongtulgsp,
    dongbosolieuxulyhosolencongdichvucongquocgia,
    thongkevanbandientuguilienthongqualgspa,
    thongkevanbantrangthaiguilienthongqualgsp,
    tracuuthongtinhosotuhethongmotcua,
    tracuuthongtinhosotrencongdichvucongquocgia,
    dongbosolieuthamdoykiennguoidunglencongdichvucongquocgia,
    dongbohosolencongdichvucongquocgia,
    dongboketquagiaiquyetlencongdichvucongquocgia,
    capnhattiendoxulyhosomotcuadientulencongdichvucongquocgia,
    laygiatritechnicalidcua1taikhoancongdandoanhnghiepquamstcmndcchochieutucongdichvucongquocgia,
    khoitaogiaodichthanhtoanvoinentangthanhtoancuacongdichvucongquocgia,
    tracuulichsugiaodichtrennentangthanhtoancuacongdichvucongquocgia,
    laybienlaithanhtoantunentangthanhtoancuacongdichvucongquocgia,
    dichvuguidulieubaocao,
    dichvudinhchinhdulieubaocao,
    xoadulieubaocao,
    laythongtintrangthaibaocao,
    dichvucapnhatthongtintrangthaibaocao,
    xacthucthongtinhogiadinh,
    tiepnhanhosomotcua,
    capnhatketquatrahoso,
    capnhattrangthaihosobosung,
    guithongbaoxulyhoso,
    phanhoihososaiketqua,
    laydulieuvesolieuhientrangsudungdat,
    thongkehientrangsudungdatcapquocgia,
    thongkehientrangsudungdatcapvungkinhte,
    thongkehientrangsudungdatcapquocgiatheodoituongsudungdatdiotuongquanlydat,
    laydulieuvecongtrinhduan,
    laythongtinchitietcongtrinhduantheoid,
    laythongtinchitietcosokhamchuabenhtheomacoso,
    laythongtinchungchicuaybacsytheomaybacsy,
    taifilechungchihanhnghetheomaybacsy,
    chuyenhosotuphanmemmotcuasangphanmemqlvbtndh,
    guiketquagiaiquyethstuphanmemqlvbtndhsangphanmemmotcua,
    layGiaTriTechnicalIdController,
    khoiTaoGiaoDichThanhToan,
    traCuuLichSuGiaoDich,
    layBienLaiThanhToan,
    testKetNoiDatabase,
};
