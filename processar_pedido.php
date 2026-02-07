<?php
require_once 'config.php';
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['sucesso' => false, 'mensagem' => 'Método inválido']);
    exit;
}

$acao = isset($_POST['acao']) ? $_POST['acao'] : '';

try {
    $db = getDB();
    
    switch($acao) {
        case 'listar_produtos':
            $sql = "SELECT id, nome, descricao, preco, categoria, imagem 
                    FROM produtos 
                    WHERE ativo = 1 
                    ORDER BY categoria, preco";
            $stmt = $db->query($sql);
            $produtos = $stmt->fetchAll();
            
            echo json_encode([
                'sucesso' => true,
                'produtos' => $produtos
            ]);
            break;
            
        case 'adicionar_carrinho':
            $produto_id = isset($_POST['produto_id']) ? intval($_POST['produto_id']) : 0;
            $nome_cliente = isset($_POST['nome']) ? limparInput($_POST['nome']) : '';
            $email_cliente = isset($_POST['email']) ? limparInput($_POST['email']) : '';
            $telefone_cliente = isset($_POST['telefone']) ? limparInput($_POST['telefone']) : '';
            $quantidade = isset($_POST['quantidade']) ? intval($_POST['quantidade']) : 1;
            
            if ($produto_id <= 0) {
                throw new Exception('Produto inválido');
            }
            
            if (empty($nome_cliente) || empty($email_cliente) || empty($telefone_cliente)) {
                throw new Exception('Preencha todos os campos');
            }
            
            $sql = "SELECT id, nome, preco FROM produtos WHERE id = :id AND ativo = 1";
            $stmt = $db->prepare($sql);
            $stmt->execute([':id' => $produto_id]);
            $produto = $stmt->fetch();
            
            if (!$produto) {
                throw new Exception('Produto não encontrado');
            }
            
            $valor_total = $produto['preco'] * $quantidade;
            
            $sql = "INSERT INTO pedidos (nome_cliente, email_cliente, telefone_cliente, 
                    produto_id, quantidade, valor_total, status) 
                    VALUES (:nome, :email, :telefone, :produto_id, :quantidade, :valor_total, 'pendente')";
            
            $stmt = $db->prepare($sql);
            $resultado = $stmt->execute([
                ':nome' => $nome_cliente,
                ':email' => $email_cliente,
                ':telefone' => $telefone_cliente,
                ':produto_id' => $produto_id,
                ':quantidade' => $quantidade,
                ':valor_total' => $valor_total
            ]);
            
            if ($resultado) {
                $id_pedido = $db->lastInsertId();
                
                echo json_encode([
                    'sucesso' => true,
                    'mensagem' => 'Pedido registrado! Entraremos em contato para confirmar.',
                    'id_pedido' => $id_pedido,
                    'produto' => $produto['nome'],
                    'valor_total' => number_format($valor_total, 2, ',', '.')
                ]);
            }
            break;
            
        case 'obter_produto':
            $produto_id = isset($_POST['produto_id']) ? intval($_POST['produto_id']) : 0;
            
            $sql = "SELECT * FROM produtos WHERE id = :id AND ativo = 1";
            $stmt = $db->prepare($sql);
            $stmt->execute([':id' => $produto_id]);
            $produto = $stmt->fetch();
            
            if ($produto) {
                echo json_encode([
                    'sucesso' => true,
                    'produto' => $produto
                ]);
            } else {
                echo json_encode([
                    'sucesso' => false,
                    'mensagem' => 'Produto não encontrado'
                ]);
            }
            break;
            
        default:
            echo json_encode([
                'sucesso' => false,
                'mensagem' => 'Ação não reconhecida'
            ]);
    }
    
} catch(Exception $e) {
    error_log("Erro ao processar pedido: " . $e->getMessage());
    echo json_encode([
        'sucesso' => false,
        'mensagem' => $e->getMessage()
    ]);
}
?>