import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Инициализация базы данных...');

  const hashedPassword = await bcrypt.hash('password123', 12);

  const user1 = await prisma.user.create({
    data: {
      email: 'john@example.com',
      password: hashedPassword,
      name: 'Джон Доу',
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'jane@example.com',
      password: hashedPassword,
      name: 'Джейн Смит',
    },
  });

  const recipe1 = await prisma.recipe.create({
    data: {
      title: 'Классическая Карбонара',
      description: 'Традиционное итальянское блюдо из пасты с яйцами, сыром и панчеттой',
      ingredients: [
        '400г спагетти',
        '200г панчетты',
        '4 крупных яйца',
        '100г сыра Пекорино Романо',
        'Черный перец',
        'Соль',
      ],
      instructions: [
        'Отварить спагетти в подсоленной воде',
        'Обжарить панчетту до хрустящего состояния',
        'Взбить яйца с тертым сыром',
        'Смешать горячую пасту с панчеттой',
        'Добавить яичную смесь без огня, быстро перемешивая',
        'Приправить черным перцем и подавать',
      ],
      prepTime: 15,
      cookTime: 20,
      servings: 4,
      difficulty: 'MEDIUM',
      cuisine: 'Итальянская',
      tags: ['паста', 'итальянская', 'ужин', 'традиционная'],
      authorId: user1.id,
    },
  });

  const recipe2 = await prisma.recipe.create({
    data: {
      title: 'Курица Тикка Масала',
      description: 'Нежное карри на томатной основе с маринованной курицей',
      ingredients: [
        '500г куриной грудки',
        '200мл йогурта',
        '400мл кокосового молока',
        '400г измельченных томатов',
        '2 луковицы',
        'Имбирь',
        'Чеснок',
        'Гарам масала',
        'Куркума',
        'Кумин',
      ],
      instructions: [
        'Замариновать курицу в йогурте со специями',
        'Обжарить курицу до готовности',
        'Обжарить лук, имбирь и чеснок',
        'Добавить томаты и специи',
        'Влить кокосовое молоко и тушить',
        'Добавить жареную курицу и готовить',
        'Подавать с рисом',
      ],
      prepTime: 30,
      cookTime: 45,
      servings: 6,
      difficulty: 'HARD',
      cuisine: 'Индийская',
      tags: ['курица', 'карри', 'индийская', 'острое', 'ужин'],
      authorId: user2.id,
    },
  });

  const recipe3 = await prisma.recipe.create({
    data: {
      title: 'Тост с Авокадо',
      description: 'Простой и полезный завтрак с авокадо на тосте',
      ingredients: [
        '2 кусочка хлеба',
        '1 спелый авокадо',
        'Соль',
        'Черный перец',
        'Лимонный сок',
        'Помидоры черри (по желанию)',
        'Сыр фета (по желанию)',
      ],
      instructions: [
        'Поджарить кусочки хлеба',
        'Размять авокадо с солью, перцем и лимонным соком',
        'Намазать авокадо на тост',
        'При желании добавить помидоры и фету',
        'Подавать немедленно',
      ],
      prepTime: 5,
      cookTime: 5,
      servings: 2,
      difficulty: 'EASY',
      cuisine: 'Современная',
      tags: ['завтрак', 'здоровое', 'быстро', 'вегетарианское'],
      authorId: user1.id,
    },
  });

  await prisma.rating.createMany({
    data: [
      {
        recipeId: recipe1.id,
        userId: user2.id,
        rating: 5,
        comment: 'Потрясающе! Как в Италии!',
      },
      {
        recipeId: recipe2.id,
        userId: user1.id,
        rating: 4,
        comment: 'Очень вкусно, но для меня слишком остро',
      },
      {
        recipeId: recipe3.id,
        userId: user2.id,
        rating: 5,
        comment: 'Идеально для быстрого завтрака',
      },
    ],
  });

  await prisma.recipeNote.createMany({
    data: [
      {
        recipeId: recipe1.id,
        userId: user1.id,
        note: 'Помнить использовать яйца комнатной температуры для лучшего смешивания',
      },
      {
        recipeId: recipe2.id,
        userId: user2.id,
        note: 'В следующий раз добавить больше гарам масалы для дополнительного вкуса',
      },
    ],
  });

  console.log('База данных успешно инициализирована!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
