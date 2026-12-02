'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import { FiArrowLeft } from 'react-icons/fi';

interface BackButtonProps {
    fallbackUrl: string;
    label?: string;
    forceFallback?: boolean;
}

export default function BackButton({ fallbackUrl, label, forceFallback = false }: BackButtonProps) {
    const router = useRouter();

    if (forceFallback) {
        return (
            <Link
                href={fallbackUrl}
                className="inline-flex items-center gap-2 text-fill-color/70 hover:text-fill-color mb-8 transition-colors cursor-pointer"
            >
                <FaArrowLeft className="w-4 h-4" />
                {label ?? 'Back to List'}
            </Link>
        );
    }

    const handleBack = () => {
        if (window.history.length > 2) {
            router.back();
        } else {
            router.push(fallbackUrl);
        }
    };

    return (
        <button
            type="button"
            onClick={handleBack}
            className="back-control mb-6 w-fit"
        >
            <FiArrowLeft aria-hidden="true" />
            <span>{label ?? 'Back'}</span>
        </button>
    );
}