// src/pages/public/richtext.tsx
import CRichText from '@/components/CRichText'
import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from 'react'
import API from '@/api'
export default function richtext() {
    const [searchParams] = useSearchParams();

    const id = searchParams.get("id");
    const [html, setHtml] = useState('');

    useEffect(() => {
        const fetchRichtext = async () => {
            if (!id) return;
            const { error, data } = await API.app.getRichtext(id);
            if (error === 0) {
                setHtml(data.content);
            }
        };

        fetchRichtext();
    }, []);

    return (
        <CRichText html={html} />
    );
}
