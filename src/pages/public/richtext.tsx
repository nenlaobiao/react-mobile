// src/pages/public/richtext.tsx
import CHtml from '@/components/c-html'
import { Navbar } from 'tdesign-mobile-react';
import { useEffect, useState } from 'react'
import { useRouter } from '@/hooks/useRouter';
import API from '@/api'
export default function Richtext() {
    const {query,back} = useRouter();

    const [richtext, setRichtext] = useState({
        title:'',
        content:''
    });

    useEffect(() => {
        const fetchRichtext = async () => {
            if (!query.id) return;
            const { error, data } = await API.app.getRichtext(query.id);
            if (error === 0) {
                setRichtext((prev)=>({
                    ...prev,
                    title:data.title,
                    content:data.content,
                }))
            }
        };

        fetchRichtext();
    }, []);

    return (
        <div>
            {richtext.title && <Navbar leftArrow title={richtext.title} onLeftClick={()=>back()}/>}
            <CHtml html={richtext.content} />
        </div>
    );
}
