<?php
// Ye CORS headers zaroori hain React (Port 5173) se data receive karne ke liye
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Preflight request handle karne ke liye (Ye zaroori hai error htane ke liye)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { 
    http_response_code(200); 
    exit(); 
}

$host = 'YOUR_DB_HOST'; $dbname = 'YOUR_DB_NAME'; $user = 'YOUR_DB_NAME'; $pass = 'YOUR_DB_PASSWORD';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Database error"]); exit;
}

$data = json_decode(file_get_contents("php://input"));

if(isset($data->id) && isset($data->feedback)){
    // Feedback text ko bind karke save kar rahe hain
    $stmt = $pdo->prepare("UPDATE client_inquiries SET feedback = :feedback WHERE id = :id");
    
    if($stmt->execute(['feedback' => $data->feedback, 'id' => $data->id])){
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error"]);
    }
}
?>