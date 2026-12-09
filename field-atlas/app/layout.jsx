import '@fontsource/geist/latin-400.css';
import '@fontsource/geist/latin-500.css';
import '@fontsource/geist/latin-600.css';
import '@fontsource/geist-mono/latin-500.css';
import '@fontsource/red-hat-text/latin-500.css';
import 'leaflet/dist/leaflet.css';
import './style.css';
export const metadata={title:'Field Atlas · Operator workspace',robots:{index:false,follow:false}};
export default function Layout({children}){
  return <html lang="en"><body>{children}</body></html>;
}
