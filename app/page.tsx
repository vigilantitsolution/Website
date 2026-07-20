import fs from 'fs';
import path from 'path';
import ClientPage from './ClientPage';

export default function Page() {
  const filePath = path.join(process.cwd(), 'lib', 'layout.json');
  const raw = fs.readFileSync(filePath, 'utf-8');
  const layout = JSON.parse(raw);

  return <ClientPage initialLayoutData={layout} />;
}
