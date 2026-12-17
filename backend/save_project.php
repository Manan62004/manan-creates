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
    echo json_encode(["status" => "error", "message" => "Database Connection failed"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->user_email) && !empty($data->project_name) && !empty($data->description)){
    $email = trim($data->user_email);
    $project_name = trim($data->project_name);
    $description = trim($data->description);

    $stmt = $pdo->prepare("INSERT INTO projects (user_email, project_name, description) VALUES (:email, :project_name, :description)");
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':project_name', $project_name);
    $stmt->bindParam(':description', $description);

    if($stmt->execute()){
        echo json_encode(["status" => "success", "message" => "Project saved successfully!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to save project."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Please fill all fields"]);
}
?>