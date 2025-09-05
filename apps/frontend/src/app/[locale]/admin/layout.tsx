import AdminDrawerWrapper from "@/components/shared/AdminDrawerWrapper";

export default function AdminLayout({ children, params }: { children: React.ReactNode; params: { lang: string } }) {
  const locale = params.lang;

  return (
    <div className="flex">
      <AdminDrawerWrapper locale={locale} />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
