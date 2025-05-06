using ChefBox.BackgroundServices;
using ChefBox.Configurations;
using ChefBox.Hubs;
using ChefBox.Models;
using ChefBox.Services;
using ChefBox.Services.Auth;
using ChefBox.Services.Seeders;
using ChefBox.Services.Users;
using Microsoft.Extensions.Options;
using Microsoft.OpenApi.Models;
using MongoDB.Bson.Serialization;
using MongoDB.Driver;


var builder = WebApplication.CreateBuilder(args);

const string customCors = "_customCors";
CorsBuilderConfig.Apply(builder, customCors);

builder.Services.Configure<MongoDbSettings>(builder.Configuration.GetSection("CosmosDb"));
builder.Services.Configure<JwtSettings>(builder.Configuration.GetSection("Jwt"));
builder.Services.AddSingleton(provider => provider.GetRequiredService<IOptions<JwtSettings>>().Value);
BsonSerializer.RegisterSerializer(typeof(ChangeStreamDocument<Order>), new ChangeStreamDocumentSerializer<Order>(BsonSerializer.LookupSerializer<Order>()));

JwtBuilderConfig.Apply(builder);

builder.Services.AddSingleton<IMongoClient>(sp =>
{
    var settings = sp.GetRequiredService<IOptions<MongoDbSettings>>().Value;
    return new MongoClient(settings.ConnectionString);
});

builder.Services.AddSingleton(sp =>
{
    var client = sp.GetRequiredService<IMongoClient>();
    var settings = sp.GetRequiredService<IOptions<MongoDbSettings>>().Value;
    var database = client.GetDatabase(settings.DatabaseName);
    return database.GetCollection<Order>("Order");
});

builder.Services.AddSingleton<VersaoService>();
builder.Services.AddSingleton<UserService>();
builder.Services.AddSingleton<AuthService>();
builder.Services.AddSingleton<JwtService>();
builder.Services.AddSingleton<DishService>();
builder.Services.AddSingleton<DataSeeder>();
builder.Services.AddSingleton<OrderService>();
builder.Services.AddSingleton<SearchService>();
builder.Services.AddScoped<SpecialOfferService>();
builder.Services.AddSingleton<NotificationService>();
builder.Services.AddSingleton<AcceptanceService>();
builder.Services.AddSingleton<DashboardService>();
builder.Services.AddSingleton<DatabaseSequenceService>();
builder.Services.AddHostedService<NotificationBackgroundService>();
builder.Services.AddHostedService<ExpiredOfferCleanupService>();
builder.Services.AddSignalR();

builder.Services.AddSingleton<DatabaseInitializer>();

builder.Services.Configure<HostOptions>(options =>
{
    options.BackgroundServiceExceptionBehavior = BackgroundServiceExceptionBehavior.Ignore;
});

builder.Services.AddControllers();
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new System.Text.Json.Serialization.JsonStringEnumConverter());
    });
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c => { c.SwaggerDoc("v1", new OpenApiInfo { Title = "ChefBox API", Version = "v1" }); });

SwaggerBuilderConfig.Apply(builder);

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "ChefBox API v1"));
}

using (var scope = app.Services.CreateScope())
{
    var dbInitializer = scope.ServiceProvider.GetRequiredService<DatabaseInitializer>();
    await dbInitializer.InitializeAsync();
}

app.UseCors(customCors);
app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();
app.MapHub<NotificationHub>("/notificationHub");

app.Run();