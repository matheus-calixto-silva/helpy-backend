import { PrismaClient, Role } from '@prisma/client';
import { hash } from 'bcrypt';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const passwordHash = await hash('senha123', 10);

  // ── Admin ─────────────────────────────────────────────────────────────────

  const admin = await prisma.user.upsert({
    where: { email: 'admin@helpy.com' },
    update: {},
    create: {
      firstname: 'Admin',
      lastname: 'Helpy',
      username: 'admin',
      passwordHash: await hash('admin123', 10),
      email: 'admin@helpy.com',
      phone: '11999990000',
      role: Role.ADMIN,
    },
  });
  console.log(`✔ Admin: ${admin.email} (senha: admin123)`);

  // ── Categorias ────────────────────────────────────────────────────────────

  const [catTech, catSaude, catEdu, catMeio, catAssist] = await Promise.all([
    prisma.category.upsert({
      where: { id: 'cat-tech' },
      update: {},
      create: { id: 'cat-tech', name: 'Tecnologia', description: 'Habilidades digitais e de TI' },
    }),
    prisma.category.upsert({
      where: { id: 'cat-saude' },
      update: {},
      create: { id: 'cat-saude', name: 'Saúde', description: 'Cuidados médicos e bem-estar' },
    }),
    prisma.category.upsert({
      where: { id: 'cat-edu' },
      update: {},
      create: { id: 'cat-edu', name: 'Educação', description: 'Ensino, tutoria e alfabetização' },
    }),
    prisma.category.upsert({
      where: { id: 'cat-meio' },
      update: {},
      create: { id: 'cat-meio', name: 'Meio Ambiente', description: 'Sustentabilidade e conservação' },
    }),
    prisma.category.upsert({
      where: { id: 'cat-assist' },
      update: {},
      create: { id: 'cat-assist', name: 'Assistência Social', description: 'Apoio a comunidades vulneráveis' },
    }),
  ]);
  console.log('✔ 5 categorias criadas');

  // ── Habilidades ───────────────────────────────────────────────────────────

  const skills = await Promise.all([
    // Tecnologia
    prisma.skill.upsert({
      where: { id: 'sk-webdev' },
      update: {},
      create: { id: 'sk-webdev', name: 'Desenvolvimento Web', categoryId: catTech.id },
    }),
    prisma.skill.upsert({
      where: { id: 'sk-suporte' },
      update: {},
      create: { id: 'sk-suporte', name: 'Suporte de TI', categoryId: catTech.id },
    }),
    prisma.skill.upsert({
      where: { id: 'sk-design' },
      update: {},
      create: { id: 'sk-design', name: 'Design Gráfico', categoryId: catTech.id },
    }),
    // Saúde
    prisma.skill.upsert({
      where: { id: 'sk-primeiros' },
      update: {},
      create: { id: 'sk-primeiros', name: 'Primeiros Socorros', categoryId: catSaude.id },
    }),
    prisma.skill.upsert({
      where: { id: 'sk-enfermagem' },
      update: {},
      create: { id: 'sk-enfermagem', name: 'Enfermagem', categoryId: catSaude.id },
    }),
    prisma.skill.upsert({
      where: { id: 'sk-psicologia' },
      update: {},
      create: { id: 'sk-psicologia', name: 'Psicologia', categoryId: catSaude.id },
    }),
    // Educação
    prisma.skill.upsert({
      where: { id: 'sk-alfabet' },
      update: {},
      create: { id: 'sk-alfabet', name: 'Alfabetização', categoryId: catEdu.id },
    }),
    prisma.skill.upsert({
      where: { id: 'sk-reforco' },
      update: {},
      create: { id: 'sk-reforco', name: 'Reforço Escolar', categoryId: catEdu.id },
    }),
    prisma.skill.upsert({
      where: { id: 'sk-idiomas' },
      update: {},
      create: { id: 'sk-idiomas', name: 'Tutoria de Idiomas', categoryId: catEdu.id },
    }),
    // Meio Ambiente
    prisma.skill.upsert({
      where: { id: 'sk-reflor' },
      update: {},
      create: { id: 'sk-reflor', name: 'Reflorestamento', categoryId: catMeio.id },
    }),
    prisma.skill.upsert({
      where: { id: 'sk-reciclagem' },
      update: {},
      create: { id: 'sk-reciclagem', name: 'Reciclagem', categoryId: catMeio.id },
    }),
    prisma.skill.upsert({
      where: { id: 'sk-eduamb' },
      update: {},
      create: { id: 'sk-eduamb', name: 'Educação Ambiental', categoryId: catMeio.id },
    }),
    // Assistência Social
    prisma.skill.upsert({
      where: { id: 'sk-cestas' },
      update: {},
      create: { id: 'sk-cestas', name: 'Distribuição de Alimentos', categoryId: catAssist.id },
    }),
    prisma.skill.upsert({
      where: { id: 'sk-apoio' },
      update: {},
      create: { id: 'sk-apoio', name: 'Apoio Emocional', categoryId: catAssist.id },
    }),
    prisma.skill.upsert({
      where: { id: 'sk-captacao' },
      update: {},
      create: { id: 'sk-captacao', name: 'Captação de Recursos', categoryId: catAssist.id },
    }),
  ]);
  console.log(`✔ ${skills.length} habilidades criadas`);

  const sk = Object.fromEntries(skills.map((s) => [s.id, s]));

  // ── Usuários ONGs ─────────────────────────────────────────────────────────

  await Promise.all([
    prisma.user.upsert({
      where: { email: 'contato@maosunidas.org' },
      update: {},
      create: {
        id: 'user-ong1',
        firstname: 'Mariana',
        lastname: 'Oliveira',
        username: 'maosunidas',
        passwordHash,
        email: 'contato@maosunidas.org',
        phone: '11988881111',
        role: Role.ORGANIZATION,
      },
    }),
    prisma.user.upsert({
      where: { email: 'contato@verdefuturo.org' },
      update: {},
      create: {
        id: 'user-ong2',
        firstname: 'Ricardo',
        lastname: 'Alves',
        username: 'verdefuturo',
        passwordHash,
        email: 'contato@verdefuturo.org',
        phone: '21988882222',
        role: Role.ORGANIZATION,
      },
    }),
    prisma.user.upsert({
      where: { email: 'contato@codigolivre.org' },
      update: {},
      create: {
        id: 'user-ong3',
        firstname: 'Priya',
        lastname: 'Nair',
        username: 'codigolivre',
        passwordHash,
        email: 'contato@codigolivre.org',
        phone: '31988883333',
        role: Role.ORGANIZATION,
      },
    }),
    prisma.user.upsert({
      where: { email: 'contato@saudeparatodos.org' },
      update: {},
      create: {
        id: 'user-ong4',
        firstname: 'Carlos',
        lastname: 'Mendes',
        username: 'saudeparatodos',
        passwordHash,
        email: 'contato@saudeparatodos.org',
        phone: '41988884444',
        role: Role.ORGANIZATION,
      },
    }),
    prisma.user.upsert({
      where: { email: 'contato@sabermais.org' },
      update: {},
      create: {
        id: 'user-ong5',
        firstname: 'Fernanda',
        lastname: 'Costa',
        username: 'sabermais',
        passwordHash,
        email: 'contato@sabermais.org',
        phone: '71988885555',
        role: Role.ORGANIZATION,
      },
    }),
  ]);
  console.log('✔ 5 usuários ONG criados');

  // ── Organizations ─────────────────────────────────────────────────────────

  const orgs = await Promise.all([
    prisma.organization.upsert({
      where: { userId: 'user-ong1' },
      update: {},
      create: {
        id: 'org1',
        userId: 'user-ong1',
        name: 'Instituto Mãos Unidas',
        address: 'Rua das Flores, 120 - Vila Madalena, São Paulo/SP',
        cnpj: '12.345.678/0001-01',
        maxEvents: 10,
      },
    }),
    prisma.organization.upsert({
      where: { userId: 'user-ong2' },
      update: {},
      create: {
        id: 'org2',
        userId: 'user-ong2',
        name: 'ONG Verde Futuro',
        address: 'Av. Atlântica, 500 - Copacabana, Rio de Janeiro/RJ',
        cnpj: '22.345.678/0001-02',
        maxEvents: 8,
      },
    }),
    prisma.organization.upsert({
      where: { userId: 'user-ong3' },
      update: {},
      create: {
        id: 'org3',
        userId: 'user-ong3',
        name: 'Projeto Código Livre',
        address: 'Rua da Tecnologia, 77 - Savassi, Belo Horizonte/MG',
        cnpj: '32.345.678/0001-03',
        maxEvents: 12,
      },
    }),
    prisma.organization.upsert({
      where: { userId: 'user-ong4' },
      update: {},
      create: {
        id: 'org4',
        userId: 'user-ong4',
        name: 'Fundação Saúde Para Todos',
        address: 'Rua XV de Novembro, 200 - Centro, Curitiba/PR',
        cnpj: '42.345.678/0001-04',
        maxEvents: 15,
      },
    }),
    prisma.organization.upsert({
      where: { userId: 'user-ong5' },
      update: {},
      create: {
        id: 'org5',
        userId: 'user-ong5',
        name: 'Instituto Saber Mais',
        address: 'Rua Chile, 300 - Comércio, Salvador/BA',
        cnpj: '52.345.678/0001-05',
        maxEvents: 10,
      },
    }),
  ]);
  console.log('✔ 5 organizações criadas');

  // ── Voluntários ───────────────────────────────────────────────────────────

  await Promise.all([
    prisma.user.upsert({
      where: { email: 'ana.souza@email.com' },
      update: {},
      create: {
        id: 'user-vol1',
        firstname: 'Ana',
        lastname: 'Souza',
        username: 'ana.souza',
        passwordHash,
        email: 'ana.souza@email.com',
        phone: '11977771111',
        role: Role.USER,
        skills: {
          create: [{ skillId: sk['sk-webdev'].id }, { skillId: sk['sk-alfabet'].id }],
        },
      },
    }),
    prisma.user.upsert({
      where: { email: 'bruno.lima@email.com' },
      update: {},
      create: {
        id: 'user-vol2',
        firstname: 'Bruno',
        lastname: 'Lima',
        username: 'bruno.lima',
        passwordHash,
        email: 'bruno.lima@email.com',
        phone: '21977772222',
        role: Role.USER,
        skills: {
          create: [{ skillId: sk['sk-primeiros'].id }, { skillId: sk['sk-suporte'].id }],
        },
      },
    }),
    prisma.user.upsert({
      where: { email: 'carla.mendes@email.com' },
      update: {},
      create: {
        id: 'user-vol3',
        firstname: 'Carla',
        lastname: 'Mendes',
        username: 'carla.mendes',
        passwordHash,
        email: 'carla.mendes@email.com',
        phone: '31977773333',
        role: Role.USER,
        skills: {
          create: [{ skillId: sk['sk-design'].id }, { skillId: sk['sk-eduamb'].id }],
        },
      },
    }),
    prisma.user.upsert({
      where: { email: 'diego.santos@email.com' },
      update: {},
      create: {
        id: 'user-vol4',
        firstname: 'Diego',
        lastname: 'Santos',
        username: 'diego.santos',
        passwordHash,
        email: 'diego.santos@email.com',
        phone: '41977774444',
        role: Role.USER,
        skills: {
          create: [{ skillId: sk['sk-enfermagem'].id }, { skillId: sk['sk-apoio'].id }],
        },
      },
    }),
    prisma.user.upsert({
      where: { email: 'elena.ferreira@email.com' },
      update: {},
      create: {
        id: 'user-vol5',
        firstname: 'Elena',
        lastname: 'Ferreira',
        username: 'elena.ferreira',
        passwordHash,
        email: 'elena.ferreira@email.com',
        phone: '71977775555',
        role: Role.USER,
        skills: {
          create: [{ skillId: sk['sk-reforco'].id }, { skillId: sk['sk-captacao'].id }],
        },
      },
    }),
  ]);
  console.log('✔ 5 voluntários criados');

  // ── Eventos ───────────────────────────────────────────────────────────────

  const now = new Date();
  const future = (days: number): Date => new Date(now.getTime() + days * 86_400_000);

  const events = await Promise.all([
    prisma.event.upsert({
      where: { id: 'event1' },
      update: {},
      create: {
        id: 'event1',
        organizationId: orgs[0].id, // Mãos Unidas
        name: 'Distribuição de Cestas Básicas',
        description:
          'Mutirão de distribuição de cestas básicas para 200 famílias em situação de vulnerabilidade alimentar no bairro Jardim Ângela.',
        date: future(10),
        street: 'Av. João Dias, 1500',
        city: 'São Paulo',
        uf: 'SP',
        latitude: '-23.676800',
        longitude: '-46.726900',
        maxVolunteers: 20,
        requiredSkills: { create: [{ skillId: sk['sk-cestas'].id }, { skillId: sk['sk-apoio'].id }] },
      },
    }),
    prisma.event.upsert({
      where: { id: 'event2' },
      update: {},
      create: {
        id: 'event2',
        organizationId: orgs[1].id, // Verde Futuro
        name: 'Mutirão de Plantio de Mudas',
        description:
          'Plantio de 500 mudas nativas da Mata Atlântica na encosta do Morro da Formiga, em parceria com a Prefeitura do Rio.',
        date: future(15),
        street: 'Estrada do Galeão, s/n',
        city: 'Rio de Janeiro',
        uf: 'RJ',
        latitude: '-22.818700',
        longitude: '-43.245200',
        maxVolunteers: 30,
        requiredSkills: { create: [{ skillId: sk['sk-reflor'].id }, { skillId: sk['sk-eduamb'].id }] },
      },
    }),
    prisma.event.upsert({
      where: { id: 'event3' },
      update: {},
      create: {
        id: 'event3',
        organizationId: orgs[2].id, // Código Livre
        name: 'Hackathon Social — Soluções para ONGs',
        description:
          'Maratona de programação de 24h com foco em desenvolver ferramentas digitais gratuitas para organizações sem fins lucrativos.',
        date: future(20),
        street: 'Av. do Contorno, 4520',
        city: 'Belo Horizonte',
        uf: 'MG',
        latitude: '-19.934700',
        longitude: '-43.942600',
        maxVolunteers: 40,
        requiredSkills: {
          create: [{ skillId: sk['sk-webdev'].id }, { skillId: sk['sk-design'].id }, { skillId: sk['sk-suporte'].id }],
        },
      },
    }),
    prisma.event.upsert({
      where: { id: 'event4' },
      update: {},
      create: {
        id: 'event4',
        organizationId: orgs[3].id, // Saúde Para Todos
        name: 'Campanha de Saúde Preventiva',
        description:
          'Atendimento gratuito com aferição de pressão, glicemia e orientação nutricional para a comunidade do bairro Cajuru.',
        date: future(7),
        street: 'Rua Engenheiro Rebouças, 300',
        city: 'Curitiba',
        uf: 'PR',
        latitude: '-25.427000',
        longitude: '-49.264000',
        maxVolunteers: 15,
        requiredSkills: {
          create: [{ skillId: sk['sk-enfermagem'].id }, { skillId: sk['sk-primeiros'].id }, { skillId: sk['sk-psicologia'].id }],
        },
      },
    }),
    prisma.event.upsert({
      where: { id: 'event5' },
      update: {},
      create: {
        id: 'event5',
        organizationId: orgs[4].id, // Saber Mais
        name: 'Aulas de Reforço Escolar — Ensino Fundamental',
        description:
          'Aulas de reforço em Matemática e Português para alunos do 5º ao 9º ano em risco de reprovação, realizadas aos sábados.',
        date: future(5),
        street: 'Rua Chile, 300',
        city: 'Salvador',
        uf: 'BA',
        latitude: '-12.971600',
        longitude: '-38.501800',
        maxVolunteers: 10,
        requiredSkills: { create: [{ skillId: sk['sk-reforco'].id }, { skillId: sk['sk-alfabet'].id }] },
      },
    }),
    prisma.event.upsert({
      where: { id: 'event6' },
      update: {},
      create: {
        id: 'event6',
        organizationId: orgs[1].id, // Verde Futuro
        name: 'Limpeza da Praia de Copacabana',
        description:
          'Mutirão de coleta de resíduos sólidos na orla de Copacabana com separação e destinação correta dos materiais recicláveis.',
        date: future(12),
        street: 'Av. Atlântica, s/n — altura do posto 5',
        city: 'Rio de Janeiro',
        uf: 'RJ',
        latitude: '-22.971100',
        longitude: '-43.186200',
        maxVolunteers: 50,
        requiredSkills: { create: [{ skillId: sk['sk-reciclagem'].id }, { skillId: sk['sk-eduamb'].id }] },
      },
    }),
    prisma.event.upsert({
      where: { id: 'event7' },
      update: {},
      create: {
        id: 'event7',
        organizationId: orgs[2].id, // Código Livre
        name: 'Workshop de Introdução à Programação',
        description:
          'Oficina gratuita de lógica de programação para jovens de 14 a 22 anos de escolas públicas, com foco em empregabilidade.',
        date: future(25),
        street: 'Rua Sergipe, 1450',
        city: 'Belo Horizonte',
        uf: 'MG',
        latitude: '-19.937800',
        longitude: '-43.940100',
        maxVolunteers: 25,
        requiredSkills: { create: [{ skillId: sk['sk-webdev'].id }, { skillId: sk['sk-idiomas'].id }] },
      },
    }),
  ]);
  console.log(`✔ ${events.length} eventos criados`);

  // ── Inscrições de voluntários em eventos ──────────────────────────────────

  await Promise.all([
    // Ana → Hackathon (tem Desenvolvimento Web)
    prisma.eventVolunteer.upsert({
      where: { eventId_userId: { eventId: 'event3', userId: 'user-vol1' } },
      update: {},
      create: { eventId: 'event3', userId: 'user-vol1' },
    }),
    // Ana → Workshop (tem Desenvolvimento Web)
    prisma.eventVolunteer.upsert({
      where: { eventId_userId: { eventId: 'event7', userId: 'user-vol1' } },
      update: {},
      create: { eventId: 'event7', userId: 'user-vol1' },
    }),
    // Bruno → Campanha de Saúde (tem Primeiros Socorros)
    prisma.eventVolunteer.upsert({
      where: { eventId_userId: { eventId: 'event4', userId: 'user-vol2' } },
      update: {},
      create: { eventId: 'event4', userId: 'user-vol2' },
    }),
    // Carla → Limpeza da Praia (tem Educação Ambiental)
    prisma.eventVolunteer.upsert({
      where: { eventId_userId: { eventId: 'event6', userId: 'user-vol3' } },
      update: {},
      create: { eventId: 'event6', userId: 'user-vol3' },
    }),
    // Carla → Plantio de Mudas (tem Educação Ambiental)
    prisma.eventVolunteer.upsert({
      where: { eventId_userId: { eventId: 'event2', userId: 'user-vol3' } },
      update: {},
      create: { eventId: 'event2', userId: 'user-vol3' },
    }),
    // Diego → Campanha de Saúde (tem Enfermagem)
    prisma.eventVolunteer.upsert({
      where: { eventId_userId: { eventId: 'event4', userId: 'user-vol4' } },
      update: {},
      create: { eventId: 'event4', userId: 'user-vol4' },
    }),
    // Elena → Aulas de Reforço (tem Reforço Escolar)
    prisma.eventVolunteer.upsert({
      where: { eventId_userId: { eventId: 'event5', userId: 'user-vol5' } },
      update: {},
      create: { eventId: 'event5', userId: 'user-vol5' },
    }),
  ]);
  console.log('✔ Inscrições de voluntários criadas');

  // ── Resumo ────────────────────────────────────────────────────────────────

  console.log('\n📋 Credenciais de acesso:');
  console.log('  Admin  → admin@helpy.com          / admin123');
  console.log('  ONGs   → contato@maosunidas.org   / senha123');
  console.log('           contato@verdefuturo.org  / senha123');
  console.log('           contato@codigolivre.org  / senha123');
  console.log('           contato@saudeparatodos.org / senha123');
  console.log('           contato@sabermais.org    / senha123');
  console.log('  Vols   → ana.souza@email.com      / senha123');
  console.log('           bruno.lima@email.com     / senha123');
  console.log('           carla.mendes@email.com   / senha123');
  console.log('           diego.santos@email.com   / senha123');
  console.log('           elena.ferreira@email.com / senha123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
