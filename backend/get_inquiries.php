<?php
header("Access-Control-Allow-Origin: http://manancreates.infinityfree.io");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { http_response_code(200); exit(); }

$host = 'YOUR_DB_HOST'; $dbname = 'YOUR_DB_NAME'; $user = 'YOUR_DB_NAME'; $pass = 'YOUR_DB_PASSWORD';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Database error"]); exit;
}

$data = json_decode(file_get_contents("php://input"));

if(isset($data->email)){
    $email = trim($data->email);
    // Ab saara data (amount, status, etc.) nikal rahe hain
    $stmt = $pdo->prepare("SELECT id, service, budget, created_at, is_approved, total_amount, advance_amount, final_amount, progress, payment_status FROM client_inquiries WHERE email = :email ORDER BY created_at DESC");
    $stmt->execute(['email' => $email]);
    
    $inquiries = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(["status" => "success", "data" => $inquiries]);
} else {
    echo json_encode(["status" => "error", "message" => "Email missing"]);
}
?>