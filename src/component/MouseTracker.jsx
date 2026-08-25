import React, { useState, useEffect } from 'react';

export default function MouseTracker({ render }) {
    // مصفوفة لتخزين آخر النقاط التي زارها الماوس
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const handleMouseMove = (event) => {
            setHistory((prevHistory) => {
                const newPoint = {
                    x: event.clientX,
                    y: event.clientY,
                    id: Math.random() // معرف فريد لكل نقطة لمساعدة React في الـ render
                };

                // نحتفظ بآخر 12 نقطة فقط ليظل الخط بسيطاً ولا يسبب بطءاً
                const updatedHistory = [...prevHistory, newPoint];
                if (updatedHistory.length > 12) {
                    updatedHistory.shift(); // حذف أقدم نقطة
                }
                return updatedHistory;
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // نمرر المصفوفة الكاملة بدلاً من نقطة واحدة
    return render(history);
}
