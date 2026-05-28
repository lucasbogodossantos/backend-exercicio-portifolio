const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const publicacoes = [
  { id: 1, titulo: "Lançamento do novo sistema", descricao: "Confira as novidades do nosso sistema recém-lançado com melhorias de performance e novas funcionalidades.", autor: "Maria Silva", dataPublicacao: "2026-04-28", fotoAutor: "https://i.pravatar.cc/150?img=1" },
  { id: 2, titulo: "Tendências de JavaScript em 2026", descricao: "Exploramos as principais tendências do ecossistema JavaScript para este ano, incluindo frameworks e ferramentas.", autor: "Carlos Mendes", dataPublicacao: "2026-04-25", fotoAutor: "https://i.pravatar.cc/150?img=2" },
  { id: 3, titulo: "Como usar Node.js com Express", descricao: "Tutorial completo sobre como criar APIs REST com Node.js e Express de forma eficiente e escalável.", autor: "Ana Ferreira", dataPublicacao: "2026-04-22", fotoAutor: "https://i.pravatar.cc/150?img=3" },
  { id: 4, titulo: "Banco de dados NoSQL vs SQL", descricao: "Análise comparativa entre bancos de dados relacionais e não-relacionais para ajudar na escolha do projeto.", autor: "Pedro Oliveira", dataPublicacao: "2026-04-20", fotoAutor: "https://i.pravatar.cc/150?img=4" },
  { id: 5, titulo: "Introdução ao Docker para desenvolvedores", descricao: "Aprenda a containerizar suas aplicações com Docker e facilite o deploy em qualquer ambiente.", autor: "Juliana Costa", dataPublicacao: "2026-04-18", fotoAutor: "https://i.pravatar.cc/150?img=5" },
  { id: 6, titulo: "Deploy no Render: guia completo", descricao: "Passo a passo para publicar sua aplicação Node.js no Render gratuitamente e deixá-la disponível na web.", autor: "Ricardo Santos", dataPublicacao: "2026-04-15", fotoAutor: "https://i.pravatar.cc/150?img=6" },
  { id: 7, titulo: "React vs Vue vs Angular em 2026", descricao: "Comparação atualizada dos três frameworks frontend mais populares para ajudar você a escolher o melhor.", autor: "Fernanda Lima", dataPublicacao: "2026-04-12", fotoAutor: "https://i.pravatar.cc/150?img=7" },
  { id: 8, titulo: "Autenticação JWT com Node.js", descricao: "Implementando autenticação segura em APIs REST usando JSON Web Tokens com Node.js e Express.", autor: "Bruno Alves", dataPublicacao: "2026-04-10", fotoAutor: "https://i.pravatar.cc/150?img=8" },
  { id: 9, titulo: "CSS Grid e Flexbox na prática", descricao: "Domine os layouts modernos em CSS com exemplos práticos e casos de uso reais para seus projetos.", autor: "Camila Rocha", dataPublicacao: "2026-04-08", fotoAutor: "https://i.pravatar.cc/150?img=9" },
  { id: 10, titulo: "TypeScript: por que usar?", descricao: "Entenda os benefícios do TypeScript e como ele pode melhorar a qualidade e manutenibilidade do seu código.", autor: "Eduardo Gomes", dataPublicacao: "2026-04-05", fotoAutor: "https://i.pravatar.cc/150?img=10" },
  { id: 11, titulo: "Segurança em APIs REST", descricao: "Boas práticas de segurança para proteger suas APIs contra ataques comuns como injeção SQL e XSS.", autor: "Mariana Torres", dataPublicacao: "2026-04-03", fotoAutor: "https://i.pravatar.cc/150?img=11" },
  { id: 12, titulo: "Git e GitHub para iniciantes", descricao: "Guia completo para começar a usar controle de versão com Git e colaborar em projetos no GitHub.", autor: "Lucas Barbosa", dataPublicacao: "2026-04-01", fotoAutor: "https://i.pravatar.cc/150?img=12" },
  { id: 13, titulo: "MongoDB com Mongoose", descricao: "Como integrar MongoDB à sua aplicação Node.js usando Mongoose para modelagem de dados elegante.", autor: "Patricia Souza", dataPublicacao: "2026-03-28", fotoAutor: "https://i.pravatar.cc/150?img=13" },
  { id: 14, titulo: "Testes unitários com Jest", descricao: "Aprenda a escrever testes unitários eficientes com Jest para garantir a qualidade do seu código.", autor: "Rafael Nunes", dataPublicacao: "2026-03-25", fotoAutor: "https://i.pravatar.cc/150?img=14" },
  { id: 15, titulo: "Middleware no Express.js", descricao: "Entenda como os middlewares funcionam no Express e como criar os seus próprios para modularizar a aplicação.", autor: "Isabela Carvalho", dataPublicacao: "2026-03-22", fotoAutor: "https://i.pravatar.cc/150?img=15" },
  { id: 16, titulo: "Programação assíncrona em JavaScript", descricao: "Domine Promises, async/await e o Event Loop para escrever código assíncrono limpo e eficiente.", autor: "Thiago Martins", dataPublicacao: "2026-03-20", fotoAutor: "https://i.pravatar.cc/150?img=16" },
  { id: 17, titulo: "CI/CD com GitHub Actions", descricao: "Configure pipelines de integração e entrega contínua usando GitHub Actions para automatizar seus deploys.", autor: "Vanessa Ribeiro", dataPublicacao: "2026-03-18", fotoAutor: "https://i.pravatar.cc/150?img=17" },
  { id: 18, titulo: "WebSockets com Node.js", descricao: "Crie aplicações em tempo real usando WebSockets com Socket.io e Node.js para chats e dashboards ao vivo.", autor: "Guilherme Pereira", dataPublicacao: "2026-03-15", fotoAutor: "https://i.pravatar.cc/150?img=18" },
  { id: 19, titulo: "Clean Code em JavaScript", descricao: "Princípios e práticas de código limpo aplicados ao JavaScript para escrever software mais legível e manutenível.", autor: "Amanda Freitas", dataPublicacao: "2026-03-12", fotoAutor: "https://i.pravatar.cc/150?img=19" },
  { id: 20, titulo: "PostgreSQL com Node.js", descricao: "Conecte sua API Node.js ao PostgreSQL usando a biblioteca pg e realize operações CRUD com eficiência.", autor: "Rodrigo Medeiros", dataPublicacao: "2026-03-10", fotoAutor: "https://i.pravatar.cc/150?img=20" },
  { id: 21, titulo: "Padrões de projeto em Node.js", descricao: "Explore os principais design patterns aplicados ao desenvolvimento backend com Node.js e Express.", autor: "Larissa Campos", dataPublicacao: "2026-03-08", fotoAutor: "https://i.pravatar.cc/150?img=21" },
  { id: 22, titulo: "Variáveis de ambiente e dotenv", descricao: "Como gerenciar configurações sensíveis da sua aplicação usando dotenv e variáveis de ambiente com segurança.", autor: "Felipe Nascimento", dataPublicacao: "2026-03-05", fotoAutor: "https://i.pravatar.cc/150?img=22" },
  { id: 23, titulo: "Rate Limiting em APIs", descricao: "Proteja sua API contra abuso e ataques DDoS implementando rate limiting com express-rate-limit.", autor: "Gabriela Pinto", dataPublicacao: "2026-03-03", fotoAutor: "https://i.pravatar.cc/150?img=23" },
  { id: 24, titulo: "Upload de arquivos com Multer", descricao: "Implemente upload de imagens e documentos na sua API Node.js usando o middleware Multer.", autor: "Diego Azevedo", dataPublicacao: "2026-03-01", fotoAutor: "https://i.pravatar.cc/150?img=24" },
  { id: 25, titulo: "Documentação de API com Swagger", descricao: "Documente sua API automaticamente usando Swagger UI e swagger-jsdoc para melhor experiência do desenvolvedor.", autor: "Bianca Lopes", dataPublicacao: "2026-02-26", fotoAutor: "https://i.pravatar.cc/150?img=25" },
  { id: 26, titulo: "Cache com Redis no Node.js", descricao: "Melhore a performance da sua aplicação implementando cache com Redis e reduzindo a carga no banco de dados.", autor: "Matheus Correia", dataPublicacao: "2026-02-24", fotoAutor: "https://i.pravatar.cc/150?img=26" },
  { id: 27, titulo: "Microserviços com Node.js", descricao: "Arquitetura de microserviços: como dividir sua aplicação em serviços independentes e escaláveis.", autor: "Natalia Vieira", dataPublicacao: "2026-02-22", fotoAutor: "https://i.pravatar.cc/150?img=27" },
  { id: 28, titulo: "Logging profissional com Winston", descricao: "Configure logs estruturados na sua aplicação Node.js usando Winston para monitoramento e debugging eficiente.", autor: "Leandro Moreira", dataPublicacao: "2026-02-20", fotoAutor: "https://i.pravatar.cc/150?img=28" },
  { id: 29, titulo: "GraphQL vs REST: qual escolher?", descricao: "Análise das diferenças entre GraphQL e REST API para ajudar você a tomar a melhor decisão arquitetural.", autor: "Priscila Cunha", dataPublicacao: "2026-02-18", fotoAutor: "https://i.pravatar.cc/150?img=29" },
  { id: 30, titulo: "Performance em aplicações Node.js", descricao: "Técnicas avançadas de otimização para deixar sua aplicação Node.js mais rápida e eficiente em produção.", autor: "Henrique Dias", dataPublicacao: "2026-02-15", fotoAutor: "https://i.pravatar.cc/150?img=30" },
  { id: 31, titulo: "Validação de dados com Joi", descricao: "Como validar entradas de usuários de forma robusta e elegante usando a biblioteca Joi no Express.", autor: "Tatiane Borges", dataPublicacao: "2026-02-12", fotoAutor: "https://i.pravatar.cc/150?img=31" },
  { id: 32, titulo: "Event-Driven Architecture com Node.js", descricao: "Implemente arquitetura orientada a eventos para criar sistemas desacoplados e altamente escaláveis.", autor: "Augusto Figueiredo", dataPublicacao: "2026-02-10", fotoAutor: "https://i.pravatar.cc/150?img=32" }
];

app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Publicações rodando!', rotas: ['/posts'] });
});

app.get('/posts', (req, res) => {
  res.json(publicacoes);
});

app.get('/posts/:id', (req, res) => {
  const post = publicacoes.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ erro: 'Publicação não encontrada' });
  res.json(post);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});