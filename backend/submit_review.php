<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { http_response_code(200); exit(); }

$data = json_decode(file_get_contents("php://input"));

if(isset($data->name) && isset($data->rating) && isset($data->review)) {
    $pdo = new PDO("mysql:host=YOUR_DB_HOST;dbname=YOUR_DB_NAME", "YOUR_DB_NAME", "");
    $stmt = $pdo->prepare("INSERT INTO site_reviews (client_name, rating, review_text) VALUES (?, ?, ?)");
    
    if($stmt->execute([$data->name, $data->rating, $data->review])) {
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error"]);
    }
}
?>