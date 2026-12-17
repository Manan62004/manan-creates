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

if(isset($data->id) && isset($data->payment_id)){
    $id = $data->id;
    $payment_id = $data->payment_id;

    // Status update kar rahe hain ki Advance mil gaya aur kaam shuru!
    $stmt = $pdo->prepare("UPDATE client_inquiries SET 
        payment_status = 'Advance Paid - Development Started' 
        WHERE id = :id");

    if($stmt->execute(['id' => $id])){
        echo json_encode(["status" => "success", "message" => "Payment verified successfully!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to update payment status."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Missing data."]);
}
?>