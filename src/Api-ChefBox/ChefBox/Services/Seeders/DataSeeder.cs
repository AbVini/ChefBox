using ChefBox.Configurations;
using ChefBox.Models;
using ChefBox.Models.Enums;
using Microsoft.Extensions.Options;
using MongoDB.Bson;
using MongoDB.Driver;

namespace ChefBox.Services.Seeders
{
    public class DataSeeder
    {
        private readonly IMongoCollection<User> _userCollection;
        private readonly IMongoCollection<Dish> _dishCollection;
        private readonly IMongoCollection<Order> _orderCollection;
        private readonly IMongoCollection<Notification> _notificationCollection;
        private readonly IMongoCollection<OperatingHours> _operatingHoursCollection;
        private readonly IMongoCollection<SpecialOffer> _specialOfferCollection;

        public DataSeeder(IOptions<MongoDbSettings> settings)
        {
            var client = new MongoClient(settings.Value.ConnectionString);
            var db = client.GetDatabase(settings.Value.DatabaseName);
            _userCollection = db.GetCollection<User>("User");
            _dishCollection = db.GetCollection<Dish>("Dish");
            _orderCollection = db.GetCollection<Order>("Order");
            _notificationCollection = db.GetCollection<Notification>("Notification");
            _operatingHoursCollection = db.GetCollection<OperatingHours>("OperatingHours");
            _specialOfferCollection = db.GetCollection<SpecialOffer>("SpecialOffer");
        }

