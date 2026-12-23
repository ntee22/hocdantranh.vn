// Kệ đàn Guzheng trên trang Sản Phẩm. Tất cả đều của Huyền Đồng.
// Ảnh cắt từ ảnh chụp tại lớp. Hàng sau trong ảnh gốc bị che, nên phần thân dưới
// là ghép minh họa: thay bằng ảnh chụp riêng từng cây khi có.
// Tên Hán Việt đặt theo họa tiết, không phải tên của hãng. Có giá thì điền `price` (và `oldPrice` nếu giảm).
//
// `box`: vị trí và kích thước trên sân khấu RACK_STAGE.
// `row`: 'back' = hàng sau, 'front' = hàng trước.

const imageModules = import.meta.glob('../image/ke-dan/*.webp', { eager: true });
const img = (name) => imageModules[`../image/ke-dan/${name}.webp`]?.default;

export const RACK_STAGE = { x: 0, y: 0, w: 1330, h: 1400 };

export const guzhengRack = [
    {
        id: 'back-3',
        row: 'back',
        box: { x: 8, y: 84, w: 250, h: 1290 },
        image: img('back-3'),
        name: 'Nguyệt Hạ Hoa Khai',
        brand: 'Huyền Đồng',
        price: 'Liên hệ',
        description: 'Đầu đàn vẽ những đóa hoa cam nở bên vầng trăng tròn.',
    },
    {
        id: 'back-1',
        row: 'back',
        box: { x: 268, y: 49, w: 261, h: 1325 },
        image: img('back-1'),
        name: 'Vân Hạc Triều Dương',
        brand: 'Huyền Đồng',
        price: 'Liên hệ',
        description: 'Đàn hạc trắng bay qua sóng xanh dưới mặt trời đỏ.',
    },
    {
        id: 'back-5',
        row: 'back',
        box: { x: 532, y: 14, w: 266, h: 1360 },
        image: img('back-5'),
        name: 'Mặc Ảnh Bạch Liên',
        brand: 'Huyền Đồng',
        price: 'Liên hệ',
        description: 'Nền đen tối giản, một nhành sen trắng và những nét khắc mảnh. Đầu đàn uốn cong lệch.',
    },
    {
        id: 'back-2',
        row: 'back',
        box: { x: 804, y: 49, w: 254, h: 1325 },
        image: img('back-2'),
        name: 'Nguyệt Song Mai Ảnh',
        brand: 'Huyền Đồng',
        price: 'Liên hệ',
        description: 'Nhành hoa trắng nở trước khung cửa tròn trên nền gỗ sẫm.',
    },
    {
        id: 'back-4',
        row: 'back',
        box: { x: 1070, y: 84, w: 255, h: 1290 },
        image: img('back-4'),
        name: 'Phi Thiên Vũ Khúc',
        brand: 'Huyền Đồng',
        price: 'Liên hệ',
        description: 'Tiên nữ múa giữa dải lụa màu cam hồng.',
    },
    {
        id: 'front-1',
        row: 'front',
        box: { x: 134, y: 420, w: 264, h: 980 },
        image: img('front-1'),
        name: 'Tử Mộng Liên Hoa',
        brand: 'Huyền Đồng',
        price: 'Liên hệ',
        description: 'Hoa sen hồng trên nền tím khói, đầu và đuôi đàn vẽ đồng bộ.',
    },
    {
        id: 'front-2',
        row: 'front',
        box: { x: 402, y: 420, w: 260, h: 980 },
        image: img('front-2'),
        name: 'Lam Hải Kim Ba',
        brand: 'Huyền Đồng',
        price: 'Liên hệ',
        description: 'Sắc xanh lam và vàng cuộn chảy ở cả đầu lẫn đuôi đàn.',
    },
    {
        id: 'front-3',
        row: 'front',
        box: { x: 668, y: 429, w: 260, h: 971 },
        image: img('front-3'),
        name: 'Cổ Mộc Thanh Âm',
        brand: 'Huyền Đồng',
        price: 'Liên hệ',
        description: 'Gỗ trơn không họa tiết, để vân gỗ tự lên tiếng.',
    },
    {
        id: 'front-4',
        row: 'front',
        box: { x: 938, y: 606, w: 252, h: 794 },
        image: img('front-4'),
        name: 'Nguyệt Thố',
        brand: 'Huyền Đồng',
        price: 'Liên hệ',
        description: 'Cây ngắn hơn, trang trí thỏ, trăng và hoa trên nền đen.',
    },
];
