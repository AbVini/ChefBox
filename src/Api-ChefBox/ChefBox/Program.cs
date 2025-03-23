using ChefBox.Configurations;
using ChefBox.Services;
using ChefBox.Services.Auth;
using ChefBox.Services.Seeders;
using Microsoft.Extensions.Options;
using Microsoft.OpenApi.Models;
using MongoDB.Driver;

var builder = WebApplication.CreateBuilder(args);

const string customCors = "_customCors";
CorsBuilderConfig.Apply(builder, customCors);

builder.Services.Configure<MongoDbSettings>(builder.Configuration.GetSection("CosmosDb"));
builder.Services.Configure<JwtSettings>(builder.Configuration.GetSection("Jwt"));
builder.Services.AddSingleton(provider => provider.GetRequiredService<IOptions<JwtSettings>>().Value);
builder.Services.AddSingleton<IMongoClient>(sp =>
{
    var connectionString = builder.Configuration["CosmosDb:ConnectionString"];
    return new MongoClient(connectionString);
});
builder.Services.AddSingleton<IMongoDatabase>(sp =>
{
    var client = sp.GetRequiredService<IMongoClient>();
    var databaseName = builder.Configuration["CosmosDb:DatabaseName"];
    return client.GetDatabase(databaseName);
});

JwtBuilderConfig.Apply(builder);

builder.Services.AddSingleton<VersaoService>();
builder.Services.AddSingleton<UserService>();
builder.Services.AddSingleton<AuthService>();
builder.Services.AddSingleton<JwtService>();
builder.Services.AddSingleton<DishService>();
builder.Services.AddSingleton<DataSeeder>();

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c => { c.SwaggerDoc("v1", new OpenApiInfo { Title = "ChefBox API", Version = "v1" }); });

SwaggerBuilderConfig.Apply(builder);

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "ChefBox API v1"));
}

app.UseCors(customCors);
app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();