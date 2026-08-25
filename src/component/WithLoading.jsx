import React from 'react';

// هذا هو المكون عالي المستوى (HOC)
export default function WithLoading(WrappedComponent) {

    return function WithLoadingComponent({ isLoading, ...props }) {

        // إ for loading state, show a loading message or spinner
        if (isLoading) {
            return (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '20px', color: 'orange' }}>
                    <h3>جاري تحميل البيانات... </h3>
                </div>
            );
        }

        // إذا انتهى التحميل، يعرض المكون الأصلي الممرر له تلقائياً
        return <WrappedComponent {...props} />;
    };
}
