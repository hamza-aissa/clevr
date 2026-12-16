import { createContactHandler } from '../../../lib/contact.js';

import { cmsEnabled, submitLead } from '../../../lib/cms.js';
export const POST = createContactHandler({ persist: cmsEnabled() ? submitLead : null });
