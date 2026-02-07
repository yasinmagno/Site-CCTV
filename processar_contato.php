<?php
require_once 'config.php';
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['sucesso' => false, 'mensagem' => 'Método inválido']);
    exit;
}

$nome = isset($_POST['nome']) ? limparInput($_POST['nome']) : '';
$email = isset($_POST['email']) ? limparInput($_POST['email']) : '';
$telefone = isset($_POST['telefone']) ? limparInput($_POST['telefone']) : '';
$mensagem = isset($_POST['mensagem']) ? limparInput($_POST['mensagem']) : '';

$erros = [];

if (empty($nome)) {
    $erros[] = 'Nome é obrigatório';
} elseif (strlen($nome) < 3) {
    $erros[] = 'Nome deve ter no mínimo 3 caracteres';
}

if (empty($email)) {
    $erros[] = 'Email é obrigatório';
} elseif (!validarEmail($email)) {
    $erros[] = 'Email inválido';
}

if (empty($telefone)) {
    $erros[] = 'Telefone é obrigatório';
}

if (empty($mensagem)) {
    $erros[] = 'Mensagem é obrigatória';
} elseif (strlen($mensagem) < 10) {
    $erros[] = 'Mensagem deve ter no mínimo 10 caracteres';
}

if (!empty($erros)) {
    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Erros de validação',
        'erros' => $erros
    ]);
    exit;
}

try {
    $db = getDB();
    
    $sql = "INSERT INTO contatos (nome, email, telefone, mensagem) 
            VALUES (:nome, :email, :telefone, :mensagem)";
    
    $stmt = $db->prepare($sql);
    
    $resultado = $stmt->execute([
        ':nome' => $nome,
        ':email' => $email,
        ':telefone' => $telefone,
        ':mensagem' => $mensagem
    ]);
    
    if ($resultado) {
        $idContato = $db->lastInsertId();
        
        echo json_encode([
            'sucesso' => true,
            'mensagem' => 'Mensagem enviada com sucesso! Entraremos em contato em breve.',
            'id' => $idContato
        ]);
    }
    
} catch(PDOException $e) {
    error_log("Erro PDO: " . $e->getMessage());
    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Erro ao processar sua solicitação. Tente novamente.'
    ]);
}
?>