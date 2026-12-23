import React, { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { guzhengRack, RACK_STAGE } from '../../data/guzhengRack';
import shelf from '../../image/ke-dan/ke-go.webp';
import './GuzhengShowcase.css';

const MESSENGER_URL = 'https://www.facebook.com/messages/t/494579524037541';

const pct = (value, total) => `${(value / total) * 100}%`;

// Nghiêng nhẹ theo vị trí chuột khi đang hover (cảm giác 3D "trồi" ra)
const handlePointerMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-y', `${x * 16}deg`);
    el.style.setProperty('--tilt-x', `${-y * 6}deg`);
};

const resetTilt = (e) => {
    e.currentTarget.style.setProperty('--tilt-y', '0deg');
    e.currentTarget.style.setProperty('--tilt-x', '0deg');
};

// Màn hẹp / cảm ứng: bảng chi tiết trượt từ dưới lên, cây đàn đứng yên trên kệ.
// Máy tính: cây đàn bay từ kệ vào bảng chi tiết.
const sheetQuery = window.matchMedia('(max-width: 768px), (hover: none)');
const subscribeSheet = (cb) => {
    sheetQuery.addEventListener('change', cb);
    return () => sheetQuery.removeEventListener('change', cb);
};
const useSheet = () => useSyncExternalStore(subscribeSheet, () => sheetQuery.matches);

const ProductDetail = ({ product, onClose, sheet }) => {
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [onClose]);

    return (
        <motion.div
            className="gz-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className="gz-detail"
                role="dialog"
                aria-modal="true"
                aria-label={product.name}
                onClick={(e) => e.stopPropagation()}
                initial={sheet ? { y: '100%' } : { scale: 0.96 }}
                animate={sheet ? { y: 0 } : { scale: 1 }}
                exit={sheet ? { y: '100%' } : { scale: 0.96 }}
                transition={sheet ? { duration: 0.32, ease: [0.2, 0.8, 0.2, 1] } : undefined}
            >
                <button className="gz-detail-close" onClick={onClose} aria-label="Đóng">
                    <X size={22} />
                </button>

                <div className="gz-detail-media">
                    <motion.img
                        layoutId={sheet ? undefined : `gz-img-${product.id}`}
                        src={product.image}
                        alt={product.name}
                        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                    />
                    <span className="gz-detail-floor" />
                </div>

                <motion.div
                    className="gz-detail-info"
                    initial={sheet ? false : { opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={sheet ? undefined : { opacity: 0, x: 30 }}
                    transition={{ delay: 0.15, duration: 0.35 }}
                >
                    <span className="gz-detail-category">Cổ tranh · Guzheng</span>
                    <h2>{product.name}</h2>
                    <div className="gz-detail-price">
                        {product.oldPrice && <span className="gz-old">{product.oldPrice}</span>}
                        <span className="gz-new">{product.newPrice || product.price}</span>
                    </div>
                    <dl className="gz-detail-specs">
                        {[['Thương hiệu', product.brand], ['Chất liệu', product.wood], ['Kích thước', product.size]]
                            .filter(([, value]) => value)
                            .map(([label, value]) => (
                                <div key={label}>
                                    <dt>{label}</dt>
                                    <dd>{value}</dd>
                                </div>
                            ))}
                    </dl>
                    <p className="gz-detail-desc">{product.description}</p>
                    <p className="gz-detail-coupon">
                        Khi liên hệ, hãy nói có mã giảm giá <strong>SunSun</strong> để được giảm ngay <b>100k</b>
                    </p>
                    <button
                        className="gz-detail-buy"
                        onClick={() => window.open(MESSENGER_URL, '_blank', 'noopener,noreferrer')}
                    >
                        Liên Hệ Mua
                    </button>
                    <p className="gz-detail-note">Có sẵn tại lớp – ghé thử đàn trực tiếp nhé!</p>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

const GuzhengShowcase = ({ items = guzhengRack, stage = RACK_STAGE }) => {
    const [selected, setSelected] = useState(null);
    const sheet = useSheet();
    const close = useCallback(() => setSelected(null), []);

    return (
        <section className="gz-showcase" aria-label="Kệ đàn Guzheng">
            <div className="gz-showcase-head">
                <span className="gz-eyebrow">Bộ sưu tập tại lớp</span>
                <h2>Kệ Đàn Guzheng</h2>
                <p>Chạm vào từng cây đàn để xem chi tiết</p>
            </div>

            <div className="gz-rack-scroll">
                <div
                    className="gz-rack"
                    style={{ aspectRatio: `${stage.w} / ${stage.h}` }}
                >
                    {items.map((item, i) => (
                        <button
                            key={item.id}
                            className={`gz-item is-${item.row}`}
                            style={{
                                '--i': i,
                                left: pct(item.box.x - stage.x, stage.w),
                                top: pct(item.box.y - stage.y, stage.h),
                                width: pct(item.box.w, stage.w),
                                height: pct(item.box.h, stage.h),
                            }}
                            onPointerMove={handlePointerMove}
                            onPointerLeave={resetTilt}
                            onClick={() => setSelected(item)}
                            aria-label={`Xem chi tiết ${item.name}`}
                        >
                            <span className="gz-item-foot" />
                            <span className="gz-item-3d">
                                {(sheet || selected?.id !== item.id) && (
                                    <motion.img
                                        layoutId={sheet ? undefined : `gz-img-${item.id}`}
                                        src={item.image}
                                        alt={item.name}
                                        draggable={false}
                                        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                                    />
                                )}
                                <span className="gz-item-label">
                                    <strong>{item.name}</strong>
                                    <span>{item.newPrice || item.price}</span>
                                </span>
                            </span>
                        </button>
                    ))}
                </div>
                <div className="gz-shelf" aria-hidden="true">
                    <img src={shelf} alt="" />
                </div>
            </div>

            <AnimatePresence>
                {selected && <ProductDetail key={selected.id} product={selected} onClose={close} sheet={sheet} />}
            </AnimatePresence>
        </section>
    );
};

export default GuzhengShowcase;
