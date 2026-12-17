<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { http_response_code(200); exit(); }

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

$data = json_decode(file_get_contents("php://input"));

if(isset($data->id) && isset($data->total_amount)) {
    $host = 'YOUR_DB_HOST'; $dbname = 'YOUR_DB_NAME'; $user = 'YOUR_DB_NAME'; $pass = 'YOUR_DB_PASSWORD';
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        $stmt = $pdo->prepare("SELECT email, name, service FROM client_inquiries WHERE id = ?");
        $stmt->execute([$data->id]);
        $client = $stmt->fetch(PDO::FETCH_ASSOC);

        if($client) {
            $advance = $data->total_amount * 0.30;
            $final = $data->total_amount * 0.70;
            
            $updateStmt = $pdo->prepare("UPDATE client_inquiries SET is_approved = 1, total_amount = ?, advance_amount = ?, final_amount = ?, payment_status = 'Awaiting Advance' WHERE id = ?");
            $updateStmt->execute([$data->total_amount, $advance, $final, $data->id]);

            $mail = new PHPMailer(true);
            try {
                $mail->isSMTP();
                $mail->Host       = 'smtp.gmail.com';
                $mail->SMTPAuth   = true;
                $mail->Username   = 'manangupta796@gmail.com'; 
                $mail->Password  = 'YOUR_GMAIL_PASSWORD'; 
                $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
                $mail->Port       = 465;

                $mail->setFrom('manangupta796@gmail.com', 'Manan Creates');
                $mail->addAddress($client['email'], $client['name']);

                $mail->isHTML(true);
                $mail->Subject = 'Project Approved & Next Steps - Manan Creates';
                
                // NAYA DETAILED PREMIUM EMAIL
                $mail->Body = "
                    <div style='font-family: Arial, sans-serif; color: #333; max-width: 600px; padding: 20px; border: 1px solid #ddd; border-radius: 10px;'>
                        <h2 style='color: #0dcaf0; text-align: center;'>Project Approved! 🎉</h2>
                        <p>Hi <strong>{$client['name']}</strong>,</p>
                        <p>Great news! Your request for <strong>{$client['service']}</strong> has been approved and the final price has been settled.</p>
                        
                        <div style='background: #f8f9fa; padding: 15px; border-left: 4px solid #f39c12; margin: 20px 0;'>
                            <p style='margin: 5px 0;'><strong>Total Final Price:</strong> ₹{$data->total_amount}</p>
                            <p style='margin: 5px 0;'><strong>Advance Required (30%):</strong> ₹{$advance}</p>
                        </div>

                        <h3>🚀 What happens next?</h3>
                        <ul>
                            <li><strong>Step 1:</strong> Log in to your dashboard and pay the 30% advance (₹{$advance}). <strong>The project will start as soon as this is paid.</strong></li>
                            <li><strong>Step 2:</strong> Once started, you can track the live progress (%) of your work anytime in your Dashboard. You will also get email updates.</li>
                            <li><strong>Step 3:</strong> At the end, when the work is 100% complete and you make the final payment, the final unwatermarked video/files link will be sent directly to this Gmail!</li>
                        </ul>
                        
                        <p style='text-align: center; margin-top: 30px;'>
                            <a href='http://manancreates.infinityfree.io/dashboard' style='background: #28a745; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;'>Go to Dashboard to Pay Advance</a>
                        </p>
                        <hr style='border: none; border-top: 1px solid #eee; margin-top: 30px;' />
                        <p style='font-size: 12px; color: #888; text-align: center;'>Best Regards,<br><strong>Manan Creates</strong></p>
                    </div>
                ";

                $mail->send();
                echo json_encode(["status" => "success"]);
            } catch (Exception $e) {
                // Agar mail fail hua toh seedha error print hoga
                echo json_encode(["status" => "error", "message" => "Mail Error: " . $mail->ErrorInfo]);
            }
        }
    } catch(PDOException $e) {
        echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
    }
}
?>