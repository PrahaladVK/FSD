<?php
require __DIR__ . '/db.php';

// Passwords are stored as hashes and are never shown.
$result = $conn->query('SELECT ID, Name, Phone, Email FROM users_table ORDER BY ID');

echo '<h2>Users Table</h2>';

if ($result->num_rows > 0) {
    echo "<table border='1' cellpadding='8'>";
    echo '<tr><th>ID</th><th>Name</th><th>Phone</th><th>Email</th></tr>';

    while ($row = $result->fetch_assoc()) {
        echo '<tr>'
            . '<td>' . e($row['ID']) . '</td>'
            . '<td>' . e($row['Name']) . '</td>'
            . '<td>' . e($row['Phone']) . '</td>'
            . '<td>' . e($row['Email']) . '</td>'
            . '</tr>';
    }

    echo '</table>';
} else {
    echo 'No records found';
}

$conn->close();
