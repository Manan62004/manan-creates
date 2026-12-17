<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { http_response_code(200); exit(); }

// SECURITY CHECK 1: Direct Browser Access Block (Sirf POST chalega)
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "error", "message" => "Direct browser access not allowed! Manan Creates Secured."]);
    exit();
}

$data = json_decode(file_get_contents("php://input"));
$myAdminEmail = "manangupta796@gmail.com"; 

// SECURITY CHECK 2: Admin Email Verification
if (!isset($data->admin_email) || $data->admin_email !== $myAdminEmail) {
    echo json_encode(["status" => "error", "message" => "Unauthorized access! You are not the admin."]);
    exit();
}

$host = 'YOUR_DB_HOST'; $dbname = 'YOUR_DB_NAME'; $user = 'YOUR_DB_NAME'; $pass = 'YOUR_DB_PASSWORD';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $stmt = $pdo->query("SELECT * FROM client_inquiries ORDER BY created_at DESC");
    $requests = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode(["status" => "success", "data" => $requests]);
} catch(PDOException $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>