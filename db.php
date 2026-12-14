<?php
// Database connection shared by the pages. The defaults match a fresh XAMPP
// install; set DB_HOST, DB_USER, DB_PASS or DB_NAME to use something else.

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

$conn = new mysqli(
    getenv('DB_HOST') ?: 'localhost',
    getenv('DB_USER') ?: 'root',
    getenv('DB_PASS') ?: '',
    getenv('DB_NAME') ?: 'fullstackdev'
);
$conn->set_charset('utf8mb4');

/** Escapes text for safe output in HTML. */
function e($value)
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}
