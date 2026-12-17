<?php
header("Access-Control-Allow-Origin: http://manancreates.infinityfree.io");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { http_response_code(200); exit(); }

$host = 'YOUR_DB_HOST'; $dbname = 'YOUR_DB_NAME'; $user = 'YOUR_DB_NAME'; $pass = 'YOUR_DB_PASSWORD';
$pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$data = json_decode(file_get_contents("php://input"));

if(isset($data->id)){
    $stmt = $pdo->prepare("UPDATE client_inquiries SET payment_status = 'Completed & Delivered' WHERE id = :id");
    $stmt->execute(['id' => $data->id]);
    echo json_encode(["status" => "success"]);
}
?>