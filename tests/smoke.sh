#!/usr/bin/env bash
# Registers a user against a running copy of the site and checks login,
# SQL injection and the users table. Usage: tests/smoke.sh http://localhost:8000
set -euo pipefail
base=${1:-http://localhost:8000}
fail() { echo "FAIL: $1"; exit 1; }

out=$(curl -s "$base/register.php" --data-urlencode "username=Test O'Brien" \
  -d phone=9876543210 -d email=test@example.com --data-urlencode 'password=Secret#123')
grep -q "Registration Successful" <<<"$out" || fail "register: $out"
echo "ok: registers a name with an apostrophe"

out=$(curl -s "$base/register.php" -d username=Again -d phone=9876543210 -d email=test@example.com -d password=x)
grep -q "already registered" <<<"$out" || fail "duplicate email: $out"
echo "ok: refuses a second account with the same email"

out=$(curl -s "$base/login.php" -d email=test@example.com --data-urlencode 'password=Secret#123')
grep -q "Login Successful" <<<"$out" || fail "login: $out"
grep -q "O&#039;Brien" <<<"$out" || fail "name not escaped: $out"
echo "ok: logs in with the right password"

out=$(curl -s "$base/login.php" -d email=test@example.com -d password=wrong)
grep -q "Invalid" <<<"$out" || fail "wrong password accepted: $out"
echo "ok: refuses a wrong password"

out=$(curl -s "$base/login.php" --data-urlencode "email=' OR '1'='1' -- " --data-urlencode "password=' OR '1'='1")
grep -q "Invalid" <<<"$out" || fail "SQL injection logged in: $out"
echo "ok: SQL injection doesn't log in"

out=$(curl -s "$base/sample.php")
grep -q "test@example.com" <<<"$out" || fail "users table: $out"
grep -q 'Secret#123\|\$2y\$' <<<"$out" && fail "users table shows passwords: $out"
echo "ok: users table lists users without passwords"
