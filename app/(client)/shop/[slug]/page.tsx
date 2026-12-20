import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Phone } from 'lucide-react';
import { products, getProductBySlug, getRelatedProducts } from '@/lib/products';

// ── Static params for all 46 products ────────────────────────────────────────
export async function generateStaticParams() {
    return products.map(p => ({ slug: p.slug }));
}

// ── Per-product metadata ──────────────────────────────────────────────────────
export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const product = getProductBySlug(slug);
    if (!product) return { title: 'Product Not Found | Cogniskills' };

    return {
        title: product.seoTitle,
        description: product.seoDescription,
        keywords: product.keywords,
        alternates: {
            canonical: `https://cogniskillsleh.com/shop/${product.slug}`,
        },
        openGraph: {
            title: product.seoTitle,
            description: product.seoDescription,
            url: `https://cogniskillsleh.com/shop/${product.slug}`,
            images: [{ url: `https://cogniskillsleh.com${product.image}`, alt: product.name }],
            type: 'website',
        },
    };
}

function formatPrice(price: number) {
    return '₦' + price.toLocaleString('en-NG');
}

function whatsappLink(name: string, price: number) {
    const msg = encodeURIComponent(`Hello Cogniskills, I'd like to order: ${name} (${formatPrice(price)})`);
    return `https://wa.me/2348038586878?text=${msg}`;
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default async function ProductPage(
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const product = getProductBySlug(slug);
    if (!product) notFound();

    const related = getRelatedProducts(product);

    // JSON-LD Product schema
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: `https://cogniskillsleh.com${product.image}`,
        sku: product.slug,
        brand: {
            '@type': 'Brand',
            name: 'Cogniskills',
        },
        offers: {
            '@type': 'Offer',
            url: `https://cogniskillsleh.com/shop/${product.slug}`,
            priceCurrency: 'NGN',
            price: product.price,
            availability: 'https://schema.org/InStock',
            seller: {
                '@type': 'Organization',
                name: 'Cogniskills Learning Enhancement Center',
            },
        },
        audience: {
            '@type': 'PeopleAudience',
            suggestedAge: product.ageRange,
        },
    };

    return (
        <>
            {/* JSON-LD structured data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />

            <div className="min-h-screen bg-white pt-28 pb-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
                        <span>/</span>
                        <Link href="/shop" className="hover:text-brand-600 transition-colors">Shop</Link>
                        <span>/</span>
                        <span className="text-gray-900 font-medium truncate max-w-xs">{product.name}</span>
                    </nav>

                    {/* Back link */}
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 text-brand-600 font-semibold text-sm mb-8 hover:gap-3 transition-all"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to shop
                    </Link>

                    {/* Main product */}
                    <div className="grid lg:grid-cols-2 gap-12 mb-16">

                        {/* Image */}
                        <div className="aspect-square rounded-3xl overflow-hidden bg-gray-50 shadow-sm">
                            <img
                                src={product.image}
                                alt={`${product.name} — educational toy available from Cogniskills Lagos`}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Info */}
                        <div className="flex flex-col justify-between">
                            <div>
                                {/* Category + age */}
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="text-xs font-bold text-brand-600 uppercase tracking-wide bg-brand-50 px-3 py-1 rounded-full">
                                        {product.category}
                                    </span>
                                    <span className="text-xs text-gray-500 font-medium">
                                        Age {product.ageRange}
                                    </span>
                                </div>

                                {/* Name */}
                                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-4">
                                    {product.name}
                                </h1>

                                {/* Price */}
                                <p className="text-4xl font-bold text-gray-900 mb-6">
                                    {formatPrice(product.price)}
                                </p>

                                {/* Description */}
                                <p className="text-gray-600 leading-relaxed text-lg mb-8">
                                    {product.description}
                                </p>
                            </div>

                            {/* CTA buttons */}
                            <div className="space-y-3">
                                <a
                                    href={whatsappLink(product.name, product.price)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-3 w-full py-4 px-6 bg-green-500 hover:bg-green-600 text-white text-base font-bold rounded-2xl transition-colors shadow-md hover:shadow-lg"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                    Order on WhatsApp
                                </a>
                                <a
                                    href="tel:08038586878"
                                    className="flex items-center justify-center gap-3 w-full py-4 px-6 border-2 border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white text-base font-bold rounded-2xl transition-colors"
                                >
                                    <Phone className="w-5 h-5" />
                                    Call to order
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Benefits */}
                    <div className="bg-gradient-to-br from-brand-50 to-amber-50 rounded-3xl p-8 mb-16">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Developmental benefits</h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {product.benefits.map((benefit, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-gray-700">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Related products */}
                    {related.length > 0 && (
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                More in {product.category}
                            </h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {related.map(rel => (
                                    <Link
                                        key={rel.slug}
                                        href={`/shop/${rel.slug}`}
                                        className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
                                    >
                                        <div className="aspect-square bg-gray-50 overflow-hidden">
                                            <img
                                                src={rel.image}
                                                alt={rel.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="p-3">
                                            <p className="text-sm font-bold text-gray-900 leading-snug mb-1 group-hover:text-brand-600 transition-colors line-clamp-2">
                                                {rel.name}
                                            </p>
                                            <p className="text-sm font-bold text-gray-700">
                                                {formatPrice(rel.price)}
                                            </p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
