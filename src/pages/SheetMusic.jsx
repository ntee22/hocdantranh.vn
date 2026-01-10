import React, { useState } from 'react';
import { sheets } from '../data/sheets';
import { FileText, Eye, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO/SEO';
import './SheetMusic.css';

const SheetMusic = () => {
    const [selectedSheet, setSelectedSheet] = useState(null);

    const openModal = (sheet) => {
        setSelectedSheet(sheet);
    };

    const closeModal = () => {
        setSelectedSheet(null);
    };

    const getImageUrl = (imageName) => {
        // If imageName is undefined or null, return placeholder
        if (!imageName) {
            return 'https://via.placeholder.com/800x1000/ffffff/666666?text=No+Image';
        }
        
        // If imageName is a string
        if (typeof imageName === 'string') {
            // If it's already a full URL, return it directly
            if (imageName.startsWith('http://') || imageName.startsWith('https://')) {
                return imageName;
            }
            // If it starts with / (local Vite path like /assets/ or /src/), return it
            if (imageName.startsWith('/')) {
                return imageName;
            }
            // Otherwise, construct the URL (for old Wix relative paths)
            return `https://ntee22.wixsite.com/hocdantranh/${imageName}`;
        }
        
        // If imageName is an imported module (object), return it directly
        return imageName;
    };

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Sheet nhạc Guzheng - Đan Thanh Đàn Tranh",
        "description": "Sheet nhạc Guzheng được Đan Thanh Đàn Tranh biên soạn và chia sẻ miễn phí",
        "url": "https://hocdantranh.vn/sheet-music"
    };

    return (
        <>
            <SEO
                title="Sheet Nhạc Guzheng Miễn Phí | Học Đàn Tranh HCM"
                description="Tải sheet nhạc guzheng miễn phí. Sheet nhạc Guzheng được Đan Thanh Đàn Tranh biên soạn và chia sẻ miễn phí cho mọi người. Nhiều bài hát từ cơ bản đến trung cấp."
                keywords="sheet nhac guzheng, sheet nhạc guzheng, sheet nhạc cổ tranh, sheet nhạc đàn tranh, tải sheet nhạc guzheng, sheet nhạc miễn phí"
                url="https://hocdantranh.vn/sheet-music"
                structuredData={structuredData}
            />
        <div className="sheet-music-page">
            <div className="page-header">
                <h1>Sheet nhạc Guzheng</h1>
                <p>Sheet nhạc Guzheng được Đan Thanh Đàn Tranh biên soạn và chia sẽ miễn phí cho mọi người</p>
            </div>

            <div className="sheets-container">
                <div className="sheets-list">
                    {sheets.map((sheet) => (
                        <div key={sheet.id} className="sheet-item">
                            <div className="sheet-icon">
                                <FileText size={32} />
                            </div>
                            <div className="sheet-info">
                                <h3>{sheet.title}</h3>
                                <p>Sáng tác: {sheet.composer} • Trình độ: {sheet.level}</p>
                                {sheet.description && (
                                    <p className="sheet-description">{sheet.description}</p>
                                )}
                            </div>
                            <div className="sheet-action">
                                <button 
                                    onClick={() => openModal(sheet)} 
                                    className="view-btn"
                                >
                                    <Eye size={20} /> Xem sheet nhạc
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedSheet && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-back" onClick={closeModal}>
                            <ArrowLeft size={20} />
                            <span>Back</span>
                        </button>
                        <div className="modal-header">
                            <h2>{selectedSheet.title}</h2>
                            <p>Sáng tác: {selectedSheet.composer}</p>
                        </div>
                        <div className="modal-image-container">
                            {(() => {
                                // Collect all images (image, image2, image3, etc.)
                                const images = [];
                                if (selectedSheet.image) images.push(selectedSheet.image);
                                if (selectedSheet.image2) images.push(selectedSheet.image2);
                                if (selectedSheet.image3) images.push(selectedSheet.image3);
                                if (selectedSheet.image4) images.push(selectedSheet.image4);
                                
                                return (
                                    <div className="modal-images-scroll">
                                        {images.map((img, index) => {
                                            const imageUrl = getImageUrl(img);
                                            return (
                                                <img 
                                                    key={`${selectedSheet.id}-${index}`}
                                                    src={imageUrl} 
                                                    alt={`${selectedSheet.title} - Page ${index + 1}`}
                                className="modal-image"
                                onError={(e) => {
                                    // Fallback to placeholder if image fails to load
                                                        e.target.src = `https://via.placeholder.com/800x1000/ffffff/666666?text=${encodeURIComponent(selectedSheet.title + ' - Page ' + (index + 1))}`;
                                }}
                            />
                                            );
                                        })}
                                    </div>
                                );
                            })()}
                        </div>
                    </div>
                </div>
            )}
        </div>
        </>
    );
};

export default SheetMusic;
