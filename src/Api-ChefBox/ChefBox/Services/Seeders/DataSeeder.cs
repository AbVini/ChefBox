using ChefBox.Configurations;
using ChefBox.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ChefBox.Services.Seeders
{
    public class DataSeeder
    {
        private readonly IMongoCollection<User> _userCollection;
        private readonly IMongoCollection<Dish> _dishCollection;

        public DataSeeder(IOptions<MongoDbSettings> settings)
        {
            var client = new MongoClient(settings.Value.ConnectionString);
            var db = client.GetDatabase(settings.Value.DatabaseName);
            _userCollection = db.GetCollection<User>("User");
            _dishCollection = db.GetCollection<Dish>("Dish");
        }

        public async Task SeedAll()
        {
            await SeedUsers();
            await SeedDishes();
        }

        public async Task SeedUsers()
        {
            if (await _userCollection.CountDocumentsAsync(FilterDefinition<User>.Empty) > 0)
            {
                return;
            }

            var users = new List<User>
            {
                new User
                {
                    Name = "Abraão Vinicius Vicentini",
                    Email = "abraao@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CUSTOMER",
                    Address = "Rua dos Tupis, 258 - Centro, Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Carlos Roberto da Silva Júnior",
                    Email = "carlos@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CUSTOMER",
                    Address = "Av. Afonso Pena, 1500 - Centro, Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Guilherme Radicchi Campos Lobato de Almeida",
                    Email = "guilherme@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CUSTOMER",
                    Address = "Rua Grão Pará, 85 - Santa Efigênia, Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Laura Lanna Brandão",
                    Email = "laura@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CUSTOMER",
                    Address = "Av. do Contorno, 6061 - Savassi, Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Rodolfo Iannazzo Querino da Silva",
                    Email = "rodolfo@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CUSTOMER",
                    Address = "Av. Brasil, 1666 - Funcionários, Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Thiago Pires Alves de Castro",
                    Email = "thiago@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CUSTOMER",
                    Address = "Rua Sergipe, 1100 - Savassi, Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Leonardo Vilela Cardoso",
                    Email = "leonardo@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CHEF",
                    Address = "Rua Rio Grande do Sul, 780 - Santo Agostinho, Belo Horizonte",
                    About = "Chef especializado em culinária mineira contemporânea com mais de 15 anos de experiência. Formado pela Escola de Gastronomia de Belo Horizonte, busco trazer o melhor da comida caseira com um toque gourmet.",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                }
            };

            await _userCollection.InsertManyAsync(users);
        }

        public async Task SeedDishes()
        {
            if (await _dishCollection.CountDocumentsAsync(FilterDefinition<Dish>.Empty) > 0)
            {
                return;
            }

            var chefs = await _userCollection.Find(u => u.Type == "CHEF").ToListAsync();
            if (chefs.Count == 0)
            {
                return;
            }

            var dishes = new List<Dish>();

            var chef = chefs.FirstOrDefault(c => c.Email == "leonardo@chefbox.com.br");
            if (chef != null)
            {
                dishes.AddRange(new List<Dish>
                {
                    new Dish
                    {
                        ChefId = chef.Id,
                        Name = "Feijoada Tradicional Mineira",
                        Description = "Feijoada completa com todas as carnes (costela, lombo, linguiça, paio e carne seca), acompanha arroz branco, couve refogada, farofa, laranja e molho de pimenta caseiro.",
                        Price = 38.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2022/09/feijoada-facil-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        Name = "Tropeiro Especial",
                        Description = "Feijão tropeiro preparado com feijão de corda, bacon, linguiça, torresmo, couve, farinha e ovos. Acompanha arroz branco, vinagrete e bisteca suína grelhada.",
                        Price = 35.50m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2024/11/receita-de-feijao-tropeiro-perfeito-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        Name = "Frango com Quiabo",
                        Description = "Frango caipira cozido com quiabo na panela de barro, temperado com alho, cebola e cheiro verde. Acompanha angu, arroz branco e tutu de feijão.",
                        Price = 32.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2022/11/Frango-com-quiabo-mineiro-Conheca-Minas-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        Name = "Galinhada Caipira",
                        Description = "Arroz preparado com frango caipira, açafrão, pimentão, cenoura e ervilhas. Acompanha tutu de feijão e salada de tomate com cebola roxa.",
                        Price = 29.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2024/05/galinha-caipira-com-pirao-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        Name = "Picadinho de Carne com Legumes",
                        Description = "Cubos de carne bovina refogados com batata, cenoura, abobrinha e chuchu. Acompanha arroz branco e farofa de ovos.",
                        Price = 27.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2022/10/Picadinho-de-carne-com-legumes-A-Arquiteta-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        Name = "Moqueca de Peixe",
                        Description = "Moqueca de tilápia fresca preparada com leite de coco, pimentões, tomate e coentro. Acompanha arroz branco, pirão e farofa de dendê.",
                        Price = 42.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2025/03/moqueca-de-peixe-para-10-pessoas-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        Name = "Escondidinho de Carne Seca",
                        Description = "Camadas de purê de mandioca e carne seca desfiada refogada com cebola caramelizada. Finalizado com queijo minas gratinado.",
                        Price = 36.50m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2023/06/Escondidinho-de-carne-seca-com-macaxeira-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        Name = "Opção Fitness - Frango com Batata Doce",
                        Description = "Peito de frango grelhado com ervas finas, acompanha batata doce assada, brócolis no vapor e ovos cozidos. Ideal para quem busca refeição balanceada e rica em proteínas.",
                        Price = 31.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2017/03/Depositphotos_130912744_m-2015-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    }
                });
            }

            if (dishes.Any())
            {
                await _dishCollection.InsertManyAsync(dishes);
            }
        }
    }
}