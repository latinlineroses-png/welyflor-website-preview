// POST /send.php - website contact forms (keeps the URL that assets/main.js already posts to).
// Logic and configuration: functions/_lib/contact.js
import { handleContact } from './_lib/contact.js';

export const onRequest = (context) => handleContact(context.request, context.env);
