<?php 
header("Access-Control-Allow-Origin: http://manancreates.infinityfree.io");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

$host = 'YOUR_DB_HOST';
$dbname = 'YOUR_DB_NAME';
$user  = 'YOUR_DB_NAME';
$pass = 'YOUR_DB_PASSWORD';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Database error"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"));

if(isset($data->id)){
    $id = $data->id;
    $stmt = $pdo->prepare("DELETE FROM projects WHERE id = :id");
    
    if($stmt->execute(['id' => $id])){
        echo json_encode(["status" => "success", "message" => "Project deleted successfully!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to delete project."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Project ID missing"]);
}
?>