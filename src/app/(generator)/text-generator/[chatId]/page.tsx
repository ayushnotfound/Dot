import ClientPage from './client-page';

export function generateStaticParams() {
  return [{ chatId: 'default' }];
}

export default function Page() {
  return <ClientPage />;
}
