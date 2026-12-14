<?php
require __DIR__ . '/db.php';

$name = trim($_POST['username'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$email = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';

if ($name === '' || $phone === '' || $email === '' || $password === '') {
    exit('All fields are required. <a href="signup.html">Go back</a>');
}

// Store a hash, never the password itself.
$hash = password_hash($password, PASSWORD_DEFAULT);

$stmt = $conn->prepare('INSERT INTO users_table (Name, Phone, Email, Password) VALUES (?, ?, ?, ?)');
$stmt->bind_param('ssss', $name, $phone, $email, $hash);

try {
    $stmt->execute();
    echo '<h2>Registration Successful</h2>';
    echo "<a href='login.html'>Go to Login</a>";
} catch (mysqli_sql_exception $ex) {
    // 1062: duplicate key, i.e. the email is already registered.
    echo $ex->getCode() === 1062 ? 'That email is already registered.' : 'Registration failed.';
    echo " <a href='signup.html'>Go back</a>";
}

$conn->close();
