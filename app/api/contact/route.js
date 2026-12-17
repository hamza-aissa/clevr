import { createContactHandler } from '../../../lib/contact.js';

import { createFormGuard } from '../../../lib/form-guard.js';
import { cmsEnabled, submitLead } from '../../../lib/cms.js';
export const POST = createContactHandler({ persist: cmsEnabled() ? submitLead : null, guard: createFormGuard('contact') });
