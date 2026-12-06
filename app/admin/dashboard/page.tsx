'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, MessageSquare, LogOut, Edit, Plus, Trash2, Users, FileText, Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const WORKER_URL = 'https://cogniskills-app.onochieazukaeme.workers.dev';

interface Program {
    id: number; slug: string; title: string; description: string;
    duration: string; sessions_per_week: string; improvement_stat: string; improvement_label: string;
}
interface Testimonial {
    id: number; name: string; role: string; content: string; rating: number; display_order: number;
}
interface TeamMember {
    id: number; name: string; role: string; initials: string; image_url: string | null; display_order: number;
}
interface BlogPost {
    id: number; slug: string; title: string; excerpt: string; content: string;
    author: string; category: string; cover_image: string | null;
    is_published: number; published_at: string | null; created_at: string;
}

const BLOG_CATEGORIES = [
    'Learning & Development', 'ABA Therapy', 'Autism', 'ADHD',
    'Dyslexia', 'Dyspraxia', 'Speech', 'General',
];

function formatDate(d: string | null) {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function AdminDashboard() {
    const [programs, setPrograms] = useState<Program[]>([]);
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'programs' | 'testimonials' | 'team' | 'blog'>('blog');

    // Dialog states
    const [isTestimonialDialogOpen, setIsTestimonialDialogOpen] = useState(false);
    const [isProgramDialogOpen, setIsProgramDialogOpen] = useState(false);
    const [isTeamDialogOpen, setIsTeamDialogOpen] = useState(false);
    const [isBlogDialogOpen, setIsBlogDialogOpen] = useState(false);

    // Editing states
    const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
    const [editingProgram, setEditingProgram] = useState<Program | null>(null);
    const [editingTeamMember, setEditingTeamMember] = useState<TeamMember | null>(null);
    const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
    const [savingBlog, setSavingBlog] = useState(false);

    const router = useRouter();

    const getToken = (): string => {
        if (typeof window === 'undefined') return '';
        return sessionStorage.getItem('worker_token') ?? '';
    };

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        try {
            const [progRes, testRes, teamRes, blogRes] = await Promise.all([
                fetch(`${WORKER_URL}/api/programs`),
                fetch(`${WORKER_URL}/api/testimonials`),
                fetch(`${WORKER_URL}/api/team`),
                fetch(`${WORKER_URL}/api/blog/all`, { headers: { Authorization: `Bearer ${getToken()}` } }),
            ]);
            setPrograms(await progRes.json());
            setTestimonials(await testRes.json());
            setTeamMembers(await teamRes.json());
            const blogData = await blogRes.json();
            setBlogPosts(Array.isArray(blogData) ? blogData : []);
        } catch (e) {
            console.error('Load error:', e);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await fetch('/api/admin/login', { method: 'DELETE', credentials: 'same-origin' });
        router.push('/admin/login');
    };

    // ── Blog ──────────────────────────────────────────────────────────────────

    const handleSaveBlog = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSavingBlog(true);
        const fd = new FormData(e.currentTarget);
        const isPublished = fd.get('is_published') === '1';
        const data = {
            title: fd.get('title') as string,
            excerpt: fd.get('excerpt') as string,
            content: fd.get('content') as string,
            author: fd.get('author') as string || 'Cogniskills Team',
            category: fd.get('category') as string,
            cover_image: (fd.get('cover_image') as string) || null,
            is_published: isPublished,
            slug: (fd.get('slug') as string) || undefined,
        };
        try {
            const url = editingPost
                ? `${WORKER_URL}/api/blog/${editingPost.id}`
                : `${WORKER_URL}/api/blog`;
            const res = await fetch(url, {
                method: editingPost ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
                body: JSON.stringify(data),
            });
            if (res.ok) {
                setIsBlogDialogOpen(false);
                setEditingPost(null);
                loadData();
            } else {
                alert('Save failed — check your admin token in sessionStorage.');
            }
        } catch (err) {
            alert('Network error saving post.');
        } finally {
            setSavingBlog(false);
        }
    };

    const handleTogglePublish = async (post: BlogPost) => {
        const data = {
            title: post.title, excerpt: post.excerpt, content: post.content,
            author: post.author, category: post.category,
            cover_image: post.cover_image,
            is_published: post.is_published ? 0 : 1,
            published_at: post.published_at,
        };
        await fetch(`${WORKER_URL}/api/blog/${post.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
            body: JSON.stringify(data),
        });
        loadData();
    };

    const handleDeletePost = async (id: number) => {
        if (!confirm('Delete this post?')) return;
        await fetch(`${WORKER_URL}/api/blog/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${getToken()}` },
        });
        loadData();
    };

    // ── Programs ──────────────────────────────────────────────────────────────

    const handleSaveProgram = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editingProgram) return;
        const fd = new FormData(e.currentTarget);
        const data = {
            title: fd.get('title'), description: fd.get('description'),
            duration: fd.get('duration'), sessions_per_week: fd.get('sessions_per_week'),
            improvement_stat: fd.get('improvement_stat'), improvement_label: fd.get('improvement_label'),
        };
        const res = await fetch(`${WORKER_URL}/api/programs/${editingProgram.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
            body: JSON.stringify(data),
        });
        if (res.ok) { setIsProgramDialogOpen(false); setEditingProgram(null); loadData(); }
    };

    // ── Testimonials ──────────────────────────────────────────────────────────

    const handleSaveTestimonial = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const data = {
            name: fd.get('name'), role: fd.get('role'), content: fd.get('content'),
            rating: parseInt(fd.get('rating') as string),
            display_order: parseInt(fd.get('display_order') as string),
            image_url: fd.get('image_url') || null,
        };
        const url = editingTestimonial
            ? `${WORKER_URL}/api/testimonials/${editingTestimonial.id}`
            : `${WORKER_URL}/api/testimonials`;
        const res = await fetch(url, {
            method: editingTestimonial ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
            body: JSON.stringify(data),
        });
        if (res.ok) { setIsTestimonialDialogOpen(false); setEditingTestimonial(null); loadData(); }
    };

    const handleDeleteTestimonial = async (id: number) => {
        if (!confirm('Delete this testimonial?')) return;
        await fetch(`${WORKER_URL}/api/testimonials/${id}`, {
            method: 'DELETE', headers: { Authorization: `Bearer ${getToken()}` },
        });
        loadData();
    };

    // ── Team ──────────────────────────────────────────────────────────────────

    const handleSaveTeamMember = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const data = {
            name: fd.get('name'), role: fd.get('role'), initials: fd.get('initials'),
            image_url: fd.get('image_url') || null,
            display_order: parseInt(fd.get('display_order') as string),
        };
        const url = editingTeamMember
            ? `${WORKER_URL}/api/team/${editingTeamMember.id}`
            : `${WORKER_URL}/api/team`;
        const res = await fetch(url, {
            method: editingTeamMember ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
            body: JSON.stringify(data),
        });
        if (res.ok) { setIsTeamDialogOpen(false); setEditingTeamMember(null); loadData(); }
    };

    const handleDeleteTeamMember = async (id: number) => {
        if (!confirm('Delete this team member?')) return;
        await fetch(`${WORKER_URL}/api/team/${id}`, {
            method: 'DELETE', headers: { Authorization: `Bearer ${getToken()}` },
        });
        loadData();
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-brand-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-4">
                            <Image src="/logo.png" alt="Cogniskills" width={48} height={48} className="w-12 h-12" />
                            <Badge variant="secondary" className="hidden sm:inline-flex">Management Portal</Badge>
                        </div>
                        <div className="flex items-center gap-3">
                            <Button variant="outline" size="sm" asChild>
                                <a href="/" target="_blank" rel="noopener noreferrer">View Live Site</a>
                            </Button>
                            <Button variant="ghost" size="sm" onClick={handleLogout}>
                                <LogOut className="w-4 h-4 mr-2" /> Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {/* Stats */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {[
                        { label: 'Programs', value: programs.length, icon: BookOpen },
                        { label: 'Testimonials', value: testimonials.length, icon: MessageSquare },
                        { label: 'Team Members', value: teamMembers.length, icon: Users },
                        { label: 'Blog Posts', value: blogPosts.length, icon: FileText },
                    ].map(({ label, value, icon: Icon }) => (
                        <Card key={label}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{label}</CardTitle>
                                <Icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent><div className="text-2xl font-bold">{value}</div></CardContent>
                        </Card>
                    ))}
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {([
                        { key: 'blog', label: 'Blog', icon: FileText },
                        { key: 'programs', label: 'Programs', icon: BookOpen },
                        { key: 'testimonials', label: 'Testimonials', icon: MessageSquare },
                        { key: 'team', label: 'Team', icon: Users },
                    ] as const).map(({ key, label, icon: Icon }) => (
                        <Button
                            key={key}
                            variant={activeTab === key ? 'default' : 'outline'}
                            onClick={() => setActiveTab(key)}
                        >
                            <Icon className="w-4 h-4 mr-2" /> {label}
                        </Button>
                    ))}
                </div>

                {/* ── Blog Tab ── */}
                {activeTab === 'blog' && (
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <div>
                                    <CardTitle>Blog Posts</CardTitle>
                                    <CardDescription>Write, edit and publish articles</CardDescription>
                                </div>
                                <Button onClick={() => { setEditingPost(null); setIsBlogDialogOpen(true); }}>
                                    <Plus className="w-4 h-4 mr-2" /> New Post
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {blogPosts.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">No posts yet. Click "New Post" to write your first article.</p>
                            ) : (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Title</TableHead>
                                            <TableHead>Category</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Published</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {blogPosts.map(post => (
                                            <TableRow key={post.id}>
                                                <TableCell className="font-medium max-w-xs truncate">{post.title}</TableCell>
                                                <TableCell>
                                                    <Badge variant="secondary">{post.category}</Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge className={post.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}>
                                                        {post.is_published ? 'Published' : 'Draft'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-sm text-gray-500">{formatDate(post.published_at)}</TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-1">
                                                        <Button variant="ghost" size="sm" title={post.is_published ? 'Unpublish' : 'Publish'} onClick={() => handleTogglePublish(post)}>
                                                            {post.is_published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                        </Button>
                                                        <Button variant="ghost" size="sm" onClick={() => { setEditingPost(post); setIsBlogDialogOpen(true); }}>
                                                            <Edit className="w-4 h-4" />
                                                        </Button>
                                                        <Button variant="ghost" size="sm" onClick={() => handleDeletePost(post.id)}>
                                                            <Trash2 className="w-4 h-4 text-red-600" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                        </CardContent>
                    </Card>
                )}

                {/* ── Blog Dialog ── */}
                <Dialog open={isBlogDialogOpen} onOpenChange={setIsBlogDialogOpen}>
                    <DialogContent className="sm:max-w-[780px] max-h-[90vh] overflow-y-auto">
                        <form onSubmit={handleSaveBlog}>
                            <DialogHeader>
                                <DialogTitle>{editingPost ? 'Edit Post' : 'New Blog Post'}</DialogTitle>
                                <DialogDescription>Fill in the article details. Use HTML in the content field for formatting.</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="b_title">Title *</Label>
                                    <Input id="b_title" name="title" defaultValue={editingPost?.title} required placeholder="e.g. Signs of Dyslexia in Nigerian Children" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="b_slug">Slug (auto-generated if blank)</Label>
                                    <Input id="b_slug" name="slug" defaultValue={editingPost?.slug} placeholder="e.g. signs-of-dyslexia-nigerian-children" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="b_category">Category *</Label>
                                        <select id="b_category" name="category" defaultValue={editingPost?.category || 'General'}
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                            {BLOG_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="b_author">Author</Label>
                                        <Input id="b_author" name="author" defaultValue={editingPost?.author || 'Cogniskills Team'} />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="b_excerpt">Excerpt * (shown on blog listing)</Label>
                                    <Textarea id="b_excerpt" name="excerpt" defaultValue={editingPost?.excerpt} rows={2} required placeholder="A short 1–2 sentence summary of the article." />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="b_cover">Cover Image URL (optional)</Label>
                                    <Input id="b_cover" name="cover_image" defaultValue={editingPost?.cover_image || ''} placeholder="https://res.cloudinary.com/..." />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="b_content">Content * (HTML)</Label>
                                    <Textarea id="b_content" name="content" defaultValue={editingPost?.content} rows={18} required
                                        placeholder="<p>Your article content in HTML...</p>" className="font-mono text-sm" />
                                </div>
                                <div className="flex items-center gap-3">
                                    <Label htmlFor="b_published">Publish immediately</Label>
                                    <input type="checkbox" id="b_published" name="is_published" value="1"
                                        defaultChecked={!!editingPost?.is_published} className="w-4 h-4 accent-brand-600" />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setIsBlogDialogOpen(false)}>Cancel</Button>
                                <Button type="submit" disabled={savingBlog}>{savingBlog ? 'Saving…' : 'Save Post'}</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* ── Programs Tab ── */}
                {activeTab === 'programs' && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Manage Programs</CardTitle>
                            <CardDescription>Edit program details and information</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Title</TableHead><TableHead>Duration</TableHead>
                                        <TableHead>Sessions</TableHead><TableHead>Improvement</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {programs.map(p => (
                                        <TableRow key={p.id}>
                                            <TableCell className="font-medium">{p.title}</TableCell>
                                            <TableCell>{p.duration}</TableCell>
                                            <TableCell>{p.sessions_per_week}</TableCell>
                                            <TableCell><Badge variant="secondary">{p.improvement_stat}</Badge></TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="sm" onClick={() => { setEditingProgram(p); setIsProgramDialogOpen(true); }}>
                                                    <Edit className="w-4 h-4 mr-2" /> Edit
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}

                <Dialog open={isProgramDialogOpen} onOpenChange={setIsProgramDialogOpen}>
                    <DialogContent className="sm:max-w-[600px]">
                        <form onSubmit={handleSaveProgram}>
                            <DialogHeader><DialogTitle>Edit Program</DialogTitle></DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid gap-2"><Label>Title</Label><Input name="title" defaultValue={editingProgram?.title} required /></div>
                                <div className="grid gap-2"><Label>Description</Label><Textarea name="description" defaultValue={editingProgram?.description} rows={3} required /></div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2"><Label>Duration</Label><Input name="duration" defaultValue={editingProgram?.duration} required /></div>
                                    <div className="grid gap-2"><Label>Sessions/Week</Label><Input name="sessions_per_week" defaultValue={editingProgram?.sessions_per_week} required /></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2"><Label>Improvement Stat</Label><Input name="improvement_stat" defaultValue={editingProgram?.improvement_stat} required /></div>
                                    <div className="grid gap-2"><Label>Improvement Label</Label><Input name="improvement_label" defaultValue={editingProgram?.improvement_label} required /></div>
                                </div>
                            </div>
                            <DialogFooter><Button type="submit">Save Changes</Button></DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* ── Testimonials Tab ── */}
                {activeTab === 'testimonials' && (
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <div><CardTitle>Manage Testimonials</CardTitle><CardDescription>Add, edit, or remove testimonials</CardDescription></div>
                                <Button onClick={() => { setEditingTestimonial(null); setIsTestimonialDialogOpen(true); }}>
                                    <Plus className="w-4 h-4 mr-2" /> Add Testimonial
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead><TableHead>Role</TableHead>
                                        <TableHead>Content</TableHead><TableHead>Rating</TableHead>
                                        <TableHead>Order</TableHead><TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {testimonials.map(t => (
                                        <TableRow key={t.id}>
                                            <TableCell className="font-medium">{t.name}</TableCell>
                                            <TableCell>{t.role}</TableCell>
                                            <TableCell className="max-w-xs truncate">{t.content}</TableCell>
                                            <TableCell><Badge>{t.rating} ⭐</Badge></TableCell>
                                            <TableCell>{t.display_order}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-1">
                                                    <Button variant="ghost" size="sm" onClick={() => { setEditingTestimonial(t); setIsTestimonialDialogOpen(true); }}><Edit className="w-4 h-4" /></Button>
                                                    <Button variant="ghost" size="sm" onClick={() => handleDeleteTestimonial(t.id)}><Trash2 className="w-4 h-4 text-red-600" /></Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}

                <Dialog open={isTestimonialDialogOpen} onOpenChange={setIsTestimonialDialogOpen}>
                    <DialogContent className="sm:max-w-[525px]">
                        <form onSubmit={handleSaveTestimonial}>
                            <DialogHeader><DialogTitle>{editingTestimonial ? 'Edit' : 'Add'} Testimonial</DialogTitle></DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid gap-2"><Label>Name</Label><Input name="name" defaultValue={editingTestimonial?.name} required /></div>
                                <div className="grid gap-2"><Label>Role</Label><Input name="role" defaultValue={editingTestimonial?.role} placeholder="e.g. Mother of 8-year-old" required /></div>
                                <div className="grid gap-2"><Label>Testimonial</Label><Textarea name="content" defaultValue={editingTestimonial?.content} rows={4} required /></div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2"><Label>Rating</Label><Input name="rating" type="number" min="1" max="5" defaultValue={editingTestimonial?.rating || 5} required /></div>
                                    <div className="grid gap-2"><Label>Display Order</Label><Input name="display_order" type="number" defaultValue={editingTestimonial?.display_order || 0} required /></div>
                                </div>
                                <div className="grid gap-2"><Label>Image URL (optional)</Label><Input name="image_url" type="url" placeholder="https://..." /></div>
                            </div>
                            <DialogFooter><Button type="submit">Save Testimonial</Button></DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* ── Team Tab ── */}
                {activeTab === 'team' && (
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <div><CardTitle>Manage Team Members</CardTitle><CardDescription>Add, edit, or remove team members</CardDescription></div>
                                <Button onClick={() => { setEditingTeamMember(null); setIsTeamDialogOpen(true); }}>
                                    <Plus className="w-4 h-4 mr-2" /> Add Team Member
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead><TableHead>Role</TableHead>
                                        <TableHead>Initials</TableHead><TableHead>Order</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {teamMembers.map(m => (
                                        <TableRow key={m.id}>
                                            <TableCell className="font-medium">{m.name}</TableCell>
                                            <TableCell>{m.role}</TableCell>
                                            <TableCell><Badge variant="secondary">{m.initials}</Badge></TableCell>
                                            <TableCell>{m.display_order}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-1">
                                                    <Button variant="ghost" size="sm" onClick={() => { setEditingTeamMember(m); setIsTeamDialogOpen(true); }}><Edit className="w-4 h-4" /></Button>
                                                    <Button variant="ghost" size="sm" onClick={() => handleDeleteTeamMember(m.id)}><Trash2 className="w-4 h-4 text-red-600" /></Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}

                <Dialog open={isTeamDialogOpen} onOpenChange={setIsTeamDialogOpen}>
                    <DialogContent className="sm:max-w-[525px]">
                        <form onSubmit={handleSaveTeamMember}>
                            <DialogHeader><DialogTitle>{editingTeamMember ? 'Edit' : 'Add'} Team Member</DialogTitle></DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid gap-2"><Label>Name</Label><Input name="name" defaultValue={editingTeamMember?.name} placeholder="e.g. Dr. John Doe" required /></div>
                                <div className="grid gap-2"><Label>Role</Label><Input name="role" defaultValue={editingTeamMember?.role} placeholder="e.g. Cognitive Director · 20 yrs" required /></div>
                                <div className="grid gap-2"><Label>Initials</Label><Input name="initials" defaultValue={editingTeamMember?.initials} placeholder="e.g. JD" maxLength={3} required /></div>
                                <div className="grid gap-2"><Label>Image URL (optional)</Label><Input name="image_url" type="url" defaultValue={editingTeamMember?.image_url || ''} placeholder="https://..." /></div>
                                <div className="grid gap-2"><Label>Display Order</Label><Input name="display_order" type="number" defaultValue={editingTeamMember?.display_order || 0} required /></div>
                            </div>
                            <DialogFooter><Button type="submit">Save Team Member</Button></DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

            </main>
        </div>
    );
}