        public async Task SeedAll()
        {
            await SeedUsers();
            await SeedDishes();
            await SeedOrders();
            await SeedNotifications();
            await SeedOperatingHours();
            await SeedAdditionalReviews();
            await SeedSpecialOffers();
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
                    Address = "Rua dos Tupis, 258 - Centro",
                    City = "Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Carlos Roberto da Silva Júnior",
                    Email = "carlos@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CUSTOMER",
                    Address = "Av. Afonso Pena, 1500 - Centro",
                    City = "Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Guilherme Radicchi Campos Lobato de Almeida",
                    Email = "guilherme@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CUSTOMER",
                    Address = "Rua Grão Pará, 85 - Santa Efigênia",
                    City = "Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Laura Lanna Brandão",
                    Email = "laura@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CUSTOMER",
                    Address = "Av. do Contorno, 6061 - Savassi",
                    City = "Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Rodolfo Iannazzo Querino da Silva",
                    Email = "rodolfo@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CUSTOMER",
                    Address = "Av. Brasil, 1666 - Funcionários",
                    City = "Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Thiago Pires Alves de Castro",
                    Email = "thiago@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CUSTOMER",
                    Address = "Rua Sergipe, 1100 - Savassi",
                    City = "Belo Horizonte",
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new User
                {
                    Name = "Leonardo Vilela Cardoso",
                    Email = "leonardo@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CHEF",
                    Address = "Rua Rio Grande do Sul, 780 - Santo Agostinho",
                    City = "Belo Horizonte",
                    About = "Chef especializado em culinária mineira contemporânea com mais de 15 anos de experiência. Formado pela Escola de Gastronomia de Belo Horizonte, busco trazer o melhor da comida caseira com um toque gourmet.",
                    FoodType = FoodType.BRAZILIAN,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow,
                    PaymentInfo = new List<PaymentInfo>
                    {
                        new PaymentInfo
                        {
                            PaymentType = PaymentType.PIX,
                            PaymentKey = "12345678910"
                        }
                    }
                },
                new User
                {
                    Name = "Mariana Oliveira Santos",
                    Email = "mariana@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CHEF",
                    Address = "Rua Pernambuco, 450 - Funcionários",
                    City = "Belo Horizonte",
                    About = "Chef especializada em culinária saudável e funcional. Apaixonada por criar pratos que combinam sabor e nutrição.",
                    FoodType = FoodType.HEALTHY,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow,
                    PaymentInfo = new List<PaymentInfo>
                    {
                        new PaymentInfo
                        {
                            PaymentType = PaymentType.PIX,
                            PaymentKey = "mariana@chefbox.com.br"
                        }
                    }
                },
                new User
                {
                    Name = "João Pedro Almeida",
                    Email = "joao@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CHEF",
                    Address = "Av. Amazonas, 1200 - Centro",
                    City = "Belo Horizonte",
                    About = "Chef com foco em pratos veganos criativos e sustentáveis. Busca transformar ingredientes simples em experiências gastronômicas únicas.",
                    FoodType = FoodType.VEGAN,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow,
                    PaymentInfo = new List<PaymentInfo>
                    {
                        new PaymentInfo
                        {
                            PaymentType = PaymentType.PIX,
                            PaymentKey = "amz123456"
                        }
                    }
                },
                new User
                {
                    Name = "Fernanda Costa Lima",
                    Email = "fernanda@chefbox.com.br",
                    Password = BCrypt.Net.BCrypt.HashPassword("12345678"),
                    Type = "CHEF",
                    Address = "Rua Curitiba, 980 - Lourdes",
                    City = "Belo Horizonte",
                    About = "Chef vegetariana com mais de 10 anos de experiência. Especialista em pratos que destacam o sabor natural dos vegetais.",
                    FoodType = FoodType.VEGETARIAN,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow,
                    PaymentInfo = new List<PaymentInfo>
                    {
                        new PaymentInfo
                        {
                            PaymentType = PaymentType.PIX,
                            PaymentKey = "494324884248"
                        }
                    }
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

            var chef = new
            {
                Id = chefs.FirstOrDefault(u => u.Name == "Leonardo Vilela Cardoso")?.Id,
                Name = "Leonardo Vilela Cardoso",
                FoodType = FoodType.BRAZILIAN
            };
            if (chef != null)
            {
                dishes.AddRange(new List<Dish>
                {
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 1,
                        Name = "Feijoada Tradicional Mineira",
                        FoodType = FoodType.BRAZILIAN,
                        Description = "Feijoada completa com todas as carnes (costela, lombo, linguiça, paio e carne seca), acompanha arroz branco, couve refogada, farofa, laranja e molho de pimenta caseiro.",
                        Price = 38.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2022/09/feijoada-facil-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 2,
                        Name = "Tropeiro Especial",
                        FoodType = FoodType.BRAZILIAN,
                        Description = "Feijão tropeiro preparado com feijão de corda, bacon, linguiça, torresmo, couve, farinha e ovos. Acompanha arroz branco, vinagrete e bisteca suína grelhada.",
                        Price = 35.50m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2024/11/receita-de-feijao-tropeiro-perfeito-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 3,
                        Name = "Frango com Quiabo",
                        FoodType = FoodType.BRAZILIAN,
                        Description = "Frango caipira cozido com quiabo na panela de barro, temperado com alho, cebola e cheiro verde. Acompanha angu, arroz branco e tutu de feijão.",
                        Price = 32.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2022/11/Frango-com-quiabo-mineiro-Conheca-Minas-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 4,
                        Name = "Galinhada Caipira",
                        FoodType = FoodType.BRAZILIAN,
                        Description = "Arroz preparado com frango caipira, açafrão, pimentão, cenoura e ervilhas. Acompanha tutu de feijão e salada de tomate com cebola roxa.",
                        Price = 29.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2024/05/galinha-caipira-com-pirao-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 5,
                        Name = "Picadinho de Carne com Legumes",
                        FoodType = FoodType.BRAZILIAN,
                        Description = "Cubos de carne bovina refogados com batata, cenoura, abobrinha e chuchu. Acompanha arroz branco e farofa de ovos.",
                        Price = 27.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2022/10/Picadinho-de-carne-com-legumes-A-Arquiteta-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 6,
                        Name = "Moqueca de Peixe",
                        FoodType = FoodType.BRAZILIAN,
                        Description = "Moqueca de tilápia fresca preparada com leite de coco, pimentões, tomate e coentro. Acompanha arroz branco, pirão e farofa de dendê.",
                        Price = 42.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2025/03/moqueca-de-peixe-para-10-pessoas-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 7,
                        Name = "Escondidinho de Carne Seca",
                        FoodType = FoodType.BRAZILIAN,
                        Description = "Camadas de purê de mandioca e carne seca desfiada refogada com cebola caramelizada. Finalizado com queijo minas gratinado.",
                        Price = 36.50m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2023/06/Escondidinho-de-carne-seca-com-macaxeira-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 8,
                        Name = "Opção Fitness - Frango com Batata Doce",
                        FoodType = FoodType.HEALTHY,
                        Description = "Peito de frango grelhado com ervas finas, acompanha batata doce assada, brócolis no vapor e ovos cozidos. Ideal para quem busca refeição balanceada e rica em proteínas.",
                        Price = 31.90m,
                        ImageUrl = "https://minhasreceitinhas.com.br/wp-content/uploads/2017/03/Depositphotos_130912744_m-2015-300x300.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 9,
                        Name = "Salada de Quinoa com Frango",
                        FoodType = FoodType.HEALTHY,
                        Description = "Salada leve e nutritiva com quinoa, peito de frango grelhado, tomate-cereja, pepino e molho de limão.",
                        Price = 28.90m,
                        ImageUrl = "https://assets.unileversolutions.com/recipes-v3/36176-default.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 10,
                        Name = "Arroz Integral com Legumes e Peito de Frango",
                        FoodType = FoodType.HEALTHY,
                        Description = "Marmita saudável com arroz integral, legumes no vapor e peito de frango grelhado.",
                        Price = 26.90m,
                        ImageUrl = "https://sabores-new.s3.amazonaws.com/public/2024/11/arroz-integral-com-frango-e-legumes.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 11,
                        Name = "Curry de Grão-de-Bico",
                        FoodType = FoodType.VEGAN,
                        Description = "Curry vegano preparado com grão-de-bico, leite de coco, batata-doce e especiarias indianas. Acompanha arroz basmati.",
                        Price = 30.90m,
                        ImageUrl = "https://nazareuniluz.org.br/wp-content/uploads/2023/08/institucional-blog-receitas-curry-de-grao-de-bico.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 12,
                        Name = "Espaguete de Abobrinha ao Pesto",
                        FoodType = FoodType.VEGAN,
                        Description = "Espaguete de abobrinha com molho pesto vegano, feito com manjericão, castanhas e azeite de oliva.",
                        Price = 25.90m,
                        ImageUrl = "https://cdn.awsli.com.br/2500x2500/311/311570/produto/97828538/dd79bfc595.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 13,
                        Name = "Lasanha de Berinjela",
                        FoodType = FoodType.VEGETARIAN,
                        Description = "Lasanha feita com camadas de berinjela grelhada, molho de tomate caseiro e queijo gratinado.",
                        Price = 32.90m,
                        ImageUrl = "https://diariodonordeste.verdesmares.com.br/image/contentid/policy:1.3266933:1660340092/Lasanha%20de%20Berinjela.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish
                    {
                        ChefId = chef.Id,
                        DishNumber = 14,
                        Name = "Panqueca de Espinafre com Ricota",
                        FoodType = FoodType.VEGETARIAN,
                        Description = "Panqueca recheada com espinafre e ricota, servida com molho de tomate fresco.",
                        Price = 27.90m,
                        ImageUrl = "https://blog.biglar.com.br/wp-content/uploads/2023/09/iStock-119446439.jpg",
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish {
                        Id = ObjectId.GenerateNewId().ToString(),
                        ChefId = ObjectId.GenerateNewId().ToString(),
                        DishNumber = 15,
                        Name = "Cheeseburger Gourmet",
                        FoodType = FoodType.HEALTHY,
                        Description = "Hambúrguer artesanal com queijo cheddar e bacon.",
                        Price = 29.99m,
                        ImageUrl = "https://example.com/images/cheeseburger-gourmet.jpg",
                        SpecialOffer = new SpecialOffer
                        {
                            Id = ObjectId.GenerateNewId().ToString(),
                            ChefId = ObjectId.GenerateNewId().ToString(),
                            DishId = ObjectId.GenerateNewId().ToString(),
                            NewPrice = 24.99m,
                            ExpiresAt = DateTime.UtcNow.AddDays(3)
                        },
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish {
                        Id = ObjectId.GenerateNewId().ToString(),
                        ChefId = ObjectId.GenerateNewId().ToString(),
                        DishNumber = 16,
                        Name = "Pizza Margherita",
                        FoodType = FoodType.HEALTHY,
                        Description = "Pizza com molho de tomate, mussarela e manjericão.",
                        Price = 39.99m,
                        ImageUrl = "https://example.com/images/pizza-margherita.jpg",
                        SpecialOffer = new SpecialOffer
                        {
                            Id = ObjectId.GenerateNewId().ToString(),
                            ChefId = ObjectId.GenerateNewId().ToString(),
                            DishId = ObjectId.GenerateNewId().ToString(),
                            NewPrice = 34.99m,
                            ExpiresAt = DateTime.UtcNow.AddDays(3)
                        },
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish {
                        Id = ObjectId.GenerateNewId().ToString(),
                        ChefId = ObjectId.GenerateNewId().ToString(),
                        DishNumber = 17,
                        Name = "Sushi Variado",
                        FoodType = FoodType.HEALTHY,
                        Description = "Seleção de sushis frescos e sashimis.",
                        Price = 49.99m,
                        ImageUrl = "https://example.com/images/sushi-variado.jpg",
                        SpecialOffer = new SpecialOffer
                        {
                            Id = ObjectId.GenerateNewId().ToString(),
                            ChefId = ObjectId.GenerateNewId().ToString(),
                            DishId = ObjectId.GenerateNewId().ToString(),
                            NewPrice = 44.99m,
                            ExpiresAt = DateTime.UtcNow.AddDays(3)
                        },
                        CreatedAt = DateTime.UtcNow,
                        UpdatedAt = DateTime.UtcNow
                    },
                    new Dish {
                        Id = ObjectId.GenerateNewId().ToString(),
                        ChefId = ObjectId.GenerateNewId().ToString(),
                        DishNumber = 18,
                        Name = "Salada Caesar",
                        FoodType = FoodType.HEALTHY,
                        Description = "Salada com alface romana, croutons e molho Caesar.",
                        Price = 19.99m,
                        ImageUrl = "https://example.com/images/salada-caesar.jpg",
                        SpecialOffer = new SpecialOffer
                        {
                            Id = ObjectId.GenerateNewId().ToString(),
                            ChefId = ObjectId.GenerateNewId().ToString(),
                            DishId = ObjectId.GenerateNewId().ToString(),
                            NewPrice = 14.99m,
                            ExpiresAt = DateTime.UtcNow.AddDays(3)
                        },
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

        public async Task SeedOrders()
        {
            if (await _orderCollection.CountDocumentsAsync(FilterDefinition<Order>.Empty) > 0)
            {
                return;
            }

            var users = await _userCollection.Find(u => u.Type == "CUSTOMER").ToListAsync();
            var chefs = await _userCollection.Find(u => u.Type == "CHEF").ToListAsync();
            var dishes = await _dishCollection.Find(FilterDefinition<Dish>.Empty).ToListAsync();

            if (users.Count == 0 || chefs.Count == 0 || dishes.Count == 0)
            {
                return;
            }

            var orders = new List<Order>
            {
                // Pending Order
                new Order
                {
                    CustomerId = users[0].Id,
                    CustomerName = users[0].Name,
                    CustomerAddress = users[0].Address,
                    OrderNumber = 1,
                    ChefId = chefs[0].Id,
                    Items = new List<OrderItem>
                    {
                        new OrderItem { DishId = dishes[0].Id, DishName = dishes[0].Name, Quantity = 2 },
                        new OrderItem { DishId = dishes[1].Id, DishName = dishes[1].Name, Quantity = 1 }
                    },
                    TotalPrice = 113.30m,
                    Status = OrderStatus.PENDING,
                    CreatedAt = DateTime.UtcNow.AddMinutes(-120),
                    UpdatedAt = DateTime.UtcNow.AddMinutes(-120)
                },
                
                // Accepted Order
                new Order
                {
                    CustomerId = users[1].Id,
                    CustomerName = users[1].Name,
                    CustomerAddress = users[1].Address,
                    OrderNumber = 2,
                    ChefId = chefs[1].Id,
                    Items = new List<OrderItem>
                    {
                        new OrderItem { DishId = dishes[2].Id, DishName = dishes[2].Name, Quantity = 1 },
                        new OrderItem { DishId = dishes[3].Id, DishName = dishes[3].Name, Quantity = 3 }
                    },
                    TotalPrice = 122.60m,
                    Status = OrderStatus.ACCEPTED,
                    CreatedAt = DateTime.UtcNow.AddMinutes(-90),
                    UpdatedAt = DateTime.UtcNow.AddMinutes(-80)
                },
                
                // Rejected Order
                new Order
                {
                    CustomerId = users[2].Id,
                    CustomerName = users[2].Name,
                    CustomerAddress = users[2].Address,
                    OrderNumber = 3,
                    ChefId = chefs[2].Id,
                    Items = new List<OrderItem>
                    {
                        new OrderItem { DishId = dishes[4].Id, DishName = dishes[4].Name, Quantity = 2 }
                    },
                    TotalPrice = 55.80m,
                    Status = OrderStatus.REJECTED,
                    CreatedAt = DateTime.UtcNow.AddMinutes(-75),
                    UpdatedAt = DateTime.UtcNow.AddMinutes(-70),
                },
                
                // Out for Delivery Order
                new Order
                {
                    CustomerId = users[3].Id,
                    CustomerName = users[3].Name,
                    CustomerAddress = users[3].Address,
                    OrderNumber = 4,
                    ChefId = chefs[0].Id,
                    Items = new List<OrderItem>
                    {
                        new OrderItem { DishId = dishes[5].Id, DishName = dishes[5].Name, Quantity = 1 },
                        new OrderItem { DishId = dishes[6].Id, DishName = dishes[6].Name, Quantity = 1 }
                    },
                    TotalPrice = 79.40m,
                    Status = OrderStatus.OUT_FOR_DELIVERY,
                    CreatedAt = DateTime.UtcNow.AddMinutes(-60),
                    UpdatedAt = DateTime.UtcNow.AddMinutes(-30)
                },
                
                // Delivered Order with Review
                new Order
                {
                    CustomerId = users[4].Id,
                    CustomerName = users[4].Name,
                    CustomerAddress = users[4].Address,
                    OrderNumber = 5,
                    ChefId = chefs[1].Id,
                    Items = new List<OrderItem>
                    {
                        new OrderItem { DishId = dishes[7].Id, DishName = dishes[7].Name, Quantity = 2 },
                        new OrderItem { DishId = dishes[8].Id, DishName = dishes[8].Name, Quantity = 1 }
                    },
                    TotalPrice = 92.70m,
                    Status = OrderStatus.DELIVERED,
                    CreatedAt = DateTime.UtcNow.AddHours(-3),
                    UpdatedAt = DateTime.UtcNow.AddHours(-2),
                    Reviews = new List<Review>
                    {
                        new Review
                        {
                            CustomerId = users[4].Id,
                            Rating = ReviewRating.FIVE,
                            Comment = "A comida estava deliciosa, super recomendo!",
                            CreatedAt = DateTime.UtcNow.AddHours(-1)
                        }
                    }
                },
                
                // Delivered Order with Average Review
                new Order
                {
                    CustomerId = users[5].Id,
                    CustomerName = users[5].Name,
                    CustomerAddress = users[5].Address,
                    OrderNumber = 6,
                    ChefId = chefs[2].Id,
                    Items = new List<OrderItem>
                    {
                        new OrderItem { DishId = dishes[9].Id, DishName = dishes[9].Name, Quantity = 1 },
                        new OrderItem { DishId = dishes[10].Id, DishName = dishes[10].Name, Quantity = 1 }
                    },
                    TotalPrice = 57.80m,
                    Status = OrderStatus.DELIVERED,
                    CreatedAt = DateTime.UtcNow.AddHours(-5),
                    UpdatedAt = DateTime.UtcNow.AddHours(-4),
                    Reviews = new List<Review>
                    {
                        new Review
                        {
                            CustomerId = users[5].Id,
                            Rating = ReviewRating.THREE,
                            Comment = "A comida estava boa, mas chegou um pouco fria.",
                            CreatedAt = DateTime.UtcNow.AddHours(-3)
                        }
                    }
                },
                
                // Order with Special Offer Item
                new Order
                {
                    CustomerId = users[0].Id,
                    CustomerName = users[0].Name,
                    CustomerAddress = users[0].Address,
                    OrderNumber = 7,
                    ChefId = chefs[0].Id,
                    Items = new List<OrderItem>
                    {
                        new OrderItem { DishId = dishes[14].Id, DishName = dishes[14].Name, Quantity = 2 }
                    },
                    TotalPrice = 49.98m, // Calculated based on special offer price
                    Status = OrderStatus.ACCEPTED,
                    CreatedAt = DateTime.UtcNow.AddHours(-1),
                    UpdatedAt = DateTime.UtcNow.AddMinutes(-50)
                }
            };

            await _orderCollection.InsertManyAsync(orders);
        }

        public async Task SeedNotifications()
        {
            if (await _notificationCollection.CountDocumentsAsync(FilterDefinition<Notification>.Empty) > 0)
            {
                return;
            }

            var users = await _userCollection.Find(u => true).ToListAsync();
            var orders = await _orderCollection.Find(FilterDefinition<Order>.Empty).ToListAsync();

            if (users.Count == 0 || orders.Count == 0)
            {
                return;
            }

            var notifications = new List<Notification>
            {
                // New order notification for chef
                new Notification
                {
                    UserId = orders[0].ChefId,
                    NotificationNumber = 1,
                    OrderId = orders[0].Id,
                    Message = "Novo pedido recebido!",
                    Type = "NEW_ORDER",
                    IsRead = false,
                    CreatedAt = orders[0].CreatedAt
                },
                
                // Order accepted notification for customer
                new Notification
                {
                    UserId = orders[1].CustomerId,
                    NotificationNumber = 2,
                    OrderId = orders[1].Id,
                    Message = "Seu pedido foi aceito e está sendo preparado",
                    Type = "ORDER_UPDATE",
                    IsRead = true,
                    CreatedAt = orders[1].UpdatedAt
                },
                
                // Order rejected notification for customer
                new Notification
                {
                    UserId = orders[2].CustomerId,
                    NotificationNumber = 3,
                    OrderId = orders[2].Id,
                    Message = "Seu pedido foi rejeitado. Motivo: Ingredientes não disponíveis para este prato no momento.",
                    Type = "ORDER_UPDATE",
                    IsRead = false,
                    CreatedAt = orders[2].UpdatedAt
                },
                
                // Out for delivery notification for customer
                new Notification
                {
                    UserId = orders[3].CustomerId,
                    NotificationNumber = 4,
                    OrderId = orders[3].Id,
                    Message = "Seu pedido saiu para a entrega. Aguarde!",
                    Type = "ORDER_UPDATE",
                    IsRead = true,
                    CreatedAt = orders[3].UpdatedAt
                },
                
                // Delivered notification for customer
                new Notification
                {
                    UserId = orders[4].CustomerId,
                    NotificationNumber = 5,
                    OrderId = orders[4].Id,
                    Message = "Entrega realizada! Não se esqueça de avaliar o pedido!",
                    Type = "ORDER_UPDATE",
                    IsRead = true,
                    CreatedAt = orders[4].UpdatedAt
                },
                
                // Delivered notification for chef
                new Notification
                {
                    UserId = orders[4].ChefId,
                    NotificationNumber = 6,
                    OrderId = orders[4].Id,
                    Message = "Pedido entregue com sucesso!",
                    Type = "ORDER_UPDATE",
                    IsRead = false,
                    CreatedAt = orders[4].UpdatedAt
                },
                
                // Special offer notification for all customers
                new Notification
                {
                    UserId = users.First(u => u.Type == "CUSTOMER").Id,
                    NotificationNumber = 7,
                    OrderId = string.Empty,
                    Message = "Novas ofertas especiais disponíveis! Confira os pratos com desconto.",
                    Type = "SPECIAL_OFFER",
                    IsRead = false,
                    CreatedAt = DateTime.UtcNow.AddHours(-6)
                },
                
                // Review thank you notification for chef
                new Notification
                {
                    UserId = orders[4].ChefId,
                    NotificationNumber = 8,
                    OrderId = orders[4].Id,
                    Message = "Você recebeu uma nova avaliação de 5 estrelas!",
                    Type = "REVIEW",
                    IsRead = true,
                    CreatedAt = orders[4].Reviews.First().CreatedAt.AddMinutes(5)
                },
                
                // New order with special item notification for chef
                new Notification
                {
                    UserId = orders[6].ChefId,
                    NotificationNumber = 9,
                    OrderId = orders[6].Id,
                    Message = "Novo pedido recebido com item em promoção!",
                    Type = "NEW_ORDER",
                    IsRead = false,
                    CreatedAt = orders[6].CreatedAt
                }
            };

            await _notificationCollection.InsertManyAsync(notifications);
        }

        public async Task SeedOperatingHours()
        {
            if (await _operatingHoursCollection.CountDocumentsAsync(FilterDefinition<OperatingHours>.Empty) > 0)
            {
                return;
            }

            var operatingHours = new List<OperatingHours>
            {
                new OperatingHours
                {
                    Id = ObjectId.GenerateNewId().ToString(),
                    DayOfWeek = DayOfWeek.Monday,
                    OpeningTime = new TimeSpan(11, 0, 0),
                    ClosingTime = new TimeSpan(22, 0, 0)
                },
                new OperatingHours
                {
                    Id = ObjectId.GenerateNewId().ToString(),
                    DayOfWeek = DayOfWeek.Tuesday,
                    OpeningTime = new TimeSpan(11, 0, 0),
                    ClosingTime = new TimeSpan(22, 0, 0)
                },
                new OperatingHours
                {
                    Id = ObjectId.GenerateNewId().ToString(),
                    DayOfWeek = DayOfWeek.Wednesday,
                    OpeningTime = new TimeSpan(11, 0, 0),
                    ClosingTime = new TimeSpan(22, 0, 0)
                },
                new OperatingHours
                {
                    Id = ObjectId.GenerateNewId().ToString(),
                    DayOfWeek = DayOfWeek.Thursday,
                    OpeningTime = new TimeSpan(11, 0, 0),
                    ClosingTime = new TimeSpan(22, 0, 0)
                },
                new OperatingHours
                {
                    Id = ObjectId.GenerateNewId().ToString(),
                    DayOfWeek = DayOfWeek.Friday,
                    OpeningTime = new TimeSpan(11, 0, 0),
                    ClosingTime = new TimeSpan(23, 0, 0)
                },
                new OperatingHours
                {
                    Id = ObjectId.GenerateNewId().ToString(),
                    DayOfWeek = DayOfWeek.Saturday,
                    OpeningTime = new TimeSpan(11, 0, 0),
                    ClosingTime = new TimeSpan(23, 0, 0)
                },
                new OperatingHours
                {
                    Id = ObjectId.GenerateNewId().ToString(),
                    DayOfWeek = DayOfWeek.Sunday,
                    OpeningTime = new TimeSpan(11, 0, 0),
                    ClosingTime = new TimeSpan(22, 0, 0)
                }
            };

            await _operatingHoursCollection.InsertManyAsync(operatingHours);
        }

        public async Task SeedAdditionalReviews()
        {
            var orders = await _orderCollection.Find(o => o.Status == OrderStatus.DELIVERED && o.Reviews.Count == 0).ToListAsync();
            var users = await _userCollection.Find(u => u.Type == "CUSTOMER").ToListAsync();

            if (orders.Count == 0 || users.Count == 0)
            {
                return;
            }

            var random = new Random();
            var reviewComments = new[]
            {
                "Comida excelente, muito saborosa!",
                "Entrega rápida e comida quente.",
                "Superou minhas expectativas!",
                "Muito bom, recomendo!",
                "Qualidade excepcional dos ingredientes.",
                "Chef muito talentoso, pratos deliciosos.",
                "Porções generosas e bem preparadas.",
                "Atendimento nota 10!",
                "Comida caseira de primeira qualidade.",
                "Vou pedir novamente com certeza!"
            };

            foreach (var order in orders)
            {
                var customer = users[random.Next(users.Count)];
                var review = new Review
                {
                    CustomerId = customer.Id,
                    Rating = (ReviewRating)random.Next(1, 6),
                    Comment = reviewComments[random.Next(reviewComments.Length)],
                    CreatedAt = order.CreatedAt.AddHours(random.Next(1, 24))
                };

                var update = Builders<Order>.Update.Push(o => o.Reviews, review);
                await _orderCollection.UpdateOneAsync(o => o.Id == order.Id, update);
            }
        }

        public async Task SeedSpecialOffers()
        {
            var dishes = await _dishCollection.Find(d => d.SpecialOffer == null).ToListAsync();
            var chefs = await _userCollection.Find(u => u.Type == "CHEF").ToListAsync();

            if (dishes.Count == 0 || chefs.Count == 0)
            {
                return;
            }

            var random = new Random();
            var specialOffers = new List<SpecialOffer>();

            // Criar ofertas especiais para alguns pratos
            foreach (var dish in dishes.Take(5)) // Criar ofertas para 5 pratos aleatórios
            {
                var chef = chefs[random.Next(chefs.Count)];
                var discount = random.Next(10, 31); // Desconto entre 10% e 30%
                var newPrice = Math.Round(dish.Price * (1 - discount / 100.0m), 2);

                var specialOffer = new SpecialOffer
                {
                    ChefId = chef.Id,
                    DishId = dish.Id,
                    NewPrice = newPrice,
                    ExpiresAt = DateTime.UtcNow.AddDays(random.Next(1, 8)) // Expira em 1-7 dias
                };

                // Salvar a oferta especial na collection SpecialOffer
                await _specialOfferCollection.InsertOneAsync(specialOffer);

                // Atualizar o prato com a referência da oferta especial
                var update = Builders<Dish>.Update
                    .Set(d => d.SpecialOffer, specialOffer)
                    .Set(d => d.UpdatedAt, DateTime.UtcNow);

                await _dishCollection.UpdateOneAsync(d => d.Id == dish.Id, update);
            }
        }
    }
}