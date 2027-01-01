import breakfast from "./icons/breakfast.png";
import laundry from "./icons/laundry.png";
import location from "./icons/location.png";
import logo from "./icons/logo.png";
import mail from "./icons/mail.png";
import parking from "./icons/parking.png";
import phone from "./icons/phone.png";
import transport from "./icons/transport.png";
import wedding from "./icons/wedding.png";
import wifi from "./icons/wifi.png";
import zalo from "./icons/zalo.png";
import vi from "./icons/vi.jpg";
import en from "./icons/en.jpg";
import facebook from "./icons/facebook.svg";

export const LOGOS = {
    breakfast,
    laundry,
    location,
    logo,
    mail,
    parking,
    phone,
    transport,
    wedding,
    wifi,
    zalo,
    vi,
    en,
    facebook,
};

const photo = (file) => `${import.meta.env.BASE_URL}images/${file}.webp`;

const room = (name) => ({
    thumbnail: photo(`rooms/${name}/thumbnail`),
    images: [1, 2, 3, 4].map((n) => photo(`rooms/${name}/image${n}`)),
});

const area = (folder, count) => ({
    thumbnail: photo(`areas/${folder}/thumbnail`),
    images: Array.from({ length: count }, (_, i) =>
        photo(`areas/${folder}/image${i + 1}`)
    ),
});

/** Room-strip size. Same frame as the 1024px photo, 320px wide. */
export function smallImage(url) {
    return url.replace(/\.webp$/, "-sm.webp");
}

export const IMAGE_LINKS = {
    rooms: {
        deluxe: room("deluxe"),
        deluxeTriple: room("deluxeTriple"),
        executive: room("executive"),
        signature: room("signature"),
        suite: room("suite"),
    },
    areas: {
        lobby: area("lobby", 11),
        public: area("public", 9),
        guestLounge: area("guest_lounge", 4),
        restaurant: area("restaurant", 10),
        banquet: area("birthday", 4),
        wedding: area("wedding", 4),
    },
    cover: photo("cover"),
};

export const TIME = {
    checkIn: "14:00",
    checkOut: "12:00",
};

export const POLICIES = {
    noSmoking: "No smoking inside the room",
    noPets: "Pets are not allowed",
    idRequired: "ID/Passport required at check-in",
};

const ROOM_PRICES = {
    deluxe: 1900000,
    deluxetriple: 2900000,
    executive: 2100000,
    signature: 2300000,
    suite: 2500000,
};

