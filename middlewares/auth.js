import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

const auth = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res
      .status(401)
      .json({ message: "Acesso Negado. Nenhum token enviado." });
  }

  try {
    // Verifica se o formato do token está correto (precisa ter "Bearer " antes do token)
    if (!token.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Formato do token inválido. Use Bearer <token>" });
    }

    // Separa a palavra "Bearer" do token real
    const tokenAtual = token.split(" ")[1];

    // Tenta verificar se o token é o mesmo gerado na sua API
    const decoded = jwt.verify(tokenAtual, JWT_SECRET);

    // Opcional: salva o ID do usuário na requisição
    req.userId = decoded.id;

    // A requisição só continua (sai do carregamento) se chamarmos o next()
    next();
  } catch (error) {
    // Caso o token seja falso ou expirado, bloqueia o acesso
    return res
      .status(401)
      .json({ message: "Acesso Não Autorizado. Token inválido." });
  }
};

export default auth;
