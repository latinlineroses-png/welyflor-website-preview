<?php
// Welyflor website forms -> email to the right sales team. Needs PHP with mail() (standard on WordPress-type hosting).
// The browser posts JSON from assets/main.js; the visitor never leaves the page and no mail program opens.
// Set FROM to a mailbox on the welyflor.com domain that the host is allowed to send for (SPF), e.g. website@welyflor.com.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const FROM = 'website@welyflor.com';
const TO = [
  'USA'      => 'sales@welyflor.com',      // North America (Miami)
  'EUROPE'   => 'verkoop@welyflor.com',    // Europe (Amsterdam / Welyflor Trade)
  'POLAND'   => 'sales@welyflor.com',      // Kraków
  'FOBUIO'   => 'sales@welyflor.com',      // FOB Quito (Welyflor Trade)
  'SOURCING' => 'sales@welyflor.com',
  'OTHER'    => 'sales@welyflor.com',
];
const MARKET = ['USA' => 'North America (Miami)', 'EUROPE' => 'Europe (Amsterdam)', 'POLAND' => 'Poland (Kraków)', 'FOBUIO' => 'FOB Quito (Welyflor Trade)', 'SOURCING' => 'Sourcing request', 'OTHER' => 'Other'];

function out($code, $arr) { http_response_code($code); echo json_encode($arr); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false, 'error' => 'method']);

$in = json_decode(file_get_contents('php://input'), true);
if (!is_array($in)) out(400, ['ok' => false, 'error' => 'bad request']);

// Spam guards: hidden honeypot field must stay empty, and a human needs at least 3 s to fill the form.
if (!empty($in['website'])) out(200, ['ok' => true]);
if (isset($in['t']) && (time() * 1000 - (int)$in['t']) < 3000) out(200, ['ok' => true]);

$clean = function ($v, $max = 500) { $v = trim(str_replace(["\r", "\0"], '', (string)$v)); return mb_substr($v, 0, $max); };
$name = $clean($in['name'] ?? '', 120);
$company = $clean($in['company'] ?? '', 160);
$email = $clean($in['email'] ?? '', 160);
$phone = $clean($in['phone'] ?? '', 60);
$region = strtoupper($clean($in['region'] ?? 'OTHER', 20));
$business = $clean($in['business'] ?? '', 80);
$message = $clean($in['message'] ?? '', 5000);
$form = $clean($in['form'] ?? 'Website', 60);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) out(422, ['ok' => false, 'error' => 'Please fill in your name and a valid email address.']);
if (!isset(TO[$region])) $region = 'OTHER';
foreach ([$name, $company, $email] as $h) if (preg_match('/[\n]/', $h)) out(422, ['ok' => false, 'error' => 'invalid input']);

// Simple rate limit: max 5 messages per IP per hour (file in the system temp dir).
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$rl = sys_get_temp_dir() . '/wf-form-' . md5($ip);
$hits = array_filter(@json_decode(@file_get_contents($rl), true) ?: [], function ($t) { return $t > time() - 3600; });
if (count($hits) >= 5) out(429, ['ok' => false, 'error' => 'Too many messages, please try again later or call us.']);
$hits[] = time(); @file_put_contents($rl, json_encode(array_values($hits)));

$subject = "$form - " . ($company !== '' ? $company : $name) . " (" . MARKET[$region] . ")";
$body = "New $form from welyflor.com\n\n"
  . "Name:     $name\nCompany:  $company\nEmail:    $email\nPhone:    $phone\n"
  . "Market:   " . MARKET[$region] . "\n" . ($business !== '' ? "Business: $business\n" : '')
  . "\nMessage:\n$message\n\n--\nSent " . date('Y-m-d H:i') . " from " . $ip . "\n";
$headers = [
  'From: Welyflor website <' . FROM . '>',
  'Reply-To: ' . $name . ' <' . $email . '>',
  'Content-Type: text/plain; charset=UTF-8',
  'X-Mailer: welyflor-site',
];
$ok = mail(TO[$region], '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . FROM);
if (!$ok) out(500, ['ok' => false, 'error' => 'The message could not be sent. Please email or call us.']);
out(200, ['ok' => true]);
