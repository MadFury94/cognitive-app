import type { Metadata } from "next";
import PageHeader from '@/components/PageHeader';
import ShopGrid from '@/components/shop/ShopGrid';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
    title: "Learning & Educational Toys Shop Lagos | Cogniskills",
    description: "Shop educational toys, games, books and learning materials for children in Lagos. Specially selected by Cogniskills to support cognitive development, communication and learning.",
    alternates: { canonical: "https://cogniskillsleh.com/shop" },
};

export default function ShopPage() {
    return (
        <div className="min-h-screen">
            <PageHeader
                label="SHOP"
                title="Educational toys & learning materials"
                description="Carefully selected toys, games and materials that support your child's cognitive development, communication and learning — available to order directly from Cogniskills."
                imageSrc="https://res.cloudinary.com/dqwfjxn8g/image/upload/q_auto/f_auto/v1776381460/front-view-smiley-girl-making-puzzle_blmt0y.jpg"
            />
            <ShopGrid />
            <CTASection />
        </div>
    );
}
