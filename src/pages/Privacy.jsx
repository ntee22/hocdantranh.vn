import React from 'react';
import SEO from '../components/SEO/SEO';
import './Privacy.css';

const Privacy = () => {
    return (
        <>
            <SEO
                title="Chính sách Bảo mật | Học Đàn Tranh - Guzheng - Đan Thanh"
                description="Chính sách bảo mật của ứng dụng Học Đàn Tranh - Guzheng - Đan Thanh. Không cần tài khoản, không quảng cáo, không gửi dữ liệu đến bất kỳ dịch vụ AI nào."
                keywords="chinh sach bao mat, privacy policy, hoc dan tranh, guzheng, dan thanh"
                url="https://hocdantranh.vn/privacy"
            />
            <div className="privacy-page">
                <article className="privacy-container">
                    <header className="privacy-header">
                        <h1>Chính sách Bảo mật</h1>
                        <p className="privacy-subtitle">
                            Ứng dụng Học Đàn Tranh — Guzheng — Đan Thanh
                        </p>
                        <p className="privacy-meta">
                            <strong>Ngày hiệu lực:</strong> 11/12/2026<br />
                            <strong>Liên hệ:</strong>{' '}
                            <a href="mailto:danthanhdantranh@gmail.com">
                                danthanhdantranh@gmail.com
                            </a>
                        </p>
                    </header>

                    <section>
                        <h2>1. Về chúng tôi</h2>
                        <p>
                            Ứng dụng "Học Đàn Tranh - Guzheng - Đan Thanh" được phát triển bởi
                            Đan Thanh Đàn Tranh. Chúng tôi cam kết bảo vệ quyền riêng tư của người dùng.
                        </p>
                    </section>

                    <section>
                        <h2>2. Dữ liệu chúng tôi KHÔNG thu thập</h2>
                        <ul>
                            <li>
                                Không yêu cầu đăng ký tài khoản, không thu thập email, số điện thoại,
                                họ tên.
                            </li>
                            <li>
                                <strong>
                                    Không gửi dữ liệu của bạn đến bất kỳ dịch vụ AI nào.
                                </strong>
                            </li>
                            <li>
                                Không thu thập vị trí, danh bạ, sức khỏe, ảnh, hay bất kỳ dữ liệu
                                cá nhân nhạy cảm nào.
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2>3. Dữ liệu micrô (Tính năng Lên dây)</h2>
                        <p>
                            Khi bạn dùng tính năng lên dây đàn (Tuner), ứng dụng cần truy cập
                            micrô để phát hiện cao độ âm thanh trong thời gian thực.
                        </p>
                        <p>
                            <strong>Quan trọng:</strong> Âm thanh được xử lý{' '}
                            <strong>hoàn toàn trên thiết bị của bạn</strong> bằng thuật toán YIN
                            autocorrelation.{' '}
                            <strong>
                                Không có âm thanh nào được ghi lại, lưu trữ, hoặc gửi đến bất kỳ
                                máy chủ nào
                            </strong>
                            , kể cả máy chủ của chúng tôi.
                        </p>
                    </section>

                    <section>
                        <h2>4. Dữ liệu thu thập bởi dịch vụ bên thứ ba</h2>
                        <p>Ứng dụng có tích hợp các dịch vụ sau:</p>

                        <h3>Firebase / Google Cloud Firestore</h3>
                        <p>
                            Lưu trữ catalog video và sheet nhạc. Firebase tự động ghi nhận một{' '}
                            <strong>Install ID ẩn danh</strong> (không liên kết với danh tính của
                            bạn) để chống lạm dụng.
                            <br />
                            Chính sách của Google:{' '}
                            <a
                                href="https://policies.google.com/privacy"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                https://policies.google.com/privacy
                            </a>
                        </p>

                        <h3>YouTube (video bài học miễn phí)</h3>
                        <p>
                            Các video miễn phí được nhúng từ YouTube thông qua trình phát chính thức.
                            YouTube có thể đặt cookie và thu thập dữ liệu xem video theo chính sách
                            riêng.
                            <br />
                            Chính sách của YouTube:{' '}
                            <a
                                href="https://policies.google.com/privacy"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                https://policies.google.com/privacy
                            </a>
                        </p>

                        <h3>TikTok (chỉ lấy thumbnail metadata)</h3>
                        <p>
                            Khi hiển thị thumbnail từ TikTok, ứng dụng gọi API oEmbed công khai của
                            TikTok. TikTok có thể ghi nhận request này theo chính sách riêng.
                            <br />
                            Chính sách của TikTok:{' '}
                            <a
                                href="https://www.tiktok.com/legal/privacy-policy"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                https://www.tiktok.com/legal/privacy-policy
                            </a>
                        </p>

                        <h3>Cloudflare Stream (video bài học trả phí)</h3>
                        <p>
                            Phục vụ video và beat cho người đã mua nội dung trả phí. Cloudflare ghi nhận IP
                            và User-Agent phục vụ phân phối nội dung.
                            <br />
                            Chính sách của Cloudflare:{' '}
                            <a
                                href="https://www.cloudflare.com/privacypolicy/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                https://www.cloudflare.com/privacypolicy/
                            </a>
                        </p>

                        <h3>Apple App Store và Google Play (mua trong ứng dụng)</h3>
                        <p>
                            Mọi giao dịch mua trong ứng dụng do Apple (trên iOS) hoặc Google Play (trên
                                Android) xử lý. Chúng tôi không truy cập thông tin thẻ hay tài khoản thanh
                                toán của bạn.
                            <br />
                            Chính sách của Apple:{' '}
                            <a
                                href="https://www.apple.com/legal/privacy/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                https://www.apple.com/legal/privacy/
                            </a>
                            <br />
                            Chính sách của Google:{' '}
                            <a
                                href="https://policies.google.com/privacy"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                https://policies.google.com/privacy
                            </a>
                        </p>
                    </section>

                    <section>
                        <h2>5. Dữ liệu khi mua nội dung trả phí</h2>
                        <p>
                            Khi bạn mở video hoặc beat đã mua (trên iOS và Android), ứng dụng gửi
                            đến máy chủ của chúng tôi (Google Firebase):
                        </p>
                        <ul>
                            <li>
                                <strong>Mã thiết bị</strong> (identifierForVendor trên iOS, Android ID
                                trên Android), để giới hạn mỗi lần mua dùng tối đa 3 thiết bị.
                            </li>
                            <li>
                                <strong>Thông tin giao dịch mua</strong> do Apple hoặc Google cấp, để
                                xác minh bạn đã mua nội dung đó.
                            </li>
                        </ul>
                        <p>
                            Máy chủ lưu mã giao dịch, danh sách mã thiết bị, nền tảng (iOS hoặc
                            Android) và thời điểm cập nhật. Video trả phí có hiển thị một mã ngắn
                            tạo từ mã giao dịch để chống sao chép. Chúng tôi không nhận họ tên, email
                            hay thông tin thẻ của bạn qua ứng dụng, không dùng dữ liệu này để quảng
                            cáo hay theo dõi, và không bán dữ liệu. Dữ liệu được mã hóa khi truyền.
                        </p>
                        <p>Nếu bạn không mở nội dung trả phí, ứng dụng không gửi các dữ liệu này.</p>
                    </section>

                    <section>
                        <h2>6. Dữ liệu lưu trên thiết bị</h2>
                        <p>
                            Ứng dụng lưu các thông tin sau{' '}
                            <strong>chỉ trên thiết bị của bạn</strong> (không gửi đi đâu, trừ dữ liệu mua hàng nêu ở mục 5):
                        </p>
                        <ul>
                            <li>Ngôn ngữ giao diện (Tiếng Việt/English)</li>
                            <li>Danh sách bài học đã mở</li>
                            <li>Cache thông tin sheet nhạc</li>
                            <li>Trạng thái đã mua nội dung trả phí</li>
                        </ul>
                        <p>Khi bạn gỡ ứng dụng, toàn bộ dữ liệu này sẽ bị xóa.</p>
                    </section>

                    <section>
                        <h2>7. Quyền của bạn</h2>
                        <p>
                            Việc gỡ ứng dụng sẽ xóa mọi thông tin lưu trên thiết bị. Nếu bạn đã mua nội
                            dung trả phí và muốn xóa dữ liệu trên máy chủ, hãy gửi email đến{' '}
                            <a href="mailto:danthanhdantranh@gmail.com">danthanhdantranh@gmail.com</a>{' '}
                            kèm mã đơn hàng trong biên nhận của Apple hoặc Google. Sau khi xóa, danh
                            sách thiết bị của lần mua đó được tính lại từ đầu.
                        </p>
                    </section>

                    <section>
                        <h2>8. Trẻ em</h2>
                        <p>
                            Ứng dụng phù hợp cho người dùng mọi lứa tuổi. Vì ứng dụng không yêu cầu tài khoản,
                            không quảng cáo và không có nội dung do người dùng tạo, ứng dụng không gây rủi
                            ro đặc biệt cho trẻ em. Tuy nhiên do có tích hợp video YouTube (có thể
                            truy cập nội dung internet không hạn chế), chúng tôi đánh giá độ tuổi
                            17+ theo yêu cầu của App Store.
                        </p>
                    </section>

                    <section>
                        <h2>9. Thay đổi chính sách</h2>
                        <p>
                            Mọi thay đổi sẽ được công bố tại trang này với ngày hiệu lực mới.
                        </p>
                    </section>

                    <section>
                        <h2>10. Liên hệ</h2>
                        <p>
                            Mọi thắc mắc vui lòng gửi về:{' '}
                            <a href="mailto:danthanhdantranh@gmail.com">
                                danthanhdantranh@gmail.com
                            </a>
                        </p>
                    </section>
                </article>
            </div>
        </>
    );
};

export default Privacy;