export const ROOMS_INFO = {
    en: {
        deluxe: {
            roomType: "DELUXE ROOM",
            description:
                "Where timeless elegance meets modern comfort. The Deluxe Room offers a warm, inviting  space with classic decor and thoughtful details. Perfect for both leisure and business travellers, each room features full amenities and a cozy ambiance — creating a restful retreat amidst the vibrant heart of Saigon.",
            size: "22-24 sqm",
            bed: "Double / Twin Bed",
            maxOccupancy: 2,
            checkIn: TIME.checkIn,
            checkOut: TIME.checkOut,

            amenities: [
                { name: "wifi", logo: LOGOS.wifi },
                { name: "breakfast", logo: LOGOS.breakfast },
                { name: "parking", logo: LOGOS.parking },
                { name: "landline phone", logo: LOGOS.phone },
            ],
            price: ROOM_PRICES.deluxe,
            thumbnail: IMAGE_LINKS.rooms.deluxe.thumbnail,
            images: [
                IMAGE_LINKS.rooms.deluxe.thumbnail,
                ...IMAGE_LINKS.rooms.deluxe.images,
            ],
        },
        deluxetriple: {
            roomType: "DELUXE TRIPLE ROOM",
            description:
                "Where comfort meets practicality for small groups and families. The Deluxe Triple Room offers a spacious layout with tasteful décor, thoughtful details, and a warm ambiance. Designed to accommodate up to three guests, this room provides the perfect balance of convenience and relaxation — ideal for friends or families exploring the vibrant energy of ",
            size: "25-27 sqm",
            bed: "Double / Twin Bed",
            maxOccupancy: 2,
            checkIn: TIME.checkIn,
            checkOut: TIME.checkOut,

            amenities: [
                { name: "wifi", logo: LOGOS.wifi },
                { name: "breakfast", logo: LOGOS.breakfast },
                { name: "parking", logo: LOGOS.parking },
                { name: "landline phone", logo: LOGOS.phone },
            ],
            price: ROOM_PRICES.deluxetriple,
            thumbnail: IMAGE_LINKS.rooms.deluxeTriple.thumbnail,
            images: [
                IMAGE_LINKS.rooms.deluxeTriple.thumbnail,
                ...IMAGE_LINKS.rooms.deluxeTriple.images,
            ],
        },
        executive: {
            roomType: "EXECUTIVE ROOM",
            description:
                "A refined space designed for comfort and convenience. The Executive Room combines modern aesthetics with classic touches, offering a tranquil retreat for both leisure and business travellers. With versatile bedding options and well-appointed amenities, this room brings an upgraded level of relaxation in the heart of Saigon.",
            size: "25-27 sqm",
            bed: "Double/ Twin Bed",
            maxOccupancy: 2,
            checkIn: TIME.checkIn,
            checkOut: TIME.checkOut,
            amenities: [
                { name: "wifi", logo: LOGOS.wifi },
                { name: "breakfast", logo: LOGOS.breakfast },
                { name: "parking", logo: LOGOS.parking },
                { name: "landline phone", logo: LOGOS.phone },
            ],
            price: ROOM_PRICES.executive,
            thumbnail: IMAGE_LINKS.rooms.executive.thumbnail,
            images: [
                IMAGE_LINKS.rooms.executive.thumbnail,
                ...IMAGE_LINKS.rooms.executive.images,
            ],
        },
        signature: {
            roomType: "SIGNATURE ROOM",
            description:
                "Where elevated comfort meets boutique elegance. The Signature Room offers a stylish and spacious environment with modern décor, warm tones, and a welcoming layout. Featuring large windows or balconies, this room brings in natural light and a refreshing atmosphere — perfect for guests seeking a refined experience in Saigon.",
            size: "28-30 sqm",
            bed: "Double/ Twin Bed",
            maxOccupancy: 2,
            checkIn: TIME.checkIn,
            checkOut: TIME.checkOut,
            amenities: [
                { name: "wifi", logo: LOGOS.wifi },
                { name: "breakfast", logo: LOGOS.breakfast },
                { name: "parking", logo: LOGOS.parking },
                { name: "landline phone", logo: LOGOS.phone },
            ],
            price: ROOM_PRICES.signature,
            thumbnail: IMAGE_LINKS.rooms.signature.thumbnail,
            images: [
                IMAGE_LINKS.rooms.signature.thumbnail,
                ...IMAGE_LINKS.rooms.signature.images,
            ],
        },
        suite: {
            roomType: "SUITE ROOM",
            description:
                "Experience elevated luxury in the heart of the city. The Dai Nam Suite offers generous space, elegant furnishings, and refined comfort designed for guests who seek a premium stay. With a sophisticated layout and a serene ambiance, this suite provides a private sanctuary perfect for both relaxation and business.",
            size: "30-35 sqm",
            bed: "King Bed",
            maxOccupancy: 2,
            checkIn: TIME.checkIn,
            checkOut: TIME.checkOut,
            amenities: [
                { name: "wifi", logo: LOGOS.wifi },
                { name: "breakfast", logo: LOGOS.breakfast },
                { name: "parking", logo: LOGOS.parking },
                { name: "landline phone", logo: LOGOS.phone },
            ],
            price: ROOM_PRICES.suite,
            thumbnail: IMAGE_LINKS.rooms.suite.thumbnail,
            images: [
                IMAGE_LINKS.rooms.suite.thumbnail,
                ...IMAGE_LINKS.rooms.suite.images,
            ],
        },
    },
    vi: {
        deluxe: {
            roomType: "DELUXE ROOM",
            description:
                "Nơi sự thanh lịch vượt thời gian hòa quyện với sự tiện nghi hiện đại. Phòng Deluxe mang đến một không gian ấm cúng, thân thiện với trang trí cổ điển và những chi tiết tinh tế. Hoàn hảo cho cả khách du lịch và doanh nhân, mỗi phòng đều được trang bị đầy đủ tiện nghi và bầu không khí ấm cúng — tạo nên một nơi nghỉ ngơi yên tĩnh giữa trung tâm sôi động của Sài Gòn.",
            size: "22-24 sqm",
            bed: "Double / Twin Bed",
            maxOccupancy: 2,
            checkIn: TIME.checkIn,
            checkOut: TIME.checkOut,

            amenities: [
                { name: "wifi", logo: LOGOS.wifi },
                { name: "breakfast", logo: LOGOS.breakfast },
                { name: "parking", logo: LOGOS.parking },
                { name: "landline phone", logo: LOGOS.phone },
            ],
            price: ROOM_PRICES.deluxe,
            thumbnail: IMAGE_LINKS.rooms.deluxe.thumbnail,
            images: [
                IMAGE_LINKS.rooms.deluxe.thumbnail,
                ...IMAGE_LINKS.rooms.deluxe.images,
            ],
        },
        deluxetriple: {
            roomType: "DELUXE TRIPLE ROOM",
            description:
                "Nơi sự thoải mái gặp gỡ tính thực tiễn cho các nhóm nhỏ và gia đình. Phòng Deluxe Triple cung cấp một bố cục rộng rãi với trang trí trang nhã, những chi tiết tinh tế và bầu không khí ấm áp. Được thiết kế để chứa tối đa ba khách, phòng này mang lại sự cân bằng hoàn hảo giữa sự tiện lợi và thư giãn — lý tưởng cho bạn bè hoặc gia đình khám phá năng lượng sôi động của ",
            size: "25-27 sqm",
            bed: "Double / Twin Bed",
            maxOccupancy: 2,
            checkIn: TIME.checkIn,
            checkOut: TIME.checkOut,

            amenities: [
                { name: "wifi", logo: LOGOS.wifi },
                { name: "breakfast", logo: LOGOS.breakfast },
                { name: "parking", logo: LOGOS.parking },
                { name: "landline phone", logo: LOGOS.phone },
            ],
            price: ROOM_PRICES.deluxetriple,
            thumbnail: IMAGE_LINKS.rooms.deluxeTriple.thumbnail,
            images: [
                IMAGE_LINKS.rooms.deluxeTriple.thumbnail,
                ...IMAGE_LINKS.rooms.deluxeTriple.images,
            ],
        },
        executive: {
            roomType: "EXECUTIVE ROOM",
            description:
                "Một không gian tinh tế được thiết kế để mang lại sự thoải mái và tiện nghi. Phòng Executive kết hợp thẩm mỹ hiện đại với những nét chấm phá cổ điển, mang đến một nơi nghỉ ngơi yên tĩnh cho cả khách du lịch và doanh nhân. Với các tùy chọn giường linh hoạt và tiện nghi được trang bị đầy đủ, phòng này mang lại một cấp độ thư giãn nâng cao ngay tại trung tâm Sài Gòn.",
            size: "25-27 sqm",
            bed: "Double/ Twin Bed",
            maxOccupancy: 2,
            checkIn: TIME.checkIn,
            checkOut: TIME.checkOut,
            amenities: [
                { name: "wifi", logo: LOGOS.wifi },
                { name: "breakfast", logo: LOGOS.breakfast },
                { name: "parking", logo: LOGOS.parking },
                { name: "landline phone", logo: LOGOS.phone },
            ],
            price: ROOM_PRICES.executive,
            thumbnail: IMAGE_LINKS.rooms.executive.thumbnail,
            images: [
                IMAGE_LINKS.rooms.executive.thumbnail,
                ...IMAGE_LINKS.rooms.executive.images,
            ],
        },
        signature: {
            roomType: "SIGNATURE ROOM",
            description:
                "Nơi sự thoải mái nâng cao gặp gỡ sự thanh lịch boutique. Phòng Signature mang đến một môi trường phong cách và rộng rãi với trang trí hiện đại, tông màu ấm áp và bố cục chào đón. Với cửa sổ lớn hoặc ban công, phòng này mang lại ánh sáng tự nhiên và bầu không khí sảng khoái — hoàn hảo cho những khách hàng tìm kiếm một trải nghiệm tinh tế tại Sài Gòn.",
            size: "28-30 sqm",
            bed: "Double/ Twin Bed",
            maxOccupancy: 2,
            checkIn: TIME.checkIn,
            checkOut: TIME.checkOut,
            amenities: [
                { name: "wifi", logo: LOGOS.wifi },
                { name: "breakfast", logo: LOGOS.breakfast },
                { name: "parking", logo: LOGOS.parking },
                { name: "landline phone", logo: LOGOS.phone },
            ],
            price: ROOM_PRICES.signature,
            thumbnail: IMAGE_LINKS.rooms.signature.thumbnail,
            images: [
                IMAGE_LINKS.rooms.signature.thumbnail,
                ...IMAGE_LINKS.rooms.signature.images,
            ],
        },
        suite: {
            roomType: "SUITE ROOM",
            description:
                "Trải nghiệm sự sang trọng nâng cao ngay tại trung tâm thành phố. Phòng Suite Dai Nam mang đến không gian rộng rãi, nội thất thanh lịch và sự thoải mái tinh tế được thiết kế cho những khách hàng tìm kiếm một kỳ nghỉ cao cấp. Với bố cục tinh tế và bầu không khí yên tĩnh, suite này cung cấp một nơi trú ẩn riêng tư hoàn hảo cho cả thư giãn và công việc.",
            size: "30-35 sqm",
            bed: "King Bed",
            maxOccupancy: 2,
            checkIn: TIME.checkIn,
            checkOut: TIME.checkOut,
            amenities: [
                { name: "wifi", logo: LOGOS.wifi },
                { name: "breakfast", logo: LOGOS.breakfast },
                { name: "parking", logo: LOGOS.parking },
                { name: "landline phone", logo: LOGOS.phone },
            ],
            price: ROOM_PRICES.suite,
            thumbnail: IMAGE_LINKS.rooms.suite.thumbnail,
            images: [
                IMAGE_LINKS.rooms.suite.thumbnail,
                ...IMAGE_LINKS.rooms.suite.images,
            ],
        },
    },
};

export function LogoFactory(iconName) {
    return LOGOS[iconName];
}
