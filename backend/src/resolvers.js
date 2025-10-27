module.exports = {
  Query: {
    users: async (_, __, { prisma }) => {
      return prisma.user.findMany({ orderBy: { id: 'asc' } });
    },
    user: async (_, { id }, { prisma }) => {
      return prisma.user.findUnique({ where: { id } });
    },
  },

  Mutation: {
    createUser: async (_, { name, email, age }, { prisma }) => {
      return prisma.user.create({
        data: { name, email, age },
      });
    },

    updateUser: async (_, { id, name, email, age }, { prisma }) => {
      // Solo actualiza campos enviados
      const data = {};
      if (name !== undefined) data.name = name;
      if (email !== undefined) data.email = email;
      if (age !== undefined) data.age = age;

      return prisma.user.update({
        where: { id },
        data,
      });
    },

    deleteUser: async (_, { id }, { prisma }) => {
      return prisma.user.delete({ where: { id } });
    },
  },
};
