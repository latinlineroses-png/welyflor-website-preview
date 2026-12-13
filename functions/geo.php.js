// GET /geo.php -> {"country":"PL"} or {"country":null}. Used by assets/i18n.js. Logic: functions/_lib/geo.js
import { handleGeo } from './_lib/geo.js';

export const onRequest = (context) => handleGeo(context.request);
