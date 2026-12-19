import StructuredData from '../ui/structured-data.jsx';
import { getAgencyGraph } from '../../lib/structured-data.js';

// Lets Google show the site name and Clevr as a local agency in La Marsa.
export default function AgencyStructuredData() {
  return <StructuredData data={getAgencyGraph()} />;
}
