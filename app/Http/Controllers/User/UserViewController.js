// Importa o model de usuários (ajuste o caminho conforme sua estrutura)
import UserModel from "../../../Models/UserModel.js"; // ajuste se o path for diferente

export default async function UserViewController(request, response) {
    try {
        // Pega o usuário atual do token (JWT middleware já fez isso)
        const currentUser = request.user;

        // Busca todos os usuários no banco
        const allUsers = await UserModel.findAll(); // ou `find()` se estiver usando Mongoose

        // Renderiza a view passando os dados necessários
        return response.render("users", {
            header: "Aula 07 - V de Views, SSR e SSG",
            user: currentUser,
            users: allUsers // lista de usuários para o loop na view
        });
    } catch (error) {
        console.error("Erro ao carregar usuários:", error);
        return response.status(500).send("Erro interno do servidor");
    }
}
