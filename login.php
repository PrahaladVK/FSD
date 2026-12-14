<?php
require __DIR__ . '/db.php';

$email = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';

// Look the user up by email only, then check the password against its hash.
$stmt = $conn->prepare('SELECT Name, Password FROM users_table WHERE Email = ?');
$stmt->bind_param('s', $email);
$stmt->execute();
$user = $stmt->get_result()->fetch_assoc();

if ($user && password_verify($password, $user['Password'])) {
    echo '<h2>Login Successful</h2>';
    echo '<p>Welcome, ' . e($user['Name']) . '.</p>';
    echo "<a href='sample.php'>View Users Table</a>";
} else {
    echo 'Invalid Email or Password';
}

$conn->close();
